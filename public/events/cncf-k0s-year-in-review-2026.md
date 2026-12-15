# CNCF k0s Year in Review: Kubernetes Upgrades and GPU Workloads

Upgrading a Kubernetes cluster involves two jobs. The services that manage the cluster need to stay available, and the machines running applications need to pick up the new software. CNCF’s year in review looks at how **k0s**, which packages Kubernetes into a single executable, handles both jobs.

## When to watch

[Sign in to CNCF Online Programs](https://community2.cncf.io/events/details/cncf-cncf-online-programs-presents-cncf-on-demand-k0s-in-2026-project-updates-amp-the-ai-story/) to RSVP. The recording will be available on demand throughout **Thursday, 17 December, from 00:00 to 23:59 Pacific time (PST)**.

The speakers are k0s maintainer **Tom Wieczorek**, project lead **Bharath Nallapeta** and developer advocate **Prithvi Raj**, all from Mirantis.

## What changes during an upgrade

One change in **k0s 1.35 to 1.37** concerns etcd, the database that stores the state of a Kubernetes cluster. A majority of its voting members must agree before a change takes effect.

When a new server joins, it needs time to copy the data. It can join as a [learner](https://etcd.io/docs/v3.4/learning/design-learner/) and get a vote once it catches up. That way, adding the server leaves the voting threshold unchanged while the copy is in progress.

On the machines that run applications, the focus is **in-place upgrades**. The team will cover how k0smotron 2.x can update an existing worker, along with changes to the k0sctl command-line tool and experimental support for Windows workers.

## Running AI workloads on GPUs

The speakers will explain how k0s keeps the services that manage a cluster separate from the machines running GPU workloads. They’ll also share results from CNCF’s Kubernetes AI conformance tests and discuss NVIDIA’s [GPU Operator](https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/), which manages drivers and other software Kubernetes needs to use GPUs.
