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

> **What does a copy cover?** Picture a transparent duplicate of the closed book sitting exactly over it. Lift the duplicate a millimetre towards the lamp. The marked dot stays on the original cover, but now it sits *inside* the duplicate. Shrink the duplicate a little and the dot is still inside. The same move works for a whole patch around the dot.

![The original book and its dot stay fixed. A transparent copy slides up toward the lamp, then shrinks with the dot still inside its outline.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/light-to-copy.svg)

A lamp gives us a direction in which to slide a copy. If the whole surface is lit, every surface point has at least one copy that can move over it this way. Start with the copies almost full size and move them only a little. They overlap through the middle of the book while covering its outside, so the pages are covered too. For a convex solid, the two counts agree. The fewest lamp directions that light its surface is the fewest smaller copies that cover the solid. That’s [Boltyanski’s covering theorem](https://arxiv.org/html/2611.32334v3#S2).

Look at a corner of the cube below. A ray has to head inward past all three faces that meet there. Follow a parallel ray to any other corner and at least one of those directions is wrong for entering the cube. Each satellite lights its own corner. For the cube, where to put the lamps is almost as easy to see as where to put the copies. On a rounded piece of cheese, there are no corners to tell us where to aim.

![Eight distant satellites send light into different corners of a cube. The markers record which corners the beams have reached.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/cube-planet.svg)

## The shadow between two lights

Hold a ball between two lamps, one above and one below. The top lamp lights the northern hemisphere and the bottom lamp lights the southern one. Right on the equator, both sets of rays skim the surface. Run a finger around those missed points and you trace a loop.

A lopsided piece of cheese has no obvious equator. Look straight down at it from the top lamp. Anywhere inside its outline, a line of sight passes through one continuous stretch of cheese. The top lamp reaches the near end and the bottom lamp reaches the far end. At the outline itself, a ray can brush the rind and stay outside. The points it grazes on the rind form the **shadow boundary**.

![Opposite lights illuminate the curved cheese from above and below. A trace remains on the rind as the shadow boundary lifts into view and six directions reach its arcs.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/shadow-boundary.svg)

The angle matters here. Look straight down on a cube resting flat and the lamps graze four entire upright faces. On the curved cheese in the illustration, what’s left in shadow is a loop you could trace with a pencil. The researchers choose the first pair of lights at an angle that gives them this second kind of outline. Now every point still needing light lies along one curve.

## Lighting the last line on a round cheese

Keep the top and bottom lamps on. Imagine the cheese is a ball and you’re looking straight down on it. The equator now looks like the rim of a clock. **Our job is to get light onto every point of that rim.** The rest of the rind already has light.

Switch on a third distant lamp at nine o’clock. Its parallel rays enter the cheese all along the left half of the rim. At twelve and six they only skim it. So the entire right half, including those two endpoints, still needs light. In the animation, follow the dotted line. That’s the part still in shadow.

![A round cheese seen from above. With only the two polar lamps, its equator is dotted all the way round. Side lamps at nine, one and five o’clock turn the rim solid green until the last dotted stretch disappears.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/six-arc-lengths.svg)

Leave that third lamp on. A fourth lamp at one o’clock reaches across twelve and around the right side. Its ray at four o’clock just grazes the rind. The dotted line now runs only from four to six, including both ends. A fifth lamp at five o’clock faces that last stretch and lights it end to end. The whole ball is illuminated. Some patches get light from two directions. Overlap is fine.

## How much rind can we give one lamp?

On a ball we could see exactly where each lamp’s light ended. On an unfamiliar shape the rim might sweep gently around one side and turn sharply on the other. We have six lamps left after the first two. We’d like to mark out six stretches **before placing those lamps**, knowing that each stretch can be lit from some single direction. A stretch of the original shadow loop between two marks is called an *arc*.

Go back to our round cheese and put pencil marks at eight and ten o’clock. Trace the short way between them, past nine. **That strip of rind is the arc we’re measuring.** We can mark it while all the side lamps are off. When the lamp at nine comes on, it lights both marks and everything between them. It also lights beyond the marks, as we saw above. The marks tell us which piece we’ve given the lamp.

![Two views of the same cheese. On the left a mark traces the rind between eight and ten, beside a line through the cheese showing its diameter. On the right a transparent copy slides towards the lamp and shrinks, with both marks and the arc between them still inside.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/directional-ruler.svg)

Suppose the cheese is **10 cm across**. That’s a straight measurement through its centre. The walk *along the rind* from eight to ten is about **5.24 cm**, one sixth of the way around. If we doubled the size of the cheese, the walk would double too. The lamp at nine would still reach exactly the same clock marks.

So the researchers use the cheese itself as a ruler. They call a full span across it **two units**. On our 10 cm ball, 5 cm makes one unit, and the marked arc measures about **1.05 units** (5.24 ÷ 5). On a lopsided cheese, the span depends on which way you’re going. For each little step along the rind, use the longest straight line that fits inside the cheese parallel to that step. A centimetre along a 10 cm span costs 0.2 units. Across a 2 cm span the same step costs one unit. Add up the steps on that scale to get the arc’s length.

Here’s what that measurement buys us. The authors found that [any arc shorter than two of these units fits in a single smaller copy](https://arxiv.org/html/2611.32334v3#S3.SS1). Look at the outline of the smaller cheese on the right. It sits a little to the left of the original, and the marked rind lies inside it from eight to ten. A lamp on that side shines inward along the whole arc. On a more awkward cheese, the same length rule tells us that a suitable direction exists. We don’t have to guess how far a beam will reach around the next bend.

## Why the length of the whole loop matters

On the ball, all six arcs like the one from eight to ten add up to about **6.28 units** for the whole equator. We could give each arc its own lamp. We happened to finish with fewer because a lamp on a ball reaches well past its pencil marks.

Now run the ruler around the **entire original shadow loop** of a less regular cheese. If the total comes in under twelve units, mark it into six pieces of equal measured length. Each piece comes in under two. Give one lamp to each piece and even their endpoints get light. The lamps may overlap or finish early, as they did on our round cheese. Six is how many we can afford.

That leaves a choice we made at the start. Where should the first two lamps go? Turn them together and a lopsided cheese presents a different outline. The researchers [compare the loops seen from different directions](https://arxiv.org/html/2611.32334v3#S3.SS4). After a suitable stretch, the average for a flat-faced solid comes in below twelve, apart from cubes and their stretched or skewed relatives. Among those views there must be one with a short enough loop. For a curved rind, they use successively closer flat-faced shells to find such a view on the rind itself.

> **Why stretch the shape?** Imagine stretching the cheese and all its light rays sideways together. A ray that entered the rind still enters it, and a grazing ray still grazes. The directions can change, but the count stays the same. That lets the authors choose proportions that make the average easier to calculate, then carry the directions back to the original cheese.

Aiger and Žužić guided the experimental Gemini 4 Carbon system that found the argument. All three authors developed the written explanation, and a second system formalised it in Lean 4, the language used in [earlier work on quantum circuits](/news/gemini-lean-quantum-circuits/).

Back at the cheese board, a cube still needs a piece at every corner. Stretch or skew it and the same eight pieces go with it. For the less familiar shapes, the shadow tells us where to look. Two lamps reach the surface on either side of the outline, and six can follow the last unlit curve around the rind. In the language of the original puzzle, that’s a cover of the whole cheese, right through to the middle.
