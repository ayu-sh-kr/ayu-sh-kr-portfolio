# TinyGo adds ESP32-P4 support and Kotlin/Wasm goes stable

TinyGo 0.45 brings Go to three boards built around Espressif’s ESP32-P4 chip. Kotlin 2.5 reaches a different milestone this week. Its WebAssembly target has graduated from beta, giving teams that run Kotlin in a browser a commitment on how future updates will handle breaking changes.

Two smaller releases are worth a look for developers shipping native software. The TypeScript compiler xbintsc fixed a bug that could leave JSON exports unreadable, and Hare added a way for libraries to declare what they need on each operating system.

![](/news/assets/tinygo-xbintsc-kotlin-hare-language-tooling/instrument.svg)

## TinyGo 0.45 brings Go to ESP32-P4 boards

In [TinyGo’s release announcement](https://tinygo.org/blog/2026/tinygo-0.45-reflect-on-this/), a Waveshare development board draws the Mandelbrot fractal on its display. It’s one of three ESP32-P4 boards the compiler can now target. Initial support includes USB serial for communicating with a computer, plus I²C and SPI for connecting peripherals.

The release also fills gaps in Go’s **reflection** support, which lets a program inspect types and values while it runs. Libraries can now call a method they discover at runtime or construct a new type on the fly. That brings more existing Go packages within reach of TinyGo projects. Raspberry Pi Pico users also get fixes to the way TinyGo schedules work across the two cores on RP2040 and RP2350 chips.

## xbintsc fixes quoted keys in JSON output

> **What is xbintsc?** It compiles a subset of TypeScript into native executables. A developer can distribute a command-line tool as a binary that runs on the recipient’s machine without a Node.js installation.

[xbintsc 0.7.14](https://github.com/zy445566/xbintsc/releases/tag/v0.7.14) fixes how `JSON.stringify` writes quotation marks inside an object’s keys. An inventory export, for example, might use the product name `27" monitor` as a key. An unescaped quote ends the name early and makes the file invalid. The patched version preserves the name when another program reads the JSON.

The [compiler itself](https://github.com/zy445566/xbintsc/blob/v0.7.14/README.md) is a working example of the supported TypeScript subset. It can compile its own source, translating TypeScript into LLVM’s intermediate representation before Clang links the executable with a small C runtime. Clang is a build-time requirement.

## Kotlin 2.5 makes WebAssembly a stable target

[Kotlin 2.5.0](https://kotlinlang.org/docs/whatsnew25.html#kotlin-wasm) moves Kotlin/Wasm to **stable**. A retailer that already calculates discounts in Kotlin for its Android app can compile the same calculation to WebAssembly for its web checkout. With this release, Kotlin’s compatibility rules cover stable Wasm APIs, including a migration path if one needs to change.

The boundary matters for web apps that also use JavaScript. Calling an existing JavaScript payment library still relies on interop APIs that may change. For a different example of what WebAssembly can run in a tab, [LLM.OS compiles a Zig inference engine for the browser](/news/browser-compute-tabernetes-llm-os/).

## Hare 0.26.3 lets modules declare native dependencies

> **What is Hare?** [Hare](https://harelang.org/) is a systems programming language used to write tools such as compilers and network services. It gives programmers direct control over memory and uses a small runtime.

With [Hare 0.26.3](https://harelang.org/blog/2026-12-01-hare-0.26.3-released/), a module can use `hare.ini` to select source files and libraries for each build. The project illustrates the change with its bindings for SDL3, a library used by games and multimedia apps. The bindings can declare SDL3 as a dependency once. When someone builds an app that uses them, Hare looks up the flags needed to link SDL3 automatically.

The standard library also gains `crypto::x509` for reading and validating certificates, a step toward native TLS support.

## What to watch next

TinyGo plans to turn on multicore scheduling by default for boards that support it. In 0.45, developers still opt in when they build. Hare’s next release has a larger transition ahead. The project expects its revised rules for which values can be modified to affect most existing Hare code and plans to ship migration rules alongside the change.
