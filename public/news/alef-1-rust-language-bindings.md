# Alef 1.0 generates Rust bindings for Python, Java and Kotlin

Xberg has released **Alef 1.0**, a tool that reads a Rust library’s public API and generates the code needed to call it from other languages. Maintainers can use one `alef.toml` file to generate bindings, package files, documentation and end-to-end tests.

Alef supports **18 targets**. Kotlin appears twice on the [target list](https://github.com/xberg-io/alef/tree/v1.0.0#supported-targets), once for the JVM and once for Android. Both applications can call the same Rust function. What changes is how the library reaches the application.

## What goes into each package

For Java and Kotlin on the JVM, Alef builds packages around the native library. For Android, it generates the Java Native Interface (JNI) code that connects Kotlin to Rust and packages the result as an Android archive (`.aar`). Maintainers can test that JNI code on a desktop JVM too.

JavaScript developers face a similar split. Node.js gets a native add-on with **TypeScript declarations** that tell an editor which arguments a function accepts and what it returns. Browsers get a WebAssembly package built with `wasm-bindgen`.

Python gets a PyO3 extension and type stubs. A Python program can then call the Rust library locally, without running a separate HTTP service.

## What happens when the Rust API changes?

A maintainer working on Python and Node.js can regenerate just those bindings with `alef generate --lang python,node`. Alef replaces the generated binding code on each run. By default, it leaves the package files created during initial setup alone, so maintainers can keep their edits.

Before publishing, `alef verify` checks the full set of generated files for stale output. That catches a binding left behind when a developer updated only two targets.

There’s a second check for changes in behaviour. Maintainers can save a regression case as a **shared JSON fixture** with an input and its expected result. Alef generates tests that run the same case through each configured language package.
