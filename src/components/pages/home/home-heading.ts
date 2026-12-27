import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import type { SectionPrint } from "./section-prints.ts";

/** Pair each section title with one decorative print and its optional introduction. */
export function homeHeading(
  id: string,
  eyebrow: string,
  title: string | TemplateResult,
  print: SectionPrint,
  intro?: TemplateResult,
): TemplateResult {
  return html`
    <header class="home-heading motion-reveal">
      <div>
        <p class="motion-eyebrow">${eyebrow}</p>
        <h2 id="${id}" class="motion-title">${title}</h2>
      </div>
      <canvas width="640" height="480" data-print="${print}" aria-hidden="true"></canvas>
      ${intro ? html`<div class="home-intro">${intro}</div>` : null}
    </header>
  `;
}
