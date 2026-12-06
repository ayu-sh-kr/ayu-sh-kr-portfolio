# How SGLang 1.0 handles follow-up questions in AI chat

A long email thread might leave you with a dozen things to do. Ask a chat assistant to pull them into a list, and a natural follow-up is “Which ones are due on Friday?” It takes one line to ask, but the answer depends on everything that came before it. Does the assistant have to read the whole thread again?

## How SGLang serves a chat

SGLang is open-source software that applications use to run AI models. When a chat app sends it a conversation, SGLang assigns the request to a worker. The worker runs the model, which processes the text in small units called **tokens** and generates the reply one token at a time. Running a trained model this way is called **inference**.

Processing a long thread takes time before the first word of a reply appears. SGLang can save the calculations for the beginning of a request in a **prefix cache**. When the next request starts with the same tokens, a worker with those calculations can pick up where the match ends. It still processes the new question and generates a fresh answer.

## What changes in SGLang 1.0

A busy service can have several workers running the same model. In [version 1.0, released December 4](https://www.lmsys.org/blog/2026-12-04-sglang-v1), a Rust router called **sgl-router** replaces the previous gateway. When a follow-up arrives, the router can favour a worker that already has the start of the conversation in its cache. Teams that used the old gateway to handle encrypted connections or limit incoming traffic need to provide those functions elsewhere when they switch.

A separate improvement cuts the time spent turning the prompt into tokens for DeepSeek-V4.1-Flash. In the [project’s benchmark on four NVIDIA B300 GPUs](https://github.com/sgl-project/sglang/pull/48928), with eight requests running at once and a long prefix shared across them, the average wait for the first token fell from 227 milliseconds to 116 milliseconds. Once generation was underway, output throughput stayed within 1% of the baseline.

The release also makes upgrades easier to diagnose. Some settings that version 0.5 adjusted or ignored after issuing a warning now produce an error naming the setting. Teams that update model weights through the API now need a separate admin key. Both changes are documented in the [1.0 release notes](https://github.com/sgl-project/sglang/releases/tag/v1.0.0).

For the Friday deadlines, the answer is still grounded in the full email thread. If a worker has already processed those emails and the router sends the follow-up there, the model can go straight to the new part of the conversation. That can shorten the pause between asking a quick question and seeing the reply begin.

*Related reading · [How faster inference changes the cost of running a coding agent](/news/deepseek-fireworks-deepinfer-faster-inference/).*
