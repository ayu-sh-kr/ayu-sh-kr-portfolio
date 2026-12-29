import {afterEach, expect, it, vi} from "vitest";
import {initializeGoogleAnalytics} from "./google-analytics.ts";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function bootstrap(url: string, state: DocumentReadyState = "complete") {
  const browser = {location: new URL(url), dataLayer: [] as IArguments[], addEventListener: vi.fn()};
  vi.stubGlobal("window", browser);
  vi.spyOn(document, "readyState", "get").mockReturnValue(state);
  const append = vi.spyOn(document.head, "appendChild").mockImplementation(node => node);
  initializeGoogleAnalytics();
  return {browser, append};
}

it.each(["preview.vercel.app", "127.0.0.1", "ayu-sh-kr.com.example.org"])("ignores %s", host => {
  const {browser, append} = bootstrap(`https://${host}/`);
  expect(browser.dataLayer).toHaveLength(0);
  expect(browser.addEventListener).not.toHaveBeenCalled();
  expect(append).not.toHaveBeenCalled();
});

it("loads once after page load and keeps the initial campaign free of private values", () => {
  const origin = "https://www.ayu-sh-kr.com";
  const {browser, append} = bootstrap(origin + "/?utm_source=linkedin&utm_campaign=portfolio_bio&token=secret", "loading");
  initializeGoogleAnalytics();
  expect(browser.dataLayer).toHaveLength(2);
  expect(browser.dataLayer[1][2]).toMatchObject({
    campaign_source: "linkedin", campaign_medium: "social", campaign_name: "portfolio_bio",
    page_location: origin + "/", send_page_view: false, client_storage: "none",
  });
  expect(append).not.toHaveBeenCalled();
  expect(browser.addEventListener).toHaveBeenCalledExactlyOnceWith("load", expect.any(Function), {once: true});
  browser.addEventListener.mock.calls[0][1]();
  expect(append).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({
    src: "https://www.googletagmanager.com/gtag/js?id=G-G8LHZYKN4P",
  }));
});

it("starts on a loaded page without forwarding unapproved campaigns or fragments", () => {
  const {browser, append} = bootstrap("https://ayu-sh-kr.com/subscription/verify?utm_source=github&utm_campaign=secret#secret");
  expect(append).toHaveBeenCalledTimes(1);
  expect(browser.dataLayer[1][2]).not.toHaveProperty("campaign_source");
  expect(JSON.stringify(browser.dataLayer)).not.toContain("secret");
});

it.each([
  ["https://ayu-sh-kr.com/subscription/verify?t=secret&e=private#secret", "https://ayu-sh-kr.com"],
  ["https://user:secret@example.org/private", "https://example.org"],
  ["data:text/plain,secret", ""],
  ["invalid", ""],
  ["", ""],
])("limits referrer %s to its web origin", (referrer, origin) => {
  vi.spyOn(document, "referrer", "get").mockReturnValue(referrer);
  const {browser} = bootstrap("https://ayu-sh-kr.com/");
  expect(browser.dataLayer[1][2]).toHaveProperty("page_referrer", origin);
  expect(JSON.stringify(browser.dataLayer)).not.toContain("secret");
});
