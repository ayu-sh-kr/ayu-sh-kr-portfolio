# Pomar programming language (pomarlang) and the two uses of mut

Can a function reorder an array you pass to it? In **Pomar**, you can tell at the call site. A sort that changes the original array reads `mut scores.sort()`. Leave out `mut` and the compiler rejects the call.

The [pomarlang repository](https://github.com/bbodi/pomarlang/blob/v0.1.0/README.md#pomarlang) includes a native compiler, a standard library, a formatter, a test runner and a language server. [Pomar 0.1.0](https://github.com/bbodi/pomarlang/releases/tag/v0.1.0), the first public release, arrived on December 13 for Linux, macOS and Windows.

A function declares write access in its signature. The caller has to [mark the argument too](https://github.com/bbodi/pomarlang/blob/v0.1.0/doc/guide.md#pointers-and-call-site-marks). Here’s how that works when the array belongs to you.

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

Save the original example as `scores.pmr` and check it once before editing. Then remove only the marker on the sort call and run the same command again.

```sh
pomar check scores.pmr
```

The second check should flag the sort. Restore the marker to keep the in-place sort, or remove the sort and change `let mut` to `let` to preserve the input order.

## How Pomar builds a native executable

Pomar checks each function before generating native code. For debug builds, it can split the functions across threads and generate machine code in parallel with [tinygen](https://github.com/bbodi/tinygen). For optimized builds, it generates C and passes it to a C compiler.

In the [project’s benchmark](https://github.com/bbodi/pomarlang/blob/v0.1.0/README.md#speed) on a 24-core Linux machine, Pomar spent 14.3 milliseconds checking types, ownership and lint rules across 50,000 lines of generated code. The project reports **about 48 milliseconds** for the full debug build, including linking, and **4.5 seconds** for the optimized build.

For a related question about shared data, [Ocelot checks parallel loops for conflicting writes](/news/ocelot-systems-language-concurrency/). In the scores example, the narrower question is enough for a review. Should the next line see the lowest score or the first one entered?

## Sources

- [Pomar 0.1.0 release and downloads](https://github.com/bbodi/pomarlang/releases/tag/v0.1.0)
- [The creator’s launch post on Hacker News](https://news.ycombinator.com/item?id=50891170)
- [Pomar’s guide to bindings and mutation](https://github.com/bbodi/pomarlang/blob/v0.1.0/doc/guide.md#bindings-and-mutation)
- [Compiler architecture and build stages](https://github.com/bbodi/pomarlang/blob/v0.1.0/doc/architecture.md)
