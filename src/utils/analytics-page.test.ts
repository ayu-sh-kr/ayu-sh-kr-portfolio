import {expect, it} from "vitest";
import {getAnalyticsPage} from "./analytics-page.utils.ts";

it.each([
  ["/", "home"], ["/pricing/", "pricing"], ["/blog/", "blog"],
  ["/news/2/", "news"], ["/showcase/", "showcase"], ["/events/", "events"],
  ["/events/archive/", "event_archive"], ["/design/color/", "design"],
  ["/card/about-me/", "cards"], ["/cards/showcase", "cards"],
  ["/subscription/verify/", "subscription"], ["/unknown", "error"],
])("groups %s without a content slug", (path, page) => {
  expect(getAnalyticsPage(path)).toEqual({page});
});

it("keeps a public event slug across canonical redirects", () => {
  for (const path of ["/events/example", "/events/example/"]) {
    expect(getAnalyticsPage(path)).toEqual({page: "event_article", slug: "example"});
  }
});
