# Workpiece turns Python CAD designs into step-by-step assembly videos

A sofa can fit perfectly in your living room and still get stuck in the doorway. Tobias Jacob ran into the same problem on a much smaller scale. In an early design for a model steam engine, a metal pin fit the joint it was meant to hold together. The surrounding parts left **no way to slide it in**.

**Workpiece** is Jacob’s open-source tool for designing machines in 3D. It checks whether each part can move into place past the ones already installed, then turns those movements into a step-by-step assembly video.

## Inside the steam engine

One advantage of **computer-aided design (CAD)** is that you can slice through a machine on screen to see how the parts meet. In the cutaway below, follow the long arm from the left to the sliding block in the middle. The pin joins the two so the arm can pivot as the block slides back and forth.

![Workpiece shows a cutaway of the steam engine with the long connecting rod meeting the sliding block at the centre.](/news/assets/workpiece-python-cad-assembly-videos/engine-cutaway.webp)

*The sliding block is called the crosshead. Screenshot by [Tobias Jacob, Workpiece](https://workpiece.dev/blog/three-machines-in-an-evening).*

The block slides inside a housing called a guide. In the [published design](https://github.com/geop-cad/Workpiece/blob/9115289d4f971796badcdafa37be43b5dbadf3a9/examples/steam_engine/frame_parts.py#L93-L106), a slot in the top lets the arm drop in. A second opening, **4.5 mm across**, gives the pin a way in from the side.

## How the pin gets through

The opening stays put while the joint moves. The engine’s [assembly instructions](https://github.com/geop-cad/Workpiece/blob/9115289d4f971796badcdafa37be43b5dbadf3a9/examples/steam_engine/assembly.py#L170-L173) call for turning the crank to **60°**. That lines up the holes so the 4 mm pin can slide through. In this close-up, the green pin follows that path through the guide.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="/news/assets/workpiece-python-cad-assembly-videos/crosshead.svg#still">
  <img src="/news/assets/workpiece-python-cad-assembly-videos/crosshead.svg" width="720" height="536" loading="lazy" alt="Isometric cutaway showing the pin passing through the side of the guide. Once the joint is connected, the wheel turns and the arm moves the block back and forth.">
</picture>

## From Python to an assembly video

In Workpiece, a Python script can describe how to make the guide by sketching its outline, giving it depth and cutting the openings. The [same Rust engine](https://github.com/geop-cad/Workpiece/blob/9115289d4f971796badcdafa37be43b5dbadf3a9/docs/ARCHITECTURE.md) builds the part for both the script and the editor. Workpiece saves those operations and their dimensions, so a designer can move the side opening in the editor and rebuild the guide.

The [assembly script](https://github.com/geop-cad/Workpiece/blob/9115289d4f971796badcdafa37be43b5dbadf3a9/examples/steam_engine/assembly.py#L80-L94) sets the order in which the parts go together. At each step, Workpiece looks for a clear path past the parts already in place. The designer can also [specify a route](https://github.com/geop-cad/Workpiece/blob/9115289d4f971796badcdafa37be43b5dbadf3a9/hosts/python/workpiece/__init__.py#L1492-L1499) and check it for collisions. Workpiece renders the sequence as a video, highlighting each incoming part in blue.

![Step 27 of the Workpiece video, seen from below, with the blue pin lined up with the hole in the side of the guide.](/news/assets/workpiece-python-cad-assembly-videos/step-27.webp)

*Step 27, just before the pin goes in. Frame from [Tobias Jacob’s steam engine video for Workpiece](https://workpiece.dev/assets/blog/three-machines/steam-assembly.mp4#t=23).*

In his [December 11 demonstration](https://workpiece.dev/blog/three-machines-in-an-evening), Jacob reports that three AI agents working in parallel designed **83 custom parts in about two hours** for the engine, a radio-controlled plane and an espresso machine. Some drawing labels still overlapped, and Jacob spotted details that could make the parts more expensive to machine.

Pause the engine video at **step 27** and the purpose of that small opening becomes clear. The finished model shows where the pin belongs. The video shows how to get it there while there’s still time to change the drawing.

## Sources

- [Tobias Jacob’s three-machine demonstration](https://workpiece.dev/blog/three-machines-in-an-evening)
- [Steam engine scripts, editable parts and drawings](https://github.com/geop-cad/Workpiece/tree/9115289d4f971796badcdafa37be43b5dbadf3a9/examples/steam_engine)
- [Workpiece assembly video and collision checks](https://github.com/geop-cad/Workpiece/blob/9115289d4f971796badcdafa37be43b5dbadf3a9/hosts/python/workpiece/__init__.py#L1799-L1814)
