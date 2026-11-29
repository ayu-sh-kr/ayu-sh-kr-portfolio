# Browser compute: Tabernetes runs pods and LLM.OS runs Qwen

Close a tab halfway through drawing a picture, and someone else’s browser can pick up the work. Close a tab where Qwen is playing an arcade game, and there’s no next move to make. The browser does the work in both cases. What changes is who needs it to finish.

The two experiments, [Tabernetes](https://fzakaria.com/2026/11/27/your-phone-is-a-kubernetes-node) and [LLM.OS](https://tesseracted.com/experiments-llm-os/), both use **WebAssembly**, a format that lets browsers run compiled programs. One lends your device’s computing power to a cluster; the other uses it for the session in front of you.

## How Tabernetes turns a browser tab into a Kubernetes worker

Farid Zakaria’s [demo](https://tabernet.es/) breaks a picture into tiles. Join from your phone and your tab becomes a **worker** in a Kubernetes cluster. When Kubernetes assigns it a **pod**, the unit it schedules to run a program, your tab can calculate one tile of the picture.

The browser connects to the host over a WebSocket. An agent on the host registers the tab as a worker, and the Kubernetes scheduler can then assign it a pod. The **tabc** runtime uses [unkernel](https://unkernel.dev/), a Linux kernel compiled to WebAssembly, to run the pod’s program inside the tab. Your device supplies CPU and memory; the host still handles scheduling, files and networking.

![Isometric Tabernetes architecture: the host schedules a pod and handles files and networking, while the browser runs the pod on WebAssembly Linux and returns a rendered tile.](/news/assets/browser-compute-tabernetes-llm-os/tabernetes-architecture.svg)

If you close the tab, the agent removes that worker and Kubernetes can start a replacement pod on another one. The next worker can draw the missing tile from scratch.

> **What can a worker see?** A participating browser can read its pod’s memory. The [Tabernetes design](https://github.com/fzakaria/tabernetes/blob/main/docs/design.md) excludes Kubernetes Secrets. Public, repeatable work like drawing tiles fits this setup.

## How LLM.OS runs Qwen in the browser

Tabernetes uses the browser to help finish a shared job. Konark Modi’s LLM.OS uses the same device for work that matters to the person who has the tab open. The **inference engine** that runs Qwen is written in Zig and compiled to WebAssembly. The model weights download separately; the engine uses the device’s CPU instead of sending the chat to a model server.

In the [arcade demo](https://tesseracted.com/experiments-llm-os/#how-the-model-plays-a-game-60-times-a-second), the game works out where the enemies and incoming shots are, then describes the scene in a few words. Qwen3.5-0.8B chooses one of four moves, such as steering left or firing. The game still runs the world; the model decides which button to press. That’s a different role from [using AI to build a browser game like Saltline](/news/saltline-ai-browser-3d-evolution/).

Modi reused the model’s state so it could process only the part of the scene description that changed. In his test, model time fell from **19 ms to 8.3 ms per decision**. The demo reached **60 decisions per second** in his refresh-capped headless Chrome test on an M3 Max.

## What should happen when the tab closes?

If you leave the picture half drawn, other people are still waiting for it. The cluster needs enough information to give that tile to another worker. If you leave the arcade game, the work can stop with you.

That’s a useful test before moving a job into a browser: **who still needs the result after the visitor leaves?** If someone does, keep enough state outside the tab to retry the job. If the work only serves the open session, it can end there.
