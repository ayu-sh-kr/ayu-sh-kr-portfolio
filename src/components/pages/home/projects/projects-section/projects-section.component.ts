import { html, type TemplateResult, unsafeHTML } from "@ayu-sh-kr/dota-wrap/rendering";
import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { portfolioContent } from "@app/data/portfolio-content.ts";
import { homeHeading } from "../../home-heading.ts";

/** Use the site's local icon set without coupling the artwork to display order. */
const projectIcons: Record<(typeof portfolioContent.work)[number]["title"], string> = {
  "Dota Wrap": "lucide:component",
  "Astrology API": "lucide:orbit",
  "Sacrena": "lucide:heart",
  "Production AI agents": "lucide:workflow",
  "Webingo": "lucide:globe",
  "Work with me": "lucide:handshake",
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
        ${homeHeading("work-title", "Selected work", "Projects I’ve shipped", "layers", archive)}
        <div id="work-rail" class="home-list">
          ${portfolioContent.work.map((project, index) => html`
            <article class="work-card home-entry">
              <header class="work-heading">
                <div>
                  <h3>${project.title}</h3>
                  <p class="home-label">
                    <span class="work-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
                    ${project.eyebrow}
                  </p>
                </div>
                <dota-icon
                  name="${projectIcons[project.title]}"
                  size="lg"
                  color="none"
                  variant="link"
                  aria-hidden="true"
                ></dota-icon>
              </header>
              <p class="home-body">${project.body}</p>
              <p class="home-meta">
                ${project.chips.map(chip => html`<span>${chip}</span>`)}
              </p>
              <a
                class="app-link app-link--text"
                href="${project.link.href}"
                ${unsafeHTML(project.link.external ? 'target="_blank" rel="noreferrer"' : "")}
              >
                ${project.link.label}<span aria-hidden="true"> →</span>
              </a>
            </article>
          `)}
        </div>
      </section>
    `;
  }
}
