# Why eight copies suffice in Hadwiger’s 3D covering conjecture

Cut a cube of cheese in half in each direction and the eight pieces fit back together. Seven cubes pose a better puzzle. Each can be as large as 99% of the original. They can overlap and stick out past the sides. Keep them facing the same way. Is there anywhere to put those seven cubes so they cover the whole block?

Pick any two corners. They sit a full cube-width apart in at least one direction, whether that’s across the block, through it or from top to bottom. Even a 99%-size cube falls short in that direction. Each smaller cube can reach only one original corner. With seven, there’s always a corner left over.

![Seven half-size cubes leave the top front corner empty. Beside them, an eighth cube slides into the gap to complete two layers of four.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/eight-cube-corners.svg)

## The covering rules for a convex solid

In 1957, Hugo Hadwiger proposed that **eight smaller copies would cover any convex solid in three dimensions**. The rules are the same as for the cube. Shrink every dimension of a copy by the same proportion, then slide it into place without turning it. Geometers call these scaled and shifted shapes *homothetic copies*. To count as a cover, the copies must contain every point of the original, including the interior.

> **Convexity.** Pick any two points in a piece of cheese. A piece is *convex* if the straight segment joining them stays in or on the cheese for every pair you could pick. The intact wedge below passes. After a bite, the segment from A to B crosses air. Along that same line, one lip of the bite can cast a shadow on the other.

![The same points A and B stay fixed before and after a bite. Their connecting segment stays on the intact cheese and crosses air in the bitten wedge.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/convexity-test.svg)

### How six smaller wedges close the gap

A triangular wedge shows how much freedom those rules allow. Place a half-size wedge at each of its six corners and a triangular tunnel runs down the middle. Slide a seventh wedge into the front opening and the hole disappears from view. A slice near the back still exposes the tunnel.

![At half size a seventh wedge reaches the front gap but a cut through the rear still shows an uncovered triangle. Six two-thirds-size wedges close the gap at both depths.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/cube-and-wedge.svg)

The same six corner pieces cover the wedge if each grows to **two-thirds size**. On the triangular end, the centre lies two-thirds of the way from a corner to the midpoint of the opposite edge. At that scale the three corner triangles close the gap. The depth works out too. In a wedge 6 cm deep, the front and back pieces each reach 4 cm, overlapping by 2 cm through the middle.

