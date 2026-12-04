# Chrome sets a P-256 certificate deadline as GitHub previews SHA-256 repositories

A routine certificate renewal and a new Git repository now bring two different cryptography decisions into view. On December 3, Google announced a deadline for websites whose HTTPS certificates rely on certain certificate authorities. The same day, GitHub opened a public preview that lets developers choose a stronger hash for new repositories.

## Chrome plans to stop trusting P-256 certificate authorities

When you open a site over HTTPS, Chrome checks a chain of certificates to confirm that you reached the right site. Each link leads back to a certificate authority (CA) the browser trusts. [Google says Chrome intends to stop trusting CA keys that use ECDSA P-256](https://blog.google/security/keeping-https-connections-safe-in-chrome/) on **March 15, 2027**. Chrome plans to show a full-page warning for sites whose certificates still chain to one of those keys.

The deadline applies to **CA keys in the chain**. A website can use a different algorithm for its own key and still be affected if a CA in its chain uses P-256. If a hosting provider or CDN terminates HTTPS for you, ask it which chain it serves and when it will replace any affected certificates.

> **Note:** Google also recommends hybrid ML-KEM for establishing the keys that encrypt a connection. That protects a different part of HTTPS. It does not replace the certificate chain Chrome checks to verify the site’s identity.

## GitHub lets new repositories use SHA-256

[GitHub’s public preview](https://blog.github.com/changelog/2026-12-03-sha-256-git-repositories-are-now-in-public-preview/) makes SHA-256 available when creating a repository on GitHub.com or GitHub Enterprise Cloud with data residency. Git uses hashes to identify commits and other objects, and SHA-256 gives it a stronger alternative to SHA-1, which has known collision weaknesses. Git has supported SHA-256 repositories since version 2.30; GitHub is now offering to host them.

Existing repositories stay on SHA-1, and GitHub doesn’t let you switch a repository’s hash after creation. The compatibility check is straightforward: **SHA-256 IDs have 64 hexadecimal characters instead of 40**. Before using the preview, check whether your CI scripts, webhook consumers or release tooling assume the shorter length.

## What to check first

Chrome’s deadline comes amid the [push to accelerate post-quantum migration](/news/cursor-grok-build-openai-claude-aws/). GitHub’s preview addresses the older problem of SHA-1 collisions. If you maintain a public site, check the certificate chain first: the March deadline can affect visitors even if you make no changes. If you’re starting a new repository, use the preview to test whether your tooling can handle both ID lengths.
