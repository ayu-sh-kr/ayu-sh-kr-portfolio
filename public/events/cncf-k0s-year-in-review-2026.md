# CNCF k0s Year in Review: Kubernetes Upgrades and GPU Workloads

If you run Kubernetes on a small fleet or at the edge, an upgrade affects more than the version number. You need to know which components change, how the control plane stays available and what happens to workloads as workers are updated. CNCF’s **k0s year-in-review** looks at those questions across k0s, k0smotron and k0sctl, then turns to GPU infrastructure.

## When to watch

| Organizer time (PST), Thu 17 Dec | Access |
| --- | --- |
| 00:00–23:59 | 24-hour on-demand premiere through CNCF Online Programs |

## What the maintainers are covering

**Control-plane changes.** k0s packages Kubernetes as a single binary. The agenda covers changes across versions **1.35–1.37**, including containerd 2.x and how new etcd members can start as learners. A learner can catch up with the existing cluster before it becomes a voting member. The session also lists resource patches for components k0s generates, which is relevant if you already customize those resources.

**Worker upgrades.** The agenda includes k0smotron 2.x and in-place worker upgrades. If you operate several clusters, this is the part to watch for what needs to restart or be replaced and how that affects the upgrade plan.

**GPU capacity.** The maintainers will explain why k0s can run its controllers without a kubelet, the process that runs workloads on a Kubernetes node. They’ll also discuss CNCF Kubernetes AI Conformance results and where k0s appears in NVIDIA’s GPU tooling.

## How to attend

[Log in to RSVP through CNCF](https://community2.cncf.io/events/details/cncf-cncf-online-programs-presents-cncf-on-demand-k0s-in-2026-project-updates-amp-the-ai-story/). The organizer lists this as an **on-demand premiere**, so you can choose when to watch within the published window.
