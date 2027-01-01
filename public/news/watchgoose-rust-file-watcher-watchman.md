# Watchgoose brings Watchman-style file watching to Rust

[Watchgoose](https://github.com/watchgoose-dev/watchgoose), presented [on Hacker News on 1 January](https://news.ycombinator.com/item?id=51144440), is a Rust file watcher that can report the changes in a directory since a previous query. It offers both an in-process library called Gander and a daemon that accepts Watchman's protocol, with Jujutsu and Buck2 among the clients the project has tested.

Filesystem notifications can tell a build tool that something changed, but they do not always arrive in time or identify the final path after a rename. Watchgoose maintains a view of the watched tree and associates changes with a **clock**, a token representing a particular point in that watch's history.

## From a full scan to changed files

A first query gives the caller a view of a directory. A later query can use the earlier clock to request changes. If the clock belongs to an old watch, the project returns a fresh result instead of treating it as a valid incremental view. Its [design document](https://github.com/watchgoose-dev/watchgoose/blob/ded4f5ffbaf8034e6733bb0b858acfa8241c1d64/docs/design.md) also describes checks on paths where the operating system may omit notifications.

The two ways to use Watchgoose suit different developers:

- A Rust application can embed Gander, keeping watch state in its own process.
- A build system, editor and version-control tool can share a directory watch through the daemon.

That second option matters for large checkouts where several tools might otherwise maintain separate views of the same files.

## Where Watchman compatibility stops

The [compatibility guide](https://github.com/watchgoose-dev/watchgoose/blob/ded4f5ffbaf8034e6733bb0b858acfa8241c1d64/docs/watchman-compatibility.md) lists tested Jujutsu configurations on Linux, macOS, illumos and Windows, and Buck2 on Linux, macOS and Windows. It advises against Git's sample Watchman hook: after a daemon restart, Git can misinterpret a fresh listing and overlook deletions. Windows without a usable change journal has other documented gaps.

There is no packaged release yet. The MPL-2.0 project requires Rust 1.95 or later to build from source. For Jujutsu users trying a different filesystem monitor, a single repository is a sensible place to start; for application developers, Gander offers the same change-query model without provisioning a separate service.
