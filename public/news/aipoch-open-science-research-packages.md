# AIPOCH Open-Science lets you trace a chart back to its data

A chart can show that one neighbourhood warmed faster than another. The image alone won’t tell you which weather stations were included, how missing readings were handled, or whether the latest version is the one someone reviewed. Those details usually live in separate files.

[AIPOCH Open-Science](https://github.com/aipoch/open-science), an open-source research workspace where AI agents can run Python and R notebooks, lets researchers send the record behind a result in a **`.science` package**. Version 1.4.1, released December 2, makes the outputs easier to find with a new Artifacts tab.

## What travels in a .science package

A [research package](https://aipoch.com/blog/aipoch-open-science-research-packages) can include selected conversation branches, file versions, notebook runs, and review records. For the temperature chart, that could mean the station data, the notebook cell that produced the figure, and the discussion explaining why a station was dropped. The recipient imports the package as a **read-only record** and can fork it into a separate session to try another approach.

The useful detail is **which version a review applies to**. In the [project’s preprint](https://arxiv.org/abs/2610.17110), the authors exported a session with an incorrect result, a reviewed correction, and a later unreviewed revision. Both the full and partial imports kept those states separate. If the temperature chart changes again after review, the earlier check still belongs to the older figure.

> **Inspecting and rerunning are different jobs.** An imported record shows what was captured and shared. Rerunning the analysis still needs the inputs, dependencies, and access it used.

## What Open-Science 1.4.1 adds

The **Artifacts** tab groups a session’s files, charts, and tables under the conversation turns that produced them. That gives the researcher a place to find the chart and the outputs around it before deciding what to share. The release also adds package import and forking to the command line and MCP, so the handoff can start outside the desktop interface.

A well-documented folder can already answer where a figure came from. Open-Science saves the work of piecing those links together after the fact. Send the chart when someone only needs to see the result. When they need to check why it changed, send the record behind it too.
