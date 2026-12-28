import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";

/** Small ink drawings identify the projects without introducing another set of labels. */
export function projectMark(title: string): TemplateResult | null {
  switch (title) {
    case "Dota Wrap":
      return html`
        <svg viewBox="0 0 80 72" aria-hidden="true">
          <path class="mark-shade" d="M40 37 70 51 40 66 10 51Z" />
          <path d="M10 50 40 65 70 50 M10 40 40 55 70 40" />
          <g class="mark-detail">
            <path class="mark-paper" d="M10 28 40 13 70 28 40 43Z" />
            <path class="mark-ink" d="M10 28 40 43 40 49 10 34Z" />
            <path class="mark-solid" d="M40 43 70 28 70 34 40 49Z" />
            <path d="m33 23-10 5 10 5m14-10 10 5-10 5m-4-12-6 14" />
          </g>
        </svg>
      `;
    case "Astrology API":
      return html`
        <svg viewBox="0 0 80 72" aria-hidden="true">
          <circle cx="40" cy="36" r="27" stroke-dasharray="1 5.06" />
          <circle class="mark-shade" cx="40" cy="36" r="21" />
          <ellipse cx="40" cy="36" rx="37" ry="12" transform="rotate(-31 40 36)" />
          <g class="mark-detail">
            <path class="mark-solid" d="M40 13Q42 34 60 36 42 38 40 59 38 38 20 36 38 34 40 13Z" />
            <circle class="mark-ink" cx="61" cy="14" r="4" />
            <circle class="mark-paper" cx="17" cy="58" r="3" />
          </g>
        </svg>
      `;
    case "Sacrena":
      return html`
        <svg viewBox="0 0 80 72" aria-hidden="true">
          <path class="mark-shade" d="M16 44C-4 23 23 5 38 19L56 39 34 62Z" />
          <path class="mark-ink" d="M19 16C32 9 39 20 47 29L27 49 12 34Z" />
          <path class="mark-paper" d="M32 27C14 1 0 30 16 44L34 62 54 42" />
          <g class="mark-detail">
            <path class="mark-solid" d="M28 36 46 18C61 3 83 24 66 42L48 60 38 50 55 33 50 28 36 44Z" />
            <path d="m28 36 8 8 14-16" />
          </g>
        </svg>
      `;
    case "Production AI agents":
      return html`
        <svg viewBox="0 0 80 72" aria-hidden="true">
          <path d="M15 16H29L51 56H65M15 56H29L51 16H65" />
          <path d="M8 36H72" stroke-dasharray="1 5" />
          <circle class="mark-paper" cx="15" cy="16" r="5" />
          <circle class="mark-solid" cx="65" cy="16" r="5" />
          <circle class="mark-solid" cx="15" cy="56" r="5" />
          <circle class="mark-paper" cx="65" cy="56" r="5" />
          <g class="mark-detail">
            <path class="mark-ink" d="M40 22 53 29V43L40 50 27 43V29Z" />
            <circle class="mark-paper" cx="40" cy="36" r="6" />
          </g>
        </svg>
      `;
    case "Webingo":
      return html`
        <svg viewBox="0 0 80 72" aria-hidden="true">
          <g transform="rotate(-23 35 35)">
            <circle class="mark-shade" cx="35" cy="35" r="25" />
            <circle cx="35" cy="35" r="25" />
            <ellipse cx="35" cy="35" rx="12" ry="25" />
            <path d="M10 35H60M35 10V60M14 22Q35 30 56 22M14 48Q35 40 56 48" />
          </g>
          <path class="mark-solid mark-detail" d="M46 34 73 46 62 50 58 62Z" />
        </svg>
      `;
    case "Work with me":
      return html`
        <svg viewBox="0 0 80 72" aria-hidden="true">
          <path class="mark-shade" d="M9 55V24H26L31 17H71V55Z" />
          <path class="mark-paper" d="M9 55V24H26L31 17H71V55Z" />
          <path class="mark-solid" d="M9 55V17H32L39 25H71V55Z" />
          <path class="mark-paper mark-detail" d="M21 49 45 25 39 19 60 17 58 38 52 32 35 49Z" />
        </svg>
      `;
    default:
      return null;
  }
}
