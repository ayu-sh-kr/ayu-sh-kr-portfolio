import {BaseElement, Component} from "@ayu-sh-kr/dota-wrap/core";
import {html, type TemplateResult} from "@ayu-sh-kr/dota-wrap/rendering";
import {eventCopy, eventDate, upcomingEvents} from "@app/data/events-content.ts";

/** The event-programme element owns the index contents and delegates the featured artwork to event-poster. */
@Component({selector: "event-programme", shadow: false})
export class EventProgrammeComponent extends BaseElement {
  /** Selects the next scheduled session and renders the remaining calendar in start order. */
  render(): TemplateResult {
    const [featured, ...later] = upcomingEvents();
    return html`
      <main class="ev-shell layout-page">
        <header class="ev-mast">
          <h1 class="type-section">${eventCopy.title}<span>.</span></h1>
          <p>${eventCopy.lede}</p>
        </header>
        ${featured ? html`
          <section class="ev-feature" aria-labelledby="ev-next">
            <event-poster slug="${featured.slug}"></event-poster>
            <div class="ev-feature-copy">
              <div class="ev-kicker">${eventCopy.upNext} <span>/</span> ${featured.format}</div>
              <h2 class="type-subsection" id="ev-next">${featured.title}</h2>
              <p>${featured.summary}</p>
              <div class="ev-facts">${eventDate(featured, {weekday: "short", day: "numeric", month: "short"})} · ${eventDate(featured, {hour: "2-digit", minute: "2-digit"})} IST · ${featured.venue}</div>
              <a class="app-link app-link--button app-link--ink" href="/events/${featured.slug}/">${eventCopy.view}</a>
            </div>
          </section>` : html`<p>${eventCopy.empty}</p>`}
        ${later.length ? html`<section class="ev-program">
          <header>
            <h2 class="type-subsection">${eventCopy.calendar}</h2>
            <span>${later.length} ${later.length === 1 ? eventCopy.moreSession : eventCopy.moreSessions}</span>
          </header>
          ${later.map(event => html`<a class="ev-row" href="/events/${event.slug}/">
            <time datetime="${event.start}"><b>${eventDate(event, {day: "2-digit"})}</b>${eventDate(event, {month: "short", year: "numeric"})}</time>
            <div><span class="ev-kicker">${event.format}</span><h3>${event.title}</h3></div>
            <span class="ev-row-meta">${eventDate(event, {hour: "2-digit", minute: "2-digit"})} IST · ${event.venue}</span>
          </a>`)}
        </section>` : ""}
        ${featured?.preview ? html`<p class="ev-note">${eventCopy.sampleProgramme}</p>` : ""}
      </main>`;
  }
}
