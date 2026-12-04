# Chrome sets a P-256 certificate deadline as GitHub previews SHA-256 repositories

A routine certificate renewal and a new Git repository now bring two different cryptography decisions into view. On December 3, Google announced a deadline for websites whose HTTPS certificates rely on certain certificate authorities. The same day, GitHub opened a public preview that lets developers choose a stronger hash for new repositories.

## Chrome plans to stop trusting P-256 certificate authorities

When you open a site over HTTPS, Chrome checks a chain of certificates to confirm that you reached the right site. Each link leads back to a certificate authority (CA) the browser trusts. [Google says Chrome intends to stop trusting CA keys that use ECDSA P-256](https://blog.google/security/keeping-https-connections-safe-in-chrome/) on **March 15, 2027**. Chrome plans to show a full-page warning for sites whose certificates still chain to one of those keys.

The deadline concerns **the CA’s key**, so a site’s own key can use a different algorithm and still rely on an affected chain. If your hosting provider or CDN handles HTTPS, it can tell you which chain visitors see and when a replacement will be available.

> **Note:** HTTPS uses certificates to verify the site’s identity. For the separate step of agreeing on the keys that encrypt traffic, Google recommends **hybrid ML-KEM**.

## GitHub lets new repositories use SHA-256

[GitHub’s public preview](https://blog.github.com/changelog/2026-12-03-sha-256-git-repositories-are-now-in-public-preview/) makes SHA-256 available when creating a repository on GitHub.com or GitHub Enterprise Cloud with data residency. Git uses hashes to identify commits and other objects, and SHA-256 gives it a stronger alternative to SHA-1, which has known collision weaknesses. Git has supported SHA-256 repositories since version 2.30; GitHub is now offering to host them.

The hash is set when the repository is created, and existing repositories stay on SHA-1. For a team trying the preview, the first difference may show up in a build or release script: **SHA-256 commit IDs are 64 characters long**, compared with 40 for SHA-1.

## Two changes on different timelines

The [December 3 roundup](/news/cursor-grok-build-openai-claude-aws/) covered the call to move faster on post-quantum cryptography. Chrome’s March deadline gives website operators a concrete place to start: the certificate chain their site serves today. GitHub is tackling the older problem of SHA-1 collisions, and the preview gives teams room to try SHA-256 as they set up new projects.
