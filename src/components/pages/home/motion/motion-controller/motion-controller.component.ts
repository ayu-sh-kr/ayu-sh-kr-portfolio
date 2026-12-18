import {
  BaseElement,
  Component,
  DocumentListener,
  WindowListener,
} from "@ayu-sh-kr/dota-wrap/core";
import { OnEvent } from "@ayu-sh-kr/dota-wrap/event";

/** Clamps section progress before it is converted into visual transforms or opacity. */
const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, value));

/**
 * Coordinates scroll-driven motion and viewport reveals across the home page.
 *
 * After connection, the controller observes reduced-motion changes, watches the
 * reveal elements, and schedules one animation-frame render for scroll/resize
 * updates. It also maps focused work cards to their horizontal scroll position.
 * Disconnect cleanup removes observers and cancels pending frames. The component
 * renders no markup; it operates on the sections already composed by the page.
 *
 * Selector: `portfolio-motion-controller`.
 */
@Component({
  selector: "portfolio-motion-controller",
  shadow: false,
})
export class PortfolioMotionControllerComponent extends BaseElement {
  private ticking = false;
  private frameId: number | null = null;
  private revealObserver: IntersectionObserver | null = null;
  private motionPreference: MediaQueryList | null = null;
  private reducedMotion = false;
  private editorialAnchor: "dispatch" | "blog" | null = null;

  constructor() {
    super();
  }

  /**
   * Initializes motion preference tracking, reveal observation, and the first render
   * after the page sections have been inserted by the home-page shell.
   */
  @OnEvent("connected", true)
  initializeMotion(): void {
    this.motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.reducedMotion = this.motionPreference.matches;
    this.motionPreference.addEventListener("change", this.updateMotionPreference);
    this.sizeTracks();
    this.setupReveals();
    this.alignEditorialAnchor();
    void document.fonts?.ready?.then(() => {
      if (this.isConnected) this.resizeTracks();
    });
  }

  /**
   * Stops external motion work so a disconnected page cannot keep mutating the DOM.
   * The internal frame state is reset so a later reconnect can schedule normally.
   */
  @OnEvent("disconnected", true)
  cleanupMotion(): void {
    this.motionPreference?.removeEventListener("change", this.updateMotionPreference);
    this.motionPreference = null;
    this.revealObserver?.disconnect();
    this.revealObserver = null;
    if (this.frameId !== null) {
      cancelAnimationFrame(this.frameId);
    }
    this.frameId = null;
    this.ticking = false;
  }

  /** Pin only when every panel fits below the fixed navigation. */
  private sizeTracks(): void {
    const journey = document.getElementById("journey-wrap");
    const work = document.getElementById("work-wrap");
    const wide = window.matchMedia("(min-width: 52rem) and (min-height: 38rem)").matches;
    const tall = window.matchMedia("(min-width: 24rem) and (min-height: 46rem)").matches;
    journey?.toggleAttribute("data-pinned", wide && !this.reducedMotion);
    work?.toggleAttribute("data-pinned", (wide || tall) && !this.reducedMotion);

    const content = journey?.querySelector<HTMLElement>(".journey-content");
    if (journey?.hasAttribute("data-pinned") && content && content.offsetHeight > window.innerHeight * 0.8) {
      journey.removeAttribute("data-pinned");
    }

    const stage = document.getElementById("work-stage");
    const rail = document.getElementById("work-rail");
    if (work?.hasAttribute("data-pinned") && stage && rail) {
      const heading = stage.querySelector<HTMLElement>(".work-heading");
      const controls = stage.querySelector<HTMLElement>(".work-controls");
      if (heading && controls) {
        const style = getComputedStyle(stage);
        const required = heading.offsetHeight + rail.offsetHeight + controls.offsetHeight
          + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom) + 2 * parseFloat(style.rowGap);
        if (required > stage.clientHeight || rail.scrollWidth <= stage.clientWidth) {
          work.removeAttribute("data-pinned");
        }
      }
    }

