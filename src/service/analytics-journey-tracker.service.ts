import type {AnalyticsContent, AnalyticsFormName} from "@app/events/analytics.events.ts";
import {getAnalyticsContent} from "@app/utils/analytics-page.utils.ts";
import {publishAnalyticsEvent} from "@app/utils/analytics.utils.ts";

const ENGAGEMENT_DURATION_MS = 30_000;
const DEPTH_MILESTONES = [25, 50, 75, 100] as const;

/**
 * Measures shared journeys without collecting input values or arbitrary link URLs.
 * Bootstrap owns one instance; route hooks reset deduplication and disconnect releases
 * all listeners and frames. Content depth waits for Markdown to finish loading.
 */
export class AnalyticsJourneyTracker {
  private controller: AbortController | null = null;
  private mutationObserver: MutationObserver | null = null;
  /** A replacement Markdown node must earn its own uninterrupted interval. */
  private pendingEngagement?: {body: HTMLElement; timer: number};
  private engaged = false;
  private frame: number | null = null;
  private article?: AnalyticsContent;
  private pagePath = "";
  private readonly startedForms = new Set<AnalyticsFormName>();
  private readonly milestones = new Set<number>();
  private readonly invalidForms = new Set<AnalyticsFormName>();

  /** Installs delegated listeners once, including capture for non-bubbling validity errors. */
  start(): void {
    if (this.controller) return;
    this.controller = new AbortController();
    const signal = this.controller.signal;
    document.addEventListener("click", this.trackLink, {capture: true, signal});
    document.addEventListener("input", this.trackFormStart, {signal});
    document.addEventListener("change", this.trackFormStart, {signal});
    document.addEventListener("invalid", this.trackInvalid, {capture: true, signal});
    window.addEventListener("scroll", this.scheduleProgress, {passive: true, signal});
    window.addEventListener("resize", this.scheduleProgress, {signal});
    document.addEventListener("visibilitychange", this.onVisibilityChange, {signal});
    this.mutationObserver = new MutationObserver(this.scheduleProgress);
    if (this.article) this.observeArticle();
  }

  /** Watch for deferred Markdown only while a content route needs measurement. */
  private observeArticle(): void {
    this.mutationObserver?.observe(document.getElementById("app") ?? document.body, {
      childList: true, subtree: true, attributes: true, attributeFilter: ["aria-busy"],
    });
  }

  /** Starts a fresh journey on a changed pathname; repeated bootstrap hooks preserve deduplication. */
  trackPage(pagePath: string): void {
    if (this.pagePath !== pagePath) {
      this.cancelEngagement();
      this.engaged = false;
      this.pagePath = pagePath;
      this.mutationObserver?.disconnect();
      this.article = getAnalyticsContent(pagePath);
      if (this.article) this.observeArticle();
      this.startedForms.clear();
      this.milestones.clear();
    }
    this.scheduleProgress();
  }

  /** Releases delegated listeners and pending work when this application instance stops. */
  disconnect(): void {
    this.cancelEngagement();
    this.controller?.abort();
    this.controller = null;
    this.mutationObserver?.disconnect();
    this.mutationObserver = null;
    if (this.frame !== null) cancelAnimationFrame(this.frame);
    this.frame = null;
  }

  /** Resolves only the three authored form owners; it never reads their input values. */
  private formName(target: EventTarget | null): AnalyticsFormName | null {
    if (!(target instanceof Element)) return null;
    if (target.closest("blog-subscription")) return "blog_subscription";
    if (target.closest("pricing-start-project")) return "project_brief";
    if (target.closest("support-ticket")) return "support_ticket";
    return null;
  }

  /** Emits the first actual edit per form and route, rather than treating focus as intent. */
  private readonly trackFormStart = (event: Event): void => {
    const form = this.formName(event.target);
    if (!form || this.startedForms.has(form)) return;
    this.startedForms.add(form);
    publishAnalyticsEvent({eventName: "form_start", params: {form_name: form}});
  };

  /** Coalesces multiple invalid fields into one validation outcome per browser validation pass. */
  private readonly trackInvalid = (event: Event): void => {
    const form = this.formName(event.target);
    if (!form || this.invalidForms.has(form)) return;
    this.invalidForms.add(form);
    publishAnalyticsEvent({eventName: "form_error", params: {form_name: form, reason: "validation"}});
    // Native validation can run microtasks between invalid events for sibling fields.
    window.setTimeout(() => this.invalidForms.delete(form), 0);
  };

