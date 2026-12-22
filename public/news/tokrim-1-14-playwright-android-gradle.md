# Tokrim 1.14 trims Playwright and Android build logs for coding agents

**Tokrim 1.14** can now shorten Playwright test results and Android Gradle build logs before a coding agent reads them. The command-line tool, installed as `tkr`, filters routine output so a failed test or compiler error takes up more of the space available to the model.

The update also adds support for `bunx`, the Oxlint linter and the Oxfmt formatter.

## Which test results get shortened?

Run `tkr playwright test` and Tokrim can drop the stream of passing tests while keeping failures. Launch the Playwright UI, open a headed browser or start a debugging session and [Tokrim steps aside](https://github.com/devxdh/tokrim/commit/db5fae13842ad0ebe1c74d90548aa91923793aad). It also leaves machine-readable reports intact so the next tool can parse them.

On Android, Tokrim recognises Gradle tasks such as `assembleDebug` and `testDebugUnitTest`. It can strip repeated `UP-TO-DATE` lines and group warnings while preserving build errors. The agent can still go back to the raw log when it needs a detail the summary left out.

## How much context does that save?

A shorter log can change what the agent does next. In the maintainer’s [16-task Gemini evaluation](https://github.com/devxdh/tokrim/blob/v1.7.0/reports/agent_eval.md), the test harness cut off any command output longer than 24,000 characters and saved the rest to a file. Raw commands hit that limit 14 times. With **Tokrim 1.5.1**, every result fit.

Across those tasks, Gemini 3.1 Flash Lite Preview used **176,106 API tokens**, down 47% from 332,179 with raw commands. The agent recovered 38 of 43 expected facts, up from 36.

A [smaller run with Tokrim 1.13](https://github.com/devxdh/tokrim/blob/v1.14.0/reports/agent_eval.md) covered five tasks, including Git history and GitHub workflows. Token use fell 22.4%, and both runs recovered 11 of 13 facts.

Both evaluations predate the new integrations. For teams trying 1.14, a useful first check is whether the agent can identify the failing Playwright assertion or Gradle task from the first response, without reopening the log.
