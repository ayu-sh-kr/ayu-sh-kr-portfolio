import {collection, SITE_ORIGIN} from "@app/utils/structured-data.utils.ts";
import {siteIdentity} from "@app/data/portfolio-content.ts";
import type {PageSeoContent} from "@app/data/seo-content.ts";

/** Categories used to filter and label showcase projects. */
export type ShowcaseProjectKind = "open source" | "product" | "client work" | "backend";

/** Layout tier that determines which landing-page section renders a project. */
export type ShowcaseProjectTier = "spotlight" | "featured" | "archive";

/**
 * Authored content and presentation metadata for one showcase project.
 *
 * The landing page uses the tier, labels, stack, and optional metric to compose
 * cards and spotlights. The article view uses the slug and source to load the
 * corresponding Markdown, while the remaining fields supply its header and
 * navigation metadata.
 */
export interface ShowcaseProject {
  /** The case study describes this work. Product availability and prices are not implied. */
  jsonLd: {type: "SoftwareSourceCode" | "CreativeWork" | "WebSite"; image?: string};
  /** Stable URL slug used by the landing-page links and article route. */
  slug: string;
  /** Root-relative URL for the Markdown source in `public/showcases`. */
  source: string;
  /** Display title used in cards, spotlights, and article headers. */
  title: string;
  /** Short value proposition shown beside the project title. */
  tagline: string;
  /** Landing-page section in which this project appears. */
  tier: ShowcaseProjectTier;
  /** Category shown to readers and used by archive filtering. */
  kind: ShowcaseProjectKind;
  /** Project year displayed in metadata and archive rows. */
  year: number;
  /** Current delivery state used in the article metadata row. */
  status: "active" | "shipped" | "archived";
  /** Technology and capability labels shown with the project. */
  stack: string[];
  /** Case study introduction shared by the article header and search metadata. */
  summary: string;
  /** Optional spotlight metric; omit it when a project has no headline measure. */
  metric?: { value: string; label: string };
  /** CSS visual family used by `showcase-visual`. */
  visual: "workspace" | "astrology" | "restaurant" | "sacrena" | "jalans" | "pipeline" | "rest";
}

