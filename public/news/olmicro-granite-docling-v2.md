# Ai2 Olmicro and IBM Granite Docling V2: Training and PDF Parsing

Ask an AI to explain a concept or pull a figure from a PDF, and both answers show up as text in the same chat window. The work behind them is different: one task draws on what a model learned during training; the other depends on reading what’s actually on the page.

Two releases on November 30 put those jobs in focus. Ai2’s **Olmicro** is a family of small language models that lets researchers follow how skills develop during training. IBM’s **Granite Docling V2** reads documents and keeps the tables, headings, and reading order that give the text its meaning.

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

Both weights are available under **Apache 2.0**, with local inference on Apple silicon through MLX-VLM. IBM’s results show the speed and accuracy trade-off on a GPU. A community port takes the smaller model down a different path: offline parsing on a Linux CPU.

### Granite Docling V2 500M on CPU with ONNX

Anders Fylling’s [quantized ONNX port](https://github.com/andersfylling/docling-v2-500m-qonnx) runs on **Linux x86-64** without a GPU. It uses lower-precision weights in the vision and text parts of the model and returns DocLang from page images, keeping the coordinates and reading order that make the output useful.

Fylling tested both runtimes on **20 ParseBench pages** using the same four CPU cores. The timings cover inference, after model loading, page rendering, and preprocessing.

| CPU inference path | Pages completed | Median time per completed page |
| --- | ---: | ---: |
| PyTorch (FP32) | 18/20 | 46.73 s |
| Quantized ONNX | 17/20 | 12.20 s |

On pages both runtimes completed, the median speedup was **3.48×**. In a separate 4,317-case extraction test against BF16 PyTorch, its overall score was **62.15% versus 62.39%**. Dense tables lost 1.11 percentage points, making them a useful place to start when testing the port on your own documents.

For researchers, Olmicro makes it possible to see what a model could do before it finished training. For tools that read PDFs, Docling gives readers a way to trace an answer back to the document. If you ask what a report says, the model that writes the reply is only part of the story. The tool that reads the page has to get it right first.
