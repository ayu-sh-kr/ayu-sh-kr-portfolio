# Browsernetes runs a multi-node Kubernetes cluster in browser tabs

[Browsernetes](https://michidk.github.io/browsernetes/) lets you start a Kubernetes cluster with **up to six nodes** on one computer. The first tab runs the K3s control plane. Each worker you add opens in a new tab and joins the cluster automatically.

## How Browsernetes differs from Tabernetes

In Farid Zakaria’s [Tabernetes](/news/browser-compute-tabernetes-llm-os/), even a phone can join an existing cluster as a worker. The phone supplies CPU and memory for a Pod. A separate machine [runs the Kubernetes API server and scheduler](https://github.com/fzakaria/tabernetes/blob/main/docs/design.md#the-pieces).

With Browsernetes, the first tab decides where Pods run. Each tab uses Unkernel to boot Linux through **WebAssembly**. Inside Linux, K3s starts containers with containerd.

Open the terminal in the first tab and run `kubectl get pods -A -o wide` to see which tab hosts each Pod.

## What happens when you close a worker tab?

In the [three-replica Podinfo demo](https://github.com/michidk/browsernetes/blob/main/docs/shareable-demos.md), a Helm chart requests three copies of the app. Kubernetes places one on the control-plane node and one on each of two workers.

Close a worker tab and refresh the app. The browser’s proxy immediately skips the closed tab, so a surviving replica can answer even while Kubernetes still reports the missing node as `Ready`.

Why can’t the two remaining nodes run all three copies? Each Pod binds to **port 9898** on its host. The [bundled chart](https://github.com/michidk/browsernetes/blob/main/charts/browser-podinfo/templates/resources.yaml) keeps the replicas on separate nodes to avoid a port conflict.

Add a worker and redeploy the demo to load the image on the new node. Kubernetes can restore the third replica once it evicts the old Pod.

If you bring [your own Helm chart](https://github.com/michidk/browsernetes/blob/main/docs/deployments.md), check how its services find each other. Browsernetes needs ARM64 images and lacks cluster DNS and general ClusterIP routing. An app that connects to a database by its Kubernetes Service name will need an explicit address instead.
