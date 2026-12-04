import {BaseElement, Component, Property, String} from "@ayu-sh-kr/dota-wrap/core";
import {html, type TemplateResult} from "@ayu-sh-kr/dota-wrap/rendering";
import {eventCopy, eventDate, findEvent} from "@app/data/events-content.ts";

/** Shared artwork for the featured session and article ticket. Textual session details are provided by the parent. */
@Component({selector: "event-poster", shadow: false})
export class EventPosterComponent extends BaseElement {
  /** Attribute `slug` selects the session artwork. An empty or unknown slug leaves the poster blank. */
  @Property({name: "slug", type: String})
  slug = "";

  /** Uses the same catalogue entry as the surrounding schedule to keep the printed date and format in sync. */
  render(): TemplateResult {
    const event = findEvent(this.slug);
    if (!event) return html``;
    return html`
    <div class="ev-poster ev-${event.theme}" aria-hidden="true">
      <div class="ev-poster-top"><span>${eventCopy.mark}</span><span>${eventDate(event, {year: "numeric"})}</span></div>
      <div class="ev-sculpture">
        ${Array.from({length: 15}, (_, index) => html`<i style="--layer: ${index}"></i>`)}
      </div>
      <div class="ev-poster-bottom"><span>${eventDate(event, {day: "2-digit", month: "short"})}</span><span>${event.format}</span></div>
    </div>`;
  }
}
