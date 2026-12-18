# How Fardesk lets you answer Claude Code prompts from an iPhone

Claude Code is working through a change when it asks which test to run. You’ve already stepped away from your desk, so the session waits for an answer. **Fardesk** shows the question on an iPhone or iPad and sends your reply back to the computer running the session.

## What runs on the iPhone and what stays on the host?

A background service called `fardeskd` runs on the Mac or Linux host. It reads local transcripts for conversation history and listens for Claude Code hooks, which tell it when a session is working, waiting for input or asking for permission. The app connects to that service over Tailscale and receives session updates as they happen. The running process and checkout stay on the host.

![A Claude Code prompt reaches the phone through the Fardesk daemon and Tailscale. The selected reply returns to the same session, which runs the test in its local checkout and sends the result back.](/news/assets/fardesk-claude-code-remote-sessions/session-on-origin.svg)

If you started Claude Code in a terminal, Fardesk can show its transcript and state. To type into that same terminal session, it uses tmux or Ghostty. Fardesk can also take over a session by stopping the terminal process and resuming the conversation on the same host under the daemon. Sessions started from the app run on the selected host through the Claude Agent SDK.

## Pairing with one computer or several

Pairing gives the app a revocable token tied to its Tailscale device. The daemon runs under your user account on the host. You can pair the app directly with each computer or use an always-on computer as a hub for several hosts. Optional push alerts have a separate connection from the session traffic. The app’s demo mode lets you browse sample sessions before pairing.

When Claude Code is waiting on a test choice, you can answer from your phone while the host stays awake and connected. The test then runs in the same checkout where the work started. For work that needs to move to another computer, [Wisp’s session handoff](/news/wisp-coding-agent-session-handoff/) picks up the session history and uncommitted edits on the new machine.

For a first test, pair one computer and ask Claude Code to run a familiar test in a sample project. When the question appears on your phone, check which machine and project it belongs to. Reply there, then look for the result in the original session. That round trip checks both directions of the connection.

## Sources

- [Fardesk architecture and session types](https://github.com/franzenzenhofer/fardesk-open-source/blob/main/docs/ARCHITECTURE.md#two-kinds-of-sessions)
- [Fardesk pairing, supported devices and demo mode](https://fardesk.franzai.com/support/)
- [Fardesk’s security model and optional push relay](https://github.com/franzenzenhofer/fardesk-open-source/blob/main/SECURITY.md)
