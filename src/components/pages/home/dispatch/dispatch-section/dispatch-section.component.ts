import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { getNewsNote, newsNotes } from "@app/configs/news.config.ts";
import { portfolioContent } from "@app/data/portfolio-content.ts";

const { dispatch } = portfolioContent.editorial;
const countFormat = new Intl.NumberFormat("en");

/** Presents the curated Dispatch stories together, with a separate sponsorship invitation. */
@Component({
  selector: "portfolio-dispatch",
  shadow: false,
})
export class PortfolioDispatchComponent extends BaseElement {
  /** Keep reading estimates and the archive count tied to the live news catalog. */
  render(): TemplateResult {
    const { partnership } = dispatch;

    return html`
      <section id="dispatch" class="editorial-section layout-page" aria-labelledby="dispatch-title">
        <header class="dispatch-heading motion-reveal">
          <div class="editorial-header">
            <p class="motion-eyebrow">${dispatch.eyebrow}</p>
            <h2 id="dispatch-title" class="motion-title">${dispatch.title}</h2>
            <p class="editorial-summary">${dispatch.summary}</p>
          </div>
          <div class="dispatch-actions">
            <span>${countFormat.format(newsNotes.length)} ${dispatch.countLabel}</span>
            <a class="app-link app-link--text" href="${dispatch.archive.href}">${dispatch.archive.label}</a>
          </div>
        </header>

        <ol class="dispatch-stories" aria-label="${dispatch.compactStoriesLabel}" role="list">
          ${dispatch.stories.map((story, index) => {
            const note = getNewsNote(story.slug);

            return html`
              <li id="dispatch-story-${index + 1}" class="dispatch-story motion-reveal">
                <article>
                  <p class="motion-eyebrow">${story.topic}</p>
                  <h3>
                    <a class="app-link app-link--card" href="/news/${story.slug}/">${story.title}</a>
                  </h3>
                  ${note ? html`
                    <span class="dispatch-read-time">${note.minutes} ${dispatch.readTimeLabel}</span>
                  ` : null}
                  <p class="editorial-summary">${story.summary}</p>
                </article>
              </li>
            `;
          })}
        </ol>

        <aside id="dispatch-sponsor" class="dispatch-sponsor layout-row layout-row-split" aria-labelledby="sponsor-title">
          <div class="layout-stack layout-stack-xs">
            <p class="motion-eyebrow">${partnership.eyebrow}</p>
            <h3 id="sponsor-title">${partnership.title}</h3>
            <p class="editorial-summary">${partnership.body}</p>
          </div>
          <a class="app-link app-link--button app-link--accent app-link--compact" href="${partnership.link.href}">
            ${partnership.link.label}
          </a>
        </aside>
      </section>
    `;
  }
}
