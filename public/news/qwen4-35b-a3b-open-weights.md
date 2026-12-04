# December 4 AI launches: Qwen 4 opens its weights, and Haru listens while it talks

The recent lull in Chinese open-weight model releases is showing signs of easing. On December 4, Alibaba released the first Qwen 4 model that developers can download and run themselves, following the November launch of its hosted flagship.

Haru, released in preview a day earlier, brings open weights to a different kind of model. It can listen while it speaks, so a caller can correct a detail midway through an answer. AWS also expanded where companies can run OpenAI models, bringing them into customers’ own data centres.

## Qwen 4 gets a downloadable checkpoint

Alibaba outlined plans for smaller Qwen models at its [November 16 flagship launch](https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen4-max). The first, **Qwen4-35B-A3B**, takes text, images or video and replies in text. Its one-million-token context window gives it room to consider a long document alongside a question in a single request. [December 4 release notes](https://help.aliyun.com/en/model-studio/newly-released-models) · [Apache 2.0 model weights](https://huggingface.co/Qwen/Qwen4-35B-A3B).

Alibaba compared the release with its earlier Qwen3.8-27B model on two visual benchmarks. The new model scored slightly higher on VideoIndex, a video benchmark, and earned the same score on Chartography, a chart benchmark. Across those two tests, the gain was confined to video. [Qwen model card and benchmark results](https://huggingface.co/Qwen/Qwen4-35B-A3B).

For local use, ggml-org’s 4-bit Q4_K_M model file is a **36 GB** download. Images and video require a separate vision file, and working memory depends in part on the length of the request. For hosted use, QwenCloud charges **$0.06 per million uncached input tokens** and **$0.36 per million output tokens**. At those rates, sending 50,000 tokens and receiving 1,000 costs about a third of a US cent. [Local model files](https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF) · [QwenCloud pricing](https://www.qwencloud.com/models/qwen4-35b-a3b).

MiniMax M4, covered in [yesterday’s Dispatch](/news/cursor-grok-build-openai-claude-aws/), also launched this week. Developers can already use its API. MiniMax plans to release the weights after safety evaluations. [MiniMax launch details](https://code.minimax.io/tools/minimax-m4).

## Haru can hear you mid-sentence

Most voice assistants take turns with the speaker. **Haru-122B-A10B-Preview** keeps listening while it generates speech. If you correct a name halfway through its answer, the model can hear the correction and adjust what it says next. The browser demo lets you try that timing for yourself.

[Higurashi’s launch page](https://www.higurashi.ai/haru122b/) has a browser demo, and its [repository](https://github.com/higurashi-ai/haru) dates the preview to December 3 and lists the weights under Apache 2.0. The team plans a commercial API for mid-December.

## OpenAI models run on-site through AWS

At re:Invent, [AWS announced that both OpenAI models and Claude can run in customers’ data centres through Bedrock](https://aws.amazon.com/about-aws/whats-new/2026/12/ai-factories-frontiermodels-on-premises/). It’s the same AWS AI Factories setup we covered for [Anthropic’s on-premises Claude deployment](/news/cursor-grok-build-openai-claude-aws/). AWS installs and operates the dedicated hardware. The model processes prompts and responses at the customer’s site.

The inference runs on-site, but customers don’t receive the OpenAI model weights. [AWS quotes pricing after assessing the configuration](https://aws.amazon.com/about-aws/global-infrastructure/ai-factories/faqs/), and model availability varies by geography.

## What Congress asked Jensen Huang about distillation

On December 3, Jensen Huang appeared at a [Senate Banking Committee hearing on chip export controls](https://www.banking.senate.gov/hearings/protecting-americas-ai-advantage-oversight-of-us-export-controls). Senator Andy Kim [asked Huang about large-scale distillation of US models](https://hearinghighlights.com/hearings/119/senate/senate-banking-housing-and-urban-affairs/2026-12-03/oversight-hearings-to-examine-united-states-export-controls). Huang said distillation is common and that he wasn’t familiar with the specific conduct Kim raised.

**Distillation** means training a model on another model’s answers. Labs routinely do it with models they control. The dispute is over collecting another company’s outputs at scale without permission. In February, [Anthropic alleged campaigns involving DeepSeek, Moonshot and MiniMax](https://www.anthropic.com/news/detecting-and-preventing-distillation-attacks), citing more than 16 million exchanges across roughly 24,000 accounts. [Google reported attempts against Gemini](https://cloud.google.com/blog/topics/threat-intelligence/distillation-experimentation-integration-ai-adversarial-use), and [OpenAI described stronger safeguards in November](https://openai.com/index/combatting-adversarial-distillation/). Those disclosures show tighter controls. They don’t establish how M4 or Qwen 4 was trained, or that those controls delayed either release.

The clearest sign that the open-weight lull is easing is the Qwen checkpoint developers can download today. Haru’s preview gives them a second, different capability to explore locally. For the next Chinese flagship release, MiniMax M4 is the one to watch: its API is live, and its planned weights would put another major model in developers’ hands.
