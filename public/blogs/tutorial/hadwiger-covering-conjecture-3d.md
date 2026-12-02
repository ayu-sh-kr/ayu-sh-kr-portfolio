# Why eight smaller copies can cover any convex 3D shape

Take a cube of cheese and cut it in half in each direction. The eight little cubes fit back together. Now try to cover the same block with seven. You can make those seven almost as big as the original, slide them around and let them overlap. Can seven cover the whole block?

A corner gives away the answer. Any two corners of the original are a full cube-width apart in at least one direction. Even a copy that’s 99% of the original size falls short in that direction. Keep the cubes facing the same way and each can reach only one corner. With seven, there’s always a corner missing.

![Seven half-size cubes leave the top front corner empty. Beside them, an eighth cube slides into the gap to complete two layers of four.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/eight-cube-corners.svg)

Hugo Hadwiger’s 1957 conjecture was that **eight smaller copies would cover any convex solid in three dimensions**. In November 2026, Dror Aiger, Sariel Har-Peled and Goran Žužić [found a way to do it](https://arxiv.org/abs/2611.32334). The rules are the same for every shape. Each copy has to shrink by the same proportion in every dimension, and you can’t rotate it. Copies can stick out past the edges. What matters is whether they cover every point of the original, all the way through to the middle.

> **Which shapes count?** Pick two points in the cheese and draw a straight line segment between them. In a *convex* piece, every such segment stays in the cheese. Take a bite and the line from A to B can cross air. A light shining along that line can hit one lip of the bite while the other sits in its shadow. That bitten wedge falls outside Hadwiger’s question.

![The same points A and B stay fixed before and after a bite. Their connecting segment stays on the intact cheese and crosses air in the bitten wedge.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/convexity-test.svg)

With an intact triangular wedge, six copies will do. The catch is their size. Put a half-size copy at each of the six corners and look through the triangular end. There’s a tunnel down the middle. Slide a seventh wedge into the opening and the hole disappears from the front. Take a slice near the back and it’s still there.

![At half size a seventh wedge reaches the front gap but a cut through the rear still shows an uncovered triangle. Six two-thirds-size wedges close the gap at both depths.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/cube-and-wedge.svg)

Keep the six corner pieces and grow each to **two-thirds size**. On the triangular end, the centre lies two-thirds of the way from each corner to the midpoint of the opposite edge. That’s how far each corner piece has to grow for the three of them to fill the gap. In a wedge 6 cm deep, the front and back pieces now reach 4 cm in from either end, so they overlap through the middle as well.

A wedge has a convenient end to slice through. On an unfamiliar solid, where would you even look for the last gap? Before the new result, the [best general answer was fourteen copies](https://arxiv.org/abs/2112.10698). The authors credit an experimental Gemini 4 Carbon system with finding the argument under Aiger and Žužić’s guidance. A second system formalised it in Lean 4, the language used in [earlier work on quantum circuits](/news/gemini-lean-quantum-circuits/). The geometry starts with an older observation about light.

## What a light can tell us about a smaller copy

Put a dot on the cover of a closed book and shine a lamp straight down. Imagine following a ray a little farther after it hits the dot. It would enter the pages. Now lower the lamp until it’s level with the cover. The ray through the dot runs along the cover. In geometry, a direction **illuminates** the dot only when the ray would enter the book.

![A side view shows a downward ray continuing through the marked dot into the book. A horizontal ray through the same dot stays on the cover.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/enter-or-graze.svg)

> **What does a copy cover?** Picture a transparent duplicate of the closed book sitting exactly over it. Lift the duplicate a millimetre towards the lamp. The marked dot stays on the original cover, but now it sits *inside* the duplicate. Shrink the duplicate a little and the dot is still inside. The same move works for a whole patch around the dot.

![The original book and its dot stay fixed. A transparent copy slides up toward the lamp, then shrinks with the dot still inside its outline.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/light-to-copy.svg)

A lamp gives us a direction in which to slide a copy. If the whole surface is lit, every surface point has at least one copy that can move over it this way. Start with the copies almost full size and move them only a little. They overlap through the middle of the book while covering its outside, so the pages are covered too. For a convex solid, the two counts agree. The fewest lamp directions that light its surface is the fewest smaller copies that cover the solid. That’s [Boltyanski’s covering theorem](https://arxiv.org/html/2611.32334v3#S2).

Look at a corner of the cube below. A ray has to head inward past all three faces that meet there. Follow a parallel ray to any other corner and at least one of those directions is wrong for entering the cube. Each satellite lights its own corner. For the cube, where to put the lamps is almost as easy to see as where to put the copies. On a rounded piece of cheese, there are no corners to tell us where to aim.

![Eight distant satellites send light into different corners of a cube. The markers record which corners the beams have reached.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/cube-planet.svg)

## The shadow between two lights

Hold a ball between two lamps, one above and one below. The top lamp lights the northern hemisphere and the bottom lamp lights the southern one. Right on the equator, both sets of rays skim the surface. Run a finger around those missed points and you trace a loop.

A lopsided piece of cheese has no obvious equator. Look straight down at it from the top lamp. Anywhere inside its outline, a line of sight passes through one continuous stretch of cheese. The top lamp reaches the near end and the bottom lamp reaches the far end. At the outline itself, a ray can touch the surface and stay outside. Those points of contact form the **shadow boundary** on the cheese.

![Opposite lights illuminate the curved cheese from above and below. A curve remains on the surface as the shadow boundary lifts into view and six directions reach its arcs.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/shadow-boundary.svg)

The angle matters here. Look straight down on a cube resting flat and the lamps graze four entire upright faces. On the curved cheese in the illustration, what’s left in shadow is a loop you could trace with a pencil. The researchers choose the first pair of lights at an angle that gives them this second kind of outline. Now every point still needing light lies along one curve.

## Lighting the equator, one arc at a time

Keep the top and bottom lamps on. Imagine the cheese is a ball and you’re looking straight down on it. Its equator is a circle. Picture the hours of a clock around its circumference. **Our job is to get light onto every point of that circle.** The rest of the surface already has light.

Switch on a third distant lamp at nine o’clock. Its parallel rays enter the cheese at every point on the left semicircle except its endpoints. At twelve and six they only skim it. So the entire right half, including those two endpoints, still needs light. In the animation, follow the dotted line. That’s the part still in shadow.

![A round cheese seen from above. With only the two polar lamps, its equator is dotted all the way round. Side lamps at nine, one and five o’clock turn the rim solid green until the last dotted stretch disappears.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/six-arc-lengths.svg)

Leave the lamp at nine on. A fourth lamp at one o’clock reaches across twelve and around the right side. Only the arc from four to six is still dark, including both endpoints. A fifth lamp at five o’clock lights that last arc. **Two polar lamps and three side lamps have lit the whole ball.** We can stop at five. Hadwiger’s eight is a ceiling for every convex solid.

## Why mark one sixth of an already lit circle?

On the ball, we could tell by eye how much each lamp reached. On a cheese with an unfamiliar outline, how could we pick a lamp that lights a whole piece of its shadow curve, including both ends? This is where the **six** comes from. If we aim two of our eight lamps from opposite sides, we have six left. A way to finish within eight would be to divide the curve into six arcs and find one direction for each.

Look again at the part of the circle the nine-o’clock lamp already lit. Put pencil marks at eight and ten. Two hours out of twelve span **one sixth of the circumference**. If six lamps shared a circle equally, this would be one lamp’s share. We chose these marks because nine sits halfway between them. The lamp itself shines well beyond both marks. We’re using this one arc to see what makes a smaller copy big enough to cover it.

![The equator of a 10 cm cheese ball, marked at eight, nine and ten. Each half of the arc measures 2.62 cm. A second ball centred at nine grows to radius 2.62 cm and encloses the arc. Its diameter is about 52% of the original.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/directional-ruler.svg)

The cheese is 10 cm in diameter, so its circumference is about 31.42 cm. Our arc measures one sixth of that, about **5.24 cm**. Place the centre of a second cheese ball at nine o’clock. From there to either mark is 2.62 cm along the circle and a little less in a straight line. Every point between the marks is within reach of a **2.62 cm radius**. That gives us a copy just 5.24 cm across, covering the arc from end to end.

The authors count a full diameter as **two units**. On this ball one unit is 5 cm, so the marked arc measures about 1.05 units. Now try the same construction with a longer arc. As long as it measures **less than two units**, its length is less than the original diameter. A copy centred halfway along it, with half the arc length as its radius, will still be smaller than the original. This gives us a length we can safely assign to one lamp. The clock showed how much farther a lamp can sometimes reach.

## From a circle to an unfamiliar shadow curve

On a lopsided cheese even the width changes with direction. To measure an arc, mark points close together along it and join each pair of neighbours with a short straight segment, a *chord*. Compare each chord with the longest parallel segment that fits through the cheese. That full span counts as two units. A chord one tenth as long measures 0.2 units and fits in a copy at one tenth scale.

Convexity lets the researchers add those scale fractions. Two successive chords that use a tenth of a full span each fit together in one copy at one fifth scale, even if the second chord turns. Apply that construction to finer and finer chords and it covers the curved arc between the marks. An arc of 1.8 units, for instance, fits in a copy at 90% scale. As with the book, the direction the copy shifts tells us which side to light from. [The paper gives the construction for a convex solid of any shape.](https://arxiv.org/html/2611.32334v3#S3.SS1)

That brings us back to the six available lamps. Suppose the **whole shadow curve** measures 11.4 units. Start anywhere and put a mark every 1.9 units. The sixth interval brings you back to the start. Each arc is short enough for one lamp, and the adjacent arcs share their endpoints. The same division works for any total **under twelve**. On an unfamiliar shape, the six arcs have equal lengths on the shape’s ruler even if they look quite different from above.

### How do we find a loop that short?

Go back to the first two lamps. Turn them together around the cheese and different points come into shadow. The researchers compare the lengths of those curves over all viewing directions. On a flat-faced solid, for example, a long edge seen in silhouette from many angles contributes more to the average than an edge that rarely appears. After a suitable stretch, the average comes in below twelve for solids outside the cube family. At least one angle must then leave a loop shorter than twelve. For a curved surface the authors use [increasingly close flat-faced shells](https://arxiv.org/html/2611.32334v3#S3.SS4) to find such an angle on the solid itself.

> **Where the twelve comes from.** Picture two parallel boards touching opposite sides of the cheese. The average gap as the boards turn is its *mean width*. For a flat-faced solid, the average shadow-curve length in ordinary distance is four times that width. The authors choose proportions where the mean width is below three and the shape’s ruler gives lengths no larger than ordinary distance. That puts the average below 4 × 3. Stretching the cheese and its rays together preserves which rays enter the surface, so the lamp directions carry back to the original.

Hadwiger’s question was whether some convex solid could force us to use a ninth copy. The cube comes right up to the limit because each of its eight corners needs its own copy. Stretch or skew the cube and its eight pieces still fit. For every other convex solid, two lamps can leave a shadow curve short enough for at most six more to finish. By the link between light and covering, those directions give at most **eight smaller copies covering the whole solid**.
