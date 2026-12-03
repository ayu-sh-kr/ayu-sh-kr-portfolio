# TinyGo 0.45, xbintsc and Kotlin 2.5 widen where code can run

The same language can be a good fit for a program and a poor fit for the place where it needs to run. A small board needs firmware, a command-line user wants a binary they can run, and a browser has its own runtime. Recent updates to TinyGo, xbintsc and Kotlin give developers more options in all three places. Hare has a smaller change worth noting: it gives systems programmers more control over how one module builds across targets.

## TinyGo 0.45 brings Go to the ESP32-P4

TinyGo compiles Go for targets such as microcontrollers. Its [0.45 release](https://tinygo.org/blog/2026/tinygo-0.45-reflect-on-this/) adds initial support for the **ESP32-P4**, including USB serial, I²C and SPI. A developer bringing Go to an ESP32-P4 display board can now try the target and use those interfaces to talk to peripherals. The release also improves multicore support on the RP2040 and RP2350 used in Raspberry Pi Pico boards.

The board is only half the decision. TinyGo also implements more of Go’s `reflect` package, which lets a program inspect values and types at runtime. That matters when reusing a dependency that relies on reflection, even if your own code never imports it. The useful upgrade check is to build the actual dependency for the board, then test it on hardware.

## xbintsc turns a subset of TypeScript into native executables

A command-line tool has a different constraint: the person downloading it may not have Node.js. xbintsc translates supported TypeScript into LLVM’s intermediate representation. Clang turns that into machine code and links it with the project’s C runtime. The resulting executable **doesn’t need Node.js**; the machine building it does need a compatible Clang toolchain.

The [project documents a self-hosting build](https://github.com/zy445566/xbintsc/blob/v0.7.14/README.md): the compiler can compile its own TypeScript source. That gives the supported subset a substantial real workload. For an existing tool, the better starting point is one command and its imports. Node APIs such as `fs` rely on an optional extension, so the dependencies matter as much as the TypeScript itself. The December 3 [v0.7.14 release](https://github.com/zy445566/xbintsc/releases/tag/v0.7.14) fixes how `JSON.stringify` escapes object keys, such as a field name that contains a quotation mark.

## Kotlin 2.5 stabilises WebAssembly

[Kotlin 2.5.0](https://kotlinlang.org/docs/whatsnew25.html#kotlin-wasm) gives teams sharing Kotlin logic across platforms a **stable WebAssembly target**. For example, validation rules already shared by mobile apps can also run in the browser. Kotlin’s compatibility commitment now applies to stable Wasm APIs; JavaScript interoperability and the WebAssembly Component Model remain outside that commitment. If the shared code needs to call browser JavaScript, that boundary is the part to check. A [recent Zig-to-WebAssembly project](/news/browser-compute-tabernetes-llm-os/) shows another route to running compiled code in a tab.

## Hare 0.26.3 adds explicit module build rules

[Hare 0.26.3](https://harelang.org/blog/2026-12-01-hare-0.26.3-released/) lets systems developers use `hare.ini` to select source files and native libraries for different build configurations. Its new `crypto::x509` module also parses and validates certificates. That supplies a building block for Hare-native TLS, rather than a full TLS implementation.

The place you want the code to run sets the first test. For firmware, build with the real board and drivers. For a downloadable CLI, run it on a clean system without Node.js. For shared browser logic, try the first call that crosses into JavaScript. Each update moves a different part of the build forward, and those checks tell you how much of your own code can come with it.
