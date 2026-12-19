# GitHub Copilot App Hands-On: Canvases and Automations

A pull request can pass every automated check and still have a reviewer waiting for a change. In Microsoft Reactor’s **Canvases and Automations** workshop, developers will use the GitHub Copilot app to track a feature as they build it, then set up a daily report that flags what’s holding up each pull request.

Microsoft’s **Julia Muiruri** and **Marlene Mhangami** lead the English-language livestream on **Thursday, 14 January 2027, from 09:00 to 10:30 UTC**. [Register on Microsoft Reactor](https://developer.microsoft.com/en-us/reactor/events/27932/) with a Microsoft account or an email address.

## Prepare the Book App

To follow along, fork the [course repository](https://github.com/github/copilot-app-for-beginners) and open your fork in the GitHub Copilot app. GitHub’s exercises use Git, Node.js LTS and the GitHub CLI. Sign in with a Copilot plan or connect your own model provider.

In the app, open **Pull requests** and select **Authored by me**. If the list is empty, follow [GitHub’s setup guide](https://awesome-copilot.github.com/learning-hub/app-for-beginners/00-setup/) to enable Actions and run the setup script. It creates practice pull requests for the report to inspect, including one with a deliberately failing check.

This session covers chapters six and seven of the course. The [12 January workshop](/events/microsoft-reactor-copilot-sessions-pull-requests-2027/) takes a Book App fix through review. The [13 January workshop](/events/microsoft-reactor-copilot-skills-agents-mcp-2027/) covers reusable review instructions and the tools an agent can access.

## From a feature plan to a daily report

The [canvas exercise](https://awesome-copilot.github.com/learning-hub/app-for-beginners/06-canvases/) adds a **Clear filters** button to the Book App. The shared canvas keeps the plan, code changes and browser checks together. A teammate can see whether the button resets the search, genre and reading status without scrolling through the conversation.

The [automation exercise](https://awesome-copilot.github.com/learning-hub/app-for-beginners/07-automations/) starts with a manual run. The read-only report lists failing checks, unresolved comments and the next step for each pull request. Once you’ve checked the results, you can schedule it for the morning.

A local run needs your computer awake and the Copilot app open at the scheduled time. The workshop also covers cloud runs and triggers such as a new pull request.
