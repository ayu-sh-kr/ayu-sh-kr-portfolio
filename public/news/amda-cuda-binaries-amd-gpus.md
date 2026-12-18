# AMDA runs selected CUDA binaries on AMD GPUs without ROCm

AMDA’s maintainer ran the CUDA build of llama.cpp on an AMD Instinct MI300X without changing the executable or installing ROCm, AMD’s GPU computing stack. Introduced on December 15, the Rust runtime fits in a **10.04 MiB** compressed package. On Hacker News, the maintainer invited Radeon owners to try it on their own machines.

## Which CUDA binaries can AMDA run?

AMDA handles supported cuBLAS calls with its own GPU routines. For code embedded in the application, AMDA can translate supported PTX instructions for the AMD chip. Kernels shipped only as NVIDIA machine code fall outside that translation path.

> **PTX** (Parallel Thread Execution) is an intermediate instruction set. A CUDA application can carry its GPU code in this form for translation to a particular GPU.
>
> **cuBLAS** is NVIDIA’s linear algebra library for GPUs. An application can call it to multiply two matrices without supplying its own multiplication kernel.

For example, a program might use a supported cuBLAS routine for matrix multiplication and then call a custom kernel available only as NVIDIA machine code. The first operation could work while the second blocks the entire job. Check the kernels your workload actually calls before comparing speeds.

## AMDA vs ROCm in llama.cpp

On the MI300X, the maintainer compared CUDA and ROCm builds of the same llama.cpp revision using two 4-bit Qwen2.5-Instruct models. Each rate below is a five-run average in **tokens per second**. **Prompt processing** measures how fast the model reads the input. **Generation** measures how fast it writes the reply.

<div class="benchmark-table">

| Model and workload | AMDA | ROCm |
| :--- | ---: | ---: |
| 0.5B · Read 512 tokens | 54,708 | 57,232 |
| 0.5B · Generate 128 tokens | 1,007 | 788 |
| 7B · Read 512 tokens | 14,970 | 12,586 |
| 7B · Generate 128 tokens | 335 | 302 |

</div>

In the maintainer’s runs, AMDA generated text 28% faster on the smaller model and 11% faster on the larger one. For prompt processing, ROCm led on the 0.5B model and AMDA led on the 7B model.

## What happened on Radeon GPUs?

A reader who volunteered on Hacker News later reported test failures on two Radeon chips, `gfx1102` and `gfx1103`. On a Radeon 8060S in a Strix Halo system, another tester got AMDA’s demo and Mini-LLM example running after a local fix. Two tests still failed on that machine.

The open question for Radeon owners is whether the same llama.cpp build will run on their chip. The maintainer’s MI300X results give them a reference point once it does.

## Sources

- [AMDA launch and hardware discussion on Hacker News](https://news.ycombinator.com/item?id=50906026)
- [AMDA runtime architecture](https://github.com/cleett/amda/blob/07527272ec1c7def112ba6f48b68ff63b2c64332/docs/ARCHITECTURE.md)
- [Maintainer’s MI300X hardware and llama.cpp benchmark report](https://github.com/cleett/amda/blob/07527272ec1c7def112ba6f48b68ff63b2c64332/docs/hardware_reports/gfx942-20261215-m88.md)
- [Radeon gfx1102 and gfx1103 hardware report](https://github.com/cleett/amda/issues/2)
- [Radeon 8060S test results on Strix Halo](https://github.com/cleett/amda/issues/1)
