import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { getNewsNote, newsNotes } from "@app/configs/news.config.ts";
import { portfolioContent } from "@app/data/portfolio-content.ts";

const { dispatch } = portfolioContent.editorial;
const countFormat = new Intl.NumberFormat("en");

/**
 * Presents curated Dispatch coverage and sponsorship on the homepage.
 * The homepage motion controller pins the desktop story track using the #dispatch anchor.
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
        <div class="pin-wrap dispatch-track" style="--dispatch-panel-count: ${dispatch.stories.length + 1}">
          <div class="pin-stage dispatch-stage">
            <header class="editorial-header motion-reveal">
              <p class="motion-eyebrow dispatch-desktop-intro">${dispatch.eyebrow}</p>
              <h2 id="dispatch-title" class="motion-title">${dispatch.title}</h2>
              <p class="editorial-summary">${dispatch.summary}</p>
            </header>

            <div class="dispatch-actions">
              <a class="app-link app-link--button app-link--accent app-link--compact dispatch-compact-sponsor" href="${dispatch.partnership.link.href}">
                ${dispatch.partnership.compactLabel}
              </a>
              <a class="app-link app-link--text" href="${dispatch.archive.href}">
                <span class="dispatch-desktop-archive">${dispatch.archive.label}</span>
                <span class="dispatch-compact-archive">${dispatch.archive.compactLabel}</span>
              </a>
              <span class="dispatch-count dispatch-desktop-intro">${countFormat.format(newsNotes.length)} ${dispatch.countLabel}</span>
            </div>

            <div class="dispatch-ledger">
              <p class="motion-eyebrow dispatch-compact-stories-label">${dispatch.compactStoriesLabel}</p>
              <ol class="dispatch-stories" role="list">
                ${dispatch.stories.map((story, index) => {
                  const note = getNewsNote(story.slug);

                  return html`
                    <li id="dispatch-story-${index + 1}" class="dispatch-panel dispatch-story">
                      <article class="dispatch-story-copy motion-reveal">
                        <p class="dispatch-story-label motion-eyebrow">${story.topic}</p>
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
                <li id="dispatch-sponsor" class="dispatch-panel dispatch-sponsor">
                  <div class="dispatch-story-copy">
                    <p class="motion-eyebrow">${dispatch.partnership.eyebrow}</p>
                    <h3>${dispatch.partnership.title}</h3>
                    <p class="editorial-summary">${dispatch.partnership.body}</p>
                    <a class="app-link app-link--button app-link--accent app-link--compact" href="${dispatch.partnership.link.href}">
                      ${dispatch.partnership.link.label}
                    </a>
                  </div>
                </li>
              </ol>
              <nav class="dispatch-picker" aria-label="${dispatch.storyPickerLabel}">
                ${dispatch.stories.map((story, index) => html`
                  <button type="button" data-dispatch-step="${index}" aria-label="${story.title}" aria-controls="dispatch-story-${index + 1}">
                    ${story.pickerLabel}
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
    `;
  }
}
