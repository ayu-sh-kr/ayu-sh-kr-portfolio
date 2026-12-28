import { html, type TemplateResult, unsafeHTML } from "@ayu-sh-kr/dota-wrap/rendering";
import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { portfolioContent } from "@app/data/portfolio-content.ts";
import { homeIcon, type HomeIcon } from "../../home-icons.ts";
import { homeHeading } from "../../home-heading.ts";

/** Keep each project drawing paired with its title when the list changes. */
const projectIcons: Record<(typeof portfolioContent.work)[number]["title"], HomeIcon> = {
  "Dota Wrap": "code",
  "Astrology API": "moon",
  "Sacrena": "heart",
  "Production AI agents": "ai",
  "Webingo": "browser",
  "Work with me": "mail",
};

/** Keep the project descriptions, stacks and destinations visible together. */
@Component({ selector: "portfolio-work", shadow: false })
export class PortfolioWorkComponent extends BaseElement {
  /** Render the work in portfolio order with a separate link to the full archive. */
  render(): TemplateResult {
    const archive = html`
      <a class="app-link app-link--text" href="/showcase/">All projects <span aria-hidden="true">→</span></a>
    `;
    return html`
      <section id="work-wrap" class="layout-page home-section" aria-labelledby="work-title">
        ${homeHeading("work-wrap", "Selected work", "Projects I’ve shipped", archive)}
        <div id="work-rail" class="home-list">
          ${portfolioContent.work.map((project, index) => html`
            <article class="work-card home-entry">
              <header class="work-heading">
                <h3>${project.title}</h3>
                <p class="home-label">
                  <span class="work-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
                  ${project.eyebrow}
                </p>
              </header>
              <p class="home-body">${project.body}</p>
              <p class="home-meta">
                ${project.chips.map(chip => html`<span>${chip}</span>`)}
              </p>
              <a
                class="app-link work-link"
                href="${project.link.href}"
                ${unsafeHTML(project.link.external ? 'target="_blank" rel="noreferrer"' : "")}
              >
                <span class="app-icon-circle" aria-hidden="true">${homeIcon(projectIcons[project.title])}</span>
                <span class="app-link--text">${project.link.label}<span aria-hidden="true"> →</span></span>
              </a>
            </article>
          `)}
        </div>
      </section>
    `;
  }
}
