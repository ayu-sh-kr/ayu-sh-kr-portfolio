import {TemplateResult, html, unsafeHTML} from "@ayu-sh-kr/dota-wrap/rendering";
import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { portfolioContent } from "@app/data/portfolio-content.ts";

/**
 * Renders the selected-work rail on the portfolio home page.
 *
 * Each authored project becomes one card, including its chips and external-link
 * behavior. The motion controller later moves `#work-rail` through `#work-wrap`
 * as the page scrolls, while this component remains responsible for markup only.
 *
 * Selector: `portfolio-work`.
 */
@Component({
  selector: "portfolio-work",
  shadow: false,
})
export class PortfolioWorkComponent extends BaseElement {
  constructor() {
    super();
  }

  /**
   * Returns one card for each authored project, including its chips and link
   * attributes. The motion controller only changes the rail after this markup exists.
   */
  render(): TemplateResult {
    const { work } = portfolioContent;

    return html`
      <div id="work-wrap" class="pin-wrap work-pin-wrap">
        <section id="work-stage" class="pin-stage work-stage" aria-labelledby="work-title">
          <header class="layout-page work-heading">
            <div>
              <p class="motion-eyebrow">Selected work</p>
              <h2 id="work-title" class="motion-title mt-4">Projects I’ve shipped</h2>
            </div>
            <a class="app-link app-link--text" href="/showcase/">All projects <span aria-hidden="true">→</span></a>
          </header>
          <div id="work-rail" class="work-rail">
            ${work.map(
              (project, index) => html`
                <article class="work-card ${"cta" in project && project.cta ? "work-card-cta" : ""}">
                  <div class="layout-row layout-row-split">
                    <p class="motion-eyebrow">${project.eyebrow}</p>
                    <span class="work-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 class="mt-5 text-[1.85rem] font-semibold leading-tight tracking-tight">
                    ${project.title}
                  </h3>
                  <p class="mt-4 text-[0.98rem] leading-7 text-[var(--muted-color)]">${project.body}</p>
                  <div class="mt-6 flex flex-wrap gap-2">
                    ${project.chips.map((chip) => html`<span class="motion-chip">${chip}</span>`)}
                  </div>
                  <a
                    class="app-link app-link--text app-link--card work-card-link"
                    href="${project.link.href}"
                    ${unsafeHTML(project.link.external ? 'target="_blank" rel="noreferrer"' : "")}
                  >
                    ${project.link.label}<span aria-hidden="true"> →</span>
                  </a>
                </article>
              `
            )}
          </div>
          <div class="layout-page work-controls">
            <button type="button" data-work-direction="-1" aria-controls="work-rail" aria-label="Previous project">←</button>
            <div class="work-progress" aria-hidden="true"></div>
            <button type="button" data-work-direction="1" aria-controls="work-rail" aria-label="Next project">→</button>
          </div>
        </section>
      </div>
    `;
  }
}
