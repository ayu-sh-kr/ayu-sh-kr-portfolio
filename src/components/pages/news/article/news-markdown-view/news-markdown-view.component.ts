import {BaseElement, BeforeInit, BindEvent, Component} from "@ayu-sh-kr/dota-wrap/core";
import {type ApplicationEvent, OnEvent} from "@ayu-sh-kr/dota-wrap/event";
import {html, trustedHTML} from "@ayu-sh-kr/dota-wrap/rendering";
import {MD_RENDERED_EVENT, type MdRenderedDetail} from "@ayu-sh-kr/dota-md";
import {DOTA_FAQ_ACCORDION_CLASS, DOTA_FAQ_ACCORDION_CONFIG} from "@app/components/utils/faq/dota-faq-accordion.ts";
import {enhanceVoiceSamples} from "./voice-samples.ts";
import {newsContent} from "@app/data/news-content.ts";
import {publishAnalyticsEvent} from "@app/utils/analytics.utils.ts";
import {Toast} from "@app/service/toast.service.ts";
import {NEWS_MARKDOWN_SOURCE_EVENT} from "@app/events/news.events.ts";
import {MarkdownLifecycleUtils} from "@app/utils/markdown-lifecycle.utils.ts";

/**
 * Renders a short Dispatch document through the portfolio Markdown theme.
 *
 * Hosts a dota-md `<md-view>` inside the shared article skeleton. The source
 * arrives through {@link NEWS_MARKDOWN_SOURCE_EVENT}; once `<md-view>` reports
 * `md-rendered`, this host removes the duplicate H1, marks the article ready,
 * and completes hash scrolling.
 *
 * Selector: `news-markdown-view`.
 */
@Component({selector: "news-markdown-view", shadow: false})
export class NewsMarkdownViewComponent extends BaseElement {
  readonly markdownLifecycle = new MarkdownLifecycleUtils(this);

  private voiceSampleObserver?: IntersectionObserver;
  private migrationObserver?: IntersectionObserver;
  private migrationToastId?: string;
  private migrationHandled = false;
  private hasViewedMigrationLink = false;

  constructor() {
    super();
  }

  /** Preserves SSG content and starts a bounded loading skeleton only when needed. */
  @BeforeInit()
  beforeViewInit(): void {
    const hasHydratedContent = this.hasAttribute("data-dh-c") && this.querySelector(".news-markdown-content") !== null;
    this.markdownLifecycle.captureInitialContent();
    if (hasHydratedContent && !import.meta.env.SSR) this.observeVoiceSamples(this);
    if (!hasHydratedContent) {
      this.markdownLifecycle.startSkeletonTimeout();
    }
  }

  /** Counts a link activation without including the address or draft in analytics. */
  @BindEvent({event: "click", id: "[data-migration-email]"})
  onMigrationEmailClick(): void {
    this.rememberMigrationAction();
    if (this.migrationToastId) Toast.dismiss(this.migrationToastId);
    publishAnalyticsEvent({eventName: "contact_click", params: {method: "email", surface: "migration_help_inline"}});
  }

  /** Remembers a reader’s explicit choice for return visits in this tab. */
  private rememberMigrationAction(): void {
    this.migrationHandled = true;
    try {
      sessionStorage.setItem("dispatch-migration-help-handled", "1");
    } catch {
      // The per-visit flag still works when browser storage is unavailable.
    }
  }

  /** Offers migration help when the article is ready, including on a direct or hydrated visit. */
  @OnEvent("connected", true)
  async activateMigrationHelp(): Promise<void> {
    if (import.meta.env.SSR) return;
    const email = this.querySelector<HTMLAnchorElement>("a[data-migration-email]");
    if (!email) return;

    this.migrationObserver?.disconnect();
    if (!this.hasViewedMigrationLink && typeof IntersectionObserver !== "undefined") {
      this.migrationObserver = new IntersectionObserver((entries, observer) => {
        if (!entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= 0.5)) return;
        if (observer !== this.migrationObserver || !this.isConnected) return;
        observer.disconnect();
        this.hasViewedMigrationLink = true;
        publishAnalyticsEvent({
          eventName: "section_view",
          params: {section: "migration_help_inline", page_path: window.location.pathname},
        });
      }, {threshold: 0.5});
      this.migrationObserver.observe(email);
    }

    await Toast.ready;
    if (!this.isConnected || !this.contains(email) || this.migrationToastId || this.migrationHandled) return;
    try {
      if (sessionStorage.getItem("dispatch-migration-help-handled") === "1") return;
    } catch {
      // The in-memory flag covers this visit when browser storage is unavailable.
    }

    const help = newsContent.article.migrationHelp;
    this.migrationToastId = Toast.note(help.message, {
      sticky: true,
      onDismiss: () => this.rememberMigrationAction(),
      action: {
        label: help.action,
        onClick: () => {
          this.rememberMigrationAction();
          publishAnalyticsEvent({eventName: "contact_click", params: {method: "email", surface: "migration_help_toast"}});
          window.location.assign(email.href);
        },
      },
    });
  }

  /** Accepts the active route's document without coupling Markdown rendering to fetch. */
  @OnEvent(NEWS_MARKDOWN_SOURCE_EVENT)
  renderMarkdownSource(event: ApplicationEvent<typeof NEWS_MARKDOWN_SOURCE_EVENT>): void {
    this.markdownLifecycle.renderSource(event.data.markdown);
  }

  /** Removes source-level title duplication and completes accessible Markdown setup. */
  @BindEvent({event: MD_RENDERED_EVENT, id: "md-view"})
  decorateMarkdown(event: CustomEvent<MdRenderedDetail>): void {
    const {container} = event.detail;
    this.markdownLifecycle.revealSkeleton();
    container.querySelector("h1")?.remove();
    if (!import.meta.env.SSR) this.observeVoiceSamples(container);
    for (const accordion of container.querySelectorAll("dota-accordion:not([config])")) {
      accordion.setAttribute("classname", DOTA_FAQ_ACCORDION_CLASS);
      accordion.setAttribute("config", DOTA_FAQ_ACCORDION_CONFIG);
    }
    this.closest("[data-news-document]")?.setAttribute("aria-busy", "false");
    void this.activateMigrationHelp();
    this.markdownLifecycle.scheduleHashScroll();
  }

  /** Rebinds viewport animation when hydration or navigation replaces the article body. */
  private observeVoiceSamples(root: ParentNode): void {
    this.voiceSampleObserver?.disconnect();
    this.voiceSampleObserver = enhanceVoiceSamples(root);
  }

  /** Cancels pending Markdown work when navigation removes the note. */
  override disconnectedCallback(): void {
    this.voiceSampleObserver?.disconnect();
    this.voiceSampleObserver = undefined;
    this.migrationObserver?.disconnect();
    this.migrationObserver = undefined;
    if (this.migrationToastId) {
      Toast.dismiss(this.migrationToastId);
      this.migrationToastId = undefined;
    }
    this.markdownLifecycle.disconnect();
    super.disconnectedCallback();
  }

  /** Renders the article skeleton around the themed `<md-view>`. */
  render() {
    return html`${trustedHTML(
      this.markdownLifecycle.renderArticleSkeleton("news-markdown-content")
    )}`;
  }
}
