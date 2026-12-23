import "reflect-metadata";
import {expect, it, vi} from "vitest";
import {render} from "@ayu-sh-kr/dota-wrap/rendering";
import {EventProgrammeComponent} from "@app/components/events/event-programme/event-programme.component.ts";
import * as content from "@app/configs/events.config.ts";

customElements.define("test-events-filter-browsing", EventProgrammeComponent);

it("keeps draft selections when their year or page is out of view", () => {
  const sample = content.upcomingEvents(Date.parse("2026-12-01"))[0];
  const sessions = Array.from({length: 24}, (_, index) => ({
    ...sample, start: new Date(Date.UTC(2030, index, 10)).toISOString(),
    end: new Date(Date.UTC(2030, index, 11)).toISOString(),
    languages: [`Language ${String(index).padStart(2, "0")}`]
  }));
  const catalogue = vi.spyOn(content, "upcomingEvents").mockReturnValue(sessions);
  const previousUrl = window.location.href;
  window.history.replaceState(null, "", "?dates=all");
  try {
    const picker = new EventProgrammeComponent();
    render(picker, picker.render());
    picker.toggleDock();
    const months = picker.querySelector<HTMLElement>('[data-event-group="month"]')!;
    const year2030 = months.querySelector<HTMLInputElement>('input[value="2030"]')!;
    const year2031 = months.querySelector<HTMLInputElement>('input[value="2031"]')!;
    const languages = picker.querySelector<HTMLElement>('[data-event-group="language"]')!;
    const choices = (group: HTMLElement) => [...group.querySelectorAll<HTMLInputElement>("[data-list] input")];
    const interaction = (target: HTMLElement) => ({target}) as unknown as Event;
    const monthPills = () => [...months.querySelectorAll<HTMLButtonElement>("[data-filter-value]")];
    expect(monthPills()).toHaveLength(12);
    const january = monthPills()[0];
    picker.toggleMonth(interaction(january));
    expect(monthPills()[0]).toBe(january);
    expect(months.querySelector("[data-selected-months]")?.textContent).toContain("January 2030");
    year2031.checked = true;
    picker.browseOptions(interaction(year2031));
    const yearCount = months.querySelector<HTMLElement>('[data-year-label="2030"]')!;
    expect(yearCount.textContent).toBe("1");
    expect(yearCount.title).toBe("1 month selected");
    expect(year2030.getAttribute("aria-label")).toBe("2030, 1 month selected");
    expect(monthPills().every(pill => pill.dataset.filterValue!.endsWith("2031"))).toBe(true);
    expect(months.querySelector("[data-month-caption]")?.textContent).toBe("2031");
    picker.toggleMonth(interaction(monthPills()[0]));
    picker.removeMonth(interaction(months.querySelector('[data-remove-month][value="January 2031"]')!));
    expect(monthPills()[0].getAttribute("aria-pressed")).toBe("false");
    expect(months.querySelectorAll("[data-remove-month]")).toHaveLength(1);
    year2030.checked = true;
    picker.browseOptions(interaction(year2030));
    expect(monthPills()[0].getAttribute("aria-pressed")).toBe("true");
    picker.clearDraft();
    expect(choices(languages)).toHaveLength(6);
    picker.pageChoices(interaction(languages.querySelector('[data-page-step="1"]')!));
    const selected = choices(languages)[0];
    expect(selected.value).toBe("Language 06");
    selected.checked = true;
    picker.changeChoice(interaction(selected));
    const search = languages.querySelector<HTMLInputElement>("[data-search]")!;
    search.value = "23";
    picker.browseOptions(interaction(search));
    expect(choices(languages).map(input => input.value)).toEqual(["Language 23"]);
    expect(picker.querySelector("[data-event-apply]")!.textContent).toContain("1 event");
    search.value = "06";
    picker.browseOptions(interaction(search));
    expect(choices(languages)[0].checked).toBe(true);

    catalogue.mockReturnValue(sessions.slice(0, 3));
    const singleYear = new EventProgrammeComponent();
    render(singleYear, singleYear.render());
    singleYear.toggleDock();
    expect(singleYear.querySelector("[data-year-choice]")).toBeNull();
    expect(singleYear.querySelector("[data-month-caption]")?.textContent).toBe("2030");
    expect(singleYear.querySelectorAll(".event-month-column [data-filter-value]")).toHaveLength(3);
  } finally {
    window.history.replaceState(null, "", previousUrl);
    catalogue.mockRestore();
  }
});

it("highlights one matching event and lists other candidates without a recency tag", () => {
  const previousUrl = window.location.href;
  const now = Date.parse("2026-12-11T18:00:00Z");
  const clock = vi.spyOn(Date, "now").mockReturnValue(now);
  const candidates = content.upcomingEvents(now).filter(event => event.highlighted);
  const [first, second] = candidates;
  const catalogue = vi.spyOn(content, "upcomingEvents").mockReturnValue([
    {...first, addedAt: new Date(now).toISOString()},
    {...second, addedAt: new Date(now).toISOString()},
  ]);
  const visit = (url: string) => {
    window.history.replaceState(null, "", url);
    const programme = new EventProgrammeComponent();
    render(programme, programme.render());
    return programme;
  };
  try {
    const programme = visit("/events/?dates=all");
    expect(programme.querySelectorAll(".event-highlight")).toHaveLength(1);
    expect(programme.querySelector(".event-highlight h2")?.textContent).toBe(first.title);
    expect(programme.querySelector(".news-note-title")?.textContent).toBe(second.title);
    expect([...programme.querySelectorAll(".news-tag")].map(tag => tag.textContent?.trim()))
      .not.toContain("Recently added");

    const latest = visit("/events/?dates=all&sort=latest");
    expect(latest.querySelectorAll(".event-highlight")).toHaveLength(1);
    expect(latest.querySelector(".event-highlight h3")?.textContent).toBe(first.title);
    expect(latest.querySelector(".news-month-heading + article .news-note-title")?.textContent).toBe(second.title);
  } finally {
    window.history.replaceState(null, "", previousUrl);
    catalogue.mockRestore();
    clock.mockRestore();
  }
});

