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

const pageByPath = new Map<string, AnalyticsPage>([
  ["/", "home"],
  ["/pricing", "pricing"],
  ["/coffee", "coffee"],
  ["/support", "support"],
  ["/blog", "blog"],
  ["/showcase", "showcase"],
  ["/events", "events"],
  ["/events/archive", "event_archive"],
  ["/design", "design"],
  ["/legal/terms", "terms"],
  ["/legal/privacy", "privacy"],
  ["/offline", "offline"],
]);

/**
 * Group canonical and bare paths together. Resolve reserved archive paths before
 * detail routes so pagination and the events archive never become article slugs.
 */
export function getAnalyticsPage(pathname: string): {page: AnalyticsPage; slug?: string} {
  const path = pathname.replace(/\/$/, "") || "/";
  const page = pageByPath.get(path);
  if (page) return {page};
  if (archivePageNumber(path, newsNotes.length) !== undefined) return {page: "news"};

  const [, group, slug, extra] = path.split("/");
  if (!slug || extra !== undefined) return {page: "error"};
  switch (group) {
    case "blog": return {page: "blog_article", slug: getBlogSlug(path)};
    case "news": return {page: "news_article", slug: getNewsSlug(path)};
    case "showcase": return {page: "showcase_article", slug: getShowcaseSlug(path)};
    case "events": return {page: "event_article", slug};
    case "design": return {page: "design"};
    case "subscription": return {page: "subscription"};
    case "card":
    case "cards": return {page: "cards"};
    default: return {page: "error"};
  }
}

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
