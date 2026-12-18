import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { portfolioContent } from "@app/data/portfolio-content.ts";

/** Keeps the shared footer's #journey-wrap link on the visible disclosure. */
@Component({
  selector: "portfolio-journey",
  shadow: false,
})
export class PortfolioJourneyComponent extends BaseElement {
  /** Native details make the full journey content available before hydration. */
  render(): TemplateResult {
    const { journey } = portfolioContent;

    return html`
      <details id="journey-wrap">
        <summary>Experience and education</summary>
        <ol class="layout-stack" role="list">
          ${journey.map((chapter) => html`
            <li>
              <strong>${chapter.label}</strong>
              <p>${chapter.body}</p>
            </li>
          `)}
        </ol>
      </details>
    `;
  }
}
