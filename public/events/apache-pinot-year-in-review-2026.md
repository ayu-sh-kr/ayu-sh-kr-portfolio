# Apache Pinot 2026 Year in Review: APAC Meetup

When several dashboards share a database, a heavy query from one team can slow down a chart another team uses all day. That was one of the questions on the agenda at **StarTree’s Apache Pinot year-in-review meetup**. Pinot serves analytical queries over large datasets with low latency, so deciding which workloads can share capacity is part of keeping those charts responsive.

## Meetup schedule

| India (IST), Thu 10 Dec | UTC | Programme |
| --- | --- | --- |
| 15:00–16:30 | 09:30–11:00 | Online APAC year-in-review meetup |

The organiser listed a single discussion window. The announced line-up included Apache Pinot contributors and engineers working with the database at **Amar Ujala, Zenarate, Meesho, Blinkit, Flipkart, MiQ and StarTree**.

## Three questions on the agenda

**Which workloads need their own capacity?** Tenant isolation keeps one team’s queries from slowing down everyone else’s. The production track put capacity planning alongside tenant isolation. As several applications begin querying the same cluster, teams need to know when a busy workload merits its own capacity to protect response times.

**Which data needs to be served quickly?** Apache Iceberg and Delta Lake organise tables stored in a data lake. Pinot serves queries from applications that need quick responses. A dashboard might need today’s order counts to load immediately, while a monthly report can take longer to scan years of records. The meetup put those two access patterns in the same architecture discussion.

**What happens when agents start asking the questions?** A dashboard usually runs the same queries each time it loads. An agent can use one result to decide which query to run next, so one user request can produce several database calls. That makes it useful to measure query volume alongside the time users wait for an answer.

[StarTree’s Apache Pinot meetup listing](https://www.meetup.com/apache-pinot-bengaluru-by-startree/events/317400077/)
