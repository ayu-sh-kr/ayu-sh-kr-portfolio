# Qwen and Inkling 2: What Hugging Face reveals about open-weight AI

A model can get thousands of likes at launch. The more useful question is what developers do with it next. In its [Fall 2026 report](https://huggingface.co/blog/huggingface/state-of-os-hf-fall-2026), Hugging Face found that Chinese labs accounted for most of the Hub’s most-liked open models. Alibaba’s **Qwen3.8-27B** set the overall pace, while Thinking Machines Lab’s **Inkling 2 Mini** had the fastest Western debut the report tracked.

## Qwen set the pace; Inkling 2 Mini drew a fast response

Qwen3.8-27B earned **more than 13,000 likes in its first month** and passed **18,000 within three months**. Inkling 2 Mini reached **1,000 in four days** and **6,921 in 13 days**, putting it at No. 17 in the report’s Hub ranking. Those are different launch windows, so the milestones tell us how fast each found an audience rather than who would have led on the same day.

The model pages add a second view. These are rounded counts from the official repositories on December 1, separate from the report’s launch figures.

| Official Hugging Face repository | Downloads shown for the past month |
| --- | ---: |
| [Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) | 4.95 million |
| [Inkling 2 Mini](https://huggingface.co/thinkingmachines/Inkling-2-Mini) | 265,000 |
| [Inkling 2 Small](https://huggingface.co/thinkingmachines/Inkling-2-Small) | 143,000 |

> Hugging Face [counts requests for selected model files](https://huggingface.co/docs/hub/main/en/models-download-stats). A download count measures repository activity, not unique users or deployments.

## The open-weight advantage shows up in what people build

Hugging Face counted **more than 170,000 derivatives across Qwen**, including versions people adapted for different tasks or compressed to run on less memory. That number is for Qwen broadly, not just the 27B release. With Qwen, Kimi and DeepSeek among the most-liked models, China’s lead on the Hub extends beyond any one launch.

Inkling shows how quickly a Western release can start building a similar ecosystem. At the same snapshot, [Unsloth’s smaller-file GGUF build of Mini](https://huggingface.co/unsloth/Inkling-2-Mini-GGUF) showed **4.56 million downloads** in the past month. The official upload alone misses that activity. It also helps explain why the hardware a model can run on matters to its reach: [Mini’s local runtimes](/news/inkling-2-mini/) give developers ways to try it without booking server GPUs, while the [much larger Inkling 2 Small](/news/inkling-2-four-bit-training/) serves a different deployment tier despite its name.

Qwen still leads on Hub attention and has a deeper library of adaptations. Inkling 2 Mini gives developers another starting point, with community builds already making it easier to run. If you’re choosing a model to host, the practical question after seeing those launch numbers is which one already has a build that fits your hardware, your runtime and the job you need it to do.
