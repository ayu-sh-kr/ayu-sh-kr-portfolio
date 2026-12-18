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
    title: `${siteIdentity.fullName} — Backend Engineer`,
    description: "Ayush Kumar Jaiswal is a backend engineer working on Astrology API and Dota Wrap. Read about his projects, developer tools and software design.",
    keywords: [siteIdentity.fullName, siteIdentity.name, siteIdentity.brand, "Backend engineer", "Kotlin", "Spring Boot", "AWS", "Dota Wrap"],
    ogTitle: `${siteIdentity.fullName} — Backend Engineer`,
    ogDescription: "Selected projects, open-source work and writing by Ayush.",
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
    greeting: "Hi, I’m",
    name: "Ayush.",
    introduction: "I’m a backend engineer working on",
    connection: "I also maintain",
    closing: "the library behind this site.",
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
    { label: "Current work", body: "At Melman Labs, I work on chart calculations and the developer tools for Astrology API." },
    { label: "Sacrena", body: "I built Kotlin APIs, designed the PostgreSQL schema and managed AWS deployments for a dating app." },
    { label: "Indiknot", body: "I built and maintained software for a retail business." },
    { label: "Education", body: "B.Tech in Information Technology." },
  ],
  work: {
    sacrena: {
      title: "Sacrena",
      body: "The backend for a dating app, from sign-in to scheduled notifications.",
      href: "/showcase/sacrena/",
    },
    dota: {
      title: "Dota Wrap",
      body: "An open-source library for building web components in TypeScript.",
      href: "/showcase/dota-wrap/",
    },
    astrology: {
      title: "Astrology API",
      body: "Turns a birth date, time and place into a Vedic or Western chart.",
      href: "/showcase/astrology-api/",
    },
  },
  editorial: {
    dispatch: {
      readTimeLabel: "min read",
      stories: [
        {
          slug: "browser-compute-tabernetes-llm-os",
          title: "When the browser becomes a worker",
        },
        {
          slug: "inkling-2-mini",
          title: "What it takes to run Inkling 2 Mini locally",
        },
        {
          slug: "rune-native-ui-framework",
          title: "From Rust UI toolkit to a desktop app you can try",
        },
      ],
      archive: { label: "Dispatch", href: "/news/" },
      sponsor: { label: "Sponsor The Dispatch", href: MAILTO.helloSubject("Dispatch sponsorship inquiry") },
    },
    blog: {
      archive: { label: "Blog", href: "/blog/" },
      readTimeLabel: "min read",
    },
  },
  speaking: {
    summary: "I give talks and run small workshops on backend engineering, web components and AI integrations.",
    topics: [
      { title: "Building a backend", body: "How to turn a product workflow into an API and a database schema." },
      { title: "Running services on AWS", body: "When to use a long-running service, a scheduled job or a Lambda function." },
      { title: "AI integrations", body: "How to give an agent access to a tool and limit what it can do." },
      { title: "Web components", body: "How to build reusable interfaces with the browser’s custom elements API." },
    ],
    invite: { label: "Invite me to speak", href: MAILTO.helloSubject("Speaking invitation") },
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
    items: [
      { title: "Websites", body: "I build sites for businesses that need to show their work, list products or take enquiries." },
      { title: "Web apps", body: "I build dashboards, order trackers and registration forms for teams." },
      { title: "Integrations", body: "I connect apps to payment providers, messaging services and AI tools." },
      { title: "Backend systems", body: "I design APIs, improve database performance and deploy services on AWS." },
    ],
  },
  contact: {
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
