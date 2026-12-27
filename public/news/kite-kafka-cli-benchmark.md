# Kafka CLI benchmark: Kite vs kcat, Java AOT and Native Image

[Kite 0.6.2](https://github.com/addisonhuddy/kite/releases/tag/v0.6.2), a Kafka command-line client written in Zig, adds producer recovery, incremental consumer fetches and transaction support. Its macOS ARM64 binary weighs **0.90 MiB**.

On an Apple M4 Mac mini, an [earlier ten-round short-read test](/news/assets/kite-kafka-cli-benchmark/benchmark-aot.csv) saw Kite print **100 records and exit in 20.3 ms**, before kcat printed its first at 92.3 ms. The question changes with a million records: how much of the difference is in the client itself, and how much can Java recover through a different data path and runtime?

## A Kafka client built for the terminal

Addison Huddy [introduced Kite](https://news.ycombinator.com/item?id=51067065) for shell pipelines and agents. It speaks Kafka directly, allowing a script to inspect a topic, publish records or check consumer lag with a new process for each command.

Version 0.6.2 adds recovery for idempotent producers when a broker rejects a sequence number or epoch. Incremental fetch sessions let consumers reuse the broker's partition state across fetches. The release also supports classic consumer groups, topic-pattern subscriptions and Transactions v2 on compatible brokers.

Kite targets Kafka 4.0 and later, and ships for macOS and Linux on ARM64 and x86-64. It supports compression with gzip, Snappy, LZ4 and Zstandard, as well as mutual TLS and SASL OAUTHBEARER.

## One million Kafka records with Kite, kcat and Java AOT

The earlier 33-run bulk benchmark covered eleven configurations in three randomized rounds against the same local Kafka 4.4.0 broker in Docker (two CPUs and 2 GiB of memory). Each client published the same 127 MB file of one million keyed records to a fresh topic and read it back in order. All producers used full acknowledgements, idempotence, 64 KiB batches, a 5 ms linger and no compression.

The three-client overview below uses the medians from that experiment: Kite 0.6.2, [kcat 1.7.0](https://github.com/edenhill/kcat) with librdkafka 2.16.0, and an optimized buffered Java client on GraalVM CE 25.0.2 with a trained AOT cache.

![Median throughput for one million Kafka records across Kite, kcat and buffered Java AOT.](/news/assets/kite-kafka-cli-benchmark/million-throughput.svg)

<div class="dependency-table" role="region" aria-label="Matched Kafka CLI comparison, elapsed time and peak memory" tabindex="0">

| Metric | Kite | kcat | Java AOT (buffered) |
| :--- | :--- | :--- | :--- |
| Produce time | **1.180 s** | 2.146 s | 1.214 s |
| Consume time | 0.781 s | **0.723 s** | 1.587 s |
| First record | **29.6 ms** | 85.4 ms | 302.6 ms |
| Producer peak RSS | **3.22 MiB** | 41.86 MiB | 430.00 MiB |
| Consumer peak RSS | **3.19 MiB** | 17.53 MiB | 254.30 MiB |

</div>

Kite and the buffered JVM producer both approached one million records per second. kcat recorded the fastest median bulk read, while Kite kept its memory footprint near **3 MiB** for both operations.

> **Note:** First-record latency measures the wait for a complete line on standard output. Consume time includes reading all records, startup and shutdown. Peak RSS (resident set size) is the largest amount of memory resident in the process.

## Three ways to run the Kafka Java client

Java's advantage is that an application can use the Kafka client directly, putting its own processing and integrations between the records and the output. The standard console tools expose a broad interface for formatting messages. That flexibility is useful for administration, but every record has to pass through the formatter. The JVM also loads classes and warms up when the command starts.

For a custom reader, the [KafkaBuffered.java](/news/assets/kite-kafka-cli-benchmark/KafkaBuffered.java) program reads keys and values as byte arrays and writes them through a **64 KiB output buffer**. It increases the maximum partition fetch to 4 MiB and accepts up to 10,000 records per poll, so more of the work can be done together.

[Earlier Java runs](/news/assets/kite-kafka-cli-benchmark/benchmark-java-ladder-summary.csv) compared G1 and Parallel GC, compact headers and platform and virtual threads. The latest experiment brought forward the fastest console and buffered JVM configurations, then tested eight Native Image configurations across different builds and runtime settings. The console and buffered JVM use GraalVM CE 25.0.2 with compact headers. The three rows below are the selected console and buffered JVM controls and the native configuration with the fastest median consume time in the new matched three-round run.

> **Note:** [**Compact object headers**](https://openjdk.org/jeps/519) reduce the metadata stored alongside Java objects. [**AOT caching**](/blog/java-native-builds-graalvm-vs-leyden/) lets a new JVM reuse work from an earlier startup, including class loading and linking. **Native Image** compiles the Java application into a native executable ahead of time, avoiding runtime JIT compilation. G1, Parallel GC and Serial GC are garbage collectors that reclaim heap memory.

<div class="dependency-table" role="region" aria-label="Three Java Kafka client configurations, matched million-record benchmark" tabindex="0">

| Java client | Produce 1M | Consume 1M | First record | Peak RSS (produce / consume) |
| :--- | :--- | :--- | :--- | :--- |
| Console · compact headers · Parallel GC | 2.549 s | 4.810 s | 978.9 ms | 542.64 / 305.27 MiB |
| Buffered JVM · compact headers · G1 + AOT | 1.135 s | 1.688 s | 313.2 ms | 424.23 / 227.19 MiB |
| Buffered Native · CE 25.6.5.1 · Serial GC · 128 MiB young gen | **0.754 s** | **1.249 s** | **88.1 ms** | **106.20 / 106.42 MiB** |

</div>

### From console to buffered JVM

The selected console configuration takes nearly five seconds to read the million records. With the buffered program, compact headers, G1 and its trained AOT cache, the read completes in **1.688 seconds**, around 65% less time. Batching the output and fetching more records per poll reduces the work needed for each record. Together, those changes move the first line forward from 979 ms to 313 ms.

### From buffered JVM to native executable

The Native Image build uses **exactly the same buffered JAR and platform worker** as the optimized JVM. It was compiled with GraalVM CE 25.6.5.1, O3, host CPU targeting and Serial GC. A [fresh build](/news/assets/kite-kafka-cli-benchmark/native-opt-builds.json) of the selected executable took 150.7 seconds, producing a 110.69 MB binary; with its emitted companion runtime libraries, the deployable bundle is 115.69 MB.

The selected runtime uses `-Xmn128m`, setting a 128 MiB young-generation limit (the part of the heap used for newly allocated objects), with the same 512 MiB maximum heap as the other native configurations. Across three measured runs, its producer median was 754 ms, compared with 1.712 seconds for the default latest CE native runtime. Consumer medians were much closer, 1.249 versus 1.259 seconds. Both use the same executable and libraries. In a separate [GC diagnostic run](/news/assets/kite-kafka-cli-benchmark/native-opt-gc-summary.csv), GC logged 119 ms of producer pauses with 128 MiB, down from 151 ms, with the same 26 pauses. The consumer timings overlapped between the two settings.

Native's larger advantage over the optimized JVM comes before the first record: 88 ms rather than 313 ms. It completes the whole consumer run sooner by about 26%, while using less than half the peak memory. The compiled producer also reached **1.33 million records per second** at its median elapsed time in this cohort.

## Choosing a Kafka client

Kite's original 20 ms short read illustrates why a tiny executable is attractive for a shell script. The bulk tests show that kcat remains fast when there's a lot of data to move. For ordinary tasks such as sampling a topic, producing records, or inspecting a broker, installing an existing CLI is usually all that's needed. Kite serves Kafka 4.x, kcat supports older brokers, and Kafka has its own administrative tools for cluster management.

A custom Java client makes more sense when an application needs its own processing, integrations or output. Start with the data path, then consider AOT or Native Image when repeated startup or memory usage matters. If the existing CLI handles the workflow, there is little reason to build and tune one from scratch.

### Reproduce the benchmark

Across the original and follow-up bulk runs, **109 million records were produced and 109 million consumed**. Every measured pair reached the expected broker offset and matched the input byte count and SHA-256. The [reproduction notes](/news/assets/kite-kafka-cli-benchmark/method.md) include settings, code and cache training. The [33-run client benchmark](/news/assets/kite-kafka-cli-benchmark/benchmark-java-ladder.csv), [30-run extended native benchmark](/news/assets/kite-kafka-cli-benchmark/benchmark-native-optimize.csv) and [complete native results summary](/news/assets/kite-kafka-cli-benchmark/benchmark-native-optimize-summary.csv) contain every measured configuration.
