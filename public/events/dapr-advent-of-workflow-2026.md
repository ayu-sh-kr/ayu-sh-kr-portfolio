# Dapr Advent of Workflow 2026

In Diagrid’s third Advent of Workflow challenge, a child’s place on the nice list comes down to a human decision. The **Nice List Terminal** can score the easy cases on its own. For everyone in the middle, it asks an operator to decide. The challenge is making sure the queue keeps moving when the operator steps away.

## Two runs of the Nice List Terminal

The [challenge brief](https://github.com/diagrid-labs/advent-of-workflow/issues/10) asks for two runs with the same record for a child named Bo. Sharing a sledge earns points, throwing a snowball costs points, and the final score puts Bo in the group that needs a human verdict. In the first run, the operator sends a verdict before the deadline. In the second, the deadline passes and the terminal gives Bo the benefit of the doubt.

Dapr Workflow keeps track of both the incoming message and the timer. Even a restart while the terminal is waiting has to preserve that deadline. The evidence for this challenge is a pair of screenshots from the Dapr Dev Dashboard. One shows the operator’s message arriving. The other shows the timer firing. Participants submit both outputs alongside the screenshots so the reviewer can check who made each decision.

## Challenge dates

Diagrid is publishing twelve self-paced challenges about rebuilding its fictional North Pole Station. Each brief is a GitHub issue. Participants can also [register with Diagrid](https://www.diagrid.io/advent-of-workflow) to receive each brief by email.

| Milestone | Date |
| --- | --- |
| First four challenges | 1, 3, 5 and 7 December 2026 |
| Remaining eight | Every other day from 9 to 23 December |
| Submission deadline | 3 January 2027 at 23:59 CET (4 January at 4:29 a.m. IST) |
| Results | 13 January 2027 |

## Submitting an entry

Participants can start with any published brief and run it locally on Dapr 1.19 or later. Each entry gets its own [leaderboard issue](https://github.com/diagrid-labs/advent-of-workflow-leaderboard), with the code and evidence from the run. Everyone who passes all twelve challenges earns the digital badge.
