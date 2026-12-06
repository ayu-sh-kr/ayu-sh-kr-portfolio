import {BaseElement, BeforeInit, BindEvent, Component} from "@ayu-sh-kr/dota-wrap/core";
import {type ApplicationEvent, OnEvent} from "@ayu-sh-kr/dota-wrap/event";
import {html, trustedHTML} from "@ayu-sh-kr/dota-wrap/rendering";
import {MD_RENDERED_EVENT, type MdRenderedDetail} from "@ayu-sh-kr/dota-md";
import {newsContent} from "@app/data/news-content.ts";
import {Alert} from "@app/service/alert.service.ts";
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
  private hasOfferedMigrationHelp = false;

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

  /** Watches an already-rendered migration heading when the static article hydrates. */
  @OnEvent("connected", true)
  watchMigrationSection(): void {
    this.migrationObserver?.disconnect();
    if (import.meta.env.SSR || this.hasOfferedMigrationHelp || typeof IntersectionObserver === "undefined") {
      return;
    }

    const heading = this.querySelector("[data-migration-help]")?.closest("h2");
    if (!heading) {
      return;
    }

    this.migrationObserver = new IntersectionObserver((entries, observer) => {
      if (observer !== this.migrationObserver || !this.isConnected || !entries.some(entry => entry.isIntersecting)) {
        return;
      }

      observer.disconnect();
      this.migrationObserver = undefined;
      this.hasOfferedMigrationHelp = true;
      const {emailHref, ...options} = newsContent.article.migrationHelp;
      void Alert.ask({
        ...options,
        onConfirm: () => { window.location.assign(emailHref); },
      });
    }, {threshold: 0.5});
    this.migrationObserver.observe(heading);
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
  @OnEvent("disconnected", true)
  cleanupMarkdown(): void {
    this.migrationObserver?.disconnect();
    this.migrationObserver = undefined;
    this.markdownLifecycle.disconnect();
  }

  /** Renders the article skeleton around the themed `<md-view>`. */
  render() {
    return html`${trustedHTML(
      this.markdownLifecycle.renderArticleSkeleton("news-markdown-content")
    )}`;
  }
}
