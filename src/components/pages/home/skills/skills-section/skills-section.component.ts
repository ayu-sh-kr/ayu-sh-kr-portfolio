import {TemplateResult, html} from "@ayu-sh-kr/dota-wrap/rendering";
import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { portfolioContent } from "@app/data/portfolio-content.ts";

/** Groups the tools used across client and open-source work. */
@Component({
  selector: "portfolio-skills",
  shadow: false,
})
export class PortfolioSkillsComponent extends BaseElement {
  constructor() {
    super();
  }

  /** Lists every skill group with its associated technologies. */
  render(): TemplateResult {
    return html`
      <section id="skills" class="layout-page layout-section" aria-labelledby="skills-title">
        <header class="layout-stack layout-rail">
          <p class="motion-eyebrow motion-reveal">Skills</p>
          <h2 id="skills-title" class="motion-title motion-reveal">Tools I work with</h2>
        </header>
        <dl class="skills-list">
          ${portfolioContent.skills.map((group) => html`
            <div class="skill-group motion-reveal">
              <dt>${group.name}</dt>
              <dd class="layout-row layout-row-tight">
                ${group.items.map((item) => html`<span class="motion-chip">${item}</span>`)}
              </dd>
            </div>
          `)}
        </dl>
      </section>
    `;
  }
}
