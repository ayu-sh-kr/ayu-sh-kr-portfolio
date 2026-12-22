# Tokrim 1.14 trims Playwright and Gradle logs for AI agents

**Tokrim 1.14** can now filter Playwright test results and Android Gradle build logs before they reach a coding agent. The command-line tool removes routine output so a long run of passing tests is less likely to push a failure past the agent’s output limit.

The release also adds support for `bunx`, the Oxlint linter and the Oxfmt formatter.

## What the agent sees after a test run

With `tkr playwright test`, Tokrim can shorten the list of passing tests while keeping the failures. Add `--reporter=json` and it passes the output through unchanged. A tool expecting JSON can still parse the result.

The [Playwright integration](https://github.com/devxdh/tokrim/commit/db5fae13842ad0ebe1c74d90548aa91923793aad) also recognises explicit JUnit, HTML, blob and GitHub reporter flags. It leaves interactive runs alone, including sessions launched with `--ui` or `--debug`.

For Android builds, Tokrim recognises Gradle tasks such as `assembleDebug` and `testDebugUnitTest`. It strips repeated `UP-TO-DATE` lines, groups warnings and keeps build errors. The agent can reopen the raw log if it needs more detail.

## How much does shorter output save in API tokens?

In the maintainer’s [16-task Gemini benchmark](https://github.com/devxdh/tokrim/blob/v1.7.0/reports/agent_eval.md), the test harness truncated command output at 24,000 characters and saved the full log to a file. Raw commands hit that limit **14 times**. With Tokrim 1.5.1, every result fit.

Gemini 3.1 Flash Lite Preview used 176,106 API tokens across those tasks, **47% fewer** than the 332,179 it used with raw commands. The agent identified 38 of 43 expected facts, up from 36.

A [five-task evaluation of Tokrim 1.13](https://github.com/devxdh/tokrim/blob/v1.14.0/reports/agent_eval.md) shows why log size alone can be misleading. Tokrim cut command output by **86.4% in bytes**, while total API token use fell **22.4%**. The agent found 11 of 13 facts in both runs.

Both tests predate the Playwright and Android integrations. For those tools, the first thing to check is whether the agent can identify the failing assertion or build task without reading the log twice.
