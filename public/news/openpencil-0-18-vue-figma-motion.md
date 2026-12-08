# OpenPencil 0.18 edits Figma Motion timelines and exports Vue components

A card fades in as it slides into place. A still frame tells a developer where the card lands. To reproduce the entrance, they also need to know when the fade ends and how gently the movement slows. **OpenPencil 0.18** lets the designer edit those details on a Figma Motion timeline and hand them over as working animation code.

OpenPencil is an MIT-licensed design editor written primarily in TypeScript. It opens and saves Figma’s `.fig` files in the browser and on the desktop. The December 6 release also adds editing for Figma Slides decks and support for Sketch files in format 121 and later.

## How a layout edit reaches the canvas

Take a card with a title and a button stacked inside it. Select the card and increase its top padding from 16 to 24 pixels. Vue 3 runs the properties panel where you make the edit. The value itself belongs to the editor’s **scene graph**, the model that describes the document. Each layer has an ID. The title and button both point back to the card as their parent, so the layout engine knows which layers its padding applies to.

To work out where those layers go, the editor translates the card’s auto-layout settings into rules much like CSS flexbox. The vertical stack becomes a column, the space between the title and button becomes a gap, and the new padding moves the content down inside the card. Taffy, a Rust layout engine compiled to WebAssembly, uses those rules to calculate each layer’s position and size.

Skia’s CanvasKit then draws the card’s shape, text and button at those coordinates. Changing the gap means calculating new positions. Changing the title’s color leaves its position alone, and in 0.18 the renderer can repaint the area around the title.

![An exploded registration press shows a padding edit moving from the Vue inspector through the scene graph and Taffy’s layout guides to the title and button painted by CanvasKit.](/news/assets/openpencil-0-18-vue-figma-motion/openpencil-padding.svg)

## Where Vue fits in a custom editor

OpenPencil exposes its editing tools through a Vue SDK. For example, a team building a template editor could give users a single padding control. The SDK’s `useSelectionState` tells the panel which layer is selected, while `useLayout` connects its controls to that layer’s layout settings. The team can style the panel to match its app and reuse the same layout and drawing code.

## How the desktop editor ships

On desktop, Tauri v2 hosts the web editor in the operating system’s webview. The 0.18 downloads are 19.4 MiB for the Apple Silicon installer, 18.6 MiB for Windows x64, and either 21.8 MiB (Debian package) or 96.0 MiB (AppImage) for Linux x64. For HTML import, the maintainers reduced the WebAssembly download from 7.4 MB to 6.0 MB (2.3 MB with gzip).

## What the developer gets from the timeline

In the Motion tab, the card’s position and opacity have separate tracks. A **keyframe** records a value at a particular time. The designer can set the card to reach full opacity at 200 milliseconds and settle into place at 300. Moving the opacity keyframe changes when the fade finishes. Adjusting the easing on the position track changes how the card slows as it lands.

The HTML export expresses that entrance as CSS keyframes. For designs that also use 3D transforms, those still need to be added to the HTML by hand. The Vue export plays the timeline through `motion-v`, and the React export uses `motion/react`.

When the developer puts the card on the page, the fade already finishes just before the slide. They can judge how that last tenth of a second feels alongside the rest of the interface.

## Sources

- [OpenPencil 0.18 release notes and downloads](https://github.com/open-pencil/open-pencil/releases/tag/v0.18.0)
- [Editor architecture and technology stack](https://openpencil.dev/development/architecture)
- [OpenPencil Vue SDK architecture](https://openpencil.dev/developers/sdk/architecture)
- [Motion timelines and export formats](https://openpencil.dev/user-guide/motion)
