# Strom runs Kotlin coroutine pipelines with batching and backpressure

[Strom](https://github.com/strom-kt/strom), a Kotlin library [presented on 24 December](https://news.ycombinator.com/item?id=51035908), runs high-throughput data pipelines inside an application's coroutine scope. It connects independently configurable stages in a directed acyclic graph (DAG), allowing a single machine to fetch, transform and batch data without accumulating the whole dataset in memory.

## Keeping concurrent stages in balance

Stages have independent worker counts and dispatchers, with batching stages controlling how many items are grouped together. **Typed, bounded channels** connect stages and act as shared work queues: each delivered item goes to one consumer. When a channel fills, a producer suspends until a consumer makes room, applying backpressure to upstream work.

In the project's [catalog example](https://github.com/strom-kt/strom#2-example-dag-with-branching-merging-and-batching), a lookup stage sends cached products straight to a shared output channel. Missed IDs are batched into groups of up to three for two fetch workers. When both paths merge, the final processor receives batches of up to four products.

![Isometric illustration of data flowing from a source along parallel and direct paths into a bounded channel, with animated matcha packets.](/news/assets/strom-kotlin-coroutine-dag-pipelines/catalog-pipeline.svg)

This separates two different throughput decisions. More fetch workers can overlap HTTP requests without changing the batch size used by the final processor. If the final processor consumes products more slowly than they arrive, its input channel fills and slows the producers. The example flushes its final partial batch when the channel closes.

## Running and monitoring a DAG

Strom checks for cycles and unconnected channels before starting its workers, and creates fresh channels for each execution. When merging separate inputs, draining one to exhaustion before reading the other can [stall the graph](https://github.com/strom-kt/strom/tree/main/strom-core#how-do-i-merge-inputs-safely). A channel closes after all its producers finish successfully, allowing consumers to drain it. An unhandled worker failure cancels the remaining work, including nested DAGs. [Cleanup callbacks](https://github.com/strom-kt/strom/tree/main/strom-core#dag-stage-and-worker-cleanup) release resources at worker, stage and DAG level; completed external writes still follow the application's own transaction and retry policy.

Execution snapshots show queue depth, pending operations and worker progress. The optional [Micrometer integration](https://github.com/strom-kt/strom/tree/main/strom-micrometer) exposes metrics such as `strom.channel.depth` and `strom.channel.pending.sends`. A sustained full queue with pending sends points to a downstream bottleneck; individual snapshots help identify the affected execution.

The MIT-licensed library requires Java 17 or later. Version 0.2.0 of [`strom-core`](https://central.sonatype.com/artifact/io.github.strom-kt/strom-core) is available from Maven Central. The project's [Spring Boot example](https://github.com/strom-kt/strom#3-example-reusable-stage-with-spring-boot) shows how to reuse an injected client in a stage while supplying fresh channels on each run. For backend applications with I/O-heavy batch jobs, Strom keeps the concurrency and observability inside the existing JVM process.
