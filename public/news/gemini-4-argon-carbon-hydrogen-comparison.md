# Gemini 4 expands the frontier-model shortlist

Google's **Gemini 4** lineup gives developers a stronger alternative alongside Claude and GPT. Carbon's independent results put it alongside leading Claude and GPT models, while Argon and Hydrogen extended the original lineup beyond demanding reasoning. For developers, the question becomes where each option fits in the work they already do.

The lineup arrived in stages: Argon reached broader availability on October 13 and Carbon on November 10, each after 13 days of restricted access through Google's Fairwind cybersecurity programme. Hydrogen followed on November 12. Google [positions Argon for most software and knowledge work, and Carbon for harder, multi-step problems](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/).

## Where Carbon is competitive

The **Artificial Analysis Intelligence Index v5.0.1** combines [nine evaluations of coding, knowledge work, science and reasoning](https://artificialanalysis.ai/methodology/intelligence-benchmarking) into an overall score. On November 15, its [leaderboard](https://artificialanalysis.ai/leaderboards/models) put Carbon high at **60**, ahead of Opus 5.5 max at **59** and GPT-6 Astra max at **57**, behind Fable 5.2 max at **65**. The high and max labels refer to each model's reasoning setting. Claude results use the provider's default fallback configuration.

![Artificial Analysis Intelligence Index: Fable 5.2 65, Carbon 60, Opus 5.5 59, GPT-6 Astra 57, Hydrogen 54, Argon 50 and Kimi K3.1 Pro 46.](/news/assets/gemini-4-argon-carbon-hydrogen-comparison/capability.svg)

Looking inside that overall score reveals a more useful distinction. The index's [Opus](https://artificialanalysis.ai/models/comparisons/gemini-4-carbon-vs-claude-opus-5-5) and [Astra comparisons](https://artificialanalysis.ai/models/comparisons/gemini-4-carbon-vs-gpt-6-astra) break down performance by task:

| Component | Carbon high | Opus 5.5 max | Astra max |
| --- | --- | --- | --- |
| Business-app objectives completed | 77.8% | 69.5% | 68.5% |
| Terminal tasks passed | 65.2% | 59.6% | 59.1% |
| Repository-change score | 40.6% | 46.4% | 42.4% |

[AutomationBench-AA](https://artificialanalysis.ai/evaluations/automationbench-aa) measures objectives completed without guardrail violations. [Terminal-Bench 4.0](https://artificialanalysis.ai/evaluations/terminalbench-4-0) requires every test to pass; [FrontierCode-AA 2.0](https://artificialanalysis.ai/evaluations/frontiercode-2-0) grades repository changes against tests and a maintainer-oriented rubric. Both coding evaluations average three attempts per task.

Carbon leads these peers on automation and terminal work; Opus and Astra score higher on repository changes. The clearest opening for Google in these results is therefore cross-tool agent work, where completing a sequence of actions matters.

## Different flavours of frontier work

Cross-tool work also involves different demands within the same task. At launch, Google's lineup addressed that range: **Argon for general-purpose work, Carbon for deeper investigation, Hydrogen for faster execution**.

![An animated isometric task tray connects to Carbon, Argon and Hydrogen workstations and a shared review bench. Light packets show input, processing and reviewed output. The scene is illustrative.](/news/assets/gemini-4-argon-carbon-hydrogen-comparison/workflow.svg)

Consider an agent handling a delayed order across support, inventory and delivery systems. Summarising the case is general-purpose work; investigating conflicting records calls for deeper reasoning; carrying out the agreed next steps emphasises execution.

Hydrogen's [four thinking levels and Orchestrator integration](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/) support adjustable reasoning and routing between Hydrogen and Carbon within an agent session. This brings the division into one session: longer reasoning for uncertain decisions, faster execution for surrounding steps.

## Cost and availability shape the choice

That division also affects the bill. [Standard Developer API prices](https://aistudio.google.com/docs/pricing) for Argon and Carbon started at $2 per million input tokens and $10 per million output tokens, rising to $4/$20 on December 1. Hydrogen was priced at $1.50/$7.50 in the original comparison. Output includes thinking tokens. As with the [Opus 5.5 pricing changes](/news/claude-opus-5-5-cost-coding/), the useful comparison is the cost of completing a task, including retries.

From **December 15, 2026**, [Google’s Gemini Developer API](https://aistudio.google.com/docs/deprecations#gemini-4-models) routes requests for `gemini-4-argon` to `gemini-4-carbon` at Carbon rates, and Argon is no longer selectable in Google AI Studio. If your application still uses the old model ID, test your usual requests against Carbon and make the model change explicit in your configuration.

[Google Cloud’s separate model schedule](https://docs.cloud.google.com/gemini/platform/models/model-versions) lists October 13, 2027 or later as the retirement date for standard Argon. Both platforms use the same model ID, so check which endpoint your application calls before planning a migration.

## More choice where it matters

Google's stronger shortlist position rests on something concrete: Carbon's automation and terminal results, alongside a lineup spanning general work, deeper reasoning and faster execution. That gives developers more than another flagship to compare. It gives them another provider to build around, choosing the models, costs and support commitments that fit their workflow.
