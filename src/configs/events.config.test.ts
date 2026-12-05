import {readFileSync} from "node:fs";
import {resolve} from "node:path";
import {expect, it} from "vitest";
import {eventStatus} from "../data/events-content.ts";
import {filterValues} from "../components/events/event-programme/event-selection.ts";
import {events, eventSeo, upcomingEvents} from "./events.config.ts";

it("maps each unique event permalink to its Markdown title, metadata and local assets", () => {
  expect(new Set(events.map(event => event.slug)).size).toBe(events.length);
  for (const event of events) {
    expect(event.document).toBe(`/events/${event.slug}.md`);
    const markdown = readFileSync(resolve("public", "." + event.document), "utf8");
    expect(markdown.split("\n")[0]).toBe(`# ${event.title}`);
    expect(event.keywords.length).toBeGreaterThan(0);
    expect(eventSeo(event)).toMatchObject({description: event.summary, ogDescription: event.summary, keywords: event.keywords});
    for (const [, asset] of markdown.matchAll(/\]\((\/events\/assets\/[^)]+)\)/g)) {
      expect(readFileSync(resolve("public", "." + asset)).length).toBeGreaterThan(0);
    }
  }
});

it("keeps a cross-month conference visible until the end of its final local day", () => {
  const event = events.find(item => item.slug === "aws-reinvent-2026")!;
  expect(filterValues(event, "month")).toEqual(["November 2026", "December 2026"]);
  expect(eventStatus(event, Date.parse(event.start) - 1)).toBe("Upcoming");
  expect(eventStatus(event, Date.parse(event.start))).toBe("Ongoing");
  expect(upcomingEvents(Date.parse(event.end) - 1)).toContain(event);
  expect(eventStatus(event, Date.parse(event.end))).toBe("Ended");
  expect(upcomingEvents(Date.parse(event.end))).not.toContain(event);
});

it("keeps the CNCF on-demand window open through the organiser’s last published minute", () => {
  const event = events.find(item => item.slug === "cncf-bare-metal-kubernetes-2026")!;
  const lastMinute = Date.parse("2026-12-10T23:59:00-08:00");

  expect(Date.parse(event.start)).toBe(Date.parse("2026-12-10T00:01:00-08:00"));
  expect(eventStatus(event, lastMinute + 59_999)).toBe("Ongoing");
  expect(eventStatus(event, lastMinute + 60_000)).toBe("Ended");
});
