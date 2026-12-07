# Diagrid and AWS: Durable execution for agents

A support agent has found a customer’s order, checked the return policy and opened a ticket. Then its container stops during a deployment. Starting over could open a second ticket. Recovering the conversation gets the agent back to what the customer asked, but the application also needs to know which actions actually finished. That is the problem AWS and Diagrid are bringing to AICamp’s live session on **9 December**.

## When to join

AICamp lists a single technical talk. The same hour falls on two calendar dates in India. Register through AICamp for the joining details or to receive the recording.

| Milestone | US Pacific time | India time |
| --- | --- | --- |
| Live webinar opens | Wed 9 Dec, 10 a.m. PST | Wed 9 Dec, 11:30 p.m. IST |
| Scheduled finish | Wed 9 Dec, 11 a.m. PST | Thu 10 Dec, 12:30 a.m. IST |
| Replay | Available to registrants after the event | Use the recording if the live session runs too late |

## The speakers and the system they’ll discuss

**Jean Malha**, a principal specialist solutions architect at AWS, joins Diagrid co-founders **Mark Fussell** and **Yaron Schneider**. The session brings together two parts of an agent deployment that developers often encounter at different times. Amazon Bedrock AgentCore runs the agent in a session with its own compute environment and an AWS role for accessing services. Diagrid keeps the execution history so that work can continue after the process that started it goes away.

The session description names Strands, LangGraph and Mastra. The framework still expresses the agent’s decisions and tools. The integration, which Diagrid documents as a preview, records model and tool calls as steps in a workflow. Once a step’s result is saved, a replacement worker can pick it up and continue. In the support example, the recorded ticket number gives the next step something concrete to use when it prepares a reply.

## Who restarts the worker?

Diagrid’s integration guide describes two deployment options. In the first, a client calls AgentCore directly. AWS starts a session and the agent records its progress with Diagrid as it works. If the session ends, that history survives. The client can invoke the session again to start it back up and collect the result. This fits an application that already calls AgentCore using AWS credentials and expects a response to its request.

In the second option, the client submits the job to Diagrid and can collect the answer later. When work is waiting, Diagrid starts an AgentCore worker in the customer’s AWS account. If the worker fails, Diagrid starts a replacement. That arrangement is a closer fit for a queue of support tickets arriving overnight, when there may be no customer connection left open to prompt recovery.

## What the history can tell an operator

Suppose the customer later asks why a ticket was opened. The execution history links the order lookup, the policy check and the ticket service’s response. With verifiable execution enabled, Diagrid signs batches of events and links each signature to the previous one. Someone checking the record can detect a change to a stored event or a gap in the sequence. That gives the support team evidence of which steps the workflow recorded and in what order.

One question worth bringing to the session is what happens if the ticket service accepts the request but the connection drops before the ticket number reaches the worker. That differs from restarting after a completed step has been saved. A service that recognises the same request identifier twice can return the original ticket. For a team evaluating the integration, testing both interruptions makes the recovery behaviour visible at the point where a customer would notice it.

[AICamp session and registration](https://www.aicamp.ai/event/eventdetails/W2026120910) · [AgentCore integration and deployment options](https://docs.dev.diagrid.io/integrations/aws-bedrock-agentcore/) · [Diagrid’s signed workflow history](https://docs.diagrid.io/concepts/verifiable-execution/)
