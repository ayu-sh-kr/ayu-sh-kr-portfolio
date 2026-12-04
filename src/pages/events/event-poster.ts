import {html} from "@ayu-sh-kr/dota-wrap/rendering";
import {eventDate, type PortfolioEvent} from "@app/data/events-content.ts";

/** The programme and the article ticket share the same dated poster. */
export function eventPoster(event: PortfolioEvent) {
  return html`
    <div class="ev-poster ev-${event.theme}" aria-hidden="true">
      <div class="ev-poster-top"><span>AK / LIVE</span><span>${eventDate(event, {year: "numeric"})}</span></div>
      <div class="ev-sculpture">
        ${Array.from({length: 15}, (_, index) => html`<i style="--layer: ${index}"></i>`)}
      </div>
      <div class="ev-poster-bottom"><span>${eventDate(event, {day: "2-digit", month: "short"})}</span><span>${event.format}</span></div>
    </div>`;
}
