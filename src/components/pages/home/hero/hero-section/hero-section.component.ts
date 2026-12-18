import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { portfolioContent, siteIdentity } from "@app/data/portfolio-content.ts";

/** Shares case-study URLs with Selected work so both entry points stay in sync. */
@Component({
  selector: "portfolio-hero",
  shadow: false,
})
export class PortfolioHeroComponent extends BaseElement {
  /** The contact row follows the introduction in reading order on both layouts. */
  render(): TemplateResult {
    const { hero, work } = portfolioContent;

    return html`
      <section class="home-intro" aria-labelledby="hero-title">
        <img
          src="/images/ayush-seated.webp"
          alt="Illustration of ${siteIdentity.fullName}"
          width="600"
          height="750"
          fetchpriority="high"
        />
        <div>
          <h1 id="hero-title">${hero.greeting} <span>${hero.name}</span></h1>
          <p>
            ${hero.introduction} <a href="${work.astrology.href}">${work.astrology.title}</a>.
            ${hero.connection} <a href="${work.dota.href}">${work.dota.title}</a>, ${hero.closing}
          </p>
        </div>
        <portfolio-contact data-analytics-section="home_contact"></portfolio-contact>
      </section>
    `;
  }
}
