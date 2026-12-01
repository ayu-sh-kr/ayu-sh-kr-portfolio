# Qwen and Inkling 2: What Hugging Face reveals about open-weight AI

Chinese labs released most of the Hub’s most-liked open models, with Qwen, Kimi and DeepSeek all near the top of Hugging Face’s [Fall 2026 report](https://huggingface.co/blog/huggingface/state-of-os-hf-fall-2026). Alibaba’s **Qwen3.8-27B** picked up likes the fastest overall. Among Western releases, Thinking Machines Lab’s **Inkling 2 Mini** had the fastest start.

## The first weeks on the Hub

Qwen3.8-27B drew **more than 13,000 likes in its first month** and passed **18,000 within three months**. Inkling 2 Mini picked up its **first 1,000 likes in four days**. By day 13, it had **6,921 likes** and ranked 17th on the Hub.

Thinking Machines Lab also released [Inkling 2 Small](/news/inkling-2-four-bit-training/), the larger of its two models. On December 1, the official pages for all three models listed their download totals for the previous month.

| Official Hugging Face repository | Downloads shown for the past month |
| --- | ---: |
| [Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) | 4.95 million |
| [Inkling 2 Mini](https://huggingface.co/thinkingmachines/Inkling-2-Mini) | 265,000 |
| [Inkling 2 Small](https://huggingface.co/thinkingmachines/Inkling-2-Small) | 143,000 |

> Hugging Face counts a download when a tool or browser [requests one of the files it tracks](https://huggingface.co/docs/hub/main/en/models-download-stats) in a model repository.

## What developers built with the open weights

Across the Qwen family, Hugging Face counted **more than 170,000 derivatives**. Some developers adapted Qwen for specific tasks. Others compressed the models to run on machines with less memory.

Unsloth packaged Inkling 2 Mini for [tools that run the model locally](/news/inkling-2-mini/), making it easier to try on a developer’s own machine. Over the month ending December 1, [Unsloth’s GGUF build](https://huggingface.co/unsloth/Inkling-2-Mini-GGUF) recorded **4.56 million downloads**, compared with **265,000** for the official Mini release.
