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
    const { sacrena, dota, astrology } = portfolioContent.work;
    const projects = [
      { project: sacrena, icon: "M3 13 20 4l17 9-17 9z M3 20l17 9 17-9 M3 27l17 9 17-9 M12 8.5l17 9 M20 22v14" },
      { project: dota, icon: "M5 11 20 3l15 8v17l-15 9-15-9z M5 11l15 9 15-9 M20 20v17 M12 7l16 9v8l-6 4" },
      { project: astrology, icon: "M20 4a16 16 0 1 0 16 16 M20 9Q21 18 30 20Q21 21 20 31Q19 21 10 20Q19 18 20 9Z M31 3v10 M26 8h10" },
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
