import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { OnEvent } from "@ayu-sh-kr/dota-wrap/event";
import { startSectionPrints } from "../../section-prints.ts";

/** Own the decorative prints. Reading and scrolling never wait for a frame. */
@Component({ selector: "portfolio-motion-controller", shadow: false })
export class PortfolioMotionControllerComponent extends BaseElement {
  private releasePrints?: () => void;
  private fragmentFrame?: number;

  /** Resolve the initial fragment once the route's lazy components have rendered. */
  @OnEvent("connected", true)
  initializeMotion(): void {
    const root = this.parentElement;
    if (import.meta.env.SSR || !root) return;

    this.releasePrints = startSectionPrints(root);
    this.fragmentFrame = requestAnimationFrame(() => {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target && root.contains(target)) target.scrollIntoView({ behavior: "instant" });
    });
  }

  /** Stop the visible prints when the user navigates away. */
  @OnEvent("disconnected", true)
  cleanupMotion(): void {
    this.releasePrints?.();
    this.releasePrints = undefined;
    if (this.fragmentFrame !== undefined) cancelAnimationFrame(this.fragmentFrame);
  }

  /** This controller observes sibling content and has no visible output. */
  render(): string {
    return "";
  }
}
