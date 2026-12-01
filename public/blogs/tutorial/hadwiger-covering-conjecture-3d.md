# Why eight smaller copies can cover any convex 3D shape

Take a solid piece of cheese with no holes or inward dents. **Can eight smaller copies of its shape cover every point of the original, from rind to centre?** You choose how much to shrink them. Even 99% of the original length counts, as long as every length shrinks in the same proportion. You can slide the copies, let them overlap and even let them stick out past the rind. You can’t turn or tilt them.

![Six copies of a wedge grow in two layers. The enlarged end face shows a dark central gap closing as green striped regions of overlap expand. Along the depth, two 4 cm layers share the middle 2 cm.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/cube-and-wedge.svg)

Start with the cheese wedge. Three half-size copies at the corners of its triangular end leave a hole. Grow each copy until a 6 cm edge is 4 cm long. From each corner, the centre is **two-thirds of the way** to the midpoint of the opposite side. At that scale the last gap closes. The stripes show where copies overlap. A second layer of three reaches the back, so six copies cover the whole wedge.

Now try a cube. Pick two corners. Along at least one axis they sit a full cube-width apart. A smaller cube falls short along that axis wherever you slide it, even at 99% size. **Each corner needs its own copy.** Four half-size cubes fill the bottom layer and four fill the top, so eight also suffice.

![On a square face, a smaller copy slides between two corners and can reach only one at a time. Beside it, two layers of four half-size cubes slide together to fill the original cube.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/eight-cube-corners.svg)

## Could any shape need a ninth copy?

Six work for the wedge. Eight are necessary for the cube. Hadwiger’s 1957 conjecture asked whether eight would always be enough for **every convex solid** in three dimensions.

> **The convexity test.** Pick any two points in the solid or on its surface. The whole straight line segment between them must stay in or on the solid, for every pair you could pick. Take a bite from the wedge below and the segment from A to B crosses air. That one pair is enough to rule out convexity.

![The same triangular end of a cheese wedge before and after a bite. A and B stay fixed. The segment between them lies on cheese in the intact wedge. A dashed portion crosses the gap in the bitten wedge.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/convexity-test.svg)

