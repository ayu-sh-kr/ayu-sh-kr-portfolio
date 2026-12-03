# From sensor to screen with TinyGo, xbintsc, Kotlin and Hare

A wall thermometer and a browser dashboard can both show 21°C. To get that number, the thermometer has to read a sensor. The dashboard can compare that reading with a limit and tell you when to open a window.

TinyGo can now run Go on an ESP32-P4 board, and Kotlin 2.5 brings its WebAssembly target to stable status. The TypeScript compiler xbintsc fixes a JSON export bug, while Hare makes it easier to build a system utility for more than one operating system.

![Four independent builds illustrated with a temperature reading. TinyGo reads a sensor on an ESP32-P4, xbintsc produces a native export command, Kotlin checks a temperature range in a browser, and Hare selects source files for a system utility.](/news/assets/tinygo-xbintsc-kotlin-hare-language-tooling/four-builds.svg)

## TinyGo brings Go firmware to the ESP32-P4

With [TinyGo 0.45](https://tinygo.org/blog/2026/tinygo-0.45-reflect-on-this/), a developer can write Go firmware for an **ESP32-P4** board. In a digital thermometer, the board could ask a sensor for a reading over I²C, the connection between the two chips, then send the value to a laptop over USB serial. TinyGo’s release notes show the hardware in action. A Waveshare development board running Go draws a Mandelbrot fractal on its display.

The compiler also supports more of Go’s `reflect` package. A library that looks up a method at runtime can now call it with `reflect.Value.Call`. That change can make an existing Go dependency usable in firmware even when the developer writing the sensor code never uses reflection directly. The release also fixes multicore scheduling issues on the RP2040 and RP2350 chips used in Raspberry Pi Pico boards.

## xbintsc fixes quoted field names in JSON exports

> **What is xbintsc?** It’s a compiler for a subset of TypeScript. It translates supported code into a form called LLVM IR, then uses Clang to build a native executable with a small C runtime. The person building the tool needs Clang. Someone downloading the binary for their platform can run it without installing Node.js.

Suppose an export command saves one temperature per room and a room is named `Studio "A"`. JSON requires the quotation marks inside that field name to be escaped. [xbintsc 0.7.14](https://github.com/zy445566/xbintsc/releases/tag/v0.7.14) fixes that case in `JSON.stringify`, so another program can read the entry as `{"Studio \"A\"":21}` and recover the original name.

The [compiler can build itself](https://github.com/zy445566/xbintsc/blob/v0.7.14/README.md), a working example of how much TypeScript the project supports. For an export command, compatibility also depends on its imports. Reading a log from disk, for example, uses xbintsc’s optional filesystem extension.

## Kotlin 2.5 stabilises WebAssembly for the browser

Imagine the thermometer has a companion app that warns you when a reading falls outside a range you set. If its mobile app already expresses that rule in Kotlin, the web dashboard can compile the same function to **WebAssembly**, a format browsers can execute. Changing the upper limit from 25°C to 24°C then means updating one rule shared by both apps.

[Kotlin 2.5.0](https://kotlinlang.org/docs/whatsnew25.html#kotlin-wasm) brings stable Kotlin/Wasm APIs under Kotlin’s compatibility rules. Comparing a reading with the limit can stay entirely in Kotlin. Passing the result to an existing JavaScript chart uses an interoperability API that is still evolving. The same is true of the WebAssembly Component Model, which lets Wasm components work together. A [browser project built with Zig](/news/browser-compute-tabernetes-llm-os/) shows what another language can run through Wasm.

## Hare lets a module choose its files for each system

> **What is Hare?** [Hare](https://harelang.org/) is a systems programming language for software such as command-line utilities, network services and operating systems. Programmers manage memory directly, and compiled programs use a small runtime.

Consider a utility that logs readings on both Linux and FreeBSD. The line that formats a temperature can be shared, while the code that talks to a particular device can differ by operating system. In [Hare 0.26.3](https://harelang.org/blog/2026-12-01-hare-0.26.3-released/), a module can use `hare.ini` to list its shared files, select the appropriate platform files and declare which native libraries to link. The release also adds `crypto::x509` for parsing and validating certificates, a step toward TLS support in Hare.

## Back at the window

If the dashboard says the studio is too warm, three details matter. Did the sensor report 26°C? Did the export keep that reading attached to the studio? Does the phone agree that 26°C is over the limit? The hardware and operating system can each need their own code. The rule that tells you when to open the window is one both apps can share.
