/**
 * Vary the radius of dots on a fixed, staggered print screen. The wave travels
 * through the pattern without moving the portrait or the centers of the dots.
 */
function paintHalftone(context: CanvasRenderingContext2D, phase: number): void {
  const size = context.canvas.width;
  const rows = 54;
  const pitch = size / rows;
  const radius = size / 2;
  context.clearRect(0, 0, size, size);
  context.beginPath();

  for (let row = 0; row < rows; row++) {
    const y = (row + 0.5) * pitch;
    const dy = (y - radius) / radius;
    const bend = 0.24 * Math.sin(4.5 * dy + phase);
    for (let column = 0; column < rows; column++) {
      const x = (column + (row % 2) / 2) * pitch;
      const dx = (x - radius) / radius;
      const edge = 1 - dx * dx - dy * dy;
      if (edge <= 0) continue;

      const wave = Math.sin(9 * (dx + bend) + 5 * dy - phase);
      const tone = Math.min(1, edge * 2.5) * (0.28 + 0.16 * wave);
      const dot = pitch * tone;
      context.moveTo(x + dot, y);
      context.arc(x, y, dot, 0, Math.PI * 2);
    }
  }
  context.fill();
}

/**
 * Keep the CSS print in place until canvas is available. Repaint on theme
 * switches even when motion is disabled, and stop work outside the viewport.
 * The owner calls the returned cleanup when the hero disconnects.
 */
export function startPortraitHalftone(canvas: HTMLCanvasElement): () => void {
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
    paintHalftone(context, phase);
  };

  /** Limit repaints to 24 fps. A paused tab resumes at its last wave position. */
  const tick = (now: number) => {
    const elapsed = now - lastPaint;
    if (elapsed >= 1000 / 24) {
      phase += Math.min(elapsed, 100) / 1300;
      paintHalftone(context, phase);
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
