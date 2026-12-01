# Why eight smaller copies can cover any convex 3D shape

Choose a solid piece of cheese and make eight smaller copies of exactly the same shape. You can slide the copies around and let them overlap. **Can they cover the original, with every point from rind to centre inside at least one copy?** You choose the scale. On the wedge below, a 6 cm edge becomes 3 cm at half size or 4 cm at two-thirds size. Every other length shrinks in the same proportion.

![Eight half-size cubes fit together. On the wedge’s triangular end, three half-size copies leave the middle triangle empty. Three two-thirds-size copies reach all nine grid triangles. Two overlapping layers cover the depth.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/cube-and-wedge.svg)

## Why two-thirds size covers the wedge

Look straight at the triangular end. **Half size** turns a 6 cm edge into a 3 cm edge. Put one little triangle at each corner. The three cover the corners but leave the upside-down triangle in the middle empty.

At **two-thirds size**, that same edge is 4 cm. In the right-hand drawing, each edge is marked in thirds. A corner copy now reaches two grid steps along both adjoining edges and covers four little triangles. Trace the three corner copies. Together they reach **all nine** little triangles, with some covered twice. That is why the gap closes.

Now look from front to back. If the original wedge is 6 cm deep, each copy is 4 cm deep as well. One set of three covers the first 4 cm. A second set covers the last 4 cm. They overlap for 2 cm in the middle. That gives a cover of the entire wedge with six copies.

