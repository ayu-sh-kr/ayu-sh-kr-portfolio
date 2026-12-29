import {readFileSync} from "node:fs";
import {afterEach, describe, expect, it} from "vitest";
import {updateDocumentSEO} from "@ayu-sh-kr/dota-wrap/core";
import {blogPosts, getBlogPath, getBlogPost} from "@app/configs/blogs.config.ts";
import {newsNotFoundSeo} from "@app/configs/news.config.ts";
import {getBlogSeo} from "@app/data/blog-content.ts";
import type {PageSeoContent} from "@app/data/seo-content.ts";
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

  it("replaces the server script, strips view state and clears missing pages", () => {
    document.head.innerHTML = '<script type="application/ld+json" data-dota-seo>{}</script>';
    const post = getBlogPost("postgresql-access-control")!;
    const data = render("/blog/postgresql-access-control?from=list#roles", getBlogSeo(post));
    expect(data.dateModified).toBe("2026-10-12");
    expect(data.url).toBe(origin + getBlogPath(post.slug));
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(data.url);
    expect(render("/blog/", getBlogSeo())["@type"]).toBe("CollectionPage");
    expect(render("/news/missing/", newsNotFoundSeo)).toBeNull();
  });
});
