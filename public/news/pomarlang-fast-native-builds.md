# Pomar 0.1 launches with explicit mutation checks at the call site

[Pomar 0.1.0](https://github.com/bbodi/pomarlang/releases/tag/v0.1.0), the first public release of a new open-source systems programming language, arrived on December 13 for Linux, macOS and Windows. It includes a native compiler, a standard library, a formatter, a test runner and a language server for editors.

One of Pomar’s rules answers a question that often comes up in code review. Can a function change the array you just passed to it?

In Pomar, a function that needs write access declares it in its signature. The caller also has to [mark the argument with `mut`](https://github.com/bbodi/pomarlang/blob/v0.1.0/doc/guide.md#pointers-and-call-site-marks). That makes it possible to spot an in-place change without opening the function’s source code.

## Why Pomar uses the `mut` keyword twice

In this adaptation of [Pomar’s introductory example](https://github.com/bbodi/pomarlang/blob/v0.1.0/README.md#pomarlang), a program sorts four scores and prints the lowest one, `64`.

```pomar
fn main() {
    let mut scores = [4]int[72, 95, 81, 64]
    mut scores.sort()
    println(scores[0])
}
```

The first `mut` makes the array writable. The second marks the call that rearranges it. Reading the first score on the next line needs no marker.

Now suppose you want the first score recorded, regardless of rank. **If you delete only the sort line, will the program print `72`?**

<div>
  <dota-accordion
    header="Check your answer"
    description="No. Pomar rejects a local variable marked writable if nothing ever changes it. Once you remove the sort, the compiler points back to the declaration. Change “let mut scores” to “let scores” and the program prints 72."
  ></dota-accordion>
</div>

## How the Pomar compiler checks for write access

The compiler can also catch a missing marker. Leave `let mut scores` in place but remove the `mut` before `scores.sort()`, and Pomar flags the call that needs write access.

Developers can save the example as `scores.pmr` and run `pomar check scores.pmr` to see the error without building an executable.

Pomar checks each function before generating native code. For debug builds, it can split the functions across threads and generate machine code in parallel with [tinygen](https://github.com/bbodi/tinygen). For optimized builds, it generates C and passes it to a C compiler.

In the [project’s benchmark](https://github.com/bbodi/pomarlang/blob/v0.1.0/README.md#speed) on a 24-core Linux machine, Pomar spent 14.3 milliseconds checking types, ownership and lint rules across 50,000 lines of generated code. The project reports **about 48 milliseconds** for the full debug build, including linking, and **4.5 seconds** for the optimized build.

Back in the scores program, changing the declaration to `let scores` protects the original order. A later edit that restores the sort also has to restore write access, making both changes visible in the code review.

## Sources

- [Pomar 0.1.0 release and downloads](https://github.com/bbodi/pomarlang/releases/tag/v0.1.0)
- [The creator’s launch post on Hacker News](https://news.ycombinator.com/item?id=50891170)
- [Pomar’s guide to bindings and mutation](https://github.com/bbodi/pomarlang/blob/v0.1.0/doc/guide.md#bindings-and-mutation)
- [Compiler architecture and build stages](https://github.com/bbodi/pomarlang/blob/v0.1.0/doc/architecture.md)
