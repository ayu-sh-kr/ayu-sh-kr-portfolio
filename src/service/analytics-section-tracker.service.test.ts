import {afterEach, expect, it, vi} from "vitest";
import {publishAnalyticsEvent} from "@app/utils/analytics.utils.ts";
import {AnalyticsSectionTracker} from "./analytics-section-tracker.service.ts";

vi.mock("@app/utils/analytics.utils.ts", () => ({publishAnalyticsEvent: vi.fn()}));

afterEach(() => {
  document.body.innerHTML = "";
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

it("ignores stale callbacks and stops watching duplicate or unsupported sections", () => {
  const callbacks: Array<(entries: Partial<IntersectionObserverEntry>[]) => void> = [];
  const observe = vi.fn();
  const unobserve = vi.fn();
  vi.stubGlobal("IntersectionObserver", class {
    constructor(callback: typeof callbacks[number]) { callbacks.push(callback); }
    observe = observe;
    unobserve = unobserve;
    disconnect = vi.fn();
  });
  document.body.innerHTML = `<aside data-analytics-section="blog_article_coffee"></aside>
    <div data-analytics-section="blog_article_related"></div><div data-analytics-section="unknown"></div>`;
  const tracker = new AnalyticsSectionTracker();
  tracker.trackPage("/blog/first");
  tracker.trackPage("/blog/second");
  expect(observe).toHaveBeenCalledTimes(4);
  const entries = Array.from(document.body.children, target => ({target, isIntersecting: true}));
  callbacks[0](entries);
  expect(publishAnalyticsEvent).not.toHaveBeenCalled();
  callbacks[1](entries.slice(0, 2));
  expect(unobserve).toHaveBeenCalledTimes(2);
  expect(publishAnalyticsEvent).toHaveBeenCalledTimes(2);
  tracker.trackPage("/blog/second");
  expect(observe).toHaveBeenCalledTimes(4);
  tracker.disconnect();
});
