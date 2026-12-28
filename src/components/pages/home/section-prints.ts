import { animateHalftone } from "./animate-halftone.ts";

/** Keep the centre clear for the section's inline icon, even at the widest point of a wave. */
function printRing(canvas: HTMLCanvasElement, offset: number): () => void {
  const { width, height } = canvas;
  const columns = 48;
  const pitch = width / columns;
  const dots: { x: number; y: number; ring: number; wave: number }[] = [];
  for (let col = 0; col < columns; col++) {
    for (let row = 0; row < height / pitch; row++) {
      const x = pitch * (col + 0.5);
      const y = pitch * (row + 0.25 + (col % 2) / 2);
      const u = (2 * x - width) / height;
      const v = 2 * y / height - 1;
      const distance = Math.hypot(u, v);
      if (distance < 0.42 || distance > 1) continue;
      const ring = Math.exp(-58 * (distance - 0.69) ** 2);
      const wave = 3.4 * u + 2.4 * v + offset;
      dots.push({ x, y, ring, wave });
    }
  }

  return animateHalftone(canvas, (context, phase, draw) => {
    context.clearRect(0, 0, width, height);
    context.beginPath();
    for (const { x, y, ring, wave } of dots) {
      const ink = 0.34 + 0.1 * Math.sin(wave + phase * 1.5);
      draw(x, y, pitch * ink * ring);
    }
    context.fill();
  });
}

/** Give each section a different starting point in the same continuous wave. */
export function startSectionPrints(root: HTMLElement): () => void {
  if (typeof IntersectionObserver === "undefined") return () => {};
  const prints = root.querySelectorAll<HTMLCanvasElement>("canvas[data-print]");
  const cleanups = Array.from(prints, (canvas, index) => printRing(canvas, index * 2 * Math.PI / prints.length));
  return () => cleanups.forEach(stop => stop());
}
