/** Mark the current section when the index opens without listening to scroll events. */
export function connectSectionIndex(root: HTMLElement): () => void {
  const panel = root.querySelector<HTMLElement>("#section-index");
  if (!panel || typeof panel.hidePopover !== "function") return () => {};

  const links = panel.querySelectorAll<HTMLAnchorElement>("a[href]");
  const update = () => {
    if (!panel.matches(":popover-open")) return;
    let current: HTMLAnchorElement | undefined;
    for (const link of links) {
      link.removeAttribute("aria-current");
      const target = document.getElementById(link.hash.slice(1));
      if (!target) continue;
      if (target.getBoundingClientRect().top <= window.innerHeight / 3) current = link;
    }
    current?.setAttribute("aria-current", "location");
  };
  const closeOnLink = (event: MouseEvent) => {
    if (event.target instanceof Element && event.target.closest("a")) panel.hidePopover();
  };

  panel.addEventListener("toggle", update);
  panel.addEventListener("click", closeOnLink);
  return () => {
    panel.removeEventListener("toggle", update);
    panel.removeEventListener("click", closeOnLink);
  };
}
