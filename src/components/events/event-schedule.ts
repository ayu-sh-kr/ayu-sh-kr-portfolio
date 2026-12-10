import {type PortfolioEvent} from "@app/configs/events.config.ts";
import {html} from "@ayu-sh-kr/dota-wrap/rendering";
import {eventCopy, eventScheduleCopy, eventStatus, isRecentlyAdded} from "@app/data/events-content.ts";

/** The feed and permalink show the same venue-local date range and location. */
export function eventSchedule(event: PortfolioEvent) {
  const schedule = eventScheduleCopy(event);
  return html`
    <time class="news-meta news-number" datetime="${event.start}">
      ${schedule.start}
    </time>
    <span class="news-meta">${schedule.details}</span>
  `;
}

/** The listing and permalink disclose promotion in the same tag group as the event format. */
export function eventTags(event: PortfolioEvent) {
  return html`<span class="news-tag">${eventStatus(event)}</span>
    <span class="news-tag">${event.format}</span>
    ${isRecentlyAdded(event) ? html`<span class="news-tag event-tag-recent">${eventCopy.recentlyAdded}</span>` : ""}
    ${event.promotional ? html`<span class="news-tag event-tag-promotional">${eventCopy.promotional}</span>` : ""}`;
}
