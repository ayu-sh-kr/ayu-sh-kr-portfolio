import type {ArticleTopics} from "../utils/structured-data.utils.ts";
import {siteIdentity} from "@app/data/portfolio-content.ts";

/** Editorial category used by index filters, post metadata, and URL hashes. */
export type BlogCategory = "tutorial" | "rant" | "news" | "notes";

/**
 * Authored metadata for one blog post.
 *
 * The catalog is the source of truth for the index cards, article metadata,
 * navigation, SEO, and the Markdown source requested by `BlogLoaderService`.
 */
export type BlogPost = {
  /** Subjects and optional lead illustration for the BlogPosting. */
  jsonLd: ArticleTopics;
  /** Stable URL slug used by the dynamic article route. */
  slug: string;
  /** ISO calendar date shown in the index and article metadata. */
  date: string;
  /**
   * ISO date of the last substantive revision, when one happened after `date`.
   * Shown as "Updated" in the article metadata and emitted as `dateModified`
   * in structured data; omit it for posts that have not been revised.
   */
  updated?: string;
  /** Author name shown below the article title. */
  writer: string;
  /** Published headline used across the index, article, and next-post link. */
  header: string;
  /** Opening summary shared by the article header, index and search metadata. */
  description: string;
  /** Topic-specific terms used in the article's search metadata. */
  keywords: readonly string[];
  /** Filter category shown beside the post metadata. */
  category: BlogCategory;
  /**
   * Lowercase topic slugs, such as `postgresql` or `spring-boot`, that drive the
   * related-posts block. Posts that share more tags are considered closer; reuse
   * an existing tag before inventing a synonym so related posts can find each other.
   */
  tags: readonly string[];
  /** Root-relative URL for the Markdown source in `public/blogs`. */
  source: string;
  /** Estimated reading time in minutes. */
  minutes: number;
};

/**
 * Authored blog catalog used by article routes and index-derived views.
 *
 * Posts do not need a manual featured flag or display order. The index uses
 * {@link getBlogPostsForIndex} and {@link getLatestBlogPost} below to derive
 * both from each post's ISO `date`.
 */
