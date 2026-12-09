# DevFest Ahlen 2026

At DevFest Ahlen, the app built on stage has a job later that evening: it will register teams, time rounds and keep score for a cup-stacking tournament. Anna Muzykina will build and deploy it in front of the room. The tournament gives the workshop a useful test. People who didn’t write the app will need to open it on their phones and use it while the rounds are running.

## Saturday at the Schuhfabrik

| Ahlen (CET), Sat 12 Dec | India (IST) | Selected sessions |
| --- | --- | --- |
| 16:00 | 20:30 | Arrival and registration |
| 17:00 | 21:30 | Hands-on Gemini session in the breakout rooms |
| 18:15 | 22:45 | Anna Muzykina builds and deploys the CupStack app |
| 19:15 | 23:45 | Muzykina walks through Proofa’s production architecture |
| 19:30 | 00:00, Sun 13 Dec | Cup-stacking tournament using the live scoreboard |

## What to watch in the build

The Flutter app ties together two different tasks. Team names, round times and scores go through a Serverpod 4 backend with PostgreSQL. Gemini’s visual model is used for the optional phone-camera coach, which looks at how the cups are stacked. Watch which work stays with the ordinary application code and which work goes to the model. That distinction is more useful for your own build than the tournament itself.

The 17:00 breakout is the part to join if you want to work through a Gemini exercise at your own pace. The evening workshop is a stage demo, followed by a separate look at how Muzykina’s team uses Flutter and Serverpod in Proofa. If you’re choosing just one slot, arrive before 18:15 to see how the scoreboard comes together before it’s used.

The event is in person at Initiative Bürgerzentrum Schuhfabrik in Ahlen. Bring a laptop for the hands-on block, and use [GDG Ahlen’s agenda and RSVP](https://gdg.community.dev/events/details/google-gdg-ahlen-presents-devfest-ahlen-2026-the-ai-agentic-era/) to check availability.
