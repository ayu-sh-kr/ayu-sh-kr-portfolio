import {BaseElement, Component, Property, String} from "@ayu-sh-kr/dota-wrap/core";
import {html, type TemplateResult} from "@ayu-sh-kr/dota-wrap/rendering";
import {eventCopy, eventHref, findEvent} from "@app/data/events-content.ts";
import {eventSchedule} from "../event-schedule.ts";

/** Presents a session in the Dispatch reading column and returns readers to their filtered programme. */
@Component({selector: "event-story", shadow: false})
export class EventStoryComponent extends BaseElement {
  /** Attribute `slug` selects the catalogue record. Unknown values show the recovery link. */
  @Property({name: "slug", type: String})
  slug = "";

  /** Uses the editorial byline for schedule information and the body for preparation and agenda. */
  render(): TemplateResult {
    const event = findEvent(this.slug);
    return html`<main>
      <article>
        <header class="layout-section-hero">
          <div class="layout-page"><a class="news-back-link" href="${eventHref(window.location.search)}">${eventCopy.back}</a></div>
          <div class="news-article-block layout-grid layout-section-sm text-center">
            ${event ? html`<div class="news-article-byline layout-row layout-row-tight justify-center">
              <span class="news-tag">${event.format}</span>${eventSchedule(event)}
            </div>` : ""}
            <h1 class="news-article-title type-section">${event?.title ?? eventCopy.unavailable}</h1>
            <p class="news-lede type-lede layout-center">${event?.summary ?? eventCopy.browse}</p>
          </div>
        </header>
        ${event ? html`<div class="news-article-block layout-stack layout-stack-lg layout-section-end">
          <h2 class="type-subsection">${eventCopy.about}</h2>
          <p>${event.introduction}</p>
          <p>${event.practice}</p>
          <h2 class="type-subsection">${eventCopy.outline}</h2>
          <ol class="list-decimal list-inside layout-stack layout-stack-xs">
            ${event.agenda.map(item => html`<li>${item}</li>`)}
          </ol>
          ${event.preview ? html`<p class="news-meta">${eventCopy.sample}</p>` : ""}
        </div>` : ""}
      </article>
    </main>`;
  }
}
