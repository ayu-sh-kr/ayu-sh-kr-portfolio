import {html} from "@ayu-sh-kr/dota-wrap/rendering";
import {eventCopy, eventDate, type PortfolioEvent} from "@app/data/events-content.ts";

/** The feed and permalink show the same local start time, duration and venue. */
export function eventSchedule(event: PortfolioEvent) {
  return html`
    <time class="news-meta news-number" datetime="${event.start}">
      ${eventDate(event, {weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit"})} IST
    </time>
    <span class="news-meta">· ${event.duration} min · ${event.venue}</span>
  `;
}

/** The listing and permalink disclose promotion in the same tag group as the event format. */
export function eventTags(event: PortfolioEvent) {
  return html`<span class="news-tag">${event.format}</span>
    ${event.promotional ? html`<span class="news-tag event-tag-promotional">${eventCopy.promotional}</span>` : ""}`;
}
