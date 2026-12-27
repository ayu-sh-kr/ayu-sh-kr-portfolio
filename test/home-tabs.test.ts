import { afterEach, expect, it, vi } from "vitest";
import { connectHomeTabs } from "@app/components/pages/home/motion/motion-controller/home-tabs.ts";

afterEach(() => {
  document.body.replaceChildren();
  window.history.replaceState(null, "", "/");
  vi.restoreAllMocks();
});

/** Render independent tab sets with one nested story to exercise deep links. */
function fixture() {
  const root = document.createElement("main");
  root.innerHTML = `
    <div class="home-group">
      <div data-home-tabs>
        <button aria-controls="posts">Posts</button>
        <button aria-controls="news">News</button>
      </div>
      <section id="posts">All posts</section>
      <section id="news">
        <div data-home-tabs>
          <button aria-controls="first">First</button>
          <button aria-controls="second">Second</button>
        </div>
        <article id="first">One</article>
        <article id="second">Two</article>
      </section>
    </div>
  `;
  document.body.append(root);
  return root;
}

it("keeps every panel in the static DOM and moves focus only within the active tab list", () => {
  const root = fixture();
  expect(root.querySelector("[hidden]")).toBeNull();
  const release = connectHomeTabs(root);
  const [posts, news, first, second] = root.querySelectorAll("button");
  expect(news.tabIndex).toBe(-1);
  posts.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true }));
  expect(document.activeElement).toBe(news);
  expect(news.getAttribute("aria-selected")).toBe("true");
  expect(root.querySelector("#posts")?.hasAttribute("hidden")).toBe(true);
  second.click();
  expect(first.getAttribute("aria-selected")).toBe("false");
  expect(news.getAttribute("aria-selected")).toBe("true");
  release();
  expect(root.querySelector("[hidden]")).toBeNull();
  posts.click();
  expect(root.querySelector("[hidden]")).toBeNull();
});

it("opens both parent and story panels for an incoming fragment", async () => {
  const root = fixture();
  window.history.replaceState(null, "", "/#second");
  const release = connectHomeTabs(root);
  await new Promise(requestAnimationFrame);
  expect(root.querySelector("#second")?.closest("[hidden]")).toBeNull();
  expect(root.querySelectorAll("[hidden]")).toHaveLength(2);
  expect(root.querySelector("#first")?.hasAttribute("hidden")).toBe(true);
  release();
});
