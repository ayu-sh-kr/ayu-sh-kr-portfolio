---
name: portfolio-writing
description: Pitch, write, revise, and publish this portfolio's technical blog articles and Dispatch news briefs. Use for requests to add or improve article hooks, narrative flow, readability, SEO metadata, sources, closures, and route wiring.
---

# Portfolio Writing

Write for developers who want to understand what happened, how it works, and why it matters. Read at least two recent items from the **same surface** first: `public/blogs/**` for an article or `public/news/**` for a Dispatch brief. Read the corresponding entry in `src/configs/blogs.config.ts` or `src/configs/news.config.ts`. Follow [application-voice](../application-voice/SKILL.md), [technical-blog-writing](../technical-blog-writing/SKILL.md), [seo-optimization](../seo-optimization/SKILL.md), and [content-seo-publishing](../content-seo-publishing/SKILL.md) for their domain-specific rules.

## Editorial focus

Default to practical backend engineering and the infrastructure behind AI developer tools. Serve developers building and operating software, especially small teams. Connect stories to one of three pillars: backend reliability (databases, messaging, security), AI developer infrastructure (coordination, context, isolation, permissions, cost), or deployment (runtimes, native builds, cloud operations). Follow an explicitly requested adjacent topic without forcing it into a pillar.

## Reader intent and engagement

At the pitch stage, name the reader, the question that brought them here, and what they should be able to decide or do after reading. When revising, check how far someone must scroll to find the answer promised by the title. Use page-filtered Search Console queries when available. A product-name search alone leaves the reader's intent open.

- **Engineering decisions.** The Discord/GPUI/Rune explainer and the REA article led the November–December 2026 review among articles with at least ten active users. Both carry a recognizable action through a technical choice. Give the short answer early, then follow one operation, show the evidence that changes the decision, and explain where the result applies. For a comparison query, put the distinguishing criteria near the top. Kiri also covered Rust and benchmarks but drew much shorter engagement, so topic and format alone are weak selection criteria.
- **Quick lookups.** For release-note searches, lead with the affected version, who needs to act, and the official notes. For a named demo or tool, make the project and its documented entry point easy to find. Offer a worked example for the reader who wants to continue. A successful source or demo click can be a better outcome than extra reading time.
- **Curiosity-led explainers.** AI Telepathy showed unusually long engagement among only six active users. Treat that as a hypothesis worth testing. Open with a recognizable experience, let the reader's next question determine each section, and show the boundary between a demonstrated capability and the larger idea.

When evaluating an edit, compare similar articles over comparable windows and keep the active-user count beside GA4 average engagement time per active user. Separate index pages and flag very small samples. Assess search demand with Search Console clicks and impressions, and check relevant onward clicks when tracked. Average engagement alone cannot establish completion, repeat readership, or a causal effect of writing style.

### Follow-up pitches

Check current coverage and primary evidence before assigning a pitch. These are starting points for new articles.

- **Can a Rust desktop UI keep a long list smooth?** For developers choosing a renderer, trace one scroll through a small list demo and measure frame times as row count grows. Record build, hardware and workload. Link the existing GPUI/Rune overview for architecture background.
- **What breaks when one small service moves to Spring Boot 4.2?** For maintainers arriving from release-note searches, take a minimal service from a stated earlier version through the upgrade. Show the dependency change, the test result and any verified compatibility issue. Link the existing release overview for the wider release train.
- **How does a silent-speech interface recognize one intended word?** For readers of AI Telepathy, follow one documented study from the participant's task through sensing, decoding and feedback. Explain the vocabulary, training and evaluation conditions so readers can judge what the demonstration supports.

## Dispatch news workflow

When the request specifies a read time, treat it as a real length target. For a 5–6 minute dispatch, plan roughly 1,000–1,300 words at the site's expected pace, then confirm the actual word count. Do not inflate the article with repeated facts or generic context to reach the target. Build the length from a clear learning sequence: establish the event and stakes, define unfamiliar concepts, explain the mechanism, compare evidence and alternatives, discuss limits, and close by returning to the opening question.

Before drafting, prepare a short content brief with:
- the reader's central question and the article's answer;
- primary sources and dated reporting, separating direct project documentation from third-party tests or interpretation;
- the proposed H1, concise catalog summary, slug, and a small set of search keywords;
- a heading sequence that introduces terms before relying on them and shows how each section advances the reader's understanding;
- planned visual assets and the specific concept each one will make legible.

For stories about replicas, reverse engineering, interoperability, or competing products, explicitly separate:
- analysis of observed behavior from recovery or copying of source code;
- a project's own clean-room or independent-development claim from independently verified fact;
- user benefits such as price, access, format choice, and local control from product maturity, compatibility, support, and workflow gaps;
- technical possibility from legal conclusions. Explain the relevant uncertainties without declaring a project lawful or unlawful from a repository label or visual similarity alone.

