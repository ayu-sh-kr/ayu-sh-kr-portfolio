import "reflect-metadata";
import { afterEach, expect, it, vi } from "vitest";
import { AppComponent } from "@app/app.component.ts";
import { OfflinePage } from "@app/components/pages/offline/shell/offline-page/offline-page.component.ts";
import { actionButtonRegistry } from "@app/service/action-button-registry.service.ts";

customElements.define("test-app-root", AppComponent);
customElements.define("offline-page", OfflinePage);

afterEach(() => {
  document.querySelectorAll("dialog.offline-dialog").forEach(dialog => dialog.remove());
  vi.restoreAllMocks();
  vi.useRealTimers();
});

it("keeps the active page and releases retry after repeated network interruptions", async () => {
  vi.useFakeTimers();
  const online = vi.spyOn(navigator, "onLine", "get");
  const app = new AppComponent();
  const original = [location.href, history.length, document.title];

  for (const recovery of ["online", "poll", "retry"]) {
    online.mockReturnValue(false);
    app.onOffline();
    app.onOffline();
    expect(document.querySelectorAll("dialog.offline-dialog")).toHaveLength(1);
    const page = document.querySelector<OfflinePage>("offline-page")!;
    const dialog = page.closest("dialog")!;
    await vi.advanceTimersByTimeAsync(20);
    expect(dialog.open).toBe(true);
    expect(actionButtonRegistry.getHandler("offline.retry")).toBeDefined();

    online.mockReturnValue(true);
    if (recovery === "online") page.onOnline();
    if (recovery === "poll") await vi.advanceTimersByTimeAsync(1000);
    if (recovery === "retry") await actionButtonRegistry.getHandler("offline.retry")!({});

    expect(dialog.open).toBe(false);
    await vi.advanceTimersByTimeAsync(50);
    expect(page.isConnected).toBe(false);
    expect(actionButtonRegistry.getHandler("offline.retry")).toBeUndefined();
    expect([location.href, history.length, document.title]).toEqual(original);
  }
});
