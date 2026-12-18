# What Nxa keeps when you switch a coding agent to Docker

Developers using [Nxa](https://github.com/immane/nxa) can now start investigating a failing test on their machine, switch to a Docker container with the project’s dependencies installed and pick up the same conversation.

The change arrives in [Nxa 0.4.2-beta.3](https://github.com/immane/nxa/releases/tag/v0.4.2-beta.3). Nxa, short for Nano eXecution Agent, is an open-source AI coding agent written in Rust. It can search a repository, edit files and run tests. Developers can connect a local model through Ollama or use a hosted service such as OpenAI or Anthropic.

## What carries over from a local session to Docker?

Earlier versions treated Docker as a separate mode. The new beta uses a single project list for both environments. Switching [restarts the service](https://github.com/immane/nxa/blob/v0.4.2-beta.3/docs/releases/v0.4.2-beta.3.md#switching-without-losing-work) and restores saved conversations without rerunning earlier commands. Nxa blocks the switch while a task is running or a message is queued.

**Plan mode** runs in a separate read-only container, so the agent can inspect code while another session edits it. In **Build mode**, sessions working on the same project can share a container and run commands concurrently.

Suppose the last reply says a test failed because a dependency was missing. After switching, you can still read that reply. Run the test again inside the container to find out whether its dependencies fixed the failure. The saved output describes the earlier run on your machine.

Local execution remains the default. Docker support is experimental, and the container works directly with mounted project files. Edits to writable files appear in the host checkout. Some helpers and plugins still run on the host.

A [December 15 update](https://github.com/immane/nxa/blob/main/docs/releases/v0.4.2-beta.3.md#updated-packages) also enabled parallel edits by default for eligible local Build sessions in the web and desktop apps. Nxa assigns each helper a separate set of files and checks that it stays within that set.

## How Nxa fits a Rust coding agent into a 1.4 MB Mac download

The **1.4 MB Apple Silicon download** bundles the desktop app, terminal client, web interface and local server in a disk image small enough to fit on a 1.44 MB floppy disk. Nxa packages several commands in one Rust executable. A small Swift launcher opens the web interface using WebKit, the browser engine macOS already provides.

The Rust compiler uses LLVM, which can shrink a program by turning repeated instructions into calls to a shared function. In [Nxa’s packaging tests](https://github.com/immane/nxa/blob/main/docs/measurements.md#macos-desktop-package-size), leaving those instructions in place gave the compressor more repetition to work with. The executable grew by 336,288 bytes, while the compressed disk image shrank by **91,916 bytes**.

The [Mac build script](https://github.com/immane/nxa/blob/main/scripts/package-macos-dmg.sh#L81-L88) rejects disk images that reach 1,474,560 bytes. The updated download weighs **1,396,997 bytes**, down from 1,463,581 bytes in the [previous beta](https://github.com/immane/nxa/releases/tag/v0.4.1-beta.4).

## One Rust runtime for the terminal, web and desktop

The terminal starts a private process and communicates with it over standard input and output. The browser and desktop app use a local HTTP server. Both routes lead to the same Rust runtime. It connects the model to the project’s tools and enforces the permissions for each session.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="/news/assets/nxa-rust-coding-agent/runtime.svg#still">
  <img src="/news/assets/nxa-rust-coding-agent/runtime.svg" width="660" height="462" loading="lazy" alt="The terminal and web app share a Rust runtime. It sends a request to the model, checks its proposed search, reads the project and returns the result to the model.">
</picture>

When the model asks to search for a failing test, the runtime checks the session’s permissions, runs the search and sends the matches back to the model. In Plan mode, the runtime [blocks a proposed edit](https://github.com/immane/nxa/blob/46e72a57a4c99380afc41c3e22a4aaac16a26ee0/crates/nxa-runtime/src/runtime.rs#L4145-L4162) even if the project normally allows automatic changes.

In [100 warm launches](https://github.com/immane/nxa/blob/main/docs/measurements.md#tail-re-measurement) on an Apple M4 Mac with 16 GiB of memory, the project recorded a median of **33.12 ms** from starting the terminal to seeing typed characters appear. The timing excludes model responses.

## Nxa’s results on 30 SWE-bench Verified tasks

In November, while Nxa was in alpha, the maintainers ran [30 selected SWE-bench Verified tasks](https://github.com/immane/nxa/blob/main/docs/research/agent-benchmarks.md#thirty-medium-task-dynamic-concurrency-campaign) from seven repositories. Each task pairs a real bug report with tests that check the proposed fix. Both rounds used DeepSeek V4.1 Flash through OpenCode Go.

<div class="schema-comparison">

| Outcome | Nov 8–9 | Nov 9–10 |
| --- | ---: | ---: |
| Resolved | 20 | 23 |
| Unresolved | 6 | 5 |
| Empty patch | 2 | 0 |
| Failed before inference | 1 | 0 |
| Inconclusive evaluation | 1 | 2 |

</div>

A task involving [a misleading error message in Astropy](https://github.com/astropy/astropy/issues/13009), a Python astronomy library, exposed a limit in Nxa’s session history. The benchmark allowed 4,096 tool calls per task, but Nxa’s history filled up after **256 calls**. The run ended without a patch.

The maintainers [raised the storage limits and changed how workers report failures](https://github.com/immane/nxa/blob/main/docs/review/MEDIUM_BENCHMARK_REVIEW_2026-11-09.md). On the second run, Nxa produced a patch for every task and the number of passing patches rose from **20 to 23**. The Astropy patch was among the five that failed their tests.

## Availability

[Nxa’s beta downloads](https://github.com/immane/nxa/releases/tag/v0.4.2-beta.3) cover Apple Silicon Macs, x86-64 Linux and Windows 11 x64. Linux includes the terminal and web interface. The project recommends the terminal on fresh Windows installations while a required desktop component awaits release.

## Sources

- [Nxa beta release, updated packages and checksums](https://github.com/immane/nxa/releases/tag/v0.4.2-beta.3)
- [Rust runtime, terminal and web architecture](https://github.com/immane/nxa#architecture)
- [Package sizes and terminal startup measurements](https://github.com/immane/nxa/blob/main/docs/measurements.md)
- [SWE-bench task records and rerun results](https://github.com/immane/nxa/blob/main/docs/research/agent-benchmarks.md#medium-30-rerun-after-sessionruntime-fixes)
