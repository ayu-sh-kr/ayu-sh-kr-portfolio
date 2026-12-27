# Kafka CLI benchmark: Kite vs kcat, Java AOT and Native Image

[Kite 0.6.2](https://github.com/addisonhuddy/kite/releases/tag/v0.6.2), a Kafka command-line client written in Zig, adds producer recovery, incremental consumer fetches and transaction support. Its macOS ARM64 binary weighs **0.90 MiB**.

On an Apple M4 Mac mini, an [earlier ten-round short-read test](/news/assets/kite-kafka-cli-benchmark/benchmark-aot.csv) saw Kite print 100 records and exit in 20.3 ms, before kcat printed its first at 92.3 ms. The question changes with a million records: how much of the difference is in the client itself, and how much can Java recover through a different data path and runtime?

## A Kafka client built for the terminal

Addison Huddy [introduced Kite](https://news.ycombinator.com/item?id=51067065) for shell pipelines and agents. It speaks Kafka directly, allowing a script to inspect a topic, publish records or check consumer lag with a new process for each command.

Version 0.6.2 adds recovery for idempotent producers when a broker rejects a sequence number or epoch. Incremental fetch sessions let consumers reuse the broker's partition state across fetches. The release also supports classic consumer groups, topic-pattern subscriptions and Transactions v2 on compatible brokers.

Kite targets Kafka 4.0 and later, and ships for macOS and Linux on ARM64 and x86-64. It supports compression with gzip, Snappy, LZ4 and Zstandard, as well as mutual TLS and SASL OAUTHBEARER.

## One million Kafka records with Kite, kcat and Java AOT

The bulk benchmark ran three randomized rounds against the same local Kafka 4.4.0 broker in Docker (two CPUs and 2 GiB of memory). Each client published the same 127 MB file of one million keyed records to a fresh topic and read it back in order. All producers used full acknowledgements, idempotence, 64 KiB batches, a 5 ms linger and no compression.

This compares Kite 0.6.2, [kcat 1.7.0](https://github.com/edenhill/kcat) with librdkafka 2.16.0, and an optimized buffered Java client on GraalVM CE 25.0.2 with a trained AOT cache.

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

Kite and the buffered JVM producer both approached one million records per second. kcat led the bulk read, but Kite kept its memory footprint near **3 MiB** for both operations.

## Where Java spends its time

Java 25's [AOT cache](/blog/java-native-builds-graalvm-vs-leyden/) lets a new JVM reuse class-loading and linking work. A long-running consumer also has to fetch records, process them and write the result. The standard Kafka console formatter does this through the general-purpose console interface.

The custom [KafkaBuffered.java](/news/assets/kite-kafka-cli-benchmark/KafkaBuffered.java) reads keys and values as bytes, requests up to 4 MiB per partition fetch and up to 10,000 records per poll, and writes through a 64 KiB output buffer. Each buffered variant runs the same compiled Java program with a single platform or virtual worker. [Compact object headers](https://openjdk.org/jeps/519), collection strategy and a trained AOT cache are varied across the configurations in the table.

## Java optimization: all configurations in one benchmark

Native Image compiles **the same buffered Java JAR used by the optimized JVM**, rather than the standard Kafka console client. GraalVM compiled it for macOS ARM64 with O3, host CPU targeting and Serial GC; both optimized executables use a 512 MiB heap cap. The [native build](/news/assets/kite-kafka-cli-benchmark/java-ladder-build.json) took **81.4 seconds** and produced an 81.24 MiB executable.

<div class="dependency-table" role="region" aria-label="Nine Java Kafka client configurations in a matched million-record benchmark" tabindex="0">

| Java configuration | Produce | Consume | First record | Producer peak RSS | Consumer peak RSS |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Console · G1 | 2.434 s | 4.751 s | 896.4 ms | 453.70 MiB | 355.03 MiB |
| Console · compact headers · G1 | 2.237 s | 4.822 s | 970.4 ms | 458.36 MiB | 350.83 MiB |
| Console · compact headers · Parallel GC | 2.866 s | 4.545 s | 893.3 ms | 543.75 MiB | 281.11 MiB |
| Buffered · platform · G1 | 1.690 s | 1.936 s | 544.2 ms | 444.58 MiB | 245.70 MiB |
| Buffered · platform · compact headers · G1 | 1.866 s | 1.825 s | 587.8 ms | 430.78 MiB | 209.64 MiB |
| Buffered · platform · compact headers · Parallel GC | 1.597 s | 1.960 s | 544.6 ms | 472.31 MiB | 363.77 MiB |
| Buffered · virtual · compact headers · Parallel GC | 1.813 s | 2.217 s | 567.0 ms | 472.12 MiB | 361.05 MiB |
| Buffered · platform · compact headers · G1 + AOT | **1.214 s** | 1.587 s | 302.6 ms | 430.00 MiB | 254.30 MiB |
| Buffered · platform · Native Image · Serial GC | 1.246 s | **1.534 s** | **70.3 ms** | **145.66 MiB** | **120.25 MiB** |

</div>

Each row is the median of three complete invocations, including startup and exit. The console rows use Kafka's own tools; the remaining rows use the custom buffered client. The JVM AOT caches were trained separately for producing and consuming a million records.

Changing from the console to buffered I/O with G1 moved the consumer from 4.751 s to **1.936 s**. Compact headers brought peak consumer memory down from 245.70 to 209.64 MiB on the buffered G1 path. With compact headers and Parallel GC, the single virtual worker took 2.217 seconds to finish, compared with 1.960 seconds for a platform worker.

AOT cut the wait for the first record from 587.8 to 302.6 ms. Native Image shortened it further to **70.3 ms** and more than halved consumer peak memory compared with JVM AOT. Once the records were flowing, the two optimized Java configurations completed the million-record read in similar time.

For everyday Kafka tasks, an existing client is usually all that's needed. Kite works for lightweight Kafka 4.x scripts, kcat supports older brokers, and Kafka's own administrative tools cover cluster management. A custom Java client makes more sense when an application needs its own processing, integrations or output; buffering, AOT and Native Image address different costs along that path. If an existing CLI already handles the workflow, there is little reason to build and tune one from scratch.

### Reproduce the benchmark

Across the original and follow-up bulk runs, **79 million records were produced and 79 million consumed**. Every measured pair reached the expected broker offset and matched the input byte count and SHA-256. The [reproduction notes](/news/assets/kite-kafka-cli-benchmark/method.md) include settings, code and cache training. The [fresh matched benchmark CSV](/news/assets/kite-kafka-cli-benchmark/benchmark-java-ladder.csv) includes individual timings and memory measurements for the 33 verified runs, alongside the earlier results.
