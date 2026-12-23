---
name: portfolio-writing
description: Start here for every portfolio coverage decision, from daily Dispatch selection and launch reporting to event guides, blog pitches, headline edits and editorial review.
---

# Choose and write coverage

## Before every assignment

Apply this check to **each item**, including supplied topics, automated batches and revisions. Check the relevant catalogue and two recent examples from the same section once per batch. For edits, read the existing piece first and stay within the requested scope. A title-only edit leaves the article body intact.

Record the decision for each item in one working line. Reuse it at review and correct it if the evidence changes. Keep planning notes, scores and private analytics out of published copy and public pull requests.

| Decide | What to establish |
| --- | --- |
| Who is looking? | Name the reader and the question they are likely to ask. Distinguish a release lookup, a product choice, an attendance decision and a task to learn. |
| What changed? | Identify the dated primary source, precise addition and availability. For an event, verify the edition and attendance details. For a guide, identify the task and evidence. |
| Why this angle? | Check existing coverage and current demand or momentum. Identify a useful detail the announcement leaves unexplained or other coverage misses. Decide whether a comparison would help and why. |
| What will we do? | Choose the section, headline promise, priority and one way to check the result. Record uncertainty. If a fact is missing, narrow the claim or identify what still needs verification. |

A launch decision can be this brief.

> Dispatch · OpenSpans 1.0 release notes (17 December) · Which monitoring tools can see prompts? Show one trace going to S3 and Datadog. Standard priority, demand unknown. Skip a comparison until equivalent controls are verified. Check feature queries after indexing.

## Keep the story in focus

Use the same working line to capture what readers should remember and how they might find it. A developer might search for “how to review transitive dependency updates” before hearing of Truediff. The story is that Truediff collects package changes for a coding agent to review against the application. A Spring Boot startup failure demonstrates why that matters.

Before drafting or revising, decide how much space each related question earns.

- **A sentence** can answer a narrow question about availability, cost, supported files or a prerequisite. Place it beside the claim it qualifies.
- **A section** earns its place when the answer changes how readers understand or use the subject. If one demo makes a multi-platform tool look limited to one ecosystem, give a verified example or constraint for each relevant ecosystem. For Truediff, an npm lockfile and a pinned Python requirement explain how versions are identified. The Maven demo can then carry the story.
- **A separate guide** suits a task readers could complete without the featured product. A walkthrough of comparing Maven trees belongs there. Link an existing guide if it helps. Keep the article within its editorial scope and honour any explicit length limit.

Read the opening, section headings and closing together. The opening should explain the change, the body should show how it works and the ending should resolve the original question. If removing the example leaves no clear account of the product, restore that explanation. If removing the product leaves the article essentially unchanged, the example has taken over.

## Plan the daily Dispatch

Maintain **3–4 Dispatch stories daily and full event coverage**. Events have their own calendar and never consume a Dispatch slot. Apply the check even when the user has already chosen the story. Use it to decide treatment and extra attention. Keep assigned coverage regardless of search demand.

Look for a mix of established releases, emerging projects with fresh attention, launches with a useful alternative, and discoveries worth reporting on their own merits. A story can fit several groups. Let the news determine the day's mix. Choose one or two for extra reporting, headline review and discovery checks. State which signal earned each pick. Hold every item to the same accuracy standard.

### Prioritise Dispatch stories

Consider these six signals for each Dispatch. For close calls, use the weights below. Give full points for strong evidence, partial credit for weaker evidence and zero for evidence against a signal. Mark missing data unknown. If scoring, keep the known subtotal and possible range in working notes. Use judgement when ranges overlap.

| Signal | Points | Evidence to look for |
| --- | ---: | --- |
| Existing demand | 25 | Page-filtered Search Console queries, recurring version or product searches and earlier relevant coverage |
| Recent momentum | 25 | A rise over comparable periods, fresh independent discussion or growing adoption with dates |
| Freshness | 15 | A release, change in access or announcement readers can act on now |
| Useful contribution | 15 | An unanswered question, a verified limitation or an example missing from competing coverage |
| Comparison value | 10 | A real choice between alternatives for the same task with comparable evidence |
| Audience fit | 10 | A consequence for developers building or operating software, especially backend systems, AI tools and infrastructure |

Use the score to allocate effort. It cannot predict rankings or traffic. **Spring** illustrates demand around a familiar release line. **Rune** illustrates a newer project attracting interest around native Rust UI. Treat both as hypotheses to recheck. A single star count shows interest at one point in time. To claim growth, compare dated observations.

When analytics are unavailable, make a provisional choice using dated announcements, independent coverage and the practical value of the change. Never fabricate search volume or force a comparison for points.

## Report a launch

Write to a developer who knows the field and may be meeting this project for the first time. Name the product, briefly say what it does and lead with the change. Skip invented scenarios and “imagine you…” openings. Use the product's actual behaviour to explain the consequence. Bring in an example later if it helps.

For example, “Zoxy 2.3.1 fixes a bug that could send the same `POST` request twice. The Zig reverse proxy could resend the request if a reused connection closed before the backend replied.”

