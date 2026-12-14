# Codex Bootcamp 201: Team Workflows

On one developer's machine, “run the tests” means a familiar command, a local service and a test database that's already running. A teammate opening a fresh checkout can lose an afternoon discovering those assumptions. Giving Codex the same request exposes the same gaps. OpenAI Academy's intermediate bootcamp looks at which parts of that working knowledge belong in the repository and which actions still need a developer's approval.

OpenAI Academy lists **Lisa Preissler** and **Piyush Bhandari**, both Builder Enablement Leads, as speakers for the 10 December session. The bootcamp is aimed at people who already use Codex for individual tasks and want teammates to be able to repeat a workflow across checkouts or projects.

## Original livestream

| Organizer time (GMT), Thu 10 Dec | Programme |
| --- | --- |
| 18:00–19:00 | Team Workflows livestream |

## What the team can share

**Repository guidance and permissions.** Take a pull request that touches the database. The repository can tell Codex how to start the local test service, where migrations live and which checks reviewers expect. Sandbox and approval settings answer a different question about which actions it can carry out. Writing down a command gives the agent context. Deciding whether it may execute that command against a particular environment is a separate team decision.

**Tools and recurring work.** The Model Context Protocol (MCP) lets Codex connect to external tools. A reusable skill can capture the steps for a recurring job, such as checking a change against a release checklist. An automation can start recurring work on a schedule. For a first shared workflow, a good test is whether a second developer can use the same instructions and understand the resulting changes without asking the author to interpret them.

**Working in parallel.** Git worktrees give separate jobs their own working files. One checkout can stay on a release fix while a longer refactor runs in another. Each change still comes back through review, where the team can inspect the diff and test the combined result. Try the same split on a familiar repository task before relying on it for a larger change.

## Watch the recording

[Watch the December 10 replay on OpenAI Academy](https://academy.openai.com/public/videos/december-10-codex-bootcamp-201-2026-12-11). The Academy asks viewers to sign in or join to play the video. Its event page also lists the December 10 slides.

[OpenAI Academy programme and slides](https://academy.openai.com/public/clubs/builders-etkn1/events/codex-bootcamp-201-team-workflows-d1w8vdodq7) · [Git worktree reference](https://git-scm.com/docs/git-worktree)
