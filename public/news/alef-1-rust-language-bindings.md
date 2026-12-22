# Alef 1.0 generates bindings for Rust libraries across 18 targets

Xberg has released **Alef 1.0**, a tool that turns a Rust library into packages developers can use from other languages. It reads the library’s public API and generates bindings, documentation and end-to-end tests from one `alef.toml` file.

Alef lists **18 targets**, including separate entries for Kotlin on the JVM and Kotlin on Android. Both call the same Rust code, but each needs a different package.

## What a Kotlin developer gets

On the JVM, Alef produces a Kotlin package that calls the native library. For Android, it generates the Java Native Interface (JNI) code that connects Kotlin to Rust and packages the result as an Android library. The generated JNI code can also be exercised in tests on a desktop JVM.

The packaging changes again for JavaScript. A Node.js project gets a native add-on with TypeScript declarations, so an editor can show the function’s arguments and return type. A browser project gets a WebAssembly package built with `wasm-bindgen`.

For teams choosing a generator, the starting point is the interface they already expose. [Pristine SDK](/news/pristine-sdk-openapi-stainless/) generates clients from an OpenAPI description of an HTTP service. Alef starts with the Rust functions themselves, so a Python application can call the library locally through PyO3.

## One test case across packages

Generating a wrapper gets a function into another language. The next question is whether a call from that language produces the expected result.

Alef lets maintainers describe inputs and expected results in **shared JSON fixtures**. It uses those cases to generate end-to-end tests for the language packages. A regression case added for one binding can then exercise the same operation through the others.

Maintainers can [generate just the Python and Node.js packages](https://github.com/xberg-io/alef/tree/v1.0.0#quick-start) with `alef generate --lang python,node`. Before a release, `alef verify` checks the full set of generated files for stale output, including targets the developer skipped locally.
