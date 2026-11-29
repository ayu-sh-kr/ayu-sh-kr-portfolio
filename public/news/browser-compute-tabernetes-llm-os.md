# Browser compute: Tabernetes runs pods and LLM.OS runs Qwen

Open a link on your phone and it can help render a picture for a Kubernetes cluster. Open another and a Qwen model on your laptop can dodge shots in an arcade game without calling an inference API. In both cases, the page is where the work happens. Close the first tab, though, and the cluster has to find another worker. Close the second and only your own session stops.

[Tabernetes](https://fzakaria.com/2026/11/27/your-phone-is-a-kubernetes-node) and [LLM.OS](https://tesseracted.com/experiments-llm-os/) both use **WebAssembly**, a format browsers can execute that languages such as Zig can compile to. The interesting difference is who depends on the computation running in that tab.

## Tabernetes gives Kubernetes a worker you can close

In Farid Zakaria’s demo, you can join from a phone and help render a [Mandelbrot picture](https://tabernet.es/) one tile at a time. Behind the page is a small k3s cluster, a lightweight distribution of Kubernetes. When you join, a server-side agent registers your tab as a **worker node**, and Kubernetes can assign it a **pod**, the unit it schedules to run an application.

The tab supplies CPU and memory. A container runtime called **tabc** runs the program on a Linux kernel compiled to WebAssembly by [unkernel](https://unkernel.dev/). The cluster host still handles scheduling, networking and the container’s files. When your tab disconnects, the agent removes the node, and the controller can start a replacement pod elsewhere. Rendering a tile fits that arrangement: another worker can draw it again.

> **Who can see the work?** The browser running the pod can read its memory. The [Tabernetes design](https://github.com/fzakaria/tabernetes/blob/main/docs/design.md) excludes secrets, so this is a place for retryable work with public inputs.

## LLM.OS runs the model next to the interface

Konark Modi’s LLM.OS makes a different use of the device. Its **inference engine is written in Zig and compiled to WebAssembly**. Qwen’s model weights are a separate download. The engine uses your CPU to generate the reply, so the chat itself doesn’t need a remote model server.

The [game experiment](https://tesseracted.com/experiments-llm-os/#how-the-model-plays-a-game-60-times-a-second) makes the benefit easier to see. The browser game calculates where the enemies and shots are, then describes the scene in a few words. Qwen3.5-0.8B scores four actions, such as moving left or firing. By reusing the model’s state instead of rereading every scene token, Modi measured **8.3 ms of model time per decision**, down from 19 ms, and reached 60 decisions per second in the refresh-capped demo in headless Chrome on an M3 Max. The model picks the next move; the game still runs the world. That’s a different role for AI than [helping build a browser game such as Saltline](/news/saltline-ai-browser-3d-evolution/).

## What should happen when the tab closes?

For the picture, the work belongs to the cluster. A tab can draw a tile, but the cluster must still be able to finish the picture without it. For the game, the work belongs to the session. If the player leaves, there’s no next move to make.

That’s a useful test before moving compute into the browser: **who still needs the result after the visitor leaves?** If the answer is someone else, make the job easy to retry and keep its state outside the tab. If the answer is nobody, the tab may be exactly where the work belongs.
