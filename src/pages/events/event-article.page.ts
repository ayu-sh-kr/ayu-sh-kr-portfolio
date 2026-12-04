import {Component, DotaPageElement} from "@ayu-sh-kr/dota-wrap/core";
import {html} from "@ayu-sh-kr/dota-wrap/rendering";
import {Route} from "@ayu-sh-kr/dota-wrap/router";
import {events, eventDate} from "@app/data/events-content.ts";
import {eventPoster} from "./event-poster.ts";

@Route({path: "/events/:slug"})
@Component({selector: "event-article-page", shadow: false})
export class EventArticlePage extends DotaPageElement {
  constructor() {
    super();
  }

  private get event() {
    const slug = window.location.pathname.split("/").filter(Boolean).pop();
    return events.find(event => event.slug === slug);
  }

  get seo() {
    return {title: `${this.event?.title ?? "Event unavailable"} | Ayush Kumar`, description: this.event?.summary ?? "Explore the events programme."};
  }

  render() {
    const event = this.event;
    return html`<app-header></app-header><main class="ev-shell">
      <a class="ev-back" href="/events/">All events</a>
      ${event ? html`
        <article class="ev-article">
          <header class="ev-story-head"><div class="ev-kicker">${event.format} / ${event.venue}</div>
            <h1>${event.title}<span>.</span></h1><p>${event.summary}</p>
          </header>
          <aside class="ev-ticket" aria-label="Session details">${eventPoster(event)}
            <dl><div><dt>Date</dt><dd>${eventDate(event, {dateStyle: "full"})}</dd></div>
            <div><dt>Starts</dt><dd>${eventDate(event, {hour: "2-digit", minute: "2-digit"})} IST (UTC+5:30)</dd></div>
            <div><dt>Duration</dt><dd>${event.duration} minutes</dd></div>
            <div><dt>Location</dt><dd>${event.venue}</dd></div></dl>
            ${event.preview ? html`<p class="ev-note">Sample event for this preview.</p>` : ""}
          </aside>
          <section class="ev-prose"><h2>About the session</h2><p>${event.introduction}</p>
            <p>${event.practice}</p><h2>Session outline</h2>
            <ol>${event.agenda.map(item => html`<li>${item}</li>`)}</ol>
          </section>
        </article>` : html`<h1>Event unavailable</h1><p>Browse the programme to find a session.</p>`}
    </main><app-footer></app-footer>`;
  }
}
