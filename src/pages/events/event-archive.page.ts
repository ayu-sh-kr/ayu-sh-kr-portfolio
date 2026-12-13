import {renderEventCard} from "@app/components/events/event-card.ts";
import {eventSeo, pastEvents} from "@app/configs/events.config.ts";
import {eventCopy, eventDate, eventHref} from "@app/data/events-content.ts";
import {toSEO} from "@app/utils/seo.utils.ts";
import {Component, DotaPageElement, type SEO} from "@ayu-sh-kr/dota-wrap/core";
import {html, type TemplateResult} from "@ayu-sh-kr/dota-wrap/rendering";
import {Route} from "@ayu-sh-kr/dota-wrap/router";

/** Gives guides a permanent link from the /events/archive route after the programme ends. */
@Route({path: "/events/archive", ssr: true})
@Component({selector: "event-archive-page", shadow: false})
export class EventArchivePage extends DotaPageElement {
  constructor() {
    super();
  }

  /** Uses a separate title and description for this collection of past event guides. */
  get seo(): SEO {
    return toSEO(eventSeo("archive"));
  }

  /** Lists ended events by their starting month in the venue's time zone, newest first. */
  render(): TemplateResult {
    const groups = new Map<string, ReturnType<typeof pastEvents>>();
    for (const event of pastEvents()) {
      const month = eventDate(event, {month: "long", year: "numeric"});
      const group = groups.get(month) ?? [];
      group.push(event);
      groups.set(month, group);
    }

    return html`
      <app-header></app-header>
      <main class="news-index-main">
        <header class="news-hero layout-content layout-section-hero">
          <div class="news-hero-content">
            <a class="news-back-link" href="${eventHref("")}">${eventCopy.back}</a>
            <h1 class="news-hero-title type-section">${eventCopy.archive.title}</h1>
            <p class="news-lede type-lede">${eventCopy.archive.description}</p>
          </div>
        </header>
        <section class="layout-content layout-section layout-section-flush" aria-label="${eventCopy.archive.link}">
          <div class="layout-section-sm">
            ${[...groups].map(([month, events]) => html`
              <section class="news-month">
                <div class="news-month-heading"><h2 class="news-label">${month}</h2></div>
                ${events.map(event => renderEventCard(event))}
              </section>
            `)}
            ${groups.size ? "" : html`<p class="news-lede">${eventCopy.archive.empty}</p>`}
          </div>
        </section>
      </main>
      <app-footer></app-footer>
    `;
  }
}
