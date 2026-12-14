# Workpiece turns Python CAD models into assembly videos

A pin in Tobias Jacob’s model steam engine fit where it was supposed to end up. The problem was getting it there. The rest of the assembly left no insertion path, a detail the finished model didn’t make obvious. **Workpiece**, Jacob’s open-source CAD tool, checks the route a part takes into position and renders the assembly sequence as a video.

The [December 11 demonstration](https://workpiece.dev/blog/three-machines-in-an-evening) uses three machines to show the idea: the steam engine, an RC plane and an espresso machine. What makes the example useful is that **the model, drawings and assembly film come from the same design.** You can study why a part is hard to insert and then open the model that produced the film.

## How Python becomes an editable CAD model

Workpiece is a **parametric CAD** editor. It stores the steps and dimensions that define a part, so you can change an earlier step and rebuild what follows. To make a bracket, for instance, a script can define a sketch, set the distance between its holes and give the bracket a thickness. A designer can return to the sketch later and change that spacing rather than redrawing the part.

The [source layout](https://github.com/geop-cad/Workpiece/blob/9115289d4f971796badcdafa37be43b5dbadf3a9/docs/ARCHITECTURE.md) shows the handoff. The Python package writes a recipe and the command-line tool hands it to the **same Rust modeling engine the editor uses**. The build report brings back details such as failed steps and how much freedom remains in a sketch. Dimensions and tolerances can live with the model, where the drawing can reuse them.

## How Workpiece checks the assembly path

**Parts that fit together in their final positions can still collide on the way in.** Jacob’s espresso-machine example had that problem too: a pump couldn’t pass through its bracket. Workpiece reports when parts overlap and looks for an insertion path at each assembly step. The film is a rendering of those movements through the model, so it gives a reviewer something specific to inspect rather than another view of the finished machine.

Jacob reports that three agents working in parallel produced **83 custom parts in about two hours** for the three designs, with drawings, parts lists and assembly instructions. The [steam-engine files](https://github.com/geop-cad/Workpiece/tree/9115289d4f971796badcdafa37be43b5dbadf3a9/examples/steam_engine) include the assembly script, editable part files and drawing exports. Jacob also describes overlapping drawing labels and design choices that could cost more to machine. The demo checks **fit and movement in the digital model**. Machining cost and how the parts behave under load still need their own review.

Before making that first part, a reviewer can watch how the pin goes in, open the model if the sequence needs to change, and check the drawing the shop will use. That is where the video earns its place: it shows a part of the design that the final view leaves out.

## Sources

- [Tobias Jacob's three-machine demonstration](https://workpiece.dev/blog/three-machines-in-an-evening)
- [Workpiece source and usage](https://github.com/geop-cad/Workpiece)
- [Workpiece example gallery](https://workpiece.dev/examples/)
