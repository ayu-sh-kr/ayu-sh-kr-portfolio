import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { OnEvent } from "@ayu-sh-kr/dota-wrap/event";
import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { connectSectionIndex } from "./section-index.ts";

const sections = [
  ["hero-wrap", "Intro"],
  ["work-wrap", "Work"],
  ["journey-wrap", "Journey"],
  ["services", "Services"],
  ["skills", "Skills"],
  ["speaking", "Speaking"],
  ["blog", "Blog"],
  ["dispatch", "Dispatch"],
  ["contact", "Contact"],
] as const;

/** An optional shortcut to any chapter without interrupting the reading order. */
@Component({ selector: "portfolio-index", shadow: false })
export class PortfolioIndexComponent extends BaseElement {
  private release?: () => void;

  /** Take the thumbnails from the existing prints only when the index opens. */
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
        ${sections.map(([id, label]) => html`
          <a class="app-link" href="#${id}">
            ${id === "hero-wrap"
              ? html`<img src="/images/ayush-seated.webp" width="40" height="50" alt="" />`
              : html`<canvas width="160" height="120" aria-hidden="true"></canvas>`}
            ${label}
          </a>
        `)}
      </div>
    `;
  }
}
