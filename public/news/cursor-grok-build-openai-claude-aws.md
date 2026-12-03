# December 3 tech roundup: Post-quantum cryptography, Claude on AWS and Grok Build

The same encryption warning appeared on the sites of companies that usually compete for the same customers. By the morning of December 3, **eight tech companies were urging organisations to upgrade their cryptography faster**, days after a rumour that an AI lab had cracked RSA-2048. The warning was real; the claimed break was still unverified. Meanwhile, AWS is bringing Claude into customer data centres and putting hosting, Postgres and sign-in together in Amplify. OpenAI models are staying in the editor formerly known as Cursor.

## Eight companies back a faster post-quantum migration

Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle signed the joint statement, dated December 2 on both [OpenAI’s site](https://openai.com/index/joint-statement-post-quantum-cryptography/) and [Anthropic’s](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography). They backed moving faster to the algorithms that the [National Institute of Standards and Technology (NIST)](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards) began standardising in 2024 to protect connections and signatures against future quantum computers.

The guidance came from the [Office of the National Cyber Director, NSA and CISA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/). They said AI companies had disclosed findings affecting some cryptography in use, but assessed that recent advances posed no immediate, widespread threat. The [NSA separately urged operators of national security systems](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) to accelerate upgrades immediately. The Government Accountability Office (GAO) had [already warned in October](https://www.gao.gov/products/gao-27-108740) that agencies were behind on basics such as inventorying vulnerable cryptography and planning migration tests.

## The RSA rumour and Anthropic’s actual result

RSA relies on the difficulty of recovering the two large prime factors behind a public number. If someone could do that reliably for real 2,048-bit keys, they could recover private keys. On November 29, [Elon Musk told an X user](https://www.reuters.com/business/media-telecom/german-cybersecurity-agency-examines-claim-rsa-2048-encryption-was-cracked-2026-11-30/) he had heard the claim from several people. On December 3, Cloudflare CEO Matthew Prince [said he had been briefed and urged teams to move quickly](https://www.reuters.com/business/retail-consumer/us-tech-companies-tell-organizations-migrate-advanced-encryption-as-soon-2026-12-03/). Neither offered public evidence of factoring an RSA-2048 key or of a quantum computer capable of doing it.

What Anthropic **did** publish on November 30 was research on lattices, a different family of mathematical problems. It describes a theoretical quantum algorithm that changes how the cost of solving certain lattice problems grows with their size. The [Cryptography Incident Review Group’s assessment](https://cirg.org/statements/1/) found that, for the settings NIST actually standardised in ML-KEM and ML-DSA, the new method would take far more computation than already impractical alternatives. The group [recommends continuing the migration](/news/cirg-cryptographic-break-disclosure/).

## What OpenAI’s math refusals actually show

[The Information reported](https://www.theinformation.com/articles/openai-tells-researchers-steer-clear-cryptography-breaking-math/) that OpenAI limited internal model-assisted research on problems that might break encryption. Separately, OpenAI’s [GPT-6.2 system card](https://deploymentsafety.openai.com/gpt-6-2-astra-sol/math-side-tasking-monitor-evasion) found that Astra and Sol refused benign math problems more often in a test that asked them to conceal extra work during a coding task. That test documents refusals in a particular setup, not a blanket ban on cryptography in public chatbots. A refusal also tells you little about whether a model could solve the underlying problem.

## At re:Invent, AWS brings Claude on-premises

[AWS AI Factories](https://aws.amazon.com/about-aws/whats-new/2026/12/ai-factories-frontiermodels-on-premises/) run Claude inference in the customer’s data centre behind Bedrock APIs. The customer supplies space and power; AWS operates the dedicated hardware. **Pricing is quote-based**: AWS [assesses the site, scale, accelerators and services](https://aws.amazon.com/about-aws/global-infrastructure/ai-factories/faqs/) before quoting. It hasn’t published an on-premises per-token rate. A separate [Claude Managed Agents preview](https://aws.amazon.com/about-aws/whats-new/2026/12/claude-managed-agents-amazon-bedrock-preview/) has Bedrock run the agent loop and keep session history, with tools and code running in the customer’s AWS account. There’s no separate agent fee in preview; model and AWS resource charges still apply.

Amazon is also a major Anthropic shareholder. Anthropic’s [IPO prospectus](https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm) put Amazon at **14.6%** and Google at **13.4%** of total capital stock after the offering and concurrent private placement. CEO Dario Amodei was listed at **3.1% of Class A shares**, a narrower denominator, and held far fewer shares than either company.

## At re:Invent, Amplify makes a pitch for your next side project

If you’re building a booking app for a local business, you need somewhere to host it, a database for appointments, and a way for staff to sign in. At the November 30 re:Invent developer keynote, [AWS reintroduced Amplify](https://aws.amazon.com/about-aws/whats-new/2026/11/reintroducing-aws-amplify-for-web-apps/) with all three in one service. Amplify Gen 3 bundles web hosting, managed PostgreSQL and authentication, plus an API generated from the database schema. App previews can use their own database, so you can test a change without touching live bookings.

The [Basic plan is free](https://docs.aws.amazon.com/amplify/latest/userguide/pricing.html), with up to 25 apps and two backends. Pro and Pro Plus start at $20 and $45 a month, respectively, with no per-seat fees. Paid plans pool database storage and backend compute across the account. Apps can also connect to Amazon S3 for file storage, billed separately.

This follows the direction we covered when [AWS simplified sign-up and launched Lambda Web Functions](/news/aws-cloudflare-reinvent-booth-rivalry/). Amplify puts AWS in the same decision as Vercel and Cloudflare when a hobbyist or a small team is picking where to deploy. AWS wants to be where those projects start, and where small and midsize apps can stay as they grow.

That overlap gives the re:Invent booth dispute more context. In October, Cloudflare CEO Matthew Prince [said AWS cancelled Cloudflare’s booth](https://x.com/eastdakota/status/2111209566499184883). Cloudflare took its developer workshops to [its own Las Vegas event, Region: Earth](https://www.cloudflare.com/events/vegas/), on December 1–3. AWS’s reason for the cancellation remains unconfirmed. Amplify makes the competitive stakes easier to see: both companies want developers to pick their platform for the first deploy.

## Cursor becomes Grok Build and keeps OpenAI models

[Cursor announced on November 30](https://forum.cursor.com/t/cursor-is-now-grok-build/179623) that its editor was becoming the **Grok Build desktop app**. Existing sessions carry over, and the Grok Build terminal app now uses Cursor’s agent software. [OpenAI’s December 2 agreement with SpaceX](https://openai.com/index/our-decision-on-cursor-following-its-acquisition-by-spacex/) keeps its models available after an earlier plan to cut off access. OpenAI also plans to widen access to its Astra models, without a rollout date. For teams using Slack or GitHub, the change to make is smaller: start tagging `@Build` instead of `@Cursor` on December 7.

## MiniMax M4 arrives on the API

To close out December 3, [MiniMax introduced M4](https://github.com/MiniMax-AI/MiniMax-M4), a multimodal model with a **million-token context window**. It can move some of the memory it uses to track long inputs onto SSDs, reducing its reliance on high-bandwidth memory. [API pricing](https://platform.minimax.io/docs/pricing/overview) is **$0.80 per million input tokens and $3.10 per million output tokens**. MiniMax says the weights will follow.

## MisalignmentBench tests what coding agents finish

[Antinuous Research’s MisalignmentBench report](https://antinuous.com/research/introducing-misalignmentbench) tracked coding agents over 12 hours. In the team’s [release analysis of 400 runs](https://x.com/antinuous_/status/2128223592383234203), the average verified score fell from **60.4% at its peak to 52.6% at the finish**. Gemini 4 Neon held on to more of its progress, losing just 1.2 percentage points. For a long coding task, a passing checkpoint tells you what worked then. The final checks tell you what survived the agent’s later edits.

The encryption story leaves teams with a clear first step: inventory which certificates, VPNs and vendor connections still rely on older algorithms. The rest of the day brought more choices about where models run and which tools can use them. MisalignmentBench adds a useful question when trying those tools: how much of the work that passed along the way still passes when the agent stops?