    if (!work?.hasAttribute("data-pinned")) rail?.style.removeProperty("transform");
    if (!journey?.hasAttribute("data-pinned")) {
      journey?.querySelectorAll<HTMLElement>(".journey-chapter").forEach((chapter) => {
        chapter.removeAttribute("inert");
      });
    }
  }

  /** Recalculate track geometry when the available viewport changes. */
  @WindowListener({ event: "resize" })
  private resizeTracks(): void {
    this.sizeTracks();
    this.scheduleRender();
  }

  /** Requests the next animation-frame render for scroll and viewport changes. */
  @WindowListener({ event: "scroll" })
  private scheduleRender(): void {
    if (this.ticking) {
      return;
    }

    this.ticking = true;
    this.frameId = requestAnimationFrame(() => {
      this.renderAll();
      if (this.editorialAnchor && window.location.hash === `#${this.editorialAnchor}`) {
        document.getElementById(this.editorialAnchor)?.scrollIntoView({ behavior: "instant" });
      }
      this.editorialAnchor = null;
      this.ticking = false;
      this.frameId = null;
    });
  }

  /** Resolves editorial fragments after the client renders and sizes the Dispatch stage. */
  @WindowListener({ event: "hashchange" })
  private alignEditorialAnchor(): void {
    const hash = window.location.hash;
    this.editorialAnchor = hash === "#dispatch" ? "dispatch" : hash === "#blog" ? "blog" : null;
    this.scheduleRender();
  }

  /** Rebuilds reveal behavior when the user's reduced-motion preference changes. */
  private readonly updateMotionPreference = (event: MediaQueryListEvent): void => {
    this.reducedMotion = event.matches;
    this.sizeTracks();
    this.setupReveals();
    this.scheduleRender();
  };

  /**
   * Scrolls a focused work card into the matching horizontal position so keyboard
   * users can follow the same project sequence as pointer users.
   */
  @DocumentListener({ event: "focusin" })
  private scrollToFocusedWorkCard(event: FocusEvent): void {
    if (this.reducedMotion) {
      return;
    }

    const card = (event.target as HTMLElement | null)?.closest<HTMLElement>(".work-card");
    const workWrap = document.querySelector<HTMLElement>("#work-wrap");
    const workRail = document.querySelector<HTMLElement>("#work-rail");
    if (!card || !workWrap?.hasAttribute("data-pinned") || !workRail) {
      return;
    }

    if (!event.target || !(event.target as HTMLElement).matches(":focus-visible")) return;
    const distance = workRail.scrollWidth - workWrap.clientWidth;
    if (distance <= 0) return;

    const center = card.offsetLeft + card.offsetWidth / 2 - workWrap.clientWidth / 2;
    this.seekTrack(workWrap, center / distance);
  }

  /** Converts a chapter or rail position into the same page offset used on scroll. */
  private seekTrack(wrapper: HTMLElement, progress: number): void {
    const start = window.scrollY + wrapper.getBoundingClientRect().top;
    const travel = wrapper.offsetHeight - window.innerHeight;
    window.scrollTo({ top: start + travel * clamp(progress, 0, 1), behavior: "instant" });
  }

  /** Jump to a milestone or advance by one card while keeping focus on the control. */
  @DocumentListener({ event: "click" })
  private moveTrack(event: MouseEvent): void {
    const button = (event.target as Element | null)?.closest<HTMLButtonElement>(
      "[data-journey-step], [data-work-direction], [data-dispatch-step]",
    );
    if (!button || button.getAttribute("aria-disabled") === "true") return;
    if (button.dataset.dispatchStep !== undefined) {
      this.jumpToDispatchStory(button);
      return;
    }

    const wrapper = button.closest<HTMLElement>("[data-pinned]");
    if (!wrapper) return;

    if (button.dataset.journeyStep !== undefined) {
      const count = wrapper.querySelectorAll("[data-journey-step]").length;
      this.seekTrack(wrapper, (Number(button.dataset.journeyStep) + 0.5) / count);
      return;
    }

    const rail = wrapper.querySelector<HTMLElement>("#work-rail");
    const card = rail?.querySelector<HTMLElement>(".work-card");
    if (!rail || !card) return;
    const step = card.offsetWidth + parseFloat(getComputedStyle(rail).columnGap);
    const distance = rail.scrollWidth - wrapper.clientWidth;
    if (distance <= 0) return;
    this.seekTrack(wrapper, this.progressOf(wrapper) + Number(button.dataset.workDirection) * step / distance);
  }

  /** Lets keyboard and pointer users select the same panel positions as scrolling. */
  private jumpToDispatchStory(button: HTMLButtonElement): void {
    const section = button.closest<HTMLElement>("[data-dispatch-stepped]");
    const track = section?.querySelector<HTMLElement>(".dispatch-track");
    const stage = section?.querySelector<HTMLElement>(".dispatch-stage");

    if (!track || !stage) return;

    const count = track.querySelectorAll(".dispatch-panel").length;
    const index = Number(button.dataset.dispatchStep);
    const travel = track.offsetHeight - stage.offsetHeight;
    const stickyTop = Number.parseFloat(getComputedStyle(stage).top) || 0;
    const midpoint = (index + 0.5) / count;
    const start = window.scrollY + track.getBoundingClientRect().top - stickyTop;

    window.scrollTo({ top: start + travel * midpoint, behavior: "instant" });
  }

  /** Reveals the active Dispatch story in its fixed slot as the page scrolls. */
  private renderDispatch(): void {
    const section = document.querySelector<HTMLElement>("#dispatch");
    const track = section?.querySelector<HTMLElement>(".dispatch-track");
    const stage = section?.querySelector<HTMLElement>(".dispatch-stage");
    if (!section || !track || !stage) return;

    const stories = track.querySelector<HTMLOListElement>(".dispatch-stories");
    const panels = Array.from(track.querySelectorAll<HTMLElement>(".dispatch-panel"));
    if (!stories || panels.length === 0) return;

    const controls = Array.from(track.querySelectorAll<HTMLButtonElement>("[data-dispatch-step]"));
    const canPin = window.matchMedia("(min-width: 72rem) and (min-height: 42rem) and (hover: hover) and (pointer: fine)").matches;
    const stepped = canPin && !this.reducedMotion;
    section.toggleAttribute("data-dispatch-stepped", stepped);

    if (!stepped) {
      if (!track.querySelector(".dispatch-panel.is-current")) return;

      stories.style.removeProperty("--dispatch-reveal-x");
      stories.style.removeProperty("--dispatch-reveal-scale");
      stories.style.removeProperty("--dispatch-reveal-opacity");
      panels.forEach((panel) => {
        panel.inert = false;
        panel.classList.remove("is-current");
      });
      controls.forEach((control) => control.removeAttribute("aria-current"));
      return;
    }

    const stickyTop = Number.parseFloat(getComputedStyle(stage).top) || 0;
    const travel = track.offsetHeight - stage.offsetHeight;
    const offset = stickyTop - track.getBoundingClientRect().top;
    const progress = travel > 0 ? clamp(offset / travel, 0, 1) : 0;
    const position = progress * panels.length;
    const active = Math.min(panels.length - 1, Math.floor(position));
    const phase = position - active;

    // The first story finishes entering before the stage pins, so deep links start readable.
    const entry = clamp(active === 0 ? 1 + offset / (window.innerHeight * 0.27) : phase / 0.39, 0, 1);
    const remaining = clamp(active === panels.length - 1 ? 1 : (1 - phase) / 0.21, 0, 1);
    const reveal = Math.min(entry, remaining);
    const opacity = reveal * reveal * (3 - 2 * reveal);

    // Let the fade carry the handoff. Keep both the shift and the scale change local.
    const shift = (1 - entry) * 16 - (1 - remaining) * 9;
    const scale = 1 - (1 - entry) * 0.035 - (1 - remaining) * 0.012;

    stories.style.setProperty("--dispatch-reveal-x", `${shift}px`);
    stories.style.setProperty("--dispatch-reveal-scale", String(scale));
    stories.style.setProperty("--dispatch-reveal-opacity", String(opacity));

    const previous = track.querySelector(".dispatch-panel.is-current");
    if (previous === panels[active]) return;

    if (previous?.contains(document.activeElement)) {
      controls[active]?.focus({ preventScroll: true });
    }
    panels.forEach((panel, index) => {
      panel.inert = index !== active;
      panel.classList.toggle("is-current", index === active);
    });
    controls.forEach((control, index) => {
      if (index === active) control.setAttribute("aria-current", "true");
      else control.removeAttribute("aria-current");
    });
  }

  /** Converts a wrapper's viewport position into clamped scroll progress. */
  private progressOf(wrapper: HTMLElement): number {
    const rect = wrapper.getBoundingClientRect();
    const distance = rect.height - window.innerHeight;
    return distance <= 0 ? 0 : clamp(-rect.top / distance, 0, 1);
  }

  /**
   * Reads the current section geometry and applies all scroll-driven transforms.
   * Layout reads are grouped before style writes to keep one animation frame from
   * forcing repeated layout recalculation.
   */
  private renderAll(): void {
    this.renderDispatch();
    if (this.reducedMotion) {
      return;
    }

    const heroWrap = document.querySelector<HTMLElement>("#hero-wrap");
    const heroInner = document.querySelector<HTMLElement>("#hero-inner");
    const journeyWrap = document.querySelector<HTMLElement>("#journey-wrap");
    const journeyChapters = Array.from(document.querySelectorAll<HTMLElement>(".journey-chapter"));
    const journeyGhost = document.querySelector<HTMLElement>("#journey-ghost");
    const journeyCurrent = document.querySelector<HTMLElement>("#journey-current");
    const journeySpine = document.querySelector<HTMLElement>("#journey-spine-fill");
    const workWrap = document.querySelector<HTMLElement>("#work-wrap");
    const workStage = document.querySelector<HTMLElement>("#work-stage");
    const workRail = document.querySelector<HTMLElement>("#work-rail");
    const speakingHeadWrap = document.querySelector<HTMLElement>("#sp-head-wrap");
    const speakingHeadInner = document.querySelector<HTMLElement>("#sp-head-inner");
    const speakingLead = document.querySelector<HTMLElement>("#speaking-title");
    const speakingFills = Array.from(document.querySelectorAll<HTMLElement>("#speaking-title .sp-fill"));

    if (
      !heroWrap ||
      !heroInner ||
      !journeyWrap ||
      !workWrap ||
      !workStage ||
      !workRail ||
      !speakingHeadWrap ||
      !speakingHeadInner ||
      !speakingLead
    ) {
      return;
    }

    // Read every layout value before writing styles to avoid layout thrashing.
    const heroProgress = this.progressOf(heroWrap);
    const journeyProgress = this.progressOf(journeyWrap);
    const workProgress = this.progressOf(workWrap);
    const speakingTop = speakingHeadWrap.getBoundingClientRect().top;
    const speakingProgress = clamp(0.65 - speakingTop / window.innerHeight, 0, 1);
    const railDistance = Math.max(0, workRail.scrollWidth - workStage.clientWidth);
    const chapterCount = journeyChapters.length;
    const activeChapter = clamp(Math.floor(journeyProgress * chapterCount), 0, chapterCount - 1);

    heroInner.style.opacity = String(clamp(1 - heroProgress * 1.4, 0, 1));
    heroInner.style.transform = `scale(${1 - heroProgress * 0.12}) translate3d(0, ${heroProgress * -40}px, 0)`;
    heroWrap.querySelector<HTMLElement>("scroll-hint")?.setAttribute("progress", String(heroProgress));

    if (journeyWrap.hasAttribute("data-pinned")) {
      const chapterNumber = String(activeChapter + 1).padStart(2, "0");
      for (const indicator of [journeyGhost, journeyCurrent]) {
        if (indicator && indicator.textContent !== chapterNumber) indicator.textContent = chapterNumber;
      }
      if (journeySpine) journeySpine.style.transform = `scaleX(${journeyProgress})`;

      const steps = journeyWrap.querySelectorAll<HTMLButtonElement>("[data-journey-step]");
      journeyChapters.forEach((chapter, index) => {
        const active = index === activeChapter;
        const step = steps[index];
        if (active && !step?.hasAttribute("aria-current")) step?.setAttribute("aria-current", "step");
        if (!active) step?.removeAttribute("aria-current");
        chapter.toggleAttribute("inert", !active);
      });
    }

    if (workWrap.hasAttribute("data-pinned")) {
      workRail.style.transform = `translate3d(${-workProgress * railDistance}px, 0, 0)`;
      workWrap.style.setProperty("--work-progress", String(workProgress));
      workWrap.querySelectorAll<HTMLButtonElement>("[data-work-direction]").forEach((button) => {
        const atEdge = Number(button.dataset.workDirection) < 0 ? workProgress <= 0.001 : workProgress >= 0.999;
        if (button.getAttribute("aria-disabled") !== String(atEdge)) {
          button.setAttribute("aria-disabled", String(atEdge));
        }
      });
    }

    const speakingFillProgress = speakingProgress * 100;
    const speakingScale = 0.9 + speakingProgress * 0.1;
    speakingFills.forEach((fill) => fill.style.setProperty("--fill-progress", `${speakingFillProgress}%`));
    speakingLead.style.transform = `scale(${speakingScale})`;
    speakingHeadInner.classList.toggle("is-entering", speakingProgress <= 0.06);
  }

  /**
   * Rebuilds the intersection observer for current `.motion-reveal` elements.
   * Reduced-motion users receive the final visible state immediately instead of
   * waiting for observer callbacks.
   */
  private setupReveals(): void {
    this.revealObserver?.disconnect();
    this.revealObserver = null;
    const reveals = Array.from(document.querySelectorAll<HTMLElement>(".motion-reveal"));

    if (this.reducedMotion || typeof IntersectionObserver === "undefined") {
      reveals.forEach((element) => element.classList.add("is-in"));
      return;
    }

    this.revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const element = entry.target as HTMLElement;
          const siblings = element.parentElement
            ? Array.from(element.parentElement.querySelectorAll<HTMLElement>(".motion-reveal"))
            : [];
          element.style.transitionDelay = `${Math.max(0, siblings.indexOf(element)) * 60}ms`;
          element.classList.add("is-in");
          this.revealObserver?.unobserve(element);
        });
      },
      { threshold: 0.15 },
    );

    reveals.forEach((element) => {
      element.setAttribute("data-reveal-observed", "");
      this.revealObserver?.observe(element);
    });
  }

  /**
   * Leaves the host empty because this controller coordinates markup rendered by
   * the home-page sections rather than owning a visual subtree of its own.
   */
  render(): string {
    return "";
  }
}
