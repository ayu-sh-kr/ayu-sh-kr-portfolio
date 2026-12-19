import type {PortfolioEvent} from "../configs/events.config.ts";

export const eventArchivePath = "/events/archive/";

/** Shared programme labels and route descriptions for event publishing. */
export const eventCopy = {
  hero: {
    eyebrow: "Events",
    titleBeforeAccent: "On the",
    titleAccent: "conference calendar.",
    summary: "Find technology conferences in progress and coming up. Explore the programme, check the dates and head to the organiser for attendance details.",
  },
  indexTitle: "Upcoming developer conferences, meetups and livestreams",
  moreUpcoming: "More upcoming events",
  archive: {
    link: "Past events",
    title: "Past developer conferences, talks and recordings",
    description: "Find schedules, recordings and guides from past technology conferences, meetups and online talks.",
    empty: "Past events will appear here after they end.",
  },
  allUpcoming: "All upcoming",
  controls: "Event controls",
  thisMonth: "This month",
  soonest: "Soonest",
  latest: "Latest start",
  addedOn: (date: string) => `Added ${date}`,
  recentlyAdded: "Recently added",
  sort: "Sort events",
  pages: "Event pages",
  quietMonth: "There are no ongoing or upcoming events this month.",
  listSeparator: ", ",
  highlight: "Highlighted event",
  "promotional": "Promotional",
  "all": "All",
  "year": "Year",
  removeMonth: "Remove",
  selectedMonths: "Selected months",
  "previous": "Previous",
  "next": "Next",
  noCategoryOptions: "No options are listed for upcoming events yet.",
  "noOptions": "No options match your search.",
  "searchOptions": {category: "Search event formats", language: "Search languages", framework: "Search frameworks"},
  "category": "Event format",
  "show": "Show",
  "noAvailable": "No matching events",
  "month": "Month",
  "language": "Programming language",
  "framework": "Framework",
  "filters": "Filters",
  "event": "event",
  "events": "events",
  "clear": "Clear filters",
  "noMatches": "No sessions match your filters. Adjust or clear them to see more events.",
  "indexDescription": "Browse ongoing and upcoming technology conferences with local dates, venues and links to the official programme.",
  "empty": "No upcoming events are scheduled.",
  "calendar": "On the calendar",
  status: {ongoing: "Ongoing", upcoming: "Upcoming", ended: "Ended"},
  "back": "All events",
  dateLabel: "Date",
  locationLabel: "Location",
  readTime: (minutes: number) => `${minutes} min read`,
  sourceOfRecord: "Official source",
  recommended: "Recommended events",
  subscribe: {
    heading: "Follow upcoming tech events",
    description: "Get conference, meetup and online talk picks in the Dispatch email.",
    ariaLabel: "Subscribe for tech event updates",
  },
  loadError: "The session details could not be loaded.",
  "unavailable": "Event unavailable",
  "browse": "Browse the programme to find a session.",
  "fallbackDescription": "Explore the events programme.",
} as const;

/** Formats a schedule in the venue time zone for both browser and static rendering, regardless of host locale. */
export function eventDate(event: PortfolioEvent, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-GB", { ...options, timeZone: event.timeZone }).format(new Date(event.start));
}

/** The programme and its permalinks share these four URL parameters. */
export const eventFilterKeys = ["month", "category", "language", "framework"] as const;

/** Static guide links use the same allowed query keys before the component hydrates. */
export const eventNavigationKeys = [...eventFilterKeys, "dates", "sort", "page"] as const;

/** Builds a trailing-slash event URL and carries the programme filters between views. */
export function eventHref(search: string, slug?: string): string {
  const selected = new URLSearchParams(search);
  const filters = new URLSearchParams();
  for (const key of eventNavigationKeys) {
    for (const value of selected.getAll(key)) {
      if (value) filters.append(key, value);
    }
  }
  const path = slug ? `/events/${encodeURIComponent(slug)}/` : "/events/";
  return filters.size ? `${path}?${filters}` : path;
}


/** Supplies the count phrase shared by the picker action and its accessible description. */
export function eventCountLabel(count: number): string {
  return `${count} ${count === 1 ? eventCopy.event : eventCopy.events}`;
}

/** Day ranges follow the organiser's calendar. The stored end is exclusive. */
export function eventScheduleCopy(event: PortfolioEvent) {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    day: "numeric", month: "short", year: "numeric", timeZone: event.timeZone,
  });
  return {start: formatter.formatRange(new Date(event.start), new Date(Date.parse(event.end) - 1)), details: event.venue};
}

/** Compare absolute instants so the status changes at the venue's local day boundary. */
export function eventStatus(event: PortfolioEvent, now = Date.now()) {
  if (now < Date.parse(event.start)) return eventCopy.status.upcoming;
  return now < Date.parse(event.end) ? eventCopy.status.ongoing : eventCopy.status.ended;
}

/** Keep summaries short even when a shared link contains many selections. */
export function eventSelectionSummary(values: string[]): string {
  if (!values.length) return eventCopy.all;
  return values.length === 1 ? values[0] : `${values.length} selected`;
}

/** Identifies applied choices on the closed dock while the adjacent tally counts events. */
export function eventDockLabel(values: string[]): string {
  if (!values.length) return eventCopy.filters;
  return values.length === 1 ? `${eventCopy.filters} · ${values[0]}` : `${values.length} filters`;
}

/** Announces the visible range of a long, searchable option list. */
export function eventOptionRange(first: number, last: number, total: number): string {
  return `${first}–${last} of ${total}`;
}

/** Summarizes checked months beside their year, including years outside the current view. */
export function eventYearSelection(count: number): string {
  return `${count} ${count === 1 ? "month" : "months"} selected`;
}
