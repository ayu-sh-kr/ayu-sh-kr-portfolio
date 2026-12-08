# Dapr Advent of Workflow 2026

An approval can arrive hours after a service asked for it. The process that sent the request may have restarted in between, but the approval still needs to land on the right job. Diagrid’s **Advent of Workflow** turns that kind of problem into twelve small builds for Dapr Workflow. Each exercise gives you a behaviour to demonstrate in a running application.

## Challenge drops and submission deadline

The [Diagrid programme](https://www.diagrid.io/advent-of-workflow) is free, online and self-paced. New briefs appear as GitHub issues on alternate days. Diagrid publishes calendar dates for the drops; the final submission deadline has a specific time.

| Milestone | Organiser schedule | India time |
| --- | --- | --- |
| First four exercises | 1, 3, 5 and 7 December | Work through them at your own pace |
| Next drops | 9, 11, 13, 15, 17, 19, 21 and 23 December | Check the challenge repository on each date |
| Submissions close | Sun 3 Jan, 23:59 CET | Mon 4 Jan, 4:29 a.m. IST |
| Results | Wed 13 Jan | Date published; no time listed |

## Where to start

**If your workflow waits for someone:** [The Nice List Terminal](https://github.com/diagrid-labs/advent-of-workflow/issues/10) is built around an external verdict and a durable timer. An external event delivers the verdict to the running workflow; the timer gives it a way to move on if nobody replies. Run both paths so the dashboard shows which event decided the outcome.

**If you want to practise recovery:** Keep the approval example small enough to run twice. On the second run, restart the worker while it is waiting, then send the verdict. Compare the workflow history with the first run. This is a useful follow-on experiment for the [Diagrid and AWS webinar on durable execution](/events/diagrid-aws-durable-execution-agents-2026/).

## Who runs it and how to submit

Diagrid publishes the briefs and reviews entries. There is no live speaker schedule. You can use open-source Dapr 1.19 or later and the Dapr Dev Dashboard on your own machine. A hosted Diagrid account is optional. For each entry, open one issue in the leaderboard repository with a link to the code and a screenshot of the run. You can still start late; a digital badge is awarded for passing all twelve exercises.

The useful result is a workflow history you can show a teammate. They should be able to tell what the job was waiting for, what arrived and why it moved on.
