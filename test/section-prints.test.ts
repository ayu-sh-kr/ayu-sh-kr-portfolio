import { afterEach, expect, it, vi } from "vitest";
import { startSectionPrints } from "@app/components/pages/home/section-prints.ts";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("paints around the inline drawing and releases the print when leaving the page", () => {
  const root = document.createElement("main");
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 480;
  canvas.dataset.print = "clock";
  root.append(canvas);
  const arc = vi.fn();
  const context = { arc, beginPath() {}, fill() {}, clearRect() {}, moveTo() {} };
  vi.spyOn(canvas, "getContext").mockReturnValue(context as unknown as CanvasRenderingContext2D);
  const preference = Object.assign(new EventTarget(), { matches: true });
  vi.spyOn(window, "matchMedia").mockReturnValue(preference as MediaQueryList);
  const disconnect = vi.fn();
  vi.stubGlobal("IntersectionObserver", class {
    observe() {}
    disconnect = disconnect;
  });

  const stop = startSectionPrints(root);
  expect(arc).toHaveBeenCalled();
  const clearRadius = canvas.height / 5;
  expect(arc.mock.calls.every(([x, y, radius]) =>
    Math.hypot(x - canvas.width / 2, y - canvas.height / 2) - radius > clearRadius
  )).toBe(true);
  stop();
  expect(disconnect).toHaveBeenCalledOnce();
});
