import {TemplateResult, html} from "@ayu-sh-kr/dota-wrap/rendering";
import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { portfolioContent } from "@app/data/portfolio-content.ts";

/**
 * Renders the services section that describes the kinds of outcomes the author
 * delivers. It is a pure home-page section: the authored service list supplies
 * the cards, and no runtime setup or event handling is required here.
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
        class="layout-page layout-section border-y border-(--border-color)"
        aria-labelledby="services-title"
      >
        <div class="layout-stack layout-stack-sm">
          <p class="motion-eyebrow motion-reveal">${services.eyebrow}</p>
          <h2 id="services-title" class="motion-title motion-reveal">
            ${services.title}
          </h2>
          <p class="motion-reveal max-w-xl leading-7 text-(--muted-color)">${services.summary}</p>
        </div>
        <div class="service-grid layout-grid-3">
          ${services.items.map(
            (service) => html`
              <article class="service-row motion-reveal">
                <span class="font-mono text-xs text-(--muted-strong-color)">${service.number}</span>
                <h3 class="mt-16 text-2xl font-semibold leading-tight tracking-[-0.02em]">
                  ${service.title}
                </h3>
                <p class="mt-5 text-[0.98rem] leading-7 text-(--muted-color)">${service.body}</p>
              </article>
            `
          )}
        </div>
      </section>
    `;
  }
}
