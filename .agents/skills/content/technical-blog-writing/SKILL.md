---
name: technical-blog-writing
description: Plan and write technical tutorials, comparisons and long-form explainers for the portfolio blog. Use portfolio-writing for Dispatch launches and event coverage.
---

# Technical blog writing

Start with the [coverage decision](../portfolio-writing/SKILL.md#before-every-assignment). State the question a reader can answer or the task they can complete after reading.

## Choose the evidence

| Reader goal | Shape of the article |
| --- | --- |
| Make an engineering decision | Give the short answer and deciding constraint early. Follow the same operation through each option and show where the choice changes. |
| Complete a task | Establish the starting state, prerequisites and versions. Give a minimal example, expected result and a realistic failure or recovery step. Include cleanup where the example creates resources. |
| Understand a mechanism | Begin with a familiar observation. Introduce concepts in dependency order and follow one example through the system. Distinguish a demonstrated capability from a research hypothesis. |

Choose evidence suited to the question. A trace, inspected source path, measured example, worked calculation or explanatory diagram can each make a useful contribution. State what you verified, identify third-party results and describe the limits. Do not imply that a command ran or a benchmark was reproduced unless it was.

## Edit for the reader

- Explain the problem before introducing a tool. Give a short definition when a term first matters.
- Introduce each diagram or code block with what to look for. Label code fences, explain the result and distinguish illustrative fragments from runnable instructions.
- For runnable tutorials, verify the important success and failure paths when possible and identify untested steps. Carry one example from start to finish.
- For benchmarks, give the workload, versions, hardware, units and measurement conditions. Keep results with their attribution.
- End by resolving the opening decision. Link to related guides or Dispatch coverage only where they help the reader continue.

Let the task determine the length. A short lookup can end with the answer and source. For a longer guide, [plan the visuals](../portfolio-writing/SKILL.md#plan-the-visuals) alongside the sections and check where readers would welcome a pause.

Use [blog-wiring](../blog-wiring/SKILL.md) for files and tags and [content-seo-publishing](../content-seo-publishing/SKILL.md) for route checks.
