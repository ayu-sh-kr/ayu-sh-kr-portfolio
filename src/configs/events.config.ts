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
  /** First catalogue publication, in ISO 8601 time. Keep this when revising a guide. */
  addedAt: string;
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
  /** Estimated minutes to read the guide, excluding organiser links. */
  minutes: number;
  /** The organiser's primary event page, programme or replay for this guide. */
  source: {label: string; href: string};
  /** Editorially related guide slugs, ordered by relevance. */
  relatedSlugs: readonly string[];
  /** Search terms specific to the session topic. */
  keywords: readonly string[];
}

/** Each event owns its schedule and article so both routes agree. */
export const events: PortfolioEvent[] = [
  {
    slug: "aws-reinvent-2026",
    addedAt: "2026-12-04T07:19:25Z",
    title: "AWS re:Invent 2026",
    format: "Cloud conference",
    start: "2026-11-30T00:00:00-08:00",
    end: "2026-12-05T00:00:00-08:00",
    timeZone: "America/Los_Angeles",
    venue: "Las Vegas, USA",
    highlighted: true,
    summary: "Choose an AWS re:Invent keynote replay by topic, from testing AI-generated code to the data and infrastructure behind production agents.",
    document: "/events/aws-reinvent-2026.md",
    minutes: 2,
    source: {label: "AWS re:Invent keynote recordings", href: "https://aws.amazon.com/events/reinvent/sessions/keynotes/"},
    relatedSlugs: ["diagrid-aws-durable-execution-agents-2026", "gitex-global-dubai-2026", "cncf-bare-metal-kubernetes-2026"],
    keywords: ["AWS re:Invent 2026", "cloud engineering", "AWS workshops"],
  },
  {
    slug: "neurips-sydney-2026",
    addedAt: "2026-12-04T07:19:25Z",
    title: "NeurIPS 2026 in Sydney",
    format: "Research conference",
    start: "2026-12-06T00:00:00+11:00",
    end: "2026-12-13T00:00:00+11:00",
    timeZone: "Australia/Sydney",
    venue: "Sydney, Australia",
    summary: "Six invited talks and 48 workshops fill the Sydney programme, with sessions on AI evaluation, scientific discovery and how agents learn.",
    document: "/events/neurips-sydney-2026.md",
    minutes: 2,
    source: {label: "NeurIPS Sydney programme", href: "https://neurips.cc/Conferences/2026/Sydney-AtTheConference"},
    relatedSlugs: ["neurips-atlanta-2026", "neurips-paris-2026"],
    keywords: ["NeurIPS 2026", "Sydney", "machine learning research"],
  },
  {
    slug: "ndc-ai-oslo-2026",
    addedAt: "2026-12-07T17:47:07Z",
    title: "NDC AI 2026 in Oslo",
    format: "Developer conference",
    start: "2026-12-07T09:00:00+01:00",
    end: "2026-12-10T00:00:00+01:00",
    timeZone: "Europe/Oslo",
    venue: "Rebel Oslo, Norway",
    summary: "Choose among NDC AI’s Oslo sessions on human–agent teams, prompt testing, agent interfaces and locally hosted workflows.",
    document: "/events/ndc-ai-oslo-2026.md",
    minutes: 2,
    source: {label: "Official NDC AI agenda", href: "https://ndc-ai.com/agenda"},
    relatedSlugs: ["codex-bootcamp-team-workflows-2026", "diagrid-aws-durable-execution-agents-2026"],
    keywords: ["NDC AI Oslo 2026", "developer conference Oslo", "agentic software engineering"],
  },
  {
    slug: "gitex-global-dubai-2026",
    addedAt: "2026-12-07T09:54:02Z",
    title: "GITEX Global 2026 in Dubai",
    format: "Technology expo",
    start: "2026-12-08T00:00:00+04:00",
    end: "2026-12-12T00:00:00+04:00",
    timeZone: "Asia/Dubai",
    venue: "Dubai Exhibition Centre, Expo City Dubai, UAE",
    summary: "Plan the Dubai summit, startup exhibition and AWS training days, with speakers, venues and a day-by-day agenda.",
    document: "/events/gitex-global-dubai-2026.md",
    minutes: 2,
    source: {label: "GITEX Global agenda", href: "https://www.gitex.com/Agenda"},
    relatedSlugs: ["aws-reinvent-2026", "diagrid-aws-durable-execution-agents-2026"],
    keywords: ["GITEX Global 2026", "GITEX Dubai December", "Dubai Exhibition Centre"],
  },
  {
    slug: "diagrid-aws-durable-execution-agents-2026",
    addedAt: "2026-12-07T09:54:02Z",
    title: "Diagrid and AWS: Durable execution for agents",
    format: "Webinar",
    start: "2026-12-09T10:00:00-08:00",
    end: "2026-12-09T11:00:00-08:00",
    timeZone: "America/Los_Angeles",
    venue: "Online · AICamp",
    summary: "AWS and Diagrid explain how an AgentCore worker resumes an interrupted run and how engineers can verify its execution history.",
    document: "/events/diagrid-aws-durable-execution-agents-2026.md",
    minutes: 2,
    source: {label: "AICamp webinar and registration", href: "https://www.aicamp.ai/event/eventdetails/W2026120910"},
    relatedSlugs: ["codex-bootcamp-team-workflows-2026", "aws-reinvent-2026", "cncf-bare-metal-kubernetes-2026"],
    keywords: ["durable execution for AI agents", "Diagrid AWS AgentCore webinar", "Amazon Bedrock AgentCore"],
  },
  {
    slug: "neurips-atlanta-2026",
    addedAt: "2026-12-07T09:54:02Z",
    title: "NeurIPS 2026 in Atlanta",
    format: "Research conference",
    start: "2026-12-09T00:00:00-05:00",
    end: "2026-12-14T00:00:00-05:00",
    timeZone: "America/New_York",
    venue: "Georgia World Congress Center, Atlanta, USA",
    summary: "Ayanna Howard, Stefanie Jegelka and Sasha Luccioni headline Atlanta’s research programme, followed by weekend workshops on evaluating AI.",
    document: "/events/neurips-atlanta-2026.md",
    minutes: 2,
    source: {label: "NeurIPS Atlanta programme", href: "https://neurips.cc/Conferences/2026/Atlanta-AtTheConference"},
    relatedSlugs: ["neurips-paris-2026", "neurips-sydney-2026"],
    keywords: ["NeurIPS Atlanta 2026", "machine learning conference Atlanta", "NeurIPS workshops"],
  },
  {
    slug: "neurips-paris-2026",
    addedAt: "2026-12-07T09:54:02Z",
    title: "NeurIPS 2026 in Paris",
    format: "Research conference",
    start: "2026-12-09T00:00:00+01:00",
    end: "2026-12-14T00:00:00+01:00",
    timeZone: "Europe/Paris",
    venue: "Paris, France",
    summary: "Four invited speakers explore explanations, mathematical proofs, climate simulations and multilingual speech across the Paris programme.",
    document: "/events/neurips-paris-2026.md",
    minutes: 2,
    source: {label: "NeurIPS Paris programme", href: "https://neurips-europe.cc/"},
    relatedSlugs: ["neurips-atlanta-2026", "neurips-sydney-2026"],
    keywords: ["NeurIPS Paris 2026", "machine learning conference Paris", "NeurIPS satellite"],
  },
  {
    slug: "fosdem-2027",
    addedAt: "2026-12-04T07:19:25Z",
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
    minutes: 2,
    source: {label: "FOSDEM developer rooms", href: "https://fosdem.org/2027/news/accepted-developer-rooms/"},
    relatedSlugs: ["cncf-bare-metal-kubernetes-2026", "devfest-nagpur-2026"],
    keywords: ["FOSDEM 2027", "open-source software", "Brussels"],
  },
  {
    slug: "cncf-bare-metal-kubernetes-2026",
    addedAt: "2026-12-05T14:41:41Z",
    title: "CNCF On-Demand: Multi-tenant bare-metal Kubernetes with Magnum Cluster API",
    format: "Webinar",
    start: "2026-12-10T08:01:00+00:00",
    end: "2026-12-11T08:00:00+00:00",
    timeZone: "UTC",
    venue: "Online",
    summary: "Rico Lin follows a Kubernetes cluster from an OpenStack tenant’s request to workload placement and the return of GPU hardware to the pool.",
    document: "/events/cncf-bare-metal-kubernetes-2026.md",
    minutes: 2,
    source: {label: "CNCF webinar and registration", href: "https://community2.cncf.io/events/details/cncf-cncf-online-programs-presents-cncf-on-demand-multi-tenant-bare-metal-kubernetes-with-magnum-cluster-api/"},
    relatedSlugs: ["devfest-cloud-jakarta-2026", "fosdem-2027", "diagrid-aws-durable-execution-agents-2026"],
    keywords: ["CNCF webinar December 2026", "bare-metal Kubernetes", "Magnum Cluster API"],
  },
  {
    slug: "codex-bootcamp-team-workflows-2026",
    addedAt: "2026-12-05T14:41:41Z",
    title: "Codex Bootcamp 201: Team Workflows",
    format: "Livestream",
    start: "2026-12-10T18:00:00+00:00",
    end: "2026-12-10T19:00:00+00:00",
    timeZone: "UTC",
    venue: "Online · OpenAI Academy",
    summary: "Lisa Preissler and Tanner Wride cover repository instructions, approvals, shared tools and Git worktrees in a one-hour OpenAI Academy livestream.",
    document: "/events/codex-bootcamp-team-workflows-2026.md",
    minutes: 2,
    source: {label: "OpenAI Academy event page", href: "https://academy.openai.com/public/clubs/builders-etkn1/events/codex-bootcamp-201-team-workflows-d1w8vdodq7"},
    relatedSlugs: ["diagrid-aws-durable-execution-agents-2026", "devfest-nagpur-2026"],
    keywords: ["Codex Bootcamp 201", "Codex team workflows", "OpenAI Academy December 2026"],
  },
  {
    slug: "dapr-advent-of-workflow-2026",
    addedAt: "2026-12-08T03:18:39Z",
    title: "Dapr Advent of Workflow 2026",
    format: "Coding challenge",
    start: "2026-12-01T00:00:00+01:00",
    // Keep the challenge open through the organiser’s submissions deadline.
    end: "2027-01-04T00:00:00+01:00",
    timeZone: "Europe/Paris",
    venue: "Online · self-paced",
    summary: "Diagrid’s twelve Dapr challenges include a Nice List terminal that waits for a human verdict and keeps its deadline through a restart.",
    document: "/events/dapr-advent-of-workflow-2026.md",
    minutes: 2,
    source: {label: "Diagrid challenge schedule and rules", href: "https://www.diagrid.io/advent-of-workflow"},
    relatedSlugs: ["diagrid-aws-durable-execution-agents-2026", "cncf-bare-metal-kubernetes-2026"],
    keywords: ["Dapr Advent of Workflow 2026", "Dapr Workflow challenges", "durable workflow exercises"],
  },
  {
    slug: "devfest-mexico-city-2026",
    addedAt: "2026-12-08T03:18:39Z",
    title: "DevFest Mexico City 2026",
    format: "Developer conference",
    start: "2026-12-09T08:00:00-06:00",
    end: "2026-12-09T21:00:00-06:00",
    timeZone: "America/Mexico_City",
    venue: "Tecnológico de Monterrey, Mexico City, Mexico",
    summary: "DevFest Mexico City pairs talks on Gemma and OpenSpec with a team’s account of running operations across four countries with Google Workspace.",
    document: "/events/devfest-mexico-city-2026.md",
    minutes: 2,
    source: {label: "GDG CDMX agenda and RSVP", href: "https://gdg.community.dev/events/details/google-gdg-cdmx-presents-devfest-2026-ciudad-de-mexico/"},
    relatedSlugs: ["vs-code-live-release-recap-december-2026", "devfest-nagpur-2026", "codex-bootcamp-team-workflows-2026"],
    keywords: ["DevFest Mexico City 2026", "DevFest CDMX agenda", "Google Developer Groups Mexico City"],
  },
  {
    slug: "one-summit-japan-2026",
    addedAt: "2026-12-08T03:18:39Z",
    title: "ONE Summit Japan 2026",
    format: "Open-source conference",
    start: "2026-12-10T00:00:00+09:00",
    end: "2026-12-12T00:00:00+09:00",
    timeZone: "Asia/Tokyo",
    venue: "Toranomon Hills Forum, Tokyo, Japan",
    summary: "ONE Summit Japan brings network operators to Tokyo for OpenAN case studies, a SONiC workshop and sessions on open radio networks.",
    document: "/events/one-summit-japan-2026.md",
    minutes: 2,
    source: {label: "Linux Foundation programme", href: "https://events.linuxfoundation.org/open-networking-edge-summit-japan/program/schedule/"},
    relatedSlugs: ["cncf-bare-metal-kubernetes-2026", "fosdem-2027", "gitex-global-dubai-2026"],
    keywords: ["ONE Summit Japan 2026", "Open Networking and Edge Summit Tokyo", "SONiC workshop Tokyo"],
  },
  {
    slug: "vs-code-live-release-recap-december-2026",
    addedAt: "2026-12-08T03:18:39Z",
    title: "VS Code Live: December 2026 Release Recap",
    format: "Livestream",
    start: "2026-12-10T16:00:00+00:00",
    end: "2026-12-10T17:00:00+00:00",
    timeZone: "UTC",
    venue: "Online · Microsoft Reactor",
    summary: "Microsoft Reactor’s December livestream follows a VS Code release that adds PDF comparisons and lets developers continue agent chats from Dev Containers.",
    document: "/events/vs-code-live-release-recap-december-2026.md",
    minutes: 2,
    source: {label: "Microsoft Reactor event and registration", href: "https://developer.microsoft.com/en-us/reactor/events/27794/"},
    relatedSlugs: ["codex-bootcamp-team-workflows-2026", "devfest-mexico-city-2026"],
    keywords: ["VS Code Live December 2026", "VS Code release recap", "Microsoft Reactor livestream"],
  },
  {
    slug: "pytorch-day-china-2026",
    addedAt: "2026-12-09T04:47:01Z",
    title: "PyTorch Day China 2026",
    format: "Open-source conference",
    start: "2026-12-12T08:00:00+08:00",
    end: "2026-12-12T18:00:00+08:00",
    timeZone: "Asia/Shanghai",
    venue: "Alibaba Beijing Chaoyang Science and Technology Park, Beijing, China",
    summary: "Compare vLLM and SGLang on serving coding agents, then see how Xiaohongshu routes requests to reuse work across long conversations.",
    document: "/events/pytorch-day-china-2026.md",
    minutes: 2,
    source: {label: "PyTorch Day China programme and registration", href: "https://www.lfopensource.cn/pytorch-day-china/program/schedule/?id=1382825"},
    relatedSlugs: ["devfest-cloud-jakarta-2026", "neurips-sydney-2026"],
    keywords: ["PyTorch Day China 2026", "vLLM and SGLang Beijing", "PyTorch Day China recordings"],
  },
  {
    slug: "devfest-cloud-jakarta-2026",
    addedAt: "2026-12-09T04:47:01Z",
    title: "DevFest Cloud Jakarta 2026",
    format: "Developer conference",
    start: "2026-12-12T08:30:00+07:00",
    end: "2026-12-12T18:00:00+07:00",
    timeZone: "Asia/Jakarta",
    venue: "fX Sudirman, Jakarta, Indonesia",
    summary: "DevFest Cloud Jakarta brings together talks on Terraform in customer-owned cloud projects, Kubernetes sandboxes and visual models on TPUs.",
    document: "/events/devfest-cloud-jakarta-2026.md",
    minutes: 2,
    source: {label: "GDG Cloud Jakarta agenda and tickets", href: "https://gdg.community.dev/events/details/google-gdg-cloud-jakarta-presents-devfest-cloud-jakarta-2026/"},
    relatedSlugs: ["cncf-bare-metal-kubernetes-2026", "devopsdays-recife-2026", "pytorch-day-china-2026"],
    keywords: ["DevFest Cloud Jakarta 2026", "GDG Cloud Jakarta agenda", "Terraform on GCP"],
  },
  {
    slug: "tampa-java-spec-driven-development-2026",
    addedAt: "2026-12-09T05:03:23Z",
    title: "Spec Driven Development with Java & AI",
    format: "Meetup",
    start: "2026-12-10T17:30:00-05:00",
    end: "2026-12-10T19:30:00-05:00",
    timeZone: "America/New_York",
    venue: "Entrepreneur Collaborative Center, Tampa, Florida, USA",
    summary: "Tampa Java User Group follows one feature from a Cucumber specification through Java implementation, HTTP checks and architecture tests.",
    document: "/events/tampa-java-spec-driven-development-2026.md",
    minutes: 2,
    source: {label: "Tampa Java User Group agenda and RSVP", href: "https://www.meetup.com/tampa-jug/events/317461969/"},
    relatedSlugs: ["codex-bootcamp-team-workflows-2026", "devfest-mexico-city-2026"],
    keywords: ["Tampa Java User Group December 2026", "spec driven development Java", "Cucumber ArchUnit Java AI"],
  },
  {
    slug: "devopsdays-recife-2026",
    addedAt: "2026-12-09T05:03:23Z",
    title: "DevOpsDays Recife 2026",
    format: "Developer conference",
    start: "2026-12-12T08:00:00-03:00",
    end: "2026-12-12T18:00:00-03:00",
    timeZone: "America/Recife",
    venue: "UNINASSAU Graças, Roque de Brito Auditorium, Recife, Brazil",
    summary: "DevOpsDays Recife pairs a Google ADK workshop on Kubernetes with a look inside the pod scheduler and attendee-led Open Spaces.",
    document: "/events/devopsdays-recife-2026.md",
    minutes: 2,
    source: {label: "DevOpsDays Recife event and tickets", href: "https://devopsdays.org/events/2026-recife/welcome/"},
    relatedSlugs: ["cncf-bare-metal-kubernetes-2026", "devfest-cloud-jakarta-2026"],
    keywords: ["DevOpsDays Recife 2026", "DevOpsDays Brazil Kubernetes", "Google ADK Kubernetes workshop Recife"],
  },
  {
    slug: "devfest-ahlen-2026",
    addedAt: "2026-12-09T15:13:03Z",
    title: "DevFest Ahlen 2026",
    format: "Developer conference",
    frameworks: ["Flutter", "Serverpod"],
    start: "2026-12-12T16:00:00+01:00",
    end: "2026-12-12T21:00:00+01:00",
    timeZone: "Europe/Berlin",
    venue: "Initiative Bürgerzentrum Schuhfabrik, Ahlen, Germany",
    summary: "Follow a live Flutter and Serverpod build from its first deployment to the cup-stacking tournament that uses it.",
    document: "/events/devfest-ahlen-2026.md",
    minutes: 2,
    source: {label: "GDG Ahlen agenda and RSVP", href: "https://gdg.community.dev/events/details/google-gdg-ahlen-presents-devfest-ahlen-2026-the-ai-agentic-era/"},
    relatedSlugs: ["devfest-athens-2026", "devfest-cloud-jakarta-2026"],
    keywords: ["DevFest Ahlen 2026", "Serverpod 4 Flutter workshop", "GDG Ahlen CupStack"],
  },
  {
    slug: "devfest-athens-2026",
    addedAt: "2026-12-09T15:13:03Z",
    title: "DevFest Athens 2026",
    format: "Developer conference",
    frameworks: ["Angular", "Flutter", "Google ADK"],
    start: "2026-12-12T10:30:00+02:00",
    end: "2026-12-12T18:30:00+02:00",
    timeZone: "Europe/Athens",
    venue: "egg – enter grow go, Moschato, Athens, Greece",
    summary: "Plan a day of hands-on workshops on AI evaluation, image editing with Flutter and what happens when Android launches an app.",
    document: "/events/devfest-athens-2026.md",
    minutes: 2,
    source: {label: "GDG Athens event and tickets", href: "https://gdg.community.dev/events/details/google-gdg-athens-presents-devfest-athens-2026-edition/"},
    relatedSlugs: ["devfest-ahlen-2026", "devopsdays-recife-2026"],
    keywords: ["DevFest Athens 2026", "GDG Athens AI evaluation workshop", "Flutter Nano Banana Athens"],
  },
  {
    slug: "devfest-nagpur-2026",
    addedAt: "2026-12-05T14:41:41Z",
    title: "DevFest Nagpur 2026",
    format: "Developer conference",
    start: "2026-12-12T00:00:00+05:30",
    end: "2026-12-13T20:00:00+05:30",
    timeZone: "Asia/Kolkata",
    venue: "Dr Babasaheb Ambedkar International Convention Centre, Nagpur, India",
    summary: "Compare the two passes and find talks on debugging agents, data quality, graph databases and real-time voice at DevFest Nagpur.",
    document: "/events/devfest-nagpur-2026.md",
    minutes: 2,
    source: {label: "GDG Nagpur event page", href: "https://gdg.community.dev/events/details/google-gdg-nagpur-presents-devfest-nagpur-2026-central-indias-largest-developer-conference-7th-edition/"},
    relatedSlugs: ["devfest-gurugram-2026", "devfest-prayagraj-2026", "codex-bootcamp-team-workflows-2026"],
    keywords: ["DevFest Nagpur 2026", "GDG Nagpur developer conference", "DevFest Nagpur tickets"],
  },
  {
    slug: "devfest-gurugram-2026",
    addedAt: "2026-12-06T13:39:59Z",
    title: "DevFest Gurugram 2026",
    format: "Developer conference",
    start: "2026-12-12T09:30:00+05:30",
    end: "2026-12-12T16:00:00+05:30",
    timeZone: "Asia/Kolkata",
    venue: "Google office, Gurugram, India",
    summary: "Compare Gurugram’s technology and creator tracks, from Anuj Duggal’s opening keynote to Pooja Bhaumik’s session on AI-powered storytelling.",
    document: "/events/devfest-gurugram-2026.md",
    minutes: 2,
    source: {label: "GDG Gurugram event page", href: "https://gdg.community.dev/events/details/google-gdg-gurugram-presents-devfest-gurugram-2026/"},
    relatedSlugs: ["devfest-nagpur-2026", "devfest-prayagraj-2026"],
    keywords: ["DevFest Gurugram 2026", "GDG Gurugram", "developer conference Gurugram"],
  },
  {
    slug: "devfest-prayagraj-2026",
    addedAt: "2026-12-06T13:39:59Z",
    title: "DevFest Prayagraj 2026",
    format: "Developer conference",
    start: "2026-12-19T09:00:00+05:30",
    end: "2026-12-19T18:00:00+05:30",
    timeZone: "Asia/Kolkata",
    venue: "North Central Zone Cultural Centre, Prayagraj, India",
    summary: "Meet Prayagraj’s featured speakers and choose between two parallel labs on Gemini tool integration and Android development with Firebase.",
    document: "/events/devfest-prayagraj-2026.md",
    minutes: 2,
    source: {label: "DevFest Prayagraj agenda", href: "https://devfest.gdgprayagraj.com/agenda"},
    relatedSlugs: ["devfest-nagpur-2026", "devfest-gurugram-2026"],
    keywords: ["DevFest Prayagraj 2026", "GDG Prayagraj", "AI and cloud conference Prayagraj"],
  },
];

/** Unknown or empty slugs have no session, allowing routes to render their fallback. */
export function findEvent(slug: string) {
  return events.find(event => event.slug === slug);
}

/** Resolve editorial follow-ons against the current catalogue so removed guides never leave dead links. */
export function recommendedEvents(event: PortfolioEvent): PortfolioEvent[] {
  return [...new Set(event.relatedSlugs)].flatMap(slug => {
    const related = findEvent(slug);
    return related && related.slug !== event.slug ? [related] : [];
  }).slice(0, 3);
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
