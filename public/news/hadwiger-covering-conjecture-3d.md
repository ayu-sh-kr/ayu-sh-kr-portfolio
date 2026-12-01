# Why eight lights settle Hadwiger’s covering conjecture in 3D

Slice a cube of cheese in half in each of three directions. The eight pieces fit back together, and each is a smaller copy of the original. Now try the same puzzle with a pear-shaped piece. You can make eight identical miniatures and slide them wherever you like. They can overlap or stick out past the original. Can you cover every last bit?

For any **convex** solid, the answer is yes. Convex means that the straight line segment joining any two points in the solid stays inside it. In a November 24 preprint, Dror Aiger, Sariel Har-Peled and Goran Žužić give a proof of the three-dimensional case of **Hadwiger’s covering conjecture**, posed in 1957. The previous [general bound was 14 copies](https://arxiv.org/abs/2112.10698). The surprise is how the researchers get down to eight by looking at a shadow.

## Why the cube sets the target

Take any two corners of the original cube. Along at least one axis, they sit a full cube-width apart. A smaller cube with the same orientation cannot span that gap, wherever you slide it. Each corner therefore needs its own copy. The cheese cuts show that eight work. The corners show why seven must fail.

Hadwiger’s question was whether some lopsided solid could be harder to cover than a cube. A result by the geometer Vladimir Boltyanski gives a different way to count the copies. Imagine shining distant lights at the solid, each sending parallel rays from one direction. A surface point counts as lit if a ray continued through that point would enter the interior. A ray that merely grazes it leaves it unlit. The fewest directions that light the whole surface equals the fewest smaller copies that cover the solid.

On a cube-shaped Earth, a satellite looking straight at a face would graze its edges. For a ray to enter at a corner, it must head inward past all three faces meeting there. Each corner requires a different combination of left or right, front or back, and up or down. Watch which corner lights up as each satellite takes its turn. One sits on the far side of the planet.

![Eight satellites illuminate the corners of a cube-shaped Earth in sequence. Each lit corner adds one mark below the planet.](/news/assets/hadwiger-covering-conjecture-3d/cube-planet.svg)

## Two opposite lights leave one loop

Picture a globe lit from directly above the North Pole. Add a second light below the South Pole. Between them they reach both hemispheres, yet at every point along the equator both beams skim the surface. That equator is the globe’s **shadow boundary** for this pair of lights.

An irregular convex solid has its own version of the equator. Choose a direction that avoids shining exactly along a straight edge on the surface, and the missed points form a single closed loop. In the side view below, the two beams graze the rim. Follow that rim into the overhead view, where each new direction reaches one section of it.

![Opposite beams leave a thin rim unlit on a faceted solid. An overhead view traces the rim, then six inward beams light its six arcs in order.](/news/assets/hadwiger-covering-conjecture-3d/shadow-boundary.svg)

## Why six more directions suffice

The loop changes as you turn the solid. The authors need a view where it is short enough, and “short” depends on the shape. Think of tracing the loop in tiny straight steps. Compare each step with the longest line segment that fits inside the solid in that same direction. A centimetre along the length of a cucumber uses a smaller fraction of its span than a centimetre across it.

In the paper’s units, a full span counts as two. The authors prove that **any arc shorter than two** by this measure fits inside one smaller copy. The placement of that copy then gives a single light direction that reaches the entire arc, including any corners along the way.

That leaves a precise target. If the loop measures less than twelve, cut it into six equal lengths and each comes in under two. To find such a view, the authors surround the solid with ever closer, flat-faced approximations. For these shapes they can count how often each edge appears on the silhouette as the view turns. That gives an average length, and from it they prove that at least one loop on the original solid falls below twelve. The exception is a cube or a stretched or skewed cube, where the eight-piece construction already works.

That accounts for all eight lights. **Two reach the surface off the loop, and six reach the loop itself.**

## Where Gemini and Lean came in

The [authors’ account](https://arxiv.org/html/2611.32334v3) credits an experimental system built on Gemini 4 Carbon with finding the proof. A second system using the same model produced a formal version in Lean 4, a language that lets a computer check each logical step. The three authors checked the mathematics and refined the written argument. The [preprint includes the Lean files](https://arxiv.org/abs/2611.32334), and the approach echoes earlier work using [Gemini and Lean to check quantum circuit designs](/news/gemini-lean-quantum-circuits/).

In four dimensions, two opposite lights leave a whole surface to cover. In three, they leave a curve you can walk around and divide by length. That is what connects the irregular piece of cheese back to the cube. Their eight smaller copies can sit in very different places, but the cube already tells you the most you will ever need.
