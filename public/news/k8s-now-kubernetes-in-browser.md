# k8s.now runs a Kubernetes cluster inside a browser tab

A Kubernetes workshop can stall before anyone runs their first command: everyone needs a cluster. [k8s.now](https://k8s.now/), [introduced on Show HN on December 8](https://news.ycombinator.com/item?id=50814458), puts a single-node **K3s cluster** in a browser tab. The terminal controls Kubernetes running on your machine, so you can try a Deployment without provisioning a remote cluster.

## What the tab boots

[Unkernel](https://github.com/pithings/unkernel) runs the Linux kernel as WebAssembly and uses a software CPU for Linux programs. Inside that environment, [K3s](https://docs.k3s.io/architecture) runs both the **control plane**, which decides what should run, and the **worker**, which runs the containers. Apply the lab’s hello manifest and the API server records the Deployment. A Kubernetes controller creates its Pod, the scheduler places it on the single node, and containerd starts the container.

This is a different use of the browser from [Tabernetes](/news/browser-compute-tabernetes-llm-os/). Tabernetes connects browser workers to a control plane running elsewhere. In k8s.now, the control plane and worker both run in the tab.

## What deleting a Pod tells you

The [browser lab](https://k8s.now/play) includes a hello web server. Once the Deployment is ready, delete its Pod and watch for a new one with a different name. The [Deployment](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/) still calls for a replica, so Kubernetes creates another Pod. Replacing a Pod shows that the cluster is acting on the instructions it already has.

Reloading the tab tests something else. The lab’s docs say it saves the guest disk in the browser and restarts K3s from that disk. To check, record the hello Deployment’s UID before reloading and compare it after the same cluster starts again. A matching UID means Kubernetes recovered the original Deployment, even if its containers had to restart. Use **Stop** to keep the disk or **Reset** to discard it.

In one browser trial, Linux started, but K3s stopped during setup with a disk write error. The Pod replacement and reload checks still need a successful cluster boot.

## Where the browser boundary shows up

The [project docs](https://k8s.now/docs) recommend desktop Chrome and about **4 GB of free memory**. They put the first download at about **115 MB**, plus roughly **120 MB** for Traefik, the component that routes HTTP traffic to services. The lab opens HTTP previews for eligible Services and Ingress hosts while the cluster tab stays open. Those previews don’t forward cookies or upgrade to WebSockets. The Linux guest has no general internet access; public container images are pulled through the project’s registry cache.

That makes the hello Deployment a useful first exercise: apply it, open the HTTP preview, then watch Kubernetes replace a Pod. If the workshop needs multiple nodes or the app needs to reach an external database, start with a local or hosted cluster instead.

## Sources

- [k8s.now documentation: startup, storage, and service previews](https://k8s.now/docs)
- [Unkernel’s Linux and WebAssembly implementation](https://github.com/pithings/unkernel)
