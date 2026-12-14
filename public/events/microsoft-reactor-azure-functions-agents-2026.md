# Azure Functions for AI Agents: Spanish Microsoft Reactor Livestream

An agent can decide that it needs an order status, but the order system still has to supply it. One way to give the agent that ability is to put the lookup in an **Azure Function** and let the agent call it when needed. **Ernesto Cardenas Cangahuala** is presenting a Spanish-language Microsoft Reactor session on creating and deploying capabilities like this.

## When to watch

| Organizer time (UTC), Tue 15 Dec | Programme |
| --- | --- |
| 22:00–23:00 | Azure Functions en el mundo agentico, live online in Spanish |

## What to look for

Azure Functions runs code in response to a trigger, such as an HTTP request. In the order example, the function would receive an order ID, query the system of record and return a small, structured result. The agent can then use the result to answer the user. Keeping the lookup in a function makes it possible to test the same input and output separately from the model.

The session focuses on how to **create and deploy on-demand capabilities**. If you already maintain an API, look at the handoff between agent and function: what inputs the agent needs to supply, which permissions the function uses and how a failed call is reported. Those details matter more in production than whether the first demo call succeeds.

## How to attend

[Register through Microsoft Reactor](https://developer.microsoft.com/en-us/reactor/events/27785/) with a Microsoft account or an email address. The organizer lists one livestream window. The presentation is useful if you want to give an existing agent one well-defined capability without moving the rest of the application.
