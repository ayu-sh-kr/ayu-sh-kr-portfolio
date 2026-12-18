import {TemplateResult, html} from "@ayu-sh-kr/dota-wrap/rendering";
import { BaseElement, BindEvent, Component } from "@ayu-sh-kr/dota-wrap/core";
import { isAnalyticsContactMethod } from "@app/events/analytics.events.ts";
import { portfolioContent } from "@app/data/portfolio-content.ts";
import { publishAnalyticsEvent } from "@app/utils/analytics.utils.ts";

/**
 * Renders the contact call-to-action section on the portfolio home page.
 *
 * The section reads its copy and destinations from `portfolioContent.contact`.
 * Its email, résumé, and external profile links are rendered as static markup;
 * the motion controller applies reveal effects after this component connects.
 *
 * Selector: `portfolio-contact`.
 */
@Component({
  selector: "portfolio-contact",
  shadow: false,
})
export class PortfolioContactComponent extends BaseElement {
  constructor() {
    super();
  }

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

  /**
   * Returns the contact section using authored content and link destinations.
   * Rendering stays pure so copy or URL changes only require updating the data source.
   */
  render(): TemplateResult {
    const { contact } = portfolioContent;

    return html`
      <section
        id="contact"
        class="layout-page layout-section-end border-b border-(--border-color)"
        aria-labelledby="contact-title"
      >
        <header class="layout-stack">
          <p class="motion-eyebrow motion-reveal">${contact.eyebrow}</p>
          <h2 id="contact-title" class="motion-display motion-reveal">
            ${contact.titleBeforeAccent} <span class="text-(--primary-color)">${contact.accent}</span>
          </h2>
        </header>
        <div class="layout-stack layout-stack-lg">
          <p class="motion-reveal text-[length:var(--type-lede-size)] leading-[var(--type-lede-leading)] text-(--muted-color)">
            ${contact.body}
          </p>
          <div class="motion-reveal layout-row">
            <a
              class="app-link app-link--button app-link--accent"
              data-analytics-contact="email"
              href="${contact.emailHref}"
              >${contact.email}</a
            >
            <a
              class="app-link app-link--button app-link--ghost"
              data-analytics-contact="resume"
              href="${contact.resumeHref}"
              >Request résumé</a
            >
          </div>
          <div class="contact-elsewhere motion-reveal layout-row">
            <a
              class="app-link app-link--text"
              data-analytics-contact="github"
              href="${contact.github}"
              target="_blank"
              rel="noreferrer"
              >GitHub <span aria-hidden="true">↗</span></a
            >
            <a
              class="app-link app-link--text"
              data-analytics-contact="linkedin"
              href="${contact.linkedin}"
              target="_blank"
              rel="noreferrer"
              >LinkedIn <span aria-hidden="true">↗</span></a
            >
            <span>India · IST (UTC+5:30)</span>
          </div>
        </div>
      </section>
    `;
  }
}
