# Rust’s Temporal 1.0 fixes a daylight saving bug in ZonedDateTime

**Temporal 1.0** fixes a bug that could raise a `RangeError` when Rust developers changed just the month on a date. The change was as simple as moving noon in New York from March to June.

[V8](https://github.com/boa-dev/temporal/blob/v1.0.0/README.md), the JavaScript engine in Chrome and [Node.js](https://nodejs.org/en/blog/release/v26.0.0), uses the Rust library for its Temporal API. The December 20 release is available to Rust developers as [`temporal`](https://crates.io/crates/temporal), the new name for `temporal_rs`.

## What time is noon in New York?

A `ZonedDateTime` ties an exact instant to a time zone and a calendar. In the [project’s regression test](https://github.com/boa-dev/temporal/pull/783), the starting value is noon on March 1, 2024 in New York. Changing the month to June keeps the clock at noon, but daylight saving time puts New York an hour closer to UTC.

<div class="results-table">

| New York date | Local time | UTC |
| :--- | :--- | :--- |
| March 1 | 12:00 | 17:00 |
| June 1 | 12:00 | 16:00 |

</div>

By default, `ZonedDateTime::with` rejected the change because the original UTC offset of `−05:00` was wrong for June. Version 1.0 keeps the original offset only when it’s valid for the new date. Here it picks `−04:00` and returns **noon on June 1**.

## Seven reads, one conversion

An [October performance report](https://github.com/boa-dev/temporal/issues/756) found that reading the hour seven times from the same object took almost as long as reading seven different fields. On an Apple M1 Max running Node.js 26.12 with `temporal_rs` 0.2.3, the median across three runs was 369 nanoseconds for seven reads of the hour and 372 for seven different fields.

The library already stored the UTC offset, but every field read converted the instant back to a local date and time. Asking for the hour twice meant doing that conversion twice.

Temporal 1.0 [calculates and stores the local date and time](https://github.com/boa-dev/temporal/pull/757) when it creates the object. Construction takes longer, but reading the year, month, day and hour now reuses the same result.

Rust projects moving to 1.0 need **Rust 1.95** or later. The deprecated `temporal_rs` 1.0 crate re-exports the new library, so teams can upgrade first and switch their imports to `temporal::` separately.
