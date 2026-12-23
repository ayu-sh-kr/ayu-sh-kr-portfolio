# Repository agent guidance

Read the relevant project skill before changing its domain. Work from the current repository state and preserve unrelated changes.

## Branches, commits, and pull requests

Use [atomic-domain-commits](.agents/skills/github/atomic-domain-commits/SKILL.md) to plan and create focused commits. Inspect staged and unstaged changes, keep each commit to one coherent unit, and verify the resulting history. Do not rewrite or discard someone else's work.

Prefix **branch names**, **commit subjects**, and **pull request titles** with the action. Use `feat`, `fix`, `add`, `patch`, `chores`, `bump`, or another accurate action prefix. Branches use `prefix/short-description`; commit subjects and PR titles use `prefix: concise imperative description`. Prefer `patch` for a patch; `pathc` is a typo. Examples:

- `add/jevgrep-news`, `add: publish Jevgrep news brief`, `add: Publish Jevgrep news brief`
- `fix/mobile-prose-padding`, `fix: restore mobile prose padding`, `fix: Restore mobile prose padding`

Keep changes to guidance/skills in their own focused commit, apart from content or product changes. Create a reviewable PR when the task calls for repository delivery. Do not merge it unless requested.

## Code

Read and apply [code-format](.agents/skills/code-quality/code-format/SKILL.md) when writing, editing, or reviewing code. Use it for the final readability pass.

For implementation changes, consult [clean-code](.agents/skills/code-quality/clean-code/SKILL.md), [code-structure](.agents/skills/code-quality/code-structure/SKILL.md), and [code-documentation](.agents/skills/documentation/code-documentation/SKILL.md) as relevant to the files being edited. Follow their ownership, maintainability, and TSDoc guidance; document actual behavior.

## Editorial coverage

Before pitching, drafting, revising, optimising or reviewing **any Dispatch, event guide or blog**, read [Before every assignment](.agents/skills/content/portfolio-writing/SKILL.md#before-every-assignment). Apply it per item, including assigned stories and automated batches. Keep one working line per item with the decision and supporting evidence. Reuse it through drafting and review.

Keep 3–4 Dispatch stories daily and cover every in-scope event. Search evidence guides the angle and extra reporting effort. It never removes coverage. Preserve the subject and its significance when improving search visibility. In the same working line, pair the verified development with a question someone could ask before knowing its name. Use the [headline test](.agents/skills/content/seo-optimization/SKILL.md#test-the-headline) to check that the title conveys both. Use the relevant format guide.

- [Dispatch](.agents/skills/content/portfolio-writing/SKILL.md#report-a-launch) opens with the product and what changed. Assume technical literacy and introduce unfamiliar projects briefly. Skip fictional opening scenarios.
- [Event guides](docs/event-editorial-guide.md) help readers attend, choose sessions or find confirmed recordings.
- [Technical blogs](.agents/skills/content/technical-blog-writing/SKILL.md) explain a task, mechanism or engineering decision in depth.

Apply [application-voice](.agents/skills/content/application-voice/SKILL.md) to the prose and [seo-optimization](.agents/skills/content/seo-optimization/SKILL.md) to query research, headlines, summaries and review. At review, reconstruct any missing decision from the sources. Check each opening against its reader question, verify the claims and briefly explain the chosen angle per item in the handoff. For repository changes, follow [content-seo-publishing](.agents/skills/content/content-seo-publishing/SKILL.md) for files, routes and validation.

## Article illustrations

For each new piece or substantial revision, [plan the visuals](.agents/skills/content/portfolio-writing/SKILL.md#plan-the-visuals) and review the reading experience at article width. Give long runs of prose particular attention. Preserve existing artwork during copy edits.

Use [blog-svg-diagrams](.agents/skills/documentation/blog-svg-diagrams/SKILL.md) for blog diagrams and its accessibility and validation checks for Dispatch SVGs. Read the current theme, use a root-relative asset URL and render the illustration to inspect legibility and geometry before delivery.

For every new or revised Dispatch illustration, apply [dispatch-illustration-style](.agents/skills/documentation/dispatch-illustration-style/SKILL.md) for stroke hierarchy, typography, pointers, and comparison with published figures.

For isometric article illustrations, also use [isometric-illustrations](.agents/skills/documentation/isometric-illustrations/SKILL.md) for shared projection, compact assemblies, meaningful animation, and phase-by-phase visual validation.
