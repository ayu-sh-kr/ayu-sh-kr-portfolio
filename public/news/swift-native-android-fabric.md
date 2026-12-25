# Swift Native brings Swift to Android with React Native’s Fabric renderer

Swift Native puts Swift in a part of the mobile stack usually occupied by JavaScript. The [open-source proof of concept](https://github.com/cl3m/swift-native) from Clément Beffa lets developers build iOS and Android screens in Swift, retain local state across code edits and display actual platform controls using React Native's renderer.

The project's [initial commit](https://github.com/cl3m/swift-native/commit/42dd5b6ec6eab0c3e8fae7337b0339e3cd760616) arrived on 24 December (UTC). Swift developers already have ways to target Android, but this project explores a particularly interesting combination: the syntax of SwiftUI, compiled Swift in release builds and the mobile development workflow that Expo has built around React Native.

## A Swift UI without React components

Swift Native introduces its own `SwiftNative` library with familiar SwiftUI-style declarations such as `View`, `@State` and `NavigationStack`. The [demo's shared views](https://github.com/cl3m/swift-native/tree/main/examples/demo) produce forms, menus and navigation on both platforms.

The Swift engine takes on the job normally performed by React. In the [engine's design](https://github.com/cl3m/swift-native/blob/main/docs/how-it-works.md), a tap runs a Swift handler, updates state and rebuilds the logical view tree. The engine compares it with its previous tree and sends only changed properties and structural operations to a small TypeScript host. That host calls **Fabric** to lay out and mount the native controls.

![Isometric illustration of a shared Swift view passing updates through a Fabric rendering layer to two phones with distinct native controls.](/news/assets/swift-native-android-fabric/swift-fabric-rendering.svg)

React Native's [Fabric renderer](https://reactnative.dev/architecture/fabric-renderer) already separates much of its cross-platform rendering logic in C++. Swift Native takes advantage of that boundary without having React reconcile the UI. Expo and the JavaScript host are still part of the app.

There is a direct link to [Angular Native](/news/angular-native-mobile-apps/), which uses Angular templates with the same renderer. Swift Native credits Blood Native, itself inspired by Angular Native, for much of its host implementation. Together, the projects show how a renderer built for React can support quite different component models.

## Hot reload without starting from scratch

During development, the Swift compiler produces WebAssembly using Embedded Swift. An iOS development build runs it through wasm3; Expo Go and Android debug builds receive a JavaScript translation of that code instead. In release mode, the engine and app code execute as native machine code.

Beffa reports approximately **2 seconds** for a saved change in a custom iOS build, and **8–10 seconds** in Expo Go or on Android. Supported `@State` values survive the reload, so an in-progress form need not reset just because a developer changes a view's appearance. Observable objects, by contrast, start afresh. The development compilation path also excludes Foundation and external Swift packages.

The framework includes a test host that accepts interactions such as taps and text entry. It can check the logical screen on a Mac without launching a simulator, although checking native appearance and gestures still requires the target platform.

## Swift Native vs Skip, React Native and other mobile frameworks

For an existing SwiftUI application, [Skip](https://skip.dev/docs/app-development/) is the closest alternative. It keeps SwiftUI on iOS and maps supported views to Jetpack Compose on Android. Swift Native introduces a different UI engine on both platforms, so even an iOS migration involves adapting existing views.

<div class="dependency-table" role="region" aria-label="Cross-platform mobile framework comparison" tabindex="0">

| Framework | Shared UI language | Mobile renderer |
| :--- | :--- | :--- |
| Swift Native (prototype) | Swift | Fabric and native controls |
| [Skip](https://skip.dev/docs/status/) | Swift | SwiftUI (iOS), Compose (Android) |
| [React Native](https://reactnative.dev/docs/fast-refresh) | JavaScript / TypeScript | Fabric and native controls |
| [Flutter](https://docs.flutter.dev/resources/architectural-overview) | Dart | Flutter-rendered widgets |
| [Compose Multiplatform](https://kotlinlang.org/docs/multiplatform/faq.html) | Kotlin | Shared Compose UI; canvas-rendered on iOS |

</div>

The choice depends on which work a team wants to keep. Skip offers an established route for SwiftUI code, React Native has its own Fast Refresh workflow and package ecosystem, while Flutter and Compose Multiplatform let teams maintain a common visual design through their own widget systems.

## How fast is the Swift rendering path?

The project's [published benchmark](https://github.com/cl3m/swift-native/tree/main/examples/demo/bench) measures two kinds of updates to a 1,000-row scroll view. The comparison uses release builds on an iPhone 18 Pro simulator, alternating five runs for each implementation.

<div class="dependency-table" role="region" aria-label="Swift Native and React update timings" tabindex="0">

| Update | Swift Native | React with `memo` |
| :--- | :--- | :--- |
| Select a row | 3.2–3.3 ms | 6.8–7.2 ms |
| Change every 10th row | 10.5–11.4 ms | 15.3–15.6 ms |

</div>

The [runner's instrumentation](https://github.com/cl3m/swift-native/blob/main/examples/demo/bench/index.js) collects Swift engine and host time, and measures the React variant from the state change to its layout effect. These results offer an early look at update costs through Fabric; device performance, Android timings, startup and memory usage remain unmeasured.

## What can Swift developers build today?

Swift Native targets iOS 17+ and Android 9+ with Expo SDK 58. It is available under the MIT licence directly from its repository, with no tagged release or npm package yet. The project depends on React Native internals that may change with upgrades.

The [compatibility guide](https://github.com/cl3m/swift-native/blob/main/docs/swiftui.md) shows why the SwiftUI resemblance matters, but also where it stops. Layout follows Yoga's flexbox rules, and UI behaviour still differs by platform: on Android, confirmation choices use a bottom sheet, and a full-screen cover is presented as a dismissible full-height sheet. The demo handles charts by embedding a real SwiftUI view on iOS and a Kotlin Compose view on Android through `NativeView`; those extensions require a custom build.

Swift Native is an interesting project for developers who want to explore shared Swift screens without giving up platform controls. The best place to see that idea take shape is the [controls demo](https://github.com/cl3m/swift-native/tree/main/examples/demo), alongside the framework's source compatibility guide. Its bigger experiment is whether the native rendering layer and rapid feedback loop that made React Native useful can serve a compiled language just as well.
