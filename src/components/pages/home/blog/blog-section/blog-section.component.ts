import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { blogPosts, formatBlogDate, getBlogPath, getBlogPostsForIndex } from "@app/configs/blogs.config.ts";
import { portfolioContent } from "@app/data/portfolio-content.ts";
import { homeHeading } from "../../home-heading.ts";

const { blog } = portfolioContent.editorial;
const countFormat = new Intl.NumberFormat("en");

/** Present the latest engineering notes in publication order. */
@Component({ selector: "portfolio-blog", shadow: false })
export class PortfolioBlogComponent extends BaseElement {
  /** The latest note retains its full description. All three have a date and reading estimate. */
  render(): TemplateResult {
    const [featuredPost, ...latestPosts] = getBlogPostsForIndex().slice(0, 3);
    const intro = html`
      <p>${blog.summary}</p>
      <div class="editorial-archive">
        <a class="app-link app-link--text" href="${blog.archive.href}">${blog.archive.label}</a>
        <span class="home-meta">${countFormat.format(blogPosts.length)} ${blog.countLabel}</span>
      </div>
    `;

    return html`
      <section id="blog" class="layout-page home-section" aria-labelledby="home-blog-title">
        ${homeHeading("home-blog-title", blog.eyebrow, blog.title, "sheet", intro)}
        <div class="home-list">
          ${featuredPost ? html`
            <article class="home-blog-featured home-entry motion-reveal">
              <p class="home-label">${blog.featuredLabel}</p>
              <h3><a class="app-link app-link--card" href="${getBlogPath(featuredPost.slug)}">${featuredPost.header}</a></h3>
              <p class="home-body">${featuredPost.description}</p>
              <p class="home-meta">
                <time datetime="${featuredPost.date}">${formatBlogDate(featuredPost.date, true)}</time>
                · ${featuredPost.minutes} ${blog.readTimeLabel}
              </p>
            </article>
          ` : null}
          <div class="blog-reading-list">
            <h3 class="home-label">${blog.readingLabel}</h3>
            <ul class="home-list">
              ${latestPosts.map(post => html`
                <li class="home-entry motion-reveal">
                  <h4><a class="app-link app-link--card" href="${getBlogPath(post.slug)}">${post.header}</a></h4>
                  <p class="home-meta">
                    <time datetime="${post.date}">${formatBlogDate(post.date, true)}</time>
                    · ${post.minutes} ${blog.readTimeLabel}
                  </p>
                </li>
              `)}
            </ul>
          </div>
        </div>
      </section>
    `;
  }
}
