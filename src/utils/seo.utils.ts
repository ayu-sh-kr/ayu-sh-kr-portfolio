import {archivePageNumber} from "@app/utils/archive-page.utils.ts";
import type {SEO} from "@ayu-sh-kr/dota-wrap/core";
import type {NavigationContext} from "@ayu-sh-kr/dota-wrap/router";
import {getBlogSlug} from "@app/configs/blogs.config.ts";
import {newsNotes, getNewsSlug} from "@app/configs/news.config.ts";
import {getShowcaseSlug} from "@app/data/showcase-content.ts";
import {siteIdentity} from "@app/data/portfolio-content.ts";
import type {PageSeoContent} from "@app/data/seo-content.ts";
import type {AnalyticsPage} from "@app/events/analytics.events.ts";
import {publishAnalyticsEvent} from "@app/utils/analytics.utils.ts";
import {author, SITE_ORIGIN, website} from "./structured-data.utils.ts";

type Gtag = (
  command: string,
  target: string | Date,
  parameters?: Record<string, unknown>,
) => void;

declare global {
  interface Window {
    gtag?: Gtag;
  }
}

/**
 * Resolve the active route once for Dota's canonical, sharing and structured data.
 * Search parameters and fragments represent view state, never separate documents.
 * Missing articles and private workflow pages omit jsonLd so Dota clears the prior script.
 */
export function toSEO(content: PageSeoContent): SEO {
  const path = window.location.pathname;
  const canonical = SITE_ORIGIN + (path.endsWith("/") ? path : path + "/");
  const entity = content.jsonLd;
  const article = typeof entity?.headline === "string";

  return {
    title: content.title,
    description: content.description,
    keywords: [...content.keywords],
    favicon: "/icons/svg/maskable-brand.svg",
    canonical,
    og: {
      title: content.ogTitle,
      description: content.ogDescription,
      url: canonical,
      type: article ? "article" : "website",
      siteName: siteIdentity.brand,
    },
    jsonLd: entity && {
      "@context": "https://schema.org",
      "@id": article ? canonical + "#article" : canonical,
      url: canonical,
      name: entity.headline ?? content.title,
      description: content.description,
      inLanguage: "en",
      isPartOf: website,
      ...(article ? {
        mainEntityOfPage: {"@type": "WebPage", "@id": canonical},
        author,
        keywords: content.keywords.join(", "),
      } : {}),
      ...entity,
    },
  };
}

/**
 * Classifies a completed pathname for the page-view event.
 *
 * Route titles can change with authored content, so analytics uses stable page
 * categories instead. Blog and showcase detail routes also retain their
 * decoded slug for content-level reporting.
 *
 * @param pathname - Browser pathname after the router has committed navigation.
 * @returns Stable page identity and the optional content slug.
 */
const getAnalyticsPage = (pathname: string): {page: AnalyticsPage; slug?: string} => {
  if (pathname === "/") {
    return {page: "home"};
  }
  if (pathname === "/pricing") {
    return {page: "pricing"};
  }
  if (pathname === "/coffee") {
    return {page: "coffee"};
  }
  if (pathname === "/support") {
    return {page: "support"};
  }
  if (pathname === "/blog") {
    return {page: "blog"};
  }
  if (pathname.startsWith("/blog/")) {
    return {page: "blog_article", slug: getBlogSlug(pathname)};
  }
  if (archivePageNumber(pathname, newsNotes.length) !== undefined) {
    return {page: "news"};
  }
  if (pathname.startsWith("/news/")) {
    return {page: "news_article", slug: getNewsSlug(pathname)};
  }
  if (pathname === "/showcase") {
    return {page: "showcase"};
  }
  if (pathname.startsWith("/showcase/")) {
    return {page: "showcase_article", slug: getShowcaseSlug(pathname)};
  }
  if (pathname === "/legal/terms") {
    return {page: "terms"};
  }
  if (pathname === "/legal/privacy") {
    return {page: "privacy"};
  }
  if (pathname === "/offline") {
    return {page: "offline"};
  }

  return {page: "error"};
};

/** Dota applies page SEO before this hook publishes the completed navigation to GA4. */
export const applyRouteMetadata = (context: NavigationContext): void => {
  const analyticsPage = getAnalyticsPage(context.url.pathname);
  publishAnalyticsEvent({
    eventName: "page_view",
    params: {
      page: analyticsPage.page,
      page_path: context.url.pathname,
      ...(analyticsPage.slug ? {slug: analyticsPage.slug} : {}),
    },
  });
};
