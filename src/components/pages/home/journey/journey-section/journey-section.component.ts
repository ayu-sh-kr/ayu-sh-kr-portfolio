import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { portfolioContent } from "@app/data/portfolio-content.ts";

/** Lead with current work and keep each career chapter directly addressable. */
@Component({ selector: "portfolio-journey", shadow: false })
export class PortfolioJourneyComponent extends BaseElement {
  /** Display all chapters in chronological order until the shared tabs are available. */
  render(): TemplateResult {
    const { journey } = portfolioContent;

    return html`
      <section id="journey-wrap" class="layout-page layout-section motion-reveal" aria-labelledby="journey-title">
        <h2 id="journey-title" class="motion-eyebrow">Career journey</h2>
        <div class="journey-index" data-home-tabs data-latest aria-label="Career milestones">
          ${journey.map((chapter, index) => html`
            <button type="button" data-journey-step="${index}" aria-controls="chapter-${index}">
              ${chapter.label}
            </button>
          `)}
        </div>
        ${journey.map((chapter, index) => html`
          <article id="chapter-${index}" class="journey-chapter">
            <div class="journey-ghost" aria-hidden="true">${String(index + 1).padStart(2, "0")}</div>
            <div class="layout-stack">
              <p class="journey-label motion-eyebrow">${chapter.label}</p>
              <h3 class="motion-title">${chapter.title}</h3>
              <p class="journey-body">${chapter.body}</p>
              <p class="journey-meta">${chapter.meta}</p>
            </div>
          </article>
        `)}
      </section>
    `;
  }
}
