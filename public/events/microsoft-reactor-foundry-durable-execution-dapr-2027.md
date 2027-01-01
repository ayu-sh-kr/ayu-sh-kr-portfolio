# Durable Execution for Any Agent on Microsoft Foundry: Dapr workflow recovery

For developers running long-lived AI agents on Azure, Microsoft Reactor’s **Durable Execution for Any Agent on Microsoft Foundry** session will explore how to resume work after a failure rather than restarting an entire task. Diagrid’s Mark Fussell and Yaron Schneider will present the approach.

Their **Microsoft Reactor livestream on Wednesday, 6 January 2027**, runs from **19:00 to 20:00 UTC** in English. [Register with Microsoft Reactor](https://reactor.microsoft.com/en-us/reactor/events/27780/) to attend the session.

## Recovering an agent workflow

The session explores durable execution, which records workflow progress so it can reconstruct the state after an interruption. With deterministic replay, a workflow uses recorded results when revisiting completed steps. The speakers will show how Dapr and Diagrid bring this approach to agent workloads on Microsoft Foundry.

The organisers describe support for Microsoft Agent Framework in .NET and the Python frameworks LangGraph and CrewAI. The workflow engine can keep state in Azure Database for PostgreSQL. For an application that makes external writes, an important engineering question is how to handle an operation that succeeds just before its completion is recorded.

## Where this session fits

This is the third part of [Durable Execution on Azure with Diagrid](https://reactor.microsoft.com/en-us/reactor/series/s-1735/). The series page lists the two December recordings on demand, including the [session on Dapr with Microsoft Agent Framework and AKS](/events/microsoft-reactor-dapr-aks-durable-agents-2026/).

If you want a smaller exercise first, [Diagrid’s Advent of Workflow](/events/dapr-advent-of-workflow-2026/) has self-paced tasks that cover timers, retries and human approval. Its submission window closes on 3 January.
