import type {PortfolioEvent} from "@app/configs/events.config.ts";
import {eventHref} from "@app/data/events-content.ts";
import {html, type TemplateResult} from "@ayu-sh-kr/dota-wrap/rendering";
import {eventSchedule, eventTags} from "./event-schedule.ts";

/** Renders the standard calendar card with venue-local dates and the current event status. */
export function renderEventCard(event: PortfolioEvent, search = ""): TemplateResult {
  return html`
    <article class="news-note is-visible">
      <div class="news-note-head layout-row layout-row-tight">${eventSchedule(event)}</div>
      <h3 class="news-note-title"><a href="${eventHref(search, event.slug)}">${event.title}</a></h3>
      <p class="news-note-body">${event.summary}</p>
      <div class="news-note-foot layout-row">${eventTags(event)}</div>
    </article>
  `;
}
