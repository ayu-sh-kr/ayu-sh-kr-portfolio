# OpenAI Skydive vs. Freefall and 5 more open-source alternatives

Ask [OpenAI’s Skydive](https://openai.com/index/meet-skydive/) how to hide part of a photo and it can circle the layer mask button in your editor. You can try it yourself or ask Skydive to click it for you.

What caught my attention was the pause that comes next. While you study the photo and decide which part to keep, **Skydive keeps drawing on the allowance you share with Codex** if you leave it listening.

OpenAI launched Skydive in ChatGPT for Mac on December 14. Within hours, Walid Boulanouar had published [Freefall](https://github.com/walidboulanouar/freefall), an open-source alternative that lets you choose the model. Its continuous voice mode is still in preview.

If you need to choose between them, start with what happens while you pause. Skydive shares an allowance with Codex. Freefall lets you choose who runs the model, so check that provider’s charges. For a voice session that works without a network connection, look at localdive.

When Bilal Dhouib shared a roundup of six alternatives on X, Boulanouar invited the developers to work together and share computing resources.

## Skydive alternatives for Mac, Windows and Linux

[Opensky](https://github.com/saadkamal/opensky) has downloads for macOS, Windows and Linux. [localdive](https://github.com/EschatiaLabs/localdive) supports the same three systems and can run offline. Freefall has also added [Windows and Linux previews](https://github.com/walidboulanouar/freefall/releases) alongside its Mac app.

Freefall led the six projects in GitHub stars on December 16, with about 1,400 forks.

<div class="schema-comparison">

| Project | Where it fits | Stars |
| --- | --- | ---: |
| [Freefall](https://github.com/walidboulanouar/freefall) | Work in one Mac app while it acts in another | 7.7k |
| [Opensky](https://github.com/saadkamal/opensky) | Switch between local voice commands and live screen sharing | 991 |
| [localdive](https://github.com/EschatiaLabs/localdive) | Run the full voice session offline | 179 |
| [OpenDive](https://github.com/zicojiao/opendive) | Keep a Gemini Live conversation open on a Mac | 66 |
| [Open Skydive](https://github.com/Rikinshah787/open-skydive) | Check where a click will land on a Mac | 12 |
| [Altitude](https://github.com/carbongotfound/altitude) | Use an existing Claude Code or Codex login on a Mac | 1 |

</div>

For a computer with **8 GB of RAM**, localdive offers a small CPU configuration. It reads the buttons and fields the app exposes to the operating system, then scores a short list of possible actions. If a control has no useful label, a vision model called Deixis can locate it on screen. When confidence falls below the threshold, localdive asks you to choose.

On a Mac, Altitude takes a different approach. It transcribes speech locally with Whisper and hands the task to a coding agent. In [the developer’s demo](https://github.com/carbongotfound/altitude#altitude), Claude Code reads a receipt and fills in an expense form. You can also connect a local model through Ollama.

## Why Freefall appeared on launch day

[Boulanouar says](https://x.com/WalidBou07/status/2132636600739778992) he used Skydive to study its own behaviour and had a first version of Freefall in 30 minutes, with help from GPT-6.3 Astra and Claude Fable 5.2. The [first commit](https://github.com/walidboulanouar/freefall/commit/ae012495b08032e9015e38b905879032d6688723) already handled mouse and keyboard input. The [native Mac app](https://github.com/walidboulanouar/freefall/commit/e03099e62eb7ab5ac993e9f5c3008b65a540245b) followed 45 minutes later.

Apple’s ScreenCaptureKit lets developers capture changes on screen. Freefall pairs those images with partial speech transcripts and sends them to a model of your choice. That makes it possible to recreate the interaction without access to OpenAI’s source code.

Freefall calls this model the **planner**. It writes one command per line, so Freefall can click into a text field while the planner is still composing the next line. A separate decision model such as [TypeSafe’s Jev](/news/jev-typesafe-system-one-model/) can check whether a dialog has closed or a step needs confirmation.

## How quickly can a desktop agent find the right button?

Earlier versions of ChatGPT’s computer use asked for a fresh screenshot after each action. Skydive streams the desktop continuously and processes your voice as you speak. By the time you finish describing an edit, it can already have the right menu open.

OpenAI timed how quickly GPT-6.1 Terra could click in response to a change on screen. Against the same model in ChatGPT’s earlier Fast mode, Skydive responded **17 times faster on Default** and **26 times faster on Fastest**. On [OSWorld 2.1](https://osworld-v2.xlang.ai/), which measures complete desktop tasks, OpenAI reported that time per task fell from **11 minutes to about two** with similar accuracy.

Opensky’s maintainer, Saad Kamal, asked a more specific question. Given a screenshot, could a local model point to the right control? His [test on an M3 Max Mac](https://github.com/saadkamal/opensky/blob/48574ba7476c26e45785fad331808167420194ac/docs/latency.md#pointing-at-controls) used seven targets, including a checkbox and a stop button.

<div class="schema-comparison">

| Model in Ollama | On target | Median time |
| --- | ---: | ---: |
| Qwen3-VL 2B | 7/7 | 1.14 s |
| Gemma 3 4B | 1/7 | 1.58 s |
| Qwen3-VL 8B | 7/7 | 4.94 s |

</div>

I’d try the smaller Qwen model first. Both versions found every target, and the 2B model saved nearly four seconds per request at the median.

In [Open Skydive’s chessboard test](https://github.com/Rikinshah787/open-skydive/blob/d868942b985eaa4103e0a89615aacfa5c9f60238/docs/benchmarks.md#click-accuracy-on-a-chess-board), Gemini Live pointed to the right square 32 times in 64 attempts. When it first located a few labels on the same screen, that rose to **58 of 64**. The extra check took about 1.8 seconds per new screen.

## What early users found

Skydive placed [tenth on Product Hunt’s December 15 leaderboard](https://www.producthunt.com/leaderboard/daily/2026/12/15). Among the [1,400-plus comments on Hacker News](https://news.ycombinator.com/item?id=50895017), one exchange captured why people disagree about the speed of voice control.

One reader could get through familiar tasks faster with a keyboard. Another described a system’s services and security requirements to Skydive. It drew most of the diagram in tldraw, and they finished it together in a few minutes.

A [Windows user testing Opensky](https://github.com/saadkamal/opensky/issues/4) found a problem with handing control back. Their gamepad stick drifted slightly between commands. Opensky assumed they had taken over and paused. Kamal also found that Windows gamepad buttons were registering as typing. After [his fix](https://github.com/saadkamal/opensky/commit/8611c6c8b2fb87e4f40b29ebd13a5d8b548c2cf9), the user reported fewer interruptions, though some clicks still paused when the pointer drifted off target.

Freefall’s [0.2.0 tests](https://github.com/walidboulanouar/freefall/blob/818960335a6a40b18035f57f6173a510d3bdac7c/BENCHMARKS.md#end-of-speech) caught another everyday problem. With a fan audible after a recorded scroll command, Freefall kept listening past the three-second cutoff in all 30 replays. Once the developers accounted for steady background noise, Freefall detected the end of the command in all 30 replays. The median delay was 820 milliseconds.

## Skydive pricing vs. Freefall’s token costs

Skydive launched for Business Premium users worldwide and Pro users outside the UK, Switzerland and the European Economic Area. [OpenAI’s weekly estimates](https://openai.com/index/meet-skydive/) assume you spend the full ChatGPT and Codex allowance on Skydive.

<div class="schema-comparison">

| [US plan](https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers) | Per month | Default per week |
| --- | ---: | ---: |
| Pro 100 | $100 | 5 hours |
| Pro 200 | $200 | 10 hours |
| Pro 500 | $500 | 25 hours |

</div>

On Pro 100, an hour each weekday uses the week’s allocation. Switching Pro 500 to Fastest brings its 25 hours down to about **2.7 hours**. After that, OpenAI bills purchased credits by the second, at 50 credits per minute on Default or 500 on Fastest.

> At [OpenAI’s published rates](https://help.openai.com/en/articles/12642688-chatgpt-rate-card-plus-and-pro-plans), 50 credits buy one minute of Skydive on Default or 250,000 uncached input tokens on GPT-6.3 Astra at Standard speed.

With Freefall, you can run a planner locally through Ollama or pay for individual model calls. At standard API prices, [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) and [Claude Fable 5.2](https://platform.claude.com/docs/en/models/fable-5-2/overview) both charge $8 per million input tokens and $40 per million output tokens.

A request with 10,000 uncached input tokens and 1,000 output tokens would cost **12 cents**. Ten such requests cost $1.20 before speech processing and separate checks. [Jev](https://help.typesafe.ai/articles/5187202169-how-much-does-jev-cost) charges $0.042 per million input tokens, with output included.

Back in the photo editor, I’d spend a minute of Skydive learning how the layer mask works. Once I’m inspecting the edges, I might zoom in a dozen times. Freefall [turns a typed “zoom in” into a keyboard shortcut](https://github.com/walidboulanouar/freefall/blob/98e1c3279f3461b33b78219e845ab64a439cf6e6/src/freefall/instant.py) without calling the planner.

I’d like Skydive to do the same. Let the Mac handle familiar shortcuts locally and save the allowance for the next edit I need help with.

## Sources

- [OpenAI’s launch demos and performance results](https://openai.com/index/meet-skydive/)
- [Neowin’s reporting on Freefall’s first release](https://www.neowin.net/news/openais-skydive-reverse-engineers-itself-to-create-a-free-open-source-alternative/)
- [Opensky’s recorded trials and original screenshots](https://github.com/saadkamal/opensky/tree/48574ba7476c26e45785fad331808167420194ac/docs/benchmarks)
- [Freefall’s published test results](https://github.com/walidboulanouar/freefall/blob/818960335a6a40b18035f57f6173a510d3bdac7c/BENCHMARKS.md)
