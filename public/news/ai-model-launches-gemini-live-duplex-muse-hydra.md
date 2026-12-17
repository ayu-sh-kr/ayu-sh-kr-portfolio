# AI model launches: Gemini Live Duplex, Meta Muse 2 and Perplexity Hydra

A voice model can sound convincing and still miss what you say while it’s speaking. Google’s **Gemini Live Duplex 1** tackles that problem directly: your microphone and camera keep streaming while the model talks. It was one of several model releases on **15–17 December** that give developers different things to try, from Meta’s sound-on video clips to Perplexity’s downloadable research model.

## What shipped and how to try it

| Model | What it does | Access |
| --- | --- | --- |
| Gemini Live 1 and Live Duplex 1 | Live audio and video dialogue; Duplex keeps the input streams active while speaking | Live 1 generally available; Duplex in preview through AI Studio and the Live Interactions API |
| Gemini Decision 2 and Lyria 4 | Closed-set decisions; music generation with section-level editing | Google’s Decisions API for Decision 2; Flow Music, AI Studio and Gemini API for Lyria 4 |
| Muse Image 2 and Muse Video 2 | Image generation and editing; video clips with synchronized sound | Muse and Meta Model API |
| Hydra 1 Flash and Guardian 1 Decider | Web research; defensive screening of logs and agent sessions | Hydra has downloadable MIT-licensed weights; Guardian is served through APIs |
| Phonon Small, Tucano 3 and Kumo-Labs TLP | On-device speech, Portuguese language models and table classification | Downloadable from Hugging Face under their respective model terms |

## Google: one voice model for production, another for overlapping speech

[Gemini Live 1 and Live Duplex 1](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/) replace the idea of a single upgrade with two choices. **Live 1** is the production release. **Duplex 1** is the preview to try when a user must be able to interject while the model is already talking, or when the camera keeps showing changes the model should react to. Picture asking for help with a knot: being able to interrupt with “not that loop” is a different requirement from getting a fast first reply.

Both are available to try in Google AI Studio. The [API release notes](https://aistudio.google.com/docs/changelog#12-16-2026) list WebRTC and WebSocket for Duplex, with concurrent-session limits and no support for always-on applications. Google also says the previous Gemini 4 Live endpoint remains active. This is a model update, not an immediate migration deadline.

Two releases from December 15 solve different problems. [Gemini Decision 2](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/) evaluates a supplied set of choices instead of writing a free-form answer, useful when an app needs a category rather than another paragraph. [Lyria 4](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/) first lays out a timestamped song plan. In Flow Music, you can use it to revisit a section or change an instrument without starting the whole track again.

## Meta: make a still, then carry it into a shot

[Meta released Muse Image 2 and Muse Video 2](https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/) on December 16. The image model can make a reference for a product, character or first frame. The video model can use that reference to generate a clip with synchronized dialogue or sound effects. It can also take an existing clip as an input for a continuation or an edit.

The [Muse Video API](https://dev.meta.ai/docs/muse-video) generates **one 4–30-second clip per request**. The Muse app can string several clips together from one request. That difference matters if you’re building the same workflow: via the API, the application still decides which references to reuse, where to cut and which clips to stitch together. Meta’s docs say references help preserve identity, not that every shot will match exactly.

## Perplexity: downloadable research weights, hosted log screening

[Hydra 1 Flash](https://huggingface.co/perplexity-ai/hydra-1-flash) starts from GLM-5.3-Flash and was trained for open-ended web research. The same weights can run as one researcher or as several peers with separate context and a shared message board. In [Perplexity’s experiments](https://www.perplexity.ai/en-GB/hub/blog/hydra-multi-agent-rl-for-research), eight peers scored higher than four across the tested reasoning settings, but cost more overall. A team is a choice about time and budget, not a different set of weights.

[Guardian 1 Decider](https://www.perplexity.ai/en-GB/hub/blog/perplexity-guardian-1-decider-for-cybersecurity) is a separate model for defensive monitoring. It returns a probability for a question about an audit log or an agent session, which can help a security team triage what to review. Perplexity offers it through its Decisions and Batch APIs, rather than as the Hydra download.

## Three Hugging Face releases worth a closer look

- **[Gradium Phonon Small](https://huggingface.co/blog/phonon-small)** adds three English text-to-speech checkpoints for local playback. The smallest quantized download is **11.5 MB including its audio decoder** and has nine built-in voices. It answers a different question from [Caramel-2’s conversational delivery](/news/caramel-2-local-text-to-speech/): how small can the download be and still provide usable speech?
- **[Tucano 3](https://huggingface.co/blog/Polygl0t/tucano3)** releases 12 Portuguese checkpoints across four model sizes. The team includes training data, code, logs and evaluations. Its write-up also identifies a stronger Portuguese competitor on one of its comparisons, making this a useful release to inspect rather than simply rank.
- **[NVIDIA Kumo-Labs Tabular Language Predictor](https://huggingface.co/nvidia/Kumo-Labs-Tabular-Language-Predictor)** combines a table encoder with a Nemotron model. Give it a table, labelled examples and a description of what you want to classify. Unlike a chat model reading a pasted CSV as text, it gets a representation from an encoder trained on tables. The model card splits the licensing terms between the table and language components.

## What didn’t count as a launch

No new Mistral or Anthropic model release was verified in this window. Mistral’s [December 17 Workflows update](https://docs.mistral.ai/resources/release-notes) is a release of its orchestration product, not new model weights or a new model endpoint. Anthropic’s latest [Claude Platform updates](https://platform.claude.com/docs/en/release-notes/overview) likewise don’t establish a new Claude model here.

The easiest way to pick from this batch is to name the behavior your application is missing. For a live assistant, test a real interruption. For video, carry the same reference across two shots. For research, compare one Hydra worker with a team on the same question and budget. Those are three different reasons to change models, and each gives you something concrete to measure.
