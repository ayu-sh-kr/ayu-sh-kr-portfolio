import {siteIdentity} from "./portfolio-content.ts";

/** One authored session supplies the programme, permalink and pre-rendered route. */
export interface PortfolioEvent {
  /** Stable permalink segment used to open the session article. */
  slug: string;
  /** Session headline for navigation, article and metadata. */
  title: string;
  /** Programme category displayed alongside the session. */
  format: string;
  /** Programming languages used in the exercises. Omit when a session is language-independent. */
  languages?: string[];
  /** Framework choices for browsing, including Framework-free for native platform sessions. */
  frameworks?: string[];
  /** ISO timestamp including the scheduled UTC offset. */
  start: string;
  /** Running time in minutes, used to calculate the end of the session. */
  duration: number;
  /** Attendance location shown in the listing and ticket. */
  venue: string;
  /** Marks illustrative sessions and enables the sample notice. */
  preview: boolean;
  /** Editorial selection for the highlighted section while this session is upcoming. */
  highlighted?: boolean;
  /** Discloses promotion on cards and the article independently of editorial placement. */
  promotional?: boolean;
  /** Short invitation shared by the programme and article. */
  summary: string;
  /** Opening paragraph of the session article. */
  introduction: string;
  /** Describes the exercise and what attendees should bring. */
  practice: string;
  /** Session topics in presentation order. */
  agenda: string[];
}

/** Shared programme labels and route descriptions for event publishing. */
export const eventCopy = {
  hero: {
    eyebrow: "Upcoming events",
    titleBeforeAccent: "Live sessions on",
    titleAccent: "how software works.",
    summary: "Build a web component, trace a slow database query, or test a form on a weak connection. Browse the sessions to see what we’ll work on and what to bring.",
  },
  indexTitle: "Live software workshops and walkthroughs",
  listSeparator: ", ",
  "highlights": "Highlighted events",
  "promotional": "Promotional",
  "all": "All",
  "year": "Year",
  "previous": "Previous",
  "next": "Next",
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
  "indexDescription": "Explore upcoming software workshops, code walkthroughs and design labs. Find session dates, topics and preparation notes.",
  "empty": "No upcoming events are scheduled.",
  "calendar": "On the calendar",
  "sampleProgramme": "Preview programme · Sample events and dates.",
  "back": "All events",
  "sample": "Sample event for this preview.",
  "about": "About the session",
  "outline": "Session outline",
  "unavailable": "Event unavailable",
  "browse": "Browse the programme to find a session.",
  "fallbackDescription": "Explore the events programme.",
} as const;