  /** Tracks shared chrome and Dispatch discovery using same-origin paths only. */
  private readonly trackLink = (event: MouseEvent): void => {
    const target = event.target;
    if (!(target instanceof Element) || event.button !== 0) return;
    const anchor = target.closest<HTMLAnchorElement>("a[href]");
    if (!anchor) return;
    const url = new URL(anchor.href, window.location.href);
    if (url.origin !== window.location.origin) return;
    const surface = this.navigationSurface(anchor, url.pathname);
    if (surface) {
      publishAnalyticsEvent({eventName: "navigation_click", params: {surface, destination: url.pathname}});
    }
    if (!url.pathname.startsWith("/news/")) return;
    const note = getAnalyticsContent(url.pathname);
    if (!note) return;
    if (this.article?.kind === "news" && this.article.slug === note.slug) return;
    publishAnalyticsEvent({eventName: "news_open", params: {slug: note.slug}});
  };

  /** Separate editorial links to work from the persistent site navigation. */
  private navigationSurface(anchor: HTMLAnchorElement, path: string) {
    if (anchor.closest("app-header")) return "header";
    if (anchor.closest("app-footer")) return "footer";
    if (!/^\/(showcase|pricing)(\/|$)/.test(path)) return null;
    if (anchor.closest("blog-article")) return "blog_article";
    if (anchor.closest("news-article")) return "news_article";
    return null;
  }

  /** Hidden tabs can suspend animation frames, so cancel immediately. */
  private readonly onVisibilityChange = (): void => {
    if (document.visibilityState === "hidden") this.cancelEngagement();
    else this.scheduleProgress();
  };

  /** Discard partial time whenever the visible body or route changes. */
  private cancelEngagement(): void {
    if (!this.pendingEngagement) return;
    window.clearTimeout(this.pendingEngagement.timer);
    this.pendingEngagement = undefined;
  }

  /** Use the same readiness checks on each frame and at timer expiry. */
  private articleBounds(body: HTMLElement): DOMRect | undefined {
    if (document.visibilityState === "hidden" || window.location.pathname !== this.pagePath || !body.isConnected) return;
    if (body.closest('[aria-busy="true"]') || !body.querySelector("p, h2, pre, ul")) return;
    const bounds = body.getBoundingClientRect();
    if (bounds.height > 0 && bounds.top < window.innerHeight) return bounds;
  }

  /** Schedule once per visible body. Recheck after delayed scroll and layout updates. */
  private startEngagement(article: AnalyticsContent, body: HTMLElement): void {
    if (this.engaged || this.pendingEngagement?.body === body) return;
    this.cancelEngagement();
    const timer = window.setTimeout(() => {
      this.pendingEngagement = undefined;
      const bounds = this.articleBounds(body);
      if (!bounds || bounds.bottom <= 0) return;

      this.engaged = true;
      publishAnalyticsEvent({eventName: "content_engaged", params: article});
    }, ENGAGEMENT_DURATION_MS);
    this.pendingEngagement = {body, timer};
  }

  /** Coalesces scroll, rendering, and visibility changes into one geometry read per frame. */
  private readonly scheduleProgress = (): void => {
    if (!this.article || this.frame !== null) return;
    if (this.engaged && this.milestones.size === DEPTH_MILESTONES.length) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = null;
      this.trackProgress();
    });
  };

  /** Scrolling past a body completes depth, but stops its visible-time interval. */
  private trackProgress(): void {
    const article = this.article;
    if (!article) return;
    const body = document.querySelector<HTMLElement>(`.${article.kind}-markdown-content`);
    const bounds = body && this.articleBounds(body);
    if (!body || !bounds) {
      this.cancelEngagement();
      return;
    }

    if (bounds.bottom > 0) this.startEngagement(article, body);
    else this.cancelEngagement();

    const percent = (window.innerHeight - bounds.top) / bounds.height * 100;
    for (const milestone of DEPTH_MILESTONES) {
      if (percent < milestone || this.milestones.has(milestone)) continue;
      this.milestones.add(milestone);
      publishAnalyticsEvent({eventName: "content_progress", params: {...article, percent: milestone}});
    }
  }
}
