# Delta vs Wasmtime: an ARM64-only WebAssembly runtime

[Delta](https://github.com/ziggy42/delta), an experimental WebAssembly runtime [presented on 2 January](https://news.ycombinator.com/item?id=51154340), takes a deliberately narrow approach to execution speed. It targets ARM64 on macOS and Linux, emits native ARM64 instructions through its own JIT, and is designed for embedding in another application.

The project lists support for WebAssembly 2.0 and 3.0, shared-memory atomics and WASI Preview 1. Its C library lets a host create an engine, load a module, instantiate it and invoke an exported Wasm function.

## What the M4 Max benchmark measures

The author's [benchmark report](https://github.com/ziggy42/delta/blob/main/docs/benchmarks.md) covers commit `be5f16a` and 43 single-threaded workloads, run repeatedly in the same process after warmup. The Linux comparisons ran in an ARM64 Docker environment on an Apple M4 Max with a pinned CPU.

| Runtime compared with Delta | Delta speedup |
| --- | --- |
| WasmEdge 0.19.0 | 1.16× |
| WAMR 2.4.6 | 1.21× |
| V8, Node 24.24 | 1.21× |
| Wasmtime 52.0.1 | 1.25× |

These are the author's geometric-mean ratios across the full suite, not a measurement of a specific server or application. Thirty of the 43 workloads are numerical kernels from PolyBench. The cryptography cases were used during tuning; only two workloads were held out. Across the ten real-world C and CoreMark workloads, excluding cryptography, the reported lead ranges from 1.07× to 1.16×.

Delta does not generate Spectre mitigations. The report includes a separate Wasmtime run with mitigations disabled, which also rounds to 1.25× across the full suite. That helps explain the published comparison without equating the runtimes' security profiles.

## Warm execution is not cold startup

Delta compiles functions when they are first called. On the report's SQLite workload, this costs roughly 55 milliseconds; compiling every function eagerly takes roughly 110 milliseconds. A precompiled AOT artifact can start sooner on a short-lived invocation.

The runtime uses an 8 GiB virtual guard region per linear memory by default. This is reserved address space, not 8 GiB of extra resident RAM; software bounds checks are available when virtual-address constraints make that approach unsuitable.

WebAssembly projects such as [Browsernetes](/news/browsernetes-kubernetes-browser-tabs/) demonstrate another side of Wasm's portability: running systems inside a browser. Delta focuses instead on native ARM64 hosts, where repeated execution of embedded modules could benefit from its narrower design.

The Apache-2.0 source is public, with an embedding API and reproducible benchmark instructions. The WebAssembly Component Model is not yet implemented, so integrations depending on that interface still need another runtime.
