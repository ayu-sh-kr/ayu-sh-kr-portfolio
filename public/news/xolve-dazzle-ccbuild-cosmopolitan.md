# Xolve, Dazzle, ccbuild and Cosmopolitan Libc from build to runtime

A scheduled sales report starts a fresh Java virtual machine (JVM) every morning. Xolve’s sample query took about a second on its first run and about 26 milliseconds on a repeat in the same JVM. Which of those numbers should you use to estimate tomorrow’s run?

Neither tells you how much work a fresh process can reuse. For that, look at Xolve’s disk cache tests. The other three projects tackle different stages of a program’s life.

| If you need to… | Start with | What to inspect |
| --- | --- | --- |
| Run a query in a fresh JVM | Xolve | Which compiled classes survive the restart |
| Compile a Dazzle program | Dazzle 0.4 | The C source it generates |
| Rebuild after editing one C++ file | ccbuild | Which steps Ninja skips |
| Ship SQLite on Windows | Cosmopolitan Libc 5.0 | How the runtime handles file locks |

## Xolve reuses the code it generates for a query

Xolve is a prototype query engine that runs on the JVM. Spark SQL can keep planning the query and pass supported filtering and column calculations to Xolve. In the project’s sales examples, Xolve reads Parquet into Arrow batches, filters rows by price, and computes values such as revenue. It generates a **kernel**, a routine that can perform several of those steps in one pass through a batch. The CPU can run that routine, and TornadoVM can compile suitable kernels for a GPU.

Groovy compiles the generated routine on the first run. Xolve can save those compiled classes on disk so the next process can load them. A separate JVM cache, built with Project Leyden, saves work the JVM does to load and link classes.

![The first JVM compiles the query kernel and stores its class files on disk. A new JVM loads those files when it runs the same query.](/news/assets/xolve-dazzle-ccbuild-cosmopolitan/xolve-kernel-cache.svg)

The Xolve team tested both caches together on an Apple M4 Pro with JDK 25, using a million rows in four Parquet files.

| CPU startup measurement | Neither cache | Both caches |
| --- | ---: | ---: |
| Kernel compilation or loading | ~410 ms | 3–6 ms |
| First query | ~1,010 ms | ~275 ms |
| Whole benchmark process | ~1.27 s | ~0.47 s |

With both caches in place, the fresh process still opens the data and runs the query. It can get to that work sooner because the JVM classes and the compiled query routine are ready to load.

## Dazzle 0.4 generates C

Dazzle is a systems language that checks how references are used and decides where to allocate values. Version 0.4, released December 7, emits C after those checks and passes it to a compiler such as Clang or GCC. When a program uses a C++ library, Dazzle generates C wrappers for the calls across that boundary.

![The Dazzle compiler checks references and decides where to allocate values before it emits C. A C compiler builds the emitted code into a native executable.](/news/assets/xolve-dazzle-ccbuild-cosmopolitan/dazzle-c-output.svg)

On Linux and Windows, the release includes the Tiny C Compiler for debug builds. The project reports about a quarter of a second to rebuild a one-function edit in its 4,000-line game. The runtime table covers a separate test. Dazzle’s December 8 benchmark timed whole programs on a Ryzen 7 H 255, built with Clang 19 at the same optimization level. The values are medians of ten runs.

| Workload | Dazzle | C++ |
| --- | ---: | ---: |
| Word count | 124 ms | 156 ms |
| Parallel N-body simulation | 260 ms | 266 ms |
| Ray tracing | 466 ms | 454 ms |

Word count shows the largest runtime difference of the three. The N-body simulation and ray tracer finish within a few percent of their C++ counterparts.

## ccbuild turns a C++ file into a Ninja build plan

With ccbuild, a project declares its targets, compiler options and dependencies in `build.cc`. The CLI compiles that file into a cached runner. Running it builds the dependency graph in memory, checks for duplicate targets and cycles, and hands the compile and link steps to Ninja.

The maintainer’s example has a static library, `utils`, and an executable, `myapp`. A clean build compiles two source files, archives the library and links the executable. After an edit to `main.cc`, Ninja can reuse the unchanged library and rebuild the executable.

![Ninja recompiles the edited main.cc and relinks myapp using its new object file and the existing libutils.a.](/news/assets/xolve-dazzle-ccbuild-cosmopolitan/ccbuild-incremental-link.svg)

ccbuild itself is bootstrapped with CMake on Linux or macOS and can then rebuild itself from its own `build.cc`.

## Cosmopolitan Libc 5.0 improves SQLite file locking on Windows

Cosmopolitan’s C and C++ toolchain produces an **Actually Portable Executable**. A single file contains native code and the startup information needed to launch on supported systems, including Linux, macOS and Windows. Once it starts, Cosmopolitan supplies C library functions for the host it is running on.

Version 5.0 improves Windows path handling, adds C11 threads and implements `fcntl` file locking on Windows. That last change matters to a portable tool that embeds SQLite. If two processes open the same database, SQLite relies on file locks to coordinate access.

![On Windows, two processes open the same SQLite database. One holds the write lock, so the other cannot write while that lock is held.](/news/assets/xolve-dazzle-ccbuild-cosmopolitan/cosmopolitan-sqlite-locking.svg)

## What to measure in your workflow

For a scheduled Xolve report, time from process launch to the first answer. For Dazzle and ccbuild, a one-file edit tells you more about everyday development than a clean build alone. Dazzle changes how that file gets compiled, while ccbuild helps determine what has to be rebuilt. Once the executable ships, check that the same operation works on each target system. For a Cosmopolitan tool that embeds SQLite, that includes opening the same database from two processes.

## Sources

- [Xolve design and startup measurements](https://github.com/paulk-asert/xolve/blob/927a90d76698f74eaf11a4af5a453f2f3be6b9f2/DESIGN.md#5zd-built-start-up-with-a-leyden-aot-cache-and-an-on-disk-kernel-cache)
- [Dazzle 0.4 project notes](https://dazzle-lang.github.io/project/status/#what-04-brought) and [benchmark results](https://dazzle-lang.github.io/project/benchmarks/#the-latest-run)
- [ccbuild documentation and architecture](https://github.com/aniket-ray/ccbuild/tree/1e6f6fae427154088b4b542b1e83afabd47f2722#architecture)
- [Cosmopolitan Libc 5.0 release notes](https://github.com/jart/cosmopolitan/releases/tag/5.0.0)
