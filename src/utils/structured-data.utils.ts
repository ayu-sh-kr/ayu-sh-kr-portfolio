import {portfolioContent, siteIdentity} from "../data/portfolio-content.ts";

export const SITE_ORIGIN = "https://www.ayu-sh-kr.com";

/** One identity connects the profile, articles and services across routes. */
export const author = {
  "@type": "Person",
  "@id": SITE_ORIGIN + "/#person",
  name: siteIdentity.fullName,
  alternateName: [siteIdentity.name, "Ayush"],
  url: SITE_ORIGIN + "/card/about-me/",
  jobTitle: "Backend Engineer",
  knowsAbout: ["Kotlin", "Spring Boot", "AWS", "PostgreSQL", "Redis", "Backend Engineering"],
  sameAs: [portfolioContent.contact.github, portfolioContent.contact.linkedin],
};

export const website = {
  "@type": "WebSite",
  "@id": SITE_ORIGIN + "/#website",
  name: siteIdentity.brand,
  url: SITE_ORIGIN + "/",
};

/** Editorial choices that cannot be inferred from a section or the publication date. */
export interface ArticleTopics {
  /** Names of the subjects actually discussed, independent of search phrases. */
  subjects: readonly string[];
  /** Representative image shown in the article, relative to the site root. */
  image?: string;
}

/** Use named subjects and only publish an image when the editor selected one. */
export function articleTopics({subjects, image}: ArticleTopics) {
  return {
    about: subjects.map(name => ({"@type": "Thing", name})),
    ...(image ? {image: new URL(image, SITE_ORIGIN).href} : {}),
  };
}

/** Preserve the visible order and page boundaries of the collection. */
export function collection(items: readonly {name: string; path: string}[]) {
  return {
    "@type": "CollectionPage",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map(({name, path}, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name,
        url: new URL(path, SITE_ORIGIN).href,
      })),
    },
  };
}
