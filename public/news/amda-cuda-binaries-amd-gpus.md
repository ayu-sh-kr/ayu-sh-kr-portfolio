# AMDA runs selected CUDA binaries on AMD GPUs without ROCm

AMDA, a Rust runtime introduced on December 15, lets selected Linux applications built for NVIDIA’s CUDA run unchanged on AMD GPUs. Its maintainer demonstrated it with the CUDA build of llama.cpp, running a Qwen language model on an AMD Instinct MI300X. The compressed core runtime is **10.04 MiB** and runs without ROCm, AMD’s GPU computing stack.

AMDA supplies replacements for libraries the application already uses. A call to cuBLAS, NVIDIA’s library for operations such as matrix multiplication, reaches AMDA’s implementation on the AMD GPU. For programs that include PTX, the intermediate instructions CUDA can embed in a binary, AMDA can translate supported instructions into AMD GPU code. It submits the work through the Linux kernel driver.

## What ran on the MI300X

The maintainer compared CUDA and ROCm builds from the same llama.cpp revision on the same GPU. With the 4-bit version of Qwen2.5-0.5B-Instruct generating 128 tokens, AMDA averaged **1,007 tokens per second** across five runs. The ROCm build averaged **788**. Processing a 512-token prompt on the same model went the other way, with ROCm about 5% faster.

The maintainer also checked the generated text. With each model set to pick its most likely next token, the CUDA and ROCm builds returned identical completions in the published tests for both the 0.5B and 7B models.

## Sources

- [AMDA announcement on Hacker News](https://news.ycombinator.com/item?id=50906026)
- [AMDA runtime architecture](https://github.com/cleett/amda/blob/07527272ec1c7def112ba6f48b68ff63b2c64332/docs/ARCHITECTURE.md)
- [Maintainer’s MI300X hardware and llama.cpp benchmark report](https://github.com/cleett/amda/blob/07527272ec1c7def112ba6f48b68ff63b2c64332/docs/hardware_reports/gfx942-20261215-m88.md)
