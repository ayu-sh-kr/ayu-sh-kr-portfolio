import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { blogPosts } from "@app/configs/blogs.config.ts";
import { newsNotes } from "@app/configs/news.config.ts";
import { portfolioContent } from "@app/data/portfolio-content.ts";

const { editorial } = portfolioContent;
const postCountFormat = new Intl.NumberFormat("en");
const featuredPosts = editorial.blog.featuredSlugs.flatMap((slug) =>
  blogPosts.filter((post) => post.slug === slug),
);

/** Presents the Dispatch and Blog as two distinct editorial sections on the home page. */
@Component({
  selector: "portfolio-editorial",
  shadow: false,
})
export class PortfolioEditorialComponent extends BaseElement {
  render(): TemplateResult {
    const { dispatch, blog, reach } = editorial;

    return html`
      <section id="dispatch" class="editorial-section layout-page" aria-labelledby="dispatch-title">
        <div class="editorial-grid">
          <header class="editorial-intro motion-reveal">
            <p class="motion-eyebrow">${dispatch.eyebrow}</p>
            <h2 id="dispatch-title" class="motion-title">${dispatch.title}</h2>
            <p class="editorial-summary">${dispatch.summary}</p>
            <a class="app-link editorial-link" href="${dispatch.archive.href}">
              ${dispatch.archive.label}<span aria-hidden="true">↗</span>
            </a>
          </header>

          <div class="editorial-rail">
            <div class="editorial-panel motion-reveal">
              <p class="editorial-count"><strong>${postCountFormat.format(newsNotes.length)}</strong> ${dispatch.countLabel}</p>
              <p id="dispatch-reach" class="motion-eyebrow">${reach.eyebrow}</p>
              <dl class="editorial-metrics" aria-labelledby="dispatch-reach">
                ${reach.metrics.map((metric) => html`
                  <div>
                    <dt>${metric.label}</dt>
                    <dd>${metric.value}</dd>
                  </div>
                `)}
              </dl>
              <p class="editorial-caption">${reach.period}</p>
            </div>

            <div class="editorial-sponsor motion-reveal">
              <h3>${dispatch.partnership.title}</h3>
              <p>${dispatch.partnership.body}</p>
              <a class="app-link editorial-link" href="${dispatch.partnership.link.href}">
                ${dispatch.partnership.link.label}<span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="blog" class="editorial-section editorial-blog layout-page" aria-labelledby="home-blog-title">
        <div class="editorial-grid">
          <header class="editorial-intro motion-reveal">
            <p class="motion-eyebrow">${blog.eyebrow}</p>
            <h2 id="home-blog-title" class="motion-title">${blog.title}</h2>
            <p class="editorial-summary">${blog.summary}</p>
            <p class="editorial-count"><strong>${postCountFormat.format(blogPosts.length)}</strong> ${blog.countLabel}</p>
            <a class="app-link editorial-link" href="${blog.archive.href}">
              ${blog.archive.label}<span aria-hidden="true">↗</span>
            </a>
          </header>

          <div class="editorial-reading motion-reveal">
            <h3 class="motion-eyebrow">${blog.readingLabel}</h3>
            <ul>
              ${featuredPosts.map((post) => html`
                <li>
                  <a class="editorial-article" href="/blog/${post.slug}/">
                    <span>${post.header}</span><span aria-hidden="true">↗</span>
                  </a>
                </li>
              `)}
            </ul>
          </div>
        </div>
      </section>
    `;
  }
}
