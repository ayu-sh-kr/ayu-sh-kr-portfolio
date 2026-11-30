# Cryptographers form CIRG to coordinate disclosure of cryptographic breaks

A flaw in one app has a maintainer. A weakness in a cryptographic algorithm can leave certificate issuers, software vendors, and customers all needing to respond. Who do you tell first when the fix belongs to more than one team?

The [Cryptography Incident Review Group](https://cirg.org/), or **CIRG**, brings together 21 cryptographers to advise on that question. Its members include Stanford’s Dan Boneh, Johns Hopkins’ Matthew Green, and MIT’s Yael Tauman Kalai. They serve in a personal capacity. The group says it will review advances in cryptanalysis, advise researchers on disclosure, and help communicate findings to people who may need to act.

## From a research result to a coordinated response

A result can weaken an experimental scheme or make a simplified version of an algorithm easier to break. What operators need to know is whether it applies to the version and settings they use. In July, [Anthropic reported AI-assisted results](https://www.anthropic.com/research/discovering-cryptographic-weaknesses) on the experimental HAWK signature scheme and a reduced-round version of AES. Anthropic said neither result required changes to production software.

Steve Weis, an Anthropic engineer, shared CIRG’s site on November 29. As speculation about RSA spread, he [clarified that the group is independent of Anthropic](https://www.coindesk.com/tech/2026/11/29/top-cryptographers-form-review-group-as-rumors-swirl-over-ai-breakthroughs-in-encryption). As of November 30, CIRG’s [first statement](https://cirg.org/statements/1/) remains unpublished, and the group has not named a compromised algorithm.

## What teams can prepare now

[NIST’s crypto agility guidance](https://csrc.nist.gov/projects/crypto-agility) addresses the work on the other side of disclosure: knowing which systems rely on which algorithms and being able to swap them without taking a service down. If a signing algorithm needs replacing, issuing new keys is only part of the job. Every tool that verifies those signatures needs to recognise the replacement too. That is why the people who have to make the change need to hear about it early.
