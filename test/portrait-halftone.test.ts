import { afterEach, expect, it, vi } from "vitest";
import { startPortraitHalftone } from "@app/components/pages/home/hero/hero-section/portrait-halftone.ts";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("paints the portrait once, runs only in view with motion enabled and releases the frame on navigation", () => {
  const canvas = document.createElement("canvas");
  const fill = vi.fn();
  const arc = vi.fn();
  const context = { canvas, fill, arc, clearRect() {}, beginPath() {}, moveTo() {} };
  vi.spyOn(canvas, "getContext").mockReturnValue(context as unknown as CanvasRenderingContext2D);

  const preference = Object.assign(new EventTarget(), { matches: true });
  vi.spyOn(window, "matchMedia").mockReturnValue(preference as MediaQueryList);
  const disconnect = vi.fn();
  let setVisible: (visible: boolean) => void;
  vi.stubGlobal("IntersectionObserver", class {
    constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
      setVisible = (visible) => callback([{ isIntersecting: visible }]);
    }
    observe() {}
    disconnect = disconnect;
  });
  const request = vi.fn().mockReturnValueOnce(1).mockReturnValueOnce(2).mockReturnValueOnce(3);
  const cancel = vi.fn();
  vi.stubGlobal("requestAnimationFrame", request);
  vi.stubGlobal("cancelAnimationFrame", cancel);

  const cleanup = startPortraitHalftone(canvas);
  setVisible!(true);
  expect(request).not.toHaveBeenCalled();
  expect(fill).toHaveBeenCalledTimes(1);
  window.dispatchEvent(new Event("themeChange"));
  expect(fill).toHaveBeenCalledTimes(2);

  preference.matches = false;
  preference.dispatchEvent(new Event("change"));
  const initialDot = arc.mock.calls[0];
  const { width, height } = canvas;
  expect(arc.mock.calls.every(([x, y]) => Math.hypot(x - width / 2, y - height / 2) < height / 2)).toBe(true);
  arc.mockClear();
  request.mock.calls[0][0](100);
  expect(arc.mock.calls[0].slice(0, 2)).toEqual(initialDot.slice(0, 2));
  expect(arc.mock.calls[0][2]).not.toEqual(initialDot[2]);

  setVisible!(false);
  expect(cancel).toHaveBeenCalledWith(2);
  setVisible!(true);
  cleanup();
  expect(cancel).toHaveBeenCalledWith(3);
  expect(disconnect).toHaveBeenCalledOnce();
  window.dispatchEvent(new Event("themeChange"));
  expect(fill).toHaveBeenCalledTimes(3);
});
