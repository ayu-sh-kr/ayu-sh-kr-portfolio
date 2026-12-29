# Build SRE Agent Canvas in GitHub Copilot with Paul Yuknewicz

How can an on-call engineer check an AI agent’s diagnosis against the logs behind an incident? In **Build SRE Agent Canvas in GitHub Copilot**, Microsoft’s Paul Yuknewicz will show how developers and operators can review Azure SRE Agent’s findings together in GitHub Copilot Apps and Copilot CLI.

The English-language Microsoft Reactor livestream runs on **Thursday, 28 January 2027, from 19:00 to 20:00 UTC**. [Register with Microsoft Reactor](https://developer.microsoft.com/en-us/reactor/events/27745/) using an email address or a Microsoft account.

## Why orders failed while the gateway looked healthy

In [Yuknewicz’s published walkthrough](https://techcommunity.microsoft.com/blog/appsonazureblog/bring-azure-sre-agent-into-your-developer-workflow-with-the-new-canvas/4564514), a gateway passes its health check while orders and payments fail. Azure SRE Agent reports that a PostgreSQL database stopped.

Yuknewicz, Microsoft’s product lead for Azure Serverless, opens the incident in a panel beside Copilot chat. He queries the logs for the period when customers reported failures and finds **database connection timeouts**. Those records show that the application couldn’t connect in time. Establishing whether it stopped takes a separate check of its state at the time.

## What goes back to the incident team?

The canvas lets an engineer bring in evidence from systems they can access, even when the agent can’t query those systems directly. The engineer can then choose which findings to share with the team.

In the gateway example, the team can report which requests failed and when. The next question for the database operator is whether PostgreSQL was running during that same window.
