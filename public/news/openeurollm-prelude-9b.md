# OpenEuroLLM releases Prelude 9B with training data, code and logs

Download an open-weight model and you can run it. Figuring out why it does better in one language than another takes a different set of files. With [Prelude 9B](https://openeurollm.eu/blog/prelude-announcement), its first official model, the EU-cofunded OpenEuroLLM consortium has published the weights alongside training data, code, logs and checkpoints that let researchers look back at how the model learned.

## What OpenEuroLLM released with Prelude 9B

Prelude is a text-only **base model** with 9 billion parameters. The consortium trained it on roughly 10 trillion tokens using 1,024 GPUs on Italy’s Leonardo supercomputer. The architecture follows Qwen3, while OpenEuroLLM trained Prelude and built its own tokenizer, the part that breaks text into units the model can read.

The [Apache 2.0 model on Hugging Face](https://huggingface.co/openeurollm/prelude-base) comes with snapshots taken along the way. The [training configuration](https://github.com/OpenEuroLLM/oellm-autoexp/blob/fb7dd7acf259e6740ea718bbb5aecd88b34bf002/config/experiments/baby/baby_9b_dense.yaml) ties the run to a specific data mix and the consortium’s [training logs](https://wandb.ai/openeurollm-project/baby_9b_dense). The underlying data is available for the main training phase; the team is still preparing the data from the final phase for release.

## What the language tests show

The [model card](https://huggingface.co/openeurollm/prelude-base#1-prelude-datasets-and-datamix) describes a mix spanning **35 target languages**. English, maths and code account for about 80% of it, with the other languages sharing the rest. In [OpenEuroLLM’s evaluation](https://www.openeurollm.eu/prelude/evals/base), Prelude matched Qwen3.5 9B on the multilingual average to two decimal places. The tests behind that average show where the models differ.

| Multilingual benchmark | Prelude 9B | Qwen3.5 9B | Apertus 8B |
| --- | ---: | ---: | ---: |
| Belebele (reading comprehension) | 0.87 | 0.91 | 0.79 |
| MultiBLiMP (grammar) | 0.94 | 0.89 | 0.94 |
| Average across seven benchmark groups | 0.67 | 0.67 | 0.63 |

Prelude scored higher than Qwen3.5 on grammar and lower on reading comprehension. The consortium also publishes separate results for German, Norwegian and Finnish, so teams can look beyond the average when choosing a starting point for a specific language.

The checkpoints and [published scores](https://huggingface.co/datasets/openeurollm/prelude-base-eval-scores) also let researchers ask when a capability improved. For a multilingual reading test, for instance, they can track scores across checkpoints and compare those changes with the training logs rather than infer the entire trajectory from the final score.

> **Note:** The downloadable base model continues text. OpenEuroLLM has an instruction-tuned version in the works for answering requests in a more conversational way.

## A model you can study while you build on it

A downloadable checkpoint is enough to start fine-tuning. Prelude gives teams a way to decide where to focus that work: look at the scores for the language they care about, inspect the data mix and see how the model changed during training. That record is the part of the release that will still be useful when the chat version arrives.
