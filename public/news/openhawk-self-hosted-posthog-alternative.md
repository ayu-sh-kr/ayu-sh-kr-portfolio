# OpenHawk is a self-hosted PostHog alternative for Cloudflare

Every App has released [OpenHawk](https://github.com/every-app/openhawk), an MIT-licensed analytics platform that runs in your own Cloudflare account. If your app already uses `posthog-js` or `posthog-node`, you can keep the calls that track signups, purchases and errors.

OpenHawk’s demo dashboard shows **15 payment timeouts** at a fictional balloon tour company. How many customers gave up after a timeout?

[![OpenHawk dashboard for Bob’s Balloon Co. showing checkout starts, completed bookings and 15 payment timeout errors.](/news/assets/openhawk-self-hosted-posthog-alternative/dashboard.png)](/news/assets/openhawk-self-hosted-posthog-alternative/dashboard.png)

*The top right chart counts checkout starts and completed bookings. [Screenshot by Every App](https://github.com/every-app/openhawk/blob/main/docs/images/dashboard.png).*

## What can OpenHawk replace in PostHog?

The chart shows more checkout starts than completed bookings, but the bars count events. One customer could retry a payment three times and still book a flight.

[PostHog’s funnel report](https://posthog.com/docs/product-analytics/funnels) can count each customer once, require the steps to happen in order and show recordings of people who dropped out. OpenHawk captures the same events and recordings, but it has **no built-in funnel report**. You’d have to match each customer’s errors to any bookings they made afterwards.

<div class="dependency-table" role="region" aria-label="OpenHawk and PostHog Cloud features" tabindex="0">

| Feature | OpenHawk | PostHog Cloud |
| :--- | :--- | :--- |
| Autocapture and user profiles | Yes | Yes |
| Replay and console logs | Yes | Yes |
| Error tracking and source maps | Yes | Yes |
| Dashboards and SQL | HawkQL | HogQL |
| Funnels and retention reports | No | Yes |
| Feature flags and experiments | No | Yes |

</div>

OpenHawk’s [HawkQL](https://github.com/every-app/openhawk/blob/main/docs/api.md#differences-from-posthog) can query events and sessions. Some HogQL functions are missing, so existing PostHog queries may need a rewrite.

## How hard is it to switch from PostHog?

PostHog Cloud hosts the service for you. With OpenHawk, most of the work comes before you touch the app. [OpenHawk’s EveryApp installer](https://github.com/every-app/openhawk/blob/main/docs/self-hosting.md) needs Node.js 24.22 or later, a domain on Cloudflare DNS, a Workers Paid plan, R2 storage and a Cloudflare API token.

For a direct switch in the browser, change the project token and `api_host` in `posthog.init`. In Node.js, the equivalent setting is `host`. On Cloudflare, the first event can take up to 20 minutes to appear after installation. Subsequent events usually show up in about two minutes.

[![OpenHawk’s setup panel with a sample project token, the local API host and session recording switched off.](/news/assets/openhawk-self-hosted-posthog-alternative/setup.png)](/news/assets/openhawk-self-hosted-posthog-alternative/setup.png)

*The [local development build](https://github.com/every-app/openhawk/blob/main/docs/development/README.md) fills in the browser snippet. “Use it instead” accepts an existing project token.*

There’s also a [side-by-side migration](https://github.com/every-app/openhawk/blob/main/docs/how-to-incrementally-migrate.md). Keep the original token, point the SDK at OpenHawk and set `FORWARD_TO` to PostHog’s ingestion host. Both services receive the data while PostHog continues to evaluate feature flags.

Reapply your PostHog privacy settings before enabling session recording. Any flags your app still depends on will stop working when you turn off forwarding.

Once the first event arrives, the **Errors** page offers a quick check. Choose **Send test error** and look for `OpenHawkTestError` in the active issues.

[![OpenHawk’s Errors page lists a single OpenHawkTestError with medium severity.](/news/assets/openhawk-self-hosted-posthog-alternative/errors.png)](/news/assets/openhawk-self-hosted-posthog-alternative/errors.png)

*The built-in test error, captured in the local project after a sample checkout event.*

## How much do five million events cost?

Every App [estimates a monthly Cloudflare bill of **$14**](https://github.com/every-app/openhawk/blob/main/docs/costs.md) for five million events, 50,000 web recordings and 5,000 errors. Its model assumes a year of stored events and five people opening the dashboard ten times each workday.

At [PostHog Cloud’s published rates](https://posthog.com/pricing.md), the same traffic costs **$325.40** if every event is anonymous. That includes $152.90 for analytics and $172.50 for replay. The errors fall within the free allowance. Processing all five million events with person profiles adds $407.10, bringing the total to **$732.50**.

OpenHawk [stores raw events in R2](https://github.com/every-app/openhawk/blob/main/docs/architecture.md) and keeps hourly counts, profiles and error summaries in Cloudflare D1. Every App puts the likely bill between $11 and $17 depending on dashboard use and Cloudflare Pipelines charges.

At that volume, the maintainers expect D1’s 10 GB to last [about 14 months](https://github.com/every-app/openhawk/blob/main/docs/maintenance.md#database-size). Once it fills up, events still land in R2, but the dashboard stops updating. For higher volumes, they recommend [starting with PlanetScale Postgres](https://github.com/every-app/openhawk/blob/main/docs/self-hosting-with-planetscale.md).
