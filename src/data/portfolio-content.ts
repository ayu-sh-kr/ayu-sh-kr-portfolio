import type {PageSeoContent} from "./seo-content.ts";
import {EMAIL, MAILTO} from "./email-config.ts";

// Portfolio copy lives here so content can change without touching component markup.
export const siteIdentity = {
  name: "Ayush Kumar",
  fullName: "Ayush Kumar Jaiswal",
  brand: "ayu-sh-kr",
  domain: "ayu-sh-kr.com",
} as const;

export const portfolioContent = {
  seo: {
    title: `${siteIdentity.fullName} — Tech & Product Builder | Websites, Apps & AI`,
    description:
      "Ayush Kumar Jaiswal designs and builds websites, product dashboards, event forms, Meta app integrations, AI features, and the systems behind them.",
    keywords: [
      "Ayush",
      siteIdentity.name,
      siteIdentity.fullName,
      "Tech Consultant",
      "Product Builder",
      "Website Developer",
      "Dashboard Developer",
      "Event Registration Forms",
      "Meta App Integration",
      "Web Application Developer",
      "Kotlin",
      "Spring Boot",
      "AWS",
      "PostgreSQL",
      "Redis",
      "Freelance Technology Consultant",
    ],
    ogTitle: `${siteIdentity.fullName} (Ayush Kumar) — Tech & Product Builder`,
    ogDescription: "Websites, dashboards, event flows, Meta integrations, AI features, and the technology that makes them work.",
  } satisfies PageSeoContent,
  nav: {
    logo: siteIdentity.brand,
    links: [
      { label: "Showcase", href: "/showcase/" },
      { label: "Blog", href: "/blog/" },
      { label: "News", href: "/news/" },
      { label: "Events", href: "/events/" },
      { label: "Pricing", href: "/pricing/" },
    ],
  },
  hero: {
    eyebrow: "Backend engineer · India",
    titleBeforeAccent: "Hi, I’m",
    accent: "Ayush.",
    summary: [
      "I build ",
      { label: "Astrology API", href: "/showcase/astrology-api/" },
      " at Melman Labs and maintain ",
      { label: "Dota Wrap", href: "/showcase/dota-wrap/" },
      ", the library behind this site.",
    ],
    primaryCta: { label: "View selected work", href: "#work-wrap" },
    secondaryCta: { label: "Contact me", href: "#contact" },
  },
  error: {
    seo: {
      title: `404 — ${siteIdentity.name}`,
      description: "The requested portfolio page could not be found.",
      keywords: ["404", siteIdentity.name],
      ogTitle: "404 — Page not found",
      ogDescription: "The requested portfolio page could not be found.",
    } satisfies PageSeoContent,
  },
  journey: [
    {
      label: "01 · Education",
      title: "B.Tech in Information Technology",
      body: "I studied software engineering, computer systems and networks, then put those ideas to work building applications.",
      meta: "Systems · networks · software fundamentals",
    },
    {
      label: "02 · Indiknot",
      title: "Software for a retail business",
      body: "I spent a year at Indiknot figuring out what the team needed, building the software and supporting it in daily use.",
      meta: "1 year · business software · production ownership",
    },
    {
      label: "03 · Sacrena",
      title: "Running a dating app on AWS",
      body: "At Sacrena, I built the APIs and data model. I also managed deployments, security and reliability on AWS as the app grew.",
      meta: "2 years · product systems · Kotlin · AWS · PostgreSQL · Redis",
    },
    {
      label: "04 · Current work",
      title: "Freelance and open-source work",
      body: "I maintain the Dota web component libraries. For clients, I build websites, web apps and internal tools, connect services and add AI features.",
      meta: "Freelance · open source · web & product · IST (UTC+5:30)",
    },
  ],
  work: [
    {
      eyebrow: "Open source · maintainer",
      title: "Dota Wrap",
      body: "I built this site with Dota Wrap, the TypeScript toolkit I maintain for building apps with native web components.",
      chips: ["Web Components", "TypeScript", "Vite"],
      link: { label: "View on npm", href: "https://www.npmjs.com/package/@ayu-sh-kr/dota-wrap", external: true },
    },
    {
      eyebrow: "Melman Labs · Developer API",
      title: "Astrology API",
      body: "Give the API a birth date, time and place. It returns the planetary positions an app needs to draw a Vedic or Western birth chart.",
      chips: ["HTTP", "JSON", "Astronomy"],
      link: { label: "Read the case study", href: "/showcase/astrology-api/", external: false },
    },
    {
      eyebrow: "Product platform",
      title: "Sacrena",
      body: "For this dating app, I built sign-in and scheduled notifications, designed the database and managed security and deployments on AWS.",
      chips: ["Product platform", "Kotlin", "AWS", "PostgreSQL", "Redis"],
      link: { label: "Discuss a similar project", href: "#contact", external: false },
    },
    {
      eyebrow: "AI integrations",
      title: "Production AI agents",
      body: "I connect language models to product features and internal tools, with limits on the actions each agent can take.",
      chips: ["Spring AI", "LangChain", "AWS"],
      link: { label: "Ask about AI agents", href: "#contact", external: false },
    },
    {
      eyebrow: "Brand website",
      title: "Webingo",
      body: "I built Webingo’s website and the interfaces visitors use to explore its products, carrying the brand through both.",
      chips: ["Brand website", "Product", "Web"],
      link: { label: "Visit Webingo", href: "https://webingo-frontend-six.vercel.app/", external: true },
    },
    {
      eyebrow: "Freelance",
      title: "Work with me",
      body: "I build websites, dashboards and event forms, integrate Meta apps and add AI features. I also build the backend that runs them.",
      chips: ["Web & product", "Integrations", "Fixed scope", "Retainer"],
      link: { label: "Tell me about your project", href: "#contact", external: false },
      cta: true,
    },
  ],
  editorial: {
    dispatch: {
      eyebrow: "News & analysis",
      title: "The Dispatch",
      summary: "I cover releases in developer tools, AI and infrastructure. Each story explains what changed, how it works and who it affects.",
      storyPickerLabel: "Explore The Dispatch",
      compactStoriesLabel: "Selected stories",
      readTimeLabel: "min read",
      stories: [
        {
          slug: "browser-compute-tabernetes-llm-os",
          topic: "Browser infrastructure",
          pickerLabel: "Browser",
          title: "When the browser becomes a worker",
          summary: "Tabernetes turns browser tabs into Kubernetes nodes. LLM.OS runs Qwen in a tab using WebAssembly.",
        },
        {
          slug: "inkling-2-mini",
          topic: "Local AI",
          pickerLabel: "Local AI",
          title: "What it takes to run Inkling 2 Mini locally",
          summary: "A look at the runtimes and reported performance of this open-weight model on Apple Silicon and NVIDIA GB10.",
        },
        {
          slug: "rune-native-ui-framework",
          topic: "Developer tools",
          pickerLabel: "Dev tools",
          title: "Building OpenCode’s desktop app with Rune",
          summary: "Anomaly used its Rust UI toolkit to build a desktop version of OpenCode. Here’s what you can try in the build.",
        },
      ],
      countLabel: "published dispatches",
      archive: { label: "All dispatches", compactLabel: "All dispatches", href: "/news/" },
      partnership: {
        eyebrow: "Paid placements",
        stepLabel: "Sponsor",
        compactLabel: "Sponsor The Dispatch",
        title: "Sponsor The Dispatch",
        body: "Send me your developer tool and launch date. I label every paid placement.",
        link: {
          label: "Ask about sponsorship",
          href: MAILTO.helloSubject("Dispatch sponsorship inquiry"),
        },
      },
    },
    blog: {
      eyebrow: "Blog",
      title: "Engineering notes",
      summary: "I write about the decisions behind my backend and web projects, and how the tools I use work under the hood.",
      countLabel: "published posts",
      archive: { label: "All posts", href: "/blog/" },
      featuredLabel: "Latest post",
      readingLabel: "More recent posts",
      readTimeLabel: "min read",
    },
  },
  speaking: {
    eyebrow: "Speaking & teaching",
    headline: "Talks and workshops",
    summary:
      "I’m available for occasional talks and small workshops on web development, backend systems and applied AI. I tailor the examples to your group.",
    formats: ["Guest talks", "Small-group workshops", "Live demos"],
    topicLink: { label: "Ask about this topic", href: "#contact" },
    topics: [
      {
        number: "01",
        title: "From idea to working product",
        body: "Start with a business problem. Decide whether it calls for a website, a dashboard or an app, then plan the workflow and first release.",
        chips: ["Product delivery", "Web apps", "Systems"],
      },
      {
        number: "02",
        title: "Cloud tools for small teams",
        body: "How to choose web tools, AWS services and integrations that a small team can deploy and run.",
        chips: ["AWS", "Integrations", "Operations"],
      },
      {
        number: "03",
        title: "Applied AI and integrations",
        body: "Connect an AI agent to an API or Meta app. Decide which tasks it can handle on its own and which need approval.",
        chips: ["AI agents", "Meta apps", "APIs"],
      },
      {
        number: "04",
        title: "Building for the web",
        body: "How to build a brand site, an event form or a dashboard with web components that can grow with the product.",
        chips: ["Websites", "Dashboards", "Web components"],
      },
    ],
    invite: {
      title: "Planning a session?",
      body: "Tell me who’s attending, what they want to learn and how much time we have.",
      primaryCta: {
        label: "Invite me to speak",
        href: MAILTO.helloSubject("Speaking invitation"),
      },
    },
  },
  skills: [
    { name: "Web & brand", items: ["Websites", "Design systems", "Web Components", "TypeScript"] },
    { name: "Product interfaces", items: ["Dashboards", "Event forms", "Web apps", "Responsive UI"] },
    { name: "Integrations", items: ["Meta apps", "APIs", "Automations", "Payments & messaging"] },
    { name: "Backend", items: ["Java", "Kotlin", "Spring Boot", "Spring AI"] },
    { name: "Cloud & infrastructure", items: ["EC2", "Lambda", "IAM", "S3", "EventBridge", "SNS / SQS", "ECR", "Docker"] },
    { name: "Databases & caching", items: ["PostgreSQL", "Redis caching", "Query performance", "Distributed locks"] },
    { name: "Security", items: ["Authentication & authorization", "Tokens & sessions", "Rate limiting"] },
    { name: "AI", items: ["Production agents", "LangChain", "Spring AI"] },
    { name: "Frontend", items: ["Dota", "Nuxt", "Angular", "Vite"] },
  ],
  services: {
    eyebrow: "How I can help",
    title: "What I build for clients",
    summary: "I can build your first version, improve an existing product or connect the tools your team already uses.",
    items: [
      {
        number: "01",
        title: "Websites",
        body: "Help customers understand what you offer, find the right product or service and get in touch.",
      },
      {
        number: "02",
        title: "Dashboards, forms & web apps",
        body: "Give your team one place to track orders, collect registrations and manage day-to-day work.",
      },
      {
        number: "03",
        title: "Integrations & AI features",
        body: "Connect payments and messaging to your product, or use AI to handle a specific step in a workflow.",
      },
      {
        number: "04",
        title: "APIs & cloud infrastructure",
        body: "Build or improve the APIs and databases behind your product, set up access controls and automate deployments.",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    titleBeforeAccent: "Tell me about",
    accent: "your project.",
    body: "Share your goal, what’s already in place and any limits on time or budget. I’ll reply with what looks feasible and where I’d start.",
    email: EMAIL.hello,
    emailHref: MAILTO.helloSubject("Technology project inquiry"),
    resumeHref: MAILTO.helloSubject("Resume request"),
    github: "https://github.com/ayu-sh-kr",
    linkedin: "https://linkedin.com/in/ayu-sh-kr",
  },
  footer: {
    ghostWord: "fin",
    support: {
      eyebrow: "Colophon",
      titleLead: "Built through consistent practice.",
      titleSoft: "Refined through production work.",
      lede: "Reliable software is the result of sustained attention.",
      bodyBeforeHours: "Design, delivery, maintenance, and operational responsibility each contribute to systems people can rely on. Approximately",
      hoursTarget: 35040,
      bodyAfterHours: "hours of study and practice have shaped how I approach software intended to remain useful after launch.",
    },
    index: {
      externalMarker: "↗",
      groups: [
        {
          number: "01",
          title: "Explore",
          links: [
            { label: "Work", href: "/#work-wrap" },
            { label: "Journey", href: "/#journey-wrap" },
            { label: "Skills", href: "/#skills" },
            { label: "Speaking", href: "/#speaking" },
          ],
        },
        {
          number: "02",
          title: "Work",
          links: [
            { label: "Dota Wrap", href: "https://www.npmjs.com/package/@ayu-sh-kr/dota-wrap", external: true },
            { label: "Sacrena", href: "/#work-wrap" },
            { label: "Webingo", href: "https://webingo-frontend-six.vercel.app/", external: true },
          ],
        },
        {
          number: "03",
          title: "Engage",
          links: [
            { label: "Pricing", href: "/pricing/" },
            { label: "Buy me a coffee", href: "/coffee/" },
            { label: "Support", href: "/support/" },
            { label: "Contact", href: "/#contact" },
            { label: "Speaking", href: "/#speaking" },
            { label: "Hire me", href: "/pricing/" },
          ],
        },
        {
          number: "04",
          title: "Writing",
          links: [
                { label: "Blog", href: "/blog/" },
                { label: "News", href: "/news/" },
                { label: "Events", href: "/events/" },
                { label: "Showcase", href: "/showcase/" },
          ],
        },
        {
          number: "05",
          title: "Design",
          links: [
            { label: "Layout", href: "/design/layout/" },
            { label: "Color", href: "/design/color/" },
            { label: "Typography", href: "/design/typography/" },
            { label: "Elements", href: "/design/element/" },
          ],
        },
        {
          number: "06",
          title: "Elsewhere",
          links: [
            { label: "GitHub", href: "https://github.com/ayu-sh-kr", external: true },
            { label: "LinkedIn", href: "https://linkedin.com/in/ayu-sh-kr", external: true },
            { label: "Email", href: MAILTO.hello, external: true },
          ],
        },
        {
          number: "07",
          title: "Legal",
          links: [
            { label: "Privacy Policy", href: "/legal/privacy/" },
            { label: "Terms & Conditions", href: "/legal/terms/" },
          ],
        },
      ],
    },
    baseline: {
      copyright: siteIdentity.brand,
      role: "Tech & product builder",
      availability: "open for freelance work",
      clockTimeZone: "Asia/Kolkata",
      clockLocale: "en-IN",
      clockSuffix: " IST",
    },
  },
} as const;

export type PortfolioContent = typeof portfolioContent;
