import {MD_RENDERED_EVENT, type MdRenderedDetail} from "@ayu-sh-kr/dota-md";
import {OnEvent} from "@ayu-sh-kr/dota-wrap/event";
import {ArticleDocumentLoaderService} from "@app/service/article-document-loader.service.ts";
import {MarkdownLifecycleUtils} from "@app/utils/markdown-lifecycle.utils.ts";
import {findEvent, recommendedEvents} from "@app/configs/events.config.ts";
import {BaseElement, BeforeInit, BindEvent, Component, Property, String} from "@ayu-sh-kr/dota-wrap/core";
import {html, trustedHTML, type TemplateResult} from "@ayu-sh-kr/dota-wrap/rendering";
import {eventCopy, eventHref, eventNavigationKeys, eventScheduleCopy, eventStatus} from "@app/data/events-content.ts";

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
    this.querySelector("[data-markdown-skeleton-status]")?.remove();
    this.querySelector("[data-event-document]")?.setAttribute("aria-busy", "false");
    this.markdown.scheduleHashScroll();
  }

  @OnEvent("disconnected", true)
  releaseDocument(): void {
    this.request?.abort();
    this.markdown.disconnect();
  }

  /** Keeps the source beside the article and follow-on actions below the reading column. */
  render(): TemplateResult {
    const event = findEvent(this.slug);
    const search = window.location.search;
    const schedule = event && eventScheduleCopy(event);
    const recommendations = event ? recommendedEvents(event) : [];

    return html`
      <main>
        <article>
          <header class="news-article-block event-story-header">
            <a class="news-back-link" data-event-return-keys="${eventNavigationKeys.join(" ")}" href="${eventHref(search)}">
              <span aria-hidden="true">←</span> ${eventCopy.back}
            </a>
            <div class="event-story-intro">
              <h1 class="type-subsection">${event?.title ?? eventCopy.unavailable}</h1>
              <p class="news-lede type-lede">${event?.summary ?? eventCopy.browse}</p>
              ${event ? html`
                <div class="news-meta layout-row">
                  <span>${event.format}</span>
                  <span>${eventCopy.readTime(event.minutes)}</span>
                  ${event.promotional ? html`<span class="news-tag event-tag-promotional">${eventCopy.promotional}</span>` : ""}
                </div>
              ` : ""}
            </div>
            ${event && schedule ? html`
              <dl class="event-story-facts">
                <div>
                  <dt class="news-label">${eventCopy.dateLabel}</dt>
                  <dd>
                    <time class="news-number" datetime="${event.start}">${schedule.start}</time>
                    <span class="news-meta event-story-status">${eventStatus(event)}</span>
                  </dd>
                </div>
                <div>
                  <dt class="news-label">${eventCopy.locationLabel}</dt>
                  <dd>${schedule.details}</dd>
                </div>
              </dl>
            ` : ""}
          </header>
          ${event ? html`
            <div class="news-note-prose event-story-prose">
              ${this.failed ? html`<p role="status">${eventCopy.loadError}</p>` : html`
                <div data-event-document aria-busy="true">
                  ${trustedHTML(this.markdown.renderArticleSkeleton("news-markdown-content"))}
                </div>
              `}
            </div>
            <div class="news-article-block">
              <div class="news-article-source layout-row layout-row-split">
                <span class="news-meta">${eventCopy.sourceOfRecord}</span>
                <a href="${event.source.href}" target="_blank" rel="noopener noreferrer">
                  ${event.source.label} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          ` : ""}
        </article>
        ${recommendations.length ? html`
          <section class="news-article-block layout-section" aria-labelledby="event-recommendations-title">
            <h2 class="news-label" id="event-recommendations-title">${eventCopy.recommended}</h2>
            <div class="news-more-list">
              ${recommendations.map(related => html`
                <a class="news-more-row layout-row layout-row-split" href="${eventHref(search, related.slug)}">
                  <span>${related.title}</span>
                  <time class="news-meta news-number" datetime="${related.start}">
                    ${eventScheduleCopy(related).start}
                  </time>
                </a>
              `)}
            </div>
          </section>
        ` : ""}
        ${event ? html`
          <div class="news-article-subscription layout-content layout-section-end" data-analytics-section="news_subscription">
            <blog-subscription
              heading="${eventCopy.subscribe.heading}"
              description="${eventCopy.subscribe.description}"
              aria-label-text="${eventCopy.subscribe.ariaLabel}"
              button-variant="accent"
            ></blog-subscription>
          </div>
        ` : ""}
      </main>
    `;
  }
}
