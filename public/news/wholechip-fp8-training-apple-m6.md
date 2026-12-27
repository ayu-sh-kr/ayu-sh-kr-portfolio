# WholeChip brings FP8 training to small language models on Apple M6

[WholeChip](https://news.ycombinator.com/item?id=51066633) is a new open-source training engine for Apple silicon, written in Swift and Metal 4.1. On a 16 GB M6 Mac mini, its developers at Ravenscar AI trained the Stories110M language model at **32,876 tokens per second**, compared with 13,837 for Apple's [MLX](https://github.com/ml-explore/mlx) on the same batches.

The GPU did that work alone. When the team split training between the GPU and the Neural Engine, throughput fell to about 21,600 tokens per second.

WholeChip takes a [mixed-precision approach to training](/news/inkling-2-four-bit-training/). The M6 GPU multiplies matrices using eight-bit floating-point numbers (FP8), while WholeChip keeps gradients and the optimiser's running averages in a 16-bit format (BF16).

## WholeChip vs MLX on Apple M6

[WholeChip 0.2.0](https://github.com/RavenscarAI/WholeChip/blob/main/CHANGELOG.md) fixed a bug that caused consecutive training steps to reuse some of the same text. The benchmark fed both engines identical, non-overlapping batches from TinyStories, with [compiled MLX 0.33.0 in BF16](https://github.com/RavenscarAI/WholeChip/blob/main/scripts/bench_mlx_stories110m.py) as the baseline.

Each microbatch held eight sequences. The team varied how many microbatches each engine processed before updating the model's weights. Ravenscar AI measured **training tokens per second** after warm-up.

<div class="dependency-table" role="region" aria-label="Stories110M training tokens per second by microbatches per step" tabindex="0">

| Microbatches | WholeChip FP8 | MLX BF16 |
| :--- | :--- | :--- |
| 1 | 26,549 | 12,725 |
| 4 | **32,876** | **13,837** |
| 8 | 34,251 | 14,263 |

</div>

WholeChip's throughput rose from **2.09×** that of MLX at one microbatch to **2.38×** at four. The **2.40×** result at eight comes from the third MLX trial. The first two ran into memory pressure.

## How much time did FP8 save?

In a separate test, the team compared WholeChip's own FP8 and FP16 implementations over 400 steps, or 3.28 million tokens. The two also differ in how they compute attention and store gradients. FP8 finished in **108.2 seconds**, down from 180 seconds for FP16.

At step 150, FP8 had slightly lower validation loss, a measure of prediction error on unseen text. By step 400, FP16 led with 3.211 against 3.239 for FP8.

FP8 saved nearly 72 seconds over 400 steps. How much of that advantage would hold up if both runs stopped at the same validation loss?
