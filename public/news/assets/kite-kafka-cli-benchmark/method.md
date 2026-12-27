# Reproducing the Kite Kafka CLI benchmark

Measurements were collected on December 27, 2026, on an Apple M4 Mac mini (10 CPU cores, 24 GiB unified memory; macOS 26.7.3). Docker Engine 29.8.1 ran an ARM64 Apache Kafka 4.4.0 broker, constrained to two CPUs and 2 GiB RAM. The container image ID was sha256:833b867a9585a141da455dc2b57431c65cbccb27f11c91f694444cca9f777e0f. The console consumer ran using GraalVM CE 25.0.2 in JVM mode with its script's default heap limit. The host was not dedicated exclusively to the benchmark.

## Setup

Use a new empty directory for the following. Download the official release binary and pin the source versions. No global package installation is required. The kcat build is a minimal native build for this plaintext TSV workload, without optional Avro or JSON formatting. Its librdkafka build used the host's available libraries (no SSL or Zstd support detected); Kite and Kafka's additional protocol features were not exercised.

```sh
curl -fL https://github.com/addisonhuddy/kite/releases/download/v0.6.2/kite-macos-aarch64 -o kite
echo 'a08d943e9aa492d968176e175c600eec2f7414866b738287b464efaa94ec507d  kite' | shasum -a 256 -c
chmod +x kite

curl -fL https://codeload.github.com/confluentinc/librdkafka/tar.gz/refs/tags/v2.16.0 -o librdkafka.tar.gz
curl -fL https://codeload.github.com/edenhill/kcat/tar.gz/refs/tags/1.7.0 -o kcat.tar.gz
echo 'e6b61de61d3282879a88e4ee3d9f634a8b05bf78a9198dfc25c4820c0c9ed231  librdkafka.tar.gz' | shasum -a 256 -c
echo 'baaed3cb6f5ade6a01355edb8819365e263a325375bee50727e009810e49cb38  kcat.tar.gz' | shasum -a 256 -c
tar -xzf librdkafka.tar.gz
tar -xzf kcat.tar.gz
D="$PWD"
(cd librdkafka-2.16.0 && ./configure --prefix="$D/prefix" --disable-lz4-ext && make -j4 && make install)
(cd kcat-1.7.0 && PKG_CONFIG_PATH="$D/prefix/lib/pkgconfig" CFLAGS="-I$D/prefix/include" LDFLAGS="-L$D/prefix/lib -Wl,-rpath,$D/prefix/lib" ./configure --prefix="$D/prefix" --disable-avro --disable-json && make -j4)

docker pull apache/kafka:4.4.0
docker run -d --name kitebench-dec27 --label experiment=kitebench-dec27 \
  -p 127.0.0.1:19092:9092 --memory 2g --cpus 2 \
  -e KAFKA_NODE_ID=1 -e KAFKA_PROCESS_ROLES=broker,controller \
  -e KAFKA_LISTENERS=PLAINTEXT://0.0.0.0:9092,CONTROLLER://0.0.0.0:9093 \
  -e KAFKA_ADVERTISED_LISTENERS=PLAINTEXT://127.0.0.1:19092 \
  -e KAFKA_LISTENER_SECURITY_PROTOCOL_MAP=PLAINTEXT:PLAINTEXT,CONTROLLER:PLAINTEXT \
  -e KAFKA_CONTROLLER_LISTENER_NAMES=CONTROLLER \
  -e KAFKA_INTER_BROKER_LISTENER_NAME=PLAINTEXT \
  -e KAFKA_CONTROLLER_QUORUM_VOTERS=1@localhost:9093 \
  -e KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR=1 \
  -e KAFKA_TRANSACTION_STATE_LOG_REPLICATION_FACTOR=1 \
  -e KAFKA_TRANSACTION_STATE_LOG_MIN_ISR=1 apache/kafka:4.4.0
docker cp kitebench-dec27:/opt/kafka ./kafka
```

