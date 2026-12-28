import { html, type TemplateResult } from "@ayu-sh-kr/dota-wrap/rendering";

/** Section headings, index entries and project links share drawings on a 24-unit grid. */
const paths = {
  code: "M7.5 6.5 3 11q-1 1 0 2l4.5 4.5M16.5 6.5 21 11q1 1 0 2l-4.5 4.5M14 4l-4 16",
  moon: "M20.5 15.1A8.5 8.5 0 0 1 8.9 3.5 8.5 8.5 0 1 0 20.5 15.1ZM17 3.5v5M14.5 6h5",
  heart: "M12 20 4.5 12.5A5 5 0 0 1 12 5.9a5 5 0 0 1 7.5 6.6Z",
  ai: "M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM12 5V3M12 21v-2M5 12H3M21 12h-2M6.5 6.5 5 5M19 19l-1.5-1.5M17.5 6.5 19 5M5 19l1.5-1.5",
  browser: "M7 4.5h10q4 0 4 4v7q0 4-4 4H7q-4 0-4-4v-7q0-4 4-4ZM3 9.5h18",
  mail: "M7 5h10q4 0 4 4v6q0 4-4 4H7q-4 0-4-4V9q0-4 4-4ZM3.5 7.5l6.8 4.8q1.7 1.2 3.4 0l6.8-4.8",
  briefcase: "M8 7V6q0-2.5 2.5-2.5h3Q16 3.5 16 6v1M7 7h10q4 0 4 4v5q0 4-4 4H7q-4 0-4-4v-5q0-4 4-4ZM3 11q9 5 18 0M12 13.5V15",
  clock: "M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 1 0 0-19ZM12 6.5v5q0 .5 .5 .8l3 1.7",
  microphone: "M8.5 6.5a3.5 3.5 0 0 1 7 0v4a3.5 3.5 0 0 1-7 0ZM5 10.5a7 7 0 0 0 14 0M12 17.5V21M9 21h6",
  article: "M4 7h16M4 12h16M4 17h10",
  news: "M19 20H7q-4 0-4-4V7q0-3 3-3h8q3 0 3 3v11a2 2 0 0 0 4 0v-7q0-2-2-2h-2M7 9h6M7 13h4",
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
