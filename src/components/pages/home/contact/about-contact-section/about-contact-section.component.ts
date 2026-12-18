import {TemplateResult, html} from "@ayu-sh-kr/dota-wrap/rendering";
import { BaseElement, BindEvent, Component } from "@ayu-sh-kr/dota-wrap/core";
import { isAnalyticsContactMethod } from "@app/events/analytics.events.ts";
import { portfolioContent } from "@app/data/portfolio-content.ts";
import { publishAnalyticsEvent } from "@app/utils/analytics.utils.ts";

/** Keeps contact analytics on the links when the introduction moves between layouts. */
@Component({
  selector: "portfolio-contact",
  shadow: false,
})
export class PortfolioContactComponent extends BaseElement {
  /** Publishes the selected contact destination without exposing its address or URL. */
  @BindEvent({event: "click", id: "[data-analytics-contact]"})
  trackContactClick(event: Event): void {
    const link = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>("[data-analytics-contact]");
    const method = link?.dataset.analyticsContact;
    if (!link || !isAnalyticsContactMethod(method)) {
      return;
    }

    publishAnalyticsEvent({
      eventName: "contact_click",
      params: {method, surface: "home_contact"},
    });
  }

  /** Keeps the public contact fragment and all outbound destinations on the same row. */
  render(): TemplateResult {
    const { contact } = portfolioContent;

    return html`
      <div id="contact" class="home-contact layout-row">
        <a class="app-link app-link--button app-link--ink" data-analytics-contact="email" href="${contact.emailHref}">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <rect x="2" y="4" width="16" height="12" rx="2.5"></rect>
            <path d="m3 5 7 5 7-5"></path>
          </svg>
          Email me
        </a>
        <a data-analytics-contact="github" href="${contact.github}" target="_blank" rel="noreferrer">
          GitHub <span class="home-arrow" aria-hidden="true"></span>
        </a>
        <a data-analytics-contact="linkedin" href="${contact.linkedin}" target="_blank" rel="noreferrer">
          LinkedIn <span class="home-arrow" aria-hidden="true"></span>
        </a>
      </div>
    `;
  }
}
