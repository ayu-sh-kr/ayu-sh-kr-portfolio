import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";

/** Inline 24-unit drawings, including the moon, estimator and contact shapes used elsewhere. */
const paths = {
  code: "m8 6-6 6 6 6m8-12 6 6-6 6M13.5 4l-3 16",
  moon: "M20.5 15.1A8.5 8.5 0 0 1 8.9 3.5 8.5 8.5 0 1 0 20.5 15.1ZM17 3.5v5M14.5 6h5",
  heart: "M12 20 4.5 12.5A5 5 0 0 1 12 5.9a5 5 0 0 1 7.5 6.6Z",
  ai: "M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM12 5V3M12 21v-2M5 12H3M21 12h-2M6.5 6.5 5 5M19 19l-1.5-1.5M17.5 6.5 19 5M5 19l1.5-1.5",
  browser: "M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM3 9h18",
  mail: "M4 6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5v-11ZM5 7l7 5 7-5",
  briefcase: "M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M5 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2ZM3 12h18M12 12v2",
  clock: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM12 7v5l3 2",
  microphone: "M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0ZM5 11a7 7 0 0 0 14 0M12 18v3",
  article: "M4 7h16M4 12h16M4 17h10",
  news: "M3 18V5h14v13a2 2 0 0 0 4 0V8h-4M3 18a2 2 0 0 0 2 2h14M7 10h6M7 14h4",
} as const;

export type HomeIcon = keyof typeof paths;

/** Provide a decorative inline icon before hydration in either theme. */
export function homeIcon(name: HomeIcon): TemplateResult {
  return html`
    <svg class="app-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="${paths[name]}"></path>
    </svg>
  `;
}
