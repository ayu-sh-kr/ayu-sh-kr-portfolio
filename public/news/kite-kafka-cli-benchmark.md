# Kafka CLI benchmark: Kite vs kcat, Java AOT and Native Image

[Kite 0.6.2](https://github.com/addisonhuddy/kite/releases/tag/v0.6.2), a Kafka command-line client written in Zig, adds safer producer retries and more efficient consumer fetches. The macOS ARM64 binary is just **0.90 MiB**.

In an [earlier ten-round test](/news/assets/kite-kafka-cli-benchmark/benchmark-aot.csv) on an Apple M4 Mac mini, Kite printed **100 records and exited in 20.3 ms**. In the same test, kcat took 92.3 ms just to print its first record. Both times are medians.

What happens when that small inspection becomes a million-record export? A longer benchmark revealed two different problems: **getting the first record out** and moving the rest of the data. That distinction led to a closer look at the Java client, from its standard console tools to a compiled native executable.

## A Kafka client that starts on demand

Addison Huddy [introduced Kite](https://news.ycombinator.com/item?id=51067065) for shell pipelines and agents. It speaks the Kafka protocol directly, so a script can inspect a topic, publish a message or check consumer lag **without launching a JVM**.

Version 0.6.2 gives that lightweight client more of the behaviour found in Kafka's established tools. A producer can recover when Kafka rejects an outdated sequence number or epoch. With **incremental fetches**, consumers can reuse the partition state already held by the broker rather than repeatedly sending the full list.

The release also adds classic consumer groups, topic-pattern subscriptions and Transactions v2 for compatible brokers. Kite targets Kafka 4.0 and newer, runs on ARM64 and x86-64 versions of macOS and Linux, and supports common compression formats, mutual TLS and SASL OAUTHBEARER.

## From 100 records to a million

When a script only needs a few records, starting and closing the client can take longer than reading them. In a bigger export, the cost of moving each record becomes more visible.

The next experiment used a **127 MB file with a million keyed records**. Each client had to publish the file to a fresh Kafka topic, then read it back in order. The 33-run test covered eleven configurations in randomised order over three rounds against the same local Kafka 4.4.0 broker in Docker, with two CPUs and 2 GiB of memory.

The three-client overview compares Kite, [kcat 1.7.0](https://github.com/edenhill/kcat) with librdkafka 2.16.0, and a buffered Java client on GraalVM CE 25.0.2 with a trained ahead-of-time (AOT) cache. Producers used identical settings: all acknowledgements and idempotence, 64 KiB batches, a 5 ms linger and no compression.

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

Kite and buffered Java came much closer when producing messages, both approaching one million records per second. kcat recorded the **fastest median bulk read** at 0.723 seconds. Kite's start was still quicker, and its memory footprint stayed close to **3 MiB** throughout.

> **Note:** **First-record latency** is the wait for one complete line of output. Consume time covers the whole command, from launch to exit. **Peak RSS** (resident set size) tracks the largest amount of memory resident in the process.

The Java consumer took about twice as long as the other clients. Even so, it already improved on Kafka's standard console tools. The next comparison started with what the console does to every message.

## The cost of printing a record

Kafka's console consumer is a general-purpose tool. Its **message formatter** can present keys, values and other information in different forms depending on the command options. Each record passes through that path before appearing in the terminal. Starting the command also means starting a JVM and loading the necessary classes.

The [benchmark harness](/news/assets/kite-kafka-cli-benchmark/tuning.py) invokes Kafka's standard console consumer with the following arguments, shown here in shell form. The selected console configuration uses compact headers and Parallel GC. The formatter places a tab between each message's key and value. `$topic` is the populated benchmark topic, and the local broker uses port 19095.

<div data-code-variant="focus" data-filename="kafka-console-consumer.sh" data-highlight-lines="1-2,6-7">

```bash
KAFKA_OPTS="-XX:+UseCompactObjectHeaders" \
KAFKA_JVM_PERFORMANCE_OPTS="-server -XX:+UseParallelGC -XX:MaxInlineLevel=15" \
kafka/bin/kafka-console-consumer.sh \
  --bootstrap-server 127.0.0.1:19095 --topic "$topic" \
  --partition 0 --offset earliest --max-messages 1000000 \
  --timeout-ms 30000 --formatter-property print.key=true \
  --formatter-property key.separator=$'\t' \
  --command-property isolation.level=read_uncommitted
```

</div>

This produces a tab-separated output stream that can be compared byte for byte with the original file.

A program that simply streams records to standard output has much less to do. The custom [KafkaBuffered.java](/news/assets/kite-kafka-cli-benchmark/KafkaBuffered.java) program writes keys and values as byte arrays through a **64 KiB output buffer**. The excerpt below shows the relevant fetch settings and consumer loop; broker properties, partition assignment and the deadline setup remain in the linked source.

<div data-code-variant="focus" data-filename="KafkaBuffered.java" data-highlight-lines="1-4,9,16-19">

```java
p.put("max.poll.records", "10000");
p.put("fetch.min.bytes", "1");
p.put("max.partition.fetch.bytes", "4194304");
p.put("fetch.max.bytes", "52428800");

try (var consumer = new KafkaConsumer<byte[], byte[]>(
        p, new ByteArrayDeserializer(),
        new ByteArrayDeserializer());
     var out = new BufferedOutputStream(System.out, 65536)) {
    // Partition assignment, count and deadline setup omitted.
    while (count < N) {
        if (System.nanoTime() > until) throw new IOException("poll timeout");
        for (var r : consumer.poll(Duration.ofMillis(500))) {
            if (count >= N) throw new IOException("extra records");
            if (r.offset() != count) throw new IOException("unexpected offset");
            out.write(r.key());
            out.write('\t');
            out.write(r.value());
            out.write('\n');
            count++;
        }
    }
    out.flush();
}
```

</div>

Each poll can return up to 10,000 records, and the maximum fetch per partition is 4 MiB. The key, tab, value and newline are written directly to the buffer; the format stays the same.

Fetching and writing in larger blocks lets the client do the work in fewer operations. It retains the standard Kafka producer and consumer libraries, while giving the data a simpler path from the broker to the output.

[Earlier Java experiments](/news/assets/kite-kafka-cli-benchmark/benchmark-java-ladder-summary.csv) also explored compact object headers, G1 and Parallel garbage collection, and platform versus virtual threads. Those experiments led to two JVM configurations for a further test: the fastest-reading console setup and the optimized buffered program with AOT.

## Three steps towards a faster Java client

A new 30-run experiment measured those two JVM setups alongside eight Native Image configurations, again over three randomised rounds. Both JVM clients used GraalVM CE 25.0.2. Here are the console, buffered JVM and the native configuration with the fastest median read in that experiment.

> **Note:** [**Compact object headers**](https://openjdk.org/jeps/519) reduce the metadata stored with Java objects. An [**AOT cache**](/blog/java-native-builds-graalvm-vs-leyden/) lets a JVM reuse class-loading and linking work from a previous run. Native Image goes a step further and compiles Java into an executable ahead of time.

<div class="dependency-table" role="region" aria-label="Three Java Kafka client configurations, matched million-record benchmark" tabindex="0">

| Java client | Produce 1M | Consume 1M | First record | Peak RSS (produce / consume) |
| :--- | :--- | :--- | :--- | :--- |
| Console · compact headers · Parallel GC | 2.549 s | 4.810 s | 978.9 ms | 542.64 / 305.27 MiB |
| Buffered JVM · compact headers · G1 + AOT | 1.135 s | 1.688 s | 313.2 ms | 424.23 / 227.19 MiB |
| Buffered Native · CE 25.6.5.1 · Serial GC · 128 MiB young gen | **0.754 s** | **1.249 s** | **88.1 ms** | **106.20 / 106.42 MiB** |

</div>

### 1. From the console to buffered Java

The console took 4.810 seconds to read the million records. The buffered client with G1 and an AOT cache completed the same job in **1.688 seconds**, about 65% less time.

The changes work at different stages. Buffering and larger fetches reduce the work done while moving the records. The AOT cache helps with the cost of launching the JVM.

The [AOT harness](/news/assets/kite-kafka-cli-benchmark/native-buffered.py) trains one cache per role, then requires it during the measured run. Here is the consumer invocation, with `$JAVA_HOME` pointing to GraalVM CE 25.0.2 and paths relative to the benchmark directory.

<div data-code-variant="focus" data-filename="Buffered JVM · timed consumer" data-highlight-lines="2,6-7">

```bash
"$JAVA_HOME/bin/java" -Xms32m -Xmx512m \
  -XX:+UseCompactObjectHeaders \
  --add-modules=jdk.internal.vm.ci,jdk.management.agent \
  -Xlog:disable -Xlog:all=warning:stderr \
  -Xlog:aot=info:stderr \
  -XX:AOTMode=on \
  -XX:AOTCache="$PWD/consume-buffered.aot" \
  -cp "$PWD/buffered.jar:$PWD/kafka/libs/*" \
  KafkaBuffered consume "$topic" platform
```

</div>

This runs the custom client on one platform worker with a 512 MiB maximum heap and G1, the JVM's default collector in this test. Together, the data-path changes and cached startup moved the first line from 979 ms to 313 ms.

### 2. From a JVM to a native executable

GraalVM Native Image compiled **the exact same buffered JAR** used by the optimized JVM, with the same single platform worker. The selected build used GraalVM CE 25.6.5.1, optimisation level 3, host CPU targeting and the Serial garbage collector.

The [native build harness](/news/assets/kite-kafka-cli-benchmark/native-optimize.py) generated the executable using reachability metadata collected by tracing both producer and consumer. This gives the compiler information about dynamically accessed code and resources. These shell equivalents show its build and the selected 128 MiB young-generation run. `$CE_HOME` is the extracted GraalVM 25.6.5.1 Home; the topic is created empty before producing the million-record fixture.

<div data-code-variant="focus" data-filename="GraalVM Native Image · build and run" data-highlight-lines="4-5,11,14">

```bash
native="$PWD/images/ce25i6-default/ce25i6-default"
mkdir -p "$(dirname "$native")"
"$CE_HOME/bin/native-image" --no-fallback \
  -O3 -march=native --gc=serial \
  --parallelism=4 -J-Xmx6g \
  -H:ConfigurationFileDirectories="$PWD/metadata" \
  -cp "$PWD/buffered.jar:$PWD/kafka/libs/*" \
  KafkaBuffered -o "$native"

"$native" -Xms32m -Xmx512m \
  -Xmn128m produce "$topic" platform < records-million.tsv

"$native" -Xms32m -Xmx512m \
  -Xmn128m consume "$topic" platform
```

</div>

The byte-array consumer stays intact. What changes is how the Java program is built and launched, and how its runtime manages memory.

The first record arrived in **88 ms**, compared with the buffered JVM's 313 ms. Reading the whole million took 1.249 seconds, a further 26% reduction. Peak consumer memory fell from 227.19 MiB to **106.42 MiB**.

That performance comes with a different build process. Compiling the [native executable](/news/assets/kite-kafka-cli-benchmark/native-opt-builds.json) took 150.7 seconds. The resulting binary was 110.69 MB, or 115.69 MB when packaged with its companion runtime libraries.

### 3. Tuning the native process

The selected native build uses Serial GC. The experiments varied the size of the part of the heap that holds recently allocated objects, known as the **young generation**.

The quickest measured configuration used `-Xmn128m` to set that region's limit to 128 MiB. Its maximum heap remained 512 MiB. It reused the same executable and libraries. With the 128 MiB setting, the median producer time fell from 1.712 seconds to **0.754 seconds**, equivalent to 1.33 million records per second. The two median consumer times were much closer, 1.259 and 1.249 seconds.

A separate [garbage collection diagnostic](/news/assets/kite-kafka-cli-benchmark/native-opt-gc-summary.csv) recorded the same 26 producer pauses under both settings. Their combined duration fell from 151 ms to 119 ms. Consumer timing ranges overlapped across the two settings.

For the consumer, the clearest gain from native compilation was **a shorter wait for the first record and lower memory usage**. The fastest producer median came from the 128 MiB setting.

## When an existing Kafka client is enough

Kite's 20 ms short read explains the appeal of a tiny CLI for scripts that repeatedly sample a topic. A bulk export is different: kcat is equally useful there, especially when working with older Kafka brokers.

For routine reads, writes and administration, **installing an existing tool** is usually the simplest choice. Kite and kcat already handle common data operations, and Kafka's own tools cover a broader set of administrative tasks.

For a developer who needs custom processing, integrations or output, the Java client offers that flexibility. Begin with the way data is fetched and written. AOT and Native Image are useful next steps when repeated startup or memory usage matters. For a service that stays running, the way it processes every record may matter more than the wait for its first.

### Reproduce the benchmark

Across all measured bulk experiments, **109 million records were produced and 109 million consumed**. Every pair matched the broker's expected end offset, output byte count and SHA-256. The [reproduction notes](/news/assets/kite-kafka-cli-benchmark/method.md), [33-run client benchmark](/news/assets/kite-kafka-cli-benchmark/benchmark-java-ladder.csv), [30-run native benchmark](/news/assets/kite-kafka-cli-benchmark/benchmark-native-optimize.csv) and [full native results summary](/news/assets/kite-kafka-cli-benchmark/benchmark-native-optimize-summary.csv) provide the complete evidence.
