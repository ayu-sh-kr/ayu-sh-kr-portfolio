# Why eight smaller copies can cover any convex 3D shape

Take a solid piece of cheese with no holes or inward dents. **Can eight smaller copies of its shape cover every point of the original, from rind to centre?** You choose how much to shrink them. Even 99% of the original length counts, as long as every length shrinks in the same proportion. You can slide the copies, let them overlap and even let them stick out past the rind. You can’t turn or tilt them.

<div>
<hadwiger-study scene="wedge"></hadwiger-study>
<noscript><img src="/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/cube-and-wedge.svg" alt="The wedge opens onto triangular cross-sections. At half size a seventh copy patches the front, but a cut through the rear still shows a hole. Six two-thirds-size copies cover both sections."></noscript>
</div>

Start with six half-size wedges, three at the front and three at the back. The triangular hole you see on the end runs all the way through. Slide a **seventh half-size wedge** into the middle at the front. That copy extends only 3 cm into the 6 cm wedge. Cut the original 4.5 cm back from the front and the cut still exposes an uncovered triangle.

Now return to six copies and grow each one until its 6 cm edge measures 4 cm. Why **two-thirds**? On the triangular end, the centre lies two-thirds of the way from each corner to the midpoint of the opposite side. Once all three corner copies reach that point, the last hole closes. The front and back layers are now each 4 cm deep, so they share the middle 2 cm. The same cut through the rear now shows solid coverage.

Try seven half-size cubes next. Four fill the bottom layer. Three fill the top, leaving a whole corner empty. Could sliding them, or making them a little bigger, rescue that corner? Pick any two corners of the original cube. Along at least one axis they are a full cube-width apart. Even a 99%-size copy falls short. **Seven copies can reach at most seven corners.** The eighth half-size cube fills the open space exactly.

<div>
<hadwiger-study scene="cube"></hadwiger-study>
<noscript><img src="/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/eight-cube-corners.svg" alt="Two isometric cubes share the same arrangement of seven copies. The first shows a cutout at the top front and marks the missing original corner. In the second, the eighth copy slides into the cutout."></noscript>
</div>

## Could any shape need a ninth copy?

Six work for the wedge. Eight are necessary for the cube. Hadwiger’s 1957 conjecture asked whether eight would always be enough for **every convex solid** in three dimensions.

> **The convexity test.** Pick any two points in the solid or on its surface. The whole straight line segment between them must stay in or on the solid, for every pair you could pick. Take a bite from the wedge below and the segment from A to B crosses air. That one pair is enough to rule out convexity.

<div>
<hadwiger-study scene="convex"></hadwiger-study>
<noscript><img src="/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/convexity-test.svg" alt="The same triangular end of a cheese wedge before and after a bite. A and B stay fixed. The segment between them lies on cheese in the intact wedge. A dashed portion crosses the gap in the bitten wedge."></noscript>
</div>

