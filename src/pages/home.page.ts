import {author} from "@app/utils/structured-data.utils.ts";
import {TemplateResult, html} from "@ayu-sh-kr/dota-wrap/rendering";
import { Component, DotaPageElement, SEO } from "@ayu-sh-kr/dota-wrap/core";
import { Route } from "@ayu-sh-kr/dota-wrap/router";
import {portfolioContent} from "@app/data/portfolio-content.ts";
import {toSEO} from "@app/utils/seo.utils.ts";

/**
 * Portfolio landing page routed at `/`.
 *
 * The shell composes the home sections, while title, description, keywords,
 * and social metadata come from `portfolioContent.seo`.
 */
@Route({ path: "/", ssr: true })
@Component({
  selector: "app-home",
  shadow: false,
})
export class HomePage extends DotaPageElement {
  constructor() {
    super();
  }

  /** Returns home-page SEO authored in `portfolioContent.seo`. */
  get seo(): SEO {
    return toSEO({...portfolioContent.seo, jsonLd: {"@type": "WebPage", about: author}});
  }

  /** Renders the home shell and its composed sections. */
  render(): TemplateResult {
    return html`
      <app-header section-index="home"></app-header>
      <main>
        <portfolio-hero data-analytics-section="home_hero"></portfolio-hero>
        <portfolio-work data-analytics-section="home_work"></portfolio-work>
        <portfolio-journey data-analytics-section="home_journey"></portfolio-journey>
        <portfolio-services id="panel-services" data-analytics-section="home_services"></portfolio-services>
        <portfolio-skills id="panel-skills" data-analytics-section="home_skills"></portfolio-skills>
        <portfolio-speaking id="panel-speaking" data-analytics-section="home_speaking"></portfolio-speaking>
        <portfolio-blog id="panel-blog"></portfolio-blog>
        <portfolio-dispatch id="panel-dispatch"></portfolio-dispatch>
        <portfolio-contact data-analytics-section="home_contact"></portfolio-contact>
        <portfolio-motion-controller></portfolio-motion-controller>
      </main>
      <app-footer></app-footer>
    `;
  }
}
