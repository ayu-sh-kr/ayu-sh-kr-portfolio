import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";
import { homeIcon } from "./home-icons.ts";
import { homeSections } from "./home-sections.ts";

/** Pair each section title with one decorative print and its optional introduction. */
export function homeHeading(
  section: keyof typeof homeSections,
  eyebrow: string,
  title: string | TemplateResult,
  intro?: TemplateResult,
): TemplateResult {
  const { titleId, icon } = homeSections[section];
  return html`
    <header class="home-heading">
      <div>
        <p class="motion-eyebrow">${eyebrow}</p>
        <h2 id="${titleId}" class="motion-title">${title}</h2>
      </div>
      <div class="home-print" aria-hidden="true">
        <canvas width="640" height="480" data-print="${icon}" aria-hidden="true"></canvas>
        ${homeIcon(icon)}
      </div>
      ${intro ? html`<div class="home-intro">${intro}</div>` : null}
    </header>
  `;
}
