# SeedX makes starting a native Rust desktop app with GPUI simpler

[SeedX](https://github.com/RelayHQX/SeedX) is a new MIT-licensed application framework built on GPUI. It adds an application structure, view and state wrappers, themed controls and a developer CLI to the same Rust UI library that powers Zed. The initial packages appeared on crates.io on 1 January; the latest library is 0.1.1 and the CLI is 0.1.2.

The important distinction is that SeedX is an application layer, not a new rendering engine. Its [Cargo manifest](https://github.com/RelayHQX/SeedX/blob/bc81d77685f0434d944d9c4a0a54f06b21ea3574/Cargo.toml) uses GPUI 0.3.0. Developers can still access its underlying element, window and application APIs through `seedx::gpui`.

## What the extra layer provides

GPUI lets a Rust view produce elements from application state and then notifies the framework when that state changes. SeedX adds conventions for pages, components and shared state, alongside helpers such as rows, columns, cards and buttons.

The [counter example](https://github.com/RelayHQX/SeedX/blob/bc81d77685f0434d944d9c4a0a54f06b21ea3574/examples/hello-world/src/main.rs) shows how the pieces fit together. A view holds a `State<u32>`, reads the current value into a text element and updates it from a button's click handler. This compact excerpt illustrates the two child elements inside the view:

```rust
.child(text(format!("Count: {}", self.count.get())))
.child(button("Increment").on_click(cx, |view| {
    view.count.update(|count| *count += 1);
}))
```

The application continues running in Rust. SeedX wraps GPUI's interaction and layout APIs rather than introducing a scripting engine or a web view. Its default Cargo features enable UI components and state; routing, icons, input controls and other additions can be enabled separately.

## From the CLI to a desktop application

The published [SeedX CLI 0.1.2](https://docs.rs/crate/seedx-cli/0.1.2/source/src/templates.rs) includes templates for a complete starter project:

```sh
cargo install seedx-cli --version 0.1.2
seedx new counter-app
cd counter-app
seedx dev
```

The `new` command writes a Cargo manifest targeting SeedX 0.1.1, an application layout, a home page containing the counter implementation, a reusable button component and separate modules for state, services and theme. Developers can then extend that scaffold rather than deciding where every part of the first application belongs.

The [development watcher](https://docs.rs/crate/seedx-cli/0.1.2/source/src/commands.rs) invokes Cargo and restarts the app when source files or configuration change. It does not patch a running interface in place; an in-memory counter or other state can be lost on restart. The CLI also supports feature selection, page and component stubs, and a Linux desktop launcher.

## SeedX and GPUI in perspective

[GPUI Kit](/news/rust-native-apps-discord-gpui-rune/) provides a much broader collection of controls and workspace primitives for developers building interfaces directly with GPUI. SeedX's early appeal is a different part of that workflow: getting from a blank Rust project to an organised application with less setup. Rune, by contrast, builds its own [native UI and rendering pipeline](/news/rune-native-ui-framework/).

SeedX's packages and source are already public. Its starter templates give developers a concrete place to evaluate the framework; the dependency on GPUI means platform support and rendering performance still depend on the underlying stack.
