import { animateHalftone, type DrawDot } from "../../animate-halftone.ts";

/** Fade the two moving waves to a circle around the portrait. */
function paintHalftone(context: CanvasRenderingContext2D, phase: number, draw: DrawDot): void {
  const { width, height } = context.canvas;
  const columns = 80;
  const pitch = width / columns;
  const rows = Math.floor(height / pitch);
  context.clearRect(0, 0, width, height);
  context.beginPath();

  for (let column = 0; column < columns; column++) {
    const x = (column + 0.5) * pitch;
    const u = 2 * x / width - 1;
    const crest = 0.32 * Math.sin(4.2 * u + phase + 0.9) - 0.28 * u;
    const fold = 0.32 * Math.sin(5 * u - 2.64 - phase * 0.6) + 0.16;
    for (let row = 0; row < rows; row++) {
      const y = (row + 0.25 + (column % 2) / 2) * pitch;
      const v = 2 * y / height - 1;
      const distanceSquared = (u * width / height) ** 2 + v * v;
      if (distanceSquared >= 1) continue;
      const edge = Math.min(1, (1 - distanceSquared) * 2.4);
      const front = Math.exp(-15 * (v - crest) ** 2);
      const back = Math.exp(-18 * (v - fold) ** 2);
      const tone = 0.31 * front + 0.23 * back + 0.1;
      draw(x, y, pitch * Math.min(0.47, tone) * edge);
    }
  }
  context.fill();
}

/** Let touches on the portrait reach the wave beneath it. */
export function startPortraitHalftone(canvas: HTMLCanvasElement): () => void {
  return animateHalftone(canvas, paintHalftone, canvas.parentElement ?? canvas);
}
