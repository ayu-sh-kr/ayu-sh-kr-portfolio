import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { OnEvent } from "@ayu-sh-kr/dota-wrap/event";
import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { homeIcon } from "../../home-icons.ts";
import { homeSections } from "../../home-sections.ts";
import { connectSectionIndex } from "./section-index.ts";

/** An optional shortcut to any chapter without interrupting the reading order. */
@Component({ selector: "portfolio-index", shadow: false })
export class PortfolioIndexComponent extends BaseElement {
  private release?: () => void;

  /** Highlight the current section when the native popover opens. */
  @OnEvent("connected", true)
  connectIndex(): void {
    if (!import.meta.env.SSR) this.release = connectSectionIndex(this);
  }

  /** Release local popover listeners when leaving the homepage. */
  @OnEvent("disconnected", true)
  disconnectIndex(): void {
    this.release?.();
    this.release = undefined;
  }

  /** Native popover dismissal and plain anchors preserve keyboard navigation. */
  render(): TemplateResult {
    return html`
      <button type="button" popovertarget="section-index" aria-label="Homepage index">
        <span class="index-mark" aria-hidden="true"></span>
        <span class="index-label">Index</span>
      </button>
      <div id="section-index" popover="auto" role="group" aria-label="Homepage sections">
        <a class="app-link" href="#hero-wrap">
          <img src="/images/ayush-seated.webp" width="40" height="50" alt="" />
          Intro
        </a>
        ${Object.entries(homeSections).map(([id, { label, icon }]) => html`
          <a class="app-link" href="#${id}">
            <span class="app-icon-circle" aria-hidden="true">${homeIcon(icon)}</span>
            ${label}
          </a>
        `)}
      </div>
    `;
  }
}
