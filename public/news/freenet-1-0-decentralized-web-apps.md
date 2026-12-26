# Freenet 1.0 moves decentralized web apps out of alpha

[Freenet 1.0](https://freenet.org/about/news/freenet-1-0/), announced by founder Ian Clarke on 25 December, marks the end of the alpha stage for a different kind of web hosting. Rather than deploying a backend to a server, developers deploy application code and shared data to a network maintained by the computers of its users.

The [v1.0.0 release notes](https://github.com/freenet/freenet-core/releases/tag/v1.0.0) make an important distinction: the code is identical to 0.2.181, which had been running on the network since the previous day. The milestone is a **commitment to backward compatibility** with deployed application contracts as the platform evolves. A year of live operation preceded it.

The project's examples include River for group chat, Fora for forums, FreeChess, a collaborative pixel canvas and independent publications. Clarke says more than **180 apps and sites** are listed in the [Atlas directory](https://atlas.freenet.org/). That is a catalogue of what people have built, not a measure of active users.

## How Freenet hosts web apps without a central server

The Rust-based Freenet node combines a distributed hash table (DHT) with a WebAssembly runtime. Its [whitepaper](https://freenet.org/whitepaper/) describes three building blocks for an application:

- **Contracts** define shared state, which changes are valid and how replicas reconcile updates. The contract's identifier is derived from its compiled code and parameters.
- **Delegates** run locally on a user's device. They handle private keys, signing and other operations that should stay outside the replicated state.
- **User interfaces** are ordinary web apps. A browser can obtain the HTML, CSS and JavaScript from a contract and talk to the local node over a WebSocket API.

A contract has a logical location on a ring of peers. Nodes near that location replicate it, while subscriptions can extend its hosting mesh toward interested users. An application's hosting capacity can grow as demand draws more peers into that mesh. Each node has its own resource limits, so availability still depends on enough peers retaining and serving the data.

![Four peer computers host the same contract. An accepted state update passes between them, and each replica incorporates the same change without a central application server.](/news/assets/freenet-1-0-decentralized-web-apps/peer-state-sync.svg)

*Illustration: state replication within a co-hosting mesh, rather than the network’s logical routing ring.*

In a conventional architecture, the backend validates each request before writing to a database. Freenet moves the rules for updating shared state into the contract itself, so peers need the same contract code rather than access to a server controlled by the app's creator.

## Who validates messages when there is no backend?

A developer in the [r/programming launch discussion](https://www.reddit.com/r/programming/comments/1ytfpw6/announcing_freenet_10/) asked how the network prevents a modified client from submitting invalid data. Clarke pointed to [River](https://github.com/freenet/river), where the room contract checks that messages come from valid members and carry the required signatures. Every honest peer hosting that contract can reject a forged update, even if the sender has modified their client.

Peers do not need to agree on a single global order for every message. The [contract interface](https://freenet.org/build/manual/contract-interface/) asks developers to define validation and three reconciliation operations: summarizing a replica's state, computing differences against another replica's summary and applying the resulting delta. Valid updates should converge even if they arrive out of order or are delivered more than once, a principle familiar from conflict-free replicated data types (CRDTs).

This changes what developers are responsible for. A [self-hosted collaborative editor like Paraph](/news/paraph-self-hosted-markdown-editor/) uses CRDTs for concurrent edits but still runs a stateful server. On Freenet, developers must also ensure that the application's own merge rules work across independently operated peers. The network handles discovery, routing and replication. It does not automatically make a poorly designed contract converge.

## Freenet vs IPFS, Matrix and the original Freenet

The aim is broader than file distribution or federation. The following approaches overlap, but operate on different parts of the hosting problem.

<div class="dependency-table" role="region" aria-label="Decentralized application and networking approaches" tabindex="0">

| System | What the network provides |
| :--- | :--- |
| Freenet 1.0 | Shared, mutable application state with programmable validation and merging |
| [IPFS + IPNS](https://docs.ipfs.tech/concepts/ipns/) | Content-addressed data with mutable names pointing to new content versions |
| [Matrix](https://matrix.org/docs/matrix-concepts/rooms_and_events/) | Rooms and events synchronized between independent homeservers |
| [Hyphanet](https://www.hyphanet.org/) | Privacy-oriented distributed publishing and retrieval |

</div>

The name has caused confusion in the [Hacker News discussion](https://news.ycombinator.com/item?id=51052051) and on Reddit. The original Freenet began in 1999 as an anonymous information store. In 2019 Clarke started a new implementation called Locutus; in 2023 it took the Freenet name and the original maintainers continued their project as Hyphanet. Both projects describe the separation in their own accounts ([Freenet's FAQ](https://freenet.org/about/faq/), [Hyphanet's announcement](https://www.hyphanet.org/freenet-renamed-to-hyphanet.html)). The renaming was disputed, and 1.0's compatibility promise applies to the new network, not the older implementation.

Freenet also has no blockchain, cryptocurrency or global consensus protocol. Unlike systems that require everyone to agree on one transaction history, each contract reconciles its own replicated state. In the Hacker News discussion ([archived comments](https://midorreal.com/radar/item/51052051)), readers questioned whether enough people would contribute network resources without an incentive to run nodes. Clarke argued that the system needs sufficient voluntary resource contribution, rather than a token economy. For less popular contracts, that leaves an important question about availability.

## What the community wants answered

The launch conversation also exposed wider questions about trust. People on Reddit asked how a peer-to-peer system could moderate harmful content, how operators could assess the risks of carrying others' data and how it would resist disposable accounts and bots.

Clarke explained that River already supports room-level moderation, including bans enforced by contract rules. The project is also developing [Ghost Keys](https://freenet.org/about/faq/#how-does-freenet-handle-harmful-content), a way to establish private reputations while attaching a cost to creating large numbers of identities. It is not a universal moderation layer: different apps can choose their own rules, and the wider problem of trust in a shared network remains open.

Anonymity was another point of debate. The new Freenet does **not provide network-level anonymity guarantees**. Its purpose is to distribute the services themselves, rather than to hide the connection to a service in the manner of Tor. Applications may implement their own privacy protections.

## How ready is Freenet for real-time applications?

The 1.0 release notes provide a useful look at the current network. Small state changes, such as chat messages, generally arrive within seconds in the project's tests, though roughly one in 40 arrived six to eight minutes later. Changes of a few megabytes generally arrive within two minutes but can take much longer, and updates approaching the current 50 MB maximum can take an hour or more.

For interactive software, keeping frequently updated state small is a practical design constraint. A separate issue raised in the community concerns developer language support. Contracts compile to Wasm, but the [documented ABI](https://freenet.org/build/manual/contract-abi/) currently has ready-made bindings only for Rust.

Freenet 1.0 is available for Windows, macOS and Linux. The [quickstart](https://freenet.org/quickstart/) explains how to run a local node, and the project offers a [hosted browser demo](https://freenet.org/try/) for exploring River without installing it. In that demo, keys reside on the hosted machine rather than the user's own device.

The significance of 1.0 is that developers can now build against a compatibility commitment. Its next test is whether a larger and more varied network of users can deliver the responsiveness and availability that interactive web applications demand.
