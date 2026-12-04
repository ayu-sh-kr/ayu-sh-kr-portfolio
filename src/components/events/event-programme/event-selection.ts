import {eventDate, eventFilterKeys, type PortfolioEvent} from "@app/data/events-content.ts";

/** Each query key allows several values. An omitted key includes every option in that group. */
export type EventFilterKey = typeof eventFilterKeys[number];

/** Maps the catalogue record to the same labels used by the picker and shareable URLs. */
export function filterValues(event: PortfolioEvent, key: EventFilterKey): string[] {
  switch (key) {
    case "month": return [eventDate(event, {month: "long", year: "numeric"})];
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
