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
      <section id="skills" class="layout-page layout-section-sm" aria-labelledby="skills-title">
        <header class="layout-stack layout-stack-sm">
          <p class="motion-eyebrow motion-reveal">Skills</p>
          <h2 id="skills-title" class="motion-title motion-reveal">Tools I work with</h2>
        </header>
        <dl class="skills-list layout-grid-3">
          ${portfolioContent.skills.map((group) => html`
            <div class="skill-group motion-reveal">
              <dt>${group.name}</dt>
              <dd>${group.items.join(" · ")}</dd>
            </div>
          `)}
        </dl>
      </section>
    `;
  }
}
