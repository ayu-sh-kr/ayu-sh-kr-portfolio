# Mamba Meets Boston 2027 covers how to review AI-written code

At **Mamba Meets Boston**, two local developers will share what they’ve caught in pull requests written with AI assistants. The first talk looks at how reviewers decide whether to accept a change. After the break, the second covers tests that give the author feedback while the code is still fresh.

Hackmamba’s free, in-person meetup runs on **Tuesday, 19 January 2027, from 18:00 to 20:00 EST**. [Request a seat with Hackmamba](https://luma.com/mamba-meets-boston). The hosts approve registrations. As of 22 December 2026, the organiser has yet to announce the Boston venue, speaker names or individual talk times.

## What reviewers catch

One reason to close a pull request is easy to miss if you start by reading the code. Someone else has already submitted the fix.

In [a study of GitHub contributions](https://arxiv.org/html/2601.15195v1), Ramtin Ehsani and colleagues examined 600 unmerged pull requests submitted by coding agents. In **142 cases**, maintainers pointed to another pull request covering the same work.

A question worth taking to the first Q&A is how teams check for work already in progress before an assistant starts writing code.

## How quickly can a test expose a mistake?

The second talk covers testing tools and faster feedback. One way to check a test is to put a known bug back into the code and watch which test fails.

In [a refund example using seeitfail](/news/seeitfail-mutation-testing/), two tests caught unapproved and oversized refunds. Both still passed when the code returned 500 cents for an approved 499-cent refund.

The second Q&A leads into an open discussion. If you’ve had to send a change back after every check passed, that’s a good time to ask which test would have caught it earlier.
