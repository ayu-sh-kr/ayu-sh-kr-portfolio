# Four developer tools worth a look: Ferrow, Mead, Pushq and Duckcat

An agent tidies your project notes, but you want to undo just one change. Your app needs to send a reminder tomorrow, but it already knows how to send one when an HTTP request comes in. Ferrow and Pushq take on those two chores. Alongside them, Mead gives Homebrew a Mac interface and Duckcat brings a desktop SQL workspace to DuckDB.

## Ferrow records changes an agent makes to Markdown

[Ferrow](https://ferrow.ai/) uses an ordinary folder of Markdown files as its workspace. When the agent rewrites a brief or adds a note, Ferrow records the edit. The CLI can reverse a recorded change by ID, and the reversal gets its own log entry. The files remain readable in another editor if you stop using Ferrow.

That is useful when the agent touched three files and only got one change wrong. The vault lives on disk; model processing depends on what you connect. Use a hosted model and Ferrow still calls that provider.

## Mead shows the Homebrew commands behind its Mac interface

[Mead](https://getmead.app/) gives Homebrew users a native Mac app for searching packages, seeing what is outdated, and running maintenance commands such as `brew doctor`. It runs the existing `brew` commands and streams their output, so you can see why an update stalled rather than getting only a progress indicator.

The project is **pre-alpha**, with unsigned builds for Intel and Apple Silicon. Its useful addition is the view it gives you of the package manager you already use.

## Pushq schedules work your app already handles over HTTP

[Pushq](https://github.com/blissfulrays/pushq) is a self-hostable task queue that sends work to an HTTP endpoint. An app can enqueue a reminder for tomorrow and let Pushq call the existing handler when it is due. The queue manages scheduling, retries and rate limits. It uses SQLite for a single instance and supports PostgreSQL for multiple replicas.

Delivery is **at least once**, so a handler can see the same task again. For a reminder endpoint, keep a record of which task IDs have already sent a message. That keeps the queue’s retries from becoming duplicate reminders.

## Duckcat gives DuckDB a desktop SQL workspace

[Duckcat](https://github.com/mengdu/duckcat) is a desktop client for DuckDB. It puts SQL tabs, a table browser and result export in one place. If you have a local dataset and want to inspect the tables, run a query and hand someone a CSV, you can do that from the same window. The **0.1.0** release has builds for macOS, Windows and Linux; the Mac build is unsigned.

The practical test is where each tool saves a step without making the next one harder. Ferrow leaves you with Markdown, Mead shows the actual Brew command, Pushq calls a handler your app already owns, and Duckcat gives you SQL results you can take elsewhere.
