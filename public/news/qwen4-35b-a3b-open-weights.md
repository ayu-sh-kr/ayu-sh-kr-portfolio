# December 4 AI launches: Qwen 4 opens its weights, and Haru listens while it talks

Imagine standing in front of a washing machine that won’t start. You have a photo of the controls and a long manual. Alibaba’s new Qwen 4 model can take both in one question. Now imagine hearing the instructions aloud and cutting in with “Mine only has one dial.” That moment is what Haru, a new voice model, is designed for.

Both teams have released weights, the files you need to run a model yourself. What you can do with those files, and how easy it is to try each model today, are two different questions.

## Qwen 4 gets a downloadable checkpoint

Alibaba’s [November 16 launch of Qwen4-Max](https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen4-max) brought the flagship to its apps and API and promised smaller downloadable models. The [December 4 Model Studio update](https://help.aliyun.com/en/model-studio/newly-released-models) lists **Qwen4-35B-A3B**, whose [weights are available under Apache 2.0](https://huggingface.co/Qwen/Qwen4-35B-A3B). It accepts text, images and video, answers in text, and has a native **one-million-token context window**.

The million-token limit matters when you don’t know which page to open. You could send the manual alongside the photo and ask, “Which cycle does this dial point to, and where does the manual explain it?” Asking for the page gives you a way to check the answer against the diagram. In [Qwen’s own tests](https://huggingface.co/Qwen/Qwen4-35B-A3B), the model slightly outscored Qwen3.8-27B on VideoIndex and tied it on Chartography.

For local use, the [llama.cpp team’s 4-bit download](https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF) is **32.9 GB**, with a separate file for vision. Allow extra room for the vision file if you want to use photos. Memory needs also depend on how much material you send in one request. The [QwenCloud API](https://www.qwencloud.com/models/qwen4-35b-a3b) also lists **$0.06 per million uncached input tokens** and **$0.36 per million output tokens**. A 50,000-token question with a 1,000-token answer comes to roughly a third of a US cent at those rates.

## Haru can hear you mid-sentence

With a turn-based voice assistant, you can usually interrupt by making it stop. **Haru-122B-A10B-Preview** keeps listening while it speaks. Say it starts explaining the two-dial version of the washer. Can you tell it yours has one dial halfway through the explanation? The interesting part is what you hear next. Picking up at the right step would save you from describing the machine all over again.

[Higurashi’s launch page](https://www.higurashi.ai/haru122b/) has a browser demo, and its [repository](https://github.com/higurashi-ai/haru) dates the preview to December 3 and lists the weights under Apache 2.0. The team plans a commercial API for mid-December. In the demo, try a quick “mm-hmm” on one pass and a correction on the next. One means “keep going” and the other asks for a different answer. Listening for that distinction tells you more than a clean exchange where everyone waits their turn.

## MiniMax M4 launched through its API

[MiniMax M4, covered in yesterday’s roundup](/news/cursor-grok-build-openai-claude-aws/), is a multimodal flagship aimed at coding and longer agent tasks. MiniMax lists 2.74 trillion total parameters, with 66 billion active per token. At launch, [MiniMax offered it through its API and products](https://code.minimax.io/tools/minimax-m4), with weights planned after safety evaluations. Qwen’s weights, by contrast, were available at launch.

## OpenAI models run on-site through AWS

At re:Invent, [AWS announced that both OpenAI models and Claude can run in customers’ data centres through Bedrock](https://aws.amazon.com/about-aws/whats-new/2026/12/ai-factories-frontiermodels-on-premises/). It’s the same AWS AI Factories setup we covered for [Anthropic’s on-premises Claude deployment](/news/cursor-grok-build-openai-claude-aws/). AWS installs and operates the dedicated hardware. The model processes prompts and responses at the customer’s site.

The inference runs on-site, but customers don’t receive the OpenAI model weights. [AWS quotes pricing after assessing the configuration](https://aws.amazon.com/about-aws/global-infrastructure/ai-factories/faqs/), and model availability varies by geography.

## What Congress asked Jensen Huang about distillation

On December 3, Jensen Huang appeared at a [Senate Banking Committee hearing on chip export controls](https://www.banking.senate.gov/hearings/protecting-americas-ai-advantage-oversight-of-us-export-controls). Senator Andy Kim [asked Huang about large-scale distillation of US models](https://hearinghighlights.com/hearings/119/senate/senate-banking-housing-and-urban-affairs/2026-12-03/oversight-hearings-to-examine-united-states-export-controls). Huang said distillation is common and that he wasn’t familiar with the specific conduct Kim raised.

**Distillation** means training a model on another model’s answers. Labs routinely do it with models they control. The dispute is over collecting another company’s outputs at scale without permission. In February, [Anthropic alleged campaigns involving DeepSeek, Moonshot and MiniMax](https://www.anthropic.com/news/detecting-and-preventing-distillation-attacks), citing more than 16 million exchanges across roughly 24,000 accounts. [Google reported attempts against Gemini](https://cloud.google.com/blog/topics/threat-intelligence/distillation-experimentation-integration-ai-adversarial-use), and [OpenAI described stronger safeguards in November](https://openai.com/index/combatting-adversarial-distillation/). Those disclosures show tighter controls. They don’t establish how M4 or Qwen 4 was trained, or that those controls delayed either release.

## Back at the washing machine

If you’re still standing there with the manual open, there are two small tests worth trying. Give Qwen the photo and see whether you can find the page behind its answer. Give Haru the one-dial correction and listen for whether its next instruction changes. One good page reference or one well-handled interruption is a concrete reason to reach for that model again.
