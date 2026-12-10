# Sculta turns short scripts into 3D meshes without opening Blender

[Sculta 0.4.6](https://github.com/wrong-nebula/sculta/releases/tag/v0.4.6), released December 7, gives developers and AI agents a way to generate parts such as mounting plates from a short script. The open-source Rust engine runs without an editor window. It can cut holes, check whether the resulting mesh is closed, and export a 3D file and preview in the same run.

## How Sculta builds a mounting plate

A mounting plate needs three things from the model: the right outside dimensions, holes in the right places, and a mesh the next tool can read. In Sculta’s scripting language, **Sculta-Pipe**, a box defines the plate and cylindrical cutters remove material. This is a *Boolean subtraction*: the engine takes away the volume where two shapes overlap. Each line describes a change to the part rather than listing the vertices to change by hand.

Here’s the 60 × 40 × 5 mm plate I tested with the 0.4.6 WebAssembly CLI on Linux. A larger hole goes in the middle and two smaller ones sit 20 mm either side of it. Save the script as `plate.sculta`.

```text
units("mm")
plate = box(60, 40, 5)
  | cut(cyl(6, 12))
  | cut(cyl(2.5, 12), at=[(-20, 0, 0), (20, 0, 0)])
```

Run it with Node.js and npm. The command writes a GLB for a 3D viewer and a PNG you can inspect without one:

```bash
npx sculta-3d@0.4.6 eval --strict --out plate.glb --render plate.png plate.sculta
```

The run produced both files and reported a **watertight** mesh: the surface was closed around the plate and around the walls of all three holes. The GLB bounds matched the three dimensions after conversion from millimetres to metres. A separate run with an invalid operation stopped before writing a GLB.

![Sculta render of the mounting plate from the front, right, top and isometric views; the top view shows all three holes.](/news/assets/sculta-headless-3d-modeling/mounting-plate.png)

That feedback is useful when an agent is making revisions. The [engine takes a snapshot before evaluating a change](https://github.com/wrong-nebula/sculta/blob/main/docs/explanation/architecture.md#inside-the-transactional-kernel). If an operation fails or strict validation rejects the mesh, it restores the previous scene. An agent using Sculta’s Model Context Protocol (MCP) interface can inspect the part before trying another edit.

## What the Blender comparison measures

The [maintainer’s benchmark](https://github.com/wrong-nebula/sculta/blob/v0.4.6/docs/EXTENDED_BENCHMARK_REPORT.md#2-part-a--cross-lab-generalization-12-late-2026-models-9-labs) gave language models six geometry tasks, including a flange plate and a pipe tee, and allowed up to three attempts. One route used Blender 5.3’s Python API (`bpy`); the other used Sculta-Pipe, called Forma-Pipe in the report. The aggregate covers **67 paired trials**, including one model that completed only one pair.

| Across 67 paired trials | Blender Python | Sculta-Pipe |
| --- | ---: | ---: |
| Passed within three attempts | 53 of 67 (79.1%) | 64 of 67 (95.5%) |
| Total completion tokens | 294,661 | 84,551 |

The results measure how well the models produced dimensioned parts with each interface. The token totals show how much output the models generated across those trials. The benchmark reports that separately from how long either engine takes to build a mesh.

For a mounting plate you’ll revise repeatedly, keep the script as the source and regenerate the GLB when the dimensions change. Use Blender when the work moves into manual scene editing, animation or detailed rendering. If the destination is a browser scene, [our look at Three.js worlds](/news/saltline-ai-browser-3d-evolution/) picks up at the next step: drawing and running the scene around the asset.

## Sources

- [Sculta 0.4.6 release notes](https://github.com/wrong-nebula/sculta/releases/tag/v0.4.6)
- [Sculta’s first-part tutorial](https://github.com/wrong-nebula/sculta/blob/main/docs/tutorials/first-part.md)
