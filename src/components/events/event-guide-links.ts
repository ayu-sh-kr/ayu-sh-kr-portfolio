import type {PortfolioEvent} from "@app/configs/events.config.ts";
import {eventHref, eventScheduleCopy} from "@app/data/events-content.ts";
import {html, type TemplateResult} from "@ayu-sh-kr/dota-wrap/rendering";

/** Renders canonical guide links with their venue-local dates for the calendar’s additional upcoming events. */
export function renderEventGuideLinks(events: readonly PortfolioEvent[]): TemplateResult {
  return html`
    <div class="news-more-list">
      ${events.map(event => html`
        <a class="news-more-row layout-row layout-row-split" href="${eventHref("", event.slug)}">
          <span>${event.title}</span>
          <time class="news-meta news-number" datetime="${event.start}">${eventScheduleCopy(event).start}</time>
        </a>
      `)}
    </div>
  `;
}
