import { animateHalftone } from "./animate-halftone.ts";

type PrintDot = { x: number; y: number; radius: number };

/** Sample each stroke once on the portrait's staggered grid. Only the ink varies per frame. */
function sampleIcon(image: HTMLImageElement, columns: number): PrintDot[] {
  const mask = document.createElement("canvas");
  mask.width = columns * 2;
  mask.height = columns * 1.5;
  const context = mask.getContext("2d");
  const dots: PrintDot[] = [];
  if (!context) return dots;

  // Feather the stroke edges before measuring each pair of pixels for a dot.
  const side = mask.height * 0.86;
  context.shadowBlur = side * 0.055;
  context.shadowColor = "currentColor";
  context.drawImage(image, (mask.width - side) / 2, (mask.height - side) / 2, side, side);
  const { data } = context.getImageData(0, 0, mask.width, mask.height);
  for (let col = 0; col < columns; col++) {
    for (let row = col % 2; row < mask.height; row += 2) {
      const offset = (row * mask.width + col * 2) * 4;
      const coverage = (data[offset + 3] + data[offset + 7]) / (2 * 255);
      if (coverage > 0.015) dots.push({ x: col + 0.5, y: row / 2 + 0.25, radius: Math.sqrt(coverage) });
    }
  }
  return dots;
}

/** Run a soft wave of ink along the original outline without moving the glyph. */
function printIcon(canvas: HTMLCanvasElement, image: HTMLImageElement): () => void {
  const { width, height } = canvas;
  const columns = 52;
  const pitch = width / columns;
  const dots = sampleIcon(image, columns);
  if (!dots.length) return () => {};
  return animateHalftone(canvas, (context, phase, draw) => {
    context.clearRect(0, 0, width, height);
    context.beginPath();
    for (const { x, y, radius } of dots) {
      const wave = Math.sin(x * 0.14 + y * 0.1 - phase * 1.65);
      const tone = 0.41 + 0.08 * wave;
      draw(x * pitch, y * pitch, pitch * tone * radius);
    }
    context.fill();
  });
}

/** Release both pending asset loads and visible animation frames on route change. */
export function startSectionPrints(root: HTMLElement): () => void {
  if (typeof IntersectionObserver === "undefined") return () => {};
  const cleanups: (() => void)[] = [];
  root.querySelectorAll<HTMLCanvasElement>("canvas[data-print]").forEach(canvas => {
    const image = new Image();
    let stop: (() => void) | undefined;
    image.onload = () => {
      stop = printIcon(canvas, image);
    };
    image.src = `${import.meta.env.BASE_URL}assets/icons/${canvas.dataset.print}.svg`;
    cleanups.push(() => {
      image.onload = null;
      stop?.();
    });
  });
  return () => cleanups.forEach(stop => stop());
}
