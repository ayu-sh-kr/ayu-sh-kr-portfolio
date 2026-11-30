# Cryptographers form CIRG as Anthropic research draws attention

The [Cryptography Incident Review Group](https://cirg.org/), or **CIRG**, brings together 21 cryptographers to advise on how to disclose weaknesses in cryptographic algorithms and notify the people affected. The group surfaced as researchers were discussing a forthcoming result. The question for anyone running software that depends on those algorithms is what applies to the systems they use today.

## What the workshop agenda shows

MIT hosted the invitation-only [Lattice Frontier Workshop](https://latticefrontier.org/#program) on November 16–17. It included a panel on responsible disclosure with two NIST researchers. A [November 29 edit to the public agenda](https://github.com/zkpstandard/latticefrontier/commit/fc671dd0f4bb6ebe8156477cb852e426be9b2fe3) renamed the November 17 noon panel from “Understanding the Anthropic results” to “Discussion.” The edit shows what was scheduled, but does not tell us what was presented.

That distinction matters because the agenda change surfaced alongside two separate developments. On November 27, computer scientist [Scott Aaronson](https://scottaaronson.blog/?p=10387) said he was aware of a forthcoming theoretical advance that posed no immediate danger to deployed systems. On November 30, cryptographer [Nadim Kobeissi](https://x.com/kaepora/status/2127356379153211694) said he had seen an unpublished Anthropic result, that it appeared to have been found by prompting Claude, and that it did **not concern RSA**. Anthropic has yet to publish the finding.

## What CIRG changes for operators

Several workshop participants also appear on CIRG’s roster, including Dan Boneh and Matthew Green. Anthropic engineer Steve Weis, who shared the group’s site on November 29, [said it is independent of the company](https://www.coindesk.com/tech/2026/11/29/top-cryptographers-form-review-group-as-rumors-swirl-over-ai-breakthroughs-in-encryption). CIRG’s [first statement](https://cirg.org/statements/1/) is still unpublished, so it is unclear whether it concerns the result Kobeissi described.

A signing algorithm can sit behind software updates, certificates, and other systems run by different teams. If a published finding affects the version they use, issuing fresh keys is only part of the response. The people who verify those signatures need time to support a replacement too. CIRG’s role is to help get the finding to those people so they can plan the change together.
