# Pomar 0.1 keeps native debug builds fast and mutations visible

The `/health` handler in Pomar’s example web server returns a short string. Other requests increment a shared counter and format a new response. You can see where that second path needs a writable allocator before you even open the library code.

That’s the idea behind [Pomar 0.1](https://github.com/bbodi/pomarlang/releases/tag/v0.1.0), an early public release of an open-source systems programming language. It brings **explicit memory and mutation** together with a compiler designed for quick edit-and-test cycles.

## What the HTTP example makes visible

The [example server](https://github.com/bbodi/pomarlang/blob/v0.1.0/examples/06_http_server.pmr) creates a 4 MB arena, a region of memory the program can allocate from. At startup, `#alloc` marks calls allowed to allocate, and `mut` marks arguments a call may change. The server passes a writable allocator to the handler, which uses it when formatting the counted response. Those markers show which operations can allocate or mutate the supplied state without having to trace each call into the standard library.

Pomar also has **linear ownership** for resources marked `own`. The compiler checks that an owning handle is consumed or passed on, so, for example, a thread handle cannot quietly go out of scope without being joined or handed off.

## How Pomar builds native code

The [C99 compiler](https://github.com/bbodi/pomarlang/blob/v0.1.0/doc/architecture.md) stores parsed code in compact arrays and checks each function’s body in one walk. For native debug builds, **tinygen** emits machine-code object files in parallel for the linker. Release builds instead emit C and hand optimization to a C compiler.

On a **generated 50,000-line program** run on 24-core Linux, the project reports:

| Build mode | Project-reported time |
| --- | ---: |
| Native debug, including linking | ~48 ms |
| Optimized release through C | ~4.5 s |

The figures measure compiler turnaround on the project’s own workload. To see what the split feels like, try changing the response in the example server: a debug build is the path for checking the edit, while the separate release build is where the optimizer does its work.

## Sources

- [Pomar 0.1.0 release and downloads](https://github.com/bbodi/pomarlang/releases/tag/v0.1.0)
- [Compiler benchmark and workload](https://github.com/bbodi/pomarlang#speed)
- [The project author’s Show HN launch](https://news.ycombinator.com/item?id=50891170)
