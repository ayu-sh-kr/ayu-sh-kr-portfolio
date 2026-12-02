# Google launches CellGemma for cancer research and Amazon releases Ergo for coding

Google DeepMind and Amazon released two open-weight AI models on December 1. **CellGemma** helps cancer researchers choose which drugs to test in the lab. **Amazon Ergo** is built for software agents that can work through a codebase, run commands and check the result.

## CellGemma predicts how a cell will respond to treatment

A drug can affect two kinds of cells differently. CellGemma starts with a picture of which genes are active in a particular cell. It reads that alongside information about the proposed treatment, then predicts which genes will become more or less active than the average response would suggest.

DeepMind built CellGemma on Gemma 4 E4B and gave nearly **20,000 human genes** their own tokens. That lets the model read each gene name as a single unit and fit more of the cell’s activity into one input. A lab can run the [Apache 2.0 model](https://huggingface.co/google/cellgemma-e4b) on a single modern workstation GPU.

In one [experiment with thyroid cancer cells](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/), the cells displayed too little of a surface marker for engineered immune cells, called CAR T cells, to clear them. CellGemma shortlisted drugs that might make the marker more visible. When researchers tested those candidates in the lab, several raised marker levels. CAR T cells then cleared tumor cells that had previously resisted them.

## Amazon Ergo takes the lead among US open-weight models

Ergo is a mixture-of-experts model with **1.1 trillion parameters**. It activates 55 billion for each token it generates and has a one-million-token context window, giving an agent room to keep source files, instructions and command output in view as it works. Teams can download the weights or use the hosted model through [Amazon Bedrock](https://aws.amazon.com/products/ergo/).

At launch, [Artificial Analysis](https://artificialanalysis.ai/models/amazon-ergo) ranked Ergo first among US open-weight models on version 5.0.2 of its Intelligence Index. It scored **38**, seven points ahead of [Thinking Machines Lab’s Inkling 2 Small](/news/inkling-2-four-bit-training/). The two coding tests show where that lead was widest.

| Artificial Analysis coding test | Amazon Ergo | Inkling 2 Small |
| --- | ---: | ---: |
| Terminal-Bench 4.1 · completing tasks in a terminal | 49% | 14% |
| FrontierCode 2.0.1 · working in a code repository | 29% | 25% |

That puts Ergo 35 percentage points ahead on terminal tasks and four points ahead on repository work. On AutomationBench, which asks agents to carry out workflows in business software, Ergo earned 69% partial credit and completed **40% of tasks** from start to finish.

With the weights available, a lab can use its own cell data to ask CellGemma which drug looks worth testing next. An engineering team can give Ergo a bug from its backlog and see whether the patch passes the tests that caught it.
