import { html, type TemplateResult, unsafeHTML } from "@ayu-sh-kr/dota-wrap/rendering";
import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { portfolioContent } from "@app/data/portfolio-content.ts";

/** Line drawings share a 64-unit grid and pick up the card's theme ink. */
const projectMarks = {
  layers: "M5 20 32 6l27 14-27 14z M5 32l27 14 27-14 M5 44l27 14 27-14 M22 20l10-5 10 5-10 5z",
  planet: "M51 32a19 19 0 1 1-38 0 19 19 0 1 1 38 0 M49 21c19-5 14 6-12 17S-6 49 14 35 M12 7v10 M7 12h10 M51 46v12 M45 52h12",
  chat: "M23 49H12a6 6 0 0 1-6-6V17a6 6 0 0 1 6-6h40a6 6 0 0 1 6 6v26a6 6 0 0 1-6 6H37L23 59z M32 40l-10-10a7 7 0 0 1 10-10 7 7 0 0 1 10 10z",
  network: "M32 21v-7 M22 37l-9 10 M42 37l9 10 M43 30h9 M21 30h-9 M32 21l11 6v10l-11 6-11-6V27z M27 9a5 5 0 1 0 10 0 5 5 0 1 0-10 0 M4 30a4 4 0 1 0 8 0 4 4 0 1 0-8 0 M52 30a4 4 0 1 0 8 0 4 4 0 1 0-8 0 M5 51a5 5 0 1 0 10 0 5 5 0 1 0-10 0 M49 51a5 5 0 1 0 10 0 5 5 0 1 0-10 0",
  window: "M29 51H10a5 5 0 0 1-5-5V15a5 5 0 0 1 5-5h44a5 5 0 0 1 5 5v21 M5 23h54 M13 16h1 M20 16h1 M33 31l8 26 5-10 11-5z",
  plane: "M5 30 58 7 42 57 29 40z M29 40 58 7 M29 40l-5 13 11-6",
};

/** Presents the full selection in reading order, including the freelance invitation. */
@Component({
  selector: "portfolio-work",
  shadow: false,
})
export class PortfolioWorkComponent extends BaseElement {
  constructor() {
    super();
  }

  /** The project data owns the technology labels and internal or external link destinations. */
  render(): TemplateResult {
    const { work, workHeading } = portfolioContent;

    return html`
      <section id="work-wrap" class="layout-page layout-section-sm layout-section-flush" aria-labelledby="work-title">
        <header class="layout-row layout-row-split work-heading">
          <div class="layout-stack layout-stack-sm">
            <p class="motion-eyebrow">${workHeading.eyebrow}</p>
            <h2 id="work-title" class="motion-title">${workHeading.title}</h2>
          </div>
          <a class="app-link app-link--text" href="${workHeading.archive.href}">
            ${workHeading.archive.label} <span aria-hidden="true">→</span>
          </a>
        </header>
        <div class="work-grid">
          ${work.map((project) => html`
            <article class="work-card ${"cta" in project && project.cta ? "work-card-cta" : ""}">
              <header>
                <p class="motion-eyebrow">${project.eyebrow}</p>
                <h3>${project.title}</h3>
                <svg viewBox="0 0 64 64" aria-hidden="true">
                  <path d="${projectMarks[project.mark]}"></path>
                </svg>
              </header>
              <p class="work-description">${project.body}</p>
              <div class="layout-row layout-row-tight">
                ${project.chips.map((chip) => html`<span class="motion-chip">${chip}</span>`)}
              </div>
              <a
                class="app-link app-link--text app-link--card work-card-link"
                href="${project.link.href}"
                ${unsafeHTML(project.link.external ? 'target="_blank" rel="noreferrer"' : "")}
              >
                ${project.link.label}<span aria-hidden="true">${project.link.external ? "↗" : "→"}</span>
              </a>
            </article>
          `)}
        </div>
      </section>
    `;
  }
}