/** Authored project catalog shared by all showcase landing and article views. */
export const showcaseProjects: ShowcaseProject[] = [
  {
    slug: "dota-workspace",
    jsonLd: {type: "SoftwareSourceCode"},
    source: "/showcases/dota-workspace.md",
    title: "dota-workspace",
    tagline: "A monorepo toolchain for building web-component apps.",
    tier: "spotlight",
    kind: "open source",
    year: 2026,
    status: "active",
    stack: ["TypeScript", "Web Components", "Vite"],
    summary: "This portfolio uses a TypeScript monorepo that brings routing, events, UI components and Markdown rendering together for web component apps.",
    metric: { value: "8", label: "packages, one workspace" },
    visual: "workspace",
  },
  {
    slug: "restaurant-oms",
    jsonLd: {type: "CreativeWork"},
    source: "/showcases/restaurant-oms.md",
    title: "Restaurant OMS",
    tagline: "Order management for coordinated front-of-house and kitchen service.",
    tier: "featured",
    kind: "product",
    year: 2025,
    status: "shipped",
    stack: ["Spring Boot", "Postgres", "Nuxt"],
    summary: "Servers and kitchen staff see when an order is accepted, in preparation or ready to serve. The API checks each change in status.",
    visual: "restaurant",
  },
  {
    slug: "sacrena",
    jsonLd: {type: "CreativeWork"},
    source: "/showcases/sacrena.md",
    title: "Sacrena",
    tagline: "The core backend and infrastructure of a growing dating app.",
    tier: "featured",
    kind: "backend",
    year: 2025,
    status: "active",
    stack: ["Kotlin", "AWS", "Redis"],
    summary: "Sacrena’s dating app limits requests for one-time passwords to control delivery costs and coordinates background jobs across multiple backend instances.",
    visual: "sacrena",
  },
  {
    slug: "astrology-api",
    jsonLd: {type: "CreativeWork"},
    source: "/showcases/astrology-api.md",
    title: "Astrology API",
    tagline: "Vedic and Western birth charts for apps and websites.",
    tier: "archive",
    kind: "product",
    year: 2026,
    status: "active",
    stack: ["HTTP", "JSON", "Astronomy"],
    summary: "Melman Labs’ Astrology API turns a birth date, time and location into JSON. Apps use the planetary positions to draw Vedic and Western charts.",
    visual: "astrology",
  },
  {
    slug: "indiknots",
    jsonLd: {type: "WebSite", image: "/showcases/indiknots/indiknots-hero.png"},
    source: "/showcases/indiknots/index.md",
    title: "Indiknots",
    tagline: "A digital catalogue for handcrafted rugs and custom interiors.",
    tier: "archive",
    kind: "client work",
    year: 2026,
    status: "active",
    stack: ["Design System", "Web", "Commerce"],
    summary: "The Indiknots catalogue helps shoppers choose handcrafted rugs by room, purpose and collection. Room photographs show the scale of each design.",
    visual: "jalans",
  },
  {
    slug: "jalans",
    jsonLd: {type: "WebSite"},
    source: "/showcases/jalans.md",
    title: "Jalans",
    tagline: "A clear, accessible web presence for a local clothing retailer.",
    tier: "archive",
    kind: "client work",
    year: 2025,
    status: "shipped",
    stack: ["Design", "Web", "Content"],
    summary: "The Jalans website uses clothing categories, product photos and a direct contact link to help local shoppers plan a store visit.",
    visual: "jalans",
  },
  {
    slug: "dota-wrap",
    jsonLd: {type: "SoftwareSourceCode"},
    source: "/showcases/dota-wrap.md",
    title: "dota-wrap",
    tagline: "A typed wrapper for authoring native web components.",
    tier: "archive",
    kind: "open source",
    year: 2026,
    status: "active",
    stack: ["TypeScript", "Decorators", "DOM"],
    summary: "TypeScript decorators connect properties, events and lifecycle handlers to native custom elements. The browser still controls when each element connects.",
    visual: "workspace",
  },
  {
    slug: "event-pipeline",
    jsonLd: {type: "CreativeWork"},
    source: "/showcases/event-pipeline.md",
    title: "Event pipeline",
    tagline: "SQS/SNS and EventBridge fan-out for production notifications.",
    tier: "archive",
    kind: "backend",
    year: 2025,
    status: "shipped",
    stack: ["AWS", "SQS", "SNS"],
    summary: "SQS queues notification work while SNS and EventBridge route events to subscribers. Correlation IDs help trace a delayed notification.",
    visual: "pipeline",
  },
  {
    slug: "dota-rest",
    jsonLd: {type: "SoftwareSourceCode"},
    source: "/showcases/dota-rest.md",
    title: "dota-rest",
    tagline: "Typed data-fetching primitives for Dota apps.",
    tier: "archive",
    kind: "open source",
    year: 2026,
    status: "active",
    stack: ["TypeScript", "Fetch", "Events"],
    summary: "Typed requests expose loading and error states. A component can cancel a pending request on navigation so a late response cannot overwrite the new page.",
    visual: "rest",
  },
];

/** SEO content for the showcase index, shared by its page shell and cards. */
export const showcaseSeo: PageSeoContent = {
  jsonLd: collection(showcaseProjects.map(project => ({name: project.title, path: `/showcase/${project.slug}/`}))),
  title: `Showcase — ${siteIdentity.domain}`,
  description: `Selected websites, web products, integrations, platforms, open-source tools, and client work by ${siteIdentity.name}.`,
  keywords: [siteIdentity.name, "Portfolio", "Website Development", "Web Applications", "Meta App Integration", "Open Source", "AWS", "TypeScript"],
  ogTitle: `Showcase — ${siteIdentity.domain}`,
  ogDescription: `Selected websites, web products, integrations, platforms, open-source tools, and client work by ${siteIdentity.name}.`,
};

