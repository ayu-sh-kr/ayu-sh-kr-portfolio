# Diagrid and AWS: Durable execution for agents

An agent has finished three tool calls when a deployment interrupts the fourth. Starting the whole job again could send a second copy of an email the agent already sent. AWS and Diagrid’s webinar looks at how an agent can recover the work it has already completed.

Amazon Bedrock AgentCore provides the environment where the agent runs. Diagrid adds **durable execution** by saving progress between steps. When a run resumes, it can skip calls already recorded as complete. Each step also produces a signed record, so someone reviewing the run can trace an action back to the agent that took it.

AWS’s Jean Malha joins Diagrid’s Mark Fussell and Yaron Schneider to discuss how this fits applications built with Strands, LangGraph or Mastra. For the interrupted job, the saved progress tells the agent where to resume. The record lets an engineer check which actions actually ran.

The [AICamp webinar](https://www.aicamp.ai/event/eventdetails/W2026120910) runs on **9 December, 10–11 a.m. PST**. In India it starts at **11:30 p.m. on 9 December** and ends at **12:30 a.m. on 10 December**. Registrants also receive the recording.
