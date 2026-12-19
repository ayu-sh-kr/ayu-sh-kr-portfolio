# NVIDIA releases Nemotron-Labs Cascade-3 for coding agents

NVIDIA [released the weights for Nemotron-Labs Cascade-3](https://research.nvidia.com/labs/nemotron/nemotron-cascade-3/) on December 18. Developers can now host the model themselves and use it in OpenCode, Claude Code or OpenHands to inspect a repository, edit files and run tests.

Cascade-3 starts from the same Nemotron 3 Nano base as [Cascade-2](https://huggingface.co/nvidia/Nemotron-Cascade-2-30B-A3B). This time, NVIDIA built **nearly a million tasks and environments** to train the model across software engineering, terminal use, front-end development, cybersecurity and 3D design.

## Why the Terminal-Bench scores are so far apart

Terminal-Bench gives an agent a shell and checks whether it completes an assigned job. NVIDIA’s December 18 results show how much the choice of tasks matters. The team used mini-swe-agent 2.4.6 and Claude Code 2.1.332 for the terminal tests.

<div class="benchmark-table">

| Benchmark | Cascade-3 score |
| :--- | :--- |
| Terminal-Bench 2.1 | 85.3 |
| Terminal-Bench 4.1 | 18.5 |
| DeepSWE v1.1 | 55.4 |
| NL2Repo | 55.6 |

</div>

After version 2.1, the benchmark team [introduced harder assignments](https://www.tbench.ai/news/terminal-bench-3-0), including work across networks of containers. It later [retired two tasks](https://www.tbench.ai/news/terminal-bench-4-0) that every leading model could solve five times in a row. One job in [version 4.1](https://www.tbench.ai/news/terminal-bench-4-1) calls for building a 3D model in FreeCAD from a drawing.

## Building a library and fixing one

Cascade-3 scored about 55 on both repository benchmarks. The difference is what counts as a pass.

[NL2Repo](https://arxiv.org/abs/2512.12730) gives the agent an empty directory and a written specification for a Python library. Cascade-3 passed **55.6% of the original libraries’ tests** on average. A partially working library still earns credit for each test it passes.

[DeepSWE](https://github.com/datacurve-ai/deep-swe) grades the whole change to an existing codebase. Cascade-3’s task pass rate was **55.4%**.

One [Happy DOM task](https://deepswe.datacurve.ai/data/v1.1/tasks/happy-dom-abort-pending-body-reads) asks the agent to fix what happens when a browser page closes mid-download. Any pending read should fail with an `AbortError`, while a fully buffered response must remain readable. Cancelling every read would fix one case and break the other.

## Running Cascade-3 locally

The **A3B** in `Nemotron-Labs-Cascade-3-30B-A3B` means roughly three billion parameters are active per token. [Qwen4-35B-A3B](/news/qwen4-35b-a3b-open-weights/) activates about as many. Each mixture-of-experts layer in Cascade-3 picks six of its 128 experts to process a token. The next token can use a different six.

The server still has to hold the full set of weights. At two bytes per parameter in BF16, that works out to about **63 GB** for 31.6 billion parameters. Source files and terminal output in the conversation take up additional memory.

NVIDIA publishes the weights under OpenMDW 1.1. Its [vLLM setup](https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B#vllm-setup) enables tool calls and serves the model as `nemotron-cascade-3`. An agent with an OpenAI-compatible client can connect at `http://localhost:8000/v1`.

## Sources

- [NVIDIA’s evaluation setup for terminal and software engineering tasks](https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B#evaluation-setup)
- [Qwen4 model architecture and active parameter count](https://huggingface.co/Qwen/Qwen4-35B-A3B)
