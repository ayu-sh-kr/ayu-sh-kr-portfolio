# Kite reads 100 Kafka records before kcat prints its first

[Kite 0.6.2](https://github.com/addisonhuddy/kite/releases/tag/v0.6.2) brings Kafka 4.x producer recovery and incremental consumer fetches to a Zig command-line client smaller than a megabyte. Its most useful trick is how quickly it gets out of the way. On an Apple M4 Mac mini, **Kite printed 100 records and exited in 20.3 ms**. In the same ten-round test, kcat needed 92.3 ms to print its first record. Both times are medians.

Stretch that read to a million records and the gap nearly disappears. Kite finished in 0.68 seconds; kcat took 0.70. Kafka’s Java console consumer took over four seconds, but a Java client that wrote the same bytes without the console formatter told a different story.

## What fits inside Kite’s 0.90 MiB binary?

Kite speaks the Kafka protocol itself. Unlike [Kawa’s gateway](/news/kawa-kafka-gateway/), it never sits between an application and its broker: it starts on demand to read a topic, publish records or check consumer lag. Addison Huddy [introduced it as a tool for shell pipelines and agents](https://news.ycombinator.com/item?id=51067065), two places where a client might start up just to answer one question.

The December 26 release gives the small binary more of the behaviour developers expect from Kafka’s own clients. An idempotent producer can now recover when the broker rejects its sequence number or epoch. A consumer can reuse an incremental fetch session rather than resending the full partition list each time. The release also adds classic consumer groups, topic-pattern subscriptions and Transactions v2 on brokers that support it.

Kite ships for macOS and Linux on ARM64 and x86-64 and targets Kafka 4.0 or later. It can compress outgoing batches with gzip, Snappy, LZ4 or Zstandard and authenticate with mutual TLS or SASL OAUTHBEARER. The benchmark below takes the simpler plaintext path so it measures client invocation rather than authentication or compression.

## Kite prints its first record in 18.5 milliseconds

The clients ran directly on the Mac against one Kafka 4.4.0 broker in Docker, limited to two CPUs and 2 GiB of RAM. Each command started a fresh process, read partition zero from the beginning and wrote the same tab-separated keys and values. The broker and filesystem caches were already warm. Here, “first record” means the first complete line on standard output; “completion” includes shutting down the client.

<div class="dependency-table" role="region" aria-label="100-record Kafka consumer benchmark with Java AOT" tabindex="0">

| 100 records | Kite | kcat | Kafka JVM | Kafka AOT |
| :--- | :--- | :--- | :--- | :--- |
| First record, median | **18.5 ms** | 92.3 ms | 683.6 ms | 420.3 ms |
| Completion, median | **20.3 ms** | 94.3 ms | 1,532 ms | 1,256 ms |
| Completion, p95 | 23.0 ms | 99.9 ms | 1,555 ms | 1,274 ms |
| Peak RSS, median | **2.13 MiB** | 11.01 MiB | 194.07 MiB | 171.77 MiB |

</div>

The 100-record medians show just how different those two clocks are. Kite’s first line arrived at 18.5 ms and the command was done by 20.3 ms. The stock Java console consumer took 684 ms to show the first line and 1.53 seconds to exit. A **Java 25 ahead-of-time cache** brought that first line forward to 420 ms without changing the consumer’s output.

A hundred times as many records barely moved the Java completion time: 1.53 seconds became 1.58. Kite rose from 20 to 31 ms. For a script that samples a topic and exits, the fixed cost of each invocation matters more than the difference between these two sample sizes.

<div class="dependency-table" role="region" aria-label="10,000-record Kafka consumer benchmark with Java AOT" tabindex="0">

| 10,000 records | Kite | kcat | Kafka JVM | Kafka AOT |
| :--- | :--- | :--- | :--- | :--- |
| First record, median | **24.1 ms** | 100.1 ms | 699.9 ms | 437.9 ms |
| Completion, median | **30.6 ms** | 125.0 ms | 1,581 ms | 1,303 ms |
| Completion, p95 | 41.1 ms | 137.0 ms | 1,608 ms | 1,318 ms |
| Peak RSS, median | **3.16 MiB** | 15.03 MiB | 224.05 MiB | 202.54 MiB |

</div>

The tables show the four-way comparison: ten randomized rounds at each size after warm-ups, following a separate 90-run baseline. kcat 1.7.0 used librdkafka 2.16.0 and unbuffered output for these short reads. The stock and cached Kafka tools used the same GraalVM CE 25.0.2 JVM. Peak RSS is the largest resident footprint of the client process, not its installed size or the broker’s memory.

## At a million records, kcat catches up on reads

Each client now had to produce a 127 MB file of distinct keyed records to a fresh single-partition topic, then read it back in order. Writes used the same settings: all acknowledgements, idempotence on, no compression, 64 KiB batches and a 5 ms linger. kcat used its normal buffered output for the bulk read.

![Median records per second when producing and consuming one million Kafka records, comparing Kite, kcat, the standard Kafka JVM CLI and its Java 25 AOT-cache variant.](/news/assets/kite-kafka-cli-benchmark/million-throughput.svg)

Kite and kcat both read more than **1.4 million records per second** including launch and shutdown. Their three-run time ranges overlapped; the clearer difference was memory. Kite’s median consumer peak was 3.19 MiB against kcat’s 17.50 MiB.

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

Writing the million took Kite a median 1.70 seconds, but its individual runs spanned 0.76 to 2.28 seconds. All four producers got faster in the final round. These are timings for the **whole local command**, including input parsing, acknowledgements and exit, rather than a measurement of the broker’s maximum capacity.

## The Java console was doing more work than the read required

Ahead-of-time caching helps a new JVM reuse class-loading and linking work from an earlier run. The console test used separate producer and consumer caches trained on 10,000 records, alongside Java 25’s [simpler cache workflow](https://openjdk.org/jeps/514) and [ahead-of-time method profiling](https://openjdk.org/jeps/515). That helped the first line arrive sooner. It did little for the million-record console read: 4.29 seconds without a cache, 4.16 with one.

A follow-up on the same Mac asked a different question: **what if Java kept the output but skipped the general-purpose formatter?** A [small Java client](/news/assets/kite-kafka-cli-benchmark/KafkaBuffered.java) read each key and value as bytes and wrote them, a tab and a newline through a 64 KiB buffer. It also requested larger fetches and up to 10,000 records per poll. With the default G1 collector, that path finished the same read in **1.67 seconds**, versus 4.19 seconds for the console in this series. The I/O changes were tested together.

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

[Compact object headers](https://openjdk.org/jeps/519), off by default on this JVM, had a different payoff: the console consumer’s median peak fell from 396 to 384 MiB, while read time barely changed. Switching the compact-header console to Parallel GC lowered its consumer peak further to 310 MiB, but raised the producer peak. There was no single memory setting that won both jobs.

Nor did a virtual thread give one partition more parallelism. With the same buffered code, compact headers and Parallel GC, one platform thread consumed the million in 1.68 seconds; one virtual thread took 2.03. Both ran a single ordered poll loop. A service using many workers for independent blocking calls would be doing different work.

### With the output path fixed, AOT buys back startup time

The final comparison held the buffered platform-thread client, compact headers and G1 constant. Separate producer and consumer caches were trained on a million records outside the timed runs. Adding them brought the first output line from **468 ms to 213 ms**; the entire read fell from 1.68 to 1.40 seconds, at the cost of a higher peak memory footprint.

<div class="dependency-table" role="region" aria-label="Buffered Java client with compact headers and AOT, median times and peak RSS" tabindex="0">

| Java configuration | Produce | Consume | Producer RSS | Consumer RSS |
| :--- | :--- | :--- | :--- | :--- |
| Compact + G1 | 1.21 s | 1.68 s | 434.2 MiB | 241.7 MiB |
| Compact + G1 + AOT | 0.93 s | 1.40 s | 450.9 MiB | 267.4 MiB |

</div>

The cached producer finished in 0.93 seconds, about 1.08 million records per second. Kite’s 1.70-second result came from a different series, and the difference between series mattered. Even the *unchanged* Java console producer moved from 3.38 seconds in the original comparison to 2.13 in the follow-up, about 37% lower. The useful comparison is the one made side by side: **1.21 to 0.93 seconds** for the same buffered Java producer with the cache enabled.

## Which Kafka client belongs in a shell script?

For a command that samples a Kafka 4.x topic and exits, Kite’s advantage shows up where the operator feels it: the first line. For a long export, [kcat](https://github.com/edenhill/kcat) read just as quickly within the measured ranges and works with older brokers. The [standard Kafka tools](https://kafka.apache.org/quickstart/) still come with the broader administration suite.

For a Java service, the more useful lesson is to time the path the service actually runs. The largest bulk-read improvement here came from changing how the client fetched and wrote records. [Leyden’s AOT cache](/blog/java-native-builds-graalvm-vs-leyden/) addressed a separate cost: how long a fresh JVM kept the reader waiting before it printed anything.

### Data and reproduction

Across 12 bulk CLI trials, 18 Java tuning trials and six buffered AOT trials, **36 million records were produced and 36 million consumed**. Each topic ended at offset 1,000,000 and its output matched the input byte count and SHA-256. The [reproduction notes](/news/assets/kite-kafka-cli-benchmark/method.md) include machine limits, client flags, cache training and verification.

- Short reads: [three-client baseline](/news/assets/kite-kafka-cli-benchmark/benchmark.csv) and [four-client AOT comparison](/news/assets/kite-kafka-cli-benchmark/benchmark-aot.csv).
- Million-record CLI comparison: [per-run results](/news/assets/kite-kafka-cli-benchmark/benchmark-million.csv) and [benchmark harness](/news/assets/kite-kafka-cli-benchmark/benchmark-million.py).
- Java follow-up: [thread, I/O and GC results](/news/assets/kite-kafka-cli-benchmark/benchmark-jvm-tuning-v2.csv) and [matched AOT results](/news/assets/kite-kafka-cli-benchmark/benchmark-jvm-aot-buffered.csv).
