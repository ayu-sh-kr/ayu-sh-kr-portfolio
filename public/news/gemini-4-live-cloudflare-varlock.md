# Gemini 4 Live adds proactive video, and Varlock joins Cloudflare

## Gemini 4 Live can speak up when the camera view changes

A cloth falls to the floor. In [a demo of Aira’s prototype](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/#:~:text=Aira%27s%20proactive%20video%20prototype), the assistant spots it and speaks up without anyone asking where it went. Aira, whose app connects blind and low-vision users with human visual interpreters, is testing the feature alongside its interpreters. It uses **proactive video**, a new option in Gemini 4 Live that lets the model respond when something changes on camera. Developers can try it in [Google AI Studio](https://aistudio.google.com/live?model=gemini-4-live) or through the [Gemini Live API](https://ai.google.dev/gemini-api/docs/live-api) preview.

Gemini also answers sooner when someone does ask a question. In [Google’s launch results](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/), Gemini 4 Live started speaking in **0.39 seconds**, down from over a second for Gemini 3.8 Live. If a caller asks about an order, for example, the assistant can acknowledge the question while it looks up the details. Developers can also give the model more time to think through a complex request.

**Gemini 4 Live Translate** handles conversations between people speaking different languages. Google says the wait for the first translated words fell from over three seconds to under two. Echo reduction helps keep the model from translating its own voice when someone listens on speaker. The rollout brings faster translation to more than 70 languages in the Google Translate app and to [speech translation in Google Meet](https://support.google.com/meet/answer/16221730) for eligible subscribers.

## Cloudflare brings in Varlock for environment variables and secrets

A missing API key can slip through a deploy if the only list of required settings is an outdated `.env.example`. [Varlock’s `.env.schema`](https://varlock.dev/guides/schema/) puts those rules in a file the team can commit. For example, the schema can require a valid service URL and declare that an API key must be present and treated as sensitive. A teammate or coding agent can read the rules without opening the vault that holds the key.

The schema also lets the app load secret values from supported vaults when it needs them. [Cloudflare says](https://blog.cloudflare.com/varlock-joins-cloudflare/) Varlock will stay **MIT-licensed and vendor-neutral**, so teams can keep using it with their current providers. The team had planned to build a hosted version of Varlock. Its next project is Cloudflare’s own Secrets Store.
