import {BaseElement, Component} from "@ayu-sh-kr/dota-wrap/core";
import {OnEvent} from "@ayu-sh-kr/dota-wrap/event";
import {trackSelection} from "./track-selection.ts";

/** Slides behind the active tab or radio label while the parent owns selection. */
@Component({selector: "segment-thumb", shadow: false})
export class SegmentThumbComponent extends BaseElement {
  private release?: () => void;

  constructor() {
    super();
  }

  /** Defer measurement until the control has a browser layout. */
  @OnEvent("connected", true)
  connectThumb(): void {
    if (import.meta.env.SSR || !this.parentElement) return;
    this.release?.();
    this.release = trackSelection(this.parentElement, this);
  }

  /** Stop tracking when the page or Markdown content is replaced. */
  @OnEvent("disconnected", true)
  disconnectThumb(): void {
    this.release?.();
    this.release = undefined;
  }

  /** The host itself is the moving background. */
  render(): string {
    return "";
  }
}
