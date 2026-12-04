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
  removeMonth: "Remove",
  selectedMonths: "Selected months",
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
  {
    slug: "what-moved-the-headline",
    title: "What moved the headline?",
    format: "Design lab",
    languages: ["CSS"],
    frameworks: ["Framework-free"],
    start: "2027-04-10T17:00:00+05:30",
    duration: 60,
    venue: "Online",
    preview: true,
    summary: "Trace a layout shift back to an image with no reserved space.",
    introduction: "A headline jumps as a photograph loads. We’ll replay the page frame by frame to see which element actually moved.",
    practice: "Bring a browser with performance tools. Reserve space for the image and compare the two recordings.",
    agenda: ["Record the shift", "Read the layout track", "Check the fix"],
  },
  {
    slug: "one-price-two-rounding-rules",
    title: "One price, two rounding rules",
    format: "Code walkthrough",
    languages: ["Java"],
    frameworks: ["Spring Boot"],
    start: "2027-05-08T17:00:00+05:30",
    duration: 60,
    venue: "Online",
    preview: true,
    summary: "Follow a one-cent discrepancy from a line item to its invoice total.",
    introduction: "A receipt and a checkout screen agree on every price but disagree on the sum. We’ll locate the first operation where the two calculations diverge.",
    practice: "Bring a calculator or Java shell. Compare rounding each line with rounding the final amount.",
    agenda: ["Read the receipt", "Trace the decimal operations", "Write a rounding example"],
  },
  {
    slug: "keeping-a-draft-offline",
    title: "Keeping a draft offline",
    format: "Live workshop",
    languages: ["TypeScript"],
    frameworks: ["Vue"],
    start: "2027-06-12T17:00:00+05:30",
    duration: 60,
    venue: "Online",
    preview: true,
    summary: "Save an unfinished note and recover it after a disconnected reload.",
    introduction: "Consider the moment a train enters a tunnel just as a writer saves a note. We’ll decide what the editor can promise before its next network request succeeds.",
    practice: "Bring a browser. Disconnect the editor, change the note twice and check which version returns on reload.",
    agenda: ["Save locally", "Restore the latest edit", "Reconcile on reconnect"],
  },
  {
    slug: "finding-the-missing-row",
    title: "Finding the missing row",
    format: "Code walkthrough",
    languages: ["SQL"],
    frameworks: ["Framework-free"],
    start: "2027-07-10T17:00:00+05:30",
    duration: 60,
    venue: "Online",
    preview: true,
    summary: "Explain why a customer with no orders disappeared from a report.",
    introduction: "A monthly report should include every customer. One predicate quietly drops the rows with no matching order.",
    practice: "Use the supplied two-table example to move the predicate and predict each result before running it.",
    agenda: ["Read the join", "Move the predicate", "Check the empty case"],
  },
  {
    slug: "giving-a-chart-a-voice",
    title: "Giving a chart a voice",
    format: "Design lab",
    languages: ["JavaScript"],
    frameworks: ["Svelte"],
    start: "2027-08-14T17:00:00+05:30",
    duration: 60,
    venue: "Online",
    preview: true,
    summary: "Build a text alternative that tells the same story as a chart.",
    introduction: "A sales chart shows one dramatic dip. A reader navigating by headings should be able to find the dip and inspect the figures behind it.",
    practice: "Bring a browser. Write a summary, connect the data table and navigate the result with the keyboard.",
    agenda: ["Identify the trend", "Describe the change", "Navigate the figures"],
  },
  {
    slug: "who-cancelled-the-export",
    title: "Who cancelled the export?",
    format: "Live workshop",
    languages: ["Go"],
    frameworks: ["Framework-free"],
    start: "2027-09-11T17:00:00+05:30",
    duration: 60,
    venue: "Online",
    preview: true,
    summary: "Follow cancellation from an HTTP handler into a busy worker.",
    introduction: "The visitor closes the tab, yet a large export keeps running. We’ll trace which operations still hold resources.",
    practice: "Run the small Go example or follow the trace on screen. Cancel a request halfway through and compare worker logs.",
    agenda: ["Start the export", "Propagate cancellation", "Check resource release"],
  },
  {
    slug: "an-image-for-every-screen",
    title: "An image for every screen",
    format: "Design lab",
    languages: ["HTML"],
    frameworks: ["Astro"],
    start: "2027-10-09T17:00:00+05:30",
    duration: 60,
    venue: "Online",
    preview: true,
    summary: "Inspect which image the browser chooses at different screen widths.",
    introduction: "A small screen still downloads the largest photograph in the set. We’ll read the browser’s size hint alongside the actual layout.",
    practice: "Bring a browser. Change the viewport, inspect the network panel and adjust the image sizes declaration.",
    agenda: ["Measure the slot", "Inspect the request", "Revise the hint"],
  },
  {
    slug: "when-a-timer-runs-late",
    title: "When a timer runs late",
    format: "Code walkthrough",
    languages: ["JavaScript"],
    frameworks: ["Framework-free"],
    start: "2027-11-13T17:00:00+05:30",
    duration: 60,
    venue: "Online",
    preview: true,
    summary: "Measure the gap between scheduling a callback and running it.",
    introduction: "A timer scheduled during an expensive render fires late. We’ll use the timeline to account for the missing time.",
    practice: "Record a short browser trace, split the long task and compare input delay before and after.",
    agenda: ["Schedule the timer", "Find the long task", "Measure the change"],
  },
  {
    slug: "the-last-page-of-results",
    title: "The last page of results",
    format: "Live workshop",
    languages: ["Python"],
    frameworks: ["Django"],
    start: "2027-12-11T17:00:00+05:30",
    duration: 60,
    venue: "Online",
    preview: true,
    summary: "Keep a catalogue navigable when its final item is removed.",
    introduction: "Deleting the only item on page three leaves a reader looking at an empty list. We’ll design the return path and test it against a changing count.",
    practice: "Bring a Python editor. Implement the deletion flow and exercise the one-item and empty-catalogue cases.",
    agenda: ["Delete the last item", "Choose a return page", "Test both boundaries"],
  },
  {
    slug: "a-receipt-across-midnight",
    title: "A receipt across midnight",
    format: "Code walkthrough",
    languages: ["Kotlin"],
    frameworks: ["Spring Boot"],
    start: "2028-01-15T17:00:00+05:30",
    duration: 60,
    venue: "Online",
    preview: true,
    summary: "Trace an order whose local receipt date differs from its stored timestamp.",
    introduction: "Just after midnight, a customer sees yesterday on a receipt. We’ll walk one instant through storage, reporting and display.",
    practice: "Bring a time-zone example from a city you know. Compare the same order in two reporting zones.",
    agenda: ["Record the instant", "Choose the reporting zone", "Verify the receipt"],
  },
  {
    slug: "a-table-at-phone-width",
    title: "A table at phone width",
    format: "Design lab",
    languages: ["CSS"],
    frameworks: ["Framework-free"],
    start: "2028-04-15T17:00:00+05:30",
    duration: 60,
    venue: "Online",
    preview: true,
    summary: "Keep row context visible when a comparison table gets narrow.",
    introduction: "A reader reaches the final column and loses track of which plan it describes. We’ll try a sticky row header with realistic content.",
    practice: "Bring a narrow browser window. Compare two plans, zoom the page and test the column headings.",
    agenda: ["Trace the reading order", "Anchor the row label", "Check zoom"],
  },
  {
    slug: "resuming-a-long-import",
    title: "Resuming a long import",
    format: "Live workshop",
    languages: ["Python"],
    frameworks: ["FastAPI"],
    start: "2028-10-14T17:00:00+05:30",
    duration: 60,
    venue: "Online",
    preview: true,
    summary: "Resume an interrupted catalogue import from a saved checkpoint.",
    introduction: "A connection drops halfway through a file. We’ll inspect what was saved and decide where a safe restart begins.",
    practice: "Bring a small CSV. Interrupt the importer at several boundaries and reconcile the resulting row counts.",
    agenda: ["Write a checkpoint", "Interrupt a batch", "Reconcile the rows"],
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

/** Summarizes checked months beside their year, including years outside the current view. */
export function eventYearSelection(count: number): string {
  return `${count} ${count === 1 ? "month" : "months"} selected`;
}
