import "reflect-metadata";
import {expect, it, vi} from "vitest";
import {render} from "@ayu-sh-kr/dota-wrap/rendering";
import {EventProgrammeComponent} from "@app/components/events/event-programme/event-programme.component.ts";
import * as content from "@app/data/events-content.ts";

it("keeps draft selections when their year or page is out of view", () => {
  const sample = content.upcomingEvents(Date.parse("2026-12-01"))[0];
  const sessions = Array.from({length: 24}, (_, index) => ({
    ...sample, start: new Date(Date.UTC(2030, index, 10)).toISOString(),
    languages: [`Language ${String(index).padStart(2, "0")}`]
  }));
  const catalogue = vi.spyOn(content, "upcomingEvents").mockReturnValue(sessions);
  try {
    customElements.define("test-events-filter-browsing", EventProgrammeComponent);
    const picker = new EventProgrammeComponent();
    render(picker, picker.render());
    picker.toggleDock();
    const months = picker.querySelector<HTMLElement>('[data-event-group="month"]')!;
    const year2030 = months.querySelector<HTMLInputElement>('input[value="2030"]')!;
    const year2031 = months.querySelector<HTMLInputElement>('input[value="2031"]')!;
    const languages = picker.querySelector<HTMLElement>('[data-event-group="language"]')!;
    const choices = (group: HTMLElement) => [...group.querySelectorAll<HTMLInputElement>("[data-list] input")];
    const interaction = (target: HTMLElement) => ({target}) as unknown as Event;
    expect(choices(months)).toHaveLength(12);
    const january = choices(months)[0];
    january.checked = true;
    picker.changeChoice(interaction(january));
    year2031.checked = true;
    picker.browseOptions(interaction(year2031));
    expect(year2030.parentElement!.textContent).toContain("1 selected");
    expect(choices(months).every(input => input.value.endsWith("2031"))).toBe(true);
    expect(months.querySelector("[data-month-caption]")?.textContent).toBe("2031");
    year2030.checked = true;
    picker.browseOptions(interaction(year2030));
    expect(choices(months)[0].checked).toBe(true);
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
    expect(singleYear.querySelectorAll(".event-month-column [data-list] input")).toHaveLength(3);
  } finally {
    catalogue.mockRestore();
  }
});
