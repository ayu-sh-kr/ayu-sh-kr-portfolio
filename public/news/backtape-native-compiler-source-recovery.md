# BackTape compiles native programs that retain their original source

BackTape, an experimental programming language and native compiler, was [presented on Hacker News on 24 December](https://news.ycombinator.com/item?id=51035345) with an unusual property: the compiler can return the original source code of an unstripped executable, including comments. The project began as an esoteric language. Its Rust compiler now builds executables for macOS, Linux and Windows, as well as WebAssembly modules, without relying on LLVM.

Alongside source recovery, BackTape uses an **arena-based memory model** and a small set of its own optimisation passes. The compiler itself is under 2 MB, according to the project.

## Getting source code back from an executable

Conventional native compilation discards information that a processor does not need, such as comments and many of the names used in the source. A decompiler can reconstruct operations and control flow, but those original details may no longer exist in the machine code.

BackTape takes a different route. By default, a program built with `bt build` contains a compressed copy of its source, which the project calls a **mirror**. Running `bt decompile` on that executable extracts the stored text instead of attempting to infer what the developer originally wrote.

For a BackTape file named `tally.bt`, the workflow on macOS or Linux is:

```bash
bt build tally.bt -o tally
bt decompile tally
bt inspect tally
bt verify tally
```

The inspection command reports the build target, compiler version, optimisation level and whether the source is present. With the matching compiler version, verification uses that information to rebuild the program and compare its bytes against the original executable. That makes the mirror useful for inspecting and checking an artefact received without its accompanying source file.

For distribution without the embedded source, `bt build --strip` omits the mirror. BackTape can still attempt to translate the resulting executable into its own low-level code, but names, comments and source structure are not recovered exactly. Shared C libraries leave out the mirror by default and include it only with `--mirror`.

## Memory that rewinds at the end of a block

BackTape's other distinctive feature is how it manages allocations. A **rewind block** marks a region of an arena, a memory space in which multiple objects can be allocated and then reclaimed together. When the block finishes, its temporary allocations are released in bulk; the result is copied out so it remains available to the surrounding program.

For example, a program could create a list of squared integers, sum it and retain only the total:

```text
total := [<
    squares := each n in 0..1000 -> n * n
    sum squares
>]
print! total
```

The `each` expression can distribute sufficiently large workloads across CPU cores. The list does not need a separate deallocation operation; leaving the block reclaims its storage. There is a trade-off for long-lived allocations: growing a list repeatedly can retain earlier copies in the arena until its enclosing rewind block ends.

BackTape also evaluates expressions prefixed with `$` during compilation. Unlike the CPU parallelism built into `each`, GPU execution through `gpu each` is currently limited to supported integer and Boolean loops on macOS using Metal.

## Compilation speed versus runtime performance

BackTape produces [native executables](/blog/what-is-a-native-build/) using a compact compiler. Its instruction-level passes handle constant folding, dead-code elimination, function inlining and selected loop optimisations.

In the announcement, the author reports compiling a generated 10,000-line program in **0.12 seconds** with BackTape at `-O3`, compared with 1.3 seconds using Clang at `-O2`. The settings belong to different compilers; the timings describe that workload rather than equivalent optimisation or generated-code quality.

The project's separate [runtime benchmarks](https://github.com/BackTape-Language/backtape#speed-and-size) report the best of three runs on an Apple M5. Clang uses `-O2` and BackTape uses its default `-O2`.

| Workload | BackTape | Clang |
| --- | --- | --- |
| Recursive Fibonacci | 31 ms | 15 ms |
| Prime sieve (20M flags) | 84 ms | 125 ms |
| Mandelbrot | 111 ms | 76 ms |

In these tests, the sieve runs faster with BackTape, while Clang produces faster code for recursive calls and floating-point computation.

For developers experimenting with small native tools that process data in batches, BackTape brings together short build cycles, bulk memory reclamation and the ability to inspect or rebuild an executable from its embedded source. The BSD 3-Clause project offers a [browser playground](https://backtape-language.github.io/backtape/) and packages through PyPI, Homebrew, Scoop and Cargo. Its 2.x series remains experimental, with language and toolchain changes possible between releases.

## Sources

- [BackTape source code, language and compiler documentation](https://github.com/BackTape-Language/backtape)
- [Compiler optimisation levels](https://github.com/BackTape-Language/backtape#optimisation-levels)
- [Benchmark runner](https://github.com/BackTape-Language/backtape/blob/main/benches/run.sh)
