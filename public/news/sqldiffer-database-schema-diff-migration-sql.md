# sqldiffer turns database schema drift into migration SQL

The migration log says staging and production are up to date. The next deploy still depends on a question the log can’t answer: do both databases have the same columns, indexes and constraints? A manual change can leave them out of step. That difference is **schema drift**.

[sqldiffer 2.0](https://github.com/sumeetchhetri/sqldiffer/releases/tag/2.0) compares the structure the databases actually report and writes SQL to bring one in line with the other. In the project’s PostgreSQL example, the same diff adds an `orders.status` column, renames an existing index and flags a column drop that would erase data. Reviewing those three changes tells you more about the release than another check of the migration log.

## From two schema snapshots to one migration

The tool splits the job between two Go binaries. **`schema_gen`** reads each database’s catalog, the record of what tables, indexes and other objects exist, and saves it to a versioned Protocol Buffers file. That snapshot contains object definitions rather than table rows. **`diff_gen`** reads the two files and generates the SQL offline. Both snapshots must come from the same database engine and use the same file format version.

In the [documented quick start](https://github.com/sumeetchhetri/sqldiffer/blob/2.0/README.md#quick-start), `dev.pbf` describes the desired schema and `prod.pbf` describes the one to change. The command writes the forward migration in one file and asks for a second file with the reverse changes:

```sh
diff_gen -f dev.pbf -d prod.pbf -t postgres -m shop_prod -n -r -o release
```

The output is ordered so that statements can find the objects they depend on. For example, the generator can remove a view that blocks a column type change before altering the column, then recreate the view. When two indexes have the same definition but different names, the default behavior is to emit a rename rather than drop and rebuild the index. PostgreSQL output wraps statements in a transaction by default; the project documents different behavior for MySQL, MariaDB, Oracle and SQL Server.

## What to review before applying the diff

In that same example, adding `orders.status` moves the database toward the desired schema. Dropping `customer.legacy_code` also moves it toward that schema, but it takes the old values with it. sqldiffer marks the drop as destructive and leaves it executable so it can still be reviewed as part of the migration. The reverse file can recreate the column’s structure; recovering its contents is a separate job.

The project’s [convergence tests](https://github.com/sumeetchhetri/sqldiffer/blob/2.0/docs/how-it-works.md#verified-by-convergence) show a useful release check: apply the migration to a disposable copy, extract the schema again and compare. With `--exit-code`, a clean comparison returns `0`, drift returns `1`, and an error returns `2`. That lets CI report an unexpected schema change without running the generated SQL against production.

Back at the release, the diff answers whether production still needs the status column and whether the index change is only a rename. The review answers the question the snapshots can’t: whether the team is ready to lose the old column. Keeping those two checks separate makes the migration easier to sign off on.

## Sources

- [sqldiffer 2.0 release](https://github.com/sumeetchhetri/sqldiffer/releases/tag/2.0)
- [The project's PostgreSQL diff example](https://github.com/sumeetchhetri/sqldiffer/blob/2.0/README.md#reading-a-diff)
- [Schema snapshots, statement order and convergence tests](https://github.com/sumeetchhetri/sqldiffer/blob/2.0/docs/how-it-works.md)
