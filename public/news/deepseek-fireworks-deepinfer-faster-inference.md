# Fireworks Ultra-fast and DeepSeek: what faster inference buys a coding agent

In October, Fireworks showed DeepSeek building a game of Tetris in 11 seconds. With Ultra-fast now generally available for **DeepSeek V4.1 Flash 1017**, developers can ask a more practical question. How much sooner does an answer arrive when the same model runs on a faster endpoint?

## Fireworks Ultra-fast moves from demo to deployment

In its [October Tetris demo](https://x.com/FireworksAI_HQ/status/2112973992097468795), Fireworks reported a generation rate above 1,521 tokens per second. For the [general release](https://fireworks.ai/blog/ultra-fast-now-generally-available), it ran the same DeepSeek weights on its standard and Ultra-fast endpoints across 40 competitive programming attempts. A typical answer took **56 seconds on standard and 12 seconds on Ultra-fast**. Across all attempts, generation took 65 minutes on standard and 17 on Ultra-fast.

The new endpoint streams at over 1,200 tokens per second, according to Fireworks. For a coding agent, that rate tells you how quickly the answer appears once generation is under way. The wait for a finished patch also depends on how much code the model writes and what happens when the agent runs it.

The model ID is `accounts/fireworks/routers/deepseek-v4p1-flash-1017-ultrafast`. Per million tokens, Fireworks charges **$1.20 for input, $0.024 for cached input and $4.80 for output**. Cached input matters on a long coding session because each turn can reuse instructions and conversation history.

Fireworks sells that speed through an endpoint. Meta’s kernel challenge and DeepSeek’s own inference engine offer two views of the work underneath it.

## Meta’s $100,000 Muse Spark Open Kernel Challenge

Announced on **October 22**, the [Muse Spark Open Kernel Challenge](https://openkernelchallenge.dev/) offered **$100,000 in total prizes**. [Paradigm's Matt Huang describes it as a joint Meta and Paradigm challenge](https://x.com/matthuang/status/2113354212642066518); Daniel Gross also [announced it](https://x.com/danielgross/status/2113351902402613558). Contestants started by optimizing GPU kernels, then improved how SGLang runs the model and handles requests.

> A **GPU kernel** is a small program that carries out part of the model’s calculations on a graphics processor. Kernels handle operations such as multiplying the large arrays of numbers used by the model.
>
> An **inference framework**, such as SGLang or DeepInfer, runs the model and manages incoming requests. It organizes calculations and shares the available hardware between them.

Meta has already shipped improvements. Its [October 15 release](https://research.meta.ai/blog/muse-spark-open) includes auto-tunable **Helion kernels**, reporting **1.03–3.95× speedups for individual operations** and a **3% increase in overall throughput on AMD MI350**.

The [PyTorch engineering post](https://pytorch.org/blog/muse-spark-open/) also describes **megakernels** that combine operations, reducing repeated launches and idle gaps on the GPU. The serving track closed on November 19. On November 28, the organisers [published submissions from both tracks](https://openkernelchallenge.dev/updates#2026-11-28-1430), so developers can now examine the changes teams made to SGLang.

## DeepInfer targets decoding, caching and GPU scheduling

> **Caching** saves results from earlier calculations so repeated instructions or context do not need to be processed from scratch.
>
> **Speculative decoding** drafts several possible next tokens, then has the main model check them together. Accepting several at once can produce an answer in fewer steps.
>
> **Scheduling** decides which requests run next. Preparing that work while the GPU is still calculating helps it start the next step sooner.

DeepSeek's [DeepInfer documentation](https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md) reports that its DSpark mechanism selects drafts using confidence estimates, delivering **4–7% more throughput** than checking all five draft tokens each time. It also overlaps CPU scheduling with GPU execution and describes retaining reusable context caches for days.

For coding agents that repeatedly edit files and call tools, these savings can accumulate across many turns. The [DeepInfer release](https://github.com/deepseek-ai/DeepInfer) exposes core engine features, although parts of its production cache and service infrastructure remain outside it.

## Inference security comes under pressure

In October, [Railway reported a possible exposure of customer secrets](/news/railway-environment-variables-security-breach/). Its [disclosure](https://blog.railway.com/p/security-disclosure-wednesday-october-21st) linked the incident to a suspected campaign targeting inference providers. For a team giving a coding agent access to a repository, the scope of its credentials matters alongside the time it takes to finish a change.

When trying the faster endpoint, give both deployments the same patch and test suite. The elapsed time to a passing build is the number most developers will feel in their day.
