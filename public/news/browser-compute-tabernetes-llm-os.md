# Browser compute: Tabernetes runs pods and LLM.OS runs Qwen

Close a tab halfway through drawing a picture, and someone else’s browser can pick up the work. Close a tab where Qwen is playing an arcade game, and there’s no next move to make. The browser does the work in both cases. What changes is who needs it to finish.

The two experiments, [Tabernetes](https://fzakaria.com/2026/11/27/your-phone-is-a-kubernetes-node) and [LLM.OS](https://tesseracted.com/experiments-llm-os/), both use **WebAssembly**, a format that lets browsers run compiled programs. One lends your device’s computing power to a cluster; the other uses it for the session in front of you.

## How Tabernetes turns a browser tab into a Kubernetes worker

Farid Zakaria’s [demo](https://tabernet.es/) breaks a picture into tiles. When you join from a phone, your browser tab can run one of the programs that draw the tiles. Kubernetes calls the machine that runs a program a **worker node**, and the unit it schedules a **pod**. In Tabernetes, the tab stands in for the worker.

The [Tabernetes agent](https://github.com/fzakaria/tabernetes/blob/cada77f/docs/design.md) sits next to the Kubernetes API and scheduler on the host. The exploded stack shows how a tab joins the cluster. The matching **01** marks the same browser tab and its worker node in Kubernetes. The layers show how the software fits together; the browser and host still run on different devices.

![Exploded Tabernetes stack: tab 01 registers through the Go agent as worker node 01, k3s binds a pod to it, and tabc boots the pod iframe in the tab.](/news/assets/browser-compute-tabernetes-llm-os/tabernetes-architecture.svg)

1. **Join.** The page opens a WebSocket. The agent registers the tab as a node and renews a lease so Kubernetes knows it is still connected.
2. **Assign.** The scheduler assigns a pod to the node. The agent sees the assignment, sets up the pod’s networking on the host and starts **tabc**, the container runtime.
3. **Boot.** The agent sends a URL over the WebSocket. The tab opens it in an iframe, which boots [unkernel](https://unkernel.dev/), a WebAssembly build of Linux, and runs the program.
4. **Serve.** The tab supplies CPU and memory. Files and network connections stay with tabc on the host, so Kubernetes services still reach the pod through its usual cluster IP routing.

If the tab closes, the agent removes the node and its pods. Kubernetes controllers can start replacements, but they don’t transfer the old tab’s memory. In the picture demo, the coordinator retries a missing tile on another browser.

> **What can a worker see?** A participating browser can read its pod’s memory. Tabernetes doesn't support Kubernetes Secrets. Public, repeatable jobs like drawing tiles fit this setup.

## How LLM.OS runs Qwen in the browser

Tabernetes uses the browser to help finish a shared job. Konark Modi’s LLM.OS uses the same device for work that matters to the person who has the tab open. The **inference engine** that runs Qwen is written in Zig and compiled to WebAssembly. The model weights download separately; the engine uses the device’s CPU instead of sending the chat to a model server.

In the [arcade demo](https://tesseracted.com/experiments-llm-os/#how-the-model-plays-a-game-60-times-a-second), the game works out where the enemies and incoming shots are, then describes the scene in a few words. Qwen3.5-0.8B chooses one of four moves, such as steering left or firing. The game still runs the world; the model decides which button to press. That’s a different role from [using AI to build a browser game like Saltline](/news/saltline-ai-browser-3d-evolution/).

Modi reused the model’s state so it could process only the part of the scene description that changed. In his test, model time fell from **19 ms to 8.3 ms per decision**. The demo reached **60 decisions per second** in his refresh-capped headless Chrome test on an M3 Max.

## What should happen when the tab closes?

If you leave the picture half drawn, other people are still waiting for it. The cluster needs enough information to give that tile to another worker. If you leave the arcade game, the work can stop with you.

That’s a useful test before moving a job into a browser: **who still needs the result after the visitor leaves?** If someone does, keep enough state outside the tab to retry the job. If the work only serves the open session, it can end there.
