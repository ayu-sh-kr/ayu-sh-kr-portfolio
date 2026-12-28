# Clangwerk can rebuild a C++ program one function at a time

[Clangwerk](https://github.com/bonninr/clangwerk), a new fork of Clang 23, keeps parsed C++ headers in memory between builds. When an edit stays inside a function, Clangwerk can compile just that function and relink the program.

In the author’s RocksDB tests, the new executable was ready in **140 to 340 milliseconds**. Linking alone took 110 milliseconds.

A build tool like [Ninja can skip unchanged files](/news/xolve-dazzle-ccbuild-cosmopolitan/). That still leaves the compiler with the entire file you touched, even if you changed a single return statement.

Clangwerk puts the replacement function in a separate object file and inserts a jump to it at the start of the old function. The mold linker can then reuse the rest of the original object file.

## How much faster were the RocksDB builds?

The author [timed each build](https://github.com/bonninr/clangwerk/tree/31036a57ab0d5ae4befa0b585443e6d48b165628#performance) from the moment the command ran until the linker produced an executable. The tests covered 351 files in RocksDB 10.10.1 on Linux, with a Ryzen 9 5950X, 128 GB of RAM and optimisation disabled (`-O0`).

<div class="dependency-table" role="region" aria-label="RocksDB build times with Clang 23 and Clangwerk" tabindex="0">

| Build | Clang 23 | Clangwerk |
| :--- | :--- | :--- |
| Full build | 31.8 s | **3.07 s** |
| Function edit | 0.67–3.85 s | **0.14–0.34 s** |
| Header edit | 4.2–31.8 s | 0.02–4.5 s |

</div>

The full build benefits from sharing work across files. Clangwerk starts a server that [keeps parsed headers in memory](https://github.com/bonninr/clangwerk/blob/31036a57ab0d5ae4befa0b585443e6d48b165628/docs/how-it-works.md). Compiler processes inherit those headers, and the first process to need an inline function generates the code for the others.

The wide range for header edits comes down to how many files use the name that changed. Clangwerk gives those files priority.

In one [RocksDB test](https://github.com/bonninr/clangwerk/blob/31036a57ab0d5ae4befa0b585443e6d48b165628/RESULTS.md#edits-end-to-end), 218 files included `coding.h`. After an edit to `PutFixed32`, Clangwerk recompiled **one of those files** before linking. When the author added a member to a widely used mutex type, Clangwerk had to recompile all 178 files that included its header.

## What changes in a debugging session?

Clangwerk currently targets **unoptimised builds on Linux**. Adding `-g` to include debug information switches code generation from TPDE to LLVM. For optimised releases, the project recommends regular Clang.

That 140 ms rebuild ends as soon as the program can run. Clangwerk then recompiles the full source file in the background and replaces the patched object file. Until it finishes, a debugger can show old line numbers below the edit.

If you need to set a breakpoint there, `-exact` makes Clangwerk finish the recompile before linking.
