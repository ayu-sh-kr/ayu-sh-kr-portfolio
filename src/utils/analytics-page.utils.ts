import {archivePageNumber} from "@app/utils/archive-page.utils.ts";
import type {NavigationContext} from "@ayu-sh-kr/dota-wrap/router";
import {getBlogSlug} from "@app/configs/blogs.config.ts";
import {newsNotes, getNewsSlug} from "@app/configs/news.config.ts";
import {getShowcaseSlug} from "@app/data/showcase-content.ts";
import type {AnalyticsContent, AnalyticsPage} from "@app/events/analytics.events.ts";
import {publishAnalyticsEvent} from "@app/utils/analytics.utils.ts";

const slugReaders = {blog: getBlogSlug, news: getNewsSlug, showcase: getShowcaseSlug};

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

/** Resolve the same public slug for page views, link opens and reading milestones. */
export function getAnalyticsContent(pathname: string): AnalyticsContent | undefined {
  if (archivePageNumber(pathname, newsNotes.length) !== undefined) return;
  const [, kind] = pathname.split("/", 2);
  if (kind !== "blog" && kind !== "news" && kind !== "showcase") return;
  const slug = slugReaders[kind](pathname);
  if (slug) return {kind, slug};
}

/**
 * Group canonical and bare paths together. Resolve reserved archive paths before
 * detail routes so pagination and the events archive never become article slugs.
 */
export function getAnalyticsPage(pathname: string): {page: AnalyticsPage; slug?: string} {
  const path = pathname.replace(/\/$/, "") || "/";
  const page = pageByPath.get(path);
  if (page) return {page};
  if (archivePageNumber(path, newsNotes.length) !== undefined) return {page: "news"};

  const content = getAnalyticsContent(path);
  if (content) return {page: `${content.kind}_article`, slug: content.slug};

  const [, group, slug, extra] = path.split("/");
  if (!slug || extra !== undefined) return {page: "error"};
  switch (group) {
    case "events": return {page: "event_article", slug};
    case "design": return {page: "design"};
    case "subscription": return {page: "subscription"};
    case "card":
    case "cards": return {page: "cards"};
    default: return {page: "error"};
  }
}

/** Dota applies page SEO before this hook publishes the completed navigation to GA4. */
export const trackPageView = (context: NavigationContext): void => {
  const analyticsPage = getAnalyticsPage(context.url.pathname);
  publishAnalyticsEvent({
    eventName: "page_view",
    params: {
      ...analyticsPage,
      page_path: context.url.pathname,
    },
  });
};
