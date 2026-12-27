# Freenet 1.0 moves decentralized web apps out of alpha

[Freenet 1.0](https://freenet.org/about/news/freenet-1-0/), announced by founder Ian Clarke on 25 December, marks the end of alpha for a platform that hosts interactive web applications across its users' computers. Instead of deploying a backend to a central server, developers publish application code and shared state to the network.

The [release notes](https://github.com/freenet/freenet-core/releases/tag/v1.0.0) say that 1.0 contains the same code as the previous release. What changes is the project's **backward-compatibility commitment** for application contracts and delegates after a year of live operation.

Clarke points to more than **180 apps and sites** in the [Atlas directory](https://atlas.freenet.org/), including River for group chat, community forums, games and publications.

## How Freenet hosts web apps without a central server

Freenet's Rust node combines a distributed hash table with a WebAssembly runtime. Its [architecture](https://freenet.org/whitepaper/) divides applications into three parts:

- **Contracts** define shared state, validate changes and reconcile replicas.
- **Delegates** run locally, handling operations such as signing with private keys.
- **Web interfaces** use familiar HTML, CSS and JavaScript to communicate with the local node over WebSockets.

Peers replicate contracts based on their location in the network, with subscriptions drawing more peers into the hosting mesh as interest grows. Each peer can validate updates independently; the application defines how valid changes merge toward a common state, even when updates arrive out of order or more than once.

![Four peer computers replicate an accepted update without a central application server.](/news/assets/freenet-1-0-decentralized-web-apps/peer-state-sync.svg)

The distinction from [IPFS](https://docs.ipfs.tech/concepts/ipns/) is that Freenet couples mutable application state with executable validation and merge rules. Unlike [Matrix](https://matrix.org/docs/matrix-concepts/rooms_and_events/), it does not depend on federated homeservers. Applications must implement their own reconciliation logic, without a blockchain or global consensus protocol. A collaborative editor like [Paraph](/news/paraph-self-hosted-markdown-editor/) also reconciles concurrent edits, but runs a stateful server; Freenet distributes that responsibility across peers.

## What developers are asking

In the [Reddit launch discussion](https://www.reddit.com/r/programming/comments/1ytfpw6/announcing_freenet_10/), a developer asked what stops a modified client from submitting invalid messages. Clarke pointed to [River](https://github.com/freenet/river), whose room contracts check membership and message signatures. Room-level bans are also enforced by contract rules.

The [Hacker News discussion](https://news.ycombinator.com/item?id=51052051) raised another practical question: whether enough users will contribute storage and bandwidth to sustain a network without financial incentives. Freenet relies on voluntary participation, making availability for less popular applications an open question.

There was also confusion about the name. Today's Freenet grew out of the Locutus project; the original, privacy-oriented Freenet continues as [Hyphanet](https://www.hyphanet.org/freenet-renamed-to-hyphanet.html). The new network focuses on distributing services and [does not promise network-level anonymity](https://freenet.org/about/faq/). Applications can implement their own privacy protections.

## How ready is it for real-time applications?

In tests reported with 1.0, small updates generally propagated within seconds, but roughly **one in 40 took six to eight minutes**. Changes of a few megabytes typically arrived within two minutes, though some took much longer. Changes near the 50 MB limit could take an hour or more. This makes keeping frequently updated state small an important design consideration.

Freenet is available on Windows, macOS and Linux, with ready-made [contract bindings](https://freenet.org/build/manual/contract-abi/) for Rust. Developers can follow the [quickstart](https://freenet.org/quickstart/) or explore River through the [hosted demo](https://freenet.org/try/).

The compatibility commitment gives developers a more stable foundation. Whether Freenet can reliably host responsive applications at wider scale will depend on how well its peer-operated network handles real-world demand.
