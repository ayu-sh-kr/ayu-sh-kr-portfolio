# Gemini 4 Live adds proactive video, and Varlock joins Cloudflare

The first thing you notice in a voice assistant is the pause after you speak. For the team building it, the first hurdle can be far less visible: getting the app to start in a new environment with the right service URLs and credentials.

Two announcements on December 2 address those different problems. Google introduced **Gemini 4 Live** and **Gemini 4 Live Translate** to shorten the wait for spoken responses and translations. Cloudflare announced that **Varlock** is joining its developer platform, bringing an open-source tool that lets teams check their app configuration before it runs.

## Google’s Gemini 4 Live speeds up voice and adds proactive video

In [Google’s launch results](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/), Gemini 4 Live started speaking in **0.39 seconds**, down from **over a second** for Gemini 3.8 Live. That measures the wait until the model starts talking. On a request that needs several external tools, Gemini can acknowledge the request while it continues the work. Developers can also raise the thinking level for more involved tasks.

The camera changes when the assistant can speak. With **proactive video**, it can respond to a change in the live feed without waiting for another question. Google points to Aira’s prototype for blind and low-vision users, which tests calling out new details as they appear. Developers can try the feature in Google AI Studio or through the Gemini Live API preview.

**Gemini 4 Live Translate** is a separate speech-to-speech model. Google says it nearly halves the initial wait for translation compared with the previous generation and supports more than 70 languages. Echo reduction helps keep the translated audio from feeding back into the microphone. The model is rolling out in Google Translate and Google Meet.

## Cloudflare brings in Varlock for environment variables and secrets

A missing API key can slip through a deploy if the only list of required settings is an outdated `.env.example`. [Varlock’s `.env.schema`](https://varlock.dev/guides/schema/) puts those rules in a file the team can commit. For example, the schema can require a valid service URL and declare that an API key must be present and treated as sensitive. A teammate or coding agent can read the rules without opening the vault that holds the key.

The schema also lets the app load secret values from supported vaults when it needs them. [Cloudflare says](https://blog.cloudflare.com/varlock-joins-cloudflare/) Varlock will stay **MIT-licensed and vendor-neutral**. The planned Secrets Store work will bring those ideas deeper into Cloudflare’s platform; the existing toolkit can be used today without waiting for that integration.

For a team shipping a live assistant, these are two separate checks: does the app start with the configuration it expects, and how long does a caller wait once it’s running? Varlock gives the team a way to check the first before deploy. Gemini Live gives it a new baseline to test for the second.
