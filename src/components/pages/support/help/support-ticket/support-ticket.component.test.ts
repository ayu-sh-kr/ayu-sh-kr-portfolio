import {afterEach, expect, it, vi} from "vitest";
import {supportTicketService} from "@app/service/support-ticket/support-ticket.service.ts";
import {publishAnalyticsEvent} from "@app/utils/analytics.utils.ts";
import {SupportTicketComponent} from "./support-ticket.component.ts";

vi.mock("@app/utils/analytics.utils.ts", () => ({publishAnalyticsEvent: vi.fn()}));
customElements.define("test-support-ticket", SupportTicketComponent);

afterEach(() => {
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

function ticket() {
  const component = new SupportTicketComponent();
  component.innerHTML = `<form id="support-ticket"><div id="support-ticket-fields">
    <input id="support-name" value="Reader"><input id="support-email" type="email" value="reader@example.org">
    <textarea id="support-message">Help</textarea><button class="support-submit"></button>
  </div><div id="support-sent"><span id="support-sent-sub"></span></div></form>`;
  return component;
}

it("accepts one ticket until the visitor explicitly resets the form", async () => {
  const submit = vi.spyOn(supportTicketService, "submitTicket").mockResolvedValue({id: 1, status: "RECEIVED"});
  const component = ticket();
  await Promise.all([component.submitTicket(new Event("submit")), component.submitTicket(new Event("submit"))]);
  await component.submitTicket(new Event("submit"));
  expect(submit).toHaveBeenCalledTimes(1);
  expect(vi.mocked(publishAnalyticsEvent).mock.calls.map(([event]) => event.eventName)).toEqual(["form_submit", "form_success"]);
  component.resetTicket();
  await component.submitTicket(new Event("submit"));
  expect(submit).toHaveBeenCalledTimes(2);
});

it("unlocks a failed ticket for retry", async () => {
  const submit = vi.spyOn(supportTicketService, "submitTicket").mockRejectedValueOnce(new Error()).mockResolvedValue({id: 1, status: "RECEIVED"});
  const component = ticket();
  await component.submitTicket(new Event("submit"));
  await component.submitTicket(new Event("submit"));
  expect(submit).toHaveBeenCalledTimes(2);
  expect(vi.mocked(publishAnalyticsEvent).mock.calls.map(([event]) => event.eventName)).toEqual(["form_submit", "form_error", "form_submit", "form_success"]);
});