Wait for the broker to report that it has started. The following commands generate identical deterministic fixtures and produce them once to fresh topics.

```sh
kafka/bin/kafka-topics.sh --bootstrap-server 127.0.0.1:19092 --create --topic kitebench --partitions 1 --replication-factor 1
kafka/bin/kafka-topics.sh --bootstrap-server 127.0.0.1:19092 --create --topic kitebench-large --partitions 1 --replication-factor 1
python3 -c 'for i in range(100):print(f"key-{i:04d}\tvalue-{i:04d}-"+"x"*100)' > records.tsv
python3 -c 'for i in range(10000):print(f"key-{i:04d}\tvalue-{i:04d}-"+"x"*100)' > records-large.tsv
kafka/bin/kafka-console-producer.sh --bootstrap-server 127.0.0.1:19092 --topic kitebench --reader-property parse.key=true --reader-property key.separator=$'\t' < records.tsv
kafka/bin/kafka-console-producer.sh --bootstrap-server 127.0.0.1:19092 --topic kitebench-large --reader-property parse.key=true --reader-property key.separator=$'\t' < records-large.tsv
```

Copy benchmark.py into the same directory and run it with Python 3. It uses macOS /usr/bin/time -l for peak resident set size, a monotonic clock around process launch, and captures first complete stdout record and process exit. It verifies every stdout stream exactly against the fixture and records SHA-256, bytes and exit code. The three clients have the same partition, starting offset, record count and read-uncommitted isolation. kcat uses unbuffered output; Kite and Kafka use their usual output paths. Two warm-up invocations per client and workload are excluded. Read sizes are tested in consecutive groups, with client order shuffled by a fixed seed per round. Percentiles use the nearest-rank method (p95 is the maximum in the ten-trial series).

```sh
python3 benchmark.py
```

The original CSV contains 90 measured rows, 20 small and 10 larger reads per client. The 100-record fixture has 12,100 bytes and SHA-256 731f5871b65841c66bbacada5fde587d750acf24411ab26ed556323e9777b2b1. The 10,000-record fixture has 1,210,000 bytes and SHA-256 ff6e9bca6aa44194a80aa8d898c20a0e032eae86503eb00007cac7df74a3a087. The broker and file caches were already warm. This experiment measures invocation-level reads, not sustained broker throughput, group rebalancing, writes, TLS or cross-network conditions.

## Java 25 AOT and million-record extension

Use independent record and assembly phases to build separate producer and consumer caches, outside the measured window. The matching root modules are important for this GraalVM JVMCI build. The one-step assembly initially reported a module mismatch; explicitly matching the modules enabled the full module graph. The JVM reported a small number of adapter-stub linking fallbacks, but opened the archive and used AOT-linked classes. Disabling default logging before directing diagnostics to stderr preserves byte-exact stdout.

```sh
F="-Xlog:disable -Xlog:all=warning:stderr -Xlog:aot=info:stderr --add-modules=jdk.internal.vm.ci,jdk.management.agent"
KAFKA_OPTS="$F -XX:AOTMode=record -XX:AOTConfiguration=$PWD/consumer.config" \
  kafka/bin/kafka-console-consumer.sh --bootstrap-server 127.0.0.1:19092 --topic kitebench-large --partition 0 --offset earliest --max-messages 10000 --timeout-ms 10000 --formatter-property print.key=true --formatter-property key.separator=$'\t' --command-property isolation.level=read_uncommitted > consumer-training.tsv
KAFKA_OPTS="$F -XX:AOTMode=create -XX:AOTConfiguration=$PWD/consumer.config -XX:AOTCache=$PWD/consumer-tuned.aot" \
  kafka/bin/kafka-console-consumer.sh --version

kafka/bin/kafka-topics.sh --bootstrap-server 127.0.0.1:19092 --create --topic kitebench-aot-training2 --partitions 1 --replication-factor 1
KAFKA_OPTS="$F -XX:AOTMode=record -XX:AOTConfiguration=$PWD/producer.config" \
  kafka/bin/kafka-console-producer.sh --bootstrap-server 127.0.0.1:19092 --topic kitebench-aot-training2 --reader-property parse.key=true --reader-property key.separator=$'\t' --command-property acks=all --command-property enable.idempotence=true --command-property compression.type=none --command-property batch.size=65536 --command-property linger.ms=5 < records-large.tsv
KAFKA_OPTS="$F -XX:AOTMode=create -XX:AOTConfiguration=$PWD/producer.config -XX:AOTCache=$PWD/producer-tuned.aot" \
  kafka/bin/kafka-console-producer.sh --version

python3 -c 'for i in range(1000000):print(f"key-{i:07d}\tvalue-{i:07d}-"+"x"*100)' > records-million.tsv
printf 'acks=all\nenable.idempotence=true\ncompression.type=none\nbatch.size=65536\nlinger.ms=5\n' > kite-producer.properties
python3 benchmark-million.py
```

