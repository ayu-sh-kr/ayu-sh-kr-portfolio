# Rune is Anomaly’s native Rust UI framework for desktop apps

Building a native desktop interface means getting text input, scrolling, keyboard navigation and animation to work together across operating systems. Drawing the window is only one part of that work. A shared framework can carry those responsibilities across apps, which is what Anomaly is building with Rune.

**Rune is an open-source framework for building native desktop interfaces in Rust.** It is developed under the MIT license by **Anomaly, the team behind OpenCode**. It brings the native window, text rendering, controls and motion into one toolkit. Rune draws its own widgets, and apps can supply their own theme.

## How Rune renders a Rust interface

Rune’s [current architecture](https://github.com/anomalyco/rune/blob/dev/ARCHITECTURE.md#one-frame-os-event-to-present) puts the application’s view, layout and drawing preparation in a synchronous frame pipeline, normally on the UI thread. When a state change requires an interface update, a commit runs the view for its controls and target styles. Rune shapes and measures the text, then its own **`rune-layout` engine** computes the sizes and positions.

![Isometric illustration of Rune’s frame pipeline: Rust view commits feed rune-layout, then retained motion and paint prepare the GPU-rendered settings window.](/news/assets/rune-native-ui-framework/rendering-pipeline.svg)

A sliding panel does not need a fresh view on every frame. Between commits, Rune advances its retained animation tracks, scroll physics and live bindings, builds drawing instances and submits them to the GPU. On macOS, it defaults to its own Metal backend and also offers wgpu.

Taffy and a dedicated rendering thread appeared in Rune’s [design plan](https://github.com/anomalyco/rune/blob/dev/PLAN.md#3-architecture). The [implementation today](https://github.com/anomalyco/rune/blob/dev/ARCHITECTURE.md#single-thread-frame-model-and-background-work) uses `rune-layout` and samples motion on the UI thread. Image decoding, media processing and other background tasks can run on worker or service threads. Two narrower GPU submission and presentation paths already use workers: Android with Vulkan and plain macOS overlays on the wgpu backend.

## Where Rune runs today: Hex and OpenCode Desktop

Anomaly set out to build a shared UI toolkit for its desktop apps. It was already using Rune for settings and floating overlays in **Hex**, its voice dictation app, when it named **OpenCode Desktop** as the flagship test for the framework. That test now has a [downloadable Rune build](https://github.com/anomalyco/opencode-rune/releases/tag/v0.0.0-dev-522), available on a development channel alongside the regular Electron app.

Rune draws the app interface. The first time you open OpenCode’s embedded browser pane, the app [downloads the Chromium runtime separately](https://github.com/anomalyco/opencode-rune/blob/v0.0.0-dev-522/docs/releasing.md#embedded-browser-engine). Anomaly lists the runtime download at roughly **127–142 MB**, depending on the platform.

For a look at how another Rust framework handles the same rendering work, see [how Zed and Discord use GPUI](/news/rust-native-apps-discord-gpui-rune/).

## Sources

- [Rune repository](https://github.com/anomalyco/rune)
- [Design plan](https://github.com/anomalyco/rune/blob/dev/PLAN.md#7-the-design-language)
- [Rune implementation architecture](https://github.com/anomalyco/rune/blob/dev/ARCHITECTURE.md)
- [Rune architecture plan and render-thread target](https://github.com/anomalyco/rune/blob/dev/PLAN.md#3-architecture)
- [Rune core crate](https://github.com/anomalyco/rune/tree/dev/crates/rune)
- [Hex desktop UI notes](https://github.com/anomalyco/hex/blob/dev/AGENTS.md)
- [OpenCode Desktop roadmap](https://github.com/anomalyco/rune/blob/dev/PLAN.md#11-where-rune-fits-at-anomaly)