export const blogPosts: readonly BlogPost[] = [

  {
    slug: "anthropic-claude-opus-pretraining",
    jsonLd: {subjects: ["Claude Opus", "LLM pretraining research"]},
    date: "2026-12-19",
    writer: siteIdentity.name,
    header: "Anthropic Is Blocking LLM Pretraining in Claude Opus. I Call It Gatekeeping.",
    description: "Anthropic says its next Claude Opus will restrict help with LLM pretraining research. The exemption for its own models is what I object to.",
    keywords: ["Anthropic blocking LLM pretraining", "Claude Opus restrictions", "Anthropic AI research restrictions", "Claude sabotaging AI research", "open-weight AI models", "AI safety and competition", "Anthropic gatekeeping AI"],
    category: "rant",
    tags: ["ai", "llm", "security"],
    source: "/blogs/rant/anthropic-claude-opus-pretraining.md",
    minutes: 3,
  },
  {
    slug: "claude-dwarf-planet-gaia-signal",
    jsonLd: {subjects: ["TESS TNO-2", "Gaia"], image: "/blogs/tutorial/assets/claude-dwarf-planet-gaia-signal/panstarrs-0.png"},
    date: "2026-12-13",
    writer: siteIdentity.name,
    header: "Claude helps identify dwarf planet candidate TESS TNO-2",
    description: "Two independent searches found the same object beyond Neptune. A separate investigation examines two unusual peaks near 865.68 nm in Gaia’s archive.",
    keywords: ["Claude dwarf planet candidate", "Planet Nine", "TESS TNO-2", "Gaia 865.68 nm signal", "Gemini Neon", "TYC 5808-328-1"],
    category: "tutorial",
    tags: ["ai", "astronomy"],
    source: "/blogs/tutorial/claude-dwarf-planet-gaia-signal.md",
    minutes: 9,
  },
  {
    slug: "hadwiger-covering-conjecture-3d",
    jsonLd: {subjects: ["Hadwiger covering conjecture"], image: "/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/eight-cube-corners.svg"},
    date: "2026-12-01",
    updated: "2026-12-02",
    writer: siteIdentity.name,
    header: "Why eight copies suffice in Hadwiger’s 3D covering conjecture",
    description: "See why eight smaller copies can cover any convex solid in 3D. Follow the proof from a cube’s eight corners to the shadow curve left by two opposite lights.",
    keywords: ["Hadwiger covering conjecture", "3D illumination problem", "convex body covering", "smaller homothetic copies", "shadow boundary", "convex geometry"],
    category: "tutorial",
    tags: ["mathematics", "ai"],
    source: "/blogs/tutorial/hadwiger-covering-conjecture-3d.md",
    minutes: 10,
  },
  {
    slug: "ui-design-trends-skeuomorphism-isometric-glass",
    jsonLd: {subjects: ["Skeuomorphism", "Isometric illustration", "Motion UI"]},
    date: "2026-10-04",
    writer: siteIdentity.name,
    header: "UI Design Trends: Skeuomorphism, Isometric Art and Motion",
    description: "Fifteen animated examples show when to use a familiar physical control, an isometric illustration or motion to explain a change on screen.",
    keywords: ["UI design trends", "skeuomorphism", "isometric illustration", "motion UI", "UI animation examples", "gauge UI", "microinteractions", "shared element transition", "visual grammar"],
    category: "tutorial",
    tags: ["frontend", "ui-design"],
    source: "/blogs/tutorial/ui-design-trends-skeuomorphism-isometric-glass.md",
    minutes: 15,
  },
  {
    slug: "reinforcement-learning-from-rlhf-to-rlsc",
    jsonLd: {subjects: ["Reinforcement learning", "RLHF", "RLSC"], image: "/blogs/tutorial/assets/reinforcement-learning-from-rlhf-to-rlsc/01-rl-loop.svg"},
    date: "2026-09-21",
    writer: siteIdentity.name,
    header: "Reinforcement Learning for LLMs: From RLHF and RLVR to RLSC",
    description:
      "How does an LLM learn which code fixes to repeat? Compare the feedback it gets from human preferences, automated tests and its own confidence.",
    keywords: ["reinforcement learning", "LLM post-training", "RLHF", "RLVR", "RLSC", "RLAIF", "DPO", "verifiable rewards", "reward model", "GRPO"],
    category: "tutorial",
    tags: ["ai", "llm"],
    source: "/blogs/tutorial/reinforcement-learning-from-rlhf-to-rlsc.md",
    minutes: 15,
  },
  {
    slug: "java-native-builds-graalvm-vs-leyden",
    jsonLd: {subjects: ["GraalVM Native Image", "Project Leyden"], image: "/blogs/tutorial/assets/java-native-builds-graalvm-vs-leyden/03-three-roads.svg"},
    date: "2026-09-12",
    updated: "2026-12-20",
    writer: siteIdentity.name,
    header: "GraalVM vs Project Leyden for Spring Boot deployments",
    description:
      "Should you ship a native executable or a JVM AOT cache? Run one Spring Boot endpoint three ways and see how the first request changes what HotSpot caches.",
    keywords: ["GraalVM vs Project Leyden", "GraalVM Native Image", "Project Leyden AOT cache", "Spring Boot native image", "Spring Boot AOT cache", "JDK 25", "JVM warm-up", "Java cold start"],
    category: "tutorial",
    tags: ["java", "native-builds", "performance", "spring-boot"],
    source: "/blogs/tutorial/java-native-builds-graalvm-vs-leyden.md",
    minutes: 9,
  },
  {
    slug: "what-is-a-native-build",
    jsonLd: {subjects: ["Native builds"], image: "/blogs/tutorial/assets/what-is-a-native-build/native-vs-managed.svg"},
    date: "2026-09-11",
    writer: siteIdentity.name,
    header: "What Is a Native Build? Compilation, Linking, and Managed Runtimes",
    description:
      "A native build compiles a program into machine code for a specific platform. How you link its libraries determines what else you need to install.",
    keywords: [
      "what is a native build",
      "native build",
      "native binary",
      "compilation",
      "static linking",
      "dynamic linking",
      "ahead-of-time compilation",
      "AOT compilation",
      "JIT compilation",
      "managed runtime",
      "native image",
      "closed world assumption",
      "Java native image",
      "GraalVM native image",
      "Go static binary",
    ],
    category: "tutorial",
    tags: ["native-builds", "java", "performance", "build-vs-runtime"],
    source: "/blogs/tutorial/What-Is-a-Native-Build.md",
    minutes: 20,
  },
  {
    slug: "open-knowledge-format-okf-vs-rag",
    jsonLd: {subjects: ["Open Knowledge Format", "Retrieval-augmented generation"], image: "/blogs/news/assets/open-knowledge-format-okf-vs-rag/okf-runtime-discovery.svg"},
    date: "2026-09-02",
    writer: siteIdentity.name,
    header: "Open Knowledge Format (OKF): linked context for AI agents",
    description:
      "RAG can find a metric’s definition. Open Knowledge Format (OKF) v0.2 links that Markdown file to the filters and rules an AI agent needs to calculate it.",
    keywords: [
      "Open Knowledge Format",
      "OKF",
      "OKF v0.2",
      "Google Cloud OKF",
      "Google Cloud Open Knowledge Format",
      "agent context",
      "AI agent context",
      "AI agent knowledge base",
      "AI agent memory",
      "context engineering",
      "knowledge graph",
      "knowledge graph for AI agents",
      "Markdown knowledge base",
      "agentic AI",
      "Retrieval-Augmented Generation",
      "RAG",
      "RAG architecture",
      "agentic RAG",
      "LLM wiki",
      "AI knowledge management",
      "AI agent discovery",
      "attested computation",
      "knowledge provenance",
    ],
    category: "news",
    tags: ["ai", "rag", "agents"],
    source: "/blogs/news/okf.md",
    minutes: 20,
  },
  {
    slug: "why-use-redis-channels",
    jsonLd: {subjects: ["Redis Pub/Sub", "Message brokers"], image: "/blogs/others/assets/why-use-redis-channels/redis-broker-responsibilities.svg"},
    date: "2026-08-12",
    writer: siteIdentity.name,
    header: "Redis Pub/Sub vs. Kafka: Defining Delivery Contracts in Distributed Systems",
    description:
      "Redis Pub/Sub works for live signals that subscribers can afford to miss. If a disconnected consumer needs to catch up, consider Redis Streams or Kafka.",
    keywords: [
      "Redis Pub/Sub",
      "Redis Streams",
      "Redis Pub/Sub vs Kafka",
      "Redis Streams vs Kafka",
      "Kafka vs Redis",
      "RabbitMQ vs Redis",
      "MQTT vs Redis",
      "message broker comparison",
      "message delivery guarantees",
      "Redis cache invalidation",
      "Spring Boot Redis cache invalidation",
      "ephemeral coordination",
      "Redis fan-out",
      "Redis fan-in",
      "durable workflows",
      "MQTT messaging",
      "distributed systems",
    ],
    category: "notes",
    tags: ["redis", "messaging", "distributed-systems", "spring-boot"],
    source: "/blogs/others/Why-Use-Redis-Channel.md",
    minutes: 20,
  },

  {
    slug: "telepathy-with-ai",
    jsonLd: {subjects: ["Brain-computer interfaces", "AI telepathy"], image: "/blogs/news/assets/telepathy-with-ai/bci-signal-to-feedback.svg"},
    date: "2026-08-08",
    writer: siteIdentity.name,
    header: "AI Telepathy Explained: Brain-Computer Interfaces and Human-AI Communication",
    description:
      "Brain-computer interfaces can turn some neural signals into text. When AI turns that text into an image, how much of the result came from the person?",
    keywords: [
      "AI telepathy",
      "what is AI telepathy",
      "telepathy with AI",
      "synthetic telepathy",
      "synthetic telepathy explained",
      "brain-computer interface",
      "brain computer interface AI",
      "BCI thought to text",
      "thought to text",
      "thought-to-text AI",
      "AI imagination interface",
      "imagination to text",
      "human imagination and AI",
      "brain to text",
      "neural decoding",
      "inner speech decoding",
      "imagined speech to text",
      "neural interfaces",
      "thought-controlled AI",
      "Conduit AI telepathy",
      "Naomi Bashkansky AI telepathy",
      "OpenAI researcher AI telepathy",
      "non-invasive thought-to-text",
      "brain-to-brain communication",
      "brain-to-brain interface",
      "AI human-computer interaction",
    ],
    category: "news",
    tags: ["ai", "llm"],
    source: "/blogs/news/Telepathy-With-AI.md",
    minutes: 20,
  },
  {
    slug: "ssr-vs-ssg-rendering-hydration-dom",
    jsonLd: {subjects: ["Server-side rendering", "Static site generation", "Hydration"]},
    date: "2026-08-07",
    writer: siteIdentity.name,
    header: "SSR vs SSG for SEO and AI-built websites",
    description:
      "If your website is missing from search, check the HTML before JavaScript runs. SSG builds that HTML ahead of time and SSR generates it on request.",
    keywords: [
      "SSR vs SSG for SEO",
      "AI website SEO",
      "AI-generated website SEO",
      "why is my website not showing up on Google",
      "website not ranking",
      "server-side rendering SEO",
      "static site generation SEO",
      "JavaScript SEO",
    ],
    category: "tutorial",
    tags: ["frontend", "seo", "rendering", "build-vs-runtime"],
    source: "/blogs/tutorial/SSR-vs-SSG-Rendering-Hydration-DOM.md",
    minutes: 21,
  },
  {
    slug: "aws-app-config-spring-boot-integration",
    jsonLd: {subjects: ["AWS AppConfig", "Spring Boot"]},
    date: "2026-08-04",
    writer: siteIdentity.name,
    header: "AWS AppConfig Spring Boot Integration",
    description:
      "Spring Boot can load AWS AppConfig through a custom Config Data import at startup. Picking up later changes requires a separate refresh step.",
    keywords: ["AWS AppConfig", "Spring Boot", "Kotlin", "Spring Cloud", "AWS configuration"],
    category: "tutorial",
    tags: ["aws", "spring-boot", "kotlin", "configuration"],
    source: "/blogs/tutorial/Aws-App-Config-Spring-Boot-Integration.md",
    minutes: 14,
  },
  {
    slug: "postgresql-access-control",
    jsonLd: {subjects: ["PostgreSQL roles", "Privileges", "Row-level security"], image: "/blogs/tutorial/assets/postgresql-access-control/role-membership.svg"},
    date: "2026-08-02",
    updated: "2026-10-12",
    writer: siteIdentity.name,
    header: "PostgreSQL Permissions: GRANT, REVOKE and Permission Denied Fixes",
    description:
      "Fix PostgreSQL permission denied errors for tables, sequences, schemas and databases, check existing grants, then build a least-privilege role step by step.",
    keywords: [
      "PostgreSQL permissions",
      "PostgreSQL permission denied for table",
      "PostgreSQL permission denied for sequence",
      "PostgreSQL permission denied for schema",
      "PostgreSQL GRANT and REVOKE",
      "PostgreSQL check privileges",
      "PostgreSQL default privileges",
      "PostgreSQL least privilege role",
      "PostgreSQL row level security",
    ],
    category: "tutorial",
    tags: ["postgresql", "databases", "security", "authorization"],
    source: "/blogs/tutorial/Postgres-Access-Control.md",
    minutes: 20,
  },
  {
    slug: "distributed-locks-redis",
    jsonLd: {subjects: ["Redis distributed locks"]},
    date: "2026-07-12",
    writer: siteIdentity.name,
    header: "Distributed locks in Redis, without the folklore",
    description:
      "A Redis lock can coordinate workers for a limited time. When a single database owns the change, a constraint or an atomic update can enforce the rule directly.",
    keywords: ["Redis", "distributed locks", "SETNX", "distributed systems", "concurrency"],
    category: "tutorial",
    tags: ["redis", "concurrency", "distributed-systems", "databases"],
    source: "/blogs/tutorial/Distributed-Locks-Redis.md",
    minutes: 9,
  },
  {
    slug: "rate-limiting-token-bucket-spring-boot",
    jsonLd: {subjects: ["Token bucket rate limiting", "Spring Boot"]},
    date: "2026-07-02",
    writer: siteIdentity.name,
    header: "Rate limiting a real API: token bucket in Spring Boot",
    description: "In a Spring Boot API, token bucket capacity sets the burst limit. The refill rate controls sustained traffic, and Redis lets instances share one budget.",
    keywords: ["rate limiting", "token bucket", "Spring Boot", "Redis", "API rate limiting"],
    category: "tutorial",
    tags: ["redis", "spring-boot", "api-design", "concurrency"],
    source: "/blogs/tutorial/Rate-Limiting-Token-Bucket.md",
    minutes: 11,
  },
  {
    slug: "distributed-monolith-extra-invoices",
    jsonLd: {subjects: ["Distributed monoliths", "Microservices"]},
    date: "2026-06-21",
    writer: siteIdentity.name,
    header: "When microservices become a distributed monolith",
    description:
      "If a small change needs coordinated releases across several services, check the deployment history and incident reports before splitting the system further.",
    keywords: ["microservices", "distributed monolith", "service architecture", "software architecture", "system design"],
    category: "rant",
    tags: ["architecture", "distributed-systems"],
    source: "/blogs/rant/Distributed-Monolith-Extra-Invoices.md",
    minutes: 5,
  },
  {
    slug: "lambda-pricing-infra-alone",
    jsonLd: {subjects: ["AWS Lambda pricing"]},
    date: "2026-06-10",
    writer: siteIdentity.name,
    header: "What Lambda pricing means when you operate infrastructure alone",
    description:
      "Lambda Functions and Lambda MicroVMs have different pricing models. Start with the workload you run and count the supporting infrastructure in your estimate.",
    keywords: ["AWS Lambda pricing", "AWS cost", "serverless", "cloud infrastructure", "AWS architecture"],
    category: "news",
    tags: ["aws", "serverless", "cost"],
    source: "/blogs/news/Lambda-Pricing-Infra-Alone.md",
    minutes: 5,
  },
  {
    slug: "eventbridge-scheduler-quirks",
    jsonLd: {subjects: ["Amazon EventBridge Scheduler"]},
    date: "2026-05-18",
    writer: siteIdentity.name,
    header: "Operating EventBridge Scheduler with explicit delivery rules",
    description:
      "EventBridge Scheduler can retry delivery. Give each scheduled operation a stable identifier so the target can recognize work it has already done.",
    keywords: ["EventBridge Scheduler", "AWS EventBridge", "idempotency", "dead-letter queues", "AWS scheduling"],
    category: "notes",
    tags: ["aws", "serverless", "idempotency"],
    source: "/blogs/others/EventBridge-Scheduler-Quirks.md",
    minutes: 5,
  },
  {
    slug: "business-logic-auth-middleware",
    jsonLd: {subjects: ["Authentication middleware", "Business logic"]},
    date: "2026-05-30",
    writer: siteIdentity.name,
    header: "Keep business rules out of authentication middleware",
    description:
      "Keep subscription cancellation rules in the use case so an HTTP request, a support tool and a scheduled job all run the same checks.",
    keywords: ["authentication middleware", "authorization", "business logic", "application architecture", "security design"],
    category: "rant",
    tags: ["authorization", "security", "architecture", "api-design"],
    source: "/blogs/rant/Business-Logic-Auth-Middleware.md",
    minutes: 5,
  },
];