Keep the paths and JDK version unchanged after training, because the archive is tied to the classpath and JVM configuration. Measured AOT runs use fail-fast -XX:AOTMode=on. The caches were 50,069,504 bytes (producer) and 50,970,624 bytes (consumer). Training logs are not benchmark results.

The extension first repeats 100 and 10,000 record reads for all four variants (10 randomized rounds each, after two warm-ups), using unbuffered kcat output as in the first pass. It then runs three randomized rounds of one million records produced to fresh topics and immediately consumed by the matching CLI. Producer settings are equal: acks=all, idempotence enabled, compression none, batch size 65,536 bytes, linger 5 ms. The stock Java scripts use their standard performance settings and 512 MiB maximum Java heap; the AOT variant adds the cache and matching module/log settings. In the million-record workload kcat uses its default buffered output. Producer time ends when the CLI exits after flushing; the harness verifies the broker end offset exactly equals one million before reading. Every read must match the fixture in byte count, SHA-256, record count and successful exit. No consumer group is used.

The million-record fixture contains 127,000,000 output bytes and SHA-256 da768b892493e05b2b051b2c4c8248532592754fe9babf7f5345e6d7250518b2. All 12 measured pairs passed the end-offset and exact-output checks (12 million records produced and consumed). The three-trial table uses medians and min/max rather than a percentile; displayed records/s equal one million divided by median whole-invocation seconds. All four producers were faster in the final round; the ranges show run-to-run variation. This is an end-to-end CLI experiment on a local broker, not a maximum broker throughput measurement.

After finishing, remove the named experiment container and its anonymous volumes. Remove the image only if it was downloaded specifically for this experiment and is not used elsewhere. Delete only the temporary benchmark directory.

## Java 25 tuning follow-up

The follow-up rebuilt the same isolated Kafka 4.4.0 broker on the same Mac after the original experiment had been cleaned up. Generate the same million-record fixture as above, and copy `KafkaBuffered.java`, `tuning.py` and `aot-buffered.py` into the directory containing `kafka/` and the fixture.

```sh
export JAVA_HOME=$(/usr/libexec/java_home -v 25)
"$JAVA_HOME/bin/java" -XX:+PrintFlagsFinal -version 2>&1 | grep UseCompactObjectHeaders
"$JAVA_HOME/bin/javac" -cp 'kafka/libs/*' KafkaBuffered.java
python3 tuning.py
python3 aot-buffered.py
```

The first series compares six configurations in three randomized rounds (seed 129). The standard console script sets G1, a 512 MiB max heap and other Kafka defaults. The compact-header variant adds `-XX:+UseCompactObjectHeaders`; the Parallel GC variant replaces the G1 performance flags with `-server -XX:+UseParallelGC -XX:MaxInlineLevel=15`. The programmatic variants use a 32 MiB initial and 512 MiB maximum heap and JVM defaults except the named options. They change input parsing and consumer formatting, use byte arrays, a 64 KiB buffered output, 4 MiB partition fetch maximum and 10,000-record polling. The same asynchronous producer settings and TSV data apply. The virtual and platform worker variants use equal Kafka and GC configuration; there is still one worker, not a thread per record.

