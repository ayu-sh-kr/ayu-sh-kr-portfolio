import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { getNewsNote } from "@app/configs/news.config.ts";
import { portfolioContent } from "@app/data/portfolio-content.ts";

/** Opens the shared writing list with curated Dispatch links and both archive destinations. */
@Component({
  selector: "portfolio-dispatch",
  shadow: false,
})
export class PortfolioDispatchComponent extends BaseElement {
  /** Keeps the short homepage headlines while taking reading times from the news catalogue. */
  render(): TemplateResult {
    const { blog, dispatch } = portfolioContent.editorial;

    return html`
      <section id="dispatch" aria-labelledby="writing">
        <div class="home-heading layout-row layout-row-split">
          <h2 id="writing">Writing</h2>
          <div class="layout-row layout-row-tight">
            <a href="${blog.archive.href}">${blog.archive.label}</a>
            <span aria-hidden="true">/</span>
            <a href="${dispatch.archive.href}">${dispatch.archive.label}</a>
          </div>
        </div>
        <ul role="list">
          ${dispatch.stories.map((story) => {
            const note = getNewsNote(story.slug);
            return html`
              <li class="home-story dispatch-story">
                <h3><a href="/news/${story.slug}/">${story.title}</a></h3>
                ${note ? html`
                  <p class="home-story-meta">
                    Dispatch · ${note.minutes} ${dispatch.readTimeLabel}
                  </p>
                ` : null}
                <span class="home-arrow" aria-hidden="true"></span>
              </li>
            `;
          })}
        </ul>
      </section>
    `;
  }
}
