import {renderFilterDock} from "@app/components/navigation/filter-dock/filter-dock.ts";
import {BaseElement, BindEvent, Component, WindowListener} from "@ayu-sh-kr/dota-wrap/core";
import {html, type TemplateResult} from "@ayu-sh-kr/dota-wrap/rendering";
import {eventCopy, eventFilterKeys, eventHref, eventDate, upcomingEvents} from "@app/data/events-content.ts";
import {eventSchedule} from "../event-schedule.ts";

/** The Events feed uses the Dispatch month groups, note rows and filter pills. */
@Component({selector: "event-programme", shadow: false})
export class EventProgrammeComponent extends BaseElement {
  /** Opens the panel above its trigger and gives keyboard users direct access to its first group. */
  @BindEvent({event: "click", id: "[data-news-dock-toggle]"})
  toggleDock(): void {
    const toggle = this.querySelector("[data-news-dock-toggle]");
    this.setDockOpen(toggle?.getAttribute("aria-expanded") !== "true");
  }

  /** Matches the Dispatch keyboard shortcut and returns focus to the trigger on Escape. */
  @WindowListener({event: "keydown"})
  handleKeyboard(event: KeyboardEvent): void {
    if (event.key === "Escape" && this.querySelector("[data-news-dock-panel]:not([hidden])")) {
      this.setDockOpen(false);
      this.querySelector<HTMLButtonElement>("[data-news-dock-toggle]")?.focus();
    }
    if (event.key.toLowerCase() === "f" && !event.metaKey && !event.altKey && !event.ctrlKey &&
        !(event.target as HTMLElement)?.closest?.("input, select, textarea, [contenteditable=true]")) {
      event.preventDefault();
      this.setDockOpen(true);
    }
  }

  /** A pointer press outside the disclosure dismisses it without moving the reader's focus. */
  @WindowListener({event: "pointerdown"})
  closeOutside(event: PointerEvent): void {
    if (event.target instanceof Node && !this.querySelector("[data-news-dock]")?.contains(event.target)) {
      this.setDockOpen(false);
    }
  }

  /** Synchronizes the button and panel after the feed replaces its HTML. */
  private setDockOpen(open: boolean): void {
    const panel = this.querySelector<HTMLElement>("[data-news-dock-panel]");
    if (!panel) return;
    panel.hidden = !open;
    this.querySelector("[data-news-dock-toggle]")?.setAttribute("aria-expanded", String(open));
    if (open) panel.querySelector<HTMLButtonElement>("button")?.focus();
  }

  /** Each control changes one dimension while preserving the other in the listing URL. */
  @BindEvent({event: "click", id: "[data-event-filter]"})
  changeFilter(event: Event): void {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-event-filter]");
    if (!button) return;

    const url = new URL(window.location.href);
    const key = button.dataset.eventFilter!;
    const value = button.value;
    if (key === "clear") {
      for (const filter of eventFilterKeys) url.searchParams.delete(filter);
    } else if (value) {
      url.searchParams.set(key, value);
    } else {
      url.searchParams.delete(key);
    }
    window.history.replaceState(window.history.state, "", url);
    this.updateHTML();
    this.setDockOpen(true);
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
    const languages = [...new Set(sessions.flatMap(event => event.languages ?? []))].sort();
    const frameworks = [...new Set(sessions.flatMap(event => event.frameworks ?? []))].sort();
    const language = languages.find(value => value === query.get("language")) ?? "";
    const framework = frameworks.find(value => value === query.get("framework")) ?? "";
    const active = [category, month, language, framework].filter(Boolean);
    const results = sessions.filter(event =>
      (!category || event.format === category) && (!month || monthOf(event) === month) &&
      (!language || event.languages?.includes(language)) && (!framework || event.frameworks?.includes(framework))
    );
    const resultLabel = results.length === 1 ? eventCopy.event : eventCopy.events;
    const description = [eventCopy.filters, `${results.length} ${resultLabel}`, ...active].join(", ");
    const visibleMonths = [...new Set(results.map(monthOf))];

    return html`<main class="news-index-main">
      <header class="news-hero layout-content layout-section-hero">
        <div class="news-hero-content">
          <h1 class="news-hero-title type-section">${eventCopy.title}</h1>
          <p class="news-lede type-lede">${eventCopy.lede}</p>
        </div>
      </header>
      <section class="layout-content layout-section layout-section-flush" aria-label="${eventCopy.calendar}">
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
      ${renderFilterDock("event-filter-panel", eventCopy.filters, results.length, active.length > 0,
        description, html`
        <div class="layout-stack layout-stack-lg">
          ${this.filterGroup("category", eventCopy.category, categories, category)}
          ${this.filterGroup("month", eventCopy.month, months, month)}
          ${this.filterGroup("language", eventCopy.language, languages, language)}
          ${this.filterGroup("framework", eventCopy.framework, frameworks, framework)}
          <div class="layout-row">
            <p class="news-meta" role="status">${results.length} ${resultLabel}</p>
            ${active.length ? html`<button type="button" class="app-link app-link--text" data-event-filter="clear">${eventCopy.clear}</button>` : ""}
          </div>
        </div>
      `)}
    </main>`;
  }
}
