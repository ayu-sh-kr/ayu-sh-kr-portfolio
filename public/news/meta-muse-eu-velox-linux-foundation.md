# Meta brings Muse to the EU and contributes Velox to the Linux Foundation

Asking a chat app to find a train is straightforward. Asking it to check your calendar, compare routes and leave the booking ready for you means giving it access to other services, then deciding where it should stop. **Muse**, Meta’s personal AI agent, is designed for that second kind of request. Meta opened it to adults in the EU on December 7.

That same day, the Linux Foundation announced a separate Meta contribution: **Velox**, a C++ library that runs the operations behind queries in data systems such as Presto. Muse changes who can use a consumer product; the Velox move changes where an existing open-source project will be governed.

## How Muse works across apps in the EU

Muse is available on iOS, Android and the web at [muse.ai](https://muse.ai/), with WhatsApp as another way to talk to the same agent. The core service is free, with paid plans for higher usage. Meta had already introduced Muse in the UK in November.

A **connector** lets Muse use an account you choose to link, such as email or a calendar. The EU rollout pairs familiar global services with local providers. For some services, Meta describes direct account connections; for others, it is working with partners to make their sites easier for Muse to use through a browser. That distinction also matters in [browser automation tools for developers](/news/pomerado-browser-automation-reusable-mcp-tools/): a direct integration and a browser workflow give an agent different ways to get the same task done.

For the train trip, that means the agent could check the time against a connected calendar and look for routes. Meta says Muse can keep working after you close the app and will ask before consequential actions such as sending an email or making a purchase. The practical question for EU users is which services work in their market and what access each one needs. Connecting a calendar is different from giving an agent permission to send something.

On December 16, Meta added [Muse Image 2 and Muse Video 2](/news/ai-model-launches-gemini-live-duplex-muse-hydra/) to the app. A still image can now serve as the starting point for a video clip with synchronized dialogue and sound effects.

## What Velox does after a query is planned

Say a retailer wants to know how many orders it received this month in each country. A query engine decides which table to scan, which dates to keep and how to group the rows. The execution layer then has to do the work: read the relevant data, apply the filter and count the orders in each group.

Velox provides reusable building blocks for that second part. The host system decides on the plan and coordinates the query. Velox turns its part of the plan into a pipeline of operations. One detail in the [operator documentation](https://velox-lib.io/docs/develop/operators.html) shows why teams reuse it: when a filter is followed by a step that selects or computes columns, Velox can combine them into a single operator. In the orders example, that can mean discarding older rows and passing just the country column along to the counting step.

![Isometric view of Velox receiving a host query plan, scanning batches of orders, keeping this month’s country values and returning counts grouped by country.](/news/assets/meta-muse-eu-velox-linux-foundation/velox-query-execution.svg)

There is already production use to build on. IBM says Velox powers Presto C++ in watsonx.data, and Microsoft uses it in Fabric’s native execution engine. Meta contributed the existing project to the Linux Foundation, which announced plans for a dedicated **Velox Foundation**. The governance move gives companies that already depend on the library a shared place to maintain it.

## What changes in practice

For someone using Muse to plan a trip, the test is whether it can use the right services and bring the decision back before booking. For a data team adopting Velox, the question is which pieces of query execution it can share while keeping its own planner and product. One announcement widens access to an agent; the other gives the teams behind several query engines a common home for code they already share.

## Sources

- [Meta’s Muse EU rollout and connector details](https://about.fb.com/news/2026/12/meet-muse-your-personal-ai-agent-now-in-the-eu/)
- [Meta’s earlier Muse rollout in the UK](https://about.fb.com/news/2026/11/introducing-muse-in-the-uk-a-personal-ai-agent-you-control/)
- [Linux Foundation announcement and industry adoption examples](https://www.linuxfoundation.org/press/linux-foundation-announces-intent-to-launch-velox-foundation)
- [Velox execution engine and source code](https://github.com/velox-foundation/velox)
