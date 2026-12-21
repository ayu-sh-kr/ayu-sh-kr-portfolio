# Isaacus releases Pristine SDK as a local alternative to Stainless

Isaacus released **Pristine SDK** on December 21, giving teams a way to generate client libraries locally or in CI after Stainless announced it would [retire its hosted generator](https://scalar.com/resources/stainless-wind-down/index).

When [Anthropic acquired Stainless](https://www.anthropic.com/news/anthropic-acquires-stainless) in May, customers kept the SDKs they’d already generated. The problem was the next release. A different generator could give familiar methods new names, breaking applications even if nothing changed on the server.

[Isaacus says](https://github.com/isaacus-dev/pristine-sdk/tree/v0.1.1#readme) it was barred from using the migration tool offered to Stainless customers. It built Pristine with an exclusion of its own. The licence bars Anthropic from using the generator, but [version 0.1.1 clarifies](https://github.com/isaacus-dev/pristine-sdk/blob/v0.1.1/LICENSE#L90) that the restriction doesn’t apply to generated SDKs.

## The one line that changed

In Isaacus’s TypeScript example, an application turns the question “What is a non-compete clause?” into a vector for search. The developer calls `client.embeddings.create()`. The client sends a `POST` request to `/embeddings`.

OpenAPI describes the HTTP request and response. Isaacus chose the name `create` in a [separate configuration file](https://github.com/isaacus-dev/openapi/blob/main/pristine-sdk.yml#L48). Pristine reads the same `stainless.yml` format, so that choice carries over.

Across 250 lines in the Python embeddings file and 113 in its TypeScript counterpart, **only the first line of each file changed**. The comment that once credited Stainless now names Pristine SDK.

<div class="benchmark-table">

| Language | Stainless | Pristine |
| :--- | :--- | :--- |
| Python | [0.23.0](https://github.com/isaacus-dev/isaacus-python/blob/v0.23.0/src/isaacus/resources/embeddings.py) | [0.24.0](https://github.com/isaacus-dev/isaacus-python/blob/v0.24.0/src/isaacus/resources/embeddings.py) |
| TypeScript | [0.24.0](https://github.com/isaacus-dev/isaacus-typescript/blob/v0.24.0/src/resources/embeddings.ts) | [0.25.0](https://github.com/isaacus-dev/isaacus-typescript/blob/v0.25.0/src/resources/embeddings.ts) |

</div>

## What happens to handwritten code?

A helper written directly in a client file leaves no trace in the API specification. On the first run, maintainers can point Pristine at Stainless’s old `generated` branch with `--base-ref`. Comparing that untouched copy with the current SDK reveals what developers added by hand.

From then on, Pristine saves its own copy of the generated code in `.pristine-sdk.json`. Git uses that snapshot for a **three-way merge** of the maintainer’s edits and the new output. Changes to separate parts of a file merge automatically.

When edits conflict, Pristine marks the lines and exits with status `1`. In that case, [Isaacus’s workflow](https://github.com/isaacus-dev/openapi/blob/main/.github/workflows/sdks.yml) leaves the pull request open for a maintainer to resolve the conflict.

There’s a catch for teams using Stainless’s legacy TypeScript `node` layout. Pristine changes the package structure, which can break imports even after a clean merge. An existing application can fail before it ever reaches that unchanged `create` call.

## Sources

- [Pristine SDK 0.1.0 and 0.1.1 release notes](https://github.com/isaacus-dev/pristine-sdk/blob/v0.1.1/CHANGELOG.md)
- [Migrating an existing Stainless client and supported layouts](https://github.com/isaacus-dev/pristine-sdk/blob/v0.1.1/README.md#L207)
