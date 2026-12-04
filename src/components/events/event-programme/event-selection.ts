import {type PortfolioEvent} from "@app/configs/events.config.ts";
import {eventFilterKeys} from "@app/data/events-content.ts";

/** Each query key allows several values. An omitted key includes every option in that group. */
export type EventFilterKey = typeof eventFilterKeys[number];

const monthLabel = new Intl.DateTimeFormat("en-GB", {month: "long", year: "numeric", timeZone: "UTC"});

/** Use the authored venue-local dates so a cross-month conference appears under both months. */
function programmeMonths(event: PortfolioEvent): string[] {
  const first = new Date(event.start.slice(0, 7) + "-01T00:00:00Z");
  const end = Date.parse(event.end.slice(0, 10) + "T00:00:00Z");
  const months: string[] = [];
  while (first.getTime() < end) {
    months.push(monthLabel.format(first));
    first.setUTCMonth(first.getUTCMonth() + 1);
  }
  return months;
}

/** Maps the catalogue record to the same labels used by the picker and shareable URLs. */
export function filterValues(event: PortfolioEvent, key: EventFilterKey): string[] {
  switch (key) {
    case "month": return programmeMonths(event);
    case "category": return [event.format];
    case "language": return event.languages ?? [];
    case "framework": return event.frameworks ?? [];
  }
}

/** Match any choice within one group and require a match in every selected group. */
export function matchesSelection(event: PortfolioEvent, selection: URLSearchParams, except?: EventFilterKey): boolean {
  return eventFilterKeys.every(key => {
    const selected = selection.getAll(key);
    return key === except || !selected.length || filterValues(event, key).some(value => selected.includes(value));
  });
}
