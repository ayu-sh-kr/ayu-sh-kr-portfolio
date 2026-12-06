import {eventCopy} from "../data/events-content.ts";
import {siteIdentity} from "../data/portfolio-content.ts";
import type {PageSeoContent} from "../data/seo-content.ts";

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
  /** Exclusive end of the last programme day in the venue's local time. */
  end: string;
  /** IANA zone used to display the organiser's calendar dates. */
  timeZone: string;
  /** Attendance location shown in the listing and ticket. */
  venue: string;
  /** Editorial selection for the highlighted section while this session is upcoming. */
  highlighted?: boolean;
  /** Discloses promotion on cards and the article independently of editorial placement. */
  promotional?: boolean;
  /** Short invitation shared by the programme and article. */
  summary: string;
  /** Public Markdown source. Place its media under /events/assets/<slug>/. */
  document: string;
  /** Search terms specific to the session topic. */
  keywords: readonly string[];
}

/** Each event owns its schedule and article so both routes agree. */
export const events: PortfolioEvent[] = [
  {
    slug: "aws-reinvent-2026",
    title: "AWS re:Invent 2026",
    format: "Cloud conference",
    start: "2026-11-30T00:00:00-08:00",
    end: "2026-12-05T00:00:00-08:00",
    timeZone: "America/Los_Angeles",
    venue: "Las Vegas, USA",
    highlighted: true,
    summary: "Five AWS keynotes trace the path from writing an AI application to running it in production. The Las Vegas guide covers speakers, venues and the final morning of technical sessions.",
    document: "/events/aws-reinvent-2026.md",
    keywords: ["AWS re:Invent 2026", "cloud engineering", "AWS workshops"],
  },
  {
    slug: "neurips-sydney-2026",
    title: "NeurIPS 2026 in Sydney",
    format: "Research conference",
    start: "2026-12-06T00:00:00+11:00",
    end: "2026-12-13T00:00:00+11:00",
    timeZone: "Australia/Sydney",
    venue: "Sydney, Australia",
    summary: "Six invited talks and 48 accepted workshops anchor the Sydney programme. Follow the speakers, local times and daily choices from the opening expo to the final workshops.",
    document: "/events/neurips-sydney-2026.md",
    keywords: ["NeurIPS 2026", "Sydney", "machine learning research"],
  },
  {
    slug: "fosdem-2027",
    title: "FOSDEM 2027",
    format: "Open-source conference",
    // Programme coverage from the accepted developer rooms and project stands linked in the article.
    languages: ["Perl", "PHP", "Python", "Raku", "Ruby", "Rust"],
    frameworks: ["Django"],
    start: "2027-01-30T00:00:00+01:00",
    end: "2027-02-01T00:00:00+01:00",
    timeZone: "Europe/Brussels",
    venue: "Brussels, Belgium",
    summary: "FOSDEM accepted 77 developer-room proposals for its Brussels weekend. Explore the technical subjects, day-specific project stands and timetable details confirmed so far.",
    document: "/events/fosdem-2027.md",
    keywords: ["FOSDEM 2027", "open-source software", "Brussels"],
  },
  {
    slug: "cncf-bare-metal-kubernetes-2026",
    title: "CNCF On-Demand: Multi-tenant bare-metal Kubernetes with Magnum Cluster API",
    format: "Webinar",
    start: "2026-12-10T08:01:00+00:00",
    end: "2026-12-11T08:00:00+00:00",
    timeZone: "UTC",
    venue: "Online",
    summary: "A CNCF on-demand webinar looks at provisioning Kubernetes clusters on virtual machines and dedicated hardware through Magnum Cluster API.",
    document: "/events/cncf-bare-metal-kubernetes-2026.md",
    keywords: ["CNCF webinar December 2026", "bare-metal Kubernetes", "Magnum Cluster API"],
  },
  {
    slug: "codex-bootcamp-team-workflows-2026",
    title: "Codex Bootcamp 201: Team Workflows",
    format: "Livestream",
    start: "2026-12-10T18:00:00+00:00",
    end: "2026-12-10T19:00:00+00:00",
    timeZone: "UTC",
    venue: "Online · OpenAI Academy",
    summary: "A one-hour OpenAI Academy livestream on making Codex workflows repeatable across a team, from repository guidance to worktrees and approvals.",
    document: "/events/codex-bootcamp-team-workflows-2026.md",
    keywords: ["Codex Bootcamp 201", "Codex team workflows", "OpenAI Academy December 2026"],
  },
  {
    slug: "merry-shipmas-2026",
    title: "Merry Shipmas 2026",
    format: "Hackathon",
    start: "2026-12-12T00:00:00-08:00",
    end: "2026-12-20T00:00:00-08:00",
    timeZone: "America/Los_Angeles",
    venue: "Online worldwide · optional city kickoffs",
    summary: "A week-long AI app hackathon focused on shipping something people can try, with online participation and optional in-person kickoffs, including Bengaluru.",
    document: "/events/merry-shipmas-2026.md",
    keywords: ["Merry Shipmas 2026", "online AI hackathon December 2026", "Bengaluru hackathon"],
  },
  {
    slug: "devfest-nagpur-2026",
    title: "DevFest Nagpur 2026",
    format: "Developer conference",
    start: "2026-12-12T00:00:00+05:30",
    end: "2026-12-13T20:00:00+05:30",
    timeZone: "Asia/Kolkata",
    venue: "Dr Babasaheb Ambedkar International Convention Centre, Nagpur, India",
    summary: "GDG Nagpur’s developer conference pairs talks on AI, cloud and app development with codelabs, startup demos and an optional pre-day mixer.",
    document: "/events/devfest-nagpur-2026.md",
    keywords: ["DevFest Nagpur 2026", "GDG Nagpur developer conference", "DevFest Nagpur tickets"],
  },
  {
    slug: "hackodisha-6-2026",
    title: "HackOdisha 6.0",
    format: "Hackathon",
    start: "2026-12-11T00:00:00+05:30",
    end: "2026-12-14T00:00:00+05:30",
    timeZone: "Asia/Kolkata",
    venue: "Online · NIT Rourkela",
    summary: "A free, 36-hour online hackathon from NIT Rourkela’s tech club, open to solo builders and teams of up to five.",
    document: "/events/hackodisha-6-2026.md",
    keywords: ["HackOdisha 6.0", "online hackathon December 2026", "NIT Rourkela"],
  },
  {
    slug: "devfest-gurugram-2026",
    title: "DevFest Gurugram 2026",
    format: "Developer conference",
    start: "2026-12-12T09:30:00+05:30",
    end: "2026-12-12T16:00:00+05:30",
    timeZone: "Asia/Kolkata",
    venue: "Google office, Gurugram, India",
    summary: "GDG Gurugram brings local developers together at the Google office for a day of technical talks and community networking.",
    document: "/events/devfest-gurugram-2026.md",
    keywords: ["DevFest Gurugram 2026", "GDG Gurugram", "developer conference Gurugram"],
  },
  {
    slug: "devfest-prayagraj-2026",
    title: "DevFest Prayagraj 2026",
    format: "Developer conference",
    start: "2026-12-19T09:00:00+05:30",
    end: "2026-12-19T18:00:00+05:30",
    timeZone: "Asia/Kolkata",
    venue: "North Central Zone Cultural Centre, Prayagraj, India",
    summary: "A full day of AI, Google Cloud, Android and web sessions at the North Central Zone Cultural Centre in Prayagraj.",
    document: "/events/devfest-prayagraj-2026.md",
    keywords: ["DevFest Prayagraj 2026", "GDG Prayagraj", "AI and cloud conference Prayagraj"],
  },
  {
    slug: "salesforce-lucknow-year-end-2026",
    title: "Salesforce Developer Group Lucknow: Year-End Recap",
    format: "Developer meetup",
    start: "2026-12-19T10:00:00+05:30",
    end: "2026-12-19T15:00:00+05:30",
    timeZone: "Asia/Kolkata",
    venue: "CloudCentric Infotech, Lucknow, India",
    summary: "Lucknow’s Salesforce Developer Group closes the year with an in-person meetup to revisit what members learned and set goals for 2027.",
    document: "/events/salesforce-lucknow-year-end-2026.md",
    keywords: ["Salesforce Developer Group Lucknow", "Salesforce meetup Lucknow December 2026", "Trailblazer Community Lucknow"],
  },
];

/** Unknown or empty slugs have no session, allowing routes to render their fallback. */
export function findEvent(slug: string) {
  return events.find(event => event.slug === slug);
}

/** Returns sessions in start order, including an ongoing session until its end. Pass epoch milliseconds to evaluate a specific instant. */
export function upcomingEvents(now = Date.now()) {
  return events.filter(event => Date.parse(event.end) > now)
    .sort((first, second) => Date.parse(first.start) - Date.parse(second.start));
}

/** Maps the index, article and missing-article states to the portfolio SEO contract. */
export function eventSeo(event: PortfolioEvent | "missing" | "index"): PageSeoContent {
  const article = typeof event === "object" ? event : undefined;
  const heading = article?.title ?? (event === "missing" ? eventCopy.unavailable : eventCopy.indexTitle);
  const description = article?.summary ?? (event === "missing" ? eventCopy.fallbackDescription : eventCopy.indexDescription);
  const title = `${heading} | ${siteIdentity.name}`;

  return {
    title,
    description,
    keywords: article?.keywords ?? ["developer conferences", "technology events", siteIdentity.name],
    ogTitle: title,
    ogDescription: description,
  };
}
