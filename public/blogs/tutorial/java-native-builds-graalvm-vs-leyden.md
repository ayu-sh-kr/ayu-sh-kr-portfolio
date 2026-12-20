# GraalVM vs Project Leyden for Spring Boot deployments

When a Spring Boot service scales to zero, the next request has to wait for a new instance. Spring can report a successful start before it has handled a single HTTP request. How much of the work behind that first response can you move into the build?

Take a **Spring Boot pricing service** with one endpoint, `GET /quote`. The controller returns a Java `Quote` record for item `A17` at a fixed price of 1,299 cents. Jackson turns that record into JSON. With no database call in the way, you can see which classes Spring loads at startup and which ones it first needs to serve the quote.

We’ll compare the plain JVM, the JVM with an ahead-of-time (AOT) cache and a GraalVM native executable. We’ll also build two caches to see what changes when the training run serves one quote before it exits.

If class loading delays the first response, **try the JVM AOT cache first**. Project Leyden lets HotSpot reuse work from a previous run while keeping the JVM and its just-in-time (JIT) compiler.

**Test GraalVM Native Image** when fresh processes are common and the first response still arrives too late, or when memory limits how many instances you can run. You’ll ship a platform-specific executable and take on a different build and testing routine.

If opening a database connection accounts for most of the delay, start there. Both builds still have to connect.

## What changes in the deployment?

Follow the same service from source to production. The middle column shows what your release pipeline has to deliver.

![The plain JVM runs a JAR, Native Image produces an executable, and Leyden adds a cache to the JVM deployment.](/blogs/tutorial/assets/java-native-builds-graalvm-vs-leyden/03-three-roads.svg)

For each option, a different release check tells you whether the build is ready to ship.

| Deployment | What to verify before release |
| --- | --- |
| Plain JVM | The packaged service handles the first request and can take its share of traffic. |
| JVM with a Leyden cache | The production JVM accepts the cache. Training covers the requests that matter. |
| GraalVM Native Image | The executable runs on the target OS and CPU with the libraries it needs. Rare requests work too. |

A production pricing service often has one more complication. Alongside the standard price in the example, a retailer might offer contract prices to a few customers. If a separate handler calculates those prices, what happens when training only exercises the standard one?

## The first response and the next hundred

For `GET /quote`, start the clock when the process launches. Mark when the service is ready for traffic, then when the client receives a valid price. A readiness probe can succeed without ever calling the pricing code.

![Illustrative timeline from process launch through readiness to the first complete quote. The two intervals cover startup and request handling.](/blogs/tutorial/assets/java-native-builds-graalvm-vs-leyden/01-where-startup-time-goes.svg)

As Spring creates beans and starts the web server, HotSpot loads, verifies and links classes as needed. The first request can trigger more work. Spring MVC may initialise its dispatcher, Jackson may prepare a JSON serialiser, and the application may open its first connection to a pricing service.

Then the mix of work changes. As requests arrive, HotSpot learns which methods run frequently and which implementations appear at a call site. If nearly every order uses the same price handler, the JIT can inline that handler into its caller. HotSpot can revise that choice when the mix changes.

![Illustrative JVM warm-up curve showing how throughput can change after the first response under a steady load.](/blogs/tutorial/assets/java-native-builds-graalvm-vs-leyden/02-jvm-warmup-curve.svg)

**Startup and warm-up can overlap.** A service can answer its first request promptly and still build up a queue when a load balancer sends it a full share of traffic. For a rolling deployment, the time until a new replica can carry that load may matter more than the time until it answers once.

## What a Leyden training run buys you

