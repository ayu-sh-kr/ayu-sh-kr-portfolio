# How Ocelot checks parallel writes and channel deadlocks

Ocelot, an open-source systems language by Navid Momtahen, appeared on Hacker News on December 15. Concurrency is part of its design from the start. Tasks exchange messages through typed channels, and the compiler can examine how groups of tasks communicate to find cases where they could leave one another waiting indefinitely.

Ocelot follows this week’s [Pomar 0.1 release](/news/pomarlang-fast-native-builds/). Pomar makes it explicit when a function can change its caller’s data. Ocelot looks at what happens when several tasks are running at once. Its compiler checks parallel loops for conflicting writes, including cases where multiple iterations try to update the same array element.

The compiler is itself written in Ocelot and generates C. An **Immix garbage collector** handles memory reclamation at runtime.

## How Ocelot checks for deadlocks

An Ocelot channel specifies what type of message it can carry and how many messages it can hold. When a channel fills, the sender waits for a receiver to make room. That keeps a fast producer from building an ever-growing queue, though it also means that one task’s progress can depend on another’s.

Imagine two tasks, each with a channel that holds one message. Both send a message to the other, filling both channels. Each tries to send a second message before reading the first. Both sends now have to wait, and neither task can reach its receive step.

Ocelot lets developers describe a group of communicating processes and the states each can enter. The compiler explores that model before the program runs. If it finds a deadlock, it reports the sequence of steps that led there, giving the developer a way to follow the failure even when it is hard to reproduce.

## Sources

- [Ocelot announcement on Hacker News](https://news.ycombinator.com/item?id=50910147)
- [Ocelot compiler](https://github.com/ocelotlang/ocelot)
- [Ocelot language specification](https://github.com/ocelotlang/ocelot/blob/master/docs/OCELOT_SPECIFICATION.adoc)
