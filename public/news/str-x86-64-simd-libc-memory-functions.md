# str tunes memcpy and libc string functions for each x86-64 CPU

[str](https://github.com/pg83/str) is an MIT-licensed x86-64 library implementing **26 libc string and memory functions**, including `memcpy`, `memset`, `strlen` and `strstr`. [Presented on 24 December](https://news.ycombinator.com/item?id=51036624), str combines a custom SIMD compiler with a learned model that selects implementations at runtime.

The project grew out of efforts to speed up statically linked musl applications. The author replaced Clang and C intrinsics with a [SIMD language called `.sk`](https://github.com/pg83/str/blob/main/doc/language.md). All 26 routines fit in about 120 KiB of source, compiled directly to ELF objects by a Python compiler. By tracking which registers an internal routine modifies, the compiler can avoid unnecessary register saves around calls.

## How str chooses a memcpy implementation

The widest SIMD instruction is not always the fastest choice. Memory-copy performance depends on the buffer size, how much data fits in cache and how much memory bandwidth other cores are using.

Where glibc uses hand-written dispatch rules, str's [linear model](https://github.com/pg83/str/blob/main/doc/dispatch-ml.md) learns from measurements across **58 x86-64 CPUs spanning 31 microarchitectures**. At startup, the library reads hardware features and cache sizes through CPUID. Roughly 4.3 KiB of integer model weights help select kernels and the buffer-size thresholds at which to switch between them.

On supported hybrid Intel processors, it builds separate tables for performance and efficiency cores. For size ranges where the tables disagree, str checks the current core type before selecting a kernel. The model itself is evaluated at startup, not on every memory copy.

## Verifying and benchmarking the generated code

The project uses [Z3 and Bitwuzla](https://github.com/pg83/str/blob/main/dev/proof/README.md) to verify properties of selected routines, including copy-loop correctness and memory bounds. The machine-code proofs examine linked x86-64 instructions, and Lean 4 verifies a theorem underlying Two-Way substring search.

In the author's [58-CPU benchmark](https://github.com/pg83/str#benchmarks-vs-glibc-243), str recorded **3.14% lower geometric-mean execution time** than glibc 2.43 over the full test corpus. The tests introduce shared-cache and SMT pressure and read back written data. [ClickHouse's libcBench](https://libcbench.clickhouse.com/) provides an independent comparison of str and other libraries on two x86-64 systems, with fixed-size, random-size and multithreaded tests.

str targets x86-64 System V ELF platforms. Developers can build `libstr.a` with Python 3 and call prefixed functions such as `str_memcpy`, or test the shared library on dynamically linked Linux programs with `LD_PRELOAD`. Both offer a way to evaluate the kernels on the processors and workloads that matter to them.
