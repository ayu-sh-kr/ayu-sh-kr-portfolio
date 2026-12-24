# Strom runs Kotlin coroutine pipelines with bounded channels

[Strom](https://github.com/strom-kt/strom) is a Kotlin library for running multi-stage data processing jobs inside an application's coroutine scope. Presented on December 24, it focuses on throughput for I/O-heavy workloads on one machine, with independently configurable workers, batches and bounded queues between stages.

## How a pipeline handles backpressure

Strom connects stages through typed channels in a **directed acyclic graph (DAG)**. A stage can process items while earlier stages continue feeding it. Workers share the queue, so each delivered item goes to one consumer. A send to a full channel suspends until a consumer makes room.

In the project's [catalog example](https://github.com/strom-kt/strom#2-example-dag-with-branching-merging-and-batching), a lookup stage sends cached products straight to the output queue. Cache misses are grouped into requests of up to three IDs. Two fetch workers share those requests, and the final stage processes products in batches of four.

![Strom's catalog DAG. Cached products bypass fetching; missed IDs are batched and shared by two fetch workers. Both paths merge at a bounded queue before four-product batches reach processing. Animated packets show a sender waiting at a full queue; timing and capacity are schematic.](/news/assets/strom-kotlin-coroutine-dag-pipelines/catalog-pipeline.svg)

Increasing the fetch worker count can overlap more remote requests without changing the downstream batch size. If the final stage cannot keep up, its input buffer eventually fills and slows the upstream producers. This lets an application stream a large catalog instead of first accumulating every result in memory.

## Running and monitoring a DAG

Strom checks for cycles and unconnected channel ends before starting workers, and creates fresh channels for each execution. Once all producer stages finish successfully, Strom closes their channel so consumers can drain any remaining items. An unhandled worker exception cancels the other workers, including those in nested DAGs.

The [execution guide](https://github.com/strom-kt/strom/tree/main/strom-core) describes cleanup callbacks at worker, stage and DAG level. Cancellation does not roll back a completed external write, so retry and transaction policy remain with the application.

Live execution snapshots show channel depth, pending transfers and worker progress. The optional [Micrometer integration](https://github.com/strom-kt/strom/tree/main/strom-micrometer) exposes these as metrics, including `strom.channel.depth` and `strom.channel.pending.sends`. A persistently full queue with waiting senders gives an operator a place to investigate a bottleneck.

Strom is MIT-licensed, requires Java 17 or later and is available through [Maven Central](https://central.sonatype.com/artifact/io.github.strom-kt/strom-core). Kotlin and Spring Boot applications can use it as an in-process pipeline without introducing a separate workflow service.
