# sqldiffer 2.0 flags destructive migration SQL and schema drift in CI

An email address that fits in a shop’s development database can be too long for production. Both databases have an email column. They may even show the same migration history if someone changed the limit by hand.

When a database’s structure diverges from what the team expects, that’s **schema drift**. Sumeet Chhetri’s **sqldiffer** finds differences like these and generates the SQL to bring two schemas into sync. Its latest release, **version 2.0**, also highlights changes that would erase data.

## How sqldiffer compares database schemas

Chhetri released [sqldiffer in 2019](https://github.com/sumeetchhetri/sqldiffer/releases/tag/1.0) as a pair of tools written in Go. One reads a database’s catalog and saves a snapshot of its tables, columns, indexes and constraints. The other compares two snapshots offline. It can produce a migration to make one database match the other and a rollback to restore the original structure.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="/news/assets/sqldiffer-database-schema-diff-migration-sql/schema-comparison.svg#still">
  <img src="/news/assets/sqldiffer-database-schema-diff-migration-sql/schema-comparison.svg" width="680" height="474" loading="lazy" alt="Two database catalogs feed a comparison of their schema definitions. The differences produce a forward migration and a reverse script.">
</picture>

To **detect schema drift**, a team can compare production with a database rebuilt from the same migration history. Any difference between them is a change the migration log alone can’t explain.

Before a deployment, the team can also compare production with the next release. That comparison includes planned changes and gives reviewers a preview of the migration.

## What changed in sqldiffer 2.0

[Version 2.0](https://github.com/sumeetchhetri/sqldiffer/releases/tag/2.0), released on December 12, summarises the proposed changes and marks destructive operations next to the SQL that would run. It also recognises when an index or constraint has a different name but the same definition, so it can rename the object in place.

A new option lets a **continuous integration (CI)** job fail when the schemas differ. Reviewers get the proposed SQL without making any changes to production.

sqldiffer supports PostgreSQL, MySQL, MariaDB, Oracle and SQL Server. Each comparison uses two snapshots from the same database engine.

## A PostgreSQL schema diff for an online shop

In the shop database used to demonstrate sqldiffer, production accepts email addresses up to 100 characters long. Development allows 200.

The development database also has a view called `open_orders`, a saved query that lists orders with the status `new`. Production lacks the `status` column that the query reads.

sqldiffer puts the new column ahead of the query that needs it. The table shows the four column changes it proposes for production.

<div class="schema-comparison">

| Column | Before | After |
| --- | --- | --- |
| `orders.status` | Absent | `text` with default `'new'` |
| `orders.total` | `numeric(10,2)` | `numeric(12,2)` |
| `customer.email` | `varchar(100)`, nullable | `varchar(200)`, required |
| `customer.legacy_code` | Present | Removed |

</div>

The change to `customer.email` takes two statements. One doubles the length limit. The other makes an email address mandatory.

The comparison produces **nine SQL statements** in all. Four change the orders table, including an index rename and a foreign key linking each order to a customer. The striped blocks below mark the two changes that remove data.

![Four ALTER statements affect orders and three affect customer. One customer ALTER removes a column. DROP removes the audit_tmp table, and CREATE adds the open_orders view.](/news/assets/sqldiffer-database-schema-diff-migration-sql/statement-chart.svg)

Only one of those statements begins with `DROP`. It removes an entire table, `audit_tmp`. The other begins with `ALTER TABLE` and removes the `legacy_code` column from every customer record. A rollback can recreate the table and column, but the snapshots contain **none of the deleted values**.

Back at the shop, raising the limit to 200 characters would let production accept the same long addresses as development. Making email mandatory is a separate decision. If any existing customer has a null email address, PostgreSQL will reject that change. Seeing both changes in the schema diff gives the team a chance to check those records before the deployment.

## Sources

- [sqldiffer 2.0 release and downloads](https://github.com/sumeetchhetri/sqldiffer/releases/tag/2.0)
- [Changes between versions 1.0.4 and 2.0](https://github.com/sumeetchhetri/sqldiffer/compare/1.0.4...2.0)
- [PostgreSQL example behind the table and chart](https://github.com/sumeetchhetri/sqldiffer/blob/2.0/README.md#reading-a-diff)
- [Schema drift detection in CI](https://github.com/sumeetchhetri/sqldiffer/blob/2.0/docs/run-in-ci.md)
