# How k8s.now runs Kubernetes inside a browser tab

Delete a Pod that belongs to a Deployment and a new one appears. It’s a small experiment, but it reveals something that’s easy to miss when you first learn Kubernetes: the Pod is replaceable; the instruction to keep it running is what matters. Usually, you need a cluster before you can see that for yourself. [k8s.now](https://k8s.now/) puts the cluster in the same browser tab as the terminal.

The browser isn’t acting as a console for a remote machine. The tab boots a Linux guest and starts **K3s**, a lightweight Kubernetes distribution, inside it. That makes the lab useful for more than trying a few commands. You can follow a manifest from the API server to a running container, then reload the tab and see which part of the experiment survives.

## What the browser actually runs

The first job is booting Linux. [Unkernel](https://github.com/pithings/unkernel) compiles the Linux kernel to **WebAssembly** so the browser can run it. A software CPU runs the guest’s Linux userspace. K3s and the containers it starts are Linux programs inside that guest; you don’t have to rewrite your application as a WebAssembly module to run it here.

The second job is starting Kubernetes. Inside Linux, [K3s](https://docs.k3s.io/architecture) runs the control plane and the pieces that run Pods on a node. Here, the same node does both jobs. When you apply a Deployment, the **API server** records what you asked for, controllers create the ReplicaSet and Pods, and the **scheduler** assigns each Pod to that one node. The **kubelet** then asks **containerd** to run the containers. The browser provides the machine; Kubernetes still makes the decisions.

That startup takes more than loading the page. The [project’s docs](https://k8s.now/docs#stages) put the first download at about **115 MB**, with a further **roughly 120 MB** of image pulls for Traefik, K3s’s bundled ingress controller. The project recommends about **4 GB of free memory** on the host; the guest itself defaults to **2 GiB**. Start with desktop Chrome and leave the tab in front while it boots. The project estimates a minute or two before the node is ready, and scheduling can take a little longer.

## Make a Pod disappear, then reload the tab

In [the lab](https://k8s.now/play), choose **Start cluster**. Once the node is ready, open **Manifests**, load the built-in **hello** example, and apply it. The example includes a web server, a NodePort Service and an Ingress. Wait until the app’s Pod is ready, then run:

```sh
kubectl get nodes
kubectl get deployments,pods,services,ingresses
```

Copy the name of the hello Pod from the output. Replace `POD_NAME` below with that name:

```sh
kubectl delete pod POD_NAME
kubectl get pods --watch
```

Look for a **different Pod name** becoming ready, then press Ctrl+C to stop watching. You deleted one Pod, not the Deployment. The ReplicaSet still calls for a replica, so its controller asks the API server for a replacement. The [Kubernetes Deployment docs](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/) explain that relationship in more detail.

Now make a different kind of change. Create a small ConfigMap and record its identity:

```sh
kubectl create configmap reload-check --from-literal=lab=k8s-now
kubectl get configmap reload-check -o jsonpath='{.metadata.uid}{"\n"}'
```

Reload the cluster page, resume the same cluster if prompted, and run the second command again once K3s is ready. The **same UID** is the useful check: it shows you’re reading the same Kubernetes object, not a new ConfigMap with the same name. The project keeps the guest disk in this browser and starts K3s again from it. That preserves cluster state without keeping the old Linux processes running in the background. **Reset** is different: it discards the disk and starts fresh.

When you’re done, use **Delete** on the hello manifest and run `kubectl delete configmap reload-check`. Use **Stop** to end the session and keep the disk for another day.

The walkthrough follows the documented hello example. In my browser session, Linux booted but K3s hit a disk write error during setup, so I couldn’t verify the Pod replacement or reload on a running node.

## Why the preview has an Open button

A NodePort normally opens a port on a Kubernetes node. Here, the node lives inside the tab, so a NodePort doesn’t make the application available at `localhost` on your computer. The lab instead lists previewable Services and Ingress hosts under **Open a service**. A preview opens in another tab, and the cluster tab forwards HTTP requests to the guest and returns the responses. When you open an Ingress preview, Traefik also gets the host name it needs to choose the route.

That’s enough to see the hello page and test an HTTP route. The [preview limits](https://k8s.now/docs#previews) matter when you bring your own app: **no WebSocket upgrades, no forwarded cookies, and no direct preview for a ClusterIP Service**. The guest doesn’t have general internet access, either. Public image pulls are the exception: the tab forwards them through the project’s registry cache. An app that needs to reach an external database or API won’t behave here the way it does on a normal node.

## Where a browser cluster earns its place

Use k8s.now when the experiment is about **Kubernetes itself**: how a Deployment replaces a Pod, why two labels don’t match, or how a Service and an Ingress send traffic to an app. Use a local or hosted cluster when the environment is part of what you need to test, whether that means multiple nodes, a private registry or an external dependency.

That’s also what separates it from [Tabernetes](/news/browser-compute-tabernetes-llm-os/). Tabernetes uses browser tabs as workers for a Kubernetes control plane elsewhere. k8s.now puts the **control plane and worker together inside one tab**. The difference becomes tangible when you do the two experiments back to back: delete a Pod and Kubernetes replaces it; reload the tab and Kubernetes reads its instructions from the disk it kept. The tab makes the experiment easier to start. The behavior you’re observing is still Kubernetes.
