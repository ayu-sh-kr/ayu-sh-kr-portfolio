# OpenSpans 1.0 adds per-destination prompt redaction for AI traces

When an AI assistant takes ten seconds to answer a customer, the first question is where the time went. Did the model take nine seconds to write the reply, or was the assistant waiting for an order lookup?

On December 17, **OpenSpans** shipped its first stable release. The open-source router lets developers investigate that delay without sending the customer’s message to every monitoring service.

OpenSpans accepts **OpenTelemetry traces**, which follow a request through an application. Each step gets its own record, called a **span**. The span for a model call can include the prompt and the reply alongside the time the call took.

## What each monitoring tool sees

The application sends each trace to OpenSpans once. Rules in a YAML file decide what goes where. A team can keep a full copy in its own Amazon S3 bucket and send Datadog the model name, token counts and timings with the conversation removed.

Those rules can overlap. A call might qualify for Datadog twice, once because it came from production and again because it took more than five seconds. By default, OpenSpans sends a single copy. If either rule removes the prompt, it stays out of that copy.

> OpenSpans recognises standard prompt and response fields. If an application also copies the customer’s message into a custom field, the team needs to exclude that field explicitly.

If the order lookup took nine of those ten seconds, the team knows which service to investigate before trying a faster model. The customer’s question can stay in the archive.

## Sources

- [OpenSpans 1.0 release notes](https://github.com/openspans/openspans/releases/tag/v1.0.0)
- [Routing rules and content redaction](https://github.com/openspans/openspans/blob/v1.0.0/docs/routing.md)
- [How OpenSpans combines overlapping routes](https://github.com/openspans/openspans/blob/v1.0.0/crates/router/src/rules.rs#L1083-L1099)
