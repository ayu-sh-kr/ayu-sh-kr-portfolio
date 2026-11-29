# Tabernetes runs Kubernetes pods in browser tabs, and LLM.OS runs Qwen

Two WebAssembly experiments put browser compute to work in different ways: one runs workloads assigned by a Kubernetes cluster, while the other runs a game and the model that plays it in a single tab.

## Tabernetes brings browser tabs into a live Kubernetes cluster

Farid Zakaria [introduced Tabernetes on November 27](https://fzakaria.com/2026/11/27/your-phone-is-a-kubernetes-node), an experiment that turns an open browser tab into a **Kubernetes worker**. The cluster registers the tab as a Node and schedules a separate **Pod** on it. That Pod describes the workload; the browser’s host system supplies the CPU and memory.

A browser can join from a separate machine as long as it can reach the [Tabernetes agent](https://github.com/fzakaria/tabernetes/blob/cada77f/docs/design.md) over HTTPS and keep its WebSocket open. The agent registers the Node with Kubernetes, so the browser does not connect directly to the Kubernetes API. When the scheduler binds a Pod using the `tab` runtime class to that Node, the agent prepares its network and starts **tabc** on the server to serve the container’s files and carry its network traffic.

The agent then sends the tab a URL to open in an iframe, a page embedded within the tab. A [Linux kernel compiled to WebAssembly](https://unkernel.dev/) boots in that frame and runs the container’s program. In the illustration, matching **01** labels connect the browser tab to its Node record on the server.

![Tab 01 maps to worker node 01 on the host. The host assigns a Pod and prepares its files and network; the workload runs inside the tab’s iframe.](/news/assets/browser-compute-tabernetes-llm-os/tabernetes-architecture.svg)

When the tab closes, the agent removes its Node and Pods. Because the scheduler is still running on the server, a Kubernetes controller can create a replacement Pod for another worker. That Pod starts a new process; the old tab’s memory does not move with it.

> The person running the tab can inspect the workload’s memory. Tabernetes does not support Kubernetes Secrets.

## How Qwen plays an arcade game in LLM.OS

Konark Modi’s [LLM.OS](https://tesseracted.com/experiments-llm-os/) also uses WebAssembly, but there’s no cluster assigning work: the arcade game and the Qwen model that plays it run in the same tab. Modi wrote the software that runs Qwen in Zig and compiled it to WebAssembly. The browser downloads the model weights separately and uses the device’s CPU to run the model.

In the [arcade demo](https://tesseracted.com/experiments-llm-os/#how-the-model-plays-a-game-60-times-a-second), the game tracks the ship, enemies and incoming shots. It describes the scene in a few words, and Qwen3.5-0.8B picks one of four buttons. Where [Saltline used AI to build a browser game](/news/saltline-ai-browser-3d-evolution/), Modi gives the model the controls while the game is running.

Consecutive frames often have much the same description. Reusing the part Qwen had already processed cut model time from **19 ms to 8.3 ms per decision** in Modi’s tests. In 30-second games in headless Chrome, using eight CPU threads on an Apple M3 Max, the model made **60 decisions per second**, the game’s refresh-rate limit.

Closing the LLM.OS tab ends both the game and the model session. Tabernetes loses a worker when a tab closes, but scheduling stays on the server. That split is what lets the cluster assign replacement work to a tab that’s still open.