State who can use it now. Distinguish an announcement, a preview, a beta and a generally available release. Check the original release notes, changelog or announcement, then use dated reporting for context. Separate the publication date from when the feature shipped.

Answer these questions in a natural order. They need no fixed headings.

- **What launched and what was added?** Pick the one or two changes most likely to matter. Explain what users could do before and what they can do now.
- **Why should a reader care?** Explain what changes for someone using the product. A verified limitation, a difference from the previous release or a brief example can add value beyond the announcement.
- **Is there a meaningful alternative?** Compare only if the same reader could use either option for the same job. Check both primary sources. Explain the relevant difference in a sentence or a compact table. For example, Freefall and Skydive both let Mac users control desktop apps. The ability to choose a local model is a useful difference to verify. Use equivalent versions, workloads and conditions for numerical claims. Attribute vendor results. Leave out rankings when tests differ.
- **What is available?** Give verified platforms, access, pricing, licence or rollout limits where they change the decision. Link to the release, demo or official documentation. End with a useful next step or remaining limitation.

For a new brief, sketch the headline, summary and order of the facts before drafting.

### Let the coverage determine reading time

**Reading time is an estimate of the finished article, not a default limit, target or quota.** Do not assign every Dispatch the same length or trim useful reporting to fit a preset duration. Do not stretch a straightforward announcement to meet a word count either.

- Give a straightforward release or narrow fix a concise treatment. Expand a story when its architecture, verified results, practical example, adoption implications or relevant alternatives materially improve the reader's understanding.
- Let the development and the questions in the coverage decision determine the depth. Include enough context, evidence and technical detail to fulfil the headline's promise, even if the article runs longer than a typical brief.
- Remain a news story: keep the additional detail tied to what was announced and why it matters. Remove repetition, filler and tangents. A general implementation walkthrough belongs in a separate guide or blog.
- Treat an approximate reading time requested by the user as a preference; honour an explicit maximum or other firm length constraint. If a firm constraint prevents essential coverage, flag the trade-off rather than silently cutting it.
- Estimate reading time from the completed, proofread article, allowing for technical examples, code and figures that take extra time to understand. Update the catalogue's `minutes` value after substantial revisions. Different stories can naturally have different durations.

During review, ask whether a missing explanation or source-backed example would materially improve the story and whether anything remains solely to reach a length. Adjust the article first, then its reading-time estimate.

For replica or reverse-engineering coverage, distinguish observed behaviour from recovered source and separate independent projects. Attribute clean-room claims, assess compatibility and maturity, and explain both user value and creator concerns. Avoid unsupported legal conclusions.

## Plan the visuals

For a draft or substantial revision, look at the shape of the whole article. Where does the reader face a long stretch of uninterrupted text? A well-placed illustration can give the eye a rest, set the tone and make a section memorable, even when the prose already explains the idea. Choose the subject and placement while outlining. A short brief can stand on its own.

- Look for a natural pause, such as the point where the article moves from what shipped to how it works. Place the visual beside that passage. A table near the end may leave a dense opening untouched.
- Explore an original [isometric illustration](../../documentation/isometric-illustrations/SKILL.md) when the subject lends itself to a scene. [Kawa's gateway](../../../../public/news/kawa-kafka-gateway.md) shows a request moving between clients and brokers. [FastVM](../../../../public/news/fastvm-microvm-sleep-wake-benchmarks.md) shows a packet waiting as a microVM wakes. Let each subject suggest its own composition.
- Choose the medium that suits the story. A product view can show an interface change, a chart can reveal a trend and a table can carry precise figures. Existing media may already give the piece enough variety.

Scroll through the draft at desktop and phone widths. Check the spacing around the visual and its relationship to the text. Keep the composition legible in a still frame. Follow [Dispatch illustration style](../../documentation/dispatch-illustration-style/SKILL.md) for news artwork. For copy-only edits, leave the artwork in place and flag any opportunity separately.

## Use the right writing guide

- **Dispatch** uses the launch guidance above. Adapt it to incidents and other news by leading with the verified development and separating confirmed effects from open questions.
- **Events** follow the [event editorial guide](../../../../docs/event-editorial-guide.md). Give every in-scope event a guide. Prioritise by time to attend, deadlines and programme changes.
- **Blogs** follow [technical-blog-writing](../technical-blog-writing/SKILL.md) for deeper explanations and practical evidence. A substantial post about every ten days is a planning rhythm independent of the news schedule.

Use [application-voice](../application-voice/SKILL.md) for prose and attribution, [seo-optimization](../seo-optimization/SKILL.md) for query research and the headline test, and [content-seo-publishing](../content-seo-publishing/SKILL.md) for repository changes and verification. For a pitch, stop after the proposed angle, evidence and priority. For an article, check the opening against the headline before delivery.

When distribution copy is requested, extract a useful finding that stands on its own. Keep LinkedIn to at most one useful post per day, use referral tags only on distribution links, and preserve clean canonical references. Posting and scheduling require a separate request.
