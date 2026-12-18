import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { getBlogPath, getBlogPostsForIndex } from "@app/configs/blogs.config.ts";
import { portfolioContent } from "@app/data/portfolio-content.ts";

/** Continues the writing list with the three newest posts, independently of Dispatch curation. */
@Component({
  selector: "portfolio-blog",
  shadow: false,
})
export class PortfolioBlogComponent extends BaseElement {
  /** Uses the archive's publication order, including posts appended out of sequence. */
  render(): TemplateResult {
    const { blog } = portfolioContent.editorial;
    const latestPosts = getBlogPostsForIndex().slice(0, 3);

    return html`
      <section id="blog" aria-label="Recent blog posts">
        <ul role="list">
          ${latestPosts.map((post) => html`
            <li class="home-story">
              <h3><a href="${getBlogPath(post.slug)}">${post.header}</a></h3>
              <p class="home-story-meta">Blog · ${post.minutes} ${blog.readTimeLabel}</p>
              <span class="home-arrow" aria-hidden="true"></span>
            </li>
          `)}
        </ul>
      </section>
    `;
  }
}
