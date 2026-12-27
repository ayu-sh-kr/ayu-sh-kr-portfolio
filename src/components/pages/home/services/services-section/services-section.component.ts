import {TemplateResult, html} from "@ayu-sh-kr/dota-wrap/rendering";
import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { portfolioContent } from "@app/data/portfolio-content.ts";

/**
 * Renders the services section that describes the kinds of outcomes the author
 * delivers. It is a pure home-page section: the authored service list supplies
 * the rows, and no runtime setup or event handling is required here.
 *
 * Selector: `portfolio-services`.
 */
@Component({
  selector: "portfolio-services",
  shadow: false,
})
export class PortfolioServicesComponent extends BaseElement {
  constructor() {
    super();
  }

  /**
   * Returns the services grid from the authored content. No data loading or DOM
   * mutation occurs here; the base element inserts the returned markup.
   */
  render(): TemplateResult {
    const { services } = portfolioContent;

    return html`
      <section
        id="services"
        class="layout-page layout-section"
        aria-labelledby="services-title"
      >
        <div class="service-heading layout-stack layout-stack-sm">
          <p class="motion-eyebrow motion-reveal">${services.eyebrow}</p>
          <h2 id="services-title" class="motion-title motion-reveal">
            ${services.title}
          </h2>
          <p class="motion-reveal max-w-xl leading-7 text-(--muted-color)">${services.summary}</p>
          <a class="app-link app-link--text motion-reveal" href="/pricing/">
            See pricing and project options <span aria-hidden="true">→</span>
          </a>
        </div>
        <div class="service-grid">
          ${services.items.map(
            (service) => html`
              <article class="service-row motion-reveal">
                <span class="motion-eyebrow">${service.number}</span>
                <div class="layout-stack layout-stack-xs">
                  <h3>${service.title}</h3>
                  <p class="leading-7 text-(--muted-color)">${service.body}</p>
                </div>
              </article>
            `
          )}
        </div>
      </section>
    `;
  }
}
