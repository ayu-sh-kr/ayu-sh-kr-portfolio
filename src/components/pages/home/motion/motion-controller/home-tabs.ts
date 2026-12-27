/** Pair controls with existing, server-rendered content after every section has connected. */
export function connectHomeTabs(root: HTMLElement): () => void {
  const cleanups: (() => void)[] = [];
  const lists = root.querySelectorAll<HTMLElement>("[data-home-tabs]");
  const activate = new Map<HTMLElement, () => void>();

  for (const list of lists) {
    const tabs = [...list.querySelectorAll<HTMLButtonElement>("button[aria-controls]")];
    const panels = tabs.map(tab => document.getElementById(tab.getAttribute("aria-controls")!));
    if (!tabs.length || panels.some(panel => !panel || !root.contains(panel))) continue;

    /** Keep exactly one tab in the keyboard sequence, including after a fragment change. */
    const select = (index: number) => {
      tabs.forEach((tab, position) => {
        const selected = position === index;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
        panels[position]!.hidden = !selected;
      });
    };

    /** Arrow keys cycle within this list. Tab always leaves the control. */
    const navigate = (event: KeyboardEvent) => {
      const current = tabs.indexOf(event.target as HTMLButtonElement);
      if (current < 0 || event.metaKey || event.altKey || event.ctrlKey) return;
      let next: number;
      switch (event.key) {
        case "ArrowLeft":
        case "ArrowUp": next = (current + tabs.length - 1) % tabs.length; break;
        case "ArrowRight":
        case "ArrowDown": next = (current + 1) % tabs.length; break;
        case "Home": next = 0; break;
        case "End": next = tabs.length - 1; break;
        default: return;
      }
      event.preventDefault();
      select(next);
      tabs[next].focus();
    };

    list.setAttribute("role", "tablist");
    tabs.forEach((tab, position) => {
      const panel = panels[position]!;
      tab.id = `tab-${panel.id}`;
      tab.setAttribute("role", "tab");
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tab.id);
      panel.tabIndex = 0;
      const show = () => select(position);
      activate.set(panel, show);
      tab.addEventListener("click", show);
      cleanups.push(() => {
        tab.removeEventListener("click", show);
        panel.hidden = false;
      });
    });
    select(list.hasAttribute("data-latest") ? tabs.length - 1 : 0);
    list.setAttribute("data-ready", "");
    list.addEventListener("keydown", navigate);
    cleanups.push(() => {
      list.removeAttribute("data-ready");
      list.removeEventListener("keydown", navigate);
    });
  }

  /** Reveal both the parent section and any nested chapter before aligning an incoming link. */
  const followFragment = () => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target || !root.contains(target)) return;
    for (const [panel, show] of activate) {
      if (panel.contains(target)) show();
    }
    const group = target.closest<HTMLElement>(".home-group, #journey-wrap");
    if (group) group.scrollIntoView({ behavior: "instant" });
    else if (initial) target.scrollIntoView({ behavior: "instant" });
  };

  let initial = true;
  const frame = requestAnimationFrame(() => {
    followFragment();
    initial = false;
  });
  window.addEventListener("hashchange", followFragment);

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("hashchange", followFragment);
    cleanups.forEach(release => release());
  };
}
