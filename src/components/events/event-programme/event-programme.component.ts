import {upcomingEvents} from "@app/configs/events.config.ts";
import {renderFilterPill} from "@app/components/navigation/filter-pill/filter-pill.ts";
import {DOTA_FAQ_ACCORDION_CLASS, DOTA_FAQ_ACCORDION_CONFIG} from "@app/components/utils/faq/dota-faq-accordion.ts";
import {filterValues, matchesSelection, type EventFilterKey} from "./event-selection.ts";
import {renderFilterDock} from "@app/components/navigation/filter-dock/filter-dock.ts";
import {BaseElement, BindEvent, Component, HostListener, WindowListener} from "@ayu-sh-kr/dota-wrap/core";
import {html, render, type TemplateResult} from "@ayu-sh-kr/dota-wrap/rendering";
import {eventArchivePath, eventCopy, eventCountLabel, eventYearSelection, eventDockLabel, eventOptionRange, eventSelectionSummary, eventFilterKeys, eventHref, eventNavigationKeys} from "@app/data/events-content.ts";
import {renderEventCard} from "../event-card.ts";
import {renderEventGuideLinks} from "../event-guide-links.ts";
import {eventSchedule, eventTags} from "../event-schedule.ts";

import {renderArchivePagination} from "@app/components/navigation/archive-pagination/archive-pagination.ts";
import {archivePageCount, archiveSlice} from "@app/utils/archive-page.utils.ts";

/** No date parameter follows the reader's current month. An empty picker explicitly selects all dates. */
function programmeQuery(currentMonth: string) {
  const query = new URLSearchParams(window.location.search);
  if (!query.has("month") && query.get("dates") !== "all") query.set("month", currentMonth);
  return query;
}

/** Navigation changes one dimension while retaining filters and returning to page one. */
function viewLink(query: URLSearchParams, changes: Record<string, string | null>) {
  const next = new URLSearchParams(query);
  next.delete("page");
  for (const [key, value] of Object.entries(changes)) {
    if (value === null) next.delete(key);
    else next.set(key, value);
  }
  return eventHref(next.toString());
}

const OPTIONS_PER_PAGE = 6;
const addedDate = new Intl.DateTimeFormat("en-GB", {day: "numeric", month: "short", year: "numeric", timeZone: "UTC"});
const sortChoices = [
  {value: "soonest", label: eventCopy.soonest, icon: "lucide:arrow-up-narrow-wide"},
  {value: "latest", label: eventCopy.latest, icon: "lucide:arrow-down-wide-narrow"},
  {value: "added", label: eventCopy.recentlyAdded, icon: "lucide:calendar-plus"},
] as const;

/** The Events feed uses the Dispatch month groups, note rows and filter pills. */
@Component({selector: "event-programme", shadow: false})
export class EventProgrammeComponent extends BaseElement {
  private currentMonth = "";
  private pending = new URLSearchParams();
  private readonly options = new Map<EventFilterKey, string[]>();
  private readonly counts = new Map<EventFilterKey, Map<string, number>>();

  /** Opens the panel above its trigger and gives keyboard users direct access to its first group. */
  @BindEvent({event: "click", id: "[data-news-dock-toggle]"})
  toggleDock(): void {
    const toggle = this.querySelector("[data-news-dock-toggle]");
    this.setDockOpen(toggle?.getAttribute("aria-expanded") !== "true");
  }

  /** Escape dismisses the open controls and returns focus to their trigger. */
  @WindowListener({event: "keydown"})
  handleKeyboard(event: KeyboardEvent): void {
    if (event.key === "Escape") {
      const sortMenu = this.querySelector<HTMLDetailsElement>(".event-sort-menu[open]");
      if (sortMenu) {
        sortMenu.open = false;
        sortMenu.querySelector("summary")?.focus();
        return;
      }
      if (this.querySelector("[data-news-dock-panel]:not([hidden])")) {
        this.setDockOpen(false);
        this.querySelector<HTMLButtonElement>("[data-news-dock-toggle]")?.focus();
      }
    }
    if (event.key.toLowerCase() === "f" && !event.metaKey && !event.altKey && !event.ctrlKey &&
        !(event.target as HTMLElement)?.closest?.("input, select, textarea, [contenteditable=true]")) {
      event.preventDefault();
      this.setDockOpen(true);
    }
  }

