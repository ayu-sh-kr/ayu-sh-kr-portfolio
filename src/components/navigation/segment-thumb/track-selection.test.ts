import {expect, it} from "vitest";
import {trackSelection} from "./track-selection.ts";

function fixture(options: string) {
  const control = document.createElement("div");
  control.innerHTML = `<span></span>${options}`;
  const thumb = control.querySelector("span")!;
  const choices = control.querySelectorAll<HTMLElement>("label, button");
  for (const [index, choice] of choices.entries()) {
    Object.defineProperties(choice, {
      offsetLeft: {value: index ? 90 : 4},
      offsetWidth: {value: index ? 74 : 86},
    });
  }
  const release = trackSelection(control, thumb);
  return {control, thumb, choices, release};
}

it("moves the same thumb on a radio change and stops tracking after disconnect", async () => {
  const {control, thumb, release} = fixture(`
    <input type="radio" name="time" checked><label>09:29</label>
    <input type="radio" name="time"><label>09:45</label>`);
  const [first, second] = control.querySelectorAll("input");
  expect(thumb.style.transform).toBe("translateX(4px)");
  first.checked = false;
  second.checked = true;
  second.dispatchEvent(new Event("change", {bubbles: true}));
  await new Promise(requestAnimationFrame);
  expect(thumb.style.transform).toBe("translateX(90px)");
  release();
  first.checked = true;
  first.dispatchEvent(new Event("change", {bubbles: true}));
  await new Promise(requestAnimationFrame);
  expect(thumb.style.transform).toBe("translateX(90px)");
});

it("follows the active pricing tab and adapts to its width", async () => {
  const {choices, thumb, release} = fixture(`
    <button aria-selected="true">A build</button>
    <button aria-selected="false">A talk</button>`);
  expect(thumb.style.width).toBe("86px");
  choices[0].setAttribute("aria-selected", "false");
  choices[1].setAttribute("aria-selected", "true");
  await expect.poll(() => thumb.style.width).toBe("74px");
  expect(thumb.style.transform).toBe("translateX(90px)");
  release();
});
