import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { portfolioContent } from "@app/data/portfolio-content.ts";

/** Keeps the shared footer's #speaking link on the visible disclosure. */
@Component({
  selector: "portfolio-speaking",
  shadow: false,
})
export class PortfolioSpeakingComponent extends BaseElement {
  /** Native details make the full speaking content available before hydration. */
  render(): TemplateResult {
    const { speaking } = portfolioContent;

    return html`
      <details id="speaking">
        <summary>Speaking and workshops</summary>
        <div class="layout-stack">
          <p>${speaking.summary}</p>
          <ul class="layout-stack layout-stack-sm" role="list">
            ${speaking.topics.map((topic) => html`
              <li><strong>${topic.title}</strong> · ${topic.body}</li>
            `)}
          </ul>
          <p><a href="${speaking.invite.primaryCta.href}">${speaking.invite.primaryCta.label}</a></p>
        </div>
      </details>
    `;
  }
}
