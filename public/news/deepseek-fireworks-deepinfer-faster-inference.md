# Fireworks Ultra-fast DeepSeek V4.1 Flash: speed, pricing and agent latency

Fireworks' Ultra-fast endpoint for **DeepSeek V4.1 Flash 1017** delivers over 1,200 generated tokens per second, according to the December general-availability tests. The more interesting question for an engineering team is how much of that speed survives a coding agent's tool calls and test runs.

## Fireworks Ultra-fast vs standard

Fireworks first [demonstrated Tetris generated in 11 seconds](https://x.com/FireworksAI_HQ/status/2112973992097468795) in October. In its [December 2 release](https://fireworks.ai/blog/ultra-fast-now-generally-available), the provider published two comparisons using the same DeepSeek model weights: 40 attempts at 20 LiveCodeBench problems, and eight difficult SWE-bench Verified repository issues using mini-swe-agent.

| Measure | Standard | Ultra-fast |
| --- | --- | --- |
| Output rate (tokens/s) | ~250 | ~1,200 |
| Typical LiveCodeBench answer | 56 s | 12 s |
| All 40 LiveCodeBench attempts | 65 min | 17 min |
| SWE-bench model wait | 14.8 min | 6.0 min |
| SWE-bench issues solved | 8/8 | 8/8 |

On the agent tasks, time spent waiting for the model fell by about 59%. That is less than the almost fivefold generation-speed gain, because each new model call has to process context and emit a first token. The reported median time to first token improved by 1.4×. Tool execution and test runs come after that.

## Ultra-fast API pricing

Fireworks' [serverless pricing](https://docs.fireworks.ai/serverless/pricing) lists the following rates in USD per million tokens for Flash 1017 as of 2 January:

| Token type | Standard | Ultra-fast |
| --- | --- | --- |
| Input | $0.30 | $1.20 |
| Cached input | $0.006 | $0.024 |
| Output | $1.20 | $4.80 |

The endpoint ID is `accounts/fireworks/routers/deepseek-v4p1-flash-1017-ultrafast`. Cached input matters during a long coding session: its price is one-fiftieth of fresh input, so reusing instructions and context can substantially change the cost. Ultra-fast costs four times as much per token as standard on Flash 1017. A team paying for reduced waiting time should weigh those savings against the extra inference cost. Flash 1214 also has an Ultra-fast preview listed at $0.375 input, $0.0075 cached input and $1.50 output per million tokens; the speed results above describe 1017, not that newer variant.

The speedup shows up at the API, but much of the work happens earlier: in the GPU operations and in how the serving system schedules requests. Meta’s kernel challenge and DeepSeek’s inference engine show what developers can change at each level.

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

An agent that alternates between writing code and running tools repeats this cycle on every turn. Faster decoding can save time each time it calls the model. The public [DeepInfer release](https://github.com/deepseek-ai/DeepInfer) includes core engine features; parts of DeepSeek’s production cache and serving infrastructure remain outside it.

## Inference security comes under pressure

In October, [Railway reported a possible exposure of customer secrets](/news/railway-environment-variables-security-breach/). Its [disclosure](https://blog.railway.com/p/security-disclosure-wednesday-october-21st) linked the incident to a suspected campaign targeting inference providers. For a team giving a coding agent access to a repository, the scope of its credentials matters alongside the time it takes to finish a change.

To see what the faster endpoint buys a team, give both endpoints the same coding task and test suite. Fireworks’ demo showed how quickly code could appear. For an agent that makes changes on your behalf, the more useful clock stops when the tests pass.
