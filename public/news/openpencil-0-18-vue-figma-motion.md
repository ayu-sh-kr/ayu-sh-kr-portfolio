# OpenPencil 0.18 edits Figma Motion timelines and exports Vue components

A designer adds an entrance animation to a card. When the card reaches a developer, the frame is easy to inspect; the timing and easing often have to be rebuilt by hand. **OpenPencil 0.18**, released December 6, lets you edit a Figma Motion timeline and export it as CSS or as a Vue or React component with the animation attached.

OpenPencil is an MIT-licensed design editor for the browser and desktop. It already opens and saves Figma’s `.fig` design files. [Version 0.18](https://github.com/open-pencil/open-pencil/releases/tag/v0.18.0) adds editable Figma Slides decks, Sketch imports for file format 121 and newer, and a Motion timeline beneath the canvas. The timeline is the addition that makes the biggest difference for a developer working from an animated design.

## Where Vue fits in OpenPencil’s architecture

Most of the editor is written in [**TypeScript**](https://openpencil.dev/development/tech-stack). Vue 3 runs the interface around the canvas: the layer tree, property panels and controls. If you select a card and change its padding, Vue keeps the controls in sync. The underlying **scene graph**, a tree of frames, layers and their properties, holds the change. Taffy, a Rust layout engine compiled to WebAssembly, computes positions for auto-layout frames. Skia’s CanvasKit draws the result onto the canvas.

That separation is also what makes the [Vue SDK](https://openpencil.dev/developers/sdk/) useful. Its composables connect Vue to editor state such as selection, and its unstyled components handle the canvas and panels. A team building a template editor can keep its own toolbar and design system while reusing OpenPencil’s editing logic. The desktop app wraps the same web interface in Tauri v2, using the operating system’s webview and Rust for native integration.

## What the release numbers tell you

The [release files](https://github.com/open-pencil/open-pencil/releases/tag/v0.18.0) put the Apple Silicon installer at **19.4 MiB**, Windows x64 at **18.6 MiB**, and the Linux x64 Debian package at **21.8 MiB**. The Linux x64 AppImage is **96.0 MiB**. Those are download sizes for specific packages; the format matters when comparing them.

The maintainers also report that the WebAssembly module used for HTML import dropped from **7.4 MB to 6.0 MB**, or **2.3 MB** after gzip. That’s the importer download. It doesn’t tell you how quickly a large design opens or how much memory the editor uses.

## What to try on a real handoff

Start with one card that already uses a shared color variable and a short entrance animation. Open it in OpenPencil, adjust the timing, and export it to Vue. The [Vue export uses `motion-v`](https://openpencil.dev/user-guide/motion); the HTML export uses CSS keyframes. If the card relies on 3D motion, keep an eye on the HTML path: the release notes say those fields aren’t exported there yet. Check the shared color in the saved design and the timing in the exported component separately. OpenPencil’s [format notes](https://openpencil.dev/reference/file-format#figma-round-trip-limitations) point out that a file can keep the same layer count and still look different when reopened.

## Sources

- [OpenPencil 0.18 release notes and downloads](https://github.com/open-pencil/open-pencil/releases/tag/v0.18.0)
- [Editor architecture and technology stack](https://openpencil.dev/development/architecture)
- [OpenPencil Vue SDK architecture](https://openpencil.dev/developers/sdk/architecture)
- [Motion timelines and export formats](https://openpencil.dev/user-guide/motion)