/**
 * Orders the catalog for the blog index without changing the authored catalog.
 *
 * The index calls this before publishing its data event, so a newly added post
 * appears in date order even when its object is appended anywhere in
 * `blogPosts`. ISO dates sort correctly as strings, with the newest first.
 *
 * @returns A new newest-first catalog array for the index's children.
 */
export const getBlogPostsForIndex = (): readonly BlogPost[] =>
  [...blogPosts].sort((first, second) => second.date.localeCompare(first.date));

/**
 * Finds the newest post that belongs in the highlighted index card.
 *
 * Both the highlighted card and archive call this with the same catalog event
 * payload. Keeping the decision here ensures the newest configured post moves
 * out of the archive automatically, regardless of its position in `blogPosts`.
 *
 * @param posts - Catalog records received by an index component.
 * @returns The post with the latest ISO date, or `undefined` for an empty catalog.
 */
export const getLatestBlogPost = (posts: readonly BlogPost[]): BlogPost | undefined =>
  posts.reduce<BlogPost | undefined>(
    (latestPost, post) => !latestPost || post.date > latestPost.date ? post : latestPost,
    undefined,
  );

/**
 * Resolves the authored catalog entry consumed by the article route and SEO.
 *
 * @param slug - Decoded route segment to look up.
 * @returns The matching post, or `undefined` when the route should render not-found.
 */
