import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { portfolioContent } from "@app/data/portfolio-content.ts";
import { homeHeading } from "../../home-heading.ts";

/** Keep the talk descriptions still while the section print moves. */
@Component({ selector: "portfolio-speaking", shadow: false })
export class PortfolioSpeakingComponent extends BaseElement {
  /** Include every format, topic link and invitation from the portfolio. */
  render(): TemplateResult {
    const { speaking } = portfolioContent;
    const intro = html`
      <p>${speaking.summary}</p>
      <div class="home-meta">
        ${speaking.formats.map(format => html`<span>${format}</span>`)}
      </div>
    `;

    return html`
      <section id="speaking" class="layout-page home-section" aria-labelledby="speaking-title">
        ${homeHeading("speaking-title", speaking.eyebrow, speaking.headline, "pulse", intro)}
        <div class="home-list">
          ${speaking.topics.map(topic => html`
            <article class="home-entry topic">
              <h3>${topic.title}</h3>
              <span class="topic-number" aria-hidden="true">${topic.number}</span>
              <p class="home-body">${topic.body}</p>
              <p class="home-meta">
                ${topic.chips.map(chip => html`<span>${chip}</span>`)}
              </p>
              <a class="app-link app-link--text" href="${speaking.topicLink.href}">
                ${speaking.topicLink.label} <span aria-hidden="true">→</span>
              </a>
            </article>
          `)}
          <div class="home-entry sp-invite">
            <h3>${speaking.invite.title}</h3>
            <p class="home-body">${speaking.invite.body}</p>
            <a class="app-link app-link--button app-link--accent" href="${speaking.invite.primaryCta.href}">
              ${speaking.invite.primaryCta.label}
            </a>
          </div>
        </div>
      </section>
    `;
  }
}