The best [previous general guarantee was fourteen](https://arxiv.org/abs/2112.10698). The gap between those numbers was about shapes nobody had ruled out. A lopsided solid could conceivably require a ninth copy, even though familiar shapes were easy to cover. In a [November 24 preprint](https://arxiv.org/abs/2611.32334), Dror Aiger, Sariel Har-Peled and Goran Žužić close that gap. Their proof lets the placement depend on the shape while keeping the count at eight.

## Why a light direction counts as a copy

Put a closed book flat on a table and mark a dot in the middle of its cover. Imagine a lamp directly overhead. Follow one ray down to the dot and imagine extending it a little farther. Where would it go? **Into the pages.** That is what it means for a direction to illuminate a point.

Keep the dot still and move the lamp level with the cover. This time the ray runs along the cover. Even extended past the dot, it never enters the book. In the side view below, switch between the two lamp positions and watch the dot. The dotted part is the ray’s imagined continuation.

<div>
<hadwiger-study scene="rays"></hadwiger-study>
<noscript><img src="/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/enter-or-graze.svg" alt="Two side views of the same book and dot. A downward ray extended past the dot enters the pages. A horizontal ray extended past it stays on the cover."></noscript>
</div>

> **From a ray to a copy.** Return the lamp overhead. Lay an imaginary transparent copy exactly over the book, then slide the copy a little *up* toward the lamp. Its top cover rises above the original dot. The dot is now inside the copy, with room to shrink the copy slightly around it.

<div>
<hadwiger-study scene="copy"></hadwiger-study>
<noscript><img src="/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/light-to-copy.svg" alt="Three side views keep the original book and its dot fixed. A transparent copy slides upward, then shrinks. The original dot is still inside the smaller outline."></noscript>
</div>

That picture follows one point. Boltyanski’s [covering–illumination theorem](https://arxiv.org/html/2611.32334v3) connects the two counts for the entire solid. If eight light directions together illuminate every surface point, eight smaller copies can cover the whole volume. The converse holds too.

Return to the cube. A ray entering at a corner has to pass inside all three faces that meet there. A ray pointing inward at one corner points outward across at least one face at every other corner. Start with one satellite, then reveal the other seven. Each beam enters a different corner. The harder question is how to find eight for a shape with no such tidy arrangement.

<div>
<hadwiger-study scene="satellite"></hadwiger-study>
<noscript><img src="/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/cube-planet.svg" alt="The view slowly turns around a cube-shaped Earth. Eight satellites send rays inward from different directions, one for each corner."></noscript>
</div>

## Two opposite lights leave a single curve

Set a cube flat on a table and shine parallel rays straight down and straight up. Its four upright faces stay dark because the rays run along them. Tilt the pair of lights and the shadow changes. Now follow any line parallel to the rays that passes through the interior. Convexity makes its intersection with the solid a single segment. One light reaches the nearer endpoint and the opposite light reaches the farther one. This accounts for every surface point on every such line, including lines very close to the edge.

What both lamps miss are points where the line only touches the solid. Look along the rays at the pear-shaped cheese below. Trace its outline with your eye, then imagine tracing the corresponding points with a finger **on the rind**. That curve in space is the *shadow boundary*. On a sphere it is an equator. On an angular solid it can turn sharply and rise or dip as it goes around.

<div>
<hadwiger-study scene="boundary"></hadwiger-study>
<noscript><img src="/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/shadow-boundary.svg" alt="A cube of cheese separates into eight smaller cubes over a cutting board. Beside it, opposite lights graze the widest ring of a pear-shaped cheese. The ring tips into view and six more directions illuminate its arcs."></noscript>
</div>

A poorly chosen direction can graze an entire flat face. The proof chooses a direction parallel to no straight segment on the surface. Then the missed points form one closed loop. Two lights have accounted for the rest of the surface, leaving six directions to spend on that loop.

Dividing a loop into six pieces is easy. **Why should one light reach a whole piece?** The direction that enters the solid at one end of an arc might graze the other end. The authors need two facts to hold together: a sufficiently short arc can be lit from one direction, and the first pair of lamps can be oriented to leave a sufficiently short loop.

## What “short” means on this particular solid

Length in centimetres alone cannot decide whether an arc fits in a smaller copy. Stretch a solid and all its covering copies together, and the cover still works, even though some distances have changed. A useful measure of length has to account for how much room the solid has **in the direction of travel**.

Trace the arc in tiny straight steps. For each step, find the longest line segment that fits anywhere inside the solid parallel to that step. Measure the step as a fraction of that span. The paper gives a full span a value of two units. On the block below, the same one-centimetre step therefore costs 0.2 units lengthwise and one unit across.

<div>
<hadwiger-study scene="ruler"></hadwiger-study>
<noscript><img src="/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/directional-ruler.svg" alt="Two 1 cm marks on a 10 cm by 2 cm cheese block. The lengthwise mark uses a tenth of the full span, while the crosswise mark uses half of it."></noscript>
</div>

These fractions have a geometric meaning. A step using a tenth of the available span fits along a segment in a tenth-scale copy. Convexity lets the authors combine successive steps into a single copy whose scale is bounded by the sum of the fractions. By taking finer steps, their argument extends from sampled points to the entire arc.

This gives a precise threshold. **An arc shorter than two units fits in a strictly smaller copy**. The placement of that copy supplies one direction from which every point on the arc is illuminated. This works even when the solid and the arc are asymmetric.

## Why six arcs are enough

The researchers can now work backward. If the loop measures **less than twelve units**, six equal arcs each measure less than two. One lamp suffices for each. Divide the 11.4-unit example below, then unroll it to see where each arc lands on the ruler. The number the proof must beat is twelve.

<div>
<hadwiger-study scene="arcs"></hadwiger-study>
<noscript><img src="/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/six-arc-lengths.svg" alt="A ring rolls one full turn, laying six equal arcs end to end along a ruler. Each arc measures 1.9 units, for a total of 11.4."></noscript>
</div>

What if the first loop is longer? Rotate the pair of lights and a different loop appears. The authors prove that, outside the cube family, at least one direction gives the required short loop. The argument uses **an average over viewing directions**, which lets them establish that a suitable view exists even though the six directions can be different for each solid.

Start with a solid made of flat faces. An edge appears on the outline when one adjoining face turns toward the viewer and the other turns away. Trace that edge on the solid, including any rise or dip. Its contribution to the average depends on its actual length and how often it appears as the viewer moves around. Add those contributions over all edges and the result has a surprising connection to the solid’s width.

After the authors stretch the geometry into a standard position, the solid’s mean width is **less than three** outside the cube family. For a flat-faced solid the average outline length, in ordinary distance, is **four times** its mean width. In this position the proof’s directional ruler can only shorten that measurement. Four times a width below three puts the average below twelve. At least one viewing direction must beat twelve too.

> **Mean width** is the average distance between two parallel planes that just touch opposite sides of the solid as the planes turn. Stretching the solid is legitimate because a cover stretches with it and can be carried back to the original shape.

For a curved solid, the authors work with progressively closer outer shells made of flat faces. A close fit alone would be insufficient. A shell can hug a ball while its outline zigzags around the equator, making a long trip in a narrow strip. The [averaging and limiting argument](https://arxiv.org/html/2611.32334v3#S3.SS4) transfers the bound to a loop **on the original solid**. Cubes and their stretched or skewed versions already have the eight-piece construction.

Three dimensions matter here. The missed set is a curve, so its length tells us how to divide it into six consecutive pieces. In four dimensions the missed set is itself a surface, and this division by length no longer applies. Two opposite lights cover everything off the chosen loop. Six directions cover the loop. Boltyanski’s theorem carries that count back to the original volume. The wedge may take fewer copies and the cube demands all eight, but no convex solid in three dimensions can force a ninth.

## How the proof was found and checked

The authors credit an experimental system built on **Gemini 4 Carbon** with discovering the argument, with guidance from Aiger and Žužić. A second system using the same model produced a formal version in **Lean 4**. All three authors checked the mathematics and refined the exposition. The [paper includes the Lean files](https://arxiv.org/abs/2611.32334).

As in the earlier [work on quantum circuits](/news/gemini-lean-quantum-circuits/), discovery and verification served different purposes. A candidate argument suggested where to look for the eight directions. The formal proof checked that the reasoning applies to every solid satisfying the assumptions, including shapes nobody had drawn or tested.
