import './style.css'
import {ArchiveSwipe} from "@app/components/navigation/archive-pagination/archive-swipe.ts";

import { OfflineHeroComponent } from "@app/components/pages/offline/hero/offline-hero/offline-hero.component.ts";
import { OfflineTroubleshootComponent } from "@app/components/pages/offline/troubleshoot/offline-troubleshoot/offline-troubleshoot.component.ts";
import { ActionButtonComponent } from "@app/components/utils/action-button/action-button.component.ts";
import { AppComponent } from "@app/app.component.ts";
import { ErrorPage, HomePage, OfflinePage } from "@app/pages";
import { RestClient } from "@ayu-sh-kr/dota-wrap/rest";
import {DefaultApplicationEventListenerRegistry, initializeApp} from "@ayu-sh-kr/dota-wrap";
import { Router, RouterService } from "@ayu-sh-kr/dota-wrap/router";
import { ApplicationEventService } from "@ayu-sh-kr/dota-wrap/core";
import { dotaHydration } from "@ayu-sh-kr/dota-wrap/ssr";
import { libraryComponents } from "@app/configs/components.config.ts";
import { initializeGoogleAnalytics } from "@app/service/google-analytics.ts";
import { AnalyticsEventListener } from "@app/service/analytics-event.listener.ts";
import { AnalyticsSectionTracker } from "@app/service/analytics-section-tracker.service.ts";
import { AnalyticsJourneyTracker } from "@app/service/analytics-journey-tracker.service.ts";
import { ActionButtonDispatcher } from "@app/service/action-button-dispatcher.service.ts";
import { ServiceState } from "@app/service/service-state.service.ts";
import { RouterUtils } from "@app/utils/router.utils.ts";
import { trackPageView } from "@app/utils/analytics-page.utils.ts";
import { componentRegistry } from "virtual:dota-component-registry";
import { routeConfig } from "virtual:dota-routes";

const applicationEventService = ApplicationEventService.getInstance();
const applicationEventPublisher = applicationEventService.getPublisher();
const applicationEventListener = applicationEventService.getListener();
export const restClient = RestClient.builder()
  .baseUrl(import.meta.env.VITE_API_BASE_URL)
  .requestInterceptor((request) => {
    if (typeof navigator === "undefined") {
      return;
    }

    const detectedLocale = navigator.language;
    const browserLocale = detectedLocale || "en-US";

    request.headers = {
      ...request.headers,
      "x-locale": browserLocale,
    };
  })
  .build();

window.portfolioRestClient = restClient;

let routerService!: RouterService<Router<HTMLElement>>;
const analyticsSectionTracker = new AnalyticsSectionTracker();
const analyticsJourneyTracker = new AnalyticsJourneyTracker();

// The initial router transition runs during `initializeApp`. Register the
// analytics listener first so its page and section events are not lost.
DefaultApplicationEventListenerRegistry.setListener(applicationEventListener);
new AnalyticsEventListener();
if (!import.meta.env.SSR) {
  initializeGoogleAnalytics();
  analyticsJourneyTracker.start();
  if (!customElements.get("archive-swipe")) customElements.define("archive-swipe", ArchiveSwipe);
}
new ActionButtonDispatcher();
ServiceState.start();

export const applicationReady = initializeApp({
  // The recovery dialog must render without fetching any lazy chunks.
  modules: [AppComponent, OfflinePage, OfflineHeroComponent, OfflineTroubleshootComponent, ActionButtonComponent],
  lazyComponents: [componentRegistry, libraryComponents],
  routes: [...routeConfig, { path: "/offline", component: OfflinePage }],
  errorRoute: { path: "/error", component: ErrorPage },
  defaultRoute: { path: "/", component: HomePage },
  root: AppComponent,
  plugins: [dotaHydration({ mismatch: "warn" })],
  globalHooks: {
    afterEach: [
      trackPageView,
      (context) => analyticsSectionTracker.trackPage(context.url.pathname),
      (context) => { if (!import.meta.env.SSR) analyticsJourneyTracker.trackPage(context.url.pathname); },
    ],
  },
})
  .then((value) => {
    analyticsSectionTracker.trackPage(window.location.pathname);
    if (!import.meta.env.SSR) analyticsJourneyTracker.trackPage(window.location.pathname);
    routerService = value.routerService;
    RouterUtils.setRouterService(routerService);
    applicationEventPublisher.publishAsync({ name: "app:initialized", data: null });
    if (!import.meta.env.SSR) {
      void restClient
        .get<void>()
        .uri("/status")
        .retrieve()
        .toVoid()
        .catch(() => undefined);
    }
  });

applicationReady.catch((error) => console.error(error));

export { routerService, applicationEventService, applicationEventPublisher, applicationEventListener };
