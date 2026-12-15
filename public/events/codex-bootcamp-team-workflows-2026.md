# Codex Bootcamp 201: Team Workflows

One developer knows which tests to run, where the setup instructions live and how to tell when a change is ready. How does a teammate get Codex to follow the same process in a fresh checkout?

OpenAI Academy’s December edition of **Codex Bootcamp 201** took up that question in two live demos. **Lisa Preissler and Piyush Bhandari**, both Builder Enablement Leads at OpenAI, were the speakers for this intermediate session.

## Replay and slides

The original livestream ran on **Thursday, 10 December, from 18:00 to 19:00 GMT**. Sign in to OpenAI Academy to [watch the December recording](https://academy.openai.com/public/videos/december-10-codex-bootcamp-201-2026-12-11). The [session page](https://academy.openai.com/public/clubs/builders-etkn1/events/codex-bootcamp-201-team-workflows-d1w8vdodq7) also has the slide deck under *Event Slides*.

## What a team can share

**Repository instructions** give Codex the background it needs each time it opens a project. That includes where to find the tests and which commands run them. A **skill** packages the steps for a particular job so that another developer can ask Codex to repeat it.

That distinction matters when several projects use the same review process. A team can share the procedure for checking a change while each repository supplies its own build and test commands.

## Splitting the investigation and checking the result

The programme also covered **subagents**, which let Codex investigate separate parts of a problem in parallel. Each can return its findings for the main agent to bring together.

For longer jobs, [Goal Mode](https://developers.openai.com/cookbook/examples/codex/using_goals_in_codex) gives Codex an outcome to work towards. The team still needs a way to recognise success. For a bug fix, a test that reproduces the failure and then passes after the change gives the next reviewer a way to check the result independently.
