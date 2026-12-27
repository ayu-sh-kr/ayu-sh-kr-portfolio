# Kite 0.6.2 vs kcat and Kafka CLI: one-million-record benchmark

[Kite 0.6.2](https://github.com/addisonhuddy/kite/releases/tag/v0.6.2) brings its Zig-based Kafka client closer to the Kafka 4.0 protocol, with improved producer retries, incremental fetch sessions, compression and new authentication options. The CLI speaks Kafka directly from a single native binary, without a JVM or librdkafka.

On an Apple M4 Mac mini, Kite consumed 100 records and exited in **20.3 ms**, against 94.3 ms for kcat and 1,256 ms for Kafka's console consumer with a trained Java 25 AOT cache. Reading one million records narrowed the gap between the native clients considerably: Kite took 0.68 seconds and kcat 0.70 seconds. A separate follow-up using the Java client API directly, with buffered I/O, compact headers and AOT, produced the same million records in 0.93 seconds and consumed them in 1.40 seconds.

## What changed in Kite 0.6.2?

The December 26 release adds recovery from producer sequence and epoch errors and uses **KIP-890 Transactions v2** when supported by the broker. Consumers can reuse incremental fetch sessions, join classic consumer groups and subscribe to multiple topics or regular expressions.

Kite can also compress outgoing batches with gzip, Snappy, LZ4 or Zstandard, decode Zstandard on reads and connect using mutual TLS or SASL OAUTHBEARER. The project targets Kafka 4.0 and later, providing binaries for macOS and Linux on ARM64 and x86-64. Its [Show HN introduction](https://news.ycombinator.com/item?id=51067065) describes a tool built for both people and agents.

## Comparing four client configurations

The experiments used an Apple M4 Mac mini with 24 GiB unified memory, macOS 26.7.3 and one Kafka 4.4.0 KRaft broker in Docker, limited to two CPUs and 2 GiB RAM. All clients ran natively on macOS; only the broker ran in the Linux VM.

Kite v0.6.2 was the official release binary. kcat 1.7.0 was compiled against librdkafka 2.16.0, without optional Avro or JSON formatting. Kafka's standard console tools ran on GraalVM CE 25.0.2 in JVM mode, first with their stock settings and then with a trained AOT cache.

Every consumer read explicitly from partition 0, starting at the first offset, and emitted identical key-value pairs as tab-separated text. Reads used plaintext, read-uncommitted isolation and no consumer group. The host was not dedicated exclusively to the experiment.

### Short reads: startup and peak memory

The first pass ran 90 measured reads across the three original clients. After training the Java caches, all four configurations were tested again, with two warm-ups followed by ten randomized rounds per workload (80 measured invocations). The following table reports the second pass, keeping the AOT and stock results in the same cohort.

<div class="dependency-table" role="region" aria-label="100-record Kafka consumer benchmark with Java AOT" tabindex="0">

| 100 records | Kite | kcat | Kafka JVM | Kafka AOT |
| :--- | :--- | :--- | :--- | :--- |
| First record, median | **18.5 ms** | 92.3 ms | 683.6 ms | 420.3 ms |
| Completion, median | **20.3 ms** | 94.3 ms | 1,532 ms | 1,256 ms |
| Completion, p95 | 23.0 ms | 99.9 ms | 1,555 ms | 1,274 ms |
| Peak RSS, median | **2.13 MiB** | 11.01 MiB | 194.07 MiB | 171.77 MiB |

</div>

<div class="dependency-table" role="region" aria-label="10,000-record Kafka consumer benchmark with Java AOT" tabindex="0">

| 10,000 records | Kite | kcat | Kafka JVM | Kafka AOT |
| :--- | :--- | :--- | :--- | :--- |
| First record, median | **24.1 ms** | 100.1 ms | 699.9 ms | 437.9 ms |
| Completion, median | **30.6 ms** | 125.0 ms | 1,581 ms | 1,303 ms |
| Completion, p95 | 41.1 ms | 137.0 ms | 1,608 ms | 1,318 ms |
| Peak RSS, median | **3.16 MiB** | 15.03 MiB | 224.05 MiB | 202.54 MiB |

</div>

The short-read results show why starting a new Kafka client can be expensive in scripts. Java's cache reduced median first-record latency by **38.5%** and completion time by 18.0% in the 100-record test, but the native tools still returned results much sooner.

## Producing and consuming one million records

The larger workload used a deterministic file of one million distinct keyed records, 127 MB of TSV. Each client produced the entire fixture to a fresh single-partition topic, with **acks=all, idempotence enabled, no compression, a 64 KiB batch size and 5 ms linger**. The matching client then consumed the topic from offset zero; kcat used its ordinary buffered output for this bulk workload.

Each of the four configurations completed **three separate produce-and-consume trials**, with the order randomized per round. All 12 topics ended at offset 1,000,000, and every consumed stream matched the original file's SHA-256 and byte count. In total, the large workload produced **12 million records** and consumed all 12 million.

![Median records per second when producing and consuming one million Kafka records, comparing Kite, kcat, the standard Kafka JVM CLI and its Java 25 AOT-cache variant.](/news/assets/kite-kafka-cli-benchmark/million-throughput.svg)

<div class="dependency-table" role="region" aria-label="One-million-record Kafka producer and consumer wall time and peak memory" tabindex="0">

| Metric | Kite | kcat | Kafka JVM | Kafka AOT |
| :--- | :--- | :--- | :--- | :--- |
| Produce time, median | **1.70 s** | 3.25 s | 3.38 s | 2.11 s |
| Produce time, range | 0.76–2.28 s | 1.93–3.63 s | 1.91–4.35 s | 1.59–4.01 s |
| Producer peak RSS, median | **3.22 MiB** | 41.80 MiB | 448.00 MiB | 563.94 MiB |
| Consume time, median | **0.68 s** | 0.70 s | 4.29 s | 4.16 s |
| Consume time, range | 0.68–0.73 s | 0.67–0.71 s | 4.22–4.53 s | 3.96–4.28 s |
| Consumer peak RSS, median | **3.19 MiB** | 17.50 MiB | 393.56 MiB | 445.03 MiB |

</div>

Kite reached about **588,000 records per second** when producing and **1.47 million per second** when consuming, calculated from the median wall times. kcat consumed about 1.43 million per second, within the overlapping observed ranges. For large local reads, the native clients were much closer than their startup times suggested. Kite still used substantially less resident memory.

The timings include process launch, input or output formatting, local network traffic and shutdown. Producer measurements varied considerably across rounds (all four producers were faster in the final round), so the three-trial medians should not be read as a definitive peak-capacity ranking of the broker.

## What the Java 25 AOT cache changes

[JEP 514](https://openjdk.org/jeps/514) simplifies the workflow for creating a Leyden AOT cache, while [JEP 515](https://openjdk.org/jeps/515) introduces ahead-of-time method profiling. The benchmark recorded independent training runs for the Kafka producer and consumer using the 10,000-record workload, assembled two caches off the clock, then started each measured Java process with `-XX:AOTCache=...` and `-XX:AOTMode=on`. The JVM's diagnostic output confirmed the cache opened, the full module graph was enabled and AOT-linked classes were used. Its consumer cache occupied 48.6 MiB; the producer cache occupied 47.8 MiB.

AOT brought the Java console tools closer to the native CLIs on short commands. The million-record producer median also improved, but the three-run ranges overlap. Bulk consumption changed only modestly, and the optimized Java processes registered higher peak RSS during the large workload.

This connects to [choosing between Leyden and a native image](/blog/java-native-builds-graalvm-vs-leyden/): AOT reduces the cost of setting up a JVM application, while a native executable can avoid much of that machinery entirely. For the larger reads, the cost of processing and formatting every record matters as well.

## Can the Java Kafka client go faster?

The console tools are useful general-purpose clients, but their record formatting and output path are part of the time measured above. A second experiment on the same Mac and broker configuration compared the console tools with a compact Java program using Kafka's producer and consumer APIs.

**Compact object headers** ([JEP 519](https://openjdk.org/jeps/519)) are an opt-in Java 25 feature. The installed GraalVM CE 25.0.2 reported the option disabled by default. Enabling it reduces object metadata, rather than changing the Kafka protocol. Parallel GC prioritizes throughput over pause-time goals and is another option for short-lived, allocation-heavy programs.

The custom client retains ordered, single-partition reads, acknowledged idempotent writes and the same byte-exact TSV output. It uses a 64 KiB output buffer, byte-array deserialization, larger fetches and a 10,000-record poll limit. The two thread variants execute identical work on one platform or one virtual thread; neither parallelizes the partition. All six configurations ran three randomized million-record pairs. In the table, compact refers to compact object headers and Parallel refers to Parallel GC.

<div class="dependency-table" role="region" aria-label="Java 25 tuning: median million-record time and peak RSS" tabindex="0">

| Java configuration | Produce | Consume | Producer RSS | Consumer RSS |
| :--- | :--- | :--- | :--- | :--- |
| CLI · G1 | 2.13 s | 4.19 s | 504.5 MiB | 396.2 MiB |
| CLI · compact + G1 | 1.93 s | 4.26 s | 472.4 MiB | 384.0 MiB |
| CLI · compact + Parallel GC | 1.88 s | 4.15 s | 534.2 MiB | 310.1 MiB |
| Buffered · platform + G1 | 1.38 s | 1.67 s | 440.2 MiB | 242.0 MiB |
| Buffered · platform + compact + Parallel | 1.37 s | 1.68 s | 509.8 MiB | 364.8 MiB |
| Buffered · virtual + compact + Parallel | 1.25 s | 2.03 s | 463.6 MiB | 361.3 MiB |

</div>

Compact headers reduced the console consumer's median RSS from 396.3 to 384.0 MiB. Combining compact headers with Parallel GC brought it down to 310.1 MiB, with little effect on elapsed read time. With buffered I/O and larger polls, the platform-thread G1 client completed the same read in **1.67 seconds**, rather than 4.19 seconds. These changes were measured together, not isolated individually.

Virtual threads help scale concurrent blocking tasks; they do not increase the number of CPU cores or make a single Kafka poll loop inherently faster. In this matched single-thread comparison, the virtual-thread variant consumed more slowly (2.03 versus 1.68 seconds). Kafka's producer already batches asynchronously, and a consumer is not safe to share among threads. A multi-partition application processing concurrent remote calls would present a different workload.

### Combining compact headers, buffering and Leyden AOT

A final paired series used the buffered platform-thread client with compact headers and G1, first without and then with independently trained producer and consumer AOT caches. The six measured pairs used fresh topics, the same million records and the same integrity checks. The archives were built outside the measured window; fail-fast AOT mode required them to load.

<div class="dependency-table" role="region" aria-label="Buffered Java client with compact headers and AOT, median times and peak RSS" tabindex="0">

| Java configuration | Produce | Consume | Producer RSS | Consumer RSS |
| :--- | :--- | :--- | :--- | :--- |
| Compact + G1 | 1.21 s | 1.68 s | 434.2 MiB | 241.7 MiB |
| Compact + G1 + AOT | 0.93 s | 1.40 s | 450.9 MiB | 267.4 MiB |

</div>

The combined configuration reached **1.08 million records per second in production** and **714,000 per second in consumption**. Median first output fell from 468 to 213 ms. The earlier Kite result (1.70 seconds to produce and 0.68 seconds to consume) came from a separate measurement cohort, so the lower Java producer median is an encouraging result rather than a controlled ranking. Kite maintained a much smaller footprint, and its bulk reads remained faster.

Across the two follow-up series, all 24 measured million-record pairs passed exact offset, byte-count and SHA-256 verification. The [tuning results](/news/assets/kite-kafka-cli-benchmark/benchmark-jvm-tuning-v2.csv), [AOT combination results](/news/assets/kite-kafka-cli-benchmark/benchmark-jvm-aot-buffered.csv) and [Java client source](/news/assets/kite-kafka-cli-benchmark/KafkaBuffered.java) are available alongside the original comparison.

## When to choose Kite, kcat or the stock Kafka tools

The downloaded Kite executable occupied 942,968 bytes (0.90 MiB), depending only on macOS's system library. The compiled kcat executable was smaller at 96,408 bytes but also loaded a 2,606,176-byte librdkafka library. Kafka's copied distribution contained 110 JARs totaling 129.6 MiB, plus the installed JDK. These are different packaging arrangements; the executable alone is not the full runtime footprint.

[kcat](https://github.com/edenhill/kcat) supports much older brokers and extensive record formatting. The [Apache Kafka CLI](https://kafka.apache.org/quickstart/) ships with the broker's wider administrative toolkit. Kite focuses on a compact, bounded client for the common operations: reading and writing records, managing topics and checking consumer lag. Unlike [Kawa](/news/kawa-kafka-gateway/), which sits in the broker request path, Kite operates at the terminal.

For short, repeated operations on a Kafka 4.x broker, Kite's small native process and quick first record are distinctive. For bulk consumption, kcat proved almost as fast. Java applications using the client APIs can avoid much of the console overhead, with AOT helping startup and compact headers reducing object overhead. The useful comparison is between the workload and the full invocation cost, rather than simply Zig versus Java.

The original [90-run baseline](/news/assets/kite-kafka-cli-benchmark/benchmark.csv), [80-run AOT comparison](/news/assets/kite-kafka-cli-benchmark/benchmark-aot.csv), [million-record trials](/news/assets/kite-kafka-cli-benchmark/benchmark-million.csv), [benchmark harness](/news/assets/kite-kafka-cli-benchmark/benchmark-million.py) and [reproduction notes](/news/assets/kite-kafka-cli-benchmark/method.md) contain exact commands, output hashes and memory measurements.
