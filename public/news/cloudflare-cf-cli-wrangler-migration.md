# Cloudflare cf CLI 1.0: what changes for Wrangler?

A CI job builds a Worker for staging. A later job uploads that same build, but its environment points to production. With **Cloudflare CLI (`cf`) 1.0**, the deploy stops when those account IDs disagree. That check is a good place to start if you already deploy with Wrangler: changing the CLI also changes what your build hands to the deploy job.

Cloudflare made `cf` generally available on **December 8, 2026** and now recommends it as the default CLI. It covers the wider Cloudflare API, including DNS and storage, while Wrangler can still build Workers. For an existing project, using `cf` to manage an account and migrating the Worker are separate decisions.

## What changes in an existing project?

| If you need to… | What to do |
| --- | --- |
| Manage DNS, zones or other account resources | Use `cf` alongside your existing Wrangler project. It has its own interactive sign-in; both CLIs read the same API-token and account variables in CI. |
| Keep an existing `wrangler.jsonc` or `wrangler.toml` | Keep `wrangler dev` and `wrangler deploy`. In CI, `cf deploy` stops if it finds an unmigrated Wrangler config and cannot prompt. |
| Move the Worker to `cf` | Run `cf migrate` on a branch and review the generated `cloudflare.config.ts`. A migrated project can use the Cloudflare Vite plugin or still use Wrangler underneath. |

The TypeScript config describes the Worker and what it uses: bindings give it access to resources such as a database or queue, and triggers tell Cloudflare when to run it. On the Vite path, `cf` 1.0 requires version 2.0 or later of the Cloudflare Vite plugin. Cloudflare's [Wrangler migration guide](https://developers.cloudflare.com/cf/wrangler/migrate/) shows what the converter handles and what you need to review.

## Why the same build can refuse to deploy

`cf build` produces the bundle and deployment settings. When the project declares an `accountId`, that ID is recorded in the build output. `cf deploy --prebuilt` reads that output rather than building again. If the deploy job supplies a different `CLOUDFLARE_ACCOUNT_ID`, the CLI rejects the mismatch before sending a deploy request.

I tested this in a disposable Worker with `cf` 1.0.0 and the Cloudflare Vite plugin 2.0.0. The build succeeded with one placeholder account ID in the project config. I then ran the deploy command with a different placeholder ID and no Cloudflare credentials:

```sh
cf build
CLOUDFLARE_ACCOUNT_ID=22222222222222222222222222222222 cf deploy --prebuilt
```

The second command exited with status **1** and printed both IDs. No Worker was uploaded. If the build targeted the right account, fix the deploy job's environment. If the build targeted the wrong one, correct the project config and rebuild. Changing only the deploy variable does not retarget the artifact.

## What to check in CI before switching

Review scripts that parse output or pass old flags. The API commands write JSON to stdout and put prompts and progress on stderr. That makes piping a response into `jq` straightforward, but it does not make every Wrangler command a drop-in replacement. For example, the old beta command `cf dns records batch` is now `cf dns records bulk-apply`. The [1.0 release notes](https://developers.cloudflare.com/changelog/post/2026-12-08-general-availability/) list the renames and minimum versions.

If Wrangler already deploys your Worker reliably, start by using `cf` for account work. When you move the deployment itself, verify that the build and deploy jobs agree on the account before you switch production over. The benefit of the new guard is that a mismatched pipeline fails with an actionable error before it uploads anything.

Related: [How Cloudflare Artifacts handles Git repositories for AI agents](/news/cloudflare-artifacts-next-git-platform/).

## Sources

- [Cloudflare CLI 1.0 release notes](https://developers.cloudflare.com/changelog/post/2026-12-08-general-availability/)
- [Cloudflare's guide to using cf alongside Wrangler](https://developers.cloudflare.com/cf/wrangler/)
- [Cloudflare's September beta announcement](https://blog.cloudflare.com/cloudflare-cf-cli-launch/)
