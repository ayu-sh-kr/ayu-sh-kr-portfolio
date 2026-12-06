# AirMind and Junie Local: Where local AI puts its memory

A debugging session might start with a single error message. By the time a coding assistant suggests a fix, it may have read the failing test, opened the function it calls and worked through a page of logs. When the assistant runs locally, your computer needs memory both for the model itself and for the context it gathers along the way.

## AirMind runs Qwen 4 on a 16 GiB Mac

[AirMind](https://github.com/fxsjy/AirMind) runs [Qwen 4 35B-A3B](/news/qwen4-35b-a3b-open-weights/) on Apple silicon and includes a terminal coding agent. Its runtime is written in Zig and uses Metal to run the model on the GPU. The CPU and GPU share the Mac’s memory, so the model draws from the same pool as your editor and other apps.

AirMind uses **quantization** to store the model’s weights at lower precision. Its default configuration for a 16 GiB Mac keeps all 10.6 GiB of weights in memory. With that configuration, the maintainer measured 28–36 tokens per second during generation on an M4 Mac. The higher-precision 4-bit version keeps frequently used weights in memory and reads others from the SSD as needed. In the same benchmark, it generated 15–18 tokens per second.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="/news/assets/airmind-junie-local-ai-memory/airmind-weight-placement.svg#still">
  <img src="/news/assets/airmind-junie-local-ai-memory/airmind-weight-placement.svg" width="660" height="369" loading="lazy" alt="On a 16 GiB M4 Mac, AirMind keeps the default weights in unified memory. In 4-bit mode, it reads missing expert weights from the SSD into its cache.">
</picture>

## Junie Local uses system RAM for longer sessions

In its [Junie Local preview](https://blog.jetbrains.com/junie/2026/12/inkling-2-mini-junie-local/), JetBrains focuses on what grows after [Inkling 2 Mini](/news/inkling-2-mini/) is running. As the model processes more code and tool output, its **key-value (KV) cache** stores the keys and values its attention layers use to refer back to earlier tokens. A long session can take that cache beyond the space left in GPU memory.

Junie Local keeps the full cache in system RAM and a compressed copy on the GPU. While generating a reply, it uses the compressed copy to predict which entries the model will need in higher precision and fetches those entries ahead of time.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="/news/assets/airmind-junie-local-ai-memory/junie-cache-prefetch.svg#still">
  <img src="/news/assets/airmind-junie-local-ai-memory/junie-cache-prefetch.svg" width="660" height="395" loading="lazy" alt="Junie Local uses the compressed KV cache on the GPU to select higher-precision entries to fetch from system RAM before an attention layer needs them.">
</picture>

JetBrains reports a **500,000-token context window** on a machine with 16 GB of GPU memory and 16 GB of system RAM. It measured generation speed in a separate test on an RTX 4090, where Inkling 2 Mini produced 76 tokens per second with a 384,000-token context.

Loading the model is only the start of a local debugging session. AirMind’s 10.6 GiB tells you how much memory Qwen’s weights occupy before the first question. Junie Local shows why the space left over matters when a suggested fix depends on a test failure from ten turns ago and the code the assistant has read since.

## Sources

- [AirMind’s weight formats and M4 benchmarks](https://github.com/fxsjy/AirMind#benchmarks-apple-m4-16-gib-qwen4-35b-a3b)
- [JetBrains’ Junie Local cache design and Inkling 2 Mini benchmarks](https://blog.jetbrains.com/junie/2026/12/inkling-2-mini-junie-local/)
