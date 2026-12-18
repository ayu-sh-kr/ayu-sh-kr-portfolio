import {TemplateResult, html} from "@ayu-sh-kr/dota-wrap/rendering";
import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { portfolioContent } from "@app/data/portfolio-content.ts";

/** Introduces Ayush inside the shared scroll-driven hero. */
@Component({
  selector: "portfolio-hero",
  shadow: false,
})
export class PortfolioHeroComponent extends BaseElement {
  constructor() {
    super();
  }

  /** Keeps the portrait, introduction and actions together as the hero scrolls. */
  render(): TemplateResult {
    const { hero } = portfolioContent;

    return html`
      <div id="hero-wrap" class="layout-hero-pin-wrap layout-hero-pin-wrap--long">
        <section class="layout-hero-pin-stage hero-stage" aria-labelledby="hero-title">
          <div id="hero-inner" class="layout-content hero-intro">
            <img
              class="hero-portrait"
              src="/images/ayush-seated.webp"
              alt="Illustrated portrait of Ayush Kumar Jaiswal"
              width="600"
              height="750"
              fetchpriority="high"
            />
            <div class="layout-stack layout-stack-lg">
              <p class="motion-eyebrow">${hero.eyebrow}</p>
              <h1 id="hero-title" class="motion-display">
                ${hero.titleBeforeAccent} <span class="text-(--primary-color)">${hero.accent}</span>
              </h1>
              <p
                class="hero-summary text-[length:var(--type-lede-size)] leading-[var(--type-lede-leading)] text-(--muted-color)"
              >
                ${hero.summary.map((part) =>
                  typeof part === "string"
                    ? part
                    : html`<a class="app-link app-link--text" href="${part.href}">${part.label}</a>`
                )}
              </p>
              <div class="layout-row layout-row-tight hero-actions">
                <a class="app-link app-link--button app-link--ink" href="${hero.primaryCta.href}"
                  >${hero.primaryCta.label}</a
                >
                <a class="app-link app-link--button app-link--ghost" href="${hero.secondaryCta.href}"
                  >${hero.secondaryCta.label}</a
                >
              </div>
            </div>
          </div>
          <scroll-hint></scroll-hint>
        </section>
      </div>
    `;
  }
}
