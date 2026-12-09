# CNCF On-Demand: Multi-tenant bare-metal Kubernetes with Magnum Cluster API

A platform team may get two requests that look identical in a service portal. One developer needs a Kubernetes cluster to test an application. Another needs a cluster with a physical GPU server for training. A virtual machine is relatively easy to allocate and replace. Once a team occupies a physical server, everyone else who needs that hardware has to wait for it to become available again.

**Rico Lin**, an OpenStack cloud engineer at Workday, walks through both requests in this recorded CNCF session. Using architecture diagrams and command-line examples, he follows a cluster from the template a tenant selects to the machines that run its workloads. The talk is particularly relevant to teams offering Kubernetes as an internal service on OpenStack.

## Viewing window

| When | UTC | India |
| --- | --- | --- |
| Recording opens, Thu 10 Dec | 08:01 | 13:31 IST |
| Viewing window closes, Fri 11 Dec | 07:59 | 13:29 IST |

CNCF lists an on-demand viewing window. You can choose when to start the recording within those hours.

## What to follow in the walkthrough

**The cluster request.** Magnum gives OpenStack users a way to request a cluster from a template. Cluster API describes the desired cluster in Kubernetes resources, and controllers act on that description to provision infrastructure. As Lin traces the request, watch where identity and network settings enter the process. Two tenants can start from the same template and still need separate credentials and networks.

**Where the workload lands.** Choosing the kind of machine and placing an application on that machine are separate decisions. The platform first needs to supply a cluster with suitable capacity. Kubernetes can then schedule the workload onto an eligible node. The VM and GPU examples make that distinction visible, especially when there is only one physical machine that can satisfy a request.

**When a tenant finishes.** Deleting a cluster starts another piece of operational work. The platform team needs to know which hardware is free, which is still being reclaimed and when it can safely offer that capacity again. Lin's discussion of monitoring and reclamation is worth staying for if the queue for a GPU is already longer than the time teams spend using one.

[CNCF session and RSVP](https://community2.cncf.io/events/details/cncf-cncf-online-programs-presents-cncf-on-demand-multi-tenant-bare-metal-kubernetes-with-magnum-cluster-api/) · [Cluster API concepts](https://cluster-api.sigs.k8s.io/) · [Magnum user guide](https://docs.openstack.org/magnum/latest/user/)
