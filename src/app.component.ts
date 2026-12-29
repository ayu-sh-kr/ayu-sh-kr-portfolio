import { BaseElement, Component, WindowListener } from "@ayu-sh-kr/dota-wrap/core";
import {html} from "@ayu-sh-kr/dota-wrap/rendering";
import { OnEvent } from "@ayu-sh-kr/dota-wrap/event";
import { GeneralUtils } from "@app/utils/general.utils.ts";

@Component({
  selector: "app-root",
  shadow: false,
})
export class AppComponent extends BaseElement {
  private offlineCheckTimer: number | null = null;
  private offlineDialog: HTMLDialogElement | null = null;

  constructor() {
    super();
  }

  @OnEvent("connected", true)
  onConnected(): void {
    GeneralUtils.setBrowserTheme(GeneralUtils.getBrowserTheme());
    this.offlineCheckTimer = window.setTimeout(() => {
      this.offlineCheckTimer = null;
      if (!navigator.onLine) {
        this.showOfflineDialog();
      }
    }, 0);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.offlineDialog?.remove();
    this.offlineDialog = null;
    if (this.offlineCheckTimer !== null) {
      window.clearTimeout(this.offlineCheckTimer);
      this.offlineCheckTimer = null;
    }
  }

  @WindowListener({ event: "offline" })
  onOffline(): void {
    this.showOfflineDialog();
  }

  /** Keep the current route, scroll position and form values intact during an outage. */
  private showOfflineDialog(): void {
    if (this.offlineDialog?.open || /^\/offline\/?$/.test(window.location.pathname)) {
      return;
    }

    // A second outage can arrive before the previous dialog's queued close event.
    this.offlineDialog?.remove();
    const dialog = document.createElement("dialog");
    dialog.className = "offline-dialog";
    dialog.setAttribute("aria-labelledby", "offline-title");
    dialog.addEventListener("close", () => {
      dialog.remove();
      if (this.offlineDialog === dialog) {
        this.offlineDialog = null;
      }
    }, { once: true });

    this.offlineDialog = dialog;
    document.body.append(dialog);
    dialog.showModal();
    dialog.append(document.createElement("offline-page"));
  }

  render() {
    return html``;
  }
}
