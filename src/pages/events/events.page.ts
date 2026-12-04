import {Component, DotaPageElement, type SEO} from "@ayu-sh-kr/dota-wrap/core";
import {html, type TemplateResult} from "@ayu-sh-kr/dota-wrap/rendering";
import {Route} from "@ayu-sh-kr/dota-wrap/router";
import {eventCopy, eventPageTitle} from "@app/data/events-content.ts";

/** Owns the /events index metadata and composes the programme between the shared header and footer. */
@Route({path: "/events"})
@Component({selector: "events-page", shadow: false})
export class EventsPage extends DotaPageElement {
  constructor() {
    super();
  }

  /** Supplies the document title and search description for this route. */
  get seo(): SEO {
    return {title: eventPageTitle(eventCopy.indexTitle), description: eventCopy.indexDescription};
  }

  /** The route owns navigation while its child owns the event presentation. */
  render(): TemplateResult {
    return html`
      <app-header></app-header>
      <event-programme></event-programme>
      <app-footer></app-footer>
    `;
  }
}
