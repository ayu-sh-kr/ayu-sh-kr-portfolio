---
name: dispatch-illustration-style
description: Match the strokes, typography, and annotations of portfolio Dispatch SVG illustrations when creating or revising a figure.
---

# Style a Dispatch illustration

Read the figure in its article before editing. Preserve the layout and relationships the reader already uses. For a layered architecture, keep corresponding objects aligned and retain identity markers across layers.

1. Open the [FastVM figure](../../../../public/news/assets/fastvm-microvm-sleep-wake-benchmarks/sleep-wake-architecture.svg) for type hierarchy and stroke weights. Use the [Blink stack](../../../../public/news/assets/blink-cpu-free-llm-inference/inference-loop.svg) for layered geometry and pointer placement. Display the reference and draft at the same width.
2. Check [theme.css](../../../../src/theme.css) and [color.css](../../../../src/color.css). Embed the resolved colors and font stack inside the SVG because the article loads it as an image. Set a system UI fallback and reserve monospace for identifiers.
3. On FastVM’s 660-unit canvas the title, labels and footer use 19, 15 and 14 units at regular weight. Scale those sizes with the viewBox. Center the off-white title and muted footer. Use restrained matcha pointers for the components the reader needs to locate.
4. Give each stroke one job. Start with a one-unit graphite contour on the charcoal panel, quieter seams inside each face, short rounded gray leaders and a brighter active trace. Separate layers through face shading. Keep the registration path visible at rest and anchor each leader to the named part.
5. Compare the figures as article images at desktop and phone widths. Read the labels, trace the central relationship, and inspect registration, operation and result frames. Enable reduced motion and check that the same relationship is legible in the static drawing.