/** Authored copy for the showcase landing-page hero. */
export const showcaseHeroContent = {
  eyebrow: "Showcase",
  titleBeforeAccent: "Things I’ve designed, built, and",
  titleAccent: "shipped.",
  summary: "From brand websites and product dashboards to Meta integrations, platform work, open-source tooling, and client projects, these are the things that made it out into the world.",
  counts: {
    projects: "projects",
    openSource: "open source",
    client: "client",
  },
} as const;

/** Builds SEO content for a selected showcase article or an unknown slug. */
export const getShowcaseSeo = (project?: ShowcaseProject): PageSeoContent => {
  const title = project ? `${project.title} — ${siteIdentity.domain}` : `Showcase not found — ${siteIdentity.domain}`;
  const description = project?.summary ?? "The requested showcase could not be found.";

  return {
    title,
    description,
    jsonLd: project && {
      "@type": "Article",
      headline: project.title,
      articleSection: project.kind,
      about: {"@type": project.jsonLd.type, name: project.title, description: project.tagline},
      keywords: project.stack.join(", "),
      ...(project.jsonLd.image ? {image: new URL(project.jsonLd.image, SITE_ORIGIN).href} : {}),
    },
    keywords: [siteIdentity.name, "Showcase", "Website Development", "Web Applications", "Web Components", "AWS"],
    ogTitle: title,
    ogDescription: description,
  };
};

/** Authored copy for the support section below the project catalog. */
export const showcaseSupport = {
  waysOfWorking: [
    {
      number: "01",
      title: "Define the scope",
      body: "We establish the intended outcome, delivery constraints, trade-offs, and exclusions before implementation begins.",
    },
    {
      number: "02",
      title: "Maintain visibility",
      body: "Regular progress updates and working increments keep decisions visible throughout the engagement.",
    },
    {
      number: "03",
      title: "Prepare for handover",
      body: "The final system is documented, deployable, and structured for continued ownership by your team.",
    },
  ],
  faq: [
    {
      question: "Do you take freelance work?",
      answer: "Yes. I take on selected website, web app, dashboard, event-flow, Meta integration, AI, and platform projects, independently or alongside an existing team.",
    },
    {
      question: "Can you own a whole backend?",
      answer: "Yes. I currently hold end-to-end responsibility for the backend and infrastructure of a production dating application.",
    },
    {
      question: "What is your stack?",
      answer: "My primary stack is Kotlin and Java with Spring Boot, PostgreSQL, Redis, and AWS. For frontend work, I use web components where appropriate.",
    },
    {
      question: "How do we start?",
      answer: "Send a brief outline by email. I will review it and suggest an appropriate next step, usually a short scoping call.",
    },
  ],
};

/** Filter labels and values used by the archive component and its URL hash. */
export const showcaseFilters: Array<{ value: "all" | ShowcaseProjectKind; label: string }> = [
  { value: "all", label: "All" },
  { value: "open source", label: "Open source" },
  { value: "product", label: "Product" },
  { value: "client work", label: "Client" },
  { value: "backend", label: "Backend" },
];

/** Finds a project by its stable route slug. */
export const getShowcaseProject = (slug: string): ShowcaseProject | undefined =>
  showcaseProjects.find((project) => project.slug === slug);

/** Extracts and decodes a showcase slug from a `/showcase/:slug` pathname. */
export const getShowcaseSlug = (pathname: string): string => {
  const match = /^\/showcase\/([^/]+)\/?$/.exec(pathname);
  if (!match) {
    return "";
  }

  try {
    return decodeURIComponent(match[1]);
  } catch {
    return "";
  }
};

/** Returns the catalog entries assigned to one landing-page tier. */
export const getShowcaseProjectsByTier = (tier: ShowcaseProjectTier): ShowcaseProject[] =>
  showcaseProjects.filter((project) => project.tier === tier);