Use a paired evaluation where appropriate: explain both why a lower-cost or open alternative could help users and how copying protected implementation, branding, or expression could harm creators. Keep the main subject requested by the user in the lead; use adjacent trends as context and closure rather than allowing them to displace the central story.

- Answer four questions: what changed, what problem prompted it, how it works, and what remains unproven. Establish the news immediately; explain the architecture in cause-and-effect order.
- Add an original contribution: an explanatory diagram, inspected source path, comparison with documented alternatives, or a reproducible experiment. State what was inspected or tested; never invent hands-on experience. A summary of the announcement alone is insufficient.
- Carry one familiar scenario through the mechanism and return to it in the closure. Use the Weft coordination article as a structural example, without copying its opening.
- Link a relevant evergreen guide where it helps explain a prerequisite, and related reporting where it advances the story. Use descriptive anchors; do not add unrelated links to meet a quota.
- Attribute benchmarks to their producer and include the workload and conditions. Separate announced, preview, shipped, and measured capabilities. Preserve publication dates on revisions; update freshness only for substantive changes.

## Blog workflow and distribution

Use technical-blog-writing for original tutorials and explainers. Make news lead readers toward durable guides and make guides connect to relevant project evidence. Choose related reading by topic and reader need, rather than recency alone.

Treat one substantial blog every ten days as an editorial planning rhythm, not a word-count or automatic publishing requirement. Prioritize a complete useful task over a fixed 15–20 minute length. When distribution copy is requested, extract distinct lessons, diagrams, or findings that stand alone; keep LinkedIn to at most one useful post per day and avoid repeating link promotions. Use tagged referral links for distribution while retaining the clean canonical article URL for references. Do not post or schedule anything without a request.

## Research and angle

- Check primary sources: the original announcement, docs, paper, repository, or disclosure. Record publication dates and distinguish announcement, earlier history, and the date of the underlying event.
- Separate demonstrated behavior from author claims, benchmark conditions, predictions, and third-party interpretation. Attribute material numbers and state the denominator, scope, exclusions, and trade-offs. Never turn potential access into confirmed exfiltration or a prototype result into a universal claim.
- Choose one reader question and one angle. For a short news item, report the development first, then explain its mechanism and practical consequence. For a longer tutorial, build the concepts in dependency order.

## Draft as a connected story

1. **Hook:** Open with a small, plausible situation or the concrete news. Identify the subject quickly. Avoid generic industry scenarios, invented pain, and assuming the reader uses a particular stack.
2. **What happened or what to decide:** State the product, finding, or engineering choice in plain language. Define unfamiliar terms at first use.
3. **How it works:** Follow cause and effect. Use a familiar example with enough context to understand the input, action, and result. Keep each section connected to the previous one; use short paragraphs and descriptive H2s. For a product, show two or three useful commands only if the docs support them, and explain what each returns.
4. **Limits:** Explain what the evidence does and does not establish. Keep cautions proportional and close to the relevant claim.
5. **Closure:** Return to the opening situation and resolve it with a practical takeaway. Do not end with a generic “bigger picture” slogan or a sales pitch.

Prefer connected prose over stacked bullets. Highlight a few meaningful terms or outcomes in bold for scanning; avoid bolding whole sentences. Keep code fences tagged and preceded by a sentence explaining the example. Follow the requested read time by checking the actual word count and the article's complexity, rather than padding to a number.

## Source links and chart attribution

- Weave source links into meaningful words in complete, natural sentences. When several references would interrupt the narrative, consolidate them in a concise end Sources section instead.
- Avoid dangling labels such as “Argon disclosure”, “Carbon model card”, or “Source: …” as standalone fragments after a paragraph. During proofreading, check the last sentence of every paragraph and table note. If a linked document title follows a completed sentence, integrate the link into the claim it supports or move it to a bulleted Sources section after the closure.
- Review every chart, table, caption, and its adjacent paragraphs together. Attribute the data naturally in the introduction or interpretation, including the producer, snapshot date, benchmark version, and essential settings where needed. Do not repeat the same source/date block beneath the visual when that context is already clear.
- Keep captions useful: explain what the visual shows or how to read it, rather than adding another cluttered bibliography. Retain source links and uncertainty that readers need to assess the evidence; do not remove attribution merely to shorten the page.

## SEO and publishing

Follow [content-seo-publishing](../content-seo-publishing/SKILL.md) for titles, metadata, catalog ownership, and all route surfaces. Choose the title and description only after the story's angle and evidence are clear. For a revision, keep the established URL unless the user requests a migration. If an SVG is requested, follow [blog-svg-diagrams](../../documentation/blog-svg-diagrams/SKILL.md) and verify its root-relative URL and rendered layout.

## Final review

Read the article straight through for tone, transitions, and repetition. Check that the headline promise is fulfilled, the hook and closure connect, source claims are precise, the read-time estimate is plausible, Markdown links/assets resolve, and all route surfaces agree. Run `git diff --check` and the relevant build when a checkout and dependencies are available. Report what was actually verified.
