# PGSimCity Night Shift turns PostgreSQL 19 debugging into a game

The railway has sold **10,000 tickets** for the first train of the morning. The platform is empty. The query that checks tickets at the gate has rejected every passenger.

That’s one of five incidents in the opening mission of [PGSimCity Night Shift](https://nikolays.github.io/PGSimCity-NightShift/?pg19), a first-person browser game that puts you in charge of the railway’s database. You have until sunrise to move it from PostgreSQL 18 to 19 while stations across the city keep selling tickets.

Nikolay Samokhvalov [shared the game on 13 December](https://news.ycombinator.com/item?id=50880252). He turned a handful of changes from the PostgreSQL 19 release notes into a night shift on the island he built for [PGSimCity](https://github.com/NikolayS/PGSimCity).

Our [earlier look at SimAnyCity](/news/simanycity-openstreetmap-city-builder/) followed the streets of Barcelona from above to see which homes had road access. In Night Shift, you walk between buildings to investigate each incident. Your first stop is Backend Row, where you inspect three spare servers and choose one to take over ticket sales.

## Why the alert goes quiet after the upgrade

After the switch, requests take **three times as long**. Yet the dashboard shows zero waits for a lock that used to hold up queries.

When several queries try to update the same page of data in memory, each needs a lock so it can make its changes in turn. PostgreSQL 18 reported those waits under `BufferContent`. [PostgreSQL 19](https://www.postgresql.org/docs/19/release-19.html) moved them into a new `Buffer` category and split them by the kind of lock requested.

In [A Silent Pager](https://nikolays.github.io/PGSimCity-NightShift/?pg19&mission=2&sql), you query `pg_wait_events`, PostgreSQL’s directory of possible waits. The old rule still looks for a name that has disappeared. To get the alert working again, you need three names in its place — `BufferShared`, `BufferShareExclusive` and `BufferExclusive`.

The alert can now tell you what the queries are waiting for. To find out **where they’re queuing**, you follow a trace to a single page holding several busy counters. You replay the rush with three layouts, looking for one that spreads the writes across enough pages to cut the queue while staying within the railway’s disk budget.

## Why NOT IN with NULL rejects every ticket

Back at [the passenger gate](https://nikolays.github.io/PGSimCity-NightShift/?pg19&mission=3&sql), the railway checks each ticket against a list of blocked IDs. The list has two entries. One is a blocked ticket. The other is `NULL`, an unknown ID.

The gate uses SQL’s [`NOT IN` operator](https://www.postgresql.org/docs/19/functions-subquery.html#FUNCTIONS-SUBQUERY-NOTIN). A ticket that matches the blocked ID fails the check. For every other ticket, the database can’t tell whether it matches the missing ID. The answer is unknown, and a `WHERE` clause only admits rows where the answer is true.

You can reproduce the problem in PostgreSQL with two expressions. Imagine ticket 42 is valid and ticket 7 is blocked.

```sql
SELECT 42 NOT IN (7, NULL) AS with_unknown,
       42 NOT IN (7) AS without_unknown;
```

The first result is `NULL`. The second is `true`. Filtering out the missing ID lets ticket 42 through while ticket 7 remains blocked.

You can try the fix in the game’s [SQL console](https://github.com/NikolayS/PGSimCity-NightShift#the-browser-workstation). The railway traffic is simulated, but **PGlite runs PostgreSQL 19 in your browser**. The game tests your query against five passenger lists, including one where every ticket is blocked.

Add `WHERE id IS NOT NULL` to the query that reads the blocked list and the passenger count jumps from zero to **9,999**. The gate turns away just one passenger. The morning train can leave.

## Sources

- [PGSimCity Night Shift missions and SQL challenges](https://github.com/NikolayS/PGSimCity-NightShift)
- [PostgreSQL 18 and 19 lab results for each incident](https://github.com/NikolayS/PGSimCity-NightShift/blob/main/POSTGRES-REVIEW.md)
- [PostgreSQL 19 release notes](https://www.postgresql.org/docs/19/release-19.html)
