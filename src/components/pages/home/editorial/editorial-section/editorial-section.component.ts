import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { blogPosts } from "@app/configs/blogs.config.ts";
import { newsNotes } from "@app/configs/news.config.ts";
import { portfolioContent } from "@app/data/portfolio-content.ts";

const { dispatch, blog } = portfolioContent.editorial;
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
      <section id="dispatch" class="dispatch-band" aria-labelledby="dispatch-title">
        <div class="dispatch-band-inner layout-page">
          <header class="dispatch-intro motion-reveal">
            <p class="motion-eyebrow dispatch-kicker">
              ${dispatch.eyebrow}<span aria-hidden="true">·</span>
              <span class="dispatch-count">${countFormat.format(newsNotes.length)} ${dispatch.countLabel}</span>
            </p>
            <h2 id="dispatch-title" class="motion-title">${dispatch.title}</h2>
            <p class="dispatch-summary">${dispatch.summary}</p>
            <a class="dispatch-read" href="${dispatch.archive.href}">
              ${dispatch.archive.label}<span aria-hidden="true">→</span>
            </a>
          </header>

          <aside class="dispatch-sponsor motion-reveal" aria-labelledby="dispatch-partner-title">
            <h3 id="dispatch-partner-title">${dispatch.partnership.title}</h3>
            <p>${dispatch.partnership.body}</p>
            <a class="dispatch-inquire" href="${dispatch.partnership.link.href}">
              ${dispatch.partnership.link.label}<span aria-hidden="true">↗</span>
            </a>
          </aside>
        </div>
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
