import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { blogPosts, formatBlogDate, getBlogPath, getBlogPostsForIndex } from "@app/configs/blogs.config.ts";
import { portfolioContent } from "@app/data/portfolio-content.ts";

const { blog } = portfolioContent.editorial;
const countFormat = new Intl.NumberFormat("en");

/**
 * Presents the latest writing on the homepage, independently of the Dispatch track.
 * The blog catalog supplies the posts in publication order.
 */
@Component({
  selector: "portfolio-blog",
  shadow: false,
})
export class PortfolioBlogComponent extends BaseElement {
  /** Renders the newest published post and up to two recent links. */
  render(): TemplateResult {
    const [featuredPost, ...latestPosts] = getBlogPostsForIndex().slice(0, 3);

    return html`
      <section id="blog" class="editorial-section editorial-blog layout-page" aria-labelledby="home-blog-title">
        <header class="blog-section-header motion-reveal">
          <div class="editorial-header">
            <p class="motion-eyebrow">${blog.eyebrow}</p>
            <h2 id="home-blog-title" class="motion-title">${blog.title}</h2>
            <p class="editorial-summary">${blog.summary}</p>
          </div>
          <div class="blog-section-archive">
            <span>${countFormat.format(blogPosts.length)} ${blog.countLabel}</span>
            <a class="app-link app-link--text" href="${blog.archive.href}">${blog.archive.label}</a>
          </div>
        </header>

        <div class="blog-reading-grid">
          ${featuredPost ? html`
            <article class="home-blog-featured motion-reveal">
              <div class="layout-row layout-row-split">
                <span class="motion-chip">${blog.featuredLabel}</span>
                <span class="blog-read-time">${featuredPost.minutes} ${blog.readTimeLabel}</span>
              </div>
              <div class="home-blog-featured-story">
                <h3>
                  <a class="app-link app-link--card" href="${getBlogPath(featuredPost.slug)}">${featuredPost.header}</a>
                </h3>
                <p class="editorial-summary">${featuredPost.description}</p>
                <time class="blog-read-time" datetime="${featuredPost.date}">${formatBlogDate(featuredPost.date, true)}</time>
              </div>
            </article>
          ` : null}

          <div class="blog-reading-list motion-reveal">
            <h3 class="motion-eyebrow">${blog.readingLabel}</h3>
            <ul>
              ${latestPosts.map((post) => html`
                <li>
                  <h4><a class="app-link app-link--card" href="${getBlogPath(post.slug)}">${post.header}</a></h4>
                  <div class="blog-read-time layout-row layout-row-split">
                    <time datetime="${post.date}">${formatBlogDate(post.date, true)}</time>
                    <span>${post.minutes} ${blog.readTimeLabel}</span>
                  </div>
                </li>
              `)}
            </ul>
          </div>
        </div>
      </section>
    `;
  }
}
