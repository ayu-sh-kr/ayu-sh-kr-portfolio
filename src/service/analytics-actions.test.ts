import {afterEach, expect, it, vi} from "vitest";
import {PortfolioContactComponent} from "@app/components/pages/home/contact/about-contact-section/about-contact-section.component.ts";
import {PricingContactComponent} from "@app/components/pages/pricing/contact/pricing-contact/pricing-contact.component.ts";
import {ShowcaseCtaComponent} from "@app/components/pages/showcase/index/support/showcase-cta/showcase-cta.component.ts";
import {publishAnalyticsEvent} from "@app/utils/analytics.utils.ts";

vi.mock("@app/utils/analytics.utils.ts", () => ({publishAnalyticsEvent: vi.fn()}));
afterEach(() => vi.clearAllMocks());

function nestedClick(attribute: string, value: string, handler: (event: Event) => void) {
  const link = document.createElement("a");
  link.setAttribute(attribute, value);
  const icon = document.createElement("span");
  link.append(icon);
  link.addEventListener("click", handler);
  icon.click();
}

it.each([
  [PortfolioContactComponent.prototype, "resume", "home_contact"],
  [PricingContactComponent.prototype, "call", "pricing_contact"],
] as const)("reports contact method and placement from nested elements", (component, method, surface) => {
  nestedClick("data-analytics-contact", method, event => component.trackContactClick(event));
  expect(publishAnalyticsEvent).toHaveBeenCalledExactlyOnceWith({eventName: "contact_click", params: {method, surface}});
});

it("accepts only authored showcase actions", () => {
  for (const value of ["unknown", "pricing"]) {
    nestedClick("data-analytics-cta", value, event => ShowcaseCtaComponent.prototype.trackCtaClick(event));
  }
  expect(publishAnalyticsEvent).toHaveBeenCalledExactlyOnceWith({
    eventName: "cta_click", params: {action: "pricing", surface: "showcase_cta"},
  });
});
