import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { getNewsNote, newsNotes } from "@app/configs/news.config.ts";
import { portfolioContent } from "@app/data/portfolio-content.ts";
import { homeHeading } from "../../home-heading.ts";

const { dispatch } = portfolioContent.editorial;
const countFormat = new Intl.NumberFormat("en");

/** Keep all three Dispatch stories and their sponsorship disclosure together. */
@Component({ selector: "portfolio-dispatch", shadow: false })
export class PortfolioDispatchComponent extends BaseElement {
  /** Use the catalog for the archive count and the reading time of each curated story. */
  render(): TemplateResult {
    const { partnership } = dispatch;
    const intro = html`
      <p>${dispatch.summary}</p>
      <div class="editorial-archive">
        <a class="app-link app-link--text" href="${dispatch.archive.href}">${dispatch.archive.label}</a>
        <span class="home-meta">${countFormat.format(newsNotes.length)} ${dispatch.countLabel}</span>
      </div>
    `;

    return html`
      <section id="dispatch" class="layout-page home-section" aria-labelledby="dispatch-title">
        ${homeHeading("dispatch-title", dispatch.eyebrow, dispatch.title, "pair", intro)}
        <div class="home-list">
          <nav class="dispatch-index" aria-label="${dispatch.storyPickerLabel}">
            <p class="home-label">${dispatch.compactStoriesLabel}</p>
            ${dispatch.stories.map((story, index) => html`
              <a class="app-link app-link--nav" href="#dispatch-story-${index + 1}">${story.pickerLabel}</a>
            `)}
            <a class="app-link app-link--nav" href="#dispatch-sponsor">${partnership.stepLabel}</a>
          </nav>
          ${dispatch.stories.map((story, index) => {
            const note = getNewsNote(story.slug);
            return html`
              <article id="dispatch-story-${index + 1}" class="dispatch-story home-entry motion-reveal">
                <p class="home-label">${story.topic}</p>
                <h3><a class="app-link app-link--card" href="/news/${story.slug}/">${story.title}</a></h3>
                ${note ? html`<span class="dispatch-read-time home-meta">${note.minutes} ${dispatch.readTimeLabel}</span>` : null}
                <p class="home-body">${story.summary}</p>
              </article>
            `;
          })}
          <article id="dispatch-sponsor" class="dispatch-sponsor home-entry motion-reveal">
            <p class="home-label">${partnership.eyebrow}</p>
            <h3>${partnership.title}</h3>
            <p class="home-body">${partnership.body}</p>
            <a class="app-link app-link--text" href="${partnership.link.href}">${partnership.link.label}</a>
          </article>
        </div>
      </section>
    `;
  }
}