The final series (seed 130, three pairs; the random order happened to put non-AOT first in each round) packages the compiled program in a JAR, enables compact headers and G1, matches module flags, records one full million-record training workload per role and assembles separate caches (48,365,568 and 48,037,888 bytes). Measured AOT runs require `-XX:AOTMode=on`; the archives are not included with the article. Training and the exploratory runs are excluded. The results capture the exact producer and consumer elapsed times, median peak resident memory and SHA-256 checks; all 24 measured pairs plus 12 earlier bulk pairs had one million produced and consumed per pair. The two series are separate cohorts; the prior native-tool trials were not repeated during this follow-up.

The new programs are focused benchmark clients, not drop-in replacements for the Kafka CLI. This comparison does not isolate the contribution of each I/O improvement, measure application processing latency, test multiple partitions or prove a broker capacity ceiling.

## Native Image follow-up

A separate matched cohort on the same Mac used a fresh loopback broker, the same Kafka 4.4.0 ARM64 image ID and the same two-CPU, 2 GiB limits. Repeat the Docker setup above with container name `kite-native-dec27`, label `experiment=kite-native-dec27`, and host/advertised listener port 19093 instead of 19092. Only the buffered Java program is required; the Kite and kcat binaries are not used. Kafka's distribution supplies all client JARs. Use GraalVM CE 25.0.2+10.1 (JDK 25.0.2+10) with Native Image installed, and a fresh working directory with the copied Kafka distribution and the million-record fixture.

Copy `KafkaBuffered.java`, `tuning.py` and `native-buffered.py` from these assets. The only Java source change is the dedicated broker port; the native harness derives the existing timing helpers without executing the earlier tuning rounds.

```sh
export JAVA_HOME=$(/usr/libexec/java_home -v 25)
mkdir -p home
python3 -c 'from pathlib import Path; p=Path("KafkaBuffered.java"); p.write_text(p.read_text().replace("127.0.0.1:19092","127.0.0.1:19093")); Path("tuning-helpers.py").write_text(Path("tuning.py").read_text().split("rng=random.Random(129)")[0].replace("127.0.0.1:19092","127.0.0.1:19093"))'
"$JAVA_HOME/bin/javac" -cp 'kafka/libs/*' KafkaBuffered.java
"$JAVA_HOME/bin/jar" --create --file buffered.jar KafkaBuffered.class
kafka/bin/kafka-topics.sh --bootstrap-server 127.0.0.1:19093 --create --topic native-training --partitions 1 --replication-factor 1
python3 native-buffered.py prep build smoke measure
```

Preparation traces one million records through each producer/consumer role with the Native Image tracing agent, merging both roles' metadata; it also trains independent JVM AOT caches with compact object headers. Both training reads are checked for byte-exact output and the topics for exact end offset. The recorded Native Image reachability metadata is in `native-metadata/reachability-metadata.json`; the `prep` command regenerates it in the working directory. The native executable is built with optimization level 3, host CPU targeting, Serial GC, no fallback, four compiler threads and a 6 GiB compiler Java heap. The compiler took 65.08 seconds and generated an ARM64 executable of 85,191,416 bytes (81.25 MiB). Build parameters, digest and exact duration are in `native-build.json`; the executable and AOT archives are not included.

Both measured clients use the same Java byte-array input/output, platform worker, batching, partition, acknowledgement/idempotence, compression, fetch and polling settings. Both use a 32 MiB initial and 512 MiB maximum heap; the JVM uses G1 with compact headers and mandatory AOT caches. Native Image uses Serial GC and its own object layout rather than JVM-specific GC or compact-header flags. Hence the comparison is of two optimized executable configurations, not an isolated GC or object-layout experiment.

