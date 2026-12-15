# OpenAI launches Skydive for Mac, and Freefall follows within hours

Ask [OpenAI’s new Skydive](https://openai.com/index/meet-skydive/) how to hide part of a photo and it can circle the layer mask button in the editor you already have open. You can try it yourself or ask Skydive to click it for you.

What caught my attention was the pause that comes next. While you study the photo and decide which part to keep, **Skydive keeps using the same weekly allowance as Codex** if you leave it listening.

OpenAI launched Skydive on December 14 in the ChatGPT app for macOS. Within hours, Walid Boulanouar had published the first version of [Freefall](https://github.com/walidboulanouar/freefall), an open-source alternative. Both accept spoken and typed instructions and can operate apps for you. Freefall also lets you choose the models. Its continuous voice mode is still in preview.

## How Skydive gets from a spoken request to a click

Earlier versions of ChatGPT’s computer use took a screenshot, chose an action and requested another screenshot to see what changed. Opening a menu meant another round trip before the model could read its contents.

Skydive streams the desktop continuously, even while the pointer is moving. Your voice reaches the model as audio tokens, the units it uses to process sound. By the time you finish describing an edit, Skydive can already have the right menu open. Move the mouse yourself and you take priority. Press Escape twice to end the session.

OpenAI measured how quickly GPT-6.1 Terra could respond to new information on screen with a click. Against the same model on ChatGPT’s existing Fast tier, Skydive responded **17 times faster on Default** and **26 times faster on Fastest**.

A photo editor still needs time to render a preview. On [OSWorld 2.1](https://osworld-v2.xlang.ai/), which tests complete tasks in desktop applications, OpenAI reports a drop from **11 minutes to about two minutes per task**, with similar accuracy.

## How did Freefall appear on day one?

[Boulanouar says](https://x.com/WalidBou07/status/2132636600739778992) he used Skydive itself to study how it worked and had a first version of Freefall in 30 minutes, with help from GPT-6.3 Astra and Claude Fable 5.2.

Freefall’s [first commit](https://github.com/walidboulanouar/freefall/commit/ae012495b08032e9015e38b905879032d6688723), timestamped 4:03 p.m. Pacific on December 14, already handled mouse and keyboard input. The [native Mac app](https://github.com/walidboulanouar/freefall/commit/e03099e62eb7ab5ac993e9f5c3008b65a540245b) followed 45 minutes later.

Apple’s ScreenCaptureKit already supplies the screen images. Freefall sends changed frames and partial speech transcripts to existing models. That’s enough to recreate the interaction without needing OpenAI’s source code or the infrastructure it built to process live video.

Freefall’s **planner** writes one command per line. It can click a text field while the model is still composing the next line. A separate decision model, such as [TypeSafe’s Jev](/news/jev-typesafe-system-one-model/), can answer narrower questions. Has the dialog closed? Does the next action need confirmation?

Freefall’s [early timing result](https://github.com/walidboulanouar/freefall/tree/98e1c3279f3461b33b78219e845ab64a439cf6e6#why-it-feels-fast) covers a single run on one screenshot. OpenAI’s Decisions API returned five judgments in 736 milliseconds. The Responses API took 2.6 seconds to begin returning text. Freefall has yet to publish a comparable OSWorld run.

## Skydive pricing and the cost of leaving it on

At launch, Skydive is available to Business Premium users worldwide and Pro users outside the UK, Switzerland and the European Economic Area. [OpenAI’s estimates](https://openai.com/index/meet-skydive/) assume you spend your entire shared ChatGPT and Codex allowance on Skydive.

<div class="schema-comparison">

| [US plan](https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers) | Per month | Default per week |
| --- | ---: | ---: |
| Pro 100 | $100 | 5 hours |
| Pro 200 | $200 | 10 hours |
| Pro 500 | $500 | 25 hours |

</div>

On Pro 100, an hour each weekday would use up the week’s allocation. Pro 500 also offers Fastest, which brings its 25 hours down to about **2.7 hours**.

Once you switch to purchased credits, OpenAI bills by the second. A minute costs 50 credits on Default or 500 on Fastest.

> On OpenAI’s Pro rate card, 50 credits buy one minute of Skydive on Default or 250,000 uncached input tokens on GPT-6.3 Astra at Standard speed.

[OpenAI lists](https://help.openai.com/en/articles/12642688-chatgpt-rate-card-plus-and-pro-plans) Astra at 200 credits per million uncached input tokens. That gives us a way to price the minute even though OpenAI doesn’t publish Skydive’s token count.

## What Freefall sends to a paid model

Freefall is MIT-licensed. You can run a local planner through Ollama or connect one through the OpenAI or Anthropic API. At standard API rates, [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) and [Claude Fable 5.2](https://platform.claude.com/docs/en/models/fable-5-2/overview) each charge $8 per million input tokens and $40 per million output tokens.

A planner request with 10,000 uncached input tokens and 1,000 output tokens would cost **12 cents** with either model. Ten such requests would bring the planner bill to **$1.20**. Extra screen images and retries raise the total. Voice processing and separate checks can add to it. [Jev](https://help.typesafe.ai/articles/5187202169-how-much-does-jev-cost) charges $0.042 per million input tokens, with output included.

My favourite detail is in [Freefall’s command parser](https://github.com/walidboulanouar/freefall/blob/98e1c3279f3461b33b78219e845ab64a439cf6e6/src/freefall/instant.py). Type “zoom in” and Freefall sends a keyboard shortcut. Type “scroll down” followed by “a little more” within 15 seconds and it repeats half the previous scroll distance. All three instructions use **zero planner tokens**.

I’d happily spend a minute of Skydive learning how a layer mask works. Once I’m inspecting the edges of the photo, I might zoom in and out a dozen times. That’s the part of Freefall I’d like to see in Skydive. The computer already knows the shortcut. Why spend any of my weekly allowance on it?

## Sources

- [OpenAI’s launch demos, availability and OSWorld results](https://openai.com/index/meet-skydive/)
- [Freefall’s architecture, model options and Live preview](https://github.com/walidboulanouar/freefall)
- [Neowin’s December 15 report on Freefall’s launch](https://www.neowin.net/news/openais-skydive-reverse-engineers-itself-to-create-a-free-open-source-alternative/)
