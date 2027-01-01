# Perplexity CLI adds verified coding loops with model escalation

Perplexity has introduced a [coding loop for its Computer CLI](https://community.perplexity.ai/t/perplexity-cli-now-supports-verified-coding-loops-with-model-escalation/7225) that runs a developer's test or build command after every agent turn. A failing check sends the agent back to work; repeated failures can prompt a switch to another model. The loop ends when the check succeeds.

The new command, `perplexity computer loop`, makes the test result part of the agent's own feedback rather than something the developer has to report manually. Perplexity announced it on 1 January, following the addition of [session imports from Claude Code and Codex](https://community.perplexity.ai/t/you-can-now-pick-up-a-claude-code-or-codex-session-in-the-perplexity-cli/7213) two days earlier.

## What the check actually proves

An application's test suite can give the next model a precise starting point. After a change to a payment calculation, for example, a targeted regression test can reveal whether the original calculation is still wrong. The agent can act on the failing output without requiring another prompt from a developer. [Fireworks’ faster-inference measurements](/news/deepseek-fireworks-deepinfer-faster-inference/) highlight why that matters: the time to generate a patch is only one part of the time it takes to complete a coding task.

The distinction is between **passing the check and solving the problem**. The configured command determines what the loop can verify. [Rebut 1.0](/news/rebut-1-0-mutation-testing-ai-pull-requests/) addresses a separate question: whether passing tests still catch bugs after an agent edits the test suite. Keeping the acceptance tests and expected outcomes outside the agent's editing scope helps make a coding loop more reliable.

## The same session, another model

The [Computer CLI](https://github.com/perplexityai/perplexity/blob/main/docs/getting-started/overview.md) runs its tools on a connected machine by default, with Perplexity Cloud as another option. The agent's session is shared with the web interface. The [import command](https://github.com/perplexityai/perplexity/blob/main/docs/reference/cli-commands.md#perplexity-computer-import) copies supported conversations into new Computer sessions after redacting detected secrets; it does not transfer a running process.

The CLI uses Computer credits and is available to eligible Perplexity Pro, Max and Enterprise accounts. The announcement establishes the loop behaviour, but not the number of failures before a model switch. Start with a sharply focused check that already fails for the right reason, rather than handing an agent a build command that says little about the requested feature.
