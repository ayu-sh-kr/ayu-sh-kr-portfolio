import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { portfolioContent } from "@app/data/portfolio-content.ts";
import { homeHeading } from "../../home-heading.ts";

/** Present the complete service list alongside project pricing. */
@Component({ selector: "portfolio-services", shadow: false })
export class PortfolioServicesComponent extends BaseElement {
  /** Keep each service's title aligned with its description. */
  render(): TemplateResult {
    const { services } = portfolioContent;
    const intro = html`
      <p>${services.summary}</p>
      <a class="app-link app-link--text" href="/pricing/">
        See pricing and project options <span aria-hidden="true">→</span>
      </a>
    `;

    return html`
      <section id="services" class="layout-page home-section" aria-labelledby="services-title">
        ${homeHeading("services-title", services.eyebrow, services.title, "loop", intro)}
        <div class="home-list">
          ${services.items.map(service => html`
            <article class="home-entry motion-reveal">
              <h3>${service.title}</h3>
              <span class="service-number" aria-hidden="true">${service.number}</span>
              <p class="home-body">${service.body}</p>
            </article>
          `)}
        </div>
      </section>
    `;
  }
}
