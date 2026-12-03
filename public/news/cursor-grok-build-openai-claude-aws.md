# Cursor becomes Grok Build, keeps OpenAI models; Claude moves on-premises with AWS

If you opened Cursor this week, the coding app had a new name: **Grok Build**. The bigger question was whether the change would cost developers access to the OpenAI models they used in it. A new agreement says those models stay. In a separate announcement at re:Invent, AWS brought Claude inference to customer data centres and opened a preview for teams that want Bedrock to run their Claude agents.

## Grok Build is the app that used to be Cursor

On November 30, [Cursor announced](https://forum.cursor.com/t/cursor-is-now-grok-build/179623) that its editor would become the **Grok Build desktop app**. The existing Grok Build terminal interface becomes its companion and now uses Cursor’s agent harness, the software that manages when the model calls tools and what it does with the results. The desktop editor and existing agent sessions carry over, and the terminal adds support for third-party models.

The most visible desktop change is a rebuilt Agents Window, now in open beta. It sits alongside the familiar editor and gives teams shared projects for working with multiple agents. The immediate change for teams using the Slack or GitHub integrations is simpler: from **December 7**, tag `@Build` instead of `@Cursor`. Existing command-line and API automations that call `agent` can stay as they are.

## OpenAI reverses its planned cutoff

The model question goes back to SpaceX’s acquisition of Cursor. In August, OpenAI said it intended to end its model supply agreement, with November 12 as the proposed cutoff. On that date it extended access temporarily. On December 2, [OpenAI announced a new agreement with SpaceX](https://openai.com/index/our-decision-on-cursor-following-its-acquisition-by-spacex/) that keeps OpenAI models in Grok Build and puts tighter conditions on how its models and outputs can be used.

OpenAI also says it will widen access to its **Astra** models for developers and businesses. It hasn’t published a rollout date for that expansion. Existing access continues under the deal; broader Astra availability is the next step.

## AWS brings Claude inference into customer data centres

Claude was already available through Amazon Bedrock in AWS Regions. With [AWS AI Factories](https://aws.amazon.com/about-aws/whats-new/2026/12/ai-factories-frontiermodels-on-premises/), customers can call Bedrock APIs while Claude processes prompts and generates responses on dedicated infrastructure inside their own data centre. The customer supplies space and power; AWS installs and operates the equipment. AWS directs interested organisations to their account team.

For a bank that needs model inference to stay inside its own infrastructure, this changes where it can run an application, without asking its developers to build a model-serving platform. [AWS says](https://www.aboutamazon.com/news/aws/aws-anthropic-claude-on-premises-managed-agents) customers can also configure Claude Code to use Claude through Bedrock in their AI Factory.

**On-premises pricing is quote-based.** In its [AI Factories pricing FAQ](https://aws.amazon.com/about-aws/global-infrastructure/ai-factories/faqs/#Pricing_and_SLAs), AWS says it provides pricing after assessing the site, scale, accelerators, services and existing infrastructure with the customer. The customer also supplies the data-centre space and power. AWS hasn’t published a per-token rate for this deployment.

## Bedrock also previews managed Claude agents

[Claude Managed Agents for Amazon Bedrock](https://aws.amazon.com/about-aws/whats-new/2026/12/claude-managed-agents-amazon-bedrock-preview/) answers a separate question: who runs the agent around the model? In the **public preview**, Bedrock runs the agent loop and stores its session history. The tools it calls and the code it executes run in the customer’s AWS account under configured permissions. The [supported regions](https://docs.aws.amazon.com/bedrock/latest/userguide/claude-managed-agents-bedrock-limitations.html) include Mumbai. AWS says there is **no separate agent fee** in the preview; customers still pay for the Claude models and AWS resources the agent uses.

For a Cursor user, the name is changing and the OpenAI models are staying; the thing to update first is the integration mention. For a Claude team on AWS, the two launches give different options: an AI Factory when inference needs to stay on-site, or the managed preview when the team wants Bedrock to run the agent while keeping its tools in its own AWS account.
