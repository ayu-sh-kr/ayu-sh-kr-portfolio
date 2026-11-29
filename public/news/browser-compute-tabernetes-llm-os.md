# Tabernetes runs Kubernetes pods in browser tabs, and LLM.OS runs Qwen

Two WebAssembly projects show what a browser tab can run today. Tabernetes puts tabs to work in a live Kubernetes cluster, while LLM.OS runs an arcade game and the AI model playing it side by side.

## Tabernetes brings browser tabs into a live Kubernetes cluster

Farid Zakaria [introduced Tabernetes on November 27](https://fzakaria.com/2026/11/27/your-phone-is-a-kubernetes-node). The experiment lets a browser on another host system join a Kubernetes cluster as a **worker node**. The host system supplies the compute; the cluster schedules a separate **Pod** for the workload.

In the [project’s design](https://github.com/fzakaria/tabernetes/blob/cada77f/docs/design.md), a server handles scheduling and prepares the container’s files and networking. The workload itself runs inside the tab on a Linux kernel compiled to WebAssembly. The illustration shows where the handoff happens.

![A browser tab registers as a worker node. Kubernetes assigns a Pod to that node, and the workload runs inside the tab.](/news/assets/browser-compute-tabernetes-llm-os/tabernetes-architecture.svg)

## How Qwen plays an arcade game in LLM.OS

Konark Modi’s [LLM.OS](https://tesseracted.com/experiments-llm-os/) runs **Qwen3.5-0.8B** and an arcade game in the same tab. Its inference engine is written in Zig and compiled to WebAssembly. The game describes what’s on screen, and Qwen picks one of four actions on the host system’s CPU.

In Modi’s [headless Chrome tests](https://tesseracted.com/experiments-llm-os/#how-the-model-plays-a-game-60-times-a-second) on an Apple M3 Max, reusing parts of the scene description cut model time from **19 ms to 8.3 ms per decision**. That let the demo reach the game’s limit of **60 decisions per second**.

Close the LLM.OS tab and the game and model stop together. In Tabernetes, closing a tab removes one worker, but the cluster can still schedule work elsewhere.
