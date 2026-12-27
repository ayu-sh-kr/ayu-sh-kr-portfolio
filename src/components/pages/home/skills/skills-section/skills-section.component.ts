import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { portfolioContent } from "@app/data/portfolio-content.ts";
import { homeHeading } from "../../home-heading.ts";

/** Render the skill groups as a compact, searchable glossary. */
@Component({ selector: "portfolio-skills", shadow: false })
export class PortfolioSkillsComponent extends BaseElement {
  /** Keep each technology with the group it belongs to. */
  render(): TemplateResult {
    return html`
      <section id="skills" class="layout-page home-section" aria-labelledby="skills-title">
        ${homeHeading("skills-title", "Skills", "Tools I work with", "waves")}
        <dl class="skills-list">
          ${portfolioContent.skills.map(group => html`
            <div class="skill-group motion-reveal">
              <dt>${group.name}</dt>
              <dd class="home-meta">
                ${group.items.map(item => html`<span>${item}</span>`)}
              </dd>
            </div>
          `)}
        </dl>
      </section>
    `;
  }
}
