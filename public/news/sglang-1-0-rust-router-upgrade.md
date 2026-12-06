# SGLang 1.0: What changes when you upgrade from 0.5

An inference service can load the same model and still behave differently after an upgrade. With **SGLang 1.0**, an old launch flag can stop a worker from starting, and an automation job that loads a model adapter can lose access even while chat requests keep running.

The open-source framework for serving AI models [released version 1.0 on December 4](https://www.lmsys.org/blog/2026-12-04-sglang-v1). For teams moving from 0.5, the biggest changes are in how the service starts, how it handles incoming requests, and what sits in front of its workers.

## The Rust router replaces the gateway

**`sgl-router` 0.1.0** replaces `sgl-model-gateway`. The router decides which worker handles each request. For a multi-turn chat, it can favour a worker that has already processed the shared beginning of the conversation, letting the worker reuse that computation.

If the old gateway handled **TLS termination** or **rate limiting**, move those duties to a reverse proxy or load balancer before switching. The new router doesn’t provide them at launch. A chat request can still succeed through the new router even if the limit that protected the workers is gone, so test that limit separately.

The similarly named **`sglang-server`** does a different job. It’s an experimental Rust alternative to the Python HTTP frontend that exposes endpoints such as chat and embeddings. It’s off by default, so a team can replace the gateway while keeping its existing Python frontend.

## Old flags and admin keys can break a working deployment

In the [1.0 release notes](https://github.com/sgl-project/sglang/releases/tag/v1.0.0), the team describes two kinds of stricter validation. Removed flags can stop a worker at startup, and some unsupported settings that 0.5 adjusted or ignored now produce an explicit error. Several invalid requests also get a **4xx response** at the HTTP entry point, so callers can correct the input before it reaches a worker.

Admin calls now require **`--admin-api-key`**. A general `--api-key` on its own no longer authorizes tasks such as loading model adapters or updating weights. Check the scripts that make those calls separately from the applications that request predictions.

A successful chat request is still a useful first check. Before rolling out 1.0, also start a worker with the production launch options, run one of the admin jobs the team already uses, and exercise the proxy’s request limits if the old gateway supplied them. That tests the parts of the service a chat response can’t tell you about.

See also: [How faster inference changes the cost of running a coding agent](/news/deepseek-fireworks-deepinfer-faster-inference/).
