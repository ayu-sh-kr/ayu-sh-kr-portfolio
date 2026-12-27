import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { portfolioContent } from "@app/data/portfolio-content.ts";

/** The homepage timeline keeps all milestones in the reading order at every width. */
@Component({
  selector: "portfolio-journey",
  shadow: false,
})
export class PortfolioJourneyComponent extends BaseElement {
  constructor() {
    super();
  }

  /** Keep each chapter addressable independently of the viewport or scroll position. */
  render(): TemplateResult {
    const { journey, journeyTitle } = portfolioContent;

    return html`
      <section id="journey-wrap" class="layout-page layout-section-sm" aria-labelledby="journey-title">
        <h2 id="journey-title" class="motion-eyebrow">${journeyTitle}</h2>
        <div class="journey-chapters layout-grid-4">
          ${journey.map((chapter, index) => html`
            <article id="chapter-${index}" class="journey-chapter motion-reveal">
              <p class="journey-label">${chapter.label}</p>
              <h3>${chapter.title}</h3>
              <p class="journey-body">${chapter.body}</p>
              <p class="journey-meta">${chapter.meta}</p>
            </article>
          `)}
        </div>
      </section>
    `;
  }
}
