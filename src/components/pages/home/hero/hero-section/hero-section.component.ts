import {html, type TemplateResult} from "@ayu-sh-kr/dota-wrap/rendering";
import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { OnEvent } from "@ayu-sh-kr/dota-wrap/event";
import { startPortraitHalftone } from "./portrait-halftone.ts";
import { portfolioContent } from "@app/data/portfolio-content.ts";

/** Introduces Ayush and keeps the decorative print animation local to the portrait. */
@Component({
  selector: "portfolio-hero",
  shadow: false,
})
export class PortfolioHeroComponent extends BaseElement {
  private stopHalftone?: () => void;

  constructor() {
    super();
  }

  /** Enhance the static print only in a browser with viewport observation. */
  @OnEvent("connected", true)
  initializePortrait(): void {
    const canvas = this.querySelector("canvas");
    if (canvas && typeof IntersectionObserver !== "undefined") {
      this.stopHalftone = startPortraitHalftone(canvas);
    }
  }

  /** Release the frame loop and its observers when navigating away. */
  @OnEvent("disconnected", true)
  cleanupPortrait(): void {
    this.stopHalftone?.();
    this.stopHalftone = undefined;
  }

  /** The image, project links and actions are available in the prerendered page. */
  render(): TemplateResult {
    const { hero } = portfolioContent;

    return html`
      <section id="hero-inner" class="layout-page hero-intro" aria-labelledby="hero-title">
        <div class="hero-art">
          <canvas width="960" height="960" aria-hidden="true"></canvas>
          <img
            class="hero-portrait"
            src="/images/ayush-seated.webp"
            alt="Illustrated portrait of Ayush Kumar Jaiswal"
            width="600"
            height="750"
            fetchpriority="high"
          />
        </div>
        <div class="layout-stack layout-stack-lg">
          <p class="motion-eyebrow">${hero.eyebrow}</p>
          <h1 id="hero-title" class="motion-display">
            ${hero.titleBeforeAccent} <span class="text-(--primary-color)">${hero.accent}</span>
          </h1>
          <p class="hero-summary type-lede">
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
          <nav class="hero-sections layout-row" aria-label="${hero.sectionNav.label}">
            ${hero.sectionNav.links.map(link => html`
              <a class="app-link app-link--nav" href="${link.href}">${link.label}</a>
            `)}
          </nav>
        </div>
      </section>
    `;
  }
}
