import { animateHalftone, type DrawDot } from "../../animate-halftone.ts";

/**
 * Two slowly moving crests on a fixed print screen. The outer envelope fades
 * to paper before the dots can reach the edge of the portrait frame.
 */
function paintHalftone(context: CanvasRenderingContext2D, phase: number, draw: DrawDot): void {
  const size = context.canvas.width;
  const rows = 64;
  const pitch = size / rows;
  context.clearRect(0, 0, size, size);
  context.beginPath();

  for (let column = 0; column < rows; column++) {
    const x = (column + 0.5) * pitch;
    const u = 2 * x / size - 1;
    const crest = 0.38 * Math.sin(3.6 * u + phase) - 0.28 * u;
    const fold = 0.26 * Math.cos(4.8 * u - phase * 0.8);
    for (let row = 0; row < rows; row++) {
      const y = (row + (column % 2) / 2) * pitch;
      const v = 2 * y / size - 1;
      const edge = 1 - u * u - v * v;
      if (edge <= 0) continue;

      const front = Math.exp(-8 * (v - crest) ** 2);
      const back = Math.exp(-12 * (v + 0.48 + fold) ** 2);
      const tone = 0.06 + 0.34 * front + 0.23 * back;
      const dot = pitch * Math.min(0.46, tone) * Math.min(1, edge * 3);
      draw(x, y, dot);
    }
  }
  context.fill();
}

/** Keep a single active wave while the portrait is visible. */
export function startPortraitHalftone(canvas: HTMLCanvasElement): () => void {
  return animateHalftone(canvas, paintHalftone, canvas.parentElement ?? canvas);
}
