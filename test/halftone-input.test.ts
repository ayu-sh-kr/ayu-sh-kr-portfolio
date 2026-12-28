import { afterEach, expect, it, vi } from "vitest";
import { animateHalftone } from "@app/components/pages/home/animate-halftone.ts";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("ripples around a pointer in print coordinates without capturing touch or bypassing reduced motion", () => {
  const canvas = document.createElement("canvas");
  canvas.width = 400;
  canvas.height = 300;
  vi.spyOn(canvas, "getBoundingClientRect").mockReturnValue({ left: 30, top: 0, width: 200, height: 150 } as DOMRect);
  const arc = vi.fn();
  const context = { arc, moveTo() {} };
  vi.spyOn(canvas, "getContext").mockReturnValue(context as unknown as CanvasRenderingContext2D);

  const preference = Object.assign(new EventTarget(), { matches: false });
  vi.spyOn(window, "matchMedia").mockReturnValue(preference as MediaQueryList);
  let tick: FrameRequestCallback;
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
    tick = callback;
    return 1;
  });
  vi.stubGlobal("cancelAnimationFrame", vi.fn());
  vi.stubGlobal("IntersectionObserver", class {
    constructor(private callback: (entries: { isIntersecting: boolean }[]) => void) {}
    observe() { this.callback([{ isIntersecting: true }]); }
    disconnect() {}
  });

  const stop = animateHalftone(canvas, (_, __, draw) => draw(200, 150, 4));
  const press = () => canvas.dispatchEvent(new MouseEvent("pointerdown", { clientX: 130, clientY: 75, cancelable: true }));
  expect(press()).toBe(true);
  tick!(60);
  expect(arc.mock.lastCall?.slice(0, 2)).toEqual([200, 150]);
  expect(arc.mock.lastCall?.[2]).toBeLessThan(4);
  for (let frame = 2; frame <= 25; frame++) tick!(frame * 60);
  expect(arc.mock.lastCall?.[2]).toBe(4);

  press();
  preference.matches = true;
  preference.dispatchEvent(new Event("change"));
  press();
  window.dispatchEvent(new Event("themeChange"));
  expect(arc.mock.lastCall?.[2]).toBe(4);
  stop();
});
