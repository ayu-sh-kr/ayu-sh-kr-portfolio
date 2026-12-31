# GDG Cloud Riyadh hosts an online MCP and A2A codelab on Cloud Run

Where does a tool call end and a request to another agent begin? In GDG Cloud Riyadh’s **Build What You Watched** codelab, you’ll make both calls in the same application using Google’s Agent Development Kit (ADK).

The online workshop runs on **Tuesday, 26 January 2027, from 20:00 to 21:30 in Riyadh** (AST, UTC+3). [RSVP with GDG Cloud Riyadh](https://gdg.community.dev/events/details/google-gdg-cloud-riyadh-presents-build-what-you-watched-mcp-a2a-agents-on-cloud-run-online-codelab/) to receive the joining link before the session. Beginners are welcome.

## How MCP and A2A work together

CNTXT engineers **Mohammed Fazalullah and Yossef Alkhateeb** will start with a short introduction to the two protocols. The first exercise is to give an agent a tool. You’ll write a server that exposes the tool through the **Model Context Protocol (MCP)**, then connect your first ADK agent to it.

The second agent has a different job. It asks the first agent to carry out a task over the **Agent2Agent (A2A)** protocol. The first agent can use its tool to do the work, so the second one doesn’t need its own connection to the MCP server.

## When you need Google Cloud billing

You can complete the core exercise in Cloud Shell from a browser without installing anything locally. To follow the deployment on **Cloud Run**, bring a Google Cloud project with billing enabled. As of 31 December, the organisers haven’t confirmed whether they can provide cloud credits.

In the final exercise, you’ll use Google Cloud’s Identity and Access Management (IAM) to control who can call the deployed service. Helpers will be available in breakout rooms, and you can ask questions in Arabic or English.
