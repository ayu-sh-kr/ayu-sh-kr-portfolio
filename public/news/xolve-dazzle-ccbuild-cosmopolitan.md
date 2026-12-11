# Xolve, Dazzle, ccbuild and Cosmopolitan: four changes from query to binary

When a report takes a second to return, the wait might be in the query or in starting the program that runs it. A slow rebuild is a different problem, and so is getting the finished tool to run on another operating system.

Four projects touch those points this week. Xolve combines work inside a JVM query. Dazzle 0.4 changes what its compiler emits. ccbuild lets C++ describe its own build. Cosmopolitan Libc 5.0 changes what a portable C program can rely on once it runs.

## Xolve runs several query steps together

[Xolve](https://github.com/paulk-asert/xolve) is an early JVM execution engine that can sit beneath tools such as Spark SQL. In the project’s sales example, it skips Parquet row groups that cannot match, then filters the remaining rows, looks up a region and counts the matches. Xolve generates a **kernel**, a routine that performs those steps together for each batch. It can run that routine on the CPU or send suitable work to a GPU through TornadoVM.

Generating that routine has a cost when a process starts. The [Xolve team’s CPU startup test](https://github.com/paulk-asert/xolve/blob/main/DESIGN.md#5zd-built-start-up-with-a-leyden-aot-cache-and-an-on-disk-kernel-cache) used JDK 25 on an Apple M4 Pro, with one million rows across four Parquet files. The JVM cache preserves startup work; a separate disk cache keeps the generated kernel so Groovy needn’t compile it again.

| CPU measurement | Neither cache | Both caches |
| --- | ---: | ---: |
| First query | ~1,010 ms | ~275 ms |
| Whole benchmark process | ~1.27 s | ~0.47 s |

That makes startup worth checking for a short-lived reporting job. A long-running service should measure repeat queries separately.

## Dazzle 0.4 emits C instead of C++

[Dazzle 0.4](https://dazzle-lang.github.io/project/status/#what-04-brought) switches its generated output from C++ to C. Dazzle still checks references and decides where values live before handing the generated code to a C compiler. It can still call into C++ libraries through generated C wrappers. Time spent compiling the program and time spent running it are separate questions.

The [project’s release benchmarks](https://dazzle-lang.github.io/project/benchmarks/) report median runtimes over 10 runs on a Ryzen 7 H 255, using Clang 19 for generated C and for the equivalent C++ programs.

| Workload | Dazzle | C++ |
| --- | ---: | ---: |
| Word count | 124 ms | 156 ms |
| Parallel N-body simulation | 260 ms | 266 ms |
| Ray tracing | 466 ms | 454 ms |

Word count gained more than the other two workloads; the ray tracer was slightly slower. The programs use their respective standard libraries, so the results reflect those choices as well as the compiler.

## ccbuild writes the build plan in C++

[ccbuild](https://github.com/aniket-ray/ccbuild) puts targets, compiler flags and dependencies in a regular `build.cc` file. The CLI compiles that file into a cached runner. The runner constructs and validates the dependency graph, then hands the actual compile and link work to Ninja.

The [maintainer’s example](https://github.com/aniket-ray/ccbuild#3-build--run) describes one static library and one executable. Its clean build runs two compile steps, one archive step and one link step. Those counts help explain what Ninja gets to skip on a repeat build; they don’t tell you how long the build takes. The documented bootstrap still uses CMake on Linux or macOS.

## Cosmopolitan Libc 5.0 makes portable C builds easier to keep working

[Cosmopolitan Libc 5.0](https://github.com/jart/cosmopolitan/releases/tag/5.0.0) updates the toolchain and C runtime behind **Actually Portable Executables**. The format packages a native program so the same artifact can run on supported systems rather than shipping a separate build for each OS.

Version 5.0 adds C11 threads and improves Windows path handling and file locking. File locking is the one to check if a portable command-line tool embeds SQLite: launching on Windows is only the first step. Two processes opening the same database are a more useful test of the new behavior.

![Four separate execution paths: Xolve fuses work on row batches; Dazzle emits C for a system compiler; ccbuild hands a C++ target graph to Ninja; Cosmopolitan packages native code for supported operating systems.](/news/assets/xolve-dazzle-ccbuild-cosmopolitan/four-execution-paths.svg)

## Measure the part that makes you wait

For a slow report, separate Xolve’s first answer from a warm query. For a Dazzle program, record the edit-to-build time separately from runtime. For ccbuild, check what Ninja rebuilds after one source edit and one header edit. For Cosmopolitan, run the same executable on the systems you ship to and exercise the behavior that matters there. Each check tells you whether the change helps where you actually need it.

## Sources

- [Xolve design and startup measurements](https://github.com/paulk-asert/xolve/blob/main/DESIGN.md)
- [Dazzle 0.4 project notes and benchmarks](https://dazzle-lang.github.io/project/benchmarks/)
- [ccbuild source, build example and architecture](https://github.com/aniket-ray/ccbuild)
- [Cosmopolitan Libc 5.0 release notes](https://github.com/jart/cosmopolitan/releases/tag/5.0.0)