After a full-million-record native smoke run, five randomized rounds (seed 20261227) ran two pairs per round, each with a fresh topic. The 10 measured pairs produced and consumed exactly 10 million records in each direction. Every pair checked the broker end offset (1,000,000), consumer record count, output bytes (127,000,000), SHA-256 (da768b892493e05b2b051b2c4c8248532592754fe9babf7f5345e6d7250518b2) and both exit codes. The CSV contains time to first complete stdout record, time to last output, whole-command elapsed times and peak RSS in bytes. Compilation, training and the smoke run are excluded from the measured rows. The producer time ranges overlap, and both configurations had a slower producer trial; compare medians together with ranges. The matched cohort does not repeat Kite or kcat.

After preserving the CSV and build metadata, remove the named experiment container and its anonymous volumes; remove the image only if downloaded specifically for this experiment and unused elsewhere. Delete only the fresh experiment directory.

## Unified Java optimization ladder

On December 27, 2026 the pinned Kite release was downloaded again, kcat and the buffered Java program were freshly built, and all variants were measured together in a fresh, randomized cohort on the same Apple M4 Mac. Follow the original setup above to obtain Kite 0.6.2 and build kcat 1.7.0 with librdkafka 2.16.0 from the same pinned artifacts and build options. Use the same Kafka 4.4.0 image digest and Docker limits, but choose the dedicated container `kite-java-ladder-dec27` and substitute host/advertised port 19094.

Follow the Native Image setup above in the fresh directory, substituting 19094 for 19093 (the source and timing helper both need that port). The new source differs from the published `KafkaBuffered.java` only in the loopback port. Copy `native-buffered.py` to `native_buffered.py` for importing the preparation and measurement functions, and copy `java-ladder.py` into the same directory. Generate the exact million-record fixture and the Kite producer properties described above. Compile and package one buffered program JAR, then train both AOT caches, trace reachability for both native roles, compile the native executable, and verify the full million-record native smoke workload:

```sh
cp native-buffered.py native_buffered.py
python3 native-buffered.py prep build smoke
python3 java-ladder.py --peers
```

The nine Java variants use the same Kafka client version. The two peer CLI implementations use the pinned versions in the original setup. The measured configuration ladder is:

| Identifier | Runtime and implementation | JVM/GC configuration |
| --- | --- | --- |
| console-g1 | Stock Kafka console scripts | Default Kafka performance flags: G1, 20 ms pause target, 35% initiating occupancy, concurrent explicit GC and MaxInlineLevel=15; max heap 512 MiB |
| console-compact | Same scripts | Stock G1 flags plus compact object headers |
| console-compact-parallel | Same scripts | Compact object headers and Parallel GC; MaxInlineLevel=15 replaces the G1-specific options |
| buffered-platform-g1 | Same custom Java JAR, platform worker | G1 default, 32–512 MiB Java heap |
| buffered-platform-compact-parallel | Same custom Java JAR, platform worker | Compact headers, Parallel GC, 32–512 MiB heap |
| buffered-virtual-compact-parallel | Same custom Java JAR, virtual worker | Same compact-header/Parallel GC flags |
| buffered-platform-compact-g1 | Same custom Java JAR, platform worker | Compact headers, default G1, matched module/log flags, 32–512 MiB heap |
| buffered-jvm-aot | Same custom Java JAR, platform worker | Same compact G1 flags and mandatory role-specific AOT cache |
| buffered-native | Native executable compiled from that exact JAR, platform worker | Native Image O3, host CPU, Serial GC, 32–512 MiB runtime heap, no JVM cache |
| kite | Kite 0.6.2, native | Pinned binary, matching producer configuration |
| kcat | kcat 1.7.0 / librdkafka 2.16.0 | Default buffered consume output, matching producer configuration |

The stock scripts default to a 512 MiB maximum heap but do not set the same initial heap as the programmatic variants. The buffered implementation alters parsing/formatting, buffering, fetch and poll parameters together; those changes are intentionally not individually isolated. Native does not inherit compact-header or G1 flags. Training and compilation (outside timing) produce one executable from the same freshly compiled JAR used by all buffered JVM variants. No native-only changes are made to the Java implementation.

