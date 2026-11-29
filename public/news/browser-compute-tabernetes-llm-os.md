# Tabernetes runs Kubernetes pods in browser tabs, and LLM.OS runs Qwen

Farid Zakaria’s [Tabernetes](https://fzakaria.com/2026/11/27/your-phone-is-a-kubernetes-node) lets a browser tab join a Kubernetes cluster as a worker. The cluster schedules the work from a server, but the program itself runs on the device with the open tab. In Konark Modi’s [LLM.OS](https://tesseracted.com/experiments-llm-os/), a browser runs both an arcade game and the Qwen model that plays it.

Both experiments use **WebAssembly** to run compiled programs in the browser. The difference is who coordinates the work and what happens when the tab closes.

## What runs in the browser and what stays on the server

Tabernetes uses the **browser tab as the worker**. The **Pod** is a separate Kubernetes object that describes the workload assigned to that worker. The phone or laptop supplies the CPU and memory; the Kubernetes cluster stays on the server.

![Tab 01 maps to worker node 01 on the host. The host assigns a Pod and prepares its files and network; the workload runs inside the tab’s iframe.](/news/assets/browser-compute-tabernetes-llm-os/tabernetes-architecture.svg)

**On the server**, k3s runs the Kubernetes API and scheduler alongside the [Tabernetes agent](https://github.com/fzakaria/tabernetes/blob/cada77f/docs/design.md). The tab opens a WebSocket to the agent, which registers it as a Node in Kubernetes. The scheduler assigns a Pod to that Node. The agent sees the assignment, prepares the Pod’s network and starts **tabc**, which serves the container’s files and handles its network traffic from the host.

**In the browser**, the tab loads the URL from the agent in an iframe, an embedded page. Inside that frame, [a Linux kernel compiled to WebAssembly](https://unkernel.dev/) boots and runs the container’s program. The two **01** labels in the illustration show the same worker from both sides: the tab and its Node record.

When a tab disconnects, the agent removes the Node and its Pods. A Kubernetes controller can create a replacement Pod for another worker. The replacement starts a new process; the old tab’s memory does not move with it.

> The person running the tab can inspect the workload’s memory. Tabernetes does not support Kubernetes Secrets.

## How Qwen plays an arcade game in LLM.OS

In LLM.OS, all the work for a move happens on one device. Modi wrote the software that runs Qwen in Zig and compiled it to WebAssembly. The browser downloads the model weights separately and uses the device’s CPU to run the model.

In the [arcade demo](https://tesseracted.com/experiments-llm-os/#how-the-model-plays-a-game-60-times-a-second), the game tracks the ship, enemies and incoming shots. It describes the scene in a few words, and Qwen3.5-0.8B picks one of four buttons. Where [Saltline used AI to build a browser game](/news/saltline-ai-browser-3d-evolution/), Modi gives the model the controls while the game is running.

Consecutive frames often have much the same description. Reusing the part Qwen had already processed cut model time from **19 ms to 8.3 ms per decision** in Modi’s tests. In 30-second games in headless Chrome, using eight CPU threads on an Apple M3 Max, the model made **60 decisions per second**, the game’s refresh-rate limit.

Closing the LLM.OS tab ends both the game and the model session. Tabernetes loses a worker when a tab closes, but scheduling stays on the server. That split is what lets the cluster assign replacement work to a tab that’s still open.