it("opens on this month and preserves broad selections across sorted result pages and article links", () => {
  const previousUrl = window.location.href;
  const sample = content.upcomingEvents(Date.parse("2026-12-01"))[0];
  const sessions = Array.from({length: 18}, (_, i) => ({
    ...sample, highlighted: false, slug: `event-${i}`, title: `Conference ${i}`,
    addedAt: new Date(Date.UTC(2029, 0, i === 4 ? 30 : i + 1)).toISOString(),
    start: new Date(Date.UTC(2030, i, 10)).toISOString(),
    end: new Date(Date.UTC(2030, i, 11)).toISOString(),
  }));
  const catalogue = vi.spyOn(content, "upcomingEvents").mockReturnValue(sessions);
  const clock = vi.spyOn(Date, "now").mockReturnValue(Date.UTC(2030, 0, 1, 12));
  const visit = (url: string) => {
    window.history.replaceState(null, "", url);
    const programme = new EventProgrammeComponent();
    render(programme, programme.render());
    return programme;
  };
  try {
    const month = visit("/events/");
    month.toggleDock();
    expect([...month.querySelectorAll<HTMLElement>("[data-event-group]")].map(group => group.dataset.eventGroup))
      .toEqual(["month", "category", "language", "framework"]);
    expect(month.querySelector("[data-filter-value][aria-pressed=true]")?.getAttribute("data-filter-value")).toBe("January 2030");
    expect(month.querySelectorAll("[data-event-choice]:checked")).toHaveLength(0);
    expect(month.querySelectorAll('[aria-label="On the calendar"] .news-note-title')).toHaveLength(1);
    const controls = month.querySelector('nav[aria-label="Event controls"]')!;
    expect(controls.children).toHaveLength(3);
    expect(controls.querySelector('a[href="/events/archive/"]')?.getAttribute("aria-label")).toBe("Past events");
    const sortMenu = controls.querySelector("details")!;
    expect(sortMenu.open).toBe(false);
    expect(sortMenu.querySelector("summary")?.getAttribute("aria-label")).toBe("Sort events, Soonest");
    expect(sortMenu.querySelectorAll("[data-event-sort]")).toHaveLength(3);

    const upcoming = month.querySelector('[aria-labelledby="more-upcoming-title"]')!;
    const cards = [...upcoming.querySelectorAll("article")];
    expect(cards.map(card => card.querySelector("h3 a")?.getAttribute("href")))
      .toEqual(sessions.slice(1).map(event => `/events/${event.slug}/`));
    expect(cards[0].querySelector("time")?.getAttribute("datetime")).toBe(sessions[1].start);
    expect(cards[0].textContent).toContain(sessions[1].venue);
    expect(cards[0].textContent).toContain(sessions[1].summary);
    expect(cards[0].textContent).toContain(sessions[1].format);

    const dateToggle = controls.querySelector<HTMLAnchorElement>('a[aria-label="All upcoming"]')!;
    expect(dateToggle.getAttribute("href")).toBe("/events/?dates=all");
    const all = visit(dateToggle.href);
    expect(all.querySelector("#more-upcoming-title")).toBeNull();
    expect(all.querySelector('a[aria-label="This month"]')?.getAttribute("href")).toBe("/events/");
    expect(all.querySelectorAll(".news-note-title")).toHaveLength(15);
    const shortList = visit("/events/?month=January+2030&month=February+2030");
    const sortLink = shortList.querySelector<HTMLAnchorElement>('[data-event-sort="latest"]')!;
    expect(sortLink.querySelector('dota-icon[aria-hidden="true"]')).toBeTruthy();
    expect(visit(sortLink.href).querySelector(".news-note-title")?.textContent).toBe("Conference 1");
    const latest = visit(all.querySelector<HTMLAnchorElement>('[data-event-sort="latest"]')!.href);
    expect(latest.querySelector(".news-note-title")?.textContent).toBe("Conference 17");
    expect(latest.querySelector(".event-sort-menu summary")?.getAttribute("aria-label")).toBe("Sort events, Latest start");
    expect(latest.querySelector("[data-event-sort][aria-current=true]")?.textContent?.trim()).toBe("Latest start");
    const added = visit(all.querySelector<HTMLAnchorElement>('[data-event-sort="added"]')!.href);
    expect(added.querySelector(".news-note-title")?.textContent).toBe("Conference 4");
    expect(added.querySelector(".news-month-heading")?.textContent).toContain("Added 30 Jan 2029");
    expect(added.querySelector(".archive-key[href]")?.getAttribute("href")).toBe("/events/?dates=all&sort=added&page=2");
    const last = visit(latest.querySelector<HTMLAnchorElement>('[rel="next"]')!.href);
    expect(last.querySelectorAll(".news-note-title")).toHaveLength(3);
    expect(last.querySelector(".news-note-title a")?.getAttribute("href")).toBe("/events/event-2/?dates=all&sort=latest&page=2");
    expect(last.querySelector('[rel="prev"]')?.getAttribute("href")).toBe("/events/?dates=all&sort=latest");
  } finally {
    window.history.replaceState(null, "", previousUrl);
    catalogue.mockRestore();
    clock.mockRestore();
  }
});
