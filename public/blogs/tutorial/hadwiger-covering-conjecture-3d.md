# Why eight smaller copies can cover any convex 3D shape

A cube needs eight smaller cubes to cover it. A triangular wedge of cheese can make do with six smaller wedges. **Could a solid with no holes or inward dents ever need a ninth copy?** In 1957, Hugo Hadwiger conjectured that eight would always be enough in three dimensions. A [November 2026 proof](https://arxiv.org/abs/2611.32334) shows he was right.

To try it, make copies of the original solid, shrinking every length by the same proportion. You choose the scale. Even 99% counts. You can slide the copies around, overlap them and let them stick out past the original. You can’t turn or tilt them. To **cover** the solid, every point of the original, including its interior, must lie inside or on at least one copy.

![Seven half-size cubes leave the top front corner empty. Beside them, an eighth cube slides into the gap to complete two layers of four.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/eight-cube-corners.svg)

A cube cut in half along all three axes gives two layers of four little cubes. Put the pieces back and you have a cover. Why couldn’t seven *larger* copies do the job? Pick any two corners of the original. In at least one direction, left to right, front to back, or top to bottom, they are a full cube-width apart. Even a 99%-size cube falls short. Each copy can reach at most one original corner, and there are eight to reach.

The wedge shows why the freedom to choose a size matters. Watch the hole in its triangular end as the copies grow.

![At half size a seventh wedge reaches the front gap but a cut through the rear still shows an uncovered triangle. Six two-thirds-size wedges close the gap at both depths.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/cube-and-wedge.svg)

Place three half-size wedges at the front corners and three at the back. A triangular tunnel runs between them. A seventh half-size wedge pushed into the front reaches only halfway through. The rear cut in the illustration still has a hole.

Now use just the original six and make them **two-thirds size**. From any corner of a triangle, its centre is two-thirds of the way to the midpoint of the opposite side. That’s where the three growing copies close the last gap on the triangular end. They also reach far enough into the wedge. In a wedge 6 cm deep, each layer now reaches 4 cm, so the two layers overlap by 2 cm. Two-thirds is the scale that makes *this arrangement* work. The conjecture lets you choose a different scale for a different shape.

> **Which shapes count?** A solid is *convex* if the straight segment joining any two of its points stays in or on the solid. In the bitten wedge below, the segment from A to B crosses air. That matters later in the proof. Along a line through the bite, one piece of cheese can block a light ray from reaching the next. The eight-copy guarantee applies to the intact wedge.

![The same points A and B stay fixed before and after a bite. Their connecting segment stays on the intact cheese and crosses air in the bitten wedge.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/convexity-test.svg)

The cube establishes that a guarantee of seven is impossible. The wedge shows that some shapes need fewer than eight. Neither example settles what happens for an unfamiliar shape with a mixture of curves, edges and corners. Before this proof, the [best guarantee for every convex solid was fourteen](https://arxiv.org/abs/2112.10698).

## Why trade copies for lights?

With a new shape in your hands, where would you put the first copy? It’s hard even to tell what gap it might leave deep inside. An older theorem by Vladimir Boltyanski offers a different question with the **same numerical answer**. Imagine distant lamps, each sending parallel rays from one direction. How many directions would illuminate the entire *surface*? If eight directions suffice, eight smaller copies cover the entire *volume*.

The advantage is that two lights, aimed from opposite sides, can reach everything except a loop on the surface. That gives the researchers something much smaller to study. To see how, it helps to follow a single ray first.

Put a dot in the middle of a closed book’s cover. Imagine light coming straight down. Extend a ray through the dot and it goes into the pages. That is the geometric meaning of **illuminated**. Now bring the lamp level with the cover. A ray can pass through the very same dot and keep going along the cover. It only grazes the book, so this direction leaves the dot unlit.

![A side view shows a downward ray continuing through the marked dot into the book. A horizontal ray through the same dot stays on the cover.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/enter-or-graze.svg)

> **How a ray leads to a copy.** With the lamp overhead, lay a transparent copy exactly over the book. Slide the copy a little *up* toward the lamp. Its cover rises above the original dot, which is now inside the copy. You can shrink the copy slightly and still keep the dot inside.

![The original book and its dot stay fixed. A transparent copy slides up toward the lamp, then shrinks with the dot still inside its outline.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/light-to-copy.svg)

The dot explains the connection at one point. [Boltyanski’s theorem](https://arxiv.org/html/2611.32334v3#S2) establishes it for the whole solid. You can see the count agree for a cube. A beam entering one corner must point inward past all three faces that meet there. At every other corner, that beam points outward across at least one face. The eight satellites below supply the eight different directions.

![Eight distant satellites send light into different corners of a cube. The markers record which corners the beams have reached.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/cube-planet.svg)

## What two opposite lights leave behind

Imagine looking straight down on a convex solid with a lamp on your side and another directly opposite. Through the interior, each line of sight cuts out one continuous stretch of material. Your lamp reaches its near end. The other lamp reaches its far end. Convexity is doing the work here. There’s no hidden third surface between the two ends.

Now move your eye to the silhouette. At its edge, a line of sight can just touch the solid, so neither beam enters there. On a ball lit from above and below, the missed points form the equator. On the curved cheese below, imagine running your finger around the corresponding outline **on the rind**. That loop is called the *shadow boundary*.

![Opposite lights illuminate the curved cheese from above and below. A trace remains on the rind as the shadow boundary lifts into view and six directions reach its arcs.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/shadow-boundary.svg)

The angle matters. Shine straight down and up on a cube resting flat and both beams skim all four upright faces. That leaves entire faces dark. For the loop argument, the researchers choose a direction that avoids grazing a whole straight segment of the surface. The two lights then reach everything except a single loop. Turn the pair and a different part of the rind can become the outline.

## When one light can reach a whole piece

Keep the first two lights in place. Looking down on the cheese, mark a short piece of the shadow loop facing you. That piece is an *arc*. Shine a third light from your side. Its rays can enter the rind all along the marked arc, even though they meet it at different angles. **How much of the loop can we assign to one fixed light direction?**

![Seen from above, parallel rays from a third light reach a marked arc of the shadow loop. Beside it, two 1 cm steps on a block show how to measure movement along an arc.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/directional-ruler.svg)

Trace the shadow line with your finger. Each tiny movement is a step along the arc. The block beside the loop shows how the proof measures a step. Compare it with the longest straight segment that fits inside the solid **parallel to that step**. The ruler counts that full span as two units.

On the block, a 1 cm step lengthwise uses one tenth of the 10 cm span, so it counts as **0.2 units**. A 1 cm step across the 2 cm thickness uses half the span, so it counts as **one unit**. As your finger follows the loop around a bend, the direction changes. Measure each step in its own direction and add the results.

If the arc measures **less than two units**, each step uses a fraction of a full span and those fractions sum to less than one. Each step fits in a copy scaled by its fraction. Convexity lets the authors combine those copies into one that contains the arc and is still smaller than the original solid. Its placement gives a single direction from which light enters the solid at every point of the arc.

## Why the six remaining lights suffice

In the animation below, the whole loop measures **11.4 units**. Divide it into six arcs of equal measured length and each measures **1.9**. That is under two, so a third light can cover the first arc, a fourth can cover the next, and so on through the eighth light. The same reasoning works for any loop measuring **less than twelve units**.

![A loop rolls one full turn along a ruler. Its six equal arcs each lay down 1.9 units, ending at 11.4, just short of twelve.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/six-arc-lengths.svg)

**What guarantees a short enough loop in the first place?** Turn the pair of lamps and a different outline comes into view. The researchers consider all viewing directions together. If the average length is below twelve, at least one direction must produce a loop below twelve. That one direction is all the proof needs.

For a solid with flat faces, this average can be computed edge by edge. A long edge that often appears on the silhouette contributes more than a short edge that rarely appears. Measured along the actual edges in space, the average outline length turns out to be four times the solid’s *mean width*.

> **Mean width** is the distance between two parallel planes touching opposite sides of the solid, averaged as the planes turn. The authors can stretch the shape to make the calculation easier. Any cover stretches along with it, and undoing the stretch gives a cover of the original.

In the position the authors choose, the mean width is below three for shapes outside the cube family. Four times that width is below twelve, and the proof’s directional ruler can only shorten the measurement. For curved shapes, the authors [use increasingly close, flat-faced outer shells](https://arxiv.org/html/2611.32334v3#S3.SS4) to show that a suitable loop exists on the original surface. Cubes and their stretched or skewed versions already have the eight-piece construction from the opening.

This is what settles Hadwiger’s question. The first pair of lights reaches everything off the chosen loop. Six more reach everything on it. The covering theorem turns those eight directions back into eight smaller copies. **The shape determines where the copies go. Even the most awkward convex solid in three dimensions never needs a ninth.**

## Who found and checked the proof?

Dror Aiger, Sariel Har-Peled and Goran Žužić posted the [preprint on November 24, 2026](https://arxiv.org/abs/2611.32334). They credit an experimental system built on Gemini 4 Carbon with discovering the argument under guidance from Aiger and Žužić. A second system using the same model produced a formal proof in Lean 4. All three authors checked the mathematics and refined the written explanation.

As in the earlier [work on quantum circuits](/news/gemini-lean-quantum-circuits/), the formal check serves a different purpose from the illustrations. A drawing lets us see the last gap close in one particular wedge. The formal proof checks the argument that covers every shape allowed by the rules.
