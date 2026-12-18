import { Component, DotaPageElement, SEO } from "@ayu-sh-kr/dota-wrap/core";
import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { Route } from "@ayu-sh-kr/dota-wrap/router";
import { portfolioContent, siteIdentity } from "@app/data/portfolio-content.ts";
import { toSEO } from "@app/utils/seo.utils.ts";

/**
 * The home route keeps its compact navigation and footer local. Other routes
 * retain the full site navigation and link back to the same homepage fragments.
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

  /** Uses the same identity for the document title and social preview. */
  get seo(): SEO {
    return toSEO(portfolioContent.seo);
  }

  /** Keeps work and writing reachable before the optional background sections. */
  render(): TemplateResult {
    const { contact, editorial, nav } = portfolioContent;
    const { sponsor } = editorial.dispatch;

    return html`
      <div class="home-shell layout-content">
        <nav class="home-nav layout-row layout-row-split" aria-label="Primary navigation">
          <a class="home-brand" href="/" aria-label="${siteIdentity.fullName} home">${nav.logo}<span>.</span></a>
          <div class="home-nav-links layout-row">
            <a href="#work-wrap">Work</a>
            <a href="#writing">Writing</a>
            <a class="home-wide-link" href="/events/">Events</a>
            <a class="home-wide-link" href="/pricing/">Pricing</a>
            <dota-popover
              class="app-header-mobile-popover"
              anchored-selector="#mobile-nav-panel"
              placement="bottom-end"
              offset="12"
            >
              <button class="app-header-menu-button" type="button" aria-label="More navigation">
                <dota-icon name="material-symbols:menu-rounded" size="xl" color="none" variant="link"></dota-icon>
              </button>
              <div id="mobile-nav-panel" class="app-header-mobile-panel">
                ${nav.links.map((link) => html`
                  <a class="app-link app-link--nav app-link--nav-mobile" href="${link.href}">${link.label}</a>
                `)}
              </div>
            </dota-popover>
          </div>
        </nav>

        <main>
          <portfolio-hero data-analytics-section="home_hero"></portfolio-hero>
          <portfolio-work data-analytics-section="home_work"></portfolio-work>
          <portfolio-dispatch></portfolio-dispatch>
          <portfolio-blog></portfolio-blog>
          <section class="home-background" aria-labelledby="background-title">
            <h2 id="background-title">More about me</h2>
            <portfolio-journey data-analytics-section="home_journey"></portfolio-journey>
            <portfolio-skills data-analytics-section="home_skills"></portfolio-skills>
            <portfolio-speaking data-analytics-section="home_speaking"></portfolio-speaking>
            <portfolio-services data-analytics-section="home_services"></portfolio-services>
          </section>
        </main>

        <footer class="home-footer layout-row layout-row-split">
          <div class="layout-row">
            <a href="${contact.resumeHref}">Request résumé</a>
            <a id="dispatch-sponsor" href="${sponsor.href}">${sponsor.label}</a>
            <a href="/legal/privacy/">Privacy</a>
            <a href="/legal/terms/">Terms</a>
          </div>
          <dark-mode-button></dark-mode-button>
        </footer>
      </div>
    `;
  }
}