The cube works at half size. For the wedge we chose two-thirds. Hadwiger’s 1957 question was whether **eight copies always suffice** for any convex solid when you can choose the scale and placement to suit it. A [new proof by Dror Aiger, Sariel Har-Peled and Goran Žužić](https://arxiv.org/abs/2611.32334) shows that they do.

Try the convexity test with a skewer. It can join any two points in a brick without emerging into the air between them. Take a deep bite out of the brick-shaped cheese and the skewer might cross air between the two lips of the bite. Convexity rules out that inward dent. It will let us follow a light ray through the cheese from one entry point to one exit point.

> **The rules for a copy.** Choose a scale smaller than the original and shrink every dimension in the same proportion. Half size works for a cube. A curved shape might call for copies much closer to full size. All eight can use the same scale. You may slide them, overlap them and let them extend past the rind. They keep their original orientation.

Try covering a four-centimetre cube with eight **three-centimetre** cubes. Place one at each corner, with its outer faces flush against the original. The copies overlap in the middle. Every point is still covered, just as it was when eight two-centimetre pieces fit together exactly. Either arrangement wins.

![Face-on slices through two covers of a 4 cm cube. Four 2 cm squares meet edge to edge. Four 3 cm squares overlap in the middle. A second layer completes each cover.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/overlapping-copies.svg)

## Why the cube needs precisely eight

Could seven slightly smaller cubes work if you placed them more cleverly? Put two pencil dots on any two corners of the original cube. However you choose the corners, their positions differ by the full four centimetres along at least one axis. On one edge, that distance is easy to see. At diagonally opposite corners, the dots differ by four centimetres in all three directions.

Even a copy measuring 3.99 centimetres on each side falls short along the axis that matters. Wherever you slide it, it can contain **at most one original corner**. Eight corners therefore require eight copies.

The [previous proof guaranteed fourteen copies](https://arxiv.org/abs/2112.10698) for an arbitrary convex solid. For a pear-shaped cheese, there are no eight matching corners to guide the placement. A copy tucked against the pointed end might leave part of the broad base exposed. You could keep sliding replicas until you covered this particular pear, but the next person could hand you an entirely different solid. Hadwiger’s conjecture called for a reason eight would work for *whatever came next*.

## How light turns a covering problem into a counting problem

Start with one flat face of the cheese cube. Shine a distant light straight at its centre. Imagine continuing a ray a little farther after it hits. At the centre of the face, that step takes the ray inside the cheese. At an edge of the same face, the ray can run along the adjoining face. In this puzzle a point counts as **illuminated** only when the next step takes the ray into the interior. Grazing contact is exactly what a light can miss.

Follow one satellite beam to a corner of the cube-shaped Earth below. To enter the cube there, it must head inward past all three faces that meet at that corner. At any other corner, at least one of those requirements reverses. A beam that needs to head left at one corner would need to head right at the other. Each corner needs its own direction, just as each corner needed its own smaller cube.

![The view orbits a cube-shaped Earth. Eight satellites send beams to different corners, lighting the faces they enter. Markers record the corners reached.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/cube-planet.svg)

> **Why a light can stand in for a copy.** Lay a transparent, full-size copy exactly over the original cube. Shine a lamp from the left, then slide the transparent copy a little toward the lamp. The centre of the original left face now sits *inside* the copy. You could shrink the copy slightly and still cover that point. A ray grazing an edge gives you no such margin there.

In 1960, Vladimir Boltyanski proved that this local observation leads to an exact correspondence. The fewest directions needed to illuminate every point on the surface equals the fewest smaller copies needed to cover the entire solid, including its interior. The authors give the [covering–illumination equivalence in Proposition 2.15](https://arxiv.org/html/2611.32334v3). It tells us what we can count. The freedom to choose the directions for each new shape is what the proof uses next.

In the animation, watch the stationary white point. Even after the green copy shrinks, the point has room to spare inside its outline.

![In a side view, a transparent copy moves toward a lamp and shrinks slightly. The marked centre of the original face ends up inside the smaller copy.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/light-to-copy.svg)

## Two lights reduce the problem to one loop

Picture the pear-shaped cheese suspended between two distant lamps, one overhead and one below. Follow a vertical line through the middle of the cheese. It enters at the top and leaves at the bottom. The upper lamp reaches the first point, and the lower lamp reaches the second. The same reasoning works along every vertical line that passes through the interior, even a little way in from the edge.

Now slide that line sideways until it *just* touches the widest part of the rind. Send a ray down it or up it and the result is the same. The ray brushes the cheese and carries on through the air. Viewed from overhead, the contact point sits on the outline. Follow the outline all the way around and you trace a loop **on the rind**. Geometers call it the *shadow boundary*.

![A cube of cheese separates into eight smaller cubes over a cutting board. Beside it, opposite lights graze the widest ring of a pear-shaped cheese. The ring tips into view and six more directions illuminate its arcs.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/shadow-boundary.svg)

On the pear, the animation lifts the loop off the rind so you can see its far side. On a ball it would be an equator. On a more angular shape it can climb, dip or turn sharply. Looking straight along a flat face can also leave an entire patch in grazing light. Tilt the pair of lamps together to avoid directions parallel to straight segments on the surface. For such a view the missed points form a single closed curve, with everything else already illuminated.

Here is where the old lighting result alone runs out. You have spent two of your eight directions. How many more does that curve need? Marking six equal sections on it is easy. Finding a direction that lights one *whole section* is harder. An arc can turn past a sharp corner. The light that reaches its first point may graze its last. If even one of the six sections needed a second light, the count would slip to nine.

Turn the two lamps together and the loop changes. The authors only need one angle from which each of the six sections can be lit by a single lamp. How can they recognize such an angle?

## How short must a section be for one lamp to reach it?

A centimetre has different significance depending on which way you travel across the cheese. Imagine a piece ten centimetres long and only two centimetres thick. A one-centimetre step in the long direction uses a tenth of the available span. The same step sideways uses half. If you want to know whether a smaller replica can contain a curved strip, those fractions tell you more than the distance alone.

The proof measures a trip around the rind in those terms. Break the trip into tiny straight steps. For each step, find the longest straight segment that would fit anywhere inside the cheese **parallel to that step**. Compare the step with that segment, then add up the contributions along the trip. In the authors’ units, a full available span counts as two. In our example, the one-centimetre step lengthwise costs 0.2 units. Sideways it costs one.

![Two 1 cm marks on a 10 cm by 2 cm cheese block. The lengthwise mark uses a tenth of the full span, while the crosswise mark uses half of it.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/directional-ruler.svg)

To see the point of this ruler, take one short step along the rind and mark its two ends. If the step uses a tenth of an available span, a tenth-scale replica contains a matching straight segment. Slide that replica until the two ends line up. Convexity lets the proof combine several such steps: all the marked points fit inside one copy whose scale is at most the sum of the fractions used. Measuring ever finer steps extends the argument to the entire curve.

If a section of rind measures **less than two units**, those fractions add up to less than one full copy. The entire section fits inside a smaller replica, and its placement gives one direction that illuminates the whole section. That is the short-arc rule the researchers need.

## Why there is always a view with a short enough loop

Suppose one view of the cheese leaves a loop measuring 11.4 units. Walk around it and make a mark every 1.9 units. You get six sections. Each is shorter than two units, so the result above gives one direction that lights each section. Now try the same calculation with a loop of 12.6 units. Each sixth would measure 2.1. The short-arc rule would give you no guarantee for that view. Another angle might still work.

In the animation, a ring rolls the measured distance along a ruler. Each mark records another 1.9 units. The ring represents distance travelled. The real shadow boundary can bend out of a plane.

![A ring rolls one full turn, laying six equal arcs end to end along a ruler. Each arc measures 1.9 units, for a total of 11.4.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/six-arc-lengths.svg)

This is why **less than twelve** is the target. To prove a suitable angle exists, the authors first consider a solid made of flat faces. Turn it in your hand and watch one edge. It appears on the outline when one adjoining face turns toward you and the other turns away. Some edges appear from many angles, others from only a few. An edge’s length and how often it appears tell the authors how much it contributes to the *average* outline length.

To compare shapes fairly, the researchers first stretch or compress each one into a standard position. A stretch preserves a covering. When a cube stretches into a brick, its eight little cubes become eight little bricks that still fit. For shapes outside this cube family, the authors bound the average outline length on closely fitting, flat-faced shells. The average falls below twelve, so some view must fall below twelve as well.

One detail matters when they pass from a flat-faced shell to a curved solid. A shell can hug a ball closely while its outline zigzags around the equator. A thread following those zigzags could be much longer than one following the smooth ball. The authors use [progressively closer shells](https://arxiv.org/html/2611.32334v3#S3.SS4) to prove that at least one short loop exists **on the original surface**. Cubes and their stretched or skewed versions already have the eight-piece construction.

That finishes the count. Two opposite directions reach the surface on either side of the loop. Six more reach the six sections of the loop. Every surface point now has a light, so Boltyanski’s result gives eight smaller copies covering every point of the solid.

## What Gemini found and Lean checked

The authors credit an experimental system built on **Gemini 4 Carbon** with discovering the proof, with guidance from Aiger and Žužić. A second system using the same model produced a formal version in **Lean 4**. All three authors checked the mathematics and worked on the written explanation. The [preprint includes their Lean files](https://arxiv.org/abs/2611.32334).

Testing a million shapes would still leave the next shape in doubt. Lean checks the deductions that take the authors from the assumptions to the conclusion for every solid satisfying them. Earlier [work using Gemini and Lean on quantum circuits](/news/gemini-lean-quantum-circuits/) illustrates the same distinction between finding an argument and checking its steps.

Back on the cutting board, you can choose a cube and force me to use all eight copies. A lopsided cheese can force me to change their size and placement. It still cannot force a ninth. Two lights reach the surface off the loop, six can reach the loop, and that accounts for the last point that could have left a gap.
