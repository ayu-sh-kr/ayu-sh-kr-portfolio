const MEASUREMENT_ID = "G-G8LHZYKN4P";
const PRODUCTION_HOSTS = new Set(["www.ayu-sh-kr.com", "ayu-sh-kr.com"]);
const CAMPAIGN_MEDIA = new Map([
  ["linkedin", "social"],
  ["github", "referral"],
  ["resume", "pdf"],
  ["newsletter", "email"],
]);
const CAMPAIGNS = new Set(["portfolio_bio", "portfolio_work", "portfolio_contact"]);

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (command: "js" | "config" | "event", target: string | Date, parameters?: Record<string, unknown>) => void;
  }
}

/** Share the query-free URL between tag configuration and every application event. */
export function analyticsLocation({origin, pathname}: Location): string {
  return origin + pathname;
}

/** Retain referral attribution without sharing paths, credentials or verification queries. */
function referralOrigin(referrer: string): string {
  if (!referrer) return "";
  try {
    const url = new URL(referrer);
    return url.protocol === "https:" || url.protocol === "http:" ? url.origin : "";
  } catch {
    return "";
  }
}

/** Only public placement labels may override attribution. Email links carry private tokens. */
function campaignParameters(search: string) {
  const query = new URLSearchParams(search);
  const source = query.get("utm_source") ?? "";
  const campaign = query.get("utm_campaign") ?? "";
  const medium = CAMPAIGN_MEDIA.get(source);
  if (!medium || !CAMPAIGNS.has(campaign)) return {};
  return {campaign_source: source, campaign_medium: medium, campaign_name: campaign};
}

/** Queue the initial route before loading the provider, even if bootstrap runs after window load. */
export function initializeGoogleAnalytics(): void {
  const {location} = window;
  if (!PRODUCTION_HOSTS.has(location.hostname) || window.gtag) return;

  window.dataLayer ??= [];
  const queue = window.dataLayer;
  window.gtag = function () {
    // The Google tag consumes the original arguments object for each queued command.
    queue.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", MEASUREMENT_ID, {
    ...campaignParameters(location.search),
    page_location: analyticsLocation(location),
    page_referrer: referralOrigin(document.referrer),
    send_page_view: false,
    client_storage: "none",
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  if (document.readyState === "complete") loadGoogleTag();
  else window.addEventListener("load", loadGoogleTag, {once: true});
}

/** Defer the network request until the page's critical assets have loaded. */
function loadGoogleTag(): void {
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.appendChild(script);
}
