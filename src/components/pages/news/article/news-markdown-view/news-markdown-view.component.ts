import {BaseElement, BeforeInit, BindEvent, Component} from "@ayu-sh-kr/dota-wrap/core";
import {type ApplicationEvent, OnEvent} from "@ayu-sh-kr/dota-wrap/event";
import {html, trustedHTML} from "@ayu-sh-kr/dota-wrap/rendering";
import {MD_RENDERED_EVENT, type MdRenderedDetail} from "@ayu-sh-kr/dota-md";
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

  private migrationObserver?: IntersectionObserver;
  private migrationToastId?: string;
  private hasOfferedMigrationHelp = false;
  private hasViewedMigrationLink = false;

  constructor() {
    super();
  }

  /** Preserves SSG content and starts a bounded loading skeleton only when needed. */
  @BeforeInit()
  beforeViewInit(): void {
    const hasHydratedContent = this.hasAttribute("data-dh-c") && this.querySelector(".news-markdown-content") !== null;
    this.markdownLifecycle.captureInitialContent();
    if (!hasHydratedContent) {
      this.markdownLifecycle.startSkeletonTimeout();
    }
  }

  /** Counts a link activation without including the address or draft in analytics. */
  @BindEvent({event: "click", id: "[data-migration-email]"})
  onMigrationEmailClick(): void {
    this.rememberMigrationOffer();
    if (this.migrationToastId) Toast.dismiss(this.migrationToastId);
    publishAnalyticsEvent({eventName: "contact_click", params: {method: "email", surface: "migration_help_inline"}});
  }

  /** Keep the automatic offer quiet on return visits in this tab, including after a reload. */
  private rememberMigrationOffer(): void {
    this.hasOfferedMigrationHelp = true;
    try {
      sessionStorage.setItem("dispatch-migration-help-seen", "1");
    } catch {
      // The per-visit flag still works when browser storage is unavailable.
    }
  }

  /** Shows the offer at the first export heading or when a reader jumps straight to the builder comparison. */
  @OnEvent("connected", true)
  watchMigrationSection(): void {
    this.migrationObserver?.disconnect();
    if (import.meta.env.SSR || typeof IntersectionObserver === "undefined") {
      return;
    }

    const triggers = this.querySelectorAll("h2 [data-migration-help]");
    const email = this.querySelector<HTMLAnchorElement>("a[data-migration-email]");
    if (!triggers.length || !email) {
      return;
    }

    try {
      this.hasOfferedMigrationHelp ||= sessionStorage.getItem("dispatch-migration-help-seen") === "1";
    } catch {
      // Browsers that block storage still get the once-per-visit prompt.
    }

    this.migrationObserver = new IntersectionObserver((entries, observer) => {
      if (observer !== this.migrationObserver || !this.isConnected) return;

      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.5) continue;
        observer.unobserve(entry.target);

        if (entry.target === email) {
          this.hasViewedMigrationLink = true;
          publishAnalyticsEvent({
            eventName: "section_view",
            params: {section: "migration_help_inline", page_path: window.location.pathname},
          });
        } else if (!this.hasOfferedMigrationHelp) {
          this.rememberMigrationOffer();
          const help = newsContent.article.migrationHelp;
          this.migrationToastId = Toast.note(help.message, {
            duration: 10_000,
            action: {
              label: help.action,
              onClick: () => {
                publishAnalyticsEvent({eventName: "contact_click", params: {method: "email", surface: "migration_help_toast"}});
                window.location.assign(email.href);
              },
            },
          });
        }
      }
    }, {threshold: 0.5});
    if (!this.hasViewedMigrationLink) this.migrationObserver.observe(email);
    if (!this.hasOfferedMigrationHelp) {
      for (const trigger of triggers) this.migrationObserver.observe(trigger);
    }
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
    this.closest("[data-news-document]")?.setAttribute("aria-busy", "false");
    this.watchMigrationSection();
    this.markdownLifecycle.scheduleHashScroll();
  }

  /** Cancels pending Markdown work when navigation removes the note. */
  override disconnectedCallback(): void {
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
