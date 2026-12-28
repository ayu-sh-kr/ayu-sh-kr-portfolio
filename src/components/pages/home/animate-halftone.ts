/** Place one dot in the current ink path, with an optional passing ripple. */
export type DrawDot = (x: number, y: number, radius: number) => void;

/**
 * Keep the CSS print in place until canvas is available. Repaint on theme
 * switches even when motion is disabled, and stop work outside the viewport.
 * The owner calls the returned cleanup when the hero disconnects.
 */
export function animateHalftone(
  canvas: HTMLCanvasElement,
  paint: (context: CanvasRenderingContext2D, phase: number, draw: DrawDot) => void,
  surface: HTMLElement = canvas,
): () => void {
  const context = canvas.getContext("2d");
  if (!context) return () => {};

  const still = window.matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)");
  let visible = false;
  let frame: number | undefined;
  let lastPaint = 0;
  let phase = 0;
  let ripple: { x: number; y: number; start: number } | undefined;

  /** Use print coordinates so a touch and a mouse produce the same wave at any scale. */
  const pulse = (event: PointerEvent) => {
    if (still.matches || !visible) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    ripple = {
      x: (event.clientX - rect.left) * canvas.width / rect.width,
      y: (event.clientY - rect.top) * canvas.height / rect.height,
      start: phase,
    };
  };

  /** Change ink coverage on a fixed lattice. The type and artwork never shift. */
  const draw: DrawDot = (x, y, radius) => {
    if (ripple) {
      const age = phase - ripple.start;
      const distance = Math.hypot(x - ripple.x, y - ripple.y) / canvas.width;
      const front = distance - age;
      const envelope = Math.exp(-45 * front * front) * (1 - age);
      radius *= 1 + 0.94 * envelope * Math.sin(35 * front);
    }
    context.moveTo(x + radius, y);
    context.arc(x, y, radius, 0, Math.PI * 2);
  };

  /** Use the resolved semantic ink, including the document's active color scheme. */
  const refreshInk = () => {
    context.fillStyle = getComputedStyle(canvas).color;
    paint(context, phase, draw);
  };

  /** Limit repaints to 24 fps. A paused tab resumes at its last wave position. */
  const tick = (now: number) => {
    const elapsed = now - lastPaint;
    if (elapsed >= 1000 / 24) {
      phase += Math.min(elapsed, 100) / 1300;
      if (ripple && phase - ripple.start >= 1) ripple = undefined;
      paint(context, phase, draw);
      lastPaint = now;
    }
    frame = requestAnimationFrame(tick);
  };

  /** Share one frame loop between viewport and accessibility changes. */
  const sync = () => {
    if (frame !== undefined) cancelAnimationFrame(frame);
    if (ripple && (!visible || still.matches)) {
      ripple = undefined;
      paint(context, phase, draw);
    }
    frame = visible && !still.matches ? requestAnimationFrame(tick) : undefined;
  };

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  refreshInk();
  canvas.setAttribute("data-painted", "");
  observer.observe(canvas);
  surface.addEventListener("pointerenter", pulse, { passive: true });
  surface.addEventListener("pointerdown", pulse, { passive: true });
  still.addEventListener("change", sync);
  window.addEventListener("themeChange", refreshInk);

  return () => {
    observer.disconnect();
    surface.removeEventListener("pointerenter", pulse);
    surface.removeEventListener("pointerdown", pulse);
    still.removeEventListener("change", sync);
    window.removeEventListener("themeChange", refreshInk);
    if (frame !== undefined) cancelAnimationFrame(frame);
  };
}
