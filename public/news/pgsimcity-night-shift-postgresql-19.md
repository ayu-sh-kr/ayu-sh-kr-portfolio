# PGSimCity Night Shift turns PostgreSQL 19 changes into playable incidents

The trains still need to run. The database has just been upgraded, requests are taking three times as long, and the alert that used to track contention is quiet. In **PGSimCity Night Shift**, figuring out why the alert went quiet is part of getting the city through the night.

[Shared on Show HN on December 13](https://news.ycombinator.com/item?id=50880252), Night Shift is a first-person browser game built on the original [PGSimCity](https://github.com/NikolayS/PGSimCity). Its default mission starts with a fictional **PostgreSQL 18-to-19 upgrade** and takes the player through five incidents, from choosing a spare replica to planning a table rewrite around a final lock.

There’s a familiar idea here if you played [SimAnyCity, the OpenStreetMap city builder](/news/simanycity-openstreetmap-city-builder/). That game makes road access and electricity visible through what happens to a neighbourhood. Night Shift puts you on the other side of a working city: along the train route, looking at the database decisions that keep the ticketing system going. The two projects use cities to teach different systems.

## Why the pager goes quiet after the upgrade

In [A Silent Pager](https://nikolays.github.io/PGSimCity-NightShift/?mission=2&pg19=&sql=), the old alert looks for `BufferContent`. A buffer holds a database page in memory, and concurrent sessions can wait for a lock on that page. PostgreSQL 19 [replaced the old wait-event name](https://www.postgresql.org/docs/19/release-19.html) with three names that distinguish lock modes: `BufferShared`, `BufferShareExclusive` and `BufferExclusive`.

The game asks you to look up those names in `pg_wait_events`, the catalog view that describes the waits PostgreSQL can report. That view tells you **what to measure**, not which sessions are waiting right now. Once you wire up the new names, you can use the mission’s simulated readings to investigate why requests are still slow.

## Where the game runs real SQL

The [browser workstation](https://github.com/NikolayS/PGSimCity-NightShift#the-browser-workstation) has two kinds of evidence. The mission consoles show the simulated railway workload and database readings. The SQL window runs a **real PostgreSQL 19 engine in the browser** through PGlite, which packages PostgreSQL as WebAssembly. When you submit an answer, a separate database worker checks the returned rows against fresh exercise data. The accepted result can then change what happens in the city.

The project’s [lab notes](https://github.com/NikolayS/PGSimCity-NightShift/blob/main/POSTGRES-REVIEW.md) record what the creator checked with disposable PostgreSQL 18.7 and 19.0 clusters, including the wait-event change. The railway’s latency spike is a game input. The change in the wait names is something you can reproduce.

Back at the station, the quiet pager tells you that the alert stopped seeing the thing it was built to count. That’s a useful rehearsal for a real upgrade: **check what your dashboards count on the new version** before reading a sudden drop as a performance win.

## Sources

- [Play PGSimCity Night Shift](https://nikolays.github.io/PGSimCity-NightShift/?pg19)
- [Night Shift source, missions and SQL challenges](https://github.com/NikolayS/PGSimCity-NightShift)
- [PostgreSQL 19 release notes](https://www.postgresql.org/docs/19/release-19.html)
