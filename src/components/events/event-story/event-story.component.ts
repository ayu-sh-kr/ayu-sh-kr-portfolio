import {MD_RENDERED_EVENT, type MdRenderedDetail} from "@ayu-sh-kr/dota-md";
import {OnEvent} from "@ayu-sh-kr/dota-wrap/event";
import {ArticleDocumentLoaderService} from "@app/service/article-document-loader.service.ts";
import {MarkdownLifecycleUtils} from "@app/utils/markdown-lifecycle.utils.ts";
import {findEvent} from "@app/configs/events.config.ts";
import {BaseElement, BeforeInit, BindEvent, Component, Property, String} from "@ayu-sh-kr/dota-wrap/core";
import {html, trustedHTML, type TemplateResult} from "@ayu-sh-kr/dota-wrap/rendering";
import {eventCopy, eventHref} from "@app/data/events-content.ts";
import {eventSchedule, eventTags} from "../event-schedule.ts";

/** Presents a session in the Dispatch reading column and returns readers to their filtered programme. */
@Component({selector: "event-story", shadow: false})
export class EventStoryComponent extends BaseElement {
  /** Attribute `slug` selects the catalogue record. Unknown values show the recovery link. */
  @Property({name: "slug", type: String})
  slug = "";

  private readonly markdown = new MarkdownLifecycleUtils(this);
  private readonly loader = new ArticleDocumentLoaderService();
  private request?: AbortController;
  private hydrated = false;
  private failed = false;

  /** Adopt the pre-rendered article on first load. A skeleton alone is not a completed document. */
  @BeforeInit()
  captureDocument(): void {
    this.hydrated = Boolean(this.querySelector('[data-event-document][aria-busy="false"] md-view'));
  }

  /** Load only this route's source, cancelling pending work when the reader navigates away. */
  @OnEvent("connected", true)
  async loadDocument(): Promise<void> {
    const event = findEvent(this.slug);
    if (!event || this.hydrated) return;
    this.request?.abort();
    const request = new AbortController();
    this.request = request;
    try {
      const source = await this.loader.load(event, request.signal);
      await customElements.whenDefined("md-view");
      if (!request.signal.aborted) this.markdown.renderSource(source);
    } catch {
      if (request.signal.aborted) return;
      this.failed = true;
      this.updateHTML();
    }
  }

  /** The route header owns the H1. Reveal the same themed prose and heading anchors as Dispatch. */
  @BindEvent({event: MD_RENDERED_EVENT, id: "md-view"})
  revealDocument(event: CustomEvent<MdRenderedDetail>): void {
    event.detail.container.querySelector("h1")?.remove();
    this.markdown.revealSkeleton();
    this.querySelector("[data-event-document]")?.setAttribute("aria-busy", "false");
    this.markdown.scheduleHashScroll();
  }

  @OnEvent("disconnected", true)
  releaseDocument(): void {
    this.request?.abort();
    this.markdown.disconnect();
  }

  /** Uses the editorial byline for schedule information and the body for preparation and agenda. */
  render(): TemplateResult {
    const event = findEvent(this.slug);
    return html`<main>
      <article>
        <header class="layout-section-hero">
          <div class="layout-page"><a class="news-back-link" href="${eventHref(window.location.search)}">${eventCopy.back}</a></div>
          <div class="news-article-block layout-grid layout-section-sm text-center">
            ${event ? html`<div class="news-article-byline layout-row layout-row-tight justify-center">
              ${eventTags(event)}${eventSchedule(event)}
            </div>` : ""}
            <h1 class="news-article-title type-section">${event?.title ?? eventCopy.unavailable}</h1>
            <p class="news-lede type-lede layout-center">${event?.summary ?? eventCopy.browse}</p>
          </div>
        </header>
        ${event ? html`<div class="news-note-prose layout-section layout-section-flush layout-section-end">
          ${this.failed ? html`<p role="status">${eventCopy.loadError}</p>` : html`<div data-event-document aria-busy="true">
            ${trustedHTML(this.markdown.renderArticleSkeleton("news-markdown-content"))}
          </div>`}
        </div>` : ""}
      </article>
    </main>`;
  }
}
