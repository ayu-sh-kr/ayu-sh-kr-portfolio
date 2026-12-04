import {DOTA_FAQ_ACCORDION_CLASS, DOTA_FAQ_ACCORDION_CONFIG} from "@app/components/utils/faq/dota-faq-accordion.ts";
import {filterValues, matchesSelection, type EventFilterKey} from "./event-selection.ts";
import {renderFilterDock} from "@app/components/navigation/filter-dock/filter-dock.ts";
import {BaseElement, BindEvent, Component, WindowListener} from "@ayu-sh-kr/dota-wrap/core";
import {html, type TemplateResult} from "@ayu-sh-kr/dota-wrap/rendering";
import {eventCopy, eventCountLabel, eventFilterKeys, eventHref, eventDate, upcomingEvents} from "@app/data/events-content.ts";
import {eventSchedule, eventTags} from "../event-schedule.ts";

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
    if (!panel || panel.hidden === !open) return;
    panel.hidden = !open;
    this.querySelector("[data-news-dock-toggle]")?.setAttribute("aria-expanded", String(open));
    if (open) {
      // Dota's description property accepts text. Move the actual form controls into
      // its rendered content so their checked state and event bindings are preserved.
      for (const group of panel.querySelectorAll<HTMLElement>("[data-event-group]")) {
        const content = group.querySelector(".accordion-content");
        const choices = group.querySelector<HTMLElement>("[data-choices]");
        if (content && choices && choices.parentElement !== content) {
          content.replaceChildren(choices);
          choices.hidden = false;
        }
        const header = group.querySelector<HTMLButtonElement>("button[aria-expanded]");
        const summary = group.querySelector<HTMLElement>("[data-summary]");
        if (header && summary && summary.parentElement !== header) {
          header.insertBefore(summary, header.lastElementChild);
          summary.hidden = false;
        }
      }
      const applied = new URLSearchParams(window.location.search);
      for (const input of panel.querySelectorAll<HTMLInputElement>("input[type=checkbox]")) {
        input.checked = applied.getAll(input.name).includes(input.value);
      }
      this.previewSelection();
      panel.querySelector<HTMLButtonElement>("dota-accordion button")?.focus();
    }
  }

  /** Reads the pending choices from native checkboxes. The URL continues to represent the applied feed. */
  private draft(): URLSearchParams {
    const params = new URLSearchParams();
    for (const input of this.querySelectorAll<HTMLInputElement>("input[type=checkbox]:checked")) {
      params.append(input.name, input.value);
    }
    return params;
  }

  /** Refreshes group summaries, contextual option counts and the apply action without replacing focused controls. */
  @BindEvent({event: "change", id: "[data-event-choice]"})
  previewSelection(): void {
    const draft = this.draft();
    const sessions = upcomingEvents();
    for (const key of eventFilterKeys) {
      const candidates = sessions.filter(event => matchesSelection(event, draft, key));
      const group = this.querySelector<HTMLElement>(`[data-event-group="${key}"]`);
      if (!group) continue;
      group.querySelector("[data-summary]")!.textContent = draft.getAll(key).join(eventCopy.listSeparator) || eventCopy.all;
      for (const input of group.querySelectorAll<HTMLInputElement>("input")) {
        const count = candidates.filter(event => filterValues(event, key).includes(input.value)).length;
        input.closest("label")!.querySelector("[data-option-count]")!.textContent = String(count);
        input.disabled = !input.checked && count === 0;
      }
    }
    const count = sessions.filter(event => matchesSelection(event, draft)).length;
    const apply = this.querySelector<HTMLButtonElement>("[data-event-apply]")!;
    apply.textContent = count ? `${eventCopy.show} ${eventCountLabel(count)}` : eventCopy.noAvailable;
    apply.disabled = !count;
    this.querySelector<HTMLButtonElement>("[data-event-clear]")!.disabled = !draft.size;
  }

  /** Clearing edits the draft, allowing dismissal to restore the previous choices. */
  @BindEvent({event: "click", id: "[data-event-clear]"})
  clearDraft(): void {
    for (const input of this.querySelectorAll<HTMLInputElement>("input[type=checkbox]")) input.checked = false;
    this.previewSelection();
  }

  /** Commits all groups at once, closes the disclosure and returns focus to the result count. */
  @BindEvent({event: "click", id: "[data-event-apply]"})
  applyDraft(): void {
    const draft = this.draft();
    const url = new URL(window.location.href);
    for (const key of eventFilterKeys) url.searchParams.delete(key);
    draft.forEach((value, key) => url.searchParams.append(key, value));
    window.history.replaceState(window.history.state, "", url);
    this.updateHTML();
    this.querySelector<HTMLButtonElement>("[data-news-dock-toggle]")?.focus();
  }

  /** The shared portfolio accordion owns the trigger, open state, keyboard behavior and motion. */
  private filterGroup(key: EventFilterKey, options: string[]) {
    return html`<div data-event-group="${key}">
      <dota-accordion classname="${DOTA_FAQ_ACCORDION_CLASS}" config="${DOTA_FAQ_ACCORDION_CONFIG}"
        header="${eventCopy[key]}" description=""></dota-accordion>
      <span hidden class="news-meta event-choice-summary" data-summary>${eventCopy.all}</span>
      <div hidden data-choices role="group" aria-label="${eventCopy[key]}">
        ${options.map(option => html`<label class="event-choice-row">
          <input type="checkbox" data-event-choice name="${key}" value="${option}">
          <span>${option}</span><span class="news-meta news-number" data-option-count></span>
        </label>`)}
      </div>
    </div>`;
  }

  /** Renders only applied choices in the chronological feed; unsupported deep-link values are ignored. */
  render(): TemplateResult {
    const sessions = upcomingEvents();
    const monthOf = (event: typeof sessions[number]) => eventDate(event, {month: "long", year: "numeric"});
    const groups = eventFilterKeys.map(key => ({
      key, options: [...new Set(sessions.flatMap(event => filterValues(event, key)))]
    }));
    const query = new URLSearchParams(window.location.search);
    const applied = new URLSearchParams();
    for (const {key, options} of groups) {
      for (const value of options) if (query.getAll(key).includes(value)) applied.append(key, value);
    }
    const active = [...applied.values()];
    const results = sessions.filter(event => matchesSelection(event, applied));
    const description = [eventCopy.filters, eventCountLabel(results.length), ...active].join(eventCopy.listSeparator);
    const highlights = results.filter(event => event.highlighted);
    const calendar = results.filter(event => !event.highlighted);
    const visibleMonths = [...new Set(calendar.map(monthOf))];

    return html`<main class="news-index-main">
      <header class="news-hero layout-content layout-section-hero">
        <div class="news-hero-content">
          <p class="news-eyebrow">${eventCopy.hero.eyebrow}</p>
          <h1 class="news-hero-title type-section">${eventCopy.hero.titleBeforeAccent} <span>${eventCopy.hero.titleAccent}</span></h1>
          <p class="news-lede type-lede">${eventCopy.hero.summary}</p>
        </div>
      </header>
      ${highlights.length ? html`<section class="layout-content layout-section-sm layout-section-flush layout-stack layout-stack-lg" aria-label="${eventCopy.highlights}">
        ${highlights.map(event => html`<a class="blog-featured layout-stack" href="${eventHref(window.location.search, event.slug)}">
          <div class="layout-row layout-row-tight">${eventTags(event)}</div>
          <h2 class="type-subsection">${event.title}</h2>
          <p>${event.summary}</p>
          <div class="layout-row layout-row-tight">${eventSchedule(event)}</div>
        </a>`)}
      </section>` : ""}
      <section class="layout-content layout-section layout-section-flush" aria-label="${eventCopy.calendar}">
        <div class="layout-section-sm">
          ${visibleMonths.map(label => html`<section class="news-month">
            <div class="news-month-heading"><h2 class="news-label">${label}</h2></div>
            ${calendar.filter(event => monthOf(event) === label).map(event => html`
              <article class="news-note is-visible">
                <div class="news-note-head layout-row layout-row-tight">${eventSchedule(event)}</div>
                <h3 class="news-note-title"><a href="${eventHref(window.location.search, event.slug)}">${event.title}</a></h3>
                <p class="news-note-body">${event.summary}</p>
                <div class="news-note-foot layout-row">${eventTags(event)}</div>
              </article>`)}
          </section>`)}
          ${results.length ? "" : html`<p class="news-lede">${sessions.length ? eventCopy.noMatches : eventCopy.empty}</p>`}
        </div>
        ${results.some(event => event.preview) ? html`<p class="news-meta">${eventCopy.sampleProgramme}</p>` : ""}
      </section>
      ${renderFilterDock("event-filter-panel", eventCopy.filters, results.length, active.length > 0,
        description, html`
        <div class="event-choice-groups">
          ${groups.map(({key, options}) => this.filterGroup(key, options))}
        </div>
        <div class="event-choice-actions layout-row layout-row-split">
          <button class="app-link app-link--text" type="button" data-event-clear>${eventCopy.clear}</button>
          <button class="app-link app-link--button app-link--ink" type="button" data-event-apply aria-live="polite">${eventCopy.show}</button>
        </div>
      `)}
    </main>`;
  }
}
