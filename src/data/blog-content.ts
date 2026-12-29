import {siteIdentity} from "@app/data/portfolio-content.ts";
import {articleTopics, collection} from "@app/utils/structured-data.utils.ts";
import {type BlogPost, getBlogPath, getBlogPostsForIndex, labelForCategory} from "@app/configs/blogs.config.ts";
import type {PageSeoContent} from "@app/data/seo-content.ts";

/**
 * Filter option rendered by the blog index and mirrored in its URL hash.
 *
 * The value is consumed by filter-aware children, the label is presentation copy,
 * and the hash is the stable browser URL representation.
 */
export type BlogFilterOption = {
  /** Category value sent through the filter event bus; `all` clears filtering. */
  value: BlogPost["category"] | "all";
  /** Human-readable label shown on the filter control. */
  label: string;
  /** Hash fragment used to restore the selected filter. */
  hash: string;
};

/** Stable filter choices shared by the filter component and hash parsing. */
export const blogFilters: readonly BlogFilterOption[] = [
  {value: "all", label: "All", hash: "all"},
  {value: "tutorial", label: "Tutorials", hash: "tutorials"},
  {value: "rant", label: "Commentary", hash: "rants"},
  {value: "news", label: "News", hash: "news"},
  {value: "notes", label: "Notes", hash: "notes"},
];

/**
 * Authored copy for the blog index sections.
 *
 * Components read this object for visible text and accessible labels; layout,
 * event wiring, and post data remain in their respective component boundaries.
 */
export const blogIndexContent = {
  hero: {
    eyebrow: "Writing",
    titleBeforeAccent: "Technology notes from",
    titleAccent: "production.",
    summary: "Articles on web products, backend systems, cloud infrastructure, and the technical decisions involved in shipping and operating useful software.",
    scrollHint: "Scroll",
  },
  filter: {
    ariaLabel: "Filter blog posts",
    postLabel: "post",
    postsLabel: "posts",
  },
  readTimeSuffix: "min read",
  highlighted: {
    ariaLabel: "Featured post",
    readLabel: "Read",
  },
  list: {
    ariaLabel: "All posts",
    loading: "Loading posts…",
    emptyPrefix: "There are no",
    emptySuffix: "posts in this category yet.",
    resetLabel: "View all posts",
  },
  listSection: {
    ariaLabel: "Browse blog posts",
  },
  subscription: {
    ariaLabel: "Subscribe to blog updates",
    title: "Receive new articles",
    copy: "Occasional email updates when a new article is published.",
    emailLabel: "Email address",
    emailPlaceholder: "name@company.com",
    emailHint: "We will send a verification link to this address.",
    submitLabel: "Subscribe",
    submittingLabel: "Checking…",
    successLabel: "Subscribed",
    errorLabel: "Updates unavailable",
  },
} as const;

/**
 * Authored copy for article states, metadata, navigation, and Markdown controls.
 *
 * `blog-article` owns the route shell and reads these values while
 * `blog-markdown-view` uses the nested copy-button labels.
 */
export const blogArticleContent = {
  allPostsLabel: "All posts",
  loadingPost: "Loading post…",
  notFound: {
    eyebrow: "404",
    title: "Article not found",
    browseLabel: "Browse the blog",
  },
  loadingArticle: "Loading the post…",
  loadError: "This article could not be loaded.",
  returnToPostsLabel: "Return to all posts",
  authorPrefix: "Written by",
  updatedPrefix: "Updated",
  footer: {
    shareCopy: "Share this article",
    backLabel: "Back to",
    nextLabel: "Next article",
  },
  related: {
    title: "Related posts",
  },
  coffeeSupport: {
    title: "Found this useful?",
    copy: "Buying me a coffee helps make more independent writing like this possible.",
    linkLabel: "Support the writing",
  },
  markdown: {
    copyLabel: "Copy",
    copiedLabel: "Copied",
  },
} as const;

/** Search terms used by the blog index and unknown-article fallback. */
const blogIndexKeywords = [siteIdentity.name, siteIdentity.fullName, "Product Engineering", "Web Development", "Backend Engineering", "Blog"] as const;

/**
 * Builds SEO content for the blog index or one selected blog article.
 *
 * Article copy comes from the authored `BlogPost`. Article routes use only their
 * topic-specific terms; the broader blog terms stay with the index and fallback.
 * Route classes only resolve the current slug and adapt the returned data to the
 * page SEO contract.
 */
export const getBlogSeo = (post?: BlogPost): PageSeoContent => {
  const title = post ? `${post.header} — ${siteIdentity.domain}` : `Technology writing — ${siteIdentity.domain}`;
  const description = post?.description ?? "Articles on web products, backend engineering, cloud infrastructure, and operating production systems.";

  return {
    title,
    description,
    jsonLd: post ? {
      "@type": "BlogPosting",
      headline: post.header,
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      articleSection: labelForCategory(post.category),
      ...articleTopics(post.jsonLd),
    } : collection(getBlogPostsForIndex().map(item => ({name: item.header, path: getBlogPath(item.slug)}))),
    keywords: post ? [...post.keywords] : [...blogIndexKeywords],
    ogTitle: title,
    ogDescription: description,
  };
};

/** SEO fallback used when a blog slug does not match an authored post. */
export const blogNotFoundSeo: PageSeoContent = {
  title: `Post not found — ${siteIdentity.domain}`,
  description: "The requested blog post could not be found.",
  keywords: blogIndexKeywords,
  ogTitle: `Post not found — ${siteIdentity.domain}`,
  ogDescription: "The requested blog post could not be found.",
};
