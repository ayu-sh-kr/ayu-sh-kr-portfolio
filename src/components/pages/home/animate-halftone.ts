/**
 * Keep the CSS print in place until canvas is available. Repaint on theme
 * switches even when motion is disabled, and stop work outside the viewport.
 * The owner calls the returned cleanup when the hero disconnects.
 */
export function animateHalftone(
  canvas: HTMLCanvasElement,
  paint: (context: CanvasRenderingContext2D, phase: number) => void,
): () => void {
  const context = canvas.getContext("2d");
  if (!context) return () => {};

  const still = window.matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)");
  let visible = false;
  let frame: number | undefined;
  let lastPaint = 0;
  let phase = 0;

  /** Use the resolved semantic ink, including the document's active color scheme. */
  const refreshInk = () => {
    context.fillStyle = getComputedStyle(canvas).color;
    paint(context, phase);
  };

  /** Limit repaints to 24 fps. A paused tab resumes at its last wave position. */
  const tick = (now: number) => {
    const elapsed = now - lastPaint;
    if (elapsed >= 1000 / 24) {
      phase += Math.min(elapsed, 100) / 1300;
      paint(context, phase);
      lastPaint = now;
    }
    frame = requestAnimationFrame(tick);
  };

  /** Share one frame loop between viewport and accessibility changes. */
  const sync = () => {
    if (frame !== undefined) cancelAnimationFrame(frame);
    frame = visible && !still.matches ? requestAnimationFrame(tick) : undefined;
  };

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  refreshInk();
  canvas.setAttribute("data-painted", "");
  observer.observe(canvas);
  still.addEventListener("change", sync);
  window.addEventListener("themeChange", refreshInk);

  return () => {
    observer.disconnect();
    still.removeEventListener("change", sync);
    window.removeEventListener("themeChange", refreshInk);
    if (frame !== undefined) cancelAnimationFrame(frame);
  };
}