JDK 24 introduced caching for class loading and linking. [JDK 25 added method profiles and a simpler training command](https://inside.java/2025/10/20/jdk-25-performance-improvements/). A profile records observations such as which branches a method took. With that information available at launch, the JIT can start optimising sooner.

For a Spring Boot build, the interesting question is **where to stop training**. Spring can exit as soon as the application context refreshes. In the example below, that was enough to cache the `Quote` record. A single HTTP request brought in another piece of the response path, Jackson’s `GeneratorSettings` class.

![Illustrative comparison of two training runs. One stops at context refresh and the other exercises the HTTP handler and JSON response before exit.](/blogs/tutorial/assets/java-native-builds-graalvm-vs-leyden/05-startup-speed-compared.svg)

For the retailer, training can include both standard and contract prices. Even if training misses the contract handler, the JVM can still load it when a customer needs it. You lose the chance to prepare that path in advance.

Keep the cache with the application release that produced it. Rebuild it when the application, dependencies, JDK build, operating system or CPU architecture changes. The [JDK’s cache options](https://docs.oracle.com/en/java/javase/25/docs/specs/man/java.html) let you make a rejected cache fail a release check while allowing normal startup in production.

[JEP 544](https://openjdk.org/jeps/544) takes this further in JDK 28 early-access builds. The cache can also carry compiled machine code. The JVM still runs the application and can recompile methods as traffic changes. The JDK 25 example below uses class data and profiles.

## What Native Image needs to know at build time

[GraalVM Native Image](https://docs.spring.io/spring-boot/reference/packaging/native-image/introducing-graalvm-native-images.html) analyses the application from its entry points, follows the code it can reach and compiles it into a [native executable](/blog/what-is-a-native-build/). The executable includes runtime services such as garbage collection. The target machine needs no separate Java installation.

Suppose the retailer’s configuration names the class that calculates a contract price. The production service might look it up like this.

<div data-code-variant="focus" data-highlight-lines="1">

```java
Class.forName(config.get("handler.class"))
     .getDeclaredConstructor()
     .newInstance();
```

</div>

The builder can resolve some reflective calls when their arguments are constant. Here the class name arrives later. If the build has no other way to discover the handler and its constructor, the first order from that customer can fail even though the standard price works.

![Native Image can discover direct calls during analysis. A handler chosen by configuration may need its constructor registered for reflection.](/blogs/tutorial/assets/java-native-builds-graalvm-vs-leyden/04-what-native-build-deletes.svg)

Spring’s own AOT processing generates code and runtime hints for the application it sees at build time. Libraries can supply [reachability metadata](https://www.graalvm.org/latest/reference-manual/native-image/metadata/) for reflection, resources and proxies. For a custom lookup, register the known handlers with Spring runtime hints and test both configurations against the executable.

A tracing agent can help find missing registrations, but it only observes the paths you exercise. If customers can install entirely new handler JARs after deployment, keeping the JVM lets you preserve that workflow.

[GraalVM 25.1 removed fallback images](https://www.graalvm.org/release-notes/25.1/). The old `--no-fallback` option is deprecated and has no effect on that release. A useful CI check is to run the binary in the container you plan to ship and request a price for each handler, including the rarely used one.

## Run the same Spring Boot endpoint three ways

For the fixed-price endpoint, install Maven, GraalVM for JDK 25 and the [native build prerequisites](https://docs.spring.io/spring-boot/how-to/native-image/developing-your-first-application.html) for your platform. Point `JAVA_HOME` and `PATH` at that JDK. The example uses Spring Boot 4.2.0, Spring Web and GraalVM Native Support.

From an empty directory on Linux or macOS, fetch the project from [Spring Initializr](https://start.spring.io/).

<div data-code-variant="focus" data-highlight-lines="3-4">

```bash
curl -fsSL -G https://start.spring.io/starter.zip \
  -d type=maven-project -d language=java \
  -d bootVersion=4.2.0 -d javaVersion=25 \
  -d dependencies=web,native -o starter.zip
unzip -q starter.zip
```

</div>

Save this controller as `QuoteController.java` beside `DemoApplication.java`. The two highlighted lines define the route and the fixed quote you’ll check after each launch.

<div data-code-variant="focus" data-filename="src/main/java/com/example/demo/QuoteController.java" data-highlight-lines="10,12">

```java
package com.example.demo;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class QuoteController {
    public record Quote(String sku, int cents) {}

    @GetMapping("/quote")
    public Quote quote() {
        return new Quote("A17", 1299);
    }
}
```

</div>

For each launch below, use a second terminal to check the response. Expect HTTP 200 and a body of `{"sku":"A17","cents":1299}`. Stop the server with Ctrl+C before starting the next one.

<div data-code-variant="focus" data-highlight-lines="1">

```bash
curl -i http://localhost:8080/quote
```

</div>

### 1. Establish the JVM baseline

Use the same [extracted Spring Boot application](https://docs.spring.io/spring-boot/reference/packaging/aot-cache.html) for both JVM runs. That keeps the classpath layout constant when you add the cache.

<div data-code-variant="focus" data-highlight-lines="3-4">

```bash
mvn clean package
cp target/demo-0.0.1-SNAPSHOT.jar target/quote.jar
java -Djarmode=tools -jar target/quote.jar \
  extract --destination target/app
cd target/app
java -jar quote.jar
```

</div>

### 2. Train and verify the cache

Stay in `target/app`. The first command exits after context refresh and produces `quote.aot`. The second starts the server and requires a usable cache.

<div data-code-variant="focus" data-highlight-lines="2,4">

```bash
java -XX:AOTCacheOutput=quote.aot \
  -Dspring.context.exit=onRefresh -jar quote.jar

java -XX:AOTMode=on -XX:AOTCache=quote.aot \
  -Xlog:class+load=info:file=quote.log -jar quote.jar
```

</div>

You can check the failure case by pointing HotSpot at a missing file. Run these commands separately after stopping the server.

<div data-code-variant="focus" data-highlight-lines="1">

```bash
java -XX:AOTMode=on \
  -XX:AOTCache=missing.aot -jar quote.jar

java -XX:AOTCache=missing.aot -jar quote.jar
```

</div>

The first launch stops with `Unable to use AOT cache`. The second logs the problem and serves the quote anyway. That’s why a passing health check alone can miss a broken cache. Use `-Xlog:aot` to diagnose a mismatch, then rebuild from the files you deploy.

**What changes after one request?**

Train a second cache. This time, let the server start, send one `GET /quote` and stop it with Ctrl+C so the JVM can finish writing the cache.

<div data-code-variant="focus" data-highlight-lines="1">

```bash
java -XX:AOTCacheOutput=traffic.aot -jar quote.jar
```

</div>

Launch with the new cache. Send the same request, stop the server and compare the two class-loading logs.

<div data-code-variant="focus" data-highlight-lines="4-5">

```bash
java -XX:AOTMode=on -XX:AOTCache=traffic.aot \
  -Xlog:class+load=info:file=traffic.log -jar quote.jar

grep -F -e 'QuoteController$Quote source:' \
  -e 'GeneratorSettings source:' \
  quote.log traffic.log
```

</div>

On Linux x86-64 with GraalVM Community Edition 25.0.2, Spring Boot 4.2.0 and Jackson 3.1.8, the logs showed a difference in where HotSpot found Jackson’s `GeneratorSettings` class.

| Training stopped after | Source of GeneratorSettings |
| --- | --- |
| Context refresh | jackson-databind JAR |
| One HTTP response | shared objects file |

Both logs list `shared objects file` for the `Quote` record. The difference is further along the response path. The extra request put Jackson’s class in the cache too. You can use this check on a real endpoint before spending time on a longer load test.

### 3. Build and run the native executable

Return to the project root. Spring Initializr included the native build plugin, so the Maven profile can run Spring AOT processing and compile the application.

<div data-code-variant="focus" data-highlight-lines="2">

```bash
cd ../..
mvn -Pnative native:compile
./target/demo
```

</div>

The plain JVM, both cached launches and the native executable all returned the same quote. The Linux native build also produced shared libraries alongside `demo`, including `libjava.so` and `libjvm.so`. Check which libraries your application needs in the target container before copying the executable on its own.

Stop the process and run `mvn clean` when you’re done. This removes the generated files, including both caches.

## Which build earns its place in production?

A correct quote tells you that the endpoint works. To measure the wait, turn off class-loading logs and automate the client. Start a fresh process, poll the endpoint at a fixed interval and stop the clock at the first complete, correct response. Record the polling interval so you know how much precision you have.

Repeat with the same CPU and memory limits, the same application settings and the same traffic. Compare the spread across launches. Then send a steady load and record tail latency, sustained throughput and resident memory. Keep build time alongside those results.

![Decision guide for a Spring Boot service. Keep the plain JVM if it meets the target, try a cache for JVM startup work, and test native builds when cold starts or memory still limit the service.](/blogs/tutorial/assets/java-native-builds-graalvm-vs-leyden/06-which-road-decision-tree.svg)

For a [function that scales to zero](/blog/lambda-pricing-infra-alone/), include the platform’s own provisioning time. For a rolling deployment, watch how quickly a new replica can take traffic without slowing down the rest of the fleet.

For the retailer, the last test is to connect the database and request both standard and contract prices. If the cached JVM meets the target and still lets customers add handlers, ship the cache. If only the native executable fits the memory limit or returns the first quote in time, make those handler tests part of every release. And if the plain JVM already delivers the price on time within budget, keep it.