The best [previous general guarantee was fourteen](https://arxiv.org/abs/2112.10698). The gap between those numbers was about shapes nobody had ruled out. A lopsided solid could conceivably require a ninth copy, even though familiar shapes were easy to cover. In a [November 24 preprint](https://arxiv.org/abs/2611.32334), Dror Aiger, Sariel Har-Peled and Goran Žužić close that gap. Their proof lets the placement depend on the shape while keeping the count at eight.

## Why a light direction counts as a copy

The way into the proof is an older theorem of Vladimir Boltyanski. Imagine a distant lamp sending parallel rays toward a solid. A surface point is **illuminated** if a ray continued through that point enters the interior. A ray that skims along a face leaves the point unlit. At a cube corner, the ray has to head inward past all three adjoining faces. Each of the eight corners requires a different combination of directions, as the satellites show.

![The view orbits a cube-shaped Earth. Eight satellites send beams to different corners, lighting the faces they enter. Markers record the corners reached.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/cube-planet.svg)

> **The link to covering.** Place a transparent copy exactly over the solid, then slide it a little toward a lamp. A point where a ray entered the original now lies inside the copy. That gives you room to shrink the copy slightly and still cover the point.

![In a side view, a transparent copy moves toward a lamp and shrinks slightly. The marked centre of the original face ends up inside the smaller copy.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/light-to-copy.svg)

Boltyanski’s [covering–illumination theorem](https://arxiv.org/html/2611.32334v3) makes this correspondence exact for the whole body. The minimum number of directions needed to illuminate its surface equals the minimum number of smaller copies needed to cover its volume. It turns a search for eight placements in three-dimensional space into a question about the surface. **Which points are still dark?**

## Two opposite lights leave a single curve

Set a cube flat on a table and shine parallel rays straight down and straight up. Its four upright faces stay dark because the rays run along them. Tilt the pair of lights and the shadow changes. Now follow any line parallel to the rays that passes through the interior. Convexity makes its intersection with the solid a single segment. One light reaches the nearer endpoint and the opposite light reaches the farther one. This accounts for every surface point on every such line, including lines very close to the edge.

What both lamps miss are points where the line only touches the solid. Look along the rays at the pear-shaped cheese below. Trace its outline with your eye, then imagine tracing the corresponding points with a finger **on the rind**. That curve in space is the *shadow boundary*. On a sphere it is an equator. On an angular solid it can turn sharply and rise or dip as it goes around.

![A cube of cheese separates into eight smaller cubes over a cutting board. Beside it, opposite lights graze the widest ring of a pear-shaped cheese. The ring tips into view and six more directions illuminate its arcs.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/shadow-boundary.svg)

A poorly chosen direction can graze an entire flat face. The proof chooses a direction parallel to no straight segment on the surface. Then the missed points form one closed loop. Two lights have accounted for the rest of the surface, leaving six directions to spend on that loop.

Dividing a loop into six pieces is easy. **Why should one light reach a whole piece?** The direction that enters the solid at one end of an arc might graze the other end. The authors need two facts to hold together: a sufficiently short arc can be lit from one direction, and the first pair of lamps can be oriented to leave a sufficiently short loop.

## What “short” means on this particular solid

Length in centimetres alone cannot decide whether an arc fits in a smaller copy. Stretch a solid and all its covering copies together, and the cover still works, even though some distances have changed. A useful measure of length has to account for how much room the solid has **in the direction of travel**.

Trace the arc in tiny straight steps. For each step, find the longest line segment that fits anywhere inside the solid parallel to that step. Measure the step as a fraction of that span. The paper gives a full span a value of two units. On the block below, the same one-centimetre step therefore costs 0.2 units lengthwise and one unit across.

![Two 1 cm marks on a 10 cm by 2 cm cheese block. The lengthwise mark uses a tenth of the full span, while the crosswise mark uses half of it.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/directional-ruler.svg)

These fractions have a geometric meaning. A step using a tenth of the available span fits along a segment in a tenth-scale copy. Convexity lets the authors combine successive steps into a single copy whose scale is bounded by the sum of the fractions. By taking finer steps, their argument extends from sampled points to the entire arc.

This gives a precise threshold. **An arc shorter than two units fits in a strictly smaller copy**. The placement of that copy supplies one direction from which every point on the arc is illuminated. This works even when the solid and the arc are asymmetric.

## Why six arcs are enough

The researchers can now work backward. If the loop measures **less than twelve units**, six equal arcs each measure less than two. One lamp suffices for each. The animation uses 11.4 units to show the arithmetic. The number the proof must beat is twelve.

![A ring rolls one full turn, laying six equal arcs end to end along a ruler. Each arc measures 1.9 units, for a total of 11.4.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/six-arc-lengths.svg)

What if the first loop is longer? Rotate the pair of lights and a different loop appears. The authors prove that, outside the cube family, at least one direction gives the required short loop. The argument uses **an average over viewing directions**, which lets them establish that a suitable view exists even though the six directions can be different for each solid.

Start with a solid made of flat faces. An edge appears on the outline when one adjoining face turns toward the viewer and the other turns away. Trace that edge on the solid, including any rise or dip. Its contribution to the average depends on its actual length and how often it appears as the viewer moves around. Add those contributions over all edges and the result has a surprising connection to the solid’s width.

After the authors stretch the geometry into a standard position, the solid’s mean width is **less than three** outside the cube family. For a flat-faced solid the average outline length, in ordinary distance, is **four times** its mean width. In this position the proof’s directional ruler can only shorten that measurement. Four times a width below three puts the average below twelve. At least one viewing direction must beat twelve too.

> **Mean width** is the average distance between two parallel planes that just touch opposite sides of the solid as the planes turn. Stretching the solid is legitimate because a cover stretches with it and can be carried back to the original shape.

For a curved solid, the authors work with progressively closer outer shells made of flat faces. A close fit alone would be insufficient. A shell can hug a ball while its outline zigzags around the equator, making a long trip in a narrow strip. The [averaging and limiting argument](https://arxiv.org/html/2611.32334v3#S3.SS4) transfers the bound to a loop **on the original solid**. Cubes and their stretched or skewed versions already have the eight-piece construction.

Three dimensions matter here. The missed set is a curve, so its length tells us how to divide it into six consecutive pieces. In four dimensions the missed set is itself a surface, and this division by length no longer applies. Two opposite lights cover everything off the chosen loop. Six directions cover the loop. Boltyanski’s theorem carries that count back to the original volume. The wedge may take fewer copies and the cube demands all eight, but no convex solid in three dimensions can force a ninth.

## How the proof was found and checked

The authors credit an experimental system built on **Gemini 4 Carbon** with discovering the argument, with guidance from Aiger and Žužić. A second system using the same model produced a formal version in **Lean 4**. All three authors checked the mathematics and refined the exposition. The [paper includes the Lean files](https://arxiv.org/abs/2611.32334).

As in the earlier [work on quantum circuits](/news/gemini-lean-quantum-circuits/), discovery and verification served different purposes. A candidate argument suggested where to look for the eight directions. The formal proof checked that the reasoning applies to every solid satisfying the assumptions, including shapes nobody had drawn or tested.
