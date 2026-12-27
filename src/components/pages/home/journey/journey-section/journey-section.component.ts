import {TemplateResult, html} from "@ayu-sh-kr/dota-wrap/rendering";
import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { portfolioContent } from "@app/data/portfolio-content.ts";

/**
 * Renders the portfolio's career journey as a sequence of chapter panels.
 *
 * Used on the home page. The motion controller reads the rendered chapter and
 * spine elements to synchronize scroll progress with the active chapter. This
 * component owns only the content and markup; it has no lifecycle side effects.
 *
 * Selector: `portfolio-journey`.
 */
@Component({
  selector: "portfolio-journey",
  shadow: false,
})
export class PortfolioJourneyComponent extends BaseElement {
  constructor() {
    super();
  }

  /**
   * Returns the chapter markup consumed by the home page and motion controller.
   * The content is read from `portfolioContent`, so rendering stays pure and
   * chapter changes do not require edits to the component structure.
   */
  render(): TemplateResult {
    const { journey } = portfolioContent;

    return html`
      <div id="journey-wrap" class="pin-wrap journey-pin-wrap">
        <section class="pin-stage journey-stage" aria-labelledby="journey-title">
          <div class="journey-content layout-page">
            <header>
              <h2 id="journey-title" class="motion-eyebrow">Career journey</h2>
              <div class="journey-index" role="group" aria-label="Career milestones">
                ${journey.map((chapter, index) => html`
                  <button type="button" data-journey-step="${index}" aria-controls="chapter-${index}">
                    ${chapter.label}
                  </button>
                `)}
              </div>
            </header>
            <div class="journey-chapters">
              <div id="journey-ghost" class="journey-ghost" aria-hidden="true">01</div>
              ${journey.map((chapter, index) => html`
                <article id="chapter-${index}" class="journey-chapter" data-chapter="${index}">
                  <p class="journey-label motion-eyebrow">${chapter.label}</p>
                  <h3 class="motion-title">${chapter.title}</h3>
                  <p class="journey-body">${chapter.body}</p>
                  <p class="journey-meta">${chapter.meta}</p>
                </article>
              `)}
            </div>
            <div class="journey-progress" aria-hidden="true">
              <div class="journey-spine">
                <div id="journey-spine-fill" class="journey-spine-fill"></div>
              </div>
              <span><span id="journey-current">01</span> / ${String(journey.length).padStart(2, "0")}</span>
            </div>
          </div>
        </section>
      </div>
    `;
  }
}
