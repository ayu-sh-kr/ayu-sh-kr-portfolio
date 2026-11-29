# Tabernetes runs Kubernetes pods in browser tabs, and LLM.OS runs Qwen

Five devices drew one picture in Farid Zakaria’s [Tabernetes demonstration](https://fzakaria.com/2026/11/27/your-phone-is-a-kubernetes-node). Their browsers shared the work of drawing its 64 tiles. In Konark Modi’s [LLM.OS](https://tesseracted.com/experiments-llm-os/), one browser runs an arcade game and the Qwen language model that plays it.

Both experiments use **WebAssembly**, which lets a browser run compiled programs. Close one of those tabs mid-game and the ship stops moving. Close one mid-picture and the remaining browsers can still finish the image.

## How a browser joins the Tabernetes cluster

Open the [Tabernetes demo](https://tabernet.es/) on a phone and a program on the server registers the tab with Kubernetes as a **worker node**. Kubernetes can then assign it a **pod**, the unit that holds the program the phone will run. In the illustration, the two **01** labels connect the tab on the phone to its entry in the cluster.

![Tab 01 on a phone corresponds to worker node 01 on the server. The scheduler assigns a pod to that node, and the tab runs it.](/news/assets/browser-compute-tabernetes-llm-os/tabernetes-architecture.svg)

Once Kubernetes assigns a pod, the [Tabernetes agent](https://github.com/fzakaria/tabernetes/blob/cada77f/docs/design.md) sends the tab a URL. The tab opens it in an embedded frame, where [a Linux kernel compiled to WebAssembly](https://unkernel.dev/) starts the program. For the picture demo, the phone supplies the CPU and memory to draw tiles. The server handles files and networking.

> A volunteer can inspect the memory of a pod running in their browser. Tabernetes has no support for Kubernetes Secrets. A public image needs none.

## How Qwen plays an arcade game in LLM.OS

In LLM.OS, all the work for a move happens on one device. Modi wrote the software that runs Qwen in Zig and compiled it to WebAssembly. The browser downloads the model weights separately and uses the device’s CPU to run the model.

In the [arcade demo](https://tesseracted.com/experiments-llm-os/#how-the-model-plays-a-game-60-times-a-second), the game tracks the ship, enemies and incoming shots. It describes the scene in a few words, and Qwen3.5-0.8B picks one of four buttons. Where [Saltline used AI to build a browser game](/news/saltline-ai-browser-3d-evolution/), Modi gives the model the controls while the game is running.

Consecutive frames often have much the same description. Reusing the part Qwen had already processed cut model time from **19 ms to 8.3 ms per decision** in Modi’s tests. In 30-second games in headless Chrome, using eight CPU threads on an Apple M3 Max, the model made **60 decisions per second**, the game’s refresh-rate limit.

Closing the arcade tab ends the game and with it the need for another move. In Tabernetes, the unfinished picture still belongs to the group. If a phone disconnects halfway through a tile, the coordinator sends that tile to another browser to draw again.
