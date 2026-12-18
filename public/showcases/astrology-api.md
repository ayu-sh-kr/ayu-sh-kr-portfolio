---
slug: astrology-api
title: Astrology API
tagline: Vedic and Western birth charts for apps and websites.
kind: product
year: 2026
status: active
stack: [HTTP, JSON, Astronomy]
---

A Western birth chart plots planets on a wheel. A Vedic kundli often shows them in a pair of grids. Both start with the same three details — a date, a time and a place.

I worked on [Astrology API at Melman Labs](https://astrology.melmanlabs.com/) so developers could use those calculations in their own interfaces. The API returns JSON, leaving the layout and drawing to the app.

## One moment, two charts

Take the example from the [developer guide](https://astrology.melmanlabs.com/docs/astrology-api-reference). The birth time is 5:30 pm in Mumbai on 1 January 2000. Sending the timestamp with its UTC offset keeps that moment unambiguous even when the server runs in another time zone.

The Western chart includes planetary longitudes and the boundaries between houses. The app uses those angles to place each planet on the wheel. For a Vedic chart, the same time and coordinates can produce both the main chart (D1) and the navamsa (D9). The app can display the two grids side by side.

## When a value is missing

Zero degrees is a real position on the wheel. If a calculation is unavailable and the app substitutes zero, it draws a planet in the wrong place.

That distinction matters in the API response. A request can succeed while part of a chart is unavailable. The `complete` flag and the `missing` list let the app show the positions it has and explain which ones it could not draw.

The [live playground](https://astrology.melmanlabs.com/) pairs each chart with its request and response, so you can trace a point on the wheel back to the number that put it there.
