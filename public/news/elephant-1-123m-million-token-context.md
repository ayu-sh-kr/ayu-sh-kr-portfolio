# Elephant-1 fits a million-token context into a 123M-parameter model

[Elephant-1](https://github.com/francozanardi/elephant), a 123.5-million-parameter language model presented on 2 January, experiments with making long-context retrieval fit into much smaller memory budgets. The author reports that its attention cache occupies 513.1 MiB at 1,048,576 tokens in BF16 precision.

A model's weights are only part of its memory requirements. As the input grows, it also stores keys and values from attention layers so that later tokens can refer to earlier ones without recalculating all their representations. The growing memory is known as the **KV cache**.

## One cache shared across attention layers

Elephant-1 uses a mixture of local attention, short convolutions and feed-forward layers. Only three of its layers perform global attention. The first global layer writes a single key/value pair for each token; the other two reuse it with their own queries.

A key and a value, each 128 elements wide in BF16, use 512 bytes per token. At 1,048,576 tokens, that gives a theoretical 512 MiB for the growing shared cache. The measured figure also includes the model's other small cache requirements. The author reports 1.65 GB of peak CUDA memory for the full inference run.

## What it remembers at a million tokens

The repository publishes its evaluation results using NVIDIA's RULER benchmark. Four retrieval tasks at the 1,048,576-token length produced these scores with 20 examples per task:

| Retrieval task | Reported accuracy |
| --- | --- |
| Single needle, variant 1 | 100% |
| Single needle, variant 2 | 95% |
| Multiple keys, variant 1 | 95% |
| Multiple values | 62.5% |

The four-task average was 88.1%. These tasks ask the model to retrieve particular information inserted into a long context. Retrieving several values remains noticeably harder than recovering one. At 4k tokens, the broader 13-task RULER result is 63.75%, illustrating why the million-token score should not be read as general reasoning accuracy.

## Can it run in a browser?

The [model files](https://huggingface.co/francozanardi/elephant-1-123m) include a quantised ONNX export of around 169 MB, and the author has published a [client-side demo](https://francozanardi.github.io/elephant/) with WebGPU and a CPU/WASM fallback. The CPU/browser FP32 cache uses twice the bytes per token of the BF16 figure.

As the [Triolet browser inference benchmark](/news/triolet-1-7b-offline-browser-benchmark/) illustrates, runtime and precision choices matter as much to local inference as the download size. Elephant-1 offers a compact model to explore retrieval and structured extraction rather than an assurance that a browser will process a million tokens quickly. Its contribution is showing how shared attention state can make that context length accessible to much smaller models.
