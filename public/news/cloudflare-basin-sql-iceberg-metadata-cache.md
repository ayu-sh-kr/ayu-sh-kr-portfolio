# Cloudflare Basin SQL cuts Iceberg query latency by caching metadata

A dashboard can ask for the last hour of events and still wait before the engine reads a single row. The engine first has to find the files that make up the current table. In its December 7 update, Cloudflare said this metadata lookup accounted for more than half of total query time in Basin SQL. It changed what the engine retrieves and what it can reuse.

## What Basin SQL does before reading R2

[Basin SQL](https://developers.cloudflare.com/basin/sql/) is Cloudflare’s read-only SQL engine for Apache Iceberg tables managed by Basin Catalog. Iceberg keeps **snapshots**, records of which data files make up a table at a given point. The catalog tells the engine which table metadata to use. The underlying files live in R2 object storage.

For read queries and `DESCRIBE`, Basin SQL now asks for the snapshots referenced by branches and tags rather than the full table history. Cloudflare expects tables with long histories to benefit most from that change. Catalog responses are also gzip-compressed, so fresh metadata takes fewer bytes to transfer.

## How the metadata cache stays current

Basin SQL caches table metadata near its query compute. Each query still checks in with the catalog, identifying the metadata version it has. If that version is current, the engine can reuse it without downloading it again. If a write has committed a new version, the catalog returns updated metadata. The same check still authorizes the request against the caller’s API token.

That distinction matters for the dashboard: Basin SQL avoids downloading the same metadata when it can, then runs the query and reads the relevant table files from R2. It doesn’t serve the dashboard’s previous answer from this cache.

## What changed in the latency numbers

Across the successful queries in Cloudflare’s comparison, median latency fell from **2.16 s to 950 ms**. At p95, the point at or below which 95% of measured queries completed, latency fell from **10.5 s to 3.63 s**, about 65% lower. Those figures describe the queries Cloudflare measured; the benefit for an individual dashboard depends on how much of its wait was spent fetching metadata.

The update applies automatically. If that last-hour dashboard still feels slow, use [Basin SQL’s query-planning guidance](https://developers.cloudflare.com/basin-sql/reference/limitations-best-practices/#best-practices) to check whether its time filter lets the engine skip files. A quicker lookup helps the engine get to the scan sooner; the filter can help it read less once it gets there.

## Source

- [Cloudflare’s Basin SQL latency changelog](https://developers.cloudflare.com/changelog/post/2026-12-07-basin-sql-query-latency-improvements/)
