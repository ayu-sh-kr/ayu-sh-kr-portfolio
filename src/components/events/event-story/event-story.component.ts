import {BaseElement, Component, Property, String} from "@ayu-sh-kr/dota-wrap/core";
import {html, type TemplateResult} from "@ayu-sh-kr/dota-wrap/rendering";
import {eventCopy, eventDate, findEvent} from "@app/data/events-content.ts";

/** The event-story element receives its catalogue slug from the route and composes the reading surface and ticket. */
@Component({selector: "event-story", shadow: false})
export class EventStoryComponent extends BaseElement {
  /** Attribute `slug` selects a catalogue entry. Empty or unknown values show the unavailable state. */
  @Property({name: "slug", type: String})
  slug = "";

  /** Renders the article and attendance ticket for a catalogue slug, with a recovery link for unknown sessions. */
  render(): TemplateResult {
    const event = findEvent(this.slug);
    return html`
    <main class="ev-shell layout-page">
      <a class="ev-back app-link app-link--text" href="/events/">${eventCopy.back}</a>
      ${event ? html`
        <article class="ev-article">
          <header class="ev-story-head"><div class="ev-kicker">${event.format} / ${event.venue}</div>
            <h1 class="type-section">${event.title}<span>.</span></h1><p>${event.summary}</p>
          </header>
          <aside class="ev-ticket" aria-label="${eventCopy.details}"><event-poster slug="${event.slug}"></event-poster>
            <dl><div><dt>${eventCopy.date}</dt><dd>${eventDate(event, {dateStyle: "full"})}</dd></div>
            <div><dt>${eventCopy.starts}</dt><dd>${eventDate(event, {hour: "2-digit", minute: "2-digit"})} IST (UTC+5:30)</dd></div>
            <div><dt>${eventCopy.duration}</dt><dd>${event.duration} minutes</dd></div>
            <div><dt>${eventCopy.location}</dt><dd>${event.venue}</dd></div></dl>
            ${event.preview ? html`<p class="ev-note">${eventCopy.sample}</p>` : ""}
          </aside>
          <section class="ev-prose"><h2 class="type-subsection">${eventCopy.about}</h2><p>${event.introduction}</p>
            <p>${event.practice}</p><h2 class="type-subsection">${eventCopy.outline}</h2>
            <ol>${event.agenda.map(item => html`<li>${item}</li>`)}</ol>
          </section>
        </article>` : html`<h1 class="type-section">${eventCopy.unavailable}</h1><p>${eventCopy.browse}</p>`}
    </main>`;
  }
}
