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

A lopsided piece of cheese has no obvious equator. Look straight down at it from the top lamp. Anywhere inside its outline, a line of sight passes through one continuous stretch of cheese. The top lamp reaches the near end and the bottom lamp reaches the far end. At the outline itself, a ray can touch the surface and stay outside. Those points of contact form the **shadow boundary** on the cheese.

![Opposite lights illuminate the curved cheese from above and below. A curve remains on the surface as the shadow boundary lifts into view and six directions reach its arcs.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/shadow-boundary.svg)

The angle matters here. Look straight down on a cube resting flat and the lamps graze four entire upright faces. On the curved cheese in the illustration, what’s left in shadow is a loop you could trace with a pencil. The researchers choose the first pair of lights at an angle that gives them this second kind of outline. Now every point still needing light lies along one curve.

## Lighting the equator, one arc at a time

Keep the top and bottom lamps on. Imagine the cheese is a ball and you’re looking straight down on it. Its equator is a circle. Picture the hours of a clock around its circumference. **Our job is to get light onto every point of that circle.** The rest of the surface already has light.

Switch on a third distant lamp at nine o’clock. Its parallel rays enter the cheese at every point on the left semicircle except its endpoints. At twelve and six they only skim it. So the entire right half, including those two endpoints, still needs light. In the animation, follow the dotted line. That’s the part still in shadow.

![A round cheese seen from above. With only the two polar lamps, its equator is dotted all the way round. Side lamps at nine, one and five o’clock turn the rim solid green until the last dotted stretch disappears.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/six-arc-lengths.svg)

Leave that third lamp on. A fourth lamp at one o’clock reaches across twelve and around the right side. Its ray at four o’clock just grazes the cheese. The dotted line now runs only from four to six, including both ends. A fifth lamp at five o’clock faces that last stretch and lights it end to end. The whole ball is illuminated. Some patches get light from two directions. Overlap is fine.

## Why an arc under two units fits in one copy

Keep the clock on the cheese and mark eight and ten o’clock. The part of the circle from eight through nine to ten is an **arc**. Its length is measured along the circumference. On a cheese ball 10 cm in diameter, the circumference is about 31.42 cm. Our two-hour arc is one sixth of that, or about **5.24 cm**.

Place the centre of a second cheese ball at **nine o’clock**, halfway along the arc. How big does this copy need to be? From nine to either endpoint is 2.62 cm along the circle. The straight line to that endpoint is a little shorter. Every other point of the marked arc is closer still. So a copy with a **2.62 cm radius** covers the whole arc, including both endpoints. Its diameter is 5.24 cm, just over half the original’s.

![The equator of a 10 cm cheese ball, marked at eight, nine and ten. Each half of the arc measures 2.62 cm. A second ball centred at nine grows to radius 2.62 cm and encloses the arc. Its diameter is about 52% of the original.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/directional-ruler.svg)

Now the number **two** has a meaning. On the authors’ ruler, a full diameter counts as two units. On this ball, one unit is 5 cm. Our 5.24 cm arc measures about **1.05 units**. Divide that by the full two units and you get the scale of the copy in the picture, about **52%**. If an arc measures less than two units, its length is less than the original diameter. Centre a copy halfway along it, as we just did, and half the arc length is enough radius. The copy’s diameter is then less than the original diameter. At exactly two units this recipe gives a full-size copy. A particular arc can still fit more snugly, and the lamp at nine on our clock lights well beyond eight and ten.

### What changes when the cheese has a different shape?

A smaller copy of a wedge has to be a wedge. The authors keep the same ruler idea and let the cheese’s width depend on direction. Picture a few dots close together on the shadow curve. Join each pair of neighbours with a short straight segment, a *chord*. For each chord, find the longest parallel segment that fits through the cheese. That full span counts as two units. A chord measuring 0.2 units uses a tenth of that span, so a copy at one tenth of the original scale can contain it.

The step that makes the argument work is that **the scale fractions add**. Imagine following two consecutive chords. Let one small copy supply the first movement and a second copy supply the next. The combined positions fit in one translated copy whose scale is the sum of the two fractions. Convexity is what allows this. A weighted average of two points of the original cheese still lies in or on it. The same construction works for a longer chain of chords. As the dots get closer together, the chain follows the entire arc. [The short-arc result gives the construction in detail.](https://arxiv.org/html/2611.32334v3#S3.SS1)

An arc measuring 1.8 units, for example, uses at most 1.8 ÷ 2 = **90% of a full copy’s scale**. Below two units, there’s room to shrink. Once that copy encloses the arc, a lamp on the side the copy shifted towards illuminates the arc from end to end. That’s the connection we saw on the clock at nine.

## How six lamps finish an unfamiliar shadow curve

We get to choose the angle of the first two lamps. Hold them opposite each other and turn them together around a lopsided cheese. From one angle the shadow curve might follow a long edge. From another it might take a shorter route across the surface. What we need is **one view whose entire shadow curve measures less than twelve units**. Here’s why finding that one view is enough.

Suppose its curve measures 11.4 units. Start anywhere on it and put a mark every 1.9 units. The sixth interval brings you back to the starting point. That gives six arcs, each shorter than two, with no gap between the last and the first. Each arc gets a lamp aimed for that particular piece, including its endpoints. On an irregular shape those marks can be different distances apart in centimetres. They are equally spaced on the shape’s own ruler.

**Where does the short view come from?** The researchers compare views from all directions. For a cheese with flat faces, they can count how much each edge contributes to the shadow curve. A long edge often seen in silhouette contributes more to the average than a short edge seldom seen. This edge count gives a way to calculate the average. Picture two parallel boards just touching opposite sides of the cheese. Average the gap as the boards turn and you get the cheese’s *mean width*. For a flat-faced solid, the average length of its shadow curve in ordinary distance is four times that width.

The authors choose proportions and a scale in which the mean width is below three and the shape’s ruler gives lengths no larger than ordinary distance. That puts the average below **4 × 3 = 12**. Cubes and their stretched or skewed versions are the exception, already covered by the eight pieces from the opening. If every view measured twelve or more, the average would have to be at least twelve too. So at least one direction leaves a short enough loop. For a smooth or partly curved cheese, the authors use [increasingly close flat-faced shells](https://arxiv.org/html/2611.32334v3#S3.SS4) to find such a loop on the original surface.

> **Why can they stretch the cheese?** Imagine stretching the cheese and all its rays sideways together. Rays that enter the surface still enter it, and rays that graze it still graze. The authors can work with proportions that make the average easier to calculate, then undo the stretch and take the lamp directions back with them.

Aiger and Žužić guided the experimental Gemini 4 Carbon system that found the argument. All three authors developed the written explanation, and a second system formalised it in Lean 4, the language used in [earlier work on quantum circuits](/news/gemini-lean-quantum-circuits/).

Back at the cheese board, a cube still needs a piece at every corner. Stretch or skew it and the same eight pieces go with it. For the less familiar shapes, the shadow tells us where to look. Two lamps reach the surface on either side of the outline, and six can follow the last unlit curve on the surface. In the language of the original puzzle, that’s a cover of the whole cheese, right through to the middle.
