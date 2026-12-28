/** Each index link and its destination share a single locally bundled icon. */
export const homeSections = {
  "work-wrap": { titleId: "work-title", label: "Work", icon: "lucide:layers" },
  "journey-wrap": { titleId: "journey-title", label: "Journey", icon: "lucide:route" },
  services: { titleId: "services-title", label: "Services", icon: "lucide:blocks" },
  skills: { titleId: "skills-title", label: "Skills", icon: "lucide:code-xml" },
  speaking: { titleId: "speaking-title", label: "Speaking", icon: "lucide:audio-lines" },
  blog: { titleId: "home-blog-title", label: "Blog", icon: "lucide:book-open" },
  dispatch: { titleId: "dispatch-title", label: "Dispatch", icon: "lucide:rss" },
  contact: { titleId: "contact-title", label: "Contact", icon: "lucide:send" },
} as const;