For each round, shuffle all eleven client variants using seed 2026122702; produce exactly one million records to a fresh partition, verify the end offset and consume exactly one million in the same invocation style. The three rounds provide 33 measured pairs from the same cohort. The raw CSV captures first complete stdout record, last output, wall time, peak resident bytes, zero exit status, one-million end offset and byte-exact SHA-256. The summary CSV reports median, minimum and maximum for each timing and memory field, plus throughput calculated as one million records divided by the median whole-command duration. The source and JAR hashes, native build flags, duration, exact binary size and hash, AOT cache sizes, and peer binary hashes are available in `java-ladder-build.json`; the captured reachability metadata is in `ladder-native-metadata/`. Live broker, caches and downloaded binaries are not included in the published evidence.

This matched rerun replaces the older bulk cohort as the like-for-like comparison across the Java ladder and peer tools. Earlier 100- and 10,000-record read trials and earlier million-record cohorts remain independently reproducible from their original CSVs.

## Native Image optimization follow-up

A fresh matched cohort on the same Mac and Kafka 4.4.0 broker image (same digest, two CPUs and 2 GiB) compares the earlier stock-console compact/Parallel configuration, the optimized buffered JVM AOT, the original CE 25.0.2 native executable and the newer Native Image builds. All buffered variants use the exact same freshly compiled Java class and JAR, one platform worker, byte-array serializers/deserializers and identical protocol, fetch, polling, batching and acknowledgement settings. The only change to the published Java source is port 19095 for the isolated broker. The same one-million-record TSV fixture and expected digest apply.

Repeat the previous Native Image setup with a fresh directory, container `kite-native-opt-dec27`, and host/advertised listener port 19095 instead of 19093. Generate the same fixture, adjust the source and timing helper to port 19095, prepare the old-version AOT caches and traced metadata, compile and smoke-test the old native executable, and isolate its standalone binary.

```sh
cp native-buffered.py native_buffered.py
python3 native-buffered.py prep build smoke
mkdir -p images/kafka-buffered-native
cp kafka-buffered-native images/kafka-buffered-native/
```

