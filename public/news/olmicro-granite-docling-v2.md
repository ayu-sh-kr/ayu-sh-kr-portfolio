# Ai2 Olmicro and IBM Granite Docling V2: Training and PDF Parsing

A math benchmark tells you how a model scored, but not when it picked up the skill. A number pulled from a PDF can be correct and still end up in the wrong row. Two small-model launches on November 30 make those results easier to check: Ai2’s **Olmicro** lets researchers revisit training, while IBM’s **Granite Docling V2** keeps extracted content tied to its place on the page.

## Ai2 Olmicro: Five open language models with training checkpoints

[Ai2’s Olmicro release](https://allenai.org/blog/olmicro) includes five base language models from **275M to 2.7B parameters**, each with a **64K-token context window**. The models share a training recipe and combine layers that carry forward a compact representation of earlier text with attention layers that can look directly at that text. The mix reduces the memory needed for long inputs compared with using full attention throughout.

The useful part for researchers is what comes with the final weights: training data, code, and **1,707 intermediate checkpoints**. A checkpoint saves the model at a particular point in training. You can test the same capability at several points or start from one checkpoint and compare two training methods without repeating everything that came before.

Ai2 showed what that kind of experiment can reveal: after 400 steps of reinforcement learning, its 2.7B model went from **37.4% to 77.3% on MATH-500** in the reported run. That is a gain on a specific math test after extra training, rather than the score of the base model you download.

## IBM Granite Docling V2: PDF parsing that preserves layout

[IBM’s Granite Docling V2](https://research.ibm.com/blog/new-granite-models-help-agents-put-enterprise-documents-to-work) takes an image of a page and writes **DocLang**, a format that records what each element is, where it appears, and when it should be read. On a two-column report, that gives downstream software a way to keep the paragraphs in order and check a value against the table it came from. The result can be converted to Markdown, HTML, or JSON.

### Granite Docling V2 500M vs. 2B: Speed and accuracy

IBM reported the following in its launch evaluation. The score measures how closely extracted text matches the reference across nine benchmarks; throughput is measured on one NVIDIA H100.

| Model | Page text score | Pages per second |
| --- | ---: | ---: |
| Granite Docling V2 500M | 94.9% | 6.0 |
| Granite Docling V2 2B | 96.5% | 3.8 |

Both weights are available under **Apache 2.0**, with local inference on Apple silicon through MLX-VLM. The smaller model is the faster starting point in IBM’s test. For a real PDF pipeline, the better test is whether it preserves the rows, headings, and footnotes your application actually uses.

To find out when Olmicro picked up a skill, run the same test against checkpoints from different stages of training. To see whether Docling is ready for a PDF pipeline, start with the reports that already cause trouble and check that each number stays with the right row and column. The benchmark gives you a starting point; those checks tell you whether the model does the job you need.
