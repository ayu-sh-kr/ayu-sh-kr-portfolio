import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { portfolioContent } from "@app/data/portfolio-content.ts";
import { homeHeading } from "../../home-heading.ts";

/** Keep every career milestone in the document, including in static HTML. */
@Component({ selector: "portfolio-journey", shadow: false })
export class PortfolioJourneyComponent extends BaseElement {
  /** Lead with current work while keeping the original chapter IDs for incoming links. */
  render(): TemplateResult {
    const chapters = portfolioContent.journey.map((entry, index) => html`
      <article id="chapter-${index}" class="journey-chapter home-entry motion-reveal">
        <p class="home-label">${entry.label}</p>
        <h3>${entry.title}</h3>
        <p class="home-body">${entry.body}</p>
        <p class="home-meta">${entry.meta}</p>
      </article>
    `);

    return html`
      <section id="journey-wrap" class="layout-page home-section" aria-labelledby="journey-title">
        ${homeHeading("journey-title", "Experience", "Career journey", "orbit")}
        <div class="home-list">${chapters.reverse()}</div>
      </section>
    `;
  }
}
