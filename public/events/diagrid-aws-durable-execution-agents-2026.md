# Diagrid and AWS: Durable execution for agents

A support agent opens a return ticket just before a deployment stops its container. When the replacement starts, it needs to know whether to open the ticket or use the one already created. The customer’s chat history contains the request. The ticket number lives in the record of what the agent actually did. AWS and Diagrid’s AICamp webinar examines how to recover that record and resume the job.

## Speakers and session time

- **Jean Malha** — Principal Specialist Solutions Architect, AWS
- **Mark Fussell** — Co-founder and Chief Evangelist Officer, Diagrid
- **Yaron Schneider** — Co-founder and Chief Technology Officer, Diagrid

The three speakers share one session on running an agent in Amazon Bedrock AgentCore and saving its progress with Diagrid. The examples are relevant to teams using Strands, LangGraph or Mastra.

| Live webinar | US Pacific (PST), Wed 9 Dec | India (IST) |
| --- | --- | --- |
| Live session starts | 10 a.m. | 11:30 p.m., Wed 9 Dec |
| Scheduled finish | 11 a.m. | 12:30 a.m., Thu 10 Dec |

Register through AICamp for the joining link. Registrants can also watch the recording.

## Three topics behind the return ticket

**Saving a completed step.** AgentCore gives the agent a compute environment and an AWS role for calling services. Diagrid’s preview integration records model calls and tool calls as workflow steps. Once the ticket number is saved, a replacement worker can use it to prepare a reply without repeating the earlier order lookup or opening another ticket.

**Restarting the worker.** An application can call AgentCore directly and invoke the session again after an interruption. Alternatively, it can submit the job to Diagrid and collect the result later. In that setup, Diagrid starts a replacement worker in the customer’s AWS account. The distinction matters for an overnight queue, when there may be no client waiting to make a second request.

**Checking what ran.** With verifiable execution enabled, Diagrid signs batches of events and links them in sequence. An engineer tracing a return can follow the policy check through to the ticket service’s response and detect if a stored event has changed.

One failure is worth asking about during the session. If the ticket service accepts the request but the connection drops before the ticket number is saved, what happens on the next attempt? A service that recognises a repeated request can return the original ticket. That is the recovery case the customer will notice.

[AICamp session and registration](https://www.aicamp.ai/event/eventdetails/W2026120910) · [AgentCore integration and deployment options](https://docs.dev.diagrid.io/integrations/aws-bedrock-agentcore/) · [Diagrid’s signed workflow history](https://docs.diagrid.io/concepts/verifiable-execution/)
