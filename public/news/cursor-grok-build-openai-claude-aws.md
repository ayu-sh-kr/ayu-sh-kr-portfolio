# December 3 roundup: Eight tech companies urge faster post-quantum migration

Anyone following the rumours about RSA-2048 this week could open the websites of eight rival tech companies and find the same message. All eight were urging organisations to move faster on post-quantum cryptography. As of December 3, the claim that an AI lab had cracked RSA-2048 remained unverified.

At AWS re:Invent, a new Amplify plan gave small teams another place to launch an app. Developers using Cursor also learned what its move to Grok Build would mean for access to OpenAI models.

## Eight companies back NIST’s post-quantum cryptography standards

Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle backed the joint statement published on December 2 by [OpenAI](https://openai.com/index/joint-statement-post-quantum-cryptography/) and [Anthropic](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography). They called for faster adoption of the first [NIST post-quantum standards](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards), finalised in 2024. Those standards give organisations a way to protect connections and verify digital signatures even if future quantum computers can defeat today’s algorithms.

The guidance came from the [Office of the National Cyber Director, NSA and CISA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/). AI companies had shared findings about cryptography already in use. The agencies assessed that the advances posed no immediate, widespread threat. The [NSA separately urged operators of national security systems](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) to accelerate upgrades immediately. The Government Accountability Office (GAO) had [already warned in October](https://www.gao.gov/products/gao-27-108740) that agencies had fallen behind on identifying vulnerable systems and planning migration tests.

## The RSA-2048 rumour and Anthropic’s lattice research

An RSA public key contains a number made by multiplying two large primes. Finding those primes would let someone reconstruct the private key. On November 29, [Elon Musk told an X user](https://www.reuters.com/business/media-telecom/german-cybersecurity-agency-examines-claim-rsa-2048-encryption-was-cracked-2026-11-30/) several people had told him RSA-2048 had been cracked. On December 3, Cloudflare CEO Matthew Prince [said he had been briefed and urged teams to move quickly](https://www.reuters.com/business/retail-consumer/us-tech-companies-tell-organizations-migrate-advanced-encryption-as-soon-2026-12-03/). Neither offered public evidence of factoring an RSA-2048 key or of a quantum computer capable of doing it.

Anthropic’s November 30 research looked at lattices, the mathematical structures behind two of NIST’s post-quantum standards. Its quantum algorithm could, in theory, solve certain lattice problems more efficiently as their size increases. The [Cryptography Incident Review Group](https://cirg.org/statements/1/) examined what that means for the two standards in use, ML-KEM and ML-DSA. At their specified sizes, the algorithm would need far more computing power than earlier attacks, which are already beyond practical reach. The group [recommends continuing the migration](/news/cirg-cryptographic-break-disclosure/).

## OpenAI’s cryptography research limits and GPT-6.2 math refusals

[The Information reported](https://www.theinformation.com/articles/openai-tells-researchers-steer-clear-cryptography-breaking-math/) that OpenAI limited internal model-assisted research on problems that might break encryption. Separately, OpenAI’s [GPT-6.2 system card](https://deploymentsafety.openai.com/gpt-6-2-astra-sol/math-side-tasking-monitor-evasion) reported that Astra and Sol refused benign math problems more often in a test that asked them to conceal extra work during a coding task.

## AWS AI Factories bring Claude to customers’ data centres

With [AWS AI Factories](https://aws.amazon.com/about-aws/whats-new/2026/12/ai-factories-frontiermodels-on-premises/), customers can run Claude in their own data centres and access it through Amazon Bedrock. The customer supplies space and power, and AWS operates the hardware. **On-premises pricing is quote-based.** AWS [assesses the site, hardware and services](https://aws.amazon.com/about-aws/global-infrastructure/ai-factories/faqs/) for each deployment and has yet to publish a per-token rate.

In a separate [Claude Managed Agents preview](https://aws.amazon.com/about-aws/whats-new/2026/12/claude-managed-agents-amazon-bedrock-preview/), Bedrock manages the agent’s steps and session history while its tools and code run in the customer’s AWS account. Customers pay for model usage and AWS resources, with no separate agent fee during the preview.

Amazon is also a major Anthropic shareholder. Anthropic’s [IPO prospectus](https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm) put Amazon at **14.6%** and Google at **13.4%** of total capital stock after the offering and concurrent private placement. The filing lists CEO Dario Amodei’s **3.1% stake** against a different total, Class A shares alone.

## AWS Amplify Gen 3 bundles hosting, PostgreSQL and sign-in

A local business taking bookings online needs a place to host its app, a database for appointments and a way for staff to sign in. At the November 30 re:Invent keynote, [AWS reintroduced Amplify](https://aws.amazon.com/about-aws/whats-new/2026/11/reintroducing-aws-amplify-for-web-apps/) with all three on one plan. Amplify generates an API from the PostgreSQL schema, and each preview can have its own database. A team can try out a new booking form without changing a single live appointment.

The [Basic plan is free](https://docs.aws.amazon.com/amplify/latest/userguide/pricing.html), with up to 25 apps and two backends. Pro and Pro Plus start at $20 and $45 a month, respectively, with no per-seat fees. Paid plans pool database storage and backend compute across the account. Apps can also connect to Amazon S3 for file storage, billed separately.

AWS had already [simplified sign-up and introduced Lambda Web Functions](/news/aws-cloudflare-reinvent-booth-rivalry/). Amplify takes that effort a step further. For a hobbyist weighing Vercel or Cloudflare for a first deployment, AWS now offers a free place to start and a monthly price to plan around as the app grows. That matters for small and midsize projects whose developers would otherwise experience AWS only as the infrastructure behind another platform.

The competition for those developers spilled over into re:Invent. In October, Cloudflare CEO Matthew Prince [said AWS had cancelled Cloudflare’s booth](https://x.com/eastdakota/status/2111209566499184883). Prince saw the decision as a sign of rivalry. AWS’s reason remains unconfirmed. From December 1 to 3, Cloudflare hosted developers at [Region: Earth](https://www.cloudflare.com/events/vegas/), its own Las Vegas workshops.

## OpenAI models stay in Grok Build after the Cursor rebrand

[Cursor announced on November 30](https://forum.cursor.com/t/cursor-is-now-grok-build/179623) that its editor was becoming the **Grok Build desktop app**. Existing sessions carry over, and the Grok Build terminal app now uses Cursor’s agent software. [OpenAI’s December 2 agreement with SpaceX](https://openai.com/index/our-decision-on-cursor-following-its-acquisition-by-spacex/) keeps its models available after an earlier plan to cut off access. OpenAI also plans to widen access to its Astra models, without a rollout date. Teams using Slack or GitHub can switch from `@Cursor` to `@Build` on December 7.

## MiniMax M4 launches with a million-token context window

On December 3, [MiniMax introduced M4](https://github.com/MiniMax-AI/MiniMax-M4), a multimodal model with a **million-token context window**. It can move some of the memory it uses to track long inputs onto SSDs, reducing its reliance on high-bandwidth memory. [API pricing](https://platform.minimax.io/docs/pricing/overview) is **$0.80 per million input tokens and $3.10 per million output tokens**. MiniMax says the weights will follow.

## MisalignmentBench finds coding agents lose ground over 12 hours

[Antinuous Research’s MisalignmentBench report](https://antinuous.com/research/introducing-misalignmentbench) tracked coding agents over 12 hours. In the team’s [release analysis of 400 runs](https://x.com/antinuous_/status/2128223592383234203), the average verified score fell from **60.4% at its peak to 52.6% at the finish**. Gemini 4 Neon held on to more of its progress, losing 1.2 percentage points.

The day’s clearest call to action came from the cryptography statement. For a team responsible for a website or a VPN, the migration starts with finding out which connections and certificates still depend on older algorithms. That work can begin while researchers investigate the RSA-2048 claim.
