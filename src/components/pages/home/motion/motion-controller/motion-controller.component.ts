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
  private anchorFrame: number | null = null;

  constructor() {
    super();
  }

  /** Resolve incoming fragments after the route's lazy components have rendered. */
  @OnEvent("connected", true)
  initializeMotion(): void {
    this.motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.motionPreference.addEventListener("change", this.setupReveals);
    this.setupReveals();

    const hash = window.location.hash;
    if (!hash) return;
    this.anchorFrame = requestAnimationFrame(() => {
      this.anchorFrame = null;
      if (window.location.hash !== hash) return;
      const target = document.getElementById(hash.slice(1));
      if (target && this.parentElement?.contains(target)) {
        target.scrollIntoView({ behavior: "instant" });
      }
    });
  }

  /** Stop watching the old route when navigating away or reconnecting. */
  @OnEvent("disconnected", true)
  cleanupMotion(): void {
    this.motionPreference?.removeEventListener("change", this.setupReveals);
    this.motionPreference = null;
    this.revealObserver?.disconnect();
    this.revealObserver = null;
    if (this.anchorFrame !== null) cancelAnimationFrame(this.anchorFrame);
    this.anchorFrame = null;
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
