# Microsoft Reactor: Durable AI Agents with Dapr on AKS

When a multi-step agent stops halfway through a task, restarting the process is the easy part. The harder question is what to do about work that already happened. In this **Microsoft Reactor** livestream, Diagrid shows how Dapr checkpoints a Microsoft Agent Framework workflow and then deploys it on Azure Kubernetes Service (AKS).

## Wednesday livestream

| Organiser’s time (UTC) | Programme |
| --- | --- |
| Dec 16, 19:00–20:00 | English-language livestream and AKS demonstration |

The presenters are **Mark Fussell**, Diagrid co-founder, and **Yaron Schneider**, Diagrid CTO and co-founder. The session sits in Reactor’s Durable Execution on Azure series.

## What to watch during the demo

A checkpoint gives the workflow somewhere to resume from after a restart. Watch for which steps are recorded, how the agent recovers its state, and where publish/subscribe messaging fits when one worker needs another to take over a piece of the task.

You can also use the restart demo to ask a more specific question about your own workflow: if a step updated a record right before the process stopped, how would a retry avoid applying the same change twice? That’s the difference between getting the workflow running again and knowing what it already did.

## How to attend

[Register through Microsoft Reactor](https://developer.microsoft.com/en-us/reactor/events/27766/). The event page offers either Microsoft sign-in or email registration.
