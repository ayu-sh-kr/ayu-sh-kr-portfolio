# Pomar 0.1 launches with compiler checks for in-place changes

Pomar, a new open-source systems programming language, made its [public debut on December 13](https://github.com/bbodi/pomarlang/releases/tag/v0.1.0). Version 0.1.0 ships for Linux, macOS and Windows with a native compiler, standard library, formatter, test runner and language server for editors.

Pomar gives developers a way to answer a familiar question in code review. Can a function rearrange the array you just passed to it? In Pomar, a function that needs write access to the array has to say so in its signature. The caller has to mark that access with **`mut`**, and the compiler checks that the two agree.

## Why Pomar uses `mut` twice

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

## What the compiler checks before a native build

We tested the example with Pomar 0.1.0. Running `pomar check scores.pmr` caught the edit before we built an executable. Keeping the sort and removing just its `mut` produced a different error. This time the compiler pointed straight to the call that needed write access.

These checks run alongside type and ownership checks as Pomar works through each function. For debug builds, it can divide the functions among several threads and generate machine code in parallel with [tinygen](https://github.com/bbodi/tinygen). For optimized builds, it generates C and hands that work to a C compiler.

In the [project’s benchmark](https://github.com/bbodi/pomarlang/blob/v0.1.0/README.md#speed) on a 24-core Linux machine, Pomar spent 14.3 milliseconds checking types, ownership and lint rules across 50,000 lines of generated code. The full debug build, including linking, took about **48 milliseconds**. The optimized build took about **4.5 seconds**.

The same rules held in both builds of the scores program. With `let scores` in place, restoring the sort required making the array writable again. A reviewer could see that change in the declaration and at the call itself.

## Sources

- [Pomar 0.1.0 release and downloads](https://github.com/bbodi/pomarlang/releases/tag/v0.1.0)
- [The creator’s launch post on Hacker News](https://news.ycombinator.com/item?id=50891170)
- [Pomar’s guide to bindings and mutation](https://github.com/bbodi/pomarlang/blob/v0.1.0/doc/guide.md#bindings-and-mutation)
- [Compiler architecture and build stages](https://github.com/bbodi/pomarlang/blob/v0.1.0/doc/architecture.md)
