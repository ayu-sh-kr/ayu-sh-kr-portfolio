# Azure Functions for AI Agents: Spanish Microsoft Reactor Livestream

An AI assistant can write a piece of code in a chat. To save it under a name and retrieve it in another conversation, the assistant needs access to storage. **Azure Functions** lets a developer write the code for those two operations and make each one available as a tool the assistant can call.

## Live in Spanish on 15 December

**Ernesto Cardenas Cangahuala**, a cloud and DevOps architect at NTT DATA, will present *Azure Functions en el mundo agentico* on Microsoft Reactor. The livestream runs from **22:00 to 23:00 UTC on Tuesday, 15 December**.

[Register with Microsoft Reactor](https://developer.microsoft.com/en-us/reactor/events/27785/) using an email address or a Microsoft account.

## How an agent calls a function

The session covers creating a capability, deploying it to Azure and making it available to an agent on demand. Azure runs the function when a request arrives and manages the servers behind it.

Microsoft’s [code snippet example](https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-mcp-tool-trigger) illustrates how that handoff works. It uses the **Model Context Protocol (MCP)**, a standard way for an agent to discover tools and send them inputs.

| Tool | What the function does |
| --- | --- |
| Save a snippet | Takes a name and the code, then writes the code to Azure Blob Storage. |
| Get a snippet | Takes the name, reads the saved code and returns it to the agent. |

The second call needs only the name. The agent can bring back the exact code the developer saved, even when the original conversation is no longer in view.
