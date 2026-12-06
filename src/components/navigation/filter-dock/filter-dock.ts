import {html, type TemplateResult} from "@ayu-sh-kr/dota-wrap/rendering";

/** Shared Dispatch and Events disclosure. The owning feed supplies controls and manages focus and open state. */
export function renderFilterDock(panelId: string, label: string, count: number, filtered: boolean, description: string, panel: TemplateResult) {
  return html`<div class="news-dock layout-pinned-bottom" data-news-dock>
    <div class="news-dock-panel" id="${panelId}" data-news-dock-panel hidden>${panel}</div>
    <button type="button" class="news-dock-toggle" data-news-dock-toggle
      data-filtered="${filtered}" aria-label="${description}" aria-expanded="false" aria-controls="${panelId}">
      <span class="news-dock-dot" aria-hidden="true"></span>
      <span data-news-dock-label>${label}</span>
      <span class="news-dock-count news-number" data-news-tally>${count}</span>
      <span class="news-dock-chevron" aria-hidden="true"></span>
    </button>
  </div>`;
}
