# Authoring Markdown pages

For every Dispatch, event guide and blog, begin with the [coverage decision](../.agents/skills/content/portfolio-writing/SKILL.md#before-every-assignment). The [publishing checklist](../.agents/skills/content/content-seo-publishing/SKILL.md) covers catalogue fields, route registration, discovery and verification.

## The shared model

Page sources live under `public/`. A route selects the source and the page shell supplies navigation and metadata. The shared Markdown renderer handles prose, code, heading anchors and other reading features. Keep editorial metadata in the catalogue. Showcase and legal pages have their own frontmatter rules below.

[Content automation plugin](content-automation-plugin.md) describes a proposed authoring model. Follow the current catalogue conventions when publishing.

## What is common and what varies

| Concern | Dispatch, events and blogs | Showcases | Legal documents |
| --- | --- | --- | --- |
| Sources | `public/news/`, `public/events/`, `public/blogs/<directory>/` | `public/showcases/` | `public/legal/privacy.md` and `public/legal/terms.md` |
| Metadata | Respective catalogue in `src/configs/` | `src/data/showcase-content.ts` | Markdown frontmatter |
| Frontmatter | Omit | Stripped before rendering | Parsed for the page shell |
| Body | One matching H1, then H2/H3 as needed | Introduction followed by H2 sections | H2 clauses |
| Additional syntax | Standard Markdown | Metrics and callout elements | Structured H2 attributes and authoring comments |

## Structured data

Each catalogue record has a `jsonLd` field. Dota Wrap writes one script from the page's `seo.jsonLd` during static rendering and navigation. The SEO adapter supplies the canonical URL and shared author identity. Keep the headline, summary, publication date and source in their existing fields.

| Catalogue | What to put in `jsonLd` |
| --- | --- |
| Dispatch | Choose `NewsArticle` for reporting, `TechArticle` for technical explanations, `OpinionNewsArticle` for commentary on news or `Article` for general features. List the actual subjects in `subjects`. |
| Blog | List the subjects of the `BlogPosting` in `subjects`. Keep revision dates in `updated`. |
| Event | Enter the programme name in `name`. Add `place` only when the guide documents public registration, a physical address and confirmed times. Include a public livestream URL for a hybrid event. For substantive guide revisions, keep the original `addedAt` and set `updated` to the revision date alongside the sitemap update. Use `start` and `end` for the programme itself. |
| Showcase | Set `type` to `WebSite`, `SoftwareSourceCode` or `CreativeWork` for the work described in the case study. |

For Dispatch, blogs and showcases, choose a representative `image` from the article using its root-relative path. Omit it when there is no suitable illustration. After `pnpm build:ssg`, inspect the `script[data-dota-seo]` in the route’s generated HTML. Run `pnpm test` to check the catalogue and route transitions.

## Dispatch, events and blogs

Use the catalogue's exact `document` for Dispatch or events and `source` for blogs. A blog's category can differ from its directory. For example, a `notes` post can live under `/blogs/others/`. Follow [blog wiring](../.agents/skills/content/blog-wiring/SKILL.md) for the complete layout.

Match the source H1 to the catalogue headline. The standalone file should be readable and the rendered page should show the headline once.

```md
# Standalone article title

An opening that establishes the question, claim, or practical outcome.

## First useful section

Explain the idea with prose, a list, a table, or a fenced code example where it adds evidence.
```

Use H2 for major sections and H3 for subdivisions. Give code fences a language and images meaningful alt text. A brief can use plain paragraphs when they answer the question clearly.

## Showcases

### Files and registration

A case study also has two pieces:

1. A project record in `src/data/showcase-content.ts`.
2. Its Markdown source in `public/showcases/`.

The showcase catalogue is authoritative for the slug, source path, title, tagline, tier, kind, year, status, stack, summary, visual family, article header, navigation, and SEO. `tier` determines where the project appears in the showcase index; it is not a Markdown concern.

Every current showcase source starts with this frontmatter shape:

```yaml
---
slug: project-slug
title: Project title
tagline: A concise description.
kind: open source
year: 2026
status: active
stack: [TypeScript, Web Components, Vite]
---
```

The showcase loader removes this entire block before rendering. It is useful as source-local context, but it does not drive the rendered header or SEO today. Keep it synchronized with the catalogue to avoid misleading maintainers, but change the catalogue when changing the public page data.

### Body contract and enhancements

Start a showcase with a concise orienting paragraph, then use H2 sections to explain decisions and outcomes. The eight existing case studies use this pattern consistently. Most have three or four sections; that is an observed editorial rhythm, not a technical requirement.

Showcase Markdown may use two project-specific custom elements:

```html
<showcase-metrics items="8|packages,1|workspace"></showcase-metrics>

<showcase-aside kind="note">A useful design decision or qualification.</showcase-aside>
```

`showcase-metrics` accepts a comma-separated `items` attribute. Each item is `value|label`; incomplete items are ignored. `showcase-aside` accepts `note`, `warn`, or `quote`, and defaults to `note` for any other value. Its child content is rendered inside the callout, so short inline Markdown is acceptable. Do not introduce arbitrary custom tags without implementing and registering a corresponding component.

The Indiknots case study illustrates a root-relative image path from a nested source.

```md
![Descriptive alternative text](/showcases/indiknots/indiknots-hero.png)
```

Use root-relative paths for public assets and make alt text describe the information the image contributes.

Register a new showcase in its catalogue and `public/sitemap.xml`.

## Legal documents

Legal Markdown is a structured document format, not merely prose with a header. The privacy and terms loaders parse their frontmatter and H2 attributes before sending a cleaned Markdown body to the renderer. They remove frontmatter, HTML comments, heading attributes, and link attributes from the displayed source.

### Frontmatter contract

Both documents require these fields:

```yaml
---
slug: privacy-or-terms
title: Display title
tagline: Reader-facing summary
kind: privacy-or-terms
version: "1.0"
updated: 2026-07-25
effective: 2026-08-01
contact: address@example.com

switch:
  - { label: Visiting the site, target: visit }

summary:
  - A short, plain-language point.
summary_note: This box is a summary, not the full document.

related:
  - { title: Related page, href: /path, blurb: "Why this link matters." }
---
```

Privacy additionally uses `applies`. Terms additionally uses `governing_law` and `jurisdiction`. The loaders parse only the scalar fields and the particular inline-object/list forms shown above. Keep the existing YAML shape: changing it to a multiline object, quoted target, or different nesting can silently produce missing controls or related links.

`switch` controls are jumps to authored section IDs; they do not filter the document. The first switch target becomes the initially selected audience control, so it must name an existing H2 ID.

### Section contract

Every legal clause uses an H2 with four attributes:

```md
## Section title {#stable-id scope="Everyone" group="For everyone" short="TOC label"}
```

- `#stable-id` is the page anchor and target for scope controls. Treat it as permanent once published.
- `scope` is one of `Site visitors`, `Clients`, or `Everyone`.
- `group` creates a grouped navigation heading; ordering follows the document order.
- `short` is the compact navigation label.

The legal view uses this metadata to build its navigational structure and reading progress. The renderer receives only `## Section title`, which is why the attribute syntax does not appear to visitors.

Terms contains authoring comments explaining an additional legal-content rule: published clause numbers should not be reordered or inserted in the middle of a group, because proposals and emails may cite them. Comments are stripped before display, so retain them as instructions for future editors. The legal documents intentionally have no body H1; the page shell renders the title from frontmatter.

## Markdown features

| Feature | Where it appears | Use it when |
| --- | --- | --- |
| H2/H3 headings | All page families | The reader needs a meaningful navigable section; do not use headings only for visual spacing. |
| Fenced code | Blogs and the event-pipeline showcase | The exact syntax or output is evidence; name the language when known. |
| Tables | Dispatch, events, blogs and both legal documents | Comparing fields, permissions, retention, or other repeated values is clearer in rows and columns. |
| Ordered/unordered lists | Blogs and legal documents | Order matters or several independent rules need scanning. |
| Images | Articles and case studies | A visual explains a detail more clearly. Provide useful alt text. |
| Showcase custom elements | Showcases only | A small number of metrics or a purposeful callout improves the case study. |
| HTML comments | Terms only | Persistent maintainer instructions that must never render. |

Use standard Markdown first. Reserve custom elements and wrappers for existing renderer patterns.

For two-column event schedules and workshop choices, see the [Jev guide](../public/events/jev-build-night-tokyo-2027.md) and its `event-table` wrapper. For compact package counts, see [Truediff](../public/news/truediff-dependency-update-review.md) and `dependency-table`. Choose by the contents of the cells. A fixed column for a short verdict can split a longer heading mid-word.

Keep headers concise, use left alignment for these layouts and allow descriptions to wrap. Keep dates, times and short labels intact. If the table needs more space, let its labelled, keyboard-focusable wrapper scroll horizontally. Leave blank lines around the Markdown table inside the wrapper. Check the narrowest phone layout and desktop for broken words, clipped values, unreachable columns and page-wide scrolling.

Markdown is inserted into a renderer and should be treated as content, not a way to add page layout, scripts, or unreviewed interactive markup.

## Editing and validation checklist

- Run `pnpm build:ssg` after structural or renderer changes and inspect the resulting page.
- Check file locations, links, assets and heading order. Inspect the rendered page, including a direct URL with a heading hash where supported.
- For Dispatch, events and blogs, use the [publishing checklist](../.agents/skills/content/content-seo-publishing/SKILL.md#before-handoff).
- For showcases, verify the source exists, the frontmatter agrees with the catalogue and an indexable new route appears in the sitemap.

### Legal pages

- Preserve the current frontmatter field names and list/object layout.
- Keep each `switch.target` and section ID valid and unique.
- Retain legal authoring comments, especially the terms clause-ordering rule.
- Review changed legal text and dates as a legal/content decision, not only a formatting change.

## Block custom elements and SSG

Wrap custom elements that render block content in a raw HTML `div` block, with blank lines before and after the wrapper. A same-line opening/closing custom tag alone can be wrapped in a Markdown paragraph. When SSG adds a figure or other block element, that becomes invalid HTML and the browser can move it outside its owner, causing a duplicate on initialization.

```md
<div>
<showcase-metrics items="8|packages,1|workspace"></showcase-metrics>
</div>
```

See [Duplicate block components in Markdown and SSG](markdown-custom-element-duplication.md) for the reproduction, coverage, and framework follow-up.
