import { html, type TemplateResult, unsafeHTML } from "@ayu-sh-kr/dota-wrap/rendering";
import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { OnEvent } from "@ayu-sh-kr/dota-wrap/event";
import { portfolioContent } from "@app/data/portfolio-content.ts";
import { startProjectPrints } from "./project-prints.ts";

/** Native disclosures keep every project reachable before hydration and without JavaScript. */
@Component({ selector: "portfolio-work", shadow: false })
export class PortfolioWorkComponent extends BaseElement {
  private release?: () => void;

  /** Start the print after the work index has been rendered. */
  @OnEvent("connected", true)
  connectPrint(): void {
    if (import.meta.env.SSR) return;
    this.release = startProjectPrints(this);
  }

  /** Release the current study and the disclosure listener on navigation. */
  @OnEvent("disconnected", true)
  disconnectPrint(): void {
    this.release?.();
    this.release = undefined;
  }

  /** Show the title index alongside a single illustration for the open project. */
  render(): TemplateResult {
    return html`
      <section id="work-wrap" class="layout-page layout-section work-stage" aria-labelledby="work-title">
        <header class="work-heading motion-reveal">
          <p class="motion-eyebrow">Selected work</p>
          <h2 id="work-title" class="motion-title">Projects I’ve shipped</h2>
          <a class="app-link app-link--text" href="/showcase/">All projects <span aria-hidden="true">→</span></a>
          <canvas width="860" height="640" aria-hidden="true"></canvas>
        </header>
        <div id="work-rail" class="motion-reveal">
          ${portfolioContent.work.map((project, index) => html`
            <details class="work-card" name="selected-work" ${unsafeHTML(index === 0 ? "open" : "")}>
              <summary>
                <span class="work-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
                <h3>${project.title}</h3>
              </summary>
              <div class="work-description layout-stack">
                <p class="motion-eyebrow">${project.eyebrow}</p>
                <p>${project.body}</p>
                <div class="layout-row layout-row-tight">
                  ${project.chips.map(chip => html`<span class="motion-chip">${chip}</span>`)}
                </div>
                <a
                  class="app-link app-link--text app-link--card"
                  href="${project.link.href}"
                  ${unsafeHTML(project.link.external ? 'target="_blank" rel="noreferrer"' : "")}
                >
                  ${project.link.label}<span aria-hidden="true"> →</span>
                </a>
              </div>
            </details>
          `)}
        </div>
      </section>
    `;
  }
}
