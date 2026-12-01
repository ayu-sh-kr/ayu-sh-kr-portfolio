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

A wedge has a convenient end to slice through. On an unfamiliar solid, where would you even look for the last gap? Before the new result, the [best general answer was fourteen copies](https://arxiv.org/abs/2112.10698). The way down to eight begins with an old observation about light.

## What a light can tell us about a smaller copy

Put a dot on the cover of a closed book and shine a lamp straight down. Imagine following a ray a little farther after it hits the dot. It would enter the pages. Now lower the lamp until it’s level with the cover. The ray through the dot runs along the cover. In geometry, a direction **illuminates** the dot only when the ray would enter the book.

![A side view shows a downward ray continuing through the marked dot into the book. A horizontal ray through the same dot stays on the cover.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/enter-or-graze.svg)

> **From a ray to a copy.** Lay a transparent copy over the book. Slide it a little towards the overhead lamp. The dot on the original cover now sits just inside the transparent book. There’s room to shrink the copy a little and still keep the dot inside.

![The original book and its dot stay fixed. A transparent copy slides up toward the lamp, then shrinks with the dot still inside its outline.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/light-to-copy.svg)

That small movement connects the two versions of the puzzle. For a convex solid, the fewest directions that illuminate its entire surface equals the fewest smaller copies that cover its whole volume. This [equivalence goes back to Vladimir Boltyanski](https://arxiv.org/html/2611.32334v3#S2). A distant lamp supplies one direction because its rays arrive parallel.

Look at a corner of the cube below. A ray has to head inward past all three faces that meet there. Follow a parallel ray to any other corner and at least one of those directions is wrong for entering the cube. Each satellite lights its own corner. For the cube, where to put the lamps is almost as easy to see as where to put the copies. On a rounded piece of cheese, there are no corners to tell us where to aim.

![Eight distant satellites send light into different corners of a cube. The markers record which corners the beams have reached.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/cube-planet.svg)

## The shadow between two lights

Hold a ball between two lamps, one above and one below. The top lamp lights the northern hemisphere and the bottom lamp lights the southern one. Right on the equator, both sets of rays skim the surface. Run a finger around those missed points and you trace a loop.

A lopsided piece of cheese has no obvious equator. Look straight down at it from the top lamp. Anywhere inside its outline, a line of sight passes through one continuous stretch of cheese. The top lamp reaches the near end and the bottom lamp reaches the far end. At the outline itself, a ray can brush the rind and stay outside. The points it grazes on the rind form the **shadow boundary**.

![Opposite lights illuminate the curved cheese from above and below. A trace remains on the rind as the shadow boundary lifts into view and six directions reach its arcs.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/shadow-boundary.svg)

The angle matters here. Look straight down on a cube resting flat and the lamps graze four entire upright faces. On the curved cheese in the illustration, what’s left in shadow is a loop you could trace with a pencil. The researchers choose the first pair of lights at an angle that gives them this second kind of outline. Now every point still needing light lies along one curve.

## How far can a third light reach?

Leave those two lamps on and bring a third around to the side. In the left panel below, follow the parallel rays into the highlighted part of the rind. One lamp reaches that whole stretch of the shadow, called an *arc*. Farther around the bend the rind turns away. Another direction can pick up there.

![Seen from above, parallel rays from a third light reach a marked arc of the shadow loop. Beside it, two 1 cm steps on a block show how to measure movement along an arc.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/directional-ruler.svg)

How much of the loop should we give that third lamp? Centimetres alone tell us very little. Enlarge the cheese until it’s twice as tall and twice as wide. Its equator is twice as long, yet the same lamp directions still work. We need a way to describe a walk around the rind that takes the size **and shape** of the cheese into account.

The block on the right shows how the ruler works. Take a 1 cm step along its 10 cm side. You’ve travelled a tenth of the distance the block can span that way. Turn and take a 1 cm step across its 2 cm thickness. This time you’ve used up half the span. On the authors’ scale a full span counts as two units, so those steps measure **0.2 units** and **one unit**.

Trace an arc the same way. At each tiny step, compare how far you’ve moved with the longest straight segment that fits inside the cheese in that direction. Add those measurements as you go. The authors found that **any arc measuring less than two units fits in one smaller copy**. By the connection we saw with the book, one lamp can illuminate that entire arc. It might also catch points farther around the rind. The marked arc is the part we can count on.

## Finding a loop that six lamps can finish

Suppose the whole shadow loop measures 11.4 on that ruler, as it does in the animation. Mark it off into six equal lengths. The third lamp takes the first 1.9 units, leaving five stretches of 1.9 for the other lamps. Each stretch can have its own direction. This works whenever the whole loop comes in under twelve.

![A loop rolls one full turn along a ruler. Its six equal arcs each lay down 1.9 units, ending at 11.4, just short of twelve.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/six-arc-lengths.svg)

So how do we find a loop that short? Go back to the first two lamps. Turn them together and a different outline comes into view. Some angles give the cheese a long silhouette. Others give it a shorter one. The authors [work out what happens on average as the viewing angle changes](https://arxiv.org/html/2611.32334v3#S3.SS4). They start with flat-faced solids, where each edge contributes to the average only when it appears on the outline. After a suitable stretch, the average comes in below twelve, apart from cubes and their stretched or skewed relatives. At least one view must then give a loop short enough for six lamps. For a curved rind, the authors use successively closer flat-faced shells to find such a view on the rind itself.

> **Why stretch the shape?** Imagine stretching the cheese and all its light rays sideways together. A ray that entered the rind still enters it, and a grazing ray still grazes. The directions can change, but the count stays the same. That lets the authors choose proportions that make the average easier to calculate, then carry the directions back to the original cheese.

Aiger and Žužić guided the experimental Gemini 4 Carbon system that found the argument. All three authors developed the written explanation, and a second system formalised it in Lean 4, the language used in [earlier work on quantum circuits](/news/gemini-lean-quantum-circuits/).

Back at the cheese board, a cube still needs a piece at every corner. Stretch or skew it and the same eight pieces go with it. For the less familiar shapes, the shadow tells us where to look. Two lamps reach the surface on either side of the outline, and six can follow the last unlit curve around the rind. In the language of the original puzzle, that’s a cover of the whole cheese, right through to the middle.
