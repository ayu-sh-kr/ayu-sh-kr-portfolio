# OpenPencil 0.18 edits Figma Motion timelines and exports Vue components

Watching a prototype makes it easy to see how an interface moves. Reproducing that motion in an app takes a few details that are hard to judge by eye, including when each element starts moving and how gradually it slows. With **OpenPencil 0.18**, a designer can open a Figma Motion timeline, adjust it in the editor, and export the animation as working code.

OpenPencil is an MIT-licensed design editor for the browser and desktop. It reads and writes Figma’s `.fig` files, so text, shapes and groups remain editable when a design changes hands. Alongside the new timeline, the December 6 release adds editing for Figma Slides decks and import support for Sketch documents saved in format 121 or later.

## How OpenPencil turns a design file into a canvas

When OpenPencil opens a file, its TypeScript core builds a **scene graph**, an in-memory model of the design. Each layer has an ID and properties such as its size, fill color or text. A frame is a layer that can contain other layers. The editor uses the ID to look up a selected layer and the parent-child links to find everything inside a frame. In 0.18, building these layers involves less copying. The maintainers report that loading a Material 3 design page with 25,000 layers used roughly **15–20% less CPU time**.

The graph describes what the design contains. For frames that use **auto layout**, it also records rules about how their contents should fit together, such as the space between items or whether a layer should stretch to fill the available width. OpenPencil translates those rules into constraints for Taffy, a Rust layout engine compiled to WebAssembly so it can run in the browser. Taffy calculates the dimensions and positions. Skia’s CanvasKit uses that geometry to draw text, shapes and effects on the canvas.

![An exploded registration press shows a padding edit moving from the Vue inspector through the scene graph and Taffy’s layout guides to the title and button painted by CanvasKit.](/news/assets/openpencil-0-18-vue-figma-motion/openpencil-padding.svg)

## What Vue does inside the editor

Vue 3 runs the interface around the canvas, including the toolbar, layer list and properties panel. Selecting a layer tells the panel which values to display. Editing one of those values updates the document, and the scene graph signals which layer changed. For a change such as a new text color, the renderer can repaint the affected area while the surrounding frame stays in place.

Developers can reuse that connection through OpenPencil’s Vue SDK. It exposes the current selection and editing commands to Vue components, alongside unstyled controls for building an editor with a different interface. OpenPencil also uses the same web interface on desktop, where Tauri v2 hosts it in the operating system’s built-in webview.

## How the timeline becomes animation code

Layout gives each layer a resting position. A frame’s Motion timeline describes how the layers inside it move or change appearance during playback. Each animated property has a track, and a **keyframe** marks its value at a particular time. Moving a keyframe changes when the layer reaches that value. Adjusting the easing changes how it gets there. A layer can travel the same distance in the same time and still come to a gentler stop.

The designer can drag the playhead to preview any moment on the canvas and save the edited timeline back to the Figma file. For a web handoff, the Code tab turns the timeline into CSS keyframes for HTML, or a component that plays the animation with `motion-v` in Vue or `motion/react` in React. The developer receiving it can try the motion in the running interface with the designer’s timing already in place.

## Sources

- [OpenPencil 0.18 release notes and downloads](https://github.com/open-pencil/open-pencil/releases/tag/v0.18.0)
- [Editor architecture and technology stack](https://openpencil.dev/development/architecture)
- [OpenPencil Vue SDK architecture](https://openpencil.dev/developers/sdk/architecture)
- [Motion timelines and export formats](https://openpencil.dev/user-guide/motion)
