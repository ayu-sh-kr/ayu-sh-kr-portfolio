import {afterEach, expect, it, vi} from "vitest";
import {SubscriptionService} from "@app/service/subscription.service.ts";
import {publishAnalyticsEvent} from "@app/utils/analytics.utils.ts";
import {SubscriptionVerifyComponent} from "./subscription-verify.component.ts";

vi.mock("@app/utils/analytics.utils.ts", () => ({publishAnalyticsEvent: vi.fn()}));
customElements.define("test-subscription-verify", SubscriptionVerifyComponent);

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.clearAllMocks();
  window.history.replaceState(null, "", "/");
  document.head.querySelector('meta[name="robots"]')?.remove();
  document.title = "";
});

it.each([
  [200, "VERIFIED", 1],
  [200, "PENDING", 0],
  [410, "EXPIRED", 0],
  [500, "VERIFIED", 0],
] as const)("handles %i %s without reporting token or email", async (status, result, count) => {
  vi.useFakeTimers();
  window.history.replaceState(null, "", "/subscription/verify?t=private&e=reader@example.org");
  const confirm = vi.spyOn(SubscriptionService.prototype, "confirm").mockResolvedValue({status, data: {status: result}});
  const component = new SubscriptionVerifyComponent();
  component.initialize();
  component.retry();
  await vi.runAllTimersAsync();

  expect(confirm).toHaveBeenCalledTimes(1);
  expect(publishAnalyticsEvent).toHaveBeenCalledTimes(count);
  if (count) {
    expect(publishAnalyticsEvent).toHaveBeenCalledWith({
      eventName: "subscription_confirmed", params: {form_name: "blog_subscription"},
    });
  }
});
