---
name: blog-wiring
description: Register portfolio blog posts and public URLs, and group article assets by blog slug with root-relative links.
---

# Blog Wiring

For blog work, start with the [coverage decision](../portfolio-writing/SKILL.md#before-every-assignment). Register the post in `src/configs/blogs.config.ts`. The Dispatch and events use separate catalogues.

## Files and asset ownership

Every blog category uses the same layout.

```text
public/blogs/<folder>/<File-Name>.md
public/blogs/<folder>/assets/<blog-slug>/<asset-name>.svg
```

Use the catalogue's exact slug for each asset folder, even when it differs from
the Markdown filename. Group all article-owned images and other assets there,
including posts with one image. Do not create empty asset folders.

Use root-relative public URLs in Markdown.

```md
![Native and managed execution paths](/blogs/tutorial/assets/what-is-a-native-build/native-vs-managed.svg)
```

Use descriptive links to canonical pages such as `[distributed locks in Redis](/blog/distributed-locks-redis/)`. Relative asset paths resolve against the article URL and can break. Omit `public/` in browser URLs. When moving assets, check collisions, update every consumer and keep one owner for shared files. Preserve the article slug.

## Catalogue and public routes

Register the `slug`, ISO `date`, `writer`, `header`, `description`, `keywords`, `category`, `tags`, `source` and `minutes` in `blogPosts`. Use `siteIdentity.name` for the author. Set `updated` only for substantive revisions. It appears on the page and supplies `dateModified`.

Use lowercase topic slugs for `tags`. Reuse established tags such as `postgresql`, `redis` and `spring-boot` so readers can find related posts.

The blog supports `tutorial`, `rant`, `news` and `notes`. The explicit source controls loading. This example shows a `notes` article stored in `others`.

```text
slug: why-use-redis-channels
category: notes
source: /blogs/others/Why-Use-Redis-Channel.md
assets: /blogs/others/assets/why-use-redis-channels/<asset-name>.svg
route: /blog/why-use-redis-channels/
```

## Verification

Confirm the source, asset paths and all consumers after a move. For SVGs, follow [blog-svg-diagrams](../../documentation/blog-svg-diagrams/SKILL.md). Use the [publishing checklist](../content-seo-publishing/SKILL.md) to register and verify the route. Check that the build includes the grouped assets.
