# sqldiffer turns database schema drift into migration SQL

The migration log says development and production are up to date. Do both databases still have the same columns, indexes and constraints? A manual change can leave them out of step. That difference is **schema drift**.

[sqldiffer 2.0](https://github.com/sumeetchhetri/sqldiffer/releases/tag/2.0) compares the structures the databases report and writes the SQL to bring them back in line. In the project’s PostgreSQL example, the script adds a new `orders.status` column. It also removes a column and an entire table from production. Only one of those two statements starts with `DROP`.

## From two schema snapshots to one migration

The first of sqldiffer’s two Go tools, **`schema_gen`**, reads each database’s catalog and saves the definitions of its tables, columns, indexes and other objects in a Protocol Buffers file. The snapshot contains **structure only**. The values in the rows stay in the database.

The second tool, **`diff_gen`**, compares the snapshots offline. Both must come from the same database engine and use the same file format version. With the reverse option enabled, the comparison produces two scripts, one for each direction.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="/news/assets/sqldiffer-database-schema-diff-migration-sql/schema-comparison.svg#still">
  <img src="/news/assets/sqldiffer-database-schema-diff-migration-sql/schema-comparison.svg" width="680" height="474" loading="lazy" alt="Two database catalogs feed a comparison of their schema definitions. The differences produce a forward migration and a reverse script.">
</picture>

In the [quick start](https://github.com/sumeetchhetri/sqldiffer/blob/2.0/README.md#quick-start), `dev.pbf` describes the desired schema and `prod.pbf` describes the database to change. The order matters. This command writes `release.sql` to bring production in line with development and `release_r.sql` to restore the original structure.

```sh
diff_gen -f dev.pbf -d prod.pbf -t postgres -m shop_prod -n -r -o release
```

## What changes in the tables

The [PostgreSQL example](https://github.com/sumeetchhetri/sqldiffer/blob/2.0/README.md#reading-a-diff) shows how the column definitions in production would change after applying `release.sql`.

<div class="schema-comparison">

| Column | Before | After |
| --- | --- | --- |
| `orders.status` | Absent | `text` with default `'new'` |
| `orders.total` | `numeric(10,2)` | `numeric(12,2)` |
| `customer.email` | `varchar(100)`, nullable | `varchar(200)`, required |
| `customer.legacy_code` | Present | Removed |

</div>

The email change takes **two statements**. One increases the length limit and the other sets `NOT NULL`. The new `open_orders` view uses `status` to select new orders, so sqldiffer adds the column before creating the view.

The index on `orders` also has a different name. Its definition matches on both sides, so sqldiffer renames `orders_cust` to `orders_customer_idx` in place. Adding a foreign key from `orders.customer_id` to `customer.id` completes the migration.

## Where the migration removes data

The script contains **nine statements**. Each block below represents one, grouped by the object it affects and the first word of the SQL. The striped blocks mark the two changes sqldiffer flags as destructive.

![Four ALTER statements affect orders and three affect customer. One customer ALTER removes a column. DROP removes the audit_tmp table, and CREATE adds the open_orders view.](/news/assets/sqldiffer-database-schema-diff-migration-sql/statement-chart.svg)

Counting only statements that start with `DROP` would miss the change to `customer`. PostgreSQL removes a column by altering the table that owns it.

```sql
ALTER TABLE customer
  DROP COLUMN legacy_code;
DROP TABLE audit_tmp;
```

The first removes every value in `legacy_code`. The second removes every row in `audit_tmp`. Both statements remain executable. The reverse script can recreate the column and table, but **neither snapshot contains the lost values**.

The project’s [convergence tests](https://github.com/sumeetchhetri/sqldiffer/blob/2.0/docs/how-it-works.md#verified-by-convergence) offer a useful release check. Apply the migration to a disposable copy, take another snapshot and compare it with development. With `--exit-code`, a match returns `0`, remaining differences return `1` and an error returns `2`.

A clean comparison confirms that the new `orders.status` column is in place. Before running the same script in production, the team still needs to decide which customer codes and audit records to keep and move those values somewhere safe.

## Sources

- [sqldiffer 2.0 release](https://github.com/sumeetchhetri/sqldiffer/releases/tag/2.0)
- [PostgreSQL migration used for the table and chart](https://github.com/sumeetchhetri/sqldiffer/blob/2.0/README.md#reading-a-diff)
- [How sqldiffer flags destructive changes and renames](https://github.com/sumeetchhetri/sqldiffer/blob/2.0/docs/reading-a-diff.md)
- [Schema snapshots, statement order and convergence tests](https://github.com/sumeetchhetri/sqldiffer/blob/2.0/docs/how-it-works.md)
