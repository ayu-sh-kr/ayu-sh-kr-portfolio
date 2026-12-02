import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { blogPosts } from "@app/configs/blogs.config.ts";
import { newsNotes } from "@app/configs/news.config.ts";
import { portfolioContent } from "@app/data/portfolio-content.ts";

const { dispatch, blog } = portfolioContent.editorial;
const featuredDispatch = newsNotes.find((note) => note.slug === dispatch.featuredSlug);
const dispatchStories = dispatch.relatedSlugs.flatMap((slug) =>
  newsNotes.filter((note) => note.slug === slug),
);
const selectedPosts = blog.featuredSlugs.flatMap((slug) =>
  blogPosts.filter((post) => post.slug === slug),
);
const countFormat = new Intl.NumberFormat("en");

/** Presents the Dispatch and Blog as distinct editorial sections on the homepage. */
@Component({
  selector: "portfolio-editorial",
  shadow: false,
})
export class PortfolioEditorialComponent extends BaseElement {
  render(): TemplateResult {
    return html`
      <section id="dispatch" class="editorial-section layout-page" aria-labelledby="dispatch-title">
        <header class="editorial-header motion-reveal">
          <p class="motion-eyebrow">${dispatch.eyebrow}</p>
          <h2 id="dispatch-title" class="motion-title">${dispatch.title}</h2>
          <p class="editorial-summary">${dispatch.summary}</p>
        </header>

        <div class="editorial-issue motion-reveal">
          <div class="editorial-index">
            <h3 class="motion-eyebrow">${dispatch.readingLabel}</h3>
            <span>${countFormat.format(newsNotes.length)} ${dispatch.countLabel}</span>
          </div>

          <div class="editorial-stories">
            ${featuredDispatch ? html`
              <a class="editorial-feature" href="/news/${featuredDispatch.slug}/">
                <span class="editorial-feature-title">${featuredDispatch.title}</span>
                <span class="editorial-feature-summary">${featuredDispatch.summary}</span>
                <span class="editorial-arrow" aria-hidden="true">↗</span>
              </a>
            ` : ""}
            <ul class="editorial-list">
              ${dispatchStories.map((note) => html`
                <li>
                  <a class="editorial-row" href="/news/${note.slug}/">
                    <span>${note.title}</span><span class="editorial-arrow" aria-hidden="true">↗</span>
                  </a>
                </li>
              `)}
            </ul>
          </div>

          <a class="app-link editorial-link" href="${dispatch.archive.href}">
            ${dispatch.archive.label}<span aria-hidden="true">→</span>
          </a>
        </div>

        <aside class="editorial-partner motion-reveal" aria-labelledby="dispatch-partner-title">
          <div>
            <h3 id="dispatch-partner-title">${dispatch.partnership.title}</h3>
            <p>${dispatch.partnership.body}</p>
          </div>
          <a class="app-link editorial-link" href="${dispatch.partnership.link.href}">
            ${dispatch.partnership.link.label}<span aria-hidden="true">↗</span>
          </a>
        </aside>
      </section>

      <section id="blog" class="editorial-section editorial-blog layout-page" aria-labelledby="home-blog-title">
        <header class="editorial-header motion-reveal">
          <p class="motion-eyebrow">${blog.eyebrow}</p>
          <h2 id="home-blog-title" class="motion-title">${blog.title}</h2>
          <p class="editorial-summary">${blog.summary}</p>
        </header>

        <div class="editorial-issue motion-reveal">
          <div class="editorial-index">
            <h3 class="motion-eyebrow">${blog.readingLabel}</h3>
            <span>${countFormat.format(blogPosts.length)} ${blog.countLabel}</span>
          </div>
          <ul class="editorial-list editorial-blog-list">
            ${selectedPosts.map((post) => html`
              <li>
                <a class="editorial-row" href="/blog/${post.slug}/">
                  <span>${post.header}</span><span class="editorial-arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            `)}
          </ul>
          <a class="app-link editorial-link" href="${blog.archive.href}">
            ${blog.archive.label}<span aria-hidden="true">→</span>
          </a>
        </div>
      </section>
    `;
  }
}
