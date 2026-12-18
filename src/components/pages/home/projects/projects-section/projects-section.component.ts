import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { portfolioContent } from "@app/data/portfolio-content.ts";

/** Presents the homepage shortlist in reading order, with one link per case study. */
@Component({
  selector: "portfolio-work",
  shadow: false,
})
export class PortfolioWorkComponent extends BaseElement {
  /** Keeps the original work fragment reachable from the shared footer. */
  render(): TemplateResult {
    const { sacrena, dota, restaurant } = portfolioContent.work;
    const projects = [
      { project: sacrena, icon: "M3 13 20 4l17 9-17 9z M3 20l17 9 17-9 M3 27l17 9 17-9 M12 8.5l17 9 M20 22v14" },
      { project: dota, icon: "M5 11 20 3l15 8v17l-15 9-15-9z M5 11l15 9 15-9 M20 20v17 M12 7l16 9v8l-6 4" },
      { project: restaurant, icon: "M4 26a16 16 0 0 1 32 0Z M2 30h36 M9 34h22 M20 10V6m-3 0h6 M10 22q1-4 6-6" },
    ];

    return html`
      <section id="work-wrap" aria-labelledby="work-title">
        <div class="home-heading layout-row layout-row-split">
          <h2 id="work-title">Selected work</h2>
          <a href="/showcase/">All projects <span class="home-arrow home-arrow-forward" aria-hidden="true"></span></a>
        </div>
        <ul role="list">
          ${projects.map(({ project, icon }) => html`
            <li>
              <a class="home-project" href="${project.href}">
                <svg viewBox="0 0 40 40" aria-hidden="true"><path d="${icon}"></path></svg>
                <div>
                  <h3>${project.title}</h3>
                  <p>${project.body}</p>
                </div>
                <span class="home-arrow" aria-hidden="true"></span>
              </a>
            </li>
          `)}
        </ul>
      </section>
    `;
  }
}
