import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { portfolioContent } from "@app/data/portfolio-content.ts";

/** Keeps the shared footer's #skills link on the visible disclosure. */
@Component({
  selector: "portfolio-skills",
  shadow: false,
})
export class PortfolioSkillsComponent extends BaseElement {
  /** Native details make the full skills content available before hydration. */
  render(): TemplateResult {
    const { skills } = portfolioContent;

    return html`
      <details id="skills">
        <summary>Skills</summary>
        <ul class="layout-stack layout-stack-sm" role="list">
          ${skills.map((group) => html`
            <li><strong>${group.name}</strong> · ${group.items.join(", ")}</li>
          `)}
        </ul>
      </details>
    `;
  }
}
