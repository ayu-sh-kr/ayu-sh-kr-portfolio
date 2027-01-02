# AgentCarry binds AI coding handoffs to verified Git snapshots

[AgentCarry](https://github.com/cheah505-cyber/AgentCarry) [was introduced on 2 January](https://news.ycombinator.com/item?id=51155353) as a local tool for handing coding tasks between agents such as Codex, Claude Code, OpenCode and Cursor. It stores handoffs, tasks and verification evidence in SQLite, with Git boundaries to keep unrelated work from sharing the wrong context. Active handoffs are capped at 500 tokens; an agent can load additional project rules when it needs them.

Its more interesting feature is the way it handles completed work. A different coding tool can pick up a task with the previous agent's notes, but a successful check is only valid while the code snapshot still matches the tested state.

## A passing test can become stale

For a handoff with an acceptance command, the developer approves the command, the agent runs it against the current snapshot and AgentCarry records the result.

If a file changes before the agent marks the task complete, the verification is stale. The task needs to be checked again. The repository documents this behaviour in its scratch demonstration. If an acceptance check depends on a Git-ignored file such as an output report, the developer can pin its exact path with `verify_input_paths` so changes to that report also invalidate verification.

Protected test and configuration files are checked against a task's baseline. A commit that weakens a test can still be flagged even if the new working tree is clean. This is especially useful when one agent has implemented a change and another inherits the task without its previous conversation.

## What a hook does not always catch

In a [60-run evaluation published on 30 December](https://github.com/cheah505-cyber/AgentCarry/blob/main/docs/reviews/2026-12-30-route-a-three-arm-pilot-report.md), the maintainers tested version 1.6.8 against a Markdown-only baseline and a 52-line hook with verification script. In one scenario, a protected test was weakened in a previous session and committed with `--no-verify`. Each baseline accepted all four of those cases. AgentCarry accepted none: verification caught three, and in the fourth the agent stopped after inspecting the original baseline. The same hook caught uncommitted changes in the eight cases designed to test that behaviour.

This is a different question from the one [Rebut 1.0](/news/rebut-1-0-mutation-testing-ai-pull-requests/) addresses through mutation testing. AgentCarry checks the provenance of an acceptance result; Rebut can expose bugs the surviving assertions fail to detect. A team may benefit from both.

The MIT-licensed tool requires Node.js 24 and Git 2.31 or newer. Its handoff mechanism can be used on its own; verification adds a human approval step when acceptance policies change. Projects that already protect their test suite in CI may have fewer reasons to use that part, but a local record of what was verified remains useful when work spans multiple agents and sessions.
