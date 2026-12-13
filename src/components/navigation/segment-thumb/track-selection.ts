/** Follow native radio changes and the pricing switch's selected tab, including after a resize. */
export function trackSelection(control: HTMLElement, thumb: HTMLElement): () => void {
  let frame = 0;
  function positionThumb(): void {
    frame = 0;
    const selected = control.querySelector<HTMLElement>('[aria-selected="true"], input:checked + label');
    if (!selected?.offsetWidth) return;

    thumb.style.width = `${selected.offsetWidth}px`;
    thumb.style.transform = `translateX(${selected.offsetLeft}px)`;
    thumb.setAttribute("data-ready", "");
  }

  function schedulePosition(): void {
    if (!frame) frame = requestAnimationFrame(positionThumb);
  }

  const resize = new ResizeObserver(schedulePosition);
  for (const option of control.querySelectorAll("button, label")) resize.observe(option);
  const selection = new MutationObserver(schedulePosition);
  selection.observe(control, {subtree: true, attributes: true, attributeFilter: ["aria-selected"]});
  control.addEventListener("change", schedulePosition);
  positionThumb();

  return () => {
    resize.disconnect();
    selection.disconnect();
    control.removeEventListener("change", schedulePosition);
    cancelAnimationFrame(frame);
  };
}
