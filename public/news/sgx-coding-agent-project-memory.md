# SGX gives coding agents project memory that lives in Git

A pull request can explain why a shortcut was rejected. Months later, a coding agent can find the function in seconds and still never see that discussion. **SGX** is a local developer tool that brings decisions like these into Claude Code and Codex when they work on the relevant code.

## Notes follow the code they describe

A team can attach a decision, rule, or gotcha to a file or function. Suppose a report deliberately uses UTC because billing closes at midnight UTC. Put that rule next to the report function as a Markdown note in `.sgx/notes/`, and Git carries it to teammates alongside the code. SGX can surface the note when an agent opens the file, and flag it for review when the function body changes. Agents can propose notes; people can accept, edit, or retire them.

Underneath, SGX uses **Tree-sitter** to identify functions and classes and keeps a local SQLite index. Hooks can add relevant excerpts to a prompt or bring up related notes during a file read. A local dashboard shows the change’s affected code and, from the agent’s transcript, which tests ran after the last edit.

## Finding the rule is only half the job

In the project’s December 5 tests, Codex surfaced a fixture’s no-retry rule in all three runs with SGX, versus none without it. It still added the retry in one of those runs. The maintainer also found that SGX reduced input tokens on code questions but increased them for a rename that brought many references into context.

That’s where SGX fits alongside [code-search tools like Jevgrep](/news/jevgrep-jev-agent-code-search/): finding the right function and knowing **why it behaves that way** are different jobs. Keep the UTC decision in Git so the next agent finds it, and keep the midnight-boundary test so you know the edit respected it.

## Sources

- [SGX project documentation](https://sgx.sh/)
- [The maintainer’s benchmark runs and test setup](https://github.com/TimMikeladze/sgx/blob/main/docs/v2/agents.md)
