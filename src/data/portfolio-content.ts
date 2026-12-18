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
      "I work on ",
      { label: "Astrology API", href: "/showcase/astrology-api/" },
      " at Melman Labs. I also maintain ",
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
      body: "A foundation in software engineering, computer systems, and networks, supported by practical application development.",
      meta: "Systems · networks · software fundamentals",
    },
    {
      label: "02 · Indiknot",
      title: "Commercial software delivery",
      body: "A year building software for a retail business, with direct responsibility for requirements, delivery, and day-to-day use.",
      meta: "1 year · business software · production ownership",
    },
    {
      label: "03 · Sacrena",
      title: "End-to-end product systems",
      body: "Ownership of the APIs, data model, deployments, AWS infrastructure, security, and reliability behind a growing dating application.",
      meta: "2 years · product systems · Kotlin · AWS · PostgreSQL · Redis",
    },
    {
      label: "04 · Current work",
      title: "Independent technology work",
      body: "I maintain the Dota web-component libraries and build selected websites, web apps, business tools, integrations, and AI-powered experiences.",
      meta: "Freelance · open source · web & product · IST (UTC+5:30)",
    },
  ],
  work: [
    {
      eyebrow: "Open source · maintainer",
      title: "Dota Wrap",
      body: "A typed toolkit for building applications with native web components. It also provides the foundation for this portfolio.",
      chips: ["Web Components", "TypeScript", "Vite"],
      link: { label: "View the package", href: "https://www.npmjs.com/package/@ayu-sh-kr/dota-wrap", external: true },
    },
    {
      eyebrow: "Melman Labs · Developer API",
      title: "Astrology API",
      body: "Apps send a birth date, time and location. The API returns the planetary positions they need to draw Vedic and Western birth charts.",
      chips: ["HTTP", "JSON", "Astronomy"],
      link: { label: "Read the case study", href: "/showcase/astrology-api/", external: false },
    },
    {
      eyebrow: "Product platform",
      title: "Sacrena",
      body: "The product platform for a growing dating application, covering APIs, data, security, deployment, AWS infrastructure, and dependable operations.",
      chips: ["Product platform", "Kotlin", "AWS", "PostgreSQL", "Redis"],
      link: { label: "Discuss a product build", href: "#contact", external: false },
    },
    {
      eyebrow: "Agentic systems",
      title: "Production AI agents",
      body: "Focused agent workflows that connect language models to product capabilities, operational tools, and explicit safeguards.",
      chips: ["Spring AI", "LangChain", "AWS"],
      link: { label: "Ask about selected work", href: "#contact", external: false },
    },
    {
      eyebrow: "Brand & product web",
      title: "Webingo",
      body: "An end-to-end web engagement covering brand presence, product experience, frontend delivery, and the technology that supports it.",
      chips: ["Brand website", "Product", "Web"],
      link: { label: "Visit Webingo", href: "https://webingo-frontend-six.vercel.app/", external: true },
    },
    {
      eyebrow: "Selected engagements",
      title: "Work with me",
      body: "I take on focused technology work: brand websites, dashboards, event forms, Meta app integrations, AI features, and the systems that support them.",
      chips: ["Web & product", "Integrations", "Fixed scope", "Retainer"],
      link: { label: "Discuss an engagement", href: "#contact", external: false },
      cta: true,
    },
  ],
  editorial: {
    dispatch: {
      eyebrow: "News & analysis",
      title: "The Dispatch",
      summary: "I cover developer tools, AI, and infrastructure. Each Dispatch explains what shipped, how it works, and what it changes for the people building with it.",
      storyPickerLabel: "Explore The Dispatch",
      compactStoriesLabel: "Selected stories",
      readTimeLabel: "min read",
      stories: [
        {
          slug: "browser-compute-tabernetes-llm-os",
          topic: "Browser infrastructure",
          pickerLabel: "Browser",
          title: "When the browser becomes a worker",
          summary: "Tabernetes turns browser tabs into Kubernetes nodes. LLM.OS uses WebAssembly for a different job: running Qwen inside a tab.",
        },
        {
          slug: "inkling-2-mini",
          topic: "Local AI",
          pickerLabel: "Local AI",
          title: "What it takes to run Inkling 2 Mini locally",
          summary: "From Apple Silicon to NVIDIA GB10, a look at the runtimes and reported measurements that make this open-weight model usable off the cloud.",
        },
        {
          slug: "rune-native-ui-framework",
          topic: "Developer tools",
          pickerLabel: "Dev tools",
          title: "From Rust UI toolkit to a desktop app you can try",
          summary: "How Rune got from Anomaly’s shared toolkit to an OpenCode desktop build, and what that build actually ships.",
        },
      ],
      countLabel: "published dispatches",
      archive: { label: "Browse the Dispatch archive", compactLabel: "Browse the archive", href: "/news/" },
      partnership: {
        eyebrow: "Paid placements",
        stepLabel: "Sponsor",
        compactLabel: "Sponsor The Dispatch",
        title: "Put your developer tool in The Dispatch",
        body: "Tell me what you’re launching and when. Paid placements are clearly labelled.",
        link: {
          label: "Discuss a paid placement",
          href: MAILTO.helloSubject("Dispatch sponsorship inquiry"),
        },
      },
    },
    blog: {
      eyebrow: "The Blog",
      title: "Notes from building software",
      summary: "What I’ve learned building backend systems and web interfaces, and what I found when I went deeper into the tools behind them.",
      countLabel: "published posts",
      archive: { label: "Browse the blog", href: "/blog/" },
      featuredLabel: "Latest post",
      readingLabel: "Other recent posts",
      readTimeLabel: "min read",
    },
  },
  speaking: {
    eyebrow: "Speaking & teaching",
    headline: "I can teach what I build.",
    summary:
      "I’m available for occasional talks and small workshops on web development, backend systems, and applied AI. I can adapt the examples to the group.",
    formats: ["Guest talks", "Small-group workshops", "Live demos"],
    topicLink: { label: "Ask about this topic", href: "#contact" },
    topics: [
      {
        number: "01",
        title: "From idea to working product",
        body: "Turning a business need into a useful website, workflow, dashboard, or application with clear choices about experience and delivery.",
        chips: ["Product delivery", "Web apps", "Systems"],
      },
      {
        number: "02",
        title: "Practical platforms for small teams",
        body: "Choosing and operating the web, cloud, and integration tools that help a team ship without unnecessary complexity.",
        chips: ["AWS", "Integrations", "Operations"],
      },
      {
        number: "03",
        title: "Applied AI and integrations",
        body: "Designing AI features and connected workflows with useful boundaries, practical safeguards, and clear outcomes.",
        chips: ["AI agents", "Meta apps", "APIs"],
      },
      {
        number: "04",
        title: "Building for the web",
        body: "Brand sites, event forms, dashboards, web components, and the decisions that keep web products useful as they grow.",
        chips: ["Websites", "Dashboards", "Web components"],
      },
    ],
    invite: {
      title: "Have a topic in mind?",
      body: "Tell me what your group wants to learn and how much time you have.",
      primaryCta: {
        label: "Ask about a session",
        href: MAILTO.helloSubject("Speaking invitation"),
      },
    },
  },
  skills: [
    { name: "Web & brand", items: ["Websites", "Design systems", "Web Components", "TypeScript"] },
    { name: "Product experiences", items: ["Dashboards", "Event forms", "Web apps", "Responsive UI"] },
    { name: "Integrations", items: ["Meta apps", "APIs", "Automations", "Payments & messaging"] },
    { name: "Backend", items: ["Java", "Kotlin", "Spring Boot", "Spring AI"] },
    { name: "Cloud & infra", items: ["EC2", "Lambda", "IAM", "S3", "EventBridge", "SNS / SQS", "ECR", "Docker"] },
    { name: "Data", items: ["PostgreSQL", "Redis caching", "Query performance", "Distributed locks"] },
    { name: "Security", items: ["AuthN / AuthZ", "Tokens & sessions", "Rate limiting"] },
    { name: "AI", items: ["Production agents", "LangChain", "Spring AI"] },
    { name: "Frontend", items: ["Dota", "Nuxt", "Angular", "Vite"] },
  ],
  services: {
    eyebrow: "How I can help",
    title: "Websites, tools, and the systems behind them",
    summary: "I can build a new product, improve one you already use, or connect tools that need to work together.",
    items: [
      {
        number: "01",
        title: "Websites",
        body: "Give customers a clear place to learn about your business, find what they need, and get in touch.",
      },
      {
        number: "02",
        title: "Dashboards, forms & web apps",
        body: "Build tools for work your team does every day, from tracking orders to taking registrations.",
      },
      {
        number: "03",
        title: "Integrations & AI features",
        body: "Connect payments, messaging, and other tools to your product. Add AI where it helps with a specific task.",
      },
      {
        number: "04",
        title: "APIs & cloud infrastructure",
        body: "Build or improve the backend, from APIs and databases to access controls and deployment.",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    titleBeforeAccent: "Discuss your next",
    accent: "project.",
    body: "Share the context, current constraints, and intended outcome. I will respond with an initial assessment and a practical next step.",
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
