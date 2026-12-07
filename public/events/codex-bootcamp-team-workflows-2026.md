# Codex Bootcamp 201: Team Workflows

On one developer's machine, “run the tests” means a familiar command, a local service and a test database that's already running. A teammate opening a fresh checkout can lose an afternoon discovering those assumptions. Giving Codex the same request exposes the same gaps. OpenAI Academy's intermediate bootcamp looks at which parts of that working knowledge belong in the repository and which actions still need a developer's approval.

**Lisa Preissler**, AI Deployment Manager at OpenAI, and **Tanner Wride**, a member of OpenAI's deployment team working with builders, present the hour together. The session is aimed at people who already use Codex for individual tasks and want teammates to be able to repeat a workflow across checkouts or projects.

## Livestream times

| Milestone | UTC | India |
| --- | --- | --- |
| Session starts | Thu 10 Dec, 18:00 | Thu 10 Dec, 23:30 IST |
| Session ends | Thu 10 Dec, 19:00 | Fri 11 Dec, 00:30 IST |

## What the team can share

**Repository guidance and permissions.** Take a pull request that touches the database. The repository can tell Codex how to start the local test service, where migrations live and which checks reviewers expect. Sandbox and approval settings answer a different question about which actions it can carry out. Writing down a command gives the agent context. Deciding whether it may execute that command against a particular environment is a separate team decision.

**Tools and recurring work.** The Model Context Protocol (MCP) lets Codex connect to external tools. A reusable skill can capture the steps for a recurring job, such as checking a change against a release checklist. An automation can start recurring work on a schedule. For a first shared workflow, a good test is whether a second developer can use the same instructions and understand the resulting changes without asking the author to interpret them.

**Working in parallel.** Git worktrees give separate jobs their own working files. One checkout can stay on a release fix while a longer refactor runs in another. Each change still comes back through review, where the team can inspect the diff and test the combined result. That makes a familiar, slightly awkward repository task a good example to bring to the session.

[OpenAI Academy programme and registration](https://academy.openai.com/public/clubs/builders-etkn1/events/codex-bootcamp-201-team-workflows-d1w8vdodq7) · [Git worktree reference](https://git-scm.com/docs/git-worktree)
