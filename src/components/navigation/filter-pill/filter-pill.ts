import {html, type TemplateResult} from "@ayu-sh-kr/dota-wrap/rendering";

/** Shared Blog and Events filter button. The owning feed decides whether choices accumulate. */
export function renderFilterPill(value: string, label: string | TemplateResult, pressed: boolean, accessibleLabel: string) {
  return html`<button class="form-choice input-sm input-round input-bordered blog-pill"
    type="button" data-filter-value="${value}" aria-label="${accessibleLabel}" aria-pressed="${pressed}">
    ${label}
  </button>`;
}
