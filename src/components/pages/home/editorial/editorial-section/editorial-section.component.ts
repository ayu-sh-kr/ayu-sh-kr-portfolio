import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { blogPosts, getBlogPath, getBlogPostsForIndex } from "@app/configs/blogs.config.ts";
import { newsNotes } from "@app/configs/news.config.ts";
import { portfolioContent } from "@app/data/portfolio-content.ts";

const { dispatch, blog } = portfolioContent.editorial;
const countFormat = new Intl.NumberFormat("en");

/** Presents the Dispatch and Blog as distinct editorial sections on the homepage. */
@Component({
  selector: "portfolio-editorial",
  shadow: false,
})
export class PortfolioEditorialComponent extends BaseElement {
  render(): TemplateResult {
    const [featuredPost, ...latestPosts] = getBlogPostsForIndex().slice(0, 3);

    return html`
      <section id="dispatch" class="editorial-section dispatch-section layout-page" aria-labelledby="dispatch-title">
        <div class="pin-wrap dispatch-track" style="--dispatch-panel-count: ${dispatch.stories.length + 1}">
          <div class="pin-stage dispatch-stage">
            <header class="editorial-header motion-reveal">
              <p class="motion-eyebrow">${dispatch.eyebrow}</p>
              <h2 id="dispatch-title" class="motion-title">${dispatch.title}</h2>
              <p class="editorial-summary">${dispatch.summary}</p>
              <div class="dispatch-actions">
                <a class="app-link app-link--text" href="${dispatch.archive.href}">${dispatch.archive.label}</a>
                <span>${countFormat.format(newsNotes.length)} ${dispatch.countLabel}</span>
              </div>
            </header>

            <div class="dispatch-ledger">
              <h3 class="motion-eyebrow">${dispatch.selectedLabel}</h3>
              <div class="dispatch-story-window">
                <ol class="dispatch-stories" role="list">
                  ${dispatch.stories.map((story, index) => html`
                    <li id="dispatch-story-${index + 1}" class="dispatch-panel dispatch-story">
                      <article class="dispatch-story-copy">
                        <p class="dispatch-story-label motion-eyebrow">${story.topic}</p>
                        <h4>
                          <a class="app-link app-link--card" href="/news/${story.slug}/">${story.title}</a>
                        </h4>
                        <p class="editorial-summary">${story.summary}</p>
                      </article>
                    </li>
                  `)}
                  <li id="dispatch-sponsor" class="dispatch-panel dispatch-sponsor">
                    <div class="dispatch-story-copy">
                      <p class="motion-eyebrow">${dispatch.partnership.eyebrow}</p>
                      <h4>${dispatch.partnership.title}</h4>
                      <p class="editorial-summary">${dispatch.partnership.body}</p>
                      <a class="app-link app-link--button app-link--accent app-link--compact" href="${dispatch.partnership.link.href}">
                        ${dispatch.partnership.link.label}
                      </a>
                    </div>
                  </li>
                </ol>
              </div>
              <nav class="dispatch-picker" aria-label="${dispatch.storyPickerLabel}">
                ${dispatch.stories.map((story, index) => html`
                  <button type="button" data-dispatch-step="${index}" aria-label="${story.title}" aria-controls="dispatch-story-${index + 1}">
                    ${String(index + 1).padStart(2, "0")}
                  </button>
                `)}
                <button type="button" class="dispatch-sponsor-step" data-dispatch-step="${dispatch.stories.length}" aria-controls="dispatch-sponsor">
                  ${dispatch.partnership.stepLabel}
                </button>
              </nav>
            </div>
          </div>
        </div>

      </section>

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
              <p class="home-blog-featured-label"><span class="motion-chip">${blog.featuredLabel}</span></p>
              <div class="home-blog-featured-story">
                <h3>
                  <a class="app-link app-link--card" href="${getBlogPath(featuredPost.slug)}">${featuredPost.header}</a>
                </h3>
                <p class="editorial-summary">${featuredPost.description}</p>
                <span class="blog-read-time">${featuredPost.minutes} ${blog.readTimeLabel}</span>
              </div>
            </article>
          ` : null}

          <div class="blog-reading-list motion-reveal">
            <h3 class="motion-eyebrow">${blog.readingLabel}</h3>
            <ul>
              ${latestPosts.map((post) => html`
                <li>
                  <h4><a class="app-link app-link--card" href="${getBlogPath(post.slug)}">${post.header}</a></h4>
                  <span class="blog-read-time">${post.minutes} ${blog.readTimeLabel}</span>
                </li>
              `)}
            </ul>
          </div>
        </div>
      </section>
    `;
  }
}
