import { afterEach, expect, it, vi } from "vitest";
import { startSectionPrints } from "@app/components/pages/home/section-prints.ts";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("releases pending section icons when navigation leaves the homepage before they load", () => {
  const root = document.createElement("main");
  const canvas = document.createElement("canvas");
  canvas.dataset.print = "lucide:layers";
  root.append(canvas);
  const image = document.createElement("img");
  vi.stubGlobal("Image", class {
    constructor() { return image; }
  });
  vi.stubGlobal("IntersectionObserver", class {});

  const stop = startSectionPrints(root);
  expect(image.getAttribute("src")).toBe("/assets/icons/lucide:layers.svg");
  expect(image.onload).toBeTypeOf("function");
  stop();
  expect(image.onload).toBeNull();
  expect(canvas.hasAttribute("data-painted")).toBe(false);
});
