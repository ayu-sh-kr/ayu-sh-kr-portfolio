# str tunes memcpy and libc string functions for each x86-64 CPU

[str](https://github.com/pg83/str) is an MIT-licensed x86-64 library implementing **26 libc string and memory functions**, from `memcpy` and `memset` to `strlen` and `strstr`. Presented on December 24, the project grew out of an effort to speed up statically linked musl applications.

The author initially used Clang and C intrinsics, where changes to compiler versions could alter performance. str now defines its kernels in a small SIMD language called `.sk`. All 26 routines occupy about 120 KiB of source, and a Python compiler emits ELF object code directly.

## How str picks the right memory routine

A wider SIMD instruction doesn't necessarily make a memory copy faster. The best implementation also depends on the size of the buffer, the CPU's cache and how other cores use memory bandwidth.

The [dispatch model](https://github.com/pg83/str/blob/main/doc/dispatch-ml.md) learns from measurements across **58 CPU configurations and 31 microarchitectures**, from Intel Westmere to AMD Zen 5 and Intel Granite Rapids. At startup, str uses CPUID to identify available instructions and cache geometry. Around 4.3 KiB of integer model weights help it choose implementations and buffer-size thresholds.

On supported hybrid Intel chips, str builds separate tables for performance and efficiency cores. When their preferred kernels differ, it can select the appropriate one as a thread moves between core types.

## Verifying the generated machine code

The project uses [Z3 and Bitwuzla](https://github.com/pg83/str/tree/main/dev/proof) to check properties of selected routines down to their generated machine code, including copy-loop correctness and memory bounds. It also proves a theorem underlying its Two-Way substring search algorithm in Lean 4.

In the maintainer's [fleet benchmark](https://github.com/pg83/str#benchmarks-vs-glibc-243), str recorded **3.14% lower geometric mean execution time** than glibc 2.43, with background cache pressure and read-after-write checks. [ClickHouse's independent libcBench](https://libcbench.clickhouse.com/) also compares str with glibc, musl and other implementations using its own measurement methodology.

Developers can build `libstr.a` with Python 3 alone or try the shared library through `LD_PRELOAD` on dynamically linked Linux programs. For workloads that spend significant time copying or scanning bytes, str offers a compact alternative to evaluate on the target processor.
