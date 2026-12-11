# Wisp moves Claude Code and Codex sessions between machines

Closing your laptop halfway through a coding task leaves two things behind: the conversation that explains what the agent was doing, and the edits it hasn’t committed yet. A Git branch can give a second machine the committed code, but it won’t bring either of those along. [Wisp 0.1.0](https://github.com/caesarnine/wisp/releases/tag/v0.1.0), released December 11, packages both so a session can continue on a paired machine.

## What moves with the session

Say Codex has changed a test and you want to finish the run on a Linux box. Wisp pairs the laptop and the box over [Iroh](https://www.iroh.computer/), a peer-to-peer networking library. Each machine runs a small Rust service in the background. The service starts the agent’s own CLI on the machine doing the work, using the sign-in or API key already configured there.

When you move the session, Wisp packages the agent’s saved conversation and the Git changes, including staged and unstaged edits and untracked files. For **Claude Code, Codex, and Pi**, the receiving machine gets the agent’s native session data. For **Antigravity and OpenCode**, the documented handoff carries the transcript and Git changes instead. That gives a fresh session the conversation to read, even when the receiving CLI can’t resume the original session directly.

The division is visible in the [release’s workspace layout](https://github.com/caesarnine/wisp/blob/v0.1.0/README.md#building-from-source-and-workspace-layout). One module keeps Wisp’s timeline and approvals in SQLite. Another handles Git worktrees and changes to files. Driver adapters talk to the individual agent CLIs. Moving the code and conversation is different from moving the running process: plan to restart a test command on the destination if you still need its result.

## When the agent can stay where it is

If Codex is already running on the Linux box, you can leave it there and check the session from a browser or terminal. Wisp’s inbox groups runs that are working, ready, or waiting for you. That puts an approval prompt and the diff it refers to in reach without copying the session back to the laptop.

It solves a different problem from [Weft’s coordination between agents editing related code](/news/weft-ai-coding-agent-coordination/). Weft asks whether one agent’s edits conflict with another’s work. Wisp’s handoff asks whether the same task can continue with its history and files intact.

For that half-finished test, start with one small repo on two machines you control. Leave a change unstaged, move the session, and check for both the earlier conversation and the same Git diff before rerunning the test. If all you need is to review the result, leave the agent on its host and open the inbox instead.

## Sources

- [Wisp 0.1.0 documentation: supported agents, transfer modes and architecture](https://github.com/caesarnine/wisp/blob/v0.1.0/README.md)
- [The maintainer’s launch post on Show HN](https://news.ycombinator.com/item?id=50849927)
