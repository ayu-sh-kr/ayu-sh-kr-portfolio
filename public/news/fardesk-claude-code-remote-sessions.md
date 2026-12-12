# Fardesk lets you answer a local Claude Code session from your phone

You leave a Claude Code session working on a change and step away from the computer. It stops to ask which test to run. **Fardesk** brings that question to an iPhone or iPad so you can answer it while the checkout and the work stay on the original machine.

## How the phone finds the running session

A background service called `fardeskd` runs alongside Claude Code on each Mac or Linux machine you pair. It reads local transcripts for conversation history and uses Claude Code hooks, events emitted as the session works, to track its state. The phone connects to the service over your private Tailscale network. If you run several computers, you can use an always-on one as a hub and pair the phone once.

![The Fardesk app exchanges session status and replies over Tailscale with a daemon on the computer running Claude Code. The checkout and transcript stay on that host.](/news/assets/fardesk-claude-code-remote-sessions/session-on-origin.svg)

Sessions started from the phone run on the selected computer through the Claude Agent SDK. For a session you started in a terminal, Fardesk can show the transcript and state. Sending input into that same terminal session depends on the terminal integration: the project documents support for **tmux** and **Ghostty**. Its takeover option can instead resume the saved conversation in a daemon-managed session on the same host.

## What changes when you leave the desk

Pairing gives the phone a revocable token. The daemon can act as your user on the host, so keep normal permission prompts on and limit access to devices you trust. The app uses Tailscale for session traffic; optional push notifications are a separate path. The [project's demo mode](https://fardesk.franzai.com/support/) gives you a look at the interface with sample data before pairing a computer.

For the waiting test, Fardesk is useful when the host can stay awake and connected: review the prompt, choose the test and let the original checkout carry on. If you need to shut that computer down and continue on another one, [Wisp's session handoff](/news/wisp-coding-agent-session-handoff/) covers a different job: carrying agent history and uncommitted changes to the new machine.

## Sources

- [Fardesk architecture: terminal sessions, daemon-managed sessions and the optional hub](https://github.com/franzenzenhofer/fardesk-open-source/blob/main/docs/ARCHITECTURE.md)
- [Fardesk pairing and supported devices](https://fardesk.franzai.com/support/)
- [Fardesk security model](https://github.com/franzenzenhofer/fardesk-open-source/blob/main/SECURITY.md)
