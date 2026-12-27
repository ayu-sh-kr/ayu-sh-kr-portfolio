import { animateHalftone } from "../../animate-halftone.ts";

/** Each study returns ink coverage at a point on the same normalized print screen. */
type Study = (x: number, y: number, phase: number) => number;

/** Three separated planes with a moving highlight on each edge. */
const layers: Study = (x, y, phase) => {
  const gap = 0.32 + Math.sin(phase) * 0.045;
  for (let layer = -1; layer <= 1; layer++) {
    const slope = (y - gap * layer) / 0.49;
    const edge = Math.abs(x) + Math.abs(slope);
    if (edge < 1.1) {
      if (edge >= 1) return 0;
      return 0.59 - 0.25 * slope + 0.18 * Math.sin(x * 4 + phase + layer);
    }
  }
  return 0;
};

/** Shade a sphere with a light moving across its visible hemisphere. */
function sphere(x: number, y: number, phase: number): number {
  const depth = 1 - x * x - y * y;
  if (depth <= 0) return 0;
  return 0.54 + 0.35 * Math.sqrt(depth) + 0.28 * x + 0.32 * y + 0.12 * Math.sin(phase + 3 * x);
}

/** The near half of the orbital ring passes in front of the globe. */
const orbit: Study = (x, y, phase) => {
  const angle = -0.36 + Math.sin(phase) * 0.1;
  const u = x * Math.cos(angle) + y * Math.sin(angle);
  const v = y * Math.cos(angle) - x * Math.sin(angle);
  const globe = sphere(x / 0.66, y / 0.66, phase);
  const radius = Math.sqrt(u * u + 16 * v * v);
  if (v < 0 && globe) return globe;
  if (radius > 0.7 && radius < 1.12) return 0.92;
  return radius > 0.52 && radius <= 0.7 ? 0 : globe;
};

/** A pair of intersecting fields leaves a lighter lens between them. */
const pair: Study = (x, y, phase) => {
  const offset = 0.4 + Math.sin(phase) * 0.07;
  const left = sphere((x + offset) / 0.59, (y - 0.14) / 0.59, phase);
  const right = sphere((x - offset) / 0.59, (y + 0.14) / 0.59, phase);
  return Math.abs(left - right);
};

/** A continuous feedback loop, lit from the side. */
const loop: Study = (x, y, phase) => {
  const angle = Math.atan2(y, x);
  const radius = Math.sqrt(x * x + y * y);
  const ring = (radius - 0.61 - 0.1 * Math.cos(angle * 3 + phase)) / 0.3;
  if (Math.abs(ring) > 1) return 0;
  return 0.49 + 0.27 * Math.sqrt(1 - ring * ring) + 0.23 * Math.cos(angle * 2 + phase + ring);
};

/** Fold a printed sheet along a traveling wave. */
const sheet: Study = (x, y, phase) => {
  const fold = x * 4.5 + phase - y * 0.5;
  if (Math.abs(x) > 0.95 || Math.abs(y - 0.23 * Math.sin(fold)) > 0.55) return 0;
  return 0.61 + 0.34 * Math.cos(fold);
};

/** A paper plane pointing up and to the right. */
const plane: Study = (x, y, phase) => {
  const u = 0.92 - x;
  const v = y + 0.8 - Math.sin(phase) * 0.06;
  if (u < 0 || v < 0.35 * u || v > u * 2.9) return 0;
  if (v < 0.84 * u && v < 1.33 - u * 0.34) return 0.48 + 0.26 * u;
  if (v > u && u < 1.35 - v * 0.43) return 0.86 - 0.28 * u;
  return 0;
};

const studies: Record<string, Study> = {
  "Dota Wrap": layers,
  "Astrology API": orbit,
  Sacrena: pair,
  "Production AI agents": loop,
  Webingo: sheet,
  "Work with me": plane,
};

/** Use one canvas for all projects. A closed list keeps the last print in view. */
export function startProjectPrints(section: HTMLElement): () => void {
  const canvas = section.querySelector("canvas");
  if (!canvas || typeof IntersectionObserver === "undefined") return () => {};
  let stop: (() => void) | undefined;
  const compact = window.matchMedia("(max-width: 51.999rem)");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeTitle = "";

  /** Repaint even when reduced motion disables the frame loop. */
  const selectPrint = () => {
    const title = section.querySelector("details[open] h3")?.textContent?.trim();
    if (!title || title === activeTitle) return;
    const previous = studies[activeTitle];
    activeTitle = title;
    const study = studies[title] ?? layers;
    stop?.();
    stop = animateHalftone(canvas, (context, phase) => {
      const { width, height } = canvas;
      // Coarser screens keep the small mobile illustration from aliasing.
      const columns = compact.matches ? 36 : 86;
      const pitch = width / columns;
      const rows = Math.round(height / pitch);
      context.clearRect(0, 0, width, height);
      context.beginPath();
      for (let row = 0; row < rows; row++) {
        const y = pitch * (row + 0.5);
        for (let column = 0; column < columns; column++) {
          const x = pitch * (column + (row % 2) / 2);
          const u = (2 * x - width) / height;
          const v = 2 * y / height - 1;
          let shade = study(u, v, phase);
          // Hand the dot field to the next project from left to right.
          if (previous && !still.matches && phase < 0.4) {
            const mix = Math.min(1, Math.max(0, phase * 5 - x / width));
            shade = shade * mix + previous(u, v, phase) * (1 - mix);
          }
          if (shade <= 0) continue;
          const radius = pitch * 0.47 * Math.min(1, shade);
          context.moveTo(x + radius, y);
          context.arc(x, y, radius, 0, Math.PI * 2);
        }
      }
      context.fill();
    });
  };

  selectPrint();
  section.addEventListener("toggle", selectPrint, true);
  return () => {
    section.removeEventListener("toggle", selectPrint, true);
    stop?.();
  };
}
