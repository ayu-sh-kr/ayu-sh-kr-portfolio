import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { getNewsNote, newsNotes } from "@app/configs/news.config.ts";
import { portfolioContent } from "@app/data/portfolio-content.ts";

const { dispatch } = portfolioContent.editorial;
const countFormat = new Intl.NumberFormat("en");

/**
 * Presents curated Dispatch coverage and sponsorship on the homepage.
 * The shared tab controller connects each topic button to its original story fragment.
 */
@Component({
  selector: "portfolio-dispatch",
  shadow: false,
})
export class PortfolioDispatchComponent extends BaseElement {
  /** Renders curated stories with their published reading estimates, plus archive and sponsor actions. */
  render(): TemplateResult {
    return html`
      <section id="dispatch" class="editorial-section dispatch-section layout-page" aria-labelledby="dispatch-title">
        <div class="dispatch-stage">
          <header class="editorial-header motion-reveal">
            <p class="motion-eyebrow">${dispatch.eyebrow}</p>
            <h2 id="dispatch-title" class="motion-title">${dispatch.title}</h2>
            <p class="editorial-summary">${dispatch.summary}</p>
          </header>

          <div class="dispatch-actions">
            <span class="dispatch-count">${countFormat.format(newsNotes.length)} ${dispatch.countLabel}</span>
            <a class="app-link app-link--text" href="${dispatch.archive.href}">${dispatch.archive.label}</a>
          </div>

          <div class="dispatch-ledger">
            <p class="motion-eyebrow dispatch-compact-stories-label">${dispatch.compactStoriesLabel}</p>
            <div class="dispatch-picker" data-home-tabs aria-label="${dispatch.storyPickerLabel}">
              ${dispatch.stories.map((story, index) => html`
                <button type="button" data-dispatch-step="${index}" aria-label="${story.pickerLabel} — ${story.title}" aria-controls="dispatch-story-${index + 1}">
                  ${story.pickerLabel}
                </button>
              `)}
              <button type="button" class="dispatch-sponsor-step" data-dispatch-step="${dispatch.stories.length}" aria-controls="dispatch-sponsor">
                ${dispatch.partnership.stepLabel}
              </button>
            </div>
            <div class="dispatch-stories">
              ${dispatch.stories.map((story, index) => {
                const note = getNewsNote(story.slug);

                return html`
                  <div id="dispatch-story-${index + 1}" class="dispatch-panel dispatch-story">
                    <article class="dispatch-story-copy">
                      <p class="dispatch-story-label motion-eyebrow">${story.topic}</p>
                      <h3>
                        <a class="app-link app-link--card" href="/news/${story.slug}/">${story.title}</a>
                      </h3>
                      ${note ? html`
                        <span class="dispatch-read-time">${note.minutes} ${dispatch.readTimeLabel}</span>
                      ` : null}
                      <p class="editorial-summary">${story.summary}</p>
                    </article>
                  </div>
                `;
              })}
              <div id="dispatch-sponsor" class="dispatch-panel dispatch-sponsor">
                <div class="dispatch-story-copy">
                  <p class="motion-eyebrow">${dispatch.partnership.eyebrow}</p>
                  <h3>${dispatch.partnership.title}</h3>
                  <p class="editorial-summary">${dispatch.partnership.body}</p>
                  <a class="app-link app-link--button app-link--accent app-link--compact" href="${dispatch.partnership.link.href}">
                    ${dispatch.partnership.link.label}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }
}
