# AgentCarry binds AI coding handoffs to verified Git snapshots

[AgentCarry](https://github.com/cheah505-cyber/AgentCarry) surfaced on 2 January as a local tool for handing coding tasks between agents such as Codex, Claude Code, OpenCode and Cursor. It stores handoffs, tasks and verification evidence in SQLite, with Git boundaries to keep unrelated work from sharing the wrong context.

Its more interesting feature is the way it handles completed work. A different coding tool can pick up a task with the previous agent's notes, but a successful check is only valid while the code snapshot still matches the tested state.

## A passing test can become stale

For a handoff with an acceptance command, the developer approves the command, the agent runs it against the current snapshot and AgentCarry records the result.

If a file changes before the agent marks the task complete, the verification is stale. The task needs to be checked again. The repository documents this behaviour in its scratch demonstration and explains how to include specific Git-ignored files, such as an output report, when those files are part of the acceptance criteria.

Protected test and configuration files are checked against a task's baseline. A commit that weakens a test can still be flagged even if the new working tree is clean. This is especially useful when one agent has implemented a change and another inherits the task without its previous conversation.

## What a hook does not always catch

AgentCarry's maintainers [published an injected-case evaluation](https://github.com/cheah505-cyber/AgentCarry#readme) in which a previous coding session modified a protected test and committed it. Instructions in Markdown and the tested pre-commit hook each accepted the change in all four runs. With AgentCarry, none of the four accepted it: verification caught three cases, and in the fourth the agent stopped after reviewing the baseline.

This is a different question from the one [Rebut 1.0](/news/rebut-1-0-mutation-testing-ai-pull-requests/) addresses through mutation testing. AgentCarry checks the provenance of an acceptance result; Rebut can expose bugs the surviving assertions fail to detect. A team may benefit from both.

The MIT-licensed tool requires Node.js 24 and Git 2.31 or newer. Its handoff mechanism can be used on its own; verification adds a human approval step when acceptance policies change. Projects that already protect their test suite in CI may have fewer reasons to use that part, but a local record of what was verified remains useful when work spans multiple agents and sessions.
