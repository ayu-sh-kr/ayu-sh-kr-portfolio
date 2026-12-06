# AirMind and Junie Local: Where local AI puts its memory

A coding agent may fit on your computer when you first open it. Then you feed it source files, test failures and a long conversation, and the memory it needs starts to grow. **AirMind** and **JetBrains’ Junie Local preview** tackle different parts of that problem. One makes a model fit in a Mac’s shared memory. The other makes a long session fit on a discrete GPU by keeping part of its working state in system RAM.

## AirMind puts Qwen 4 on a 16 GiB Mac

[AirMind](https://github.com/fxsjy/AirMind) is a Zig and Metal inference runtime with a built-in terminal coding agent for [Qwen 4 35B-A3B](/news/qwen4-35b-a3b-open-weights/). The Mac’s CPU and GPU share one pool of memory, so what the runtime uses comes out of the same budget as your editor and other apps.

AirMind’s default on a 16 GiB Mac uses **quantized weights**, a lower-precision representation of the model’s learned parameters. The maintainer’s M4 test reports that the 10.6 GiB weight set stays in unified memory and generates 28–36 tokens per second. A separate 4-bit mode keeps some weights in memory and reads others from the SSD when needed. The same table puts that mode at 15–18 tokens per second. On that Mac, the choice is between keeping smaller weights ready in memory and reading larger ones from disk as the model runs.

## Junie Local gives long sessions room in system RAM

[JetBrains’ preview](https://blog.jetbrains.com/junie/2026/12/inkling-2-mini-junie-local/) starts with [Inkling 2 Mini](/news/inkling-2-mini/) and tackles the memory that grows as you add files and tool output. Its **KV cache** holds intermediate results from earlier tokens so the model can reuse them while generating an answer. JetBrains keeps the full cache in system RAM and a compressed copy in GPU memory. The runtime uses the smaller copy to decide which higher-precision entries to bring back to the GPU.

JetBrains reports a **500,000-token context** on a machine with 16 GB of GPU memory and 16 GB of system RAM. In its separate RTX 4090 throughput test, the model generated about 76 tokens per second at a 384,000-token context.

If you’re sizing a machine for local coding, ask two questions: what does it take to load the model, and what does it take to keep a real session going? The first tells you whether the agent starts. The second tells you how much room is left after you give it the files and logs it needs.
