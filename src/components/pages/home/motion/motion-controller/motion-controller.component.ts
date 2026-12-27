import { startSectionPrints } from "../../section-prints.ts";
import { BaseElement, Component } from "@ayu-sh-kr/dota-wrap/core";
import { OnEvent } from "@ayu-sh-kr/dota-wrap/event";

/**
 * Observes the homepage sections for one-time entrances. The page owns the
 * reading order and anchors, so no scroll handler needs to position content.
 */
@Component({
  selector: "portfolio-motion-controller",
  shadow: false,
})
export class PortfolioMotionControllerComponent extends BaseElement {
  private revealObserver: IntersectionObserver | null = null;
  private motionPreference: MediaQueryList | null = null;
  private releasePrints?: () => void;
  private fragmentFrame?: number;

  constructor() {
    super();
  }

  /** Resolve incoming fragments after the route's lazy components have rendered. */
  @OnEvent("connected", true)
  initializeMotion(): void {
    const root = this.parentElement;
    if (import.meta.env.SSR || !root) return;
    this.motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.motionPreference.addEventListener("change", this.setupReveals);
    this.setupReveals();

    this.releasePrints = startSectionPrints(root);
    this.fragmentFrame = requestAnimationFrame(() => {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target && root.contains(target)) target.scrollIntoView({ behavior: "instant" });
    });
  }

  /** Stop watching the old route when navigating away or reconnecting. */
  @OnEvent("disconnected", true)
  cleanupMotion(): void {
    this.motionPreference?.removeEventListener("change", this.setupReveals);
    this.motionPreference = null;
    this.revealObserver?.disconnect();
    this.revealObserver = null;
    this.releasePrints?.();
    this.releasePrints = undefined;
    if (this.fragmentFrame !== undefined) cancelAnimationFrame(this.fragmentFrame);
  }

  /** Reveal each section once. A motion preference change never hides content already seen. */
  private readonly setupReveals = (): void => {
    this.revealObserver?.disconnect();
    this.revealObserver = null;
    const reveals = this.parentElement?.querySelectorAll<HTMLElement>(".motion-reveal:not(.is-in)");
    if (!reveals?.length) return;

    if (this.motionPreference?.matches || typeof IntersectionObserver === "undefined") {
      reveals.forEach(element => element.classList.add("is-in"));
      return;
    }

    this.revealObserver = new IntersectionObserver((entries, observer) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("is-in");
        observer.unobserve(target);
      }
    }, { rootMargin: "0px 0px 48px" });

    reveals.forEach(element => {
      element.setAttribute("data-reveal-observed", "");
      this.revealObserver?.observe(element);
    });
  };

  /** This controller observes sibling content and has no visible output. */
  render(): string {
    return "";
  }
}
