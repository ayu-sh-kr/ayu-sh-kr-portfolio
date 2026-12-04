/** Each preview event owns its schedule and article so both routes agree. */
export const events = [
  {
    slug: "inside-a-web-component",
    title: "Inside a web component",
    format: "Live workshop",
    start: "2027-01-16T18:00:00+05:30",
    duration: 90,
    venue: "Online",
    preview: true,
    summary: "Build a custom element from the browser primitives up, then take it apart to see where rendering, state and events belong.",
    introduction: "A custom element starts with a tag name and a class. The interesting decisions arrive when that element has to share a page with everything else. What happens when it moves? Who owns its state? How does a parent find out that something changed?",
    practice: "We’ll build a small disclosure component with a native button. Then we’ll attach it twice on the same page and check that keyboard input, focus and state stay independent. Bring a modern browser and a text editor.",
    agenda: ["Trace the lifecycle of a custom element", "Build and connect the disclosure component", "Test two instances and discuss the trade-offs"],
    theme: "layers",
  },
  {
    slug: "reading-a-query-plan",
    title: "Reading a query plan",
    format: "Code walkthrough",
    start: "2027-01-23T17:00:00+05:30",
    duration: 60,
    venue: "Online",
    preview: true,
    summary: "Follow one PostgreSQL query from a slow first scan to a plan you can explain.",
    introduction: "A query plan records the work a database expects to do. Starting with a familiar orders table, we’ll read the plan from its leaves upward and compare its row estimates with the rows that actually pass through each step.",
    practice: "We’ll add an index, run the same query again and look at what changed. Bring a SQL editor if you want to follow along, or read the plans on screen.",
    agenda: ["Read the first scan", "Compare estimated and actual rows", "Measure the effect of an index"],
    theme: "scan",
  },
  {
    slug: "designing-for-slow-networks",
    title: "Designing for slow networks",
    format: "Design lab",
    start: "2027-02-06T18:00:00+05:30",
    duration: 75,
    venue: "Online",
    preview: true,
    summary: "Use a throttled connection to design loading, retry and recovery states for a small web app.",
    introduction: "On a slow connection, a blank screen can mean several things. We’ll watch a page load one request at a time and decide what a visitor needs to see while each request is pending.",
    practice: "Using browser developer tools, we’ll slow a request, interrupt it, and try again. The exercise ends with a form that keeps its draft through a failed submission.",
    agenda: ["Observe a throttled page load", "Design feedback for each state", "Retry a submission without losing its draft"],
    theme: "waves",
  },
];

export type PortfolioEvent = typeof events[number];

export function eventDate(event: PortfolioEvent, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-GB", { ...options, timeZone: "Asia/Kolkata" }).format(new Date(event.start));
}

/** A session stays in the programme until its scheduled end. */
export function upcomingEvents(now = Date.now()) {
  return events.filter(event => Date.parse(event.start) + event.duration * 60000 > now)
    .sort((first, second) => Date.parse(first.start) - Date.parse(second.start));
}
