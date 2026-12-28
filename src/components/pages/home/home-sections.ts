import type { HomeIcon } from "./home-icons.ts";

/** One drawing identifies each section in the index and inside its halftone. */
export const homeSections = {
  "work-wrap": { titleId: "work-title", label: "Work", icon: "briefcase" },
  "journey-wrap": { titleId: "journey-title", label: "Journey", icon: "clock" },
  services: { titleId: "services-title", label: "Services", icon: "browser" },
  skills: { titleId: "skills-title", label: "Skills", icon: "code" },
  speaking: { titleId: "speaking-title", label: "Speaking", icon: "microphone" },
  blog: { titleId: "home-blog-title", label: "Blog", icon: "article" },
  dispatch: { titleId: "dispatch-title", label: "Dispatch", icon: "news" },
  contact: { titleId: "contact-title", label: "Contact", icon: "mail" },
} as const satisfies Record<string, { titleId: string; label: string; icon: HomeIcon }>;
