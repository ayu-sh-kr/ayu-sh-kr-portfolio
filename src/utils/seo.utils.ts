import type {SEO} from "@ayu-sh-kr/dota-wrap/core";
import {siteIdentity} from "@app/data/portfolio-content.ts";
import type {PageSeoContent} from "@app/data/seo-content.ts";
import {author, SITE_ORIGIN, website} from "./structured-data.utils.ts";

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
