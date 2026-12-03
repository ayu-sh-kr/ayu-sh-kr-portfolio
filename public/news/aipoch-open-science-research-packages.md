# AIPOCH Open-Science lets you trace a chart back to its data

You’re looking for a flat. A friend sends you a chart of average rents in your neighbourhood, and the figure looks low compared with the listings you’ve seen. Does that average include rooms in shared flats? It’s the first thing you’d want to know, and the screenshot gives you no way to check.

[AIPOCH Open-Science](https://github.com/aipoch/open-science) is an open-source desktop app researchers use to analyse data with an AI assistant. As they work, the app keeps track of which files they used, which calculations they ran and what each calculation produced. A researcher can share that history alongside the finished chart, so someone else can see how they arrived at the number.

## What went into the average?

Suppose the researcher first averaged all the rental listings, then asked the assistant to count only whole flats. Both charts might be labelled “Average monthly rent.” The difference is in the step that selected which listings to count.

The researcher can send a single [`.science` package](https://aipoch.com/blog/aipoch-open-science-research-packages) containing the listings, the request to exclude rooms and the calculation that produced the second chart. A colleague can open that record and follow the change. To try a different calculation, they can make a working copy and rerun it if they have the necessary data and software.

## Which version did someone check?

In a [test described by the Open-Science team](https://arxiv.org/abs/2610.17110), the authors saved an incorrect result, corrected it, reviewed the correction and then revised it again. When they opened the shared record in another project, the **review still pointed to the correction**. The later revision was visibly unreviewed.

The [December 2 release](https://github.com/aipoch/open-science/releases/tag/v1.4.1) makes that history easier to browse. Its Artifacts tab groups charts and tables under the step that produced them.

For someone deciding what they can afford, a room and a whole flat are two very different things. With the record behind the rent chart, you can see which listings counted toward the average. If someone forwards a revised chart next week, you can also tell whether the review you relied on still applies.
