import {readFileSync} from "node:fs";
import {afterEach, describe, expect, it} from "vitest";
import {updateDocumentSEO} from "@ayu-sh-kr/dota-wrap/core";
import {blogPosts, getBlogPath, getBlogPost} from "@app/configs/blogs.config.ts";
import {events, eventSeo} from "@app/configs/events.config.ts";
import {getNewsNotes, getNewsSeo, newsNotFoundSeo} from "@app/configs/news.config.ts";
import {getBlogSeo} from "@app/data/blog-content.ts";
import type {PageSeoContent} from "@app/data/seo-content.ts";
import {getShowcaseSeo, showcaseProjects} from "@app/data/showcase-content.ts";
import {archivePageCount, archivePagePath} from "./archive-page.utils.ts";
import {toSEO} from "./seo.utils.ts";

const origin = "https://www.ayu-sh-kr.com";
const selector = 'script[type="application/ld+json"]';

/** Exercise the actual Dota head writer, including replacement of prerendered data. */
function render(path: string, content: PageSeoContent) {
  window.history.replaceState(null, "", path);
  updateDocumentSEO(toSEO(content));
  const scripts = document.head.querySelectorAll(selector);
  expect(scripts.length, path).toBe(content.jsonLd ? 1 : 0);
  return scripts.length ? JSON.parse(scripts[0].textContent!) : null;
}

/** Images must be public files used by the article, never generic site artwork. */
function checkImage(document: string, image?: string) {
  if (!image) return;
  const path = new URL(image).pathname;
  expect(readFileSync("public" + document, "utf8")).toContain(path);
  expect(readFileSync("public" + path).length).toBeGreaterThan(0);
}

describe("page SEO", () => {
  afterEach(() => {
    window.history.replaceState(null, "", "/");
    document.head.innerHTML = "";
  });

  it("keeps every blog headline, revision and author tied to the canonical article", () => {
    for (const post of blogPosts) {
      const path = getBlogPath(post.slug);
      const data = render(path, getBlogSeo(post));
      expect(data, post.slug).toMatchObject({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.header,
        description: post.description,
        author: {"@type": "Person", name: "Ayush Kumar Jaiswal", url: origin + "/card/about-me/"},
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        mainEntityOfPage: {"@type": "WebPage", "@id": origin + path},
      });
      expect(data.headline.length, post.slug).toBeLessThanOrEqual(110);
      expect(Date.parse(data.dateModified), post.slug).toBeGreaterThanOrEqual(Date.parse(data.datePublished));
      checkImage(post.source, data.image);
    }
  });

  it("uses the published story's classification, subject, illustration and source", () => {
    for (const note of getNewsNotes()) {
      const path = `/news/${note.slug}/`;
      const data = render(path, getNewsSeo(note));
      expect(data, note.slug).toMatchObject({
        "@type": note.jsonLd.type,
        headline: note.title,
        url: origin + path,
        datePublished: note.date,
        description: note.summary,
      });
      expect(data.dateModified, note.slug).toBe(note.updated);
      expect(data.about.length).toBeGreaterThan(0);
      expect(data.citation).toBe(note.reference?.href);
      checkImage(note.document, data.image);
    }
  });

  it("lists each story exactly once across the paginated archive", () => {
    const notes = getNewsNotes();
    const listed: string[] = [];
    for (let page = 1; page <= archivePageCount(notes.length); page++) {
      const data = render(archivePagePath(page), getNewsSeo(undefined, page));
      expect(data.url).toBe(origin + archivePagePath(page));
      for (const item of data.mainEntity.itemListElement) listed.push(item.url);
    }
    expect(listed).toEqual(notes.map(note => `${origin}/news/${note.slug}/`));
  });

  it("distinguishes guide publication from event dates and only labels verified venues", () => {
    for (const guide of events) {
      const data = render(`/events/${guide.slug}/`, eventSeo(guide));
      expect(data).toMatchObject({
        "@type": "Article",
        datePublished: guide.addedAt,
        headline: guide.title,
        citation: guide.source.href,
        about: {name: guide.jsonLd.name},
      });
      expect(data.dateModified, guide.slug).toBe(guide.updated);
      if (guide.updated) {
        expect(Date.parse(guide.updated), guide.slug).toBeGreaterThanOrEqual(Date.parse(guide.addedAt.slice(0, 10)));
      }
      if (!guide.jsonLd.place) {
        expect(data.about["@type"]).toBe("Thing");
        continue;
      }

      const source = readFileSync("public" + guide.document, "utf8");
      const {streetAddress, livestream} = guide.jsonLd.place;
      expect(source, guide.slug).toContain(streetAddress);
      if (livestream) expect(source).toContain(livestream);
      expect(data.about).toMatchObject({"@type": "Event", startDate: guide.start, endDate: guide.end});
      const venue = livestream ? data.about.location[0] : data.about.location;
      expect(venue.address).toMatchObject({"@type": "PostalAddress", streetAddress});
    }
  });

  it("uses local guide dates even for a conference ending at an exclusive midnight", () => {
    const guide = events.find(item => item.slug === "40c3-chaos-communication-congress-2026")!;
    const data = render(`/events/${guide.slug}/`, eventSeo(guide));
    expect(data.temporalCoverage).toBe("2026-12-27/2026-12-30");
    expect(data.about["@type"]).toBe("Thing");
  });

  it("describes the work in each case study without inventing a release date", () => {
    for (const project of showcaseProjects) {
      const data = render(`/showcase/${project.slug}/`, getShowcaseSeo(project));
      expect(data.about).toMatchObject({name: project.title, "@type": project.jsonLd.type});
      expect(data.datePublished).toBeUndefined();
      checkImage(project.source, data.image);
    }
  });

  it("replaces the server script, strips view state and clears missing pages", () => {
    document.head.innerHTML = '<script type="application/ld+json" data-dota-seo>{}</script>';
    const post = getBlogPost("postgresql-access-control")!;
    const data = render("/blog/postgresql-access-control?from=list#roles", getBlogSeo(post));
    expect(data.dateModified).toBe("2026-10-12");
    expect(data.url).toBe(origin + getBlogPath(post.slug));
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(data.url);
    expect(render("/blog/", getBlogSeo())["@type"]).toBe("CollectionPage");
    expect(render("/news/missing/", newsNotFoundSeo)).toBeNull();
    expect(render("/events/missing/", eventSeo("missing"))).toBeNull();
    expect(render("/showcase/missing/", getShowcaseSeo())).toBeNull();
  });
});