  /** A pointer press outside an open control dismisses it and leaves focus with the pointer. */
  @WindowListener({event: "pointerdown"})
  closeOutside(event: PointerEvent): void {
    if (!(event.target instanceof Node)) return;
    if (!this.querySelector("[data-news-dock]")?.contains(event.target)) this.setDockOpen(false);

    const sortMenu = this.querySelector<HTMLDetailsElement>(".event-sort-menu[open]");
    if (sortMenu && !sortMenu.contains(event.target)) sortMenu.open = false;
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
      const query = programmeQuery(this.currentMonth);
      this.pending = new URLSearchParams();
      for (const key of eventFilterKeys) {
        const group = this.querySelector<HTMLElement>(`[data-event-group="${key}"]`)!;
        if (!group) continue;
        const valid = (this.options.get(key) ?? []).filter(value => query.getAll(key).includes(value));
        valid.forEach(value => this.pending.append(key, value));
        group.dataset.page = "0";
        const search = group.querySelector<HTMLInputElement>("[data-search]");
        if (search) search.value = "";
        const currentYear = valid[0]?.slice(-4) ?? this.options.get("month")?.[0]?.slice(-4);
        for (const radio of group.querySelectorAll<HTMLInputElement>("[data-year-choice]")) {
          radio.checked = radio.value === currentYear;
        }
      }
      this.previewSelection();
      panel.querySelector<HTMLButtonElement>("dota-accordion button")?.focus();
    }
  }

  /** Browsing a different year or searching options leaves off-screen selections in the draft. */
  @HostListener({event: "input"})
  browseOptions(event: Event): void {
    const control = event.target as HTMLInputElement;
    if (!control.matches("[data-search], [data-year-choice]")) return;
    const group = control.closest<HTMLElement>("[data-event-group]")!;
    group.dataset.page = "0";
    const list = group.querySelector<HTMLElement>("[data-list]")!;
    const previousHeight = list.clientHeight;
    this.drawChoices(group);
    list.scrollTop = 0;
    if (control.matches("[data-year-choice]") && previousHeight && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      list.getAnimations().forEach(animation => animation.cancel());
      list.animate([
        {height: `${previousHeight}px`, opacity: 0.72},
        {height: `${list.clientHeight}px`, opacity: 1}
      ], {duration: 220, easing: "ease-out"});
    }
  }

  /** Delegation keeps checkbox and paging interactions available when the visible window changes. */
  @HostListener({event: "change"})
  changeChoice(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.matches("[data-event-choice]")) return;
    if (input.checked) this.pending.append(input.name, input.value);
    else this.pending.delete(input.name, input.value);
    const owner = input.closest("[data-event-group]");
    this.previewSelection();
    owner?.querySelector<HTMLInputElement>(
      `input[data-event-choice][value="${CSS.escape(input.value)}"]`)?.focus();
  }

  /** Month pills share the Blog button and toggle independently in the draft. */
  @HostListener({event: "click"})
  toggleMonth(event: Event): void {
    const pill = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-filter-value]");
    if (!pill || pill.disabled) return;
    const month = pill.dataset.filterValue!;
    if (this.pending.getAll("month").includes(month)) this.pending.delete("month", month);
    else this.pending.append("month", month);
    this.previewSelection();
    pill.focus({preventScroll: true});
    const strip = this.querySelector<HTMLElement>("[data-selected-months]");
    if (strip && this.pending.getAll("month").includes(month)) {
      strip.scrollTo({left: strip.scrollWidth, behavior: "auto"});
    }
  }

  /** Removes a selected month across years and keeps keyboard focus within the picker. */
  @HostListener({event: "click"})
  removeMonth(event: Event): void {
    const chip = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-remove-month]");
    if (!chip) return;
    const month = chip.value;
    const strip = chip.parentElement!;
    const index = Array.from(strip.children).indexOf(chip);
    this.pending.delete("month", month);
    this.previewSelection();
    const adjacent = strip.children[Math.min(index, strip.children.length - 1)] as HTMLElement | null;
    const fallback = this.querySelector<HTMLElement>('[data-event-group="month"] .dota-faq-accordion-button');
    (adjacent ?? fallback)?.focus();
  }

  /** Move through matching options without rendering the entire catalogue into the panel. */
  @HostListener({event: "click"})
  pageChoices(event: Event): void {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-page-step]");
    if (!button) return;
    const group = button.closest<HTMLElement>("[data-event-group]")!;
    group.dataset.page = String(Number(group.dataset.page || 0) + Number(button.dataset.pageStep));
    this.drawChoices(group);
    if (button.disabled) group.querySelector<HTMLButtonElement>("[data-page-step]:not(:disabled)")?.focus();
  }

  /** Render a single year's months or one page of text matches. Draft values live outside this DOM window. */
  private drawChoices(group: HTMLElement): void {
    const key = group.dataset.eventGroup as EventFilterKey;
    const search = group.querySelector<HTMLInputElement>("[data-search]")?.value.trim().toLocaleLowerCase() ?? "";
    const year = group.querySelector<HTMLInputElement>("[data-year-choice]:checked")?.value;
    const caption = group.querySelector<HTMLElement>("[data-month-caption]");
    if (caption && year) caption.textContent = year;
    const matches = (this.options.get(key) ?? []).filter(value =>
      (!year || value.endsWith(year)) && value.toLocaleLowerCase().includes(search));
    const limit = key === "month" ? 12 : OPTIONS_PER_PAGE;
    const start = Number(group.dataset.page || 0) * limit;
    const selected = this.pending.getAll(key);
    for (const option of group.querySelectorAll<HTMLElement>("[data-year-label]")) {
      const label = option.dataset.yearLabel!;
      const total = selected.filter(value => value.endsWith(label)).length;
      const description = total ? eventYearSelection(total) : "";
      option.textContent = total ? String(total) : "";
      option.title = description;
      option.closest("label")?.control?.setAttribute("aria-label",
        description ? [label, description].join(eventCopy.listSeparator) : label);
    }
    const list = group.querySelector<HTMLElement>("[data-list]")!;
    if (key === "month") {
      // Preserve button identity during selection so focus, transitions and scroll position survive.
      const displayedYear = year ?? matches[0]?.slice(-4) ?? "";
      if (list.dataset.displayedYear !== displayedYear) {
        list.dataset.displayedYear = displayedYear;
        render(list, html`${matches.map(value => renderFilterPill(value,
          html`<span>${value.slice(0, 3)}</span><span class="news-meta news-number" data-month-count></span>`,
          false, value))}`);
      }
      for (const pill of list.querySelectorAll<HTMLButtonElement>("[data-filter-value]")) {
        const value = pill.dataset.filterValue!;
        const count = this.counts.get(key)?.get(value) ?? 0;
        const pressed = selected.includes(value);
        pill.setAttribute("aria-pressed", String(pressed));
        pill.setAttribute("aria-label", [value, eventCountLabel(count)].join(eventCopy.listSeparator));
        pill.querySelector("[data-month-count]")!.textContent = String(count);
        pill.disabled = !pressed && !count;
      }
      const strip = group.querySelector<HTMLElement>("[data-selected-months]")!;
      strip.closest<HTMLElement>(".event-date-summary")!.dataset.filled = String(selected.length > 0);
      if (strip.dataset.selection !== JSON.stringify(selected)) {
        strip.dataset.selection = JSON.stringify(selected);
        render(strip, html`${selected.map(value => html`<button type="button"
          class="form-choice input-sm input-round event-month-chip" data-remove-month value="${value}"
          aria-label="${eventCopy.removeMonth} ${value}">
          ${value}<span aria-hidden="true">×</span>
        </button>`)}`);
      }
      return;
    }
    const template = group.querySelector<HTMLTemplateElement>("template")!;
    list.replaceChildren(...matches.slice(start, start + limit).map(value => {
      const row = template.content.firstElementChild!.cloneNode(true) as HTMLLabelElement;
      const input = row.querySelector("input")!;
      const count = this.counts.get(key)?.get(value) ?? 0;
      input.name = key;
      input.value = value;
      input.checked = selected.includes(value);
      input.setAttribute("aria-label", [value, eventCountLabel(count)].join(eventCopy.listSeparator));
      row.querySelector("[data-option-label]")!.textContent = value;
      row.querySelector("[data-option-count]")!.textContent = String(count);
      return row;
    }));
    const pagination = group.querySelector<HTMLElement>("[data-pagination]")!;
    pagination.hidden = matches.length <= limit;
    pagination.querySelector<HTMLButtonElement>('[data-page-step="-1"]')!.disabled = !start;
    pagination.querySelector<HTMLButtonElement>('[data-page-step="1"]')!.disabled = start + limit >= matches.length;
    group.querySelector<HTMLElement>("[data-range]")!.textContent = matches.length > limit
      ? eventOptionRange(start + 1, Math.min(start + limit, matches.length), matches.length)
      : matches.length ? "" : search ? eventCopy.noOptions : eventCopy.noCategoryOptions;
  }

  /** Count each matching record once per group, then update only the bounded choice lists. */
  private previewSelection(): void {
    const draft = this.pending;
    const sessions = upcomingEvents();
    for (const key of eventFilterKeys) {
      const counts = new Map<string, number>();
      for (const event of sessions) {
        if (!matchesSelection(event, draft, key)) continue;
        for (const value of new Set(filterValues(event, key))) counts.set(value, (counts.get(value) ?? 0) + 1);
      }
      this.counts.set(key, counts);
      const group = this.querySelector<HTMLElement>(`[data-event-group="${key}"]`)!;
      if (!group) continue;
      group.querySelector("[data-summary]")!.textContent = eventSelectionSummary(draft.getAll(key));
      this.drawChoices(group);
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
    this.pending = new URLSearchParams();
    this.previewSelection();
  }

  /** Commits all groups at once, closes the disclosure and returns focus to the result count. */
  @BindEvent({event: "click", id: "[data-event-apply]"})
  applyDraft(): void {
    const draft = this.pending;
    const url = new URL(window.location.href);
    for (const key of eventFilterKeys) url.searchParams.delete(key);
    url.searchParams.delete("page");
    url.searchParams.delete("dates");
    if (!draft.has("month")) url.searchParams.set("dates", "all");
    draft.forEach((value, key) => url.searchParams.append(key, value));
    window.history.replaceState(window.history.state, "", url);
    this.updateHTML();
    this.querySelector<HTMLButtonElement>("[data-news-dock-toggle]")?.focus();
  }

  /** The shared portfolio accordion owns the trigger, open state, keyboard behavior and motion. */
  private filterGroup(key: EventFilterKey, options: string[]) {
    const years = key === "month" ? [...new Set(options.map(value => value.slice(-4)))] : [];
    return html`<div data-event-group="${key}">
      <dota-accordion classname="${DOTA_FAQ_ACCORDION_CLASS}" config="${DOTA_FAQ_ACCORDION_CONFIG}"
        header="${eventCopy[key]}" description=""></dota-accordion>
      <span hidden class="news-meta event-choice-summary" data-summary>${eventCopy.all}</span>
      <div hidden data-choices role="group" aria-label="${eventCopy[key]}">
        ${key !== "month" && options.length > OPTIONS_PER_PAGE ? html`
          <input type="search" class="form-control input-sm input-rounded-sm" data-search placeholder="${eventCopy.searchOptions[key]}"
            aria-label="${eventCopy.searchOptions[key]}">` : ""}
        ${key === "month" ? html`<div class="event-date-picker">
          ${years.length > 1 ? html`<div>
            <p class="news-meta event-picker-caption">${eventCopy.year}</p>
            <div class="event-years" role="radiogroup" aria-label="${eventCopy.year}">
              ${years.map(year => html`<label class="event-year-choice">
                <input type="radio" name="event-browse-year" data-year-choice value="${year}">
                <span>${year}</span>
                <small aria-hidden="true" class="news-tag news-number" data-year-label="${year}"></small>
              </label>`)}
            </div>
          </div>` : ""}
          <div class="event-month-column">
            <p class="news-meta event-picker-caption" data-month-caption>${years[0] ?? ""}</p>
            <div data-list></div>
          </div>
          <div class="event-date-summary" data-filled="false">
            <div class="event-selected-line"><span class="news-meta">${eventCopy.selectedMonths}</span><div class="event-selected-months" data-selected-months aria-label="${eventCopy.selectedMonths}" role="group"></div></div>
          </div>
        </div>` : html`<div data-list></div>`}
        <template><label class="event-choice-row">
          <input type="checkbox" data-event-choice>
          <span data-option-label></span><span class="news-meta news-number" data-option-count></span>
        </label></template>
        <p class="news-meta" data-range role="status"></p>
        <div data-pagination hidden>
          <button type="button" class="app-link app-link--text" data-page-step="-1">${eventCopy.previous}</button>
          <button type="button" class="app-link app-link--text" data-page-step="1">${eventCopy.next}</button>
        </div>
      </div>
    </div>`;
  }

  /** A lead card sits above the calendar. An inline card follows the heading of its month. */
  private featuredCard(event: ReturnType<typeof upcomingEvents>[number], inline = false) {
    return html`
      <a class="blog-featured event-highlight${inline ? " event-highlight--inline" : ""}"
        href="${eventHref(window.location.search, event.slug)}">
        <div class="layout-row layout-row-tight">${eventTags(event)}</div>
        ${inline
          ? html`<h3 class="type-subsection event-highlight-title">${event.title}</h3>`
          : html`<h2 class="type-subsection event-highlight-title">${event.title}</h2>`}
        <p>${event.summary}</p>
        <div class="layout-row event-highlight-schedule">${eventSchedule(event)}</div>
      </a>`;
  }

  /** Renders only applied choices in the chronological feed; unsupported deep-link values are ignored. */
  render(): TemplateResult {
    const sessions = upcomingEvents();
    this.currentMonth = new Intl.DateTimeFormat("en-GB", {month: "long", year: "numeric"}).format(Date.now());
    const raw = new URLSearchParams(window.location.search);
    const query = programmeQuery(this.currentMonth);
    const groups = eventFilterKeys.map(key => ({
      key, options: [...new Set(sessions.flatMap(event => filterValues(event, key)))]
    }));
    for (const {key, options} of groups) {
      if (key === "month" && query.getAll(key).includes(this.currentMonth) && !options.includes(this.currentMonth)) options.unshift(this.currentMonth);
      if (key !== "month") options.sort((left, right) => left.localeCompare(right));
      this.options.set(key, options);
    }
    const applied = new URLSearchParams();
    for (const {key, options} of groups) {
      for (const value of options) if (query.getAll(key).includes(value)) applied.append(key, value);
    }
    const active = [...applied.values()];
    const results = sessions.filter(event => matchesSelection(event, applied));
    const highlighted = results.find(event => event.highlighted);
    const description = [eventDockLabel(active), eventCountLabel(results.length), ...(active.length > 1 ? active : [])].join(eventCopy.listSeparator);
    const pages = archivePageCount(results.length);
    const page = Math.max(1, Math.min(pages, /^\d+$/.test(raw.get("page") ?? "") ? Number(raw.get("page")) : 1));
    const sortChoice = sortChoices.find(choice => choice.value === raw.get("sort")) ?? sortChoices[0];
    const sort = sortChoice.value;
    if (sort === "latest") results.reverse();
    if (sort === "added") results.sort((left, right) => Date.parse(right.addedAt) - Date.parse(left.addedAt));
    const visible = archiveSlice(results, page);
    const moreUpcoming = eventNavigationKeys.some(key => raw.has(key))
      ? []
      : sessions.filter(event => !visible.includes(event));
    const months = applied.getAll("month");
    const thisMonth = months.length === 1 && months[0] === this.currentMonth;
    const hasMonthSelection = months.length > 0;
    const dateAction = hasMonthSelection ? eventCopy.allUpcoming : eventCopy.thisMonth;
    const dateIcon = hasMonthSelection ? "lucide:calendar-range" : "lucide:calendar-days";
    const dateHref = viewLink(raw, {month: null, dates: hasMonthSelection ? "all" : null});
    const sortLabel = [eventCopy.sort, sortChoice.label].join(eventCopy.listSeparator);
    const leadEvent = pages === 1 && sort === "soonest" ? highlighted : undefined;
    const groupsByDate = new Map<string, typeof sessions>();
    for (const event of visible) {
      if (event === leadEvent) continue;
      const spans = filterValues(event, "month");
      const heading = sort === "added" ? eventCopy.addedOn(addedDate.format(new Date(event.addedAt)))
        : spans.find(value => months.includes(value)) ?? spans[0];
      if (!groupsByDate.has(heading)) groupsByDate.set(heading, []);
      groupsByDate.get(heading)!.push(event);
    }

    return html`<main class="news-index-main">
      <header class="news-hero layout-content layout-section-hero">
        <div class="news-hero-content">
          <p class="news-eyebrow">${eventCopy.hero.eyebrow}</p>
          <h1 class="news-hero-title type-section">${eventCopy.hero.titleBeforeAccent} <span>${eventCopy.hero.titleAccent}</span></h1>
          <p class="news-lede type-lede">${eventCopy.hero.summary}</p>
        </div>
      </header>
      <nav class="layout-content event-calendar-actions" aria-label="${eventCopy.controls}">
        <a class="event-toolbar-control" href="${eventArchivePath}"
          aria-label="${eventCopy.archive.link}" title="${eventCopy.archive.link}">
          <dota-icon name="lucide:archive" size="md" aria-hidden="true"></dota-icon>
          <span class="event-toolbar-label">${eventCopy.archive.link}</span>
        </a>
        <details class="event-sort-menu">
          <summary class="event-toolbar-control" aria-label="${sortLabel}" title="${sortLabel}">
            <dota-icon name="lucide:arrow-down-up" size="md" aria-hidden="true"></dota-icon>
            <span class="event-toolbar-label">${eventCopy.sort}</span>
          </summary>
          <ul class="event-sort-choices">
            ${sortChoices.map(choice => html`
              <li>
                <a class="event-sort-choice" data-event-sort="${choice.value}" aria-current="${sort === choice.value}"
                  href="${viewLink(raw, {sort: choice.value === "soonest" ? null : choice.value})}">
                  <dota-icon name="${choice.icon}" size="sm" aria-hidden="true"></dota-icon>
                  ${choice.label}
                </a>
              </li>`)}
          </ul>
        </details>
        <a class="event-toolbar-control" href="${dateHref}" aria-label="${dateAction}" title="${dateAction}">
          <dota-icon name="${dateIcon}" size="md" aria-hidden="true"></dota-icon>
          <span class="event-toolbar-label">${dateAction}</span>
        </a>
      </nav>
      ${leadEvent ? html`<section class="layout-content layout-section-sm layout-section-flush" aria-label="${eventCopy.highlight}">
        ${this.featuredCard(leadEvent)}
      </section>` : ""}
      <section class="layout-content layout-section layout-section-flush" aria-label="${eventCopy.calendar}">
        <div class="layout-section-sm">
          ${[...groupsByDate].map(([label, events]) => html`<section class="news-month">
            <div class="news-month-heading"><h2 class="news-label">${label}</h2></div>
            ${events.map(event => event === highlighted
              ? this.featuredCard(event, true)
              : renderEventCard(event, window.location.search))}
          </section>`)}
          ${results.length ? "" : html`<p class="news-lede">${sessions.length ? (thisMonth && active.length === 1 ? eventCopy.quietMonth : eventCopy.noMatches) : eventCopy.empty}</p>`}
        </div>
        ${renderArchivePagination(page, results.map(event => ({
          title: event.title, date: sort === "added" ? event.addedAt : event.start.slice(0, 10),
        })), target => viewLink(raw, {page: target === 1 ? null : String(target)}), eventCopy.pages, ["1", String(pages)])}
      </section>
      ${moreUpcoming.length ? html`
        <section class="layout-content layout-section layout-section-flush" aria-labelledby="more-upcoming-title">
          <h2 class="news-label" id="more-upcoming-title">${eventCopy.moreUpcoming}</h2>
          ${renderEventGuideLinks(moreUpcoming)}
        </section>
      ` : ""}
      ${renderFilterDock("event-filter-panel", eventDockLabel(active), results.length, active.length > 0,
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
