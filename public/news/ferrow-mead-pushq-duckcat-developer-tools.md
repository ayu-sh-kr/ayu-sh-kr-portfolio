# Four developer tools for Markdown, Homebrew, HTTP jobs and DuckDB

An AI assistant tidying a project brief can change a delivery date as easily as it fixes a typo. Ferrow keeps a record of those edits so the author can take one back. Three other releases cover different parts of a developer’s day. Mead puts Homebrew updates in a Mac app, Pushq delivers scheduled jobs to a web application, and Duckcat 0.1.0 brings a desktop query editor to DuckDB.

## Ferrow keeps an undo history for AI edits to Markdown

[Ferrow](https://ferrow.ai/) works in a folder of ordinary Markdown files. Before an automated task can change a file, it has to declare which paths it may write to. A task set up to organise meeting notes can have access to that folder alone.

If a revised brief contains the wrong date, the author can use `ferrow log` to find the edit and `ferrow log revert <id>` to reverse it. The reversal gets its own entry, so the history shows both the change and the correction. The files stay on disk and open in any text editor. The model can run on the same computer or through a provider chosen by the author.

## Mead shows which Homebrew packages need an update

Homebrew installs and updates software on a Mac. [Mead](https://getmead.app/) gives it a graphical interface, with command-line tools and desktop apps in one list. A user can filter for outdated packages, select the ones to upgrade and watch Homebrew’s output as it runs. If an upgrade stops, the error is visible in the same window.

Mead can also export a **Brewfile**, a list of packages that Homebrew can use to recreate the setup on another Mac. The app requires an existing Homebrew installation. Its pre-alpha builds for Intel and Apple Silicon Macs are unsigned.

## Pushq schedules HTTP requests and retries failed jobs

A booking app might need to send a reminder the day before an appointment. With [Pushq](https://github.com/blissfulrays/pushq), the app adds the reminder to a queue when the booking is made. At the scheduled time, Pushq sends an HTTP request to the part of the app that sends the message. Each queue has its own delivery rate, so a morning’s worth of reminders can go out at a pace the email service accepts.

A retry matters if the app sends the email but its reply never reaches Pushq. The queue may deliver the task again with the same ID. The app can use that ID with an email provider that supports duplicate protection, so a second attempt doesn’t mean a second reminder. Pushq offers a hosted service and a self-hosted version that uses SQLite on one server or PostgreSQL across several.

## Duckcat 0.1.0 brings a desktop SQL editor to DuckDB

DuckDB can analyse data on a laptop without a separate database server. [Duckcat](https://github.com/mengdu/duckcat) adds a window for browsing tables and columns, writing SQL queries and exporting the results. [Version 0.1.0](https://github.com/mengdu/duckcat/releases/tag/v0.1.0) ships for macOS, Windows and Linux. The Mac build is unsigned.

Consider a local database of website visits, like the one [Tiny Traffic uses for analytics](/news/tinytraffic-self-hosted-web-analytics/). To find the busiest pages, an analyst can inspect the table, write a query that counts visits by page and export the result as a CSV for a colleague. Duckcat keeps the saved query handy when it’s time to run next month’s report.
