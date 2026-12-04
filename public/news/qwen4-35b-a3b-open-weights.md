# December 4 AI launches: Qwen 4 opens its weights, and Haru listens while it talks

MiniMax put its flagship behind an API on December 3. Alibaba followed with a Qwen 4 checkpoint you can download. If you were waiting for a Chinese lab to ship something you could actually run, that was the more useful headline. The launch calendar makes it tempting to read Qwen as a reply to MiniMax M4. Alibaba, inconveniently for that theory, had already promised the download in November.

The roundup also includes **Haru**, a voice model that listens while it speaks, and a re:Invent update that brings OpenAI inference into customers’ data centres. Being able to run a model on-site turns out to mean two very different things.

## Qwen 4 gets a downloadable checkpoint

Alibaba’s [November 16 launch of Qwen4-Max](https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen4-max) brought the flagship to its apps and API and promised smaller downloadable models. The [December 4 Model Studio update](https://help.aliyun.com/en/model-studio/newly-released-models) lists **Qwen4-35B-A3B**, whose [weights are available under Apache 2.0](https://huggingface.co/Qwen/Qwen4-35B-A3B). It accepts text, images and video, answers in text, and has a native **one-million-token context window**.

A long context lets you send a whole manual and a photo of a control panel instead of guessing which page you need. Qwen uses layers that keep a running record of the input, interleaved with layers that can look back at selected details. More room for the manual still doesn’t guarantee a better reading of every page: in [Qwen’s launch results](https://huggingface.co/Qwen/Qwen4-35B-A3B), the model improves slightly over Qwen3.8-27B on VideoIndex and ties it on Chartography.

The local option comes with a less tidy number than the model name. The [llama.cpp team’s 4-bit download](https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF) is **32.9 GB**, with a separate file for vision. That’s a download size, not a RAM requirement; the runtime can keep part of the model on disk, and longer requests need more working memory. The [QwenCloud API](https://www.qwencloud.com/models/qwen4-35b-a3b) also lists **$0.06 per million uncached input tokens** and **$0.36 per million output tokens**. A 50,000-token question with a 1,000-token answer comes to roughly a third of a US cent at those rates.

## Haru can hear you mid-sentence

Most voice assistants work in turns: you speak, they answer, and an interruption cuts off the answer. **Haru-122B-A10B-Preview** can keep listening as it generates speech, so a quick correction can become part of the same exchange. Think of saying “the other setting” while an assistant is reading instructions aloud. You don’t have to wait for it to finish before it hears the correction.

[Higurashi’s launch page](https://www.higurashi.ai/haru122b/) has a browser demo, and its [repository](https://github.com/higurashi-ai/haru) dates the preview to December 3 and lists the weights under Apache 2.0. The team plans a commercial API for mid-December. For now, the demo is the quickest way to see how it handles an interruption.

## MiniMax and Qwen are competing on access

[MiniMax M4, covered in yesterday’s roundup](/news/cursor-grok-build-openai-claude-aws/), is a multimodal flagship aimed at coding and longer agent tasks. MiniMax lists 2.74 trillion total parameters, with 66 billion active per token. At launch, [MiniMax offered it through its API and products](https://code.minimax.io/tools/minimax-m4), with weights planned after safety evaluations. Both Chinese labs shipped in close succession, but one launch lets you **call a flagship** and the other lets you **take a model home**. There’s no public evidence that MiniMax caused Alibaba to move its date.

It’s also too broad to call this the end of a drought across Chinese AI. Alibaba had already shipped Qwen4-Max in November, and MiniMax released H3-Image that month. The narrower shift is real: this is the first downloadable model in the Qwen 4 family, arriving weeks after its hosted flagship.

## OpenAI models run on-site through AWS

At re:Invent, [AWS announced that both OpenAI models and Claude can run in customers’ data centres through Bedrock](https://aws.amazon.com/about-aws/whats-new/2026/12/ai-factories-frontiermodels-on-premises/). It’s the same AWS AI Factories setup we covered for [Anthropic’s on-premises Claude deployment](/news/cursor-grok-build-openai-claude-aws/). AWS installs and operates the dedicated hardware; the model processes prompts and responses at the customer’s site.

That puts the model in your building, not the weights in your hands. Unlike Qwen’s download, it’s an AWS-managed deployment. [AWS quotes pricing after assessing the configuration](https://aws.amazon.com/about-aws/global-infrastructure/ai-factories/faqs/), and model availability varies by geography.

## What Congress asked Jensen Huang about distillation

On December 3, Jensen Huang appeared at a [Senate Banking Committee hearing on chip export controls](https://www.banking.senate.gov/hearings/protecting-americas-ai-advantage-oversight-of-us-export-controls), not an impeachment. Senator Andy Kim [asked Huang about large-scale distillation of US models](https://hearinghighlights.com/hearings/119/senate/senate-banking-housing-and-urban-affairs/2026-12-03/oversight-hearings-to-examine-united-states-export-controls). Huang said distillation is common and that he wasn’t familiar with the specific conduct Kim raised.

**Distillation** means training a model on another model’s answers. Labs routinely do it with models they control. The dispute is over collecting another company’s outputs at scale without permission. In February, [Anthropic alleged campaigns involving DeepSeek, Moonshot and MiniMax](https://www.anthropic.com/news/detecting-and-preventing-distillation-attacks), citing more than 16 million exchanges across roughly 24,000 accounts. [Google reported attempts against Gemini](https://cloud.google.com/blog/topics/threat-intelligence/distillation-experimentation-integration-ai-adversarial-use), and [OpenAI described stronger safeguards in November](https://openai.com/index/combatting-adversarial-distillation/). Those disclosures show tighter controls. They don’t establish how M4 or Qwen 4 was trained, or that those controls delayed either release.

The launch dates make for a good rivalry story. What you can do after launch is more useful: download Qwen to run it yourself, interrupt Haru mid-answer, call M4 through an API, or have AWS bring OpenAI inference on-site. In that last case, the hardware comes to you. The model weights don’t.
