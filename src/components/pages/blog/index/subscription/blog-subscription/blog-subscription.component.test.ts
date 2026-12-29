import {expect, it} from "vitest";
import {actionButtonRegistry} from "@app/service/action-button-registry.service.ts";
import {BlogSubscriptionComponent} from "./blog-subscription.component.ts";

customElements.define("test-blog-subscription", BlogSubscriptionComponent);

it("hands subscription ownership to the new page before the previous route disconnects", () => {
  const previous = new BlogSubscriptionComponent();
  const next = new BlogSubscriptionComponent();
  next.innerHTML = '<input id="blog-email" type="email" required value="reader@example.org">';
  previous.onConnected();
  next.onConnected();
  previous.onDisconnected();
  expect(actionButtonRegistry.passesGuard("blog-subscription")).toBe(true);
  expect(actionButtonRegistry.getHandler("subscription.submit")).toBeDefined();
  next.onDisconnected();
  expect(actionButtonRegistry.getHandler("subscription.submit")).toBeUndefined();
});
