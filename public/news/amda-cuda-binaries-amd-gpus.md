# AMDA runs selected CUDA binaries on AMD GPUs without ROCm

AMDA, a Rust runtime introduced on December 15, runs selected Linux applications built for NVIDIA’s CUDA on AMD GPUs without recompiling them. Its 10.04 MiB compressed core package talks directly to the Linux GPU driver. The maintainer has demonstrated llama.cpp on an AMD Instinct MI300X, and Radeon owners have begun testing their own hardware.

## Which CUDA programs can AMDA run?

AMDA implements calls that applications make to CUDA libraries such as cuBLAS for matrix multiplication. It can also translate supported PTX, the intermediate instructions packaged with some CUDA binaries, into AMD GPU code. A program that ships its own kernels only as NVIDIA machine code falls outside that translation path.

## How does AMDA compare with ROCm in llama.cpp?

The maintainer tested CUDA and ROCm builds from the same llama.cpp revision on one MI300X. The figures below are average tokens per second over five runs with 4-bit Qwen2.5-Instruct models.

<div class="schema-comparison">

| Model | Workload | AMDA (tokens/s) | ROCm (tokens/s) |
| --- | --- | ---: | ---: |
| 0.5B | Process 512 prompt tokens | 54,708 | 57,232 |
| 0.5B | Generate 128 tokens | 1,007 | 788 |
| 7B | Process 512 prompt tokens | 14,970 | 12,586 |
| 7B | Generate 128 tokens | 335 | 302 |

</div>

AMDA generated tokens about 28% faster on the smaller model and 11% faster on the larger one. Prompt processing favored ROCm on the smaller model and AMDA on the larger one.

## What have Radeon owners reported?

On Hacker News, one reader offered to test their GPUs, then filed a report of failures on two Radeon chips, `gfx1102` and `gfx1103`. A separate tester with a Radeon 8060S on Strix Halo got AMDA’s demo and Mini-LLM example running after a local fix. Two tests still failed on that machine.

## Sources

- [AMDA announcement on Hacker News](https://news.ycombinator.com/item?id=50906026)
- [AMDA runtime architecture](https://github.com/cleett/amda/blob/07527272ec1c7def112ba6f48b68ff63b2c64332/docs/ARCHITECTURE.md)
- [Maintainer’s MI300X hardware and llama.cpp benchmark report](https://github.com/cleett/amda/blob/07527272ec1c7def112ba6f48b68ff63b2c64332/docs/hardware_reports/gfx942-20261215-m88.md)
- [Radeon gfx1102 and gfx1103 hardware report](https://github.com/cleett/amda/issues/2)
- [Radeon 8060S test results on Strix Halo](https://github.com/cleett/amda/issues/1)
