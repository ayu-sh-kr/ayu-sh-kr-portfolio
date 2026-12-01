import {Component, HostListener, Property, String as StringProperty} from "@ayu-sh-kr/dota-wrap/core";
import {OnEvent} from "@ayu-sh-kr/dota-wrap/event";
import {html, trustedHTML} from "@ayu-sh-kr/dota-wrap/rendering";
import {ArticleShowcaseElement} from "../article-showcase.element.ts";
import {studies} from "./drawings.ts";

const holdMs = 3400;
const moveMs = 1800;
const stepMs = holdMs + moveMs;

@Component({selector: "hadwiger-study", shadow: false})
export class HadwigerStudyComponent extends ArticleShowcaseElement {
  @Property({name: "scene", type: StringProperty})
  scene = "wedge";

  private observer?: IntersectionObserver;
  private preference?: MediaQueryList;
  private frame = 0;
  private elapsed = 0;
  private position = 0;
  private selected = 0;
  private playing = false;
  private hasStarted = false;

  private get study() {
    return Object.hasOwn(studies, this.scene) ? studies[this.scene] : studies.wedge;
  }

  @OnEvent("connected", true)
  connectStudy(): void {
    if (import.meta.env.SSR) return;
    this.preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.preference.addEventListener("change", this.stop);
    this.observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < .55) this.stop();
      else if (!this.hasStarted && !this.preference?.matches) this.play();
    }, {threshold: .55});
    this.observer.observe(this);
  }

  @OnEvent("disconnected", true)
  disconnectStudy(): void {
    this.observer?.disconnect();
    this.preference?.removeEventListener("change", this.stop);
    this.stop();
  }

  /** Replace only the SVG geometry. The controls and their keyboard focus stay mounted. */
  private paint(position: number): void {
    if (this.position === position) return;
    this.position = position;
    const artwork = this.querySelector("[data-drawing]");
    if (artwork) artwork.innerHTML = this.study.draw(position);
  }

  private select(index: number): void {
    this.selected = index;
    const caption = this.querySelector("figcaption");
    if (caption) caption.textContent = this.study.steps[index][1];
    this.querySelectorAll("[data-step]").forEach((button, i) => {
      button.setAttribute("aria-pressed", String(index === i));
    });
  }

  private readonly stop = (): void => {
    cancelAnimationFrame(this.frame);
    this.playing = false;
    this.querySelector("[data-play]")?.setAttribute("aria-label", "Play the sequence");
    this.removeAttribute("playing");
  };

  /** Run once when first seen. Preserve time while paused and keep the last frame for inspection. */
  private play(): void {
    this.hasStarted = true;
    this.stop();
    const last = this.study.steps.length - 1;
    if (this.elapsed >= last * stepMs || this.position === last) {
      this.elapsed = 0;
      this.paint(0);
      this.select(0);
    }
    this.playing = true;
    this.setAttribute("playing", "");
    this.querySelector("[data-play]")?.setAttribute("aria-label", "Pause the sequence");
    let previous = performance.now();
    const tick = (now: number) => {
      this.elapsed = Math.min(last * stepMs, this.elapsed + Math.max(0, Math.min(100, now - previous)));
      previous = now;
      const base = Math.floor(this.elapsed / stepMs);
      const fraction = Math.max(0, (this.elapsed % stepMs - holdMs) / moveMs);
      const position = this.preference?.matches ? base : base + fraction;
      this.paint(position);
      const step = Math.round(position);
      if (step !== this.selected) this.select(step);
      if (base === last) this.stop();
      else this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
  }

  @HostListener({event: "click"})
  handleControl(event: MouseEvent): void {
    const button = (event.target as Element).closest("button");
    if (!button) return;
    if (button.hasAttribute("data-play")) {
      if (this.playing) this.stop();
      else this.play();
      return;
    }
    if (!button.hasAttribute("data-step")) return;
    this.stop();
    this.hasStarted = true;
    const target = Number(button.dataset.step);
    this.elapsed = target * stepMs;
    this.select(target);
    const from = this.position;
    if (this.preference?.matches || from === target) {
      this.paint(target);
      return;
    }
    const start = performance.now();
    const transition = (now: number) => {
      const progress = Math.max(0, Math.min(1, (now - start) / 850));
      this.paint(from + (target - from) * progress);
      if (progress < 1) this.frame = requestAnimationFrame(transition);
    };
    this.frame = requestAnimationFrame(transition);
  }

  render() {
    const study = this.study;
    const id = this.scene;
    return html`<figure class="geometry-study">
      <header>${study.title}</header>
      <svg class="geometry-art" viewBox="0 0 430 227" role="img" aria-label="${study.title}">
        <defs>
          <linearGradient id="rind-light-${id}" x2=".85" y2=".9"><stop stop-color="#f2cc8d"/><stop offset=".58" stop-color="#cda565"/><stop offset="1" stop-color="#9e794c"/></linearGradient>
          <pattern id="rind-${id}" width="21" height="17" patternUnits="userSpaceOnUse">
            <ellipse cx="5" cy="7" rx="1.2" ry=".8" fill="#805b35" opacity=".48"/><circle cx="17" cy="11" r=".7" fill="#f7dfac"/>
          </pattern>
          <pattern id="gap-${id}" width="7" height="7" patternUnits="userSpaceOnUse">
            <rect width="7" height="7" fill="#373327"/><path d="m-1 1 2-2m-2 9 9-9m-2 9 2-2" fill="none" stroke="#e6b875" stroke-width="1.4"/>
          </pattern>
          <pattern id="overlap-${id}" width="6" height="6" patternUnits="userSpaceOnUse">
            <rect width="6" height="6" fill="#a6c787"/><path d="M0 0 6 6" stroke="#516846" stroke-width="1.4"/>
          </pattern>
        </defs>
        <g data-drawing>${trustedHTML(study.draw(0))}</g>
      </svg>
      <div class="geometry-steps" role="group" aria-label="Illustration steps">
        ${study.steps.map(([name], i) => html`<button type="button" data-step="${i}" aria-pressed="${i === 0 ? "true" : "false"}"><svg class="geometry-mini" viewBox="0 0 430 227" aria-hidden="true"><g>${trustedHTML(study.draw(i))}</g></svg><span>${name}</span></button>`)}
        <button type="button" data-play aria-label="Play the sequence">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path class="geo-play" d="m7 4 9 6-9 6Z"/><path class="geo-pause" d="M6 4h3v12H6zm6 0h3v12h-3z"/></svg>
        </button>
      </div>
      <figcaption aria-live="polite">${study.steps[0][1]}</figcaption>
    </figure>`;
  }
}
