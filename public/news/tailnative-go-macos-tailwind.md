# TailNative brings Tailwind to native macOS apps written in Go

[TailNative](https://github.com/akapril/tailnative) gives Go developers a way to build macOS interfaces using HTML and Tailwind syntax, without running either a WebView or a JavaScript engine. The Apache-2.0 project published its initial v0.1 code on 26 December, followed the same day by support for menu bar popovers and live reloading of HTML templates.

In the developer's Apple M4 test, the Hello app used **18 MiB of physical memory footprint** and reached its ready signal in about **130 ms on warm launches**. TailNative keeps the markup but replaces the machinery that normally renders it.

## How HTML becomes native AppKit controls

TailNative implements its own small [HTML parser](https://github.com/akapril/tailnative/blob/main/parser.go) and [layout engine](https://github.com/akapril/tailnative/blob/main/layout.go) in Go. The parser turns markup into a tree of elements and resolves supported Tailwind classes into colours, spacing, flex and grid layouts. The layout engine calculates each element's frame before the AppKit driver mounts the native controls.

A button becomes an `NSButton`, an input becomes an `NSTextField` and a toggle becomes an `NSSwitch`. Styling such as borders and rounded corners can be applied through Core Animation layers. TailNative uses [purego](https://github.com/ebitengine/purego) to load Apple's frameworks and call Objective-C methods without cgo. There is no separate JavaScript frontend to coordinate with the Go process.

The project's [Hello example](https://github.com/akapril/tailnative/tree/main/examples/01-hello) shows how events and state work together. A button's `on:click="greet"` attribute invokes a handler registered with `app.On("greet", ...)` in Go. The handler changes the greeting in a Go struct, which the template reads on the next render.

The [AppKit driver](https://github.com/akapril/tailnative/blob/main/driver_darwin_arm64.go) updates compatible view trees in place and rebuilds the subviews when their structure changes. Developers can also edit a watched `ui.html` file while the window is running; the saved template reloads against the existing Go state. Production builds can embed that file using `//go:embed`.

## TailNative vs WKWebView: startup and memory

The developer's [benchmark](https://github.com/akapril/tailnative/blob/main/bench/results.json) compares the Hello example with a minimal Go host presenting a similar card in Apple's system WKWebView. Both are stripped release binaries on an Apple M4 running macOS 15.8.3. The published harness measures 20 warm launches from process start to a ready signal and samples memory after launch.

<div class="dependency-table" role="region" aria-label="TailNative and WKWebView Hello benchmark on Apple M4" tabindex="0">

| Metric | TailNative | WKWebView |
| :--- | :--- | :--- |
| Binary size | 2.51 MB | 2.18 MB |
| Warm launch (median) | **129.7 ms** | 351.7 ms |
| Warm launch (p95) | 164.7 ms | 412.3 ms |
| Physical footprint | **18.0 MiB** | 55.7 MiB |
| Total RSS | 53.8 MiB | 100.4 MiB |
| WebKit helper processes | 0 | 4 |

</div>

The Hello app took about **63% less time to launch** and used **68% less physical memory** in this test. The [measurement script](https://github.com/akapril/tailnative/blob/main/bench/compare.py) includes the WebKit helper processes when summing memory. The WebView host itself accounts for 21 MiB of physical footprint; its helpers add another 34.7 MiB. RSS also counts resident shared framework pages, so it is a different measure from physical footprint.

TailNative's executable is actually **0.33 MB larger** because it contains its template parser and layout logic, whereas the baseline uses the system's WebKit implementation. In this small UI test, the cost of carrying that additional code on disk is offset at runtime by the absence of WebKit's supporting processes. The benchmark measures opening and holding a simple window, rather than rendering a complex application under load.

## Where TailNative fits among Go desktop frameworks

[Wails](https://wails.io/quick-start/why-wails/) lets developers put existing web frontends into desktop apps with Go and the system WebView. [Fyne](https://docs.fyne.io/explore/canvas/) instead offers a cross-platform Go widget toolkit that draws its own controls on a canvas. TailNative occupies a different space: familiar web-style markup, rendered as operating-system controls.

The distinction also connects TailNative to [Swift Native](/news/swift-native-android-fabric/) and [Angular Native](/news/angular-native-mobile-apps/). Those mobile frameworks use React Native's Fabric renderer to reach native controls. TailNative talks directly to AppKit, without an intermediate cross-platform renderer.

The v0.1 code is available directly from the repository, with no tagged release yet. It targets Apple Silicon Macs (`darwin/arm64`) and supports a defined subset of HTML and Tailwind rather than browser-level CSS or JavaScript compatibility. App packaging, more native controls and multi-window support are on the project's roadmap.

The [menu bar example](https://github.com/akapril/tailnative/tree/main/examples/04-menubar) is a good expression of that approach: a lightweight Go utility with a native status item, popover and translucent background. On an Apple Silicon Mac with the repository checked out, it runs with `CGO_ENABLED=0 go run ./examples/04-menubar`. For small Mac-first tools, TailNative opens up a way to keep the convenience of HTML without bringing along the browser rendering stack.
