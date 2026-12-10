import {Component, DotaPageElement, type SEO} from "@ayu-sh-kr/dota-wrap/core";
import {html, type TemplateResult} from "@ayu-sh-kr/dota-wrap/rendering";
import {Route} from "@ayu-sh-kr/dota-wrap/router";
import {eventSeo} from "@app/configs/events.config.ts";
import {toSEO} from "@app/utils/seo.utils.ts";

/** Owns the /events index metadata and composes the programme between the shared header and footer. */
@Route({path: "/events"})
@Component({selector: "events-page", shadow: false})
export class EventsPage extends DotaPageElement {
  constructor() {
    super();
  }

  /** Supplies the document title and search description for this route. */
  get seo(): SEO {
    return toSEO(eventSeo("index"));
  }

  /** The route owns navigation while its child owns the event presentation. */
  render(): TemplateResult {
    return html`
      <app-header></app-header>
      <event-programme></event-programme>
      <footer class="site-footer"><footer-baseline></footer-baseline></footer>
    `;
  }
}