export const getBlogPost = (slug: string): BlogPost | undefined =>
  blogPosts.find((post) => post.slug === slug);

/**
 * Builds the canonical root-relative URL for an article.
 *
 * Every internal blog link should use this so the trailing slash matches the
 * canonical tag and the SSG output directory; an extensionless URL would cost
 * readers and crawlers a redirect hop.
 *
 * @param slug - Catalog slug of the target post.
 * @returns The article path in `/blog/<slug>/` form.
 */
export const getBlogPath = (slug: string): string => `/blog/${encodeURIComponent(slug)}/`;

/** Most related posts shown below an article. */
const RELATED_POSTS_LIMIT = 4;
/** Fewest related posts shown; same-category posts fill the gap when tags alone find fewer. */
const RELATED_POSTS_MINIMUM = 2;

/**
 * Selects the posts shown in an article's related-posts block from shared catalog tags.
 *
 * Candidates are ranked by the number of tags they share with `post`, then by
 * sharing its category, then newest first. Up to {@link RELATED_POSTS_LIMIT}
 * tag-sharing posts are returned. When fewer than {@link RELATED_POSTS_MINIMUM}
 * share a tag, the newest posts from the same category fill the remaining slots
 * so every article still offers a next read. The post itself is never included.
 *
 * Adding or retagging a post in {@link blogPosts} updates every block; there is
 * no hand-maintained list.
 *
 * @param post - Article currently being read.
 * @param posts - Catalog to choose from; defaults to the full authored catalog.
 * @returns Related posts in display order.
 */
