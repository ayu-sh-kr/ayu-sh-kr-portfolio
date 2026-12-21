# Pristine SDK keeps hand edits when regenerating OpenAPI clients

Isaacus released **Pristine SDK** on December 21 for teams that maintain Python or TypeScript clients from an OpenAPI specification. It reads an existing Stainless configuration and runs locally. Its most useful feature comes on the second run: developers can edit the generated files themselves without having to reapply every change when the API moves on.

The OpenAPI file describes what the server accepts and returns. The Stainless configuration describes how developers call it. In the project's Petstore example, the HTTP endpoint `GET /pet/{petId}` becomes `client.pets.retrieve(1)`. Keeping that mapping matters to an application that already calls `retrieve`, even if the team behind the API changes generators.

## What survives the next run

Pristine records the previous generated output in `.pristine-sdk.json`. When the API changes, it compares three versions: that baseline, the files in the SDK repository and the newly generated client. A helper added by hand can stay in place while the generator adds a new endpoint elsewhere in the same file.

**When both changes touch the same lines, the build stops.** Git conflict markers show the competing edits; the maintainer resolves them and runs the generator again. The distinction is useful in code review: a new endpoint can come through automatically, but changing a method that customers already use gets a human decision.

## Moving an existing client

For a first migration, a team with Stainless's old `generated` branch can pass it as `--base-ref`. That gives Pristine a clean starting point against which to recognise earlier hand edits. The first run also needs network access to fetch Ruff or Prettier for formatting. Teams on Stainless's legacy TypeScript `node` layout face a breaking layout change.

Isaacus uses the generator for its own Python and TypeScript clients. Its [0.1.1 licence clarification](https://github.com/isaacus-dev/pristine-sdk/blob/v0.1.1/LICENSE) draws a boundary: the generator excludes Anthropic, but that exclusion does not pass to the SDKs it generates. For teams moving a maintained client, the first useful check is whether its existing tests and imports still pass after regeneration.

## Sources

- [Isaacus release history for Pristine SDK](https://github.com/isaacus-dev/pristine-sdk/blob/v0.1.1/CHANGELOG.md)
- [Pristine SDK's Petstore example and Stainless migration guide](https://github.com/isaacus-dev/pristine-sdk/tree/v0.1.1#readme)
