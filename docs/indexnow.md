# IndexNow for the portfolio

The site uses `https://www.ayu-sh-kr.com` as the canonical host. The apex redirects to it. `BingSiteAuth.xml` verifies a Bing Webmaster Tools property; it does not authorize or send IndexNow notifications.

## Set up once

1. Generate a token with `openssl rand -hex 24`. Put the same value in the Vercel project's **Production** environment and the GitHub repository's **Actions secrets**, both named `INDEXNOW_KEY`. Do not commit the value. The verification file's name and body are necessarily public on the canonical host.
2. Deploy the default branch through Vercel's Git integration. The production SSG build adds the key file at the root of the deployment and a separate commit marker. Neither file is emitted on previews or when no key is configured.
3. Open **Actions → Notify IndexNow**. After a production deployment that changes an article, inspect the run. To test setup separately, run it manually on `main` with one genuinely new or recently revised canonical sitemap URL. The manually selected commit must be deployed to the canonical host. Look for HTTP 200, or HTTP 202 while key validation is pending. Review IndexNow reports for activity under the matching `https://www.ayu-sh-kr.com` site in Bing Webmaster Tools. HTTP 200 is receipt, not an indexing promise.

Automatic notifications cover new and retired sitemap URLs, changes to sitemap `lastmod`, and tracked Markdown changes for existing news, blog, event, or showcase pages. Update `lastmod` when substantive work lives outside Markdown (for example, editorial metadata or a replacement illustration). Do not use this for CSS-only changes, preview URLs, unchanged pages, or full-sitemap resubmission. The deployment workflow compares the deployed commit to its first parent (including an entire merged pull request). If several production deploys are skipped or a deployment is rolled back outside Git, use the manual action for the affected live pages after the repair.

If the deployment marker names a different SHA, don't send from that workflow run: the expected build is not what the canonical host currently serves. HTTP 403 usually means key verification failed, 422 means the submission is not valid for the stated host, and 429 means too many requests. See the [IndexNow protocol documentation](https://www.indexnow.org/documentation) and [Vercel's deployment event documentation](https://vercel.com/docs/git/vercel-for-github).
