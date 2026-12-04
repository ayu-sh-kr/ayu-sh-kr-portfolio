import {Component, DotaPageElement, type SEO} from "@ayu-sh-kr/dota-wrap/core";
import {html, type TemplateResult} from "@ayu-sh-kr/dota-wrap/rendering";
import {Route} from "@ayu-sh-kr/dota-wrap/router";
import {eventCopy, eventPageTitle, findEvent} from "@app/data/events-content.ts";

/** Owns the /events/:slug permalink, its session metadata and shared app chrome. */
@Route({path: "/events/:slug"})
@Component({selector: "event-article-page", shadow: false})
export class EventArticlePage extends DotaPageElement {
  constructor() {
    super();
  }

  /** Resolves the last path segment for both trailing-slash and bare permalinks. */
  private get slug() {
    return window.location.pathname.split("/").filter(Boolean).pop() ?? "";
  }

  /** Supplies the document title and search description for this route. */
  get seo(): SEO {
    const event = findEvent(this.slug);
    return {title: eventPageTitle(event?.title ?? eventCopy.unavailable), description: event?.summary ?? eventCopy.fallbackDescription};
  }

  /** The route owns navigation while its child owns the event presentation. */
  render(): TemplateResult {
    return html`
      <app-header></app-header>
      <event-story slug="${this.slug}"></event-story>
      <app-footer></app-footer>
    `;
  }
}
