---
name: seo-optimization
description: Choose and review search angles, headlines and summaries for Dispatch news, event guides and technical blogs. Use for title-only edits and page-level search performance reviews.
---

# Editorial SEO

Start with the [coverage decision](../portfolio-writing/SKILL.md#before-every-assignment). Read the article and its catalogue entry before proposing edits. For new work, use the verified reporting notes.

## Identify the search question

- Look for the product, version, feature or event edition a reader would recognise. Check the site's existing coverage. Give two pages on the same subject distinct jobs, such as a release lookup and an implementation guide.
- When Search Console data is available, filter by the canonical page and examine the queries behind its impressions and clicks. Separate a familiar product's recurring demand from a recent spike around a launch. Treat a broad name query as ambiguous.
- For a new page, consider related queries and what current results leave unanswered. Label any inferred demand. A dated announcement establishes freshness. It cannot establish search volume on its own.

Consider two ways into the story. Someone who knows the name may look for a release, schedule or capability. Someone who has never heard of it may describe a symptom, workflow or decision. Check the language people use in relevant search results, issue threads or community questions. Look at what those pages actually answer. An individual question is evidence of wording and a problem, never a measure of demand.

Choose the most relevant question the reporting can answer. For each related query, point to the paragraph, example or source that would satisfy the reader. Drop unsupported promises. If a useful answer is missing and the scope permits edits, [decide how much coverage it needs](../portfolio-writing/SKILL.md#keep-the-story-in-focus). Avoid sections that exist only to repeat a query.

## Test the headline

For a new angle or a substantial rewrite, compare a headline led by the subject with one led by the reader’s task. Read both without the summary. Can a newcomer tell why the story matters? Would someone familiar with the subject recognise its actual scope? Keep the clearest natural wording. A distinctive event name can stand alone when the summary supplies the attendance decision.

| Truediff headline | Editorial judgement |
| --- | --- |
| Truediff shows the code behind a dependency update | Accurate, but leaves out who reviews the changes and how the tool helps. |
| Truediff shows Maven dependency changes in a Spring Boot upgrade | Promises a single ecosystem and gives the demonstration more weight than the product. |
| Truediff helps AI agents review dependency updates | Names the product, who uses the report and the task. The summary can introduce transitive dependencies and ecosystem support. |

Use this reasoning across formats. A single platform belongs in the headline when the release is specific to it. A supported platform alone rarely warrants headline space. Avoid turning the winning example into a fixed title formula.

## Write for that question

| Surface | Headline | Summary and opening |
| --- | --- | --- |
| Dispatch | Put the project or product, relevant version and concrete addition early. Use an accurate release verb. | Explain who gains what, when they can use it and the most important condition. |
| Event | Identify the edition and the distinguishing detail, such as city, workshop topic or confirmed replays. | Give the attendee a reason to choose this guide. Include verified dates, access or programme details where useful. |
| Blog | Name the task or choice and the constraint that matters. | Answer the question early and establish the conditions for the advice. |

For example, “OpenSpans 1.0 is here” leaves the reader guessing. “OpenSpans 1.0 adds per-destination prompt redaction for AI traces” identifies the change. The summary can explain that a team can keep prompts in its archive while sending only timings and other selected fields to a monitoring service.

Use a comparison headline only when the article answers a genuine choice with evidence for both options. Avoid extra product names, promotional claims, generic “what you need to know” endings and keyword lists. Let the summary add information. Keep catalogue keywords specific to subjects the article covers.

Give each part of the page a job. Let the summary add a consequence or condition. Answer the central question in plain language early enough to stand on its own. Use headings readers can scan, with examples and limitations close to the claims they support. Add a contextual internal link where a reader has a genuine next question. Check for an existing related page that could link back when edits there are in scope. Avoid forced comparisons, repeated exact phrases and FAQ sections that duplicate the story.

## Review the edit

Check that the reader can find the promised answer near the top. Use descriptive subheadings only where they help navigation. Match the Markdown H1 and catalogue headline. Check the rendered title, description and sharing preview using the [publishing checklist](../content-seo-publishing/SKILL.md).

For a **title-only edit**, match the existing facts and change only the headline and its copies. Preserve the body below the H1, summary, slug, dates and unrelated metadata. Verify the diff. If the stronger angle would require new reporting, flag that separately.

## Learn from results

When reviewing performance, check deployment, canonical selection, indexing and the last crawl first. A crawl before an edit gives no evidence about the revised title. Record unavailable checks and separate pages awaiting discovery from indexed pages with little visibility.

Where query data permits, examine searches for the subject by name separately from searches for the underlying problem. Check whether the intended queries reached the right page. If unrelated terms dominate, revisit the promise and the supporting paragraphs before adding keywords. Never promise a ranking.

Compare complete, equivalent windows after recrawl, such as seven days against seven days, using the same filters. Compare new releases at similar ages and event guides at similar distances from the event. Keep calendar, archive and article URLs separate. Include low-visibility pages and distinguish missing data from a measured zero.

- **Few impressions** warrant checking demand, query fit, competing pages and average position.
- **Impressions with few clicks** warrant reading the result alongside other results for the same query. Consider position, device and sample size before revising a title.
- **After a change**, report impressions, clicks, click-through rate and position together. Where available, pair engagement time with active users and check relevant outbound clicks. A useful release-note or registration click can end a short visit.

Use the results to inform the next pitch. Small samples, news cycles and simultaneous edits limit what can be attributed to a headline.
