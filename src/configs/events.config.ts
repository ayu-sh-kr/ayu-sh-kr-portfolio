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
    summary: "Choose an AWS re:Invent keynote replay by topic, from testing AI-generated code to the data and infrastructure behind production agents.",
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
    summary: "Six invited talks and 48 workshops fill the Sydney programme, with sessions on AI evaluation, scientific discovery and how agents learn.",
    document: "/events/neurips-sydney-2026.md",
    keywords: ["NeurIPS 2026", "Sydney", "machine learning research"],
  },
  {
    slug: "gitex-global-dubai-2026",
    title: "GITEX Global 2026 in Dubai",
    format: "Technology expo",
    start: "2026-12-08T00:00:00+04:00",
    end: "2026-12-12T00:00:00+04:00",
    timeZone: "Asia/Dubai",
    venue: "Dubai Exhibition Centre, Expo City Dubai, UAE",
    summary: "Plan the Dubai summit, startup exhibition and AWS training days, with speakers, venues and a day-by-day agenda.",
    document: "/events/gitex-global-dubai-2026.md",
    keywords: ["GITEX Global 2026", "GITEX Dubai December", "Dubai Exhibition Centre"],
  },
  {
    slug: "diagrid-aws-durable-execution-agents-2026",
    title: "Diagrid and AWS: Durable execution for agents",
    format: "Webinar",
    start: "2026-12-09T10:00:00-08:00",
    end: "2026-12-09T11:00:00-08:00",
    timeZone: "America/Los_Angeles",
    venue: "Online · AICamp",
    summary: "AWS and Diagrid explain how an AgentCore worker resumes an interrupted run and how engineers can verify its execution history.",
    document: "/events/diagrid-aws-durable-execution-agents-2026.md",
    keywords: ["durable execution for AI agents", "Diagrid AWS AgentCore webinar", "Amazon Bedrock AgentCore"],
  },
  {
    slug: "neurips-atlanta-2026",
    title: "NeurIPS 2026 in Atlanta",
    format: "Research conference",
    start: "2026-12-09T00:00:00-05:00",
    end: "2026-12-14T00:00:00-05:00",
    timeZone: "America/New_York",
    venue: "Georgia World Congress Center, Atlanta, USA",
    summary: "Ayanna Howard, Stefanie Jegelka and Sasha Luccioni headline Atlanta’s research programme, followed by weekend workshops on evaluating AI.",
    document: "/events/neurips-atlanta-2026.md",
    keywords: ["NeurIPS Atlanta 2026", "machine learning conference Atlanta", "NeurIPS workshops"],
  },
  {
    slug: "neurips-paris-2026",
    title: "NeurIPS 2026 in Paris",
    format: "Research conference",
    start: "2026-12-09T00:00:00+01:00",
    end: "2026-12-14T00:00:00+01:00",
    timeZone: "Europe/Paris",
    venue: "Paris, France",
    summary: "Four invited speakers explore explanations, mathematical proofs, climate simulations and multilingual speech across the Paris programme.",
    document: "/events/neurips-paris-2026.md",
    keywords: ["NeurIPS Paris 2026", "machine learning conference Paris", "NeurIPS satellite"],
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
    summary: "Plan the Brussels weekend around the PostgreSQL and Open Research developer rooms, their talk formats and the projects available at stands.",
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
    summary: "Rico Lin follows a Kubernetes cluster from an OpenStack tenant’s request to workload placement and the return of GPU hardware to the pool.",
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
    summary: "Lisa Preissler and Tanner Wride cover repository instructions, approvals, shared tools and Git worktrees in a one-hour OpenAI Academy livestream.",
    document: "/events/codex-bootcamp-team-workflows-2026.md",
    keywords: ["Codex Bootcamp 201", "Codex team workflows", "OpenAI Academy December 2026"],
  },
  {
    slug: "devfest-nagpur-2026",
    title: "DevFest Nagpur 2026",
    format: "Developer conference",
    start: "2026-12-12T00:00:00+05:30",
    end: "2026-12-13T20:00:00+05:30",
    timeZone: "Asia/Kolkata",
    venue: "Dr Babasaheb Ambedkar International Convention Centre, Nagpur, India",
    summary: "Compare the two passes and find talks on debugging agents, data quality, graph databases and real-time voice at DevFest Nagpur.",
    document: "/events/devfest-nagpur-2026.md",
    keywords: ["DevFest Nagpur 2026", "GDG Nagpur developer conference", "DevFest Nagpur tickets"],
  },
  {
    slug: "devfest-gurugram-2026",
    title: "DevFest Gurugram 2026",
    format: "Developer conference",
    start: "2026-12-12T09:30:00+05:30",
    end: "2026-12-12T16:00:00+05:30",
    timeZone: "Asia/Kolkata",
    venue: "Google office, Gurugram, India",
    summary: "Compare Gurugram’s technology and creator tracks, from Anuj Duggal’s opening keynote to Pooja Bhaumik’s session on AI-powered storytelling.",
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
    summary: "Meet Prayagraj’s featured speakers and choose between two parallel labs on Gemini tool integration and Android development with Firebase.",
    document: "/events/devfest-prayagraj-2026.md",
    keywords: ["DevFest Prayagraj 2026", "GDG Prayagraj", "AI and cloud conference Prayagraj"],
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
