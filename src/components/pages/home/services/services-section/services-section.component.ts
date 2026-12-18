import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { portfolioContent } from "@app/data/portfolio-content.ts";

/** Keeps the shared footer's #services link on the visible disclosure. */
@Component({
  selector: "portfolio-services",
  shadow: false,
})
export class PortfolioServicesComponent extends BaseElement {
  /** Native details make the full services content available before hydration. */
  render(): TemplateResult {
    const { services } = portfolioContent;

    return html`
      <details id="services">
        <summary>Freelance work</summary>
        <div class="layout-stack">
          <ul class="layout-stack layout-stack-sm" role="list">
            ${services.items.map((service) => html`
              <li><strong>${service.title}</strong> · ${service.body}</li>
            `)}
          </ul>
          <p><a href="/pricing/">View pricing</a></p>
        </div>
      </details>
    `;
  }
}
