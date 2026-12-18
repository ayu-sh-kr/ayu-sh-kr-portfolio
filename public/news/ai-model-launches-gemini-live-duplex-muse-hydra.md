# Gemini Live Duplex 1, Muse Video 2 and Hydra 1 Flash debut

A quick “yeah” in the middle of a conversation usually means the speaker should carry on. A voice assistant can hear the same word as an interruption and stop mid-sentence.

Google’s [Gemini Live Duplex 1](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/) can keep talking through a brief acknowledgment and pause for a correction. This is **full-duplex audio** at work. The model listens while it speaks and can follow a live camera feed throughout the exchange.

Google released the preview on December 16, the same day Meta introduced **Muse Image 2** and **Muse Video 2**. Perplexity published the weights for **Hydra 1 Flash** along with the software that lets several copies of the model research a question together. On December 17, Mistral released previews of **Mistral 5 Nano** and **Mistral 5 Flash**.

## How Gemini Live Duplex 1 differs from Gemini Live 1

The two models build on [Gemini 4 Live](/news/gemini-4-live-cloudflare-varlock/), which could already speak up when something changed on camera. **Gemini Live 1** is generally available and powers voice conversations in the Gemini app. It supports more than 70 languages and can finish a task after the call ends.

**Gemini Live Duplex 1** is a preview optimized for English. In Google’s drawing game, Duplex watches a pirate ship take shape on the page, revising its guesses aloud as the artist adds details.

Both models are available in AI Studio. Google’s [Live Interactions API](https://aistudio.google.com/docs/changelog#12-16-2026) streams audio and video over WebRTC or WebSocket. The Duplex preview samples the camera or shared screen once a second.

## Meta’s Muse Video 2 generates dialogue and sound effects

[Meta’s Muse Image 2](https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/) can create a portrait that serves as a reference for a character across several scenes. Muse Video 2 generates the footage along with dialogue and sound effects timed to the action. When a shot runs short, Muse can extend it, carrying the movement, lighting and sound into the new footage.

The [Muse app](/news/meta-muse-eu-velox-linux-foundation/), which Meta launched in the EU on December 7, can assemble several scenes from a single prompt. The [Muse Video API](https://dev.meta.ai/docs/muse-video) returns **one clip of 4 to 30 seconds** per request, leaving the cuts between shots to the application.

## Lyria 4 lets musicians rewrite a chorus

Google’s [Lyria 4](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/) plans the music before it generates any audio. It maps out the verses, chorus and bridge, marking where each begins and which instruments play. In Flow Music, a songwriter can rewrite the chorus or replace the backing instruments while keeping the original vocal.

## Perplexity’s Hydra 1 Flash splits web research across agents

In one of [Perplexity’s multi-agent research experiments](https://www.perplexity.ai/en-GB/hub/blog/hydra-multi-agent-rl-for-research), one agent noticed that two teammates were covering the same company. It posted a message asking one of them to move on. DiligenceSquared already had a row in the table.

The four agents were all running [Hydra 1 Flash](https://huggingface.co/perplexity-ai/hydra-1-flash), a model Perplexity trained on top of GLM-5.3-Flash. Each has its own conversation history, but they share files and a message board. Perplexity had asked just one of them to coordinate the work. The others began handing out assignments too.

On Perplexity’s WANDR web research benchmark, a single agent scored **65.5%** and a team of four scored **80.6%**. Both ran at the high reasoning setting. Perplexity put the estimated time per task at 97 minutes for one agent and 69 minutes for four. Eight agents scored higher again, at a higher total cost.

## How Mistral 5 Nano and Flash differ

On the spec sheet, [Mistral 5 Nano](https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview) has **95.2 billion parameters**. It uses about **6.7 billion per token**. Nano and [Mistral 5 Flash](https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview) both use a mixture of experts: a router picks which parts of the model to use for each token. Flash has 422.1 billion parameters in total and uses 24.1 billion per token.

That smaller active count describes how much of the model does the work, not how much needs to fit in memory. Mistral lists **one H100 or H200** for Nano and **eight H100s or four H200s** for Flash. Both take text and images and return text. Both list a one-million-token context window.

At [Mistral’s preview API rates](https://mistral.ai/news/mistral-5/), a request with 100,000 uncached input tokens and 10,000 output tokens would cost about **$0.014 on Nano** or **$0.027 on Flash**. The weights are also downloadable under Mistral’s modified MIT license. Model-as-a-service providers and organisations with annual revenue above $1 billion need a separate agreement.

## Decision models for email, video and tables

A [decision model](/news/decision-models-openai-typesafe-cloudflare/) scores a set of possible answers supplied by the application.

Perplexity’s [Guardian 1 Decider](https://www.perplexity.ai/en-GB/hub/blog/perplexity-guardian-1-decider-for-cybersecurity) can check an email for phishing and for instructions that might trick an AI assistant into forwarding the message. It scores the two risks separately in a single pass. It can also flag suspicious activity in audit logs and agent sessions.

Google’s [Gemini Decision 2](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/) applies the same idea to text, images, audio, video and PDFs. In Google’s example, the model watches a video and scores how likely it is to be an advert, a tutorial or a news report.

[NVIDIA’s Kumo-Labs Tabular Language Predictor](https://huggingface.co/nvidia/Kumo-Labs-Tabular-Language-Predictor) pairs a model trained on tables with Nemotron 3 Nano. NVIDIA gave it measurements for 15 irises, each labelled by species, along with a description of each column. From those examples, the model estimates which species the next 32 flowers belong to.

## Tucano 3 for Portuguese and Phonon Small for offline speech

The team behind [Tucano 3](https://huggingface.co/blog/Polygl0t/tucano3) published 12 Portuguese language models in four sizes on Hugging Face, along with the training data, code, logs and evaluations. Each size comes in a base version, one tuned to follow instructions and one for reasoning.

[Gradium’s Phonon Small](https://huggingface.co/blog/phonon-small) is a family of three English text-to-speech models that run offline. The smallest includes nine voices and an audio decoder. It’s **11.5 MB** with 8-bit weights or **21.9 MB** at full precision.

The voices in [Cloudy’s Caramel-2 demo](/news/caramel-2-local-text-to-speech/) also run locally. In a phone call, a mother cuts her son off mid-sentence. Cloudy generated their lines separately and brought the mother’s voice in a third of a second early.

On a live call, Duplex has to make that timing decision while the other person is still speaking. Sometimes a quiet “yeah” is an invitation to finish the sentence.

## Which AI models are available by API or download?

| Model | Access |
| --- | --- |
| Gemini Live 1 | Gemini app, AI Studio and Gemini API |
| Gemini Live Duplex 1 | Preview in AI Studio and the Live Interactions API |
| Meta Muse Image 2 and Muse Video 2 | Muse app and Meta Model API |
| Lyria 4 | Flow Music, AI Studio and the Gemini API; early preview in the Gemini app for eligible Google AI Ultra subscribers |
| Perplexity Hydra 1 Flash | MIT-licensed weights on Hugging Face |
| Mistral 5 Nano and Flash | Preview on Mistral’s API; weights on Hugging Face under Mistral’s open-weight license |
| Guardian 1 Decider | Perplexity Decisions and Batch APIs |
| Gemini Decision 2 | Google’s Decisions API |
| Kumo-Labs, Tucano 3 and Phonon Small | Downloads on Hugging Face |
