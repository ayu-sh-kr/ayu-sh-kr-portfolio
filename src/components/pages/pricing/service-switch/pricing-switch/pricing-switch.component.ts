import {TemplateResult, html} from "@ayu-sh-kr/dota-wrap/rendering";
import { BaseElement, Component, HostListener } from "@ayu-sh-kr/dota-wrap/core";
import { pricingContent } from "@app/data/pricing-content.ts";

/**
 * Allowed pricing-page destinations for the segmented service switch.
 * The values match the IDs of the build and speaking sections that receive focus
 * after a tab is selected.
 */
type PricingDestination = "build" | "speak";

/**
 * Switches between build and speaking sections on the pricing page.
 *
 * The shared thumb follows the selected tab while this page updates the hint and scroll target.
 *
 * Selector: `pricing-switch`.
 */
@Component({
  selector: "pricing-switch",
  shadow: false,
})
export class PricingSwitchComponent extends BaseElement {
  private activeDestination: PricingDestination = "build";

  constructor() {
    super();
  }

  /**
   * Updates the selected destination, hint and scroll target from a tab click.
   * @param event - Host click used to locate the selected destination button.
   */
  @HostListener({ event: "click" })
  selectDestination(event: MouseEvent): void {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>("button[data-pricing-destination]");
    if (!button || !this.contains(button)) {
      return;
    }

    const destinationId = button.dataset.pricingDestination;
    if (destinationId !== "build" && destinationId !== "speak") {
      return;
    }

    this.activeDestination = destinationId;
    this.querySelectorAll<HTMLButtonElement>("button[data-pricing-destination]").forEach((option) => {
      const selected = option === button;
      option.setAttribute("aria-selected", String(selected));
    });
    const hint = this.querySelector<HTMLElement>("#pricing-switch-hint");
    if (hint) {
      hint.textContent = this.activeDestination === "build"
        ? pricingContent.serviceSwitch.buildHint
        : pricingContent.serviceSwitch.speakHint;
    }

    const destinationSection = document.querySelector<HTMLElement>(`#pricing-${this.activeDestination}`);
    destinationSection?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  }

  /** Returns the segmented service switch with the build destination active by default. */
  render(): TemplateResult {
    const content = pricingContent.serviceSwitch;

    return html`
      <section class="pricing-switch-section" aria-labelledby="pricing-switch-title">
        <p id="pricing-switch-title" class="pricing-eyebrow">${content.eyebrow}</p>
        <div class="segmented-control" role="tablist" aria-label="${content.ariaLabel}">
          <segment-thumb aria-hidden="true"></segment-thumb>
          <button data-pricing-destination="build" role="tab" aria-selected="true">
            ${content.buildLabel}
          </button>
          <button data-pricing-destination="speak" role="tab" aria-selected="false">
            ${content.speakLabel}
          </button>
        </div>
        <p id="pricing-switch-hint" class="pricing-switch-hint">${content.buildHint}</p>
      </section>
    `;
  }
}