The newer open-source [GraalVM Community 25.6.5.1](https://github.com/graalvm/graalvm-ce-builds/releases/tag/graal-25.6.5.1) distribution is based on JDK 25.0.5.1. Download the official macOS AArch64 release archive and corresponding checksum, verify the checksum, and unpack it in the working directory (its extracted Home is `graalvm-community-25.6.5.1+2.1/Contents/Home`). The [Oracle GraalVM downloads page](https://www.graalvm.org/downloads/) documents the public archive URL format; the Oracle 25.6.5.1+4.1 build was downloaded from `https://gds.oracle.com/download/graal/25i6/archive/graalvm-jdk-25i6-25.0.5.1_macos-aarch64_bin.tar.gz` under the published free terms, without credentials. Its checksum URL returned 404, so the downloaded archive's SHA-256 is recorded without an independently retrieved publisher digest. Unpack it into `oracle-jdk/`. No system-wide JDK installation is required. The same trained reachability metadata was used by every native build.

```sh
python3 native-optimize.py ce
python3 native-optimize.py oracle
python3 native-optimize.py measure
python3 native-optimize.py diagnostic
python3 native-opt-finalize.py
```

The build harness uses -O3, -march=native, a 6 GiB compiler Java heap and four compiler threads. Native layouts and runtime caps:

| Configuration | Compiler and options |
| --- | --- |
| console-compact-parallel | Stock Kafka 4.4.0 console scripts, old JDK 25.0.2, compact object headers, Parallel GC |
| jvm-aot-ce25.0.2 | Same optimized buffered Java program, compact object headers, G1 and required producer/consumer AOT caches |
| native-ce25.0.2 | Old CE native compiler, Serial GC |
| ce25i6-default | Latest CE compiler, Serial GC, default compressed references and optional identity hashes |
| ce25i6-no-optional-identity | Same CE build except -H:-OptionalIdentityHashCodes |
| ce25i6-no-compressed-refs | Same CE build except -H:-UseCompressedReferences |
| ce25i6-young128m | Reuse exact ce25i6-default executable and libraries, runtime -Xmn128m only |
| ce25i6-young256m | Reuse exact ce25i6-default executable and libraries, runtime -Xmn256m only |
| oracle25i6-serial | Oracle 25.6.5.1+4.1, default ML-inferred profile, Serial GC |
| oracle25i6-g1 | Same Oracle compiler and default ML-inferred profile, --gc=G1 |

All buffered native/JVM runs retained the 32 MiB initial/minimum and 512 MiB maximum heap flags. The new CE `PrintFlagsFinal` showed a configured default MaxNewSize=0 (ergonomic) and MaximumYoungGenerationSizePercent=10. Runtime `-Xmn128m` and `-Xmn256m` changed the configured maximum young-generation size to exactly 134,217,728 and 268,435,456 bytes respectively. The default Serial GC policy remains Adaptive2. These are configured caps, not evidence that either cap was reached; the GC adjusts actual generation sizes. The [release notes](https://www.graalvm.org/release-notes/25.4/) document optional identity hashes becoming the Serial GC default, and [the memory guide](https://www.graalvm.org/jdk25.6/reference-manual/native-image/optimizations-and-performance/MemoryManagement/) documents the heap and GC options. Oracle builds additionally use their default ML-inferred profile, so CE versus Oracle is not solely a GC comparison; the two Oracle variants share that compiler/profile setting.

The newer compilers emitted companion JDK dylibs (including awt, fontmanager, java and jvm) in addition to the executable. The recorded inventory counts all emitted companion files, not just the executable; it is the full as-built package size, not a minimal dependency analysis. Old CE output was standalone. Builds were kept in separate directories for execution to prevent cross-version library replacement; the exact commands and SHA-256 of each output file, total byte sizes, source and JAR hashes are in `native-opt-builds.json`. The published harness builds directly into separate directories; the actual CE 25i6 builds first emitted their files in the experiment root and were copied with their own matching companion libraries into distinct directories before measured execution.

Three randomized rounds (seed 2026122703) ran the 10 configurations on fresh single-partition topics, for 30 measured pairs. Each pair verified broker end offset, exact consumer records, byte length, fixture SHA-256 and exit codes. The two old-version preparation pairs, six native smoke pairs and ten separate GC diagnostic pairs are not included in the timed cohort. The earlier Kite/kcat matched 33-pair cohort is independent of these ten variants, and peer tools were not retimed in this extension.

GC diagnostics logged only separate full verified pairs with no timing claims taken from those runs. JVM uses `-Xlog:gc=info:stderr`, native Serial uses `-XX:+PrintGC`; Oracle native G1 printed tagged GC logs on stdout. Its diagnostic harness therefore separates only lines beginning with the GC tag and verifies the remaining output exactly against the fixture. An older native LogFile switch and a native G1 unified-logging retry were unsupported; those attempts were excluded. The final diagnostic summaries count logged pause events (not necessarily collections or cycles, because G1 can emit multiple pause events per cycle), and report sums and maxima of logged pause durations. The observations from one diagnostic pair per configuration are not repeat-run pause distributions. The 128 MiB cap did not reduce observed pause counts versus the default CE build (26 producer, 13 consumer in both); total logged pause durations were lower in that one diagnostic. The measured producer timings have substantial variation, and the consumer ranges overlap. Do not infer all speed differences from the cap or the GC log. Raw pause event logs (only GC-tagged lines), summary CSV and exact measured data are included.

After saving the results and hashes, remove only the dedicated benchmark container and volumes, the unused image if downloaded just for this benchmark, and the temporary directory containing all downloaded JDKs, caches, executable bundles and fixture.