For an unfamiliar solid there may be no obvious way to arrange the pieces, let alone see a gap buried inside. Before November 2026, the [best general bound was fourteen copies](https://arxiv.org/abs/2112.10698). Dror Aiger, Sariel Har-Peled and Goran Žužić [brought it down to eight](https://arxiv.org/abs/2611.32334) by studying the one part of a solid two opposite lights can miss.

## From lighting the surface to covering the solid

Place a dot in the middle of a closed book’s cover. With a distant lamp overhead, a ray through the dot would continue into the pages. Lower the lamp until it’s level with the cover and the ray through that same dot runs along the surface. In this problem a direction **illuminates** a point when the ray enters the solid there. A grazing ray leaves the point in shadow.

![A side view shows a downward ray continuing through the marked dot into the book. A horizontal ray through the same dot stays on the cover.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/enter-or-graze.svg)

> **From a ray to a copy.** Lay a transparent duplicate over the book and lift it a millimetre towards the overhead lamp. The dot stays on the original cover. In the duplicate, it now sits a millimetre below the cover, inside the book. There’s room to shrink the duplicate slightly and still keep the dot and a patch around it inside.

![The original book and its dot stay fixed. A transparent copy slides up toward the lamp, then shrinks with the dot still inside its outline.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/light-to-copy.svg)

In the **illumination problem**, the aim is to find the fewest directions that light the entire surface. Each lamp supplies a direction in which to slide a copy. When the lamps together illuminate the surface, the copies can be kept close enough to the original size to overlap through the interior as well. For a convex solid, **the minimum number of lighting directions equals the minimum number of smaller copies**. This [equivalence dates back to Vladimir Boltyanski](https://arxiv.org/html/2611.32334v3#S2).

On a cube, a ray entering one corner has to head inward past all three faces that meet there. At every other corner, a parallel ray heads the wrong way across at least one face. The eight satellites in the illustration supply the eight directions the corners need.

![Eight distant satellites send light into different corners of a cube. The markers record which corners the beams have reached.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/cube-planet.svg)

## The shadow boundary left by two opposite lamps

Hold a ball between two distant lamps, one above and one below. The upper lamp lights the northern hemisphere and the lower lamp lights the southern one. At the equator both sets of rays skim the surface. Everything still in shadow lies on a circle.

A lopsided cheese has no obvious equator, but it has a silhouette. Viewed from the upper lamp, every line of sight through the interior crosses one continuous stretch of cheese. The upper lamp reaches its near end and the lower lamp reaches its far end. Along the silhouette, a ray can touch the cheese without entering it. Those points on the surface form the **shadow boundary**.

![Opposite lights illuminate the curved cheese from above and below. A curve remains on the surface as the shadow boundary lifts into view and six directions reach its arcs.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/shadow-boundary.svg)

The viewing angle matters. Aim the lamps straight down and up at a cube sitting flat and they graze all four upright faces. The researchers choose a direction that avoids grazing a straight segment of the surface. With that choice, the two lamps leave a single closed curve to illuminate.

## How three side lamps light the ball’s equator

Seen from above, the round cheese makes a convenient clock face. With both polar lamps still on, add a side lamp at nine o’clock. Its parallel rays enter the cheese along the left semicircle. At twelve and six they only graze it. The dotted line in the animation follows the shadow that remains, from twelve around the right side to six.

![A round cheese seen from above. With only the two polar lamps, its equator is dotted all the way round. Side lamps at nine, one and five o’clock turn the rim solid green until the last dotted stretch disappears.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/six-arc-lengths.svg)

A lamp at one o’clock reaches across twelve and around the right side, leaving only the arc from four to six, including its endpoints. A lamp at five reaches that last stretch. **Two polar lamps and three side lamps light the whole ball.**

On a less regular shape, the curve can bend away from a beam sooner. The general problem is to choose the first pair of lamps so that **six more directions will suffice for whatever curve remains**. That calls for a way to tell how much of a curve a single lamp can take on.

## Why an arc shorter than two units fits in one copy

Consider the stretch of the clock from eight through nine to ten. Two hours out of twelve span **one sixth of the circumference**, the share one lamp would take if six lamps divided the circle equally. The lamp at nine already lights well past those marks. Between the marks, we can work out the size of a copy that covers every point of that arc.

![The equator of a 10 cm cheese ball, marked at eight, nine and ten. Each half of the arc measures 2.62 cm. A second ball centred at nine grows to radius 2.62 cm and encloses the arc. Its diameter is about 52% of the original.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/directional-ruler.svg)

For a cheese ball 10 cm across, the circumference is about 31.42 cm. The marked arc is one sixth of that, about **5.24 cm**. Centre a second ball at nine. Either endpoint is 2.62 cm away along the circle and slightly closer in a straight line. Every point between the marks is therefore within reach of a **2.62 cm radius**. A copy just 5.24 cm across covers the whole arc.

The same construction works on a larger ball. The authors use a ruler that scales with the cheese, counting a full diameter as **two units**. On the 10 cm ball, one unit is 5 cm and the marked arc measures about 1.05 units. For any arc shorter than two units, centring a copy halfway along the arc gives it enough reach with a diameter smaller than the original. That gives one lamp a stretch it can cover from end to end, even when its light reaches farther.

## Measuring arc length on an irregular convex solid

On a lopsided solid, the longest straight segment that fits through it depends on the direction. To measure a shadow curve, mark points close together along it. Each short straight segment joining neighbouring marks is a *chord*. Compare it with the longest segment that fits inside the cheese parallel to that chord. The full span counts as two units. A chord one tenth as long measures 0.2 units and fits in a one-tenth-scale copy.

Convexity lets those scale fractions add, even where the curve bends. Two consecutive chords that each use a tenth of their respective spans fit together in a single one-fifth-scale copy. With finer and finer chords, the same construction covers the arc between the marks. For instance, an arc measuring 1.8 units fits inside a copy at 90% scale. Its placement gives a direction that lights the arc from end to end. [The paper develops this construction for any convex solid.](https://arxiv.org/html/2611.32334v3#S3.SS1)

Suppose the whole shadow curve measures 11.4 units on that ruler. Set a mark every 1.9 units. The sixth interval brings you back to the start, and each arc is short enough for one lamp to light, endpoints included. More generally, **any loop shorter than twelve units splits into six arcs shorter than two**. On an irregular shape, those six arcs can look quite different in a drawing and still have equal lengths on the shape’s ruler.

## Finding a shadow curve short enough for six lights

The first two lamps determine which curve the other six have to cover. Turn the pair together and a different outline comes into view. On a flat-faced solid, a long edge that often appears in silhouette contributes more to the average curve length than an edge seldom seen. The researchers use that average to find a favourable angle.

> **The length bound.** Imagine two parallel boards touching opposite sides of the cheese. The gap between them, averaged as the boards turn, is the solid’s *mean width*. For a flat-faced solid, the average shadow-curve length in ordinary distance is four times that width. Except for cubes and their stretched or skewed versions, the authors can choose proportions with mean width below three and with distances on the shape’s ruler no larger than ordinary distances. The average then falls below twelve. Stretching the solid and its rays together preserves illumination, so the chosen directions carry back to the original shape.

If every view left a curve measuring twelve or more, the average would be at least twelve. At least one view therefore leaves a short enough loop. For curved surfaces, the authors use [successively closer flat-faced shells](https://arxiv.org/html/2611.32334v3#S3.SS4) to find such a direction on the original solid.

Back at the cheese board, the cube still needs a copy at every corner. Stretch or skew it and the same eight pieces go with it. For every other convex solid, two lamps can leave a shadow curve short enough for six more to finish. Those eight directions give a cover that reaches all the way through the cheese. The cube’s corners set the number to beat, and no convex solid needs a ninth copy.

*About the paper.* The authors credit an experimental Gemini 4 Carbon system, guided by Aiger and Žužić, with finding the argument. All three authors refined the written account. A second system formalised the proof in Lean 4, also used in [earlier work on quantum circuits](/news/gemini-lean-quantum-circuits/).