/** Each preview event owns its schedule and article so both routes agree. */
export const events: PortfolioEvent[] = [
  {
    slug: "inside-a-web-component",
    highlighted: true,
    promotional: true,
    title: "Inside a web component",
    format: "Live workshop",
    languages: ["JavaScript"],
    frameworks: ["Framework-free"],
    start: "2027-01-16T18:00:00+05:30",
    duration: 90,
    venue: "Online",
    preview: true,
    summary: "Build a custom element from the browser primitives up, then take it apart to see where rendering, state and events belong.",
    introduction: "A custom element starts with a tag name and a class. The interesting decisions arrive when that element has to share a page with everything else. What happens when it moves? Who owns its state? How does a parent find out that something changed?",
    practice: "We’ll build a small disclosure component with a native button. Then we’ll attach it twice on the same page and check that keyboard input, focus and state stay independent. Bring a modern browser and a text editor.",
    agenda: ["Trace the lifecycle of a custom element", "Build and connect the disclosure component", "Test two instances and discuss the trade-offs"],
  },
  {
    slug: "reading-a-query-plan",
    promotional: true,
    title: "Reading a query plan",
    format: "Code walkthrough",
    languages: ["SQL"],
    frameworks: ["Framework-free"],
    start: "2027-01-23T17:00:00+05:30",
    duration: 60,
    venue: "Online",
    preview: true,
    summary: "Follow one PostgreSQL query from a slow first scan to a plan you can explain.",
    introduction: "A query plan records the work a database expects to do. Starting with a familiar orders table, we’ll read the plan from its leaves upward and compare its row estimates with the rows that actually pass through each step.",
    practice: "We’ll add an index, run the same query again and look at what changed. Bring a SQL editor if you want to follow along, or read the plans on screen.",
    agenda: ["Read the first scan", "Compare estimated and actual rows", "Measure the effect of an index"],
  },
  {
    slug: "designing-for-slow-networks",
    title: "Designing for slow networks",
    format: "Design lab",
    languages: ["JavaScript"],
    frameworks: ["React"],
    start: "2027-02-06T18:00:00+05:30",
    duration: 75,
    venue: "Online",
    preview: true,
    summary: "Use a throttled connection to design loading, retry and recovery states for a small web app.",
    introduction: "On a slow connection, a blank screen can mean several things. We’ll watch a page load one request at a time and decide what a visitor needs to see while each request is pending.",
    practice: "Starting with a small React form and browser developer tools, we’ll slow a request, interrupt it, and try again. The exercise ends with a form that keeps its draft through a failed submission.",
    agenda: ["Observe a throttled page load", "Design feedback for each state", "Retry a submission without losing its draft"],
  },
  {
    slug: "when-a-request-arrives-twice",
    title: "When a request arrives twice",
    format: "Live workshop",
    languages: ["Kotlin", "SQL"],
    frameworks: ["Spring Boot"],
    start: "2027-02-20T17:00:00+05:30",
    duration: 90,
    venue: "Online",
    preview: true,
    summary: "Send the same order twice and make a Kotlin endpoint return the original receipt.",
    introduction: "The server has saved an order when the connection drops. The customer sees a timeout and tries again. How can the server tell a retry from a second order?",
    practice: "Bring a Kotlin editor and a local PostgreSQL instance. We’ll record a request key alongside the order, then race two requests and inspect what each caller receives.",
    agenda: ["Reproduce a lost acknowledgement", "Save the key and order together", "Check concurrent retries and conflicting payloads"],
  },
  {
    slug: "where-did-keyboard-focus-go",
    title: "Where did keyboard focus go?",
    format: "Design lab",
    languages: ["TypeScript"],
    frameworks: ["React"],
    start: "2027-03-06T18:00:00+05:30",
    duration: 60,
    venue: "Online",
    preview: true,
    summary: "Follow keyboard focus through a React dialog, including the awkward moment when its opener disappears.",
    introduction: "Deleting an item from a list also removes the button that opened its confirmation dialog. When the dialog closes, where should the next Tab press take the reader?",
    practice: "Bring a browser and use the keyboard throughout. We’ll trace the interaction, choose a sensible focus destination for the last item, and turn that decision into a regression test.",
    agenda: ["Trace the tab order", "Handle deletion of the opener", "Test the empty-list case"],
  },
  {
    slug: "a-trace-through-the-worker",
    title: "A trace through the background worker",
    format: "Code walkthrough",
    languages: ["Python"],
    frameworks: ["FastAPI"],
    start: "2027-03-20T17:00:00+05:30",
    duration: 60,
    venue: "Online",
    preview: true,
    summary: "Connect a FastAPI request to the job it enqueues and find where a delayed export spent its time.",
    introduction: "An export endpoint replies immediately, but the file arrives a minute later. The request log shows only the first few milliseconds. We’ll follow the job across the queue boundary to account for the rest.",
    practice: "We’ll read a sample trace together, carry its context into the worker, and distinguish time waiting in the queue from time spent generating the export. A browser is enough to follow along.",
    agenda: ["Read the request trace", "Carry context into the queued job", "Measure queue wait and execution separately"],
  },
];

/** Unknown or empty slugs have no session, allowing routes to render their fallback. */
export function findEvent(slug: string) {
  return events.find(event => event.slug === slug);
}

/** Formats a schedule in India time for both browser and static rendering, regardless of host locale. */
export function eventDate(event: PortfolioEvent, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-GB", { ...options, timeZone: "Asia/Kolkata" }).format(new Date(event.start));
}

/** Returns sessions in start order, including an ongoing session until its end. Pass epoch milliseconds to evaluate a specific instant. */
export function upcomingEvents(now = Date.now()) {
  return events.filter(event => Date.parse(event.start) + event.duration * 60000 > now)
    .sort((first, second) => Date.parse(first.start) - Date.parse(second.start));
}

/** The programme and its permalinks share these four URL parameters. */
export const eventFilterKeys = ["month", "category", "language", "framework"] as const;

/** Builds a trailing-slash event URL and carries the programme filters between views. */
export function eventHref(search: string, slug?: string): string {
  const selected = new URLSearchParams(search);
  const filters = new URLSearchParams();
  for (const key of eventFilterKeys) {
    for (const value of selected.getAll(key)) {
      if (value) filters.append(key, value);
    }
  }
  const path = slug ? `/events/${encodeURIComponent(slug)}/` : "/events/";
  return filters.size ? `${path}?${filters}` : path;
}

/** Keeps both route titles consistent with the portfolio byline. */
export function eventPageTitle(title: string): string {
  return `${title} | ${siteIdentity.name}`;
}

/** Supplies the count phrase shared by the picker action and its accessible description. */
export function eventCountLabel(count: number): string {
  return `${count} ${count === 1 ? eventCopy.event : eventCopy.events}`;
}

/** The feed and article share a localized schedule, including the displayed time zone and units. */
export function eventScheduleCopy(event: PortfolioEvent) {
  const start = eventDate(event, {weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit"});
  return {start: `${start} IST`, details: `· ${event.duration} min · ${event.venue}`};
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
