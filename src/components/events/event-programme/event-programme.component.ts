import {BaseElement, BindEvent, Component} from "@ayu-sh-kr/dota-wrap/core";
import {html, type TemplateResult} from "@ayu-sh-kr/dota-wrap/rendering";
import {eventCopy, eventHref, eventDate, upcomingEvents} from "@app/data/events-content.ts";
import {eventSchedule} from "../event-schedule.ts";

/** The Events feed uses the Dispatch month groups, note rows and filter pills. */
@Component({selector: "event-programme", shadow: false})
export class EventProgrammeComponent extends BaseElement {
  /** Each control changes one dimension while preserving the other in the listing URL. */
  @BindEvent({event: "click", id: "[data-event-filter]"})
  changeFilter(event: Event): void {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-event-filter]");
    if (!button) return;

    const url = new URL(window.location.href);
    const key = button.dataset.eventFilter!;
    const value = button.value;
    if (key === "clear") {
      url.searchParams.delete("category");
      url.searchParams.delete("month");
    } else if (value) {
      url.searchParams.set(key, value);
    } else {
      url.searchParams.delete(key);
    }
    window.history.replaceState(window.history.state, "", url);
    this.updateHTML();
    const focusKey = key === "clear" ? "category" : key;
    this.querySelector<HTMLButtonElement>(`[data-event-filter="${focusKey}"][aria-pressed="true"]`)?.focus();
  }

  /** Builds a labelled, single-choice filter using the same pressed states as Dispatch. */
  private filterGroup(key: string, label: string, options: string[], selected: string) {
    return html`<fieldset class="layout-stack layout-stack-xs">
      <legend class="news-label">${label}</legend>
      <div class="layout-row layout-row-tight">
        ${["", ...options].map(option => html`<button type="button" class="news-filter"
          data-event-filter="${key}" value="${option}" aria-pressed="${selected === option}">
          ${option || eventCopy.all}
        </button>`)}
      </div>
    </fieldset>`;
  }

  /** Derives options from all upcoming sessions so either filter remains independently adjustable. */
  render(): TemplateResult {
    const sessions = upcomingEvents();
    const monthOf = (event: typeof sessions[number]) => eventDate(event, {month: "long", year: "numeric"});
    const categories = [...new Set(sessions.map(event => event.format))];
    const months = [...new Set(sessions.map(monthOf))];
    const query = new URLSearchParams(window.location.search);
    const category = categories.find(value => value === query.get("category")) ?? "";
    const month = months.find(value => value === query.get("month")) ?? "";
    const results = sessions.filter(event => (!category || event.format === category) && (!month || monthOf(event) === month));
    const visibleMonths = [...new Set(results.map(monthOf))];

    return html`<main class="news-index-main">
      <header class="news-hero layout-content layout-section-hero">
        <div class="news-hero-content">
          <h1 class="news-hero-title type-section">${eventCopy.title}</h1>
          <p class="news-lede type-lede">${eventCopy.lede}</p>
        </div>
      </header>
      <section class="layout-content layout-section layout-section-flush" aria-label="${eventCopy.calendar}">
        <div class="layout-stack layout-stack-lg">
          ${this.filterGroup("category", eventCopy.category, categories, category)}
          ${this.filterGroup("month", eventCopy.month, months, month)}
          <div class="layout-row">
            <p class="news-meta" role="status">${results.length} ${results.length === 1 ? eventCopy.event : eventCopy.events}</p>
            ${category || month ? html`<button type="button" class="app-link app-link--text" data-event-filter="clear">${eventCopy.clear}</button>` : ""}
          </div>
        </div>
        <div class="layout-section-sm">
          ${visibleMonths.map(label => html`<section class="news-month">
            <div class="news-month-heading"><h2 class="news-label">${label}</h2></div>
            ${results.filter(event => monthOf(event) === label).map(event => html`
              <article class="news-note is-visible">
                <div class="news-note-head layout-row layout-row-tight">${eventSchedule(event)}</div>
                <h3 class="news-note-title"><a href="${eventHref(window.location.search, event.slug)}">${event.title}</a></h3>
                <p class="news-note-body">${event.summary}</p>
                <div class="news-note-foot layout-row"><span class="news-tag">${event.format}</span></div>
              </article>`)}
          </section>`)}
          ${results.length ? "" : html`<p class="news-lede">${sessions.length ? eventCopy.noMatches : eventCopy.empty}</p>`}
        </div>
        ${results.some(event => event.preview) ? html`<p class="news-meta">${eventCopy.sampleProgramme}</p>` : ""}
      </section>
    </main>`;
  }
}