export const getRelatedBlogPosts = (post: BlogPost, posts: readonly BlogPost[] = blogPosts): readonly BlogPost[] => {
  const ranked = posts
    .filter((candidate) => candidate.slug !== post.slug)
    .map((candidate) => ({
      candidate,
      sharedTags: candidate.tags.filter((tag) => post.tags.includes(tag)).length,
      sameCategory: candidate.category === post.category ? 1 : 0,
    }))
    .sort((first, second) =>
      second.sharedTags - first.sharedTags
      || second.sameCategory - first.sameCategory
      || second.candidate.date.localeCompare(first.candidate.date));

  const related = ranked.filter((entry) => entry.sharedTags > 0).slice(0, RELATED_POSTS_LIMIT);
  const fillers = ranked.filter((entry) => entry.sharedTags === 0 && entry.sameCategory === 1);

  return [...related, ...fillers]
    .slice(0, Math.max(related.length, RELATED_POSTS_MINIMUM))
    .map((entry) => entry.candidate);
};

/**
 * Extracts and decodes the article slug used by the route data coordinator.
 * Invalid paths and malformed percent-encoding return an empty string so callers
 * can fall back to the index route behavior.
 *
 * @param pathname - Browser pathname, normally `window.location.pathname`.
 * @returns The decoded slug, or an empty string when the path is not an article path.
 */
export const getBlogSlug = (pathname: string): string => {
  const match = /^\/blog\/([^/]+)\/?$/.exec(pathname);
  if (!match) {
    return "";
  }

  try {
    return decodeURIComponent(match[1]);
  } catch {
    return "";
  }
};

/**
 * Formats an authored ISO date for display in the index or article metadata.
 *
 * @param date - Calendar date in the catalog's `YYYY-MM-DD` format.
 * @param short - Uses an abbreviated month for compact list rows when `true`.
 * @returns A localized English date label.
 */
export const formatBlogDate = (date: string, short = false): string =>
  new Intl.DateTimeFormat("en-US", {
    month: short ? "short" : "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));

/**
 * Converts a catalog category into the human-readable label shown in the UI.
 *
 * @param category - Literal category from a `BlogPost` record.
 * @returns The title-cased label used by cards and filter-aware metadata.
 */
export const labelForCategory = (category: BlogCategory): string => {
  const labels: Record<BlogCategory, string> = {
    tutorial: "Tutorial",
    rant: "Rant",
    news: "News",
    notes: "Notes",
  };

  return labels[category];
};
