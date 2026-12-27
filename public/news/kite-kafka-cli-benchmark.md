# Kafka CLI benchmark: Kite vs kcat, Java AOT and Native Image

[Kite 0.6.2](https://github.com/addisonhuddy/kite/releases/tag/v0.6.2), a Kafka command-line client written in Zig, adds producer recovery, incremental consumer fetches and transaction support. Its macOS ARM64 binary weighs **0.90 MiB**.

That small binary makes for an interesting comparison. On an Apple M4 Mac mini, Kite printed 100 records and exited in 20.3 ms. kcat took 92.3 ms to print its first record, and the Java console consumer with a trained AOT cache took 420.3 ms. At a million records, Kite and kcat came much closer together. That leaves another question for Java: how much of the wait can a native build remove?

## A Kafka client built for the terminal

Addison Huddy [introduced Kite](https://news.ycombinator.com/item?id=51067065) for shell pipelines and agents. It speaks Kafka directly, allowing a script to inspect a topic, publish records or check consumer lag with a new process for each command.

Version 0.6.2 adds recovery for idempotent producers when a broker rejects a sequence number or epoch. Incremental fetch sessions let consumers reuse the broker's partition state across fetches. The release also supports classic consumer groups, topic-pattern subscriptions and Transactions v2 on compatible brokers.

Kite targets Kafka 4.0 and later, and ships for macOS and Linux on ARM64 and x86-64. It supports compression with gzip, Snappy, LZ4 and Zstandard, as well as mutual TLS and SASL OAUTHBEARER.

## Kite, kcat and Java 25 AOT: the short read

The benchmark ran against a local Kafka 4.4.0 broker in Docker with two CPUs and 2 GiB of memory. Kite was compared with [kcat 1.7.0](https://github.com/edenhill/kcat), using librdkafka 2.16.0, and the standard Kafka console consumer on GraalVM CE 25.0.2 with a trained **ahead-of-time (AOT) cache**. Each of the following measurements is the median of ten rounds on a warm broker.

<div class="dependency-table" role="region" aria-label="Short Kafka reads, elapsed time and consumer memory" tabindex="0">

| Metric | Kite | kcat | Java AOT |
| :--- | :--- | :--- | :--- |
| 100 records · first line | **18.5 ms** | 92.3 ms | 420.3 ms |
| 100 records · completion | **20.3 ms** | 94.3 ms | 1,256 ms |
| 100 records · peak RSS | **2.13 MiB** | 11.01 MiB | 171.77 MiB |
| 10,000 records · completion | **30.6 ms** | 125.0 ms | 1,303 ms |
| 10,000 records · peak RSS | **3.16 MiB** | 15.03 MiB | 202.54 MiB |

</div>

Kite completed the larger read in just 31 ms. Java AOT took about 1.3 seconds at either size. For a script sampling a topic and then exiting, startup and shutdown account for much of the wait.

## What happens at a million records?

The bulk experiment published a 127 MB file of a million distinct keyed records and then consumed it in order. All producers used the same settings: all acknowledgements, idempotence, 64 KiB batches, a 5 ms linger and no compression. kcat used its usual buffered output.

![Median throughput for one million Kafka records across Kite, kcat and Java with a trained AOT cache.](/news/assets/kite-kafka-cli-benchmark/million-throughput.svg)

Kite and kcat both consumed over **1.4 million records per second**. Their read times were less than three hundredths of a second apart. Kite's small memory footprint held up even at this size.

<div class="dependency-table" role="region" aria-label="One-million-record Kafka benchmark, median times and peak memory" tabindex="0">

| Metric | Kite | kcat | Java AOT |
| :--- | :--- | :--- | :--- |
| Produce time | **1.70 s** | 3.25 s | 2.11 s |
| Producer peak RSS | **3.22 MiB** | 41.80 MiB | 563.94 MiB |
| Consume time | **0.68 s** | 0.70 s | 4.16 s |
| Consumer peak RSS | **3.19 MiB** | 17.50 MiB | 445.03 MiB |

</div>

Each number represents the median of three complete command invocations, including startup and exit. The producer timings varied between runs; the [raw measurements](/news/assets/kite-kafka-cli-benchmark/benchmark-million.csv) capture all three.

## Why Java took longer, even with AOT

Java 25's [AOT cache](/blog/java-native-builds-graalvm-vs-leyden/) lets a fresh JVM reuse class-loading and linking work. Once the consumer is running, there is a different cost: processing every record and formatting it for standard output.

A follow-up on the same Mac replaced the general-purpose console formatter with a [small Java program](/news/assets/kite-kafka-cli-benchmark/KafkaBuffered.java). It writes the key and value as bytes through a 64 KiB buffer, requests larger fetches and accepts up to 10,000 records per poll. The million-record read dropped from 4.19 seconds with the original G1 console configuration to **1.67 seconds** with buffered I/O.

[Compact object headers](https://openjdk.org/jeps/519) and Parallel GC helped reduce peak memory in the console consumer. A virtual thread offered less benefit here: each variant had one worker polling one partition. The platform-thread variant completed the read in 1.68 seconds with compact headers and Parallel GC, compared with 2.03 seconds on a virtual thread.

## The optimized Java client

The final experiment used buffered I/O, compact headers and G1, with separate caches trained on a full million-record workload for the producer and consumer. Across three pairs of runs, the cache brought the first output line from 468 ms to 213 ms.

<div class="dependency-table" role="region" aria-label="Optimized Java client, before and after AOT cache" tabindex="0">

| Metric | Buffered Java | Buffered Java + AOT |
| :--- | :--- | :--- |
| Produce time | 1.21 s | **0.93 s** |
| Consume time | 1.68 s | **1.40 s** |
| Producer peak RSS | 434.2 MiB | 450.9 MiB |
| Consumer peak RSS | 241.7 MiB | 267.4 MiB |

</div>

With the cache, the optimized producer exceeded one million records per second in this Java-only experiment. The consumer also improved, with a modest increase in resident memory.

## GraalVM Native Image: how much startup can Java shed?

The same buffered Java program was compiled to a macOS ARM64 executable using GraalVM Native Image. The build took **65.1 seconds** and produced an 81.25 MiB binary with Serial GC and a 512 MiB heap cap.

Five matched, randomized rounds compared that executable with the optimized Java 25 AOT client. Both used the same Kafka settings and one-million-record fixture.

<div class="dependency-table" role="region" aria-label="Optimized Kafka Java client: GraalVM Native Image versus JVM AOT, median times and peak memory" tabindex="0">

| Metric | JVM AOT | Native Image |
| :--- | :--- | :--- |
| First record | 220.0 ms | **77.6 ms** |
| Produce time | 0.996 s | **0.865 s** |
| Consume time | 1.434 s | **1.396 s** |
| Producer peak RSS | 442.25 MiB | **113.67 MiB** |
| Consumer peak RSS | 263.16 MiB | **118.88 MiB** |

</div>

Native Image delivered the first record almost three times as quickly and used less than half the consumer memory. The full-million-record read was much closer, at around 700,000 records per second for both. Native's median producer reached 1.16 million records per second; producer timings varied across both configurations. The [run data](/news/assets/kite-kafka-cli-benchmark/benchmark-native-buffered.csv) and [build details](/news/assets/kite-kafka-cli-benchmark/native-build.json) are available to reproduce those results.

Kite read 100 records and exited before kcat printed its first, yet both consumed more than 1.4 million records per second in the longer test. For everyday Kafka tasks, an existing client is usually all that’s needed. Install Kite for lightweight Kafka 4.x scripts, kcat for compatibility with older brokers, or use Kafka’s own administrative tools for cluster management.

A custom Java client makes more sense when an application needs its own processing, integrations or output. Buffered I/O delivered the biggest improvement in this experiment; AOT and Native Image help when that custom program starts frequently. A native build adds compilation time and an 81 MiB executable, while its bulk read time remained close to JVM AOT. If the work is already covered by an existing CLI, there’s little reason to build and tune one from scratch.

### Reproduce the benchmark

Across the initial bulk comparison and three Java follow-ups, **46 million records were produced and 46 million consumed**. Every measured pair reached the expected broker offset and matched the input byte count and SHA-256. The [reproduction notes](/news/assets/kite-kafka-cli-benchmark/method.md) include settings, code and cache training. The measured [short reads](/news/assets/kite-kafka-cli-benchmark/benchmark-aot.csv), [Java tuning trials](/news/assets/kite-kafka-cli-benchmark/benchmark-jvm-tuning-v2.csv) and [matched AOT trials](/news/assets/kite-kafka-cli-benchmark/benchmark-jvm-aot-buffered.csv) are available as CSVs.
