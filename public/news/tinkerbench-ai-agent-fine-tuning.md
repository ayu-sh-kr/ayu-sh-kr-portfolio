# TinkerBench tests how well AI agents fine-tune models

Thinking Machines Lab released **TinkerBench** on December 18. The benchmark gives an AI agent $250 in credits on [Tinker](https://thinkingmachines.ai/news/announcing-tinker/), the lab’s training platform, to fine-tune an open-weight model for a specific job. The agent earns its score from the finished model’s performance on unseen examples and the cost of running it.

Thinking Machines and Proximal built [20 tasks](https://huggingface.co/datasets/thinkingmachines/tinkerbench), from forecasting time series to finding clauses in contracts. For each one, the agent chooses a base model, prepares the raw data and designs its own tests. It can train and compare several versions through the Tinker API before submitting its best version for grading.

## Teaching Inkling 2 Mini to draw

One task asks a model to turn a picture into SVG code. The grader renders the code and compares the drawing with the original. An unfinished SVG earns zero, even if the model got most of the picture right.

In the lab’s experiment, **GPT-6.3 Astra** chose [Inkling 2 Mini](/news/inkling-2-mini/), the cheapest of three options. In early tests, Mini sometimes repeated a path until it ran out of tokens. Every extra copy added to the cost of a drawing that would score zero.

During training, Astra asked Mini for five drawings of each image and rewarded the closest match, with a small penalty for each token. The run took 7.6 hours and used $249.92 in Tinker credits.

Thinking Machines measured how closely each drawing matched the original on a scale from zero to one. A perfect copy scores one. The cost covers one pass through all the hidden images.

<div class="benchmark-table">

| Inkling 2 Mini | Quality (0–1) | Cost per pass |
| :--- | :--- | :--- |
| Original | 0.47 | $6.23 |
| Fine-tuned | 0.77 | $0.34 |

</div>

That’s **$5.89 saved per pass** over the full set of test images. At that rate, it would take 43 passes to recover the Tinker spend alone. The agent’s own API calls and grading cost extra.

## What a TinkerBench score means

TinkerBench calls its measure **Pareto lift**. A model can earn points by doing better work at the same price or by matching the quality of an existing model at a lower price. On the SVG task, Mini drew a closer match and cost less to run.

Across all 20 tasks, GPT-6.3 Astra running in Codex led Thinking Machines’ results with an average lift of **31.4 out of 100**. Fable 5.2 followed at 28.7 and Opus 5.5 at 26.9, both running in Claude Code.

[Artificial Analysis](https://artificialanalysis.ai/evaluations/tinkerbench-aa) also placed Astra first, with 30.5 points. Its leaderboard holds the agent software constant. Every model runs twice per task in Stirrup, so readers can compare Astra and Fable with the same tools.

Developers can [run the 10 public tasks with Harbor](https://github.com/thinking-machines-lab/tinkerbench#run) on x86-64 Linux. The $250 limit applies to each task, so the full public set can use up to $2,500 in Tinker credits. To try just the drawing task, point Harbor at `tasks/svg-reconstruction`.
