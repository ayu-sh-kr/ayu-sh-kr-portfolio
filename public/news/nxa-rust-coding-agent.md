# How Nxa fits a Rust coding agent on a 1.44 MB floppy disk

The [build script for Nxa](https://github.com/immane/nxa/blob/main/scripts/package-macos-dmg.sh#L81-L88) has an unusual rule. If the Mac download reaches **1,474,560 bytes**, the build fails. That’s the capacity of a 3½-inch high-density floppy disk.

The Apple Silicon download for **Nxa 0.4.2-beta.3** clears that limit with **77,563 bytes to spare**. Inside are a desktop app, a browser interface, a local server and a terminal client that can search a project, edit files and run tests.

[Nxa](https://github.com/immane/nxa), short for Nano eXecution Agent, is an open-source coding agent written in Rust. You supply the language model. It can run on your machine through Ollama or come from a hosted provider such as OpenAI or Anthropic. Nxa handles the work between replies, including which files the model can read, which changes it can make and how test output gets back to the model.

## Why a larger executable made the download smaller

The [December beta](https://github.com/immane/nxa/releases/tag/v0.4.2-beta.3) puts several commands in one Rust executable. On the Mac, a small Swift launcher opens the web interface using WebKit, the browser engine already on the system. The download includes the web pages and the server that delivers them. The model weights and optional plugins stay outside it.

Even with that arrangement, one local build missed the floppy limit by **13,757 bytes**. The change that got it under budget made the executable bigger.

LLVM, the compiler technology behind Rust’s default build tools, can spot a sequence of instructions repeated in several places, move it into one function and leave a call at each site. This technique, called **outlining**, saves space in the program. The disk image compressor has its own way of storing repeated data compactly. Here it worked better on the original sequences than on the calls that replaced them.

Nxa’s [packaging measurements](https://github.com/immane/nxa/blob/main/docs/measurements.md#macos-desktop-package-size) compare two Apple Silicon builds with identical web assets, icons and Swift tools. Here’s how the sizes changed, in bytes, with outlining disabled.

<div class="schema-comparison">

| File | Default | Outlining off |
| --- | ---: | ---: |
| Rust executable | 3,979,488 | 4,315,776 |
| Disk image | 1,488,317 | 1,396,401 |

</div>

Disabling outlining added 336,288 bytes to the executable and saved **91,916 bytes** in the disk image. The [Mac packaging script](https://github.com/immane/nxa/blob/main/scripts/package-macos-dmg.sh#L40-L44) now applies that setting at the final build step.

The rebuilt Mac download comes in at **1,396,997 bytes**, 596 bytes above that local measurement. Its SHA-256 checksum matches the release notes. To reproduce the December 15 build, start from commit `54cedb6`. The source tag still points to the earlier `1557e3a`.

## How a request reaches your files

Consider a bug from [Astropy](https://github.com/astropy/astropy/issues/13009), a Python library for astronomy. A table requires two columns, `time` and `flux`. Remove `flux` and the error says it expected `time` and found `time`. Finding the check that produced that message was part of a task in Nxa’s benchmark.

You can start that investigation in **Plan mode**, which gives the agent read-only access. In the packaged terminal, Nxa starts a private child process and exchanges commands and events over standard input and output. In the browser or desktop app, a server on your machine accepts HTTP requests and streams events back to the interface.

Both routes reach the same Rust runtime. When the model asks to search the project, the runtime sits between it and the files.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="/news/assets/nxa-rust-coding-agent/runtime.svg#still">
  <img src="/news/assets/nxa-rust-coding-agent/runtime.svg" width="660" height="462" loading="lazy" alt="The terminal and web app share a Rust runtime. It sends a request to the model, checks its proposed search, reads the project and returns the result to the model.">
</picture>

At the start of a session, `nxa-bootstrap` brings together the model connection, available tools, permissions and history store. Once the model finishes a reply, the runtime checks each requested tool call in order. A permitted search returns matches that Nxa includes in the next request to the model.

If the model tries to patch Astropy during that search, the [runtime records a denial](https://github.com/immane/nxa/blob/46e72a57a4c99380afc41c3e22a4aaac16a26ee0/crates/nxa-runtime/src/runtime.rs#L4145-L4162) before the edit reaches the file. That check applies even when the project normally allows automatic edits.

Switch to **Build mode** and the agent can patch the check and run its tests under the project’s permissions. In eligible local web and desktop sessions, helpers can now edit separate files by default. One could work on the error message while another writes a regression test. Nxa enforces which files each helper owns.

## What the startup benchmark measures

How much time does the terminal spend starting that extra process? On December 6, the project [compared both designs](https://github.com/immane/nxa/blob/main/docs/measurements.md#tail-re-measurement) on an Apple M4 Mac with 16 GiB of memory. The test timed 100 warm launches per design, from starting the program until the input field displayed all 16 characters the test typed.

<div class="schema-comparison">

| Startup time | Same process | Child process |
| --- | ---: | ---: |
| Median | 31.94 ms | 33.12 ms |
| 95th percentile | 43.69 ms | 46.72 ms |

</div>

The second process added **1.18 milliseconds** at the median. The test sent no requests to a model. In a full coding session, [waiting for the model](/news/deepseek-fireworks-deepinfer-faster-inference/) is only part of the job. As the Astropy case shows, even the way the agent saves its history can determine whether you get a patch.

## What happened on 30 SWE-bench tasks

SWE-bench Verified pairs real issues with tests that check a proposed fix and catch regressions. In November, while Nxa was still in alpha, its maintainers ran [30 selected tasks](https://github.com/immane/nxa/blob/main/docs/research/agent-benchmarks.md#thirty-medium-task-dynamic-concurrency-campaign) from seven repositories in two rounds. Both used DeepSeek V4.1 Flash through OpenCode Go, with five workers taking on tasks in parallel.

On the first attempt, the agent had a budget of **4,096 tool calls** for Astropy. Its session store could record only **256**. Each call needed space for the requested operation and its outcome. When the history filled up, the run stopped without a patch.

The maintainers [raised the storage limits](https://github.com/immane/nxa/blob/main/docs/review/MEDIUM_BENCHMARK_REVIEW_2026-11-09.md), added a journal to record new operations and changed how workers handle failures. They then repeated the same tasks with the same model and evaluator.

<div class="schema-comparison">

| Outcome | Nov 8–9 | Nov 9–10 |
| --- | ---: | ---: |
| Resolved | 20 | 23 |
| Unresolved | 6 | 5 |
| Empty patch | 2 | 0 |
| Failed before inference | 1 | 0 |
| Inconclusive evaluation | 1 | 2 |

</div>

All 30 attempts produced patches on the second run. Astropy’s [missing-column case](https://github.com/astropy/astropy/pull/13033) still failed evaluation. On a [Sphinx documentation task](https://github.com/sphinx-doc/sphinx/pull/10673), a worker became unavailable and Nxa marked the run as failed. The patch it had already written passed the tests.

The **23 fixes** came from the benchmark’s 15-minute to one-hour difficulty band. Several things changed between rounds, including the test setup. The clearest lesson comes from those two individual runs.

> Keep the patch even when an agent reports failure. Run the tests against what it left on disk.

## Where the beta stands

Nxa ships for Apple Silicon Macs, x86-64 Linux and Windows 11 x64. Linux users get the terminal and web interface. The project recommends the terminal on a fresh Windows install because the desktop launcher still depends on a separate, unpublished component.

The main change in this beta is how Nxa handles Docker. You can switch from local execution to an experimental container setup and keep your project list and saved conversations. Reopening a chat restores its history without replaying commands. The container runs commands against your mounted project directory, so edits can reach your working tree. Some helpers and plugins still run on the host.

Once you’ve configured a model, use [`nxa tui`](https://github.com/immane/nxa/blob/main/QUICKSTART.md) to investigate a repository. The shorter `nxa run` command sends one prompt without access to your files.

For Astropy, start in Plan and ask where the library checks required columns. Switch to Build for the patch, then remove `flux` again. That last step is the one that tells you whether the fix worked. The message should name the column that disappeared.

## Sources

- [Nxa beta release, updated packages and checksums](https://github.com/immane/nxa/releases/tag/v0.4.2-beta.3)
- [Rust runtime, terminal and web architecture](https://github.com/immane/nxa#architecture)
- [Package sizes and terminal startup measurements](https://github.com/immane/nxa/blob/main/docs/measurements.md)
- [SWE-bench task records and rerun results](https://github.com/immane/nxa/blob/main/docs/research/agent-benchmarks.md#medium-30-rerun-after-sessionruntime-fixes)
