# What happens when an AI agent stops mid-task? camelRun and Diagrid

An agent opens a support ticket, then loses its connection before it can tell you. When the run wakes up, should it open the ticket again? The conversation explains what the agent meant to do. It doesn’t tell the next worker whether the ticket already exists.

That gap is what **durable execution** is meant to narrow. camelRun tackles it inside an agent runtime built on Cloudflare. Diagrid adds a record of completed steps to an agent you already run, including one hosted on Amazon Bedrock AgentCore.

## camelRun gives a sleeping agent somewhere to return to

[camelRun v2](https://github.com/qaml-ai/run/blob/ac72bd09a39dd97fc739d6951f33ab1404ed778f/v2/README.md) gives each agent a Cloudflare Durable Object backed by SQLite. It keeps messages, run records, pending inputs and scheduled work there. Webhooks, incoming messages and timers can bring work back to that agent. The workspace has its own storage: shell commands run in Cloudflare Containers, and committed changes are stored separately from the live shell. That separation matters when a run survives but the shell itself has to be rebuilt.

### What the restart test showed

I ran camelRun’s upstream alarm scheduler locally, backed by SQLite, with a second database standing in for the ticketing API. I stopped the process just after it saved a ticket, before the scheduler could mark the job complete. A fresh process reopened the scheduler’s database and ran the pending job again.

| Simulated ticket API | Tickets after restart | Jobs still pending |
| --- | ---: | ---: |
| Accepts every request | 2 | 0 |
| Reuses the job ID to identify the ticket | 1 | 0 |

Both runs cleared the job. Only the second left one ticket. The experiment ran the project’s scheduler code and a real process restart; the alarm callback was driven locally, rather than by a deployed Cloudflare Worker. The fixture is `scripts/experiments/camelrun-recovery.mjs` in the portfolio repository.

## Diagrid records which steps have finished

In [Diagrid’s AgentCore preview](https://docs.diagrid.io/integrations/aws-bedrock-agentcore/), the agent still runs inside an AgentCore session and calls a model on Bedrock. Diagrid records model calls and tool calls as workflow activities. After an interruption, a new worker can read the recorded results of completed activities and retry the unfinished step. The [December 9 Diagrid and AWS webinar](https://www.aicamp.ai/event/eventdetails/W2026120910) will walk through the integration; AICamp says registrants can watch the recording.

What if the ticketing API accepted the request just before the worker stopped? The workflow may still see that activity as unfinished. Dapr’s workflow engine allows an [activity to run more than once](https://docs.dapr.io/developing-applications/building-blocks/workflow/workflow-features-concepts/). If the ticketing system supports an **idempotency key**, reuse the same key for that ticket-creation step so a retry returns the existing result instead of opening another ticket.

## The useful test is whether you get one ticket

If you’re designing the runtime, camelRun shows where to keep an agent’s state when its worker goes away. If you already have an agent running on AgentCore, Diagrid’s preview shows where to record progress without moving the agent itself. In either case, try stopping the worker after the ticketing system accepts the request but before the run records success. The result to check is one ticket in the destination, not a green status in the agent console. That’s a separate concern from [giving coding agents project memory](/news/sgx-coding-agent-project-memory/): knowing why the team requested a ticket is useful, but the workflow still needs to know whether it was created.

## Sources

- [camelRun v2 architecture and workspace model](https://github.com/qaml-ai/run/blob/ac72bd09a39dd97fc739d6951f33ab1404ed778f/v2/README.md)
- [camelRun’s local alarm and recovery test](https://github.com/qaml-ai/run/blob/ac72bd09a39dd97fc739d6951f33ab1404ed778f/v2/tests/alarm-jobs.test.ts)
- [Diagrid on Amazon Bedrock AgentCore](https://docs.diagrid.io/integrations/aws-bedrock-agentcore/)
- [Dapr Workflow replay and activity execution](https://docs.dapr.io/developing-applications/building-blocks/workflow/workflow-features-concepts/)
