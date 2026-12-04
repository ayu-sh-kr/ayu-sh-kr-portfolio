import {Component, DotaPageElement} from "@ayu-sh-kr/dota-wrap/core";
import {html} from "@ayu-sh-kr/dota-wrap/rendering";
import {Route} from "@ayu-sh-kr/dota-wrap/router";
import {eventDate, upcomingEvents} from "@app/data/events-content.ts";
import {eventPoster} from "./event-poster.ts";

@Route({path: "/events"})
@Component({selector: "events-page", shadow: false})
export class EventsPage extends DotaPageElement {
  constructor() {
    super();
  }

  get seo() {
    return {title: "Events | Ayush Kumar", description: "Upcoming workshops, walkthroughs and design labs."};
  }

  render() {
    const [featured, ...later] = upcomingEvents();
    return html`
      <app-header></app-header>
      <main class="ev-shell">
        <header class="ev-mast"><h1>Events<span>.</span></h1><p>Live workshops and conversations about<br> the systems behind the screen.</p></header>
        ${featured ? html`
          <section class="ev-feature" aria-labelledby="ev-next">
            ${eventPoster(featured)}
            <div class="ev-feature-copy">
              <div class="ev-kicker">Up next <span>/</span> ${featured.format}</div>
              <h2 id="ev-next">${featured.title}</h2>
              <p>${featured.summary}</p>
              <div class="ev-facts">${eventDate(featured, {weekday: "short", day: "numeric", month: "short"})} · ${eventDate(featured, {hour: "2-digit", minute: "2-digit"})} IST · ${featured.venue}</div>
              <a class="ev-button" href="/events/${featured.slug}/">View event</a>
            </div>
          </section>` : html`<p>No upcoming events are scheduled.</p>`}
        ${later.length ? html`<section class="ev-program"><header><h2>On the calendar</h2><span>${later.length} more sessions</span></header>
          ${later.map(event => html`<a class="ev-row" href="/events/${event.slug}/">
            <time datetime="${event.start}"><b>${eventDate(event, {day: "2-digit"})}</b>${eventDate(event, {month: "short", year: "numeric"})}</time>
            <div><span class="ev-kicker">${event.format}</span><h3>${event.title}</h3></div>
            <span class="ev-row-meta">${eventDate(event, {hour: "2-digit", minute: "2-digit"})} IST · ${event.venue}</span>
          </a>`)}
        </section>` : ""}
        ${featured?.preview ? html`<p class="ev-note">Preview programme · Sample events and dates.</p>` : ""}
      </main><app-footer></app-footer>`;
  }
}
