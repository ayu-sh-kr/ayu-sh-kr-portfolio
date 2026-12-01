# Why eight smaller copies can cover any convex 3D shape

Take a cube of cheese four centimetres on each side. Cut it down the middle from left to right, front to back, and top to bottom. On the board are eight little cubes, each two centimetres across. Push them together and they fill exactly the space the original cheese occupied.

Now put a pear-shaped cheese on the board. Those same cuts would give you pieces with different shapes. Suppose someone handed you eight miniature replicas of the **whole pear** instead. Could you slide them into place so that, together, they cover every point of the original cheese?

In 1957, Hugo Hadwiger proposed that eight copies would suffice for **every convex solid in three dimensions**. In a [November 24 preprint](https://arxiv.org/abs/2611.32334), Dror Aiger, Sariel Har-Peled and Goran Žužić prove that he was right. The previous [general guarantee was fourteen copies](https://arxiv.org/abs/2112.10698). Closing that gap took a change of perspective. The researchers found a way to count the copies by asking where a pair of lights would leave a shadow.

## What counts as covering a shape?

Imagine that the original cheese and its replicas are transparent models on a screen. You can slide one model through another. To check your arrangement, pick any point in the original, whether it lies on the rind or deep in the middle. At least one replica must contain that point. A single uncovered point means there is still a gap.

The word **convex** sets the scope of the puzzle. Pick two points anywhere in the cheese and join them with a straight skewer. The part between those points must stay inside the cheese. A ball, a brick and a solid with one flat end and one rounded end can all pass this test. A deep bite taken out of the side can leave two points with empty air between them.

> **The rules for a copy.** Choose a scale smaller than the original and shrink every dimension in the same proportion. Half size works for a cube. A curved shape might call for copies much closer to full size. All eight can use the same scale. You may slide them, overlap them and let them extend past the rind. They keep their original orientation.

Why allow overlap? Try covering the four-centimetre cube with eight **three-centimetre** cubes. Place one at each corner, with its outer faces flush against the corresponding faces of the original. The small cubes overlap in the middle, and the whole block is covered. This arrangement and the eight pieces on the cutting board both solve the same puzzle. For an unfamiliar shape, that freedom to overlap matters.

![Face-on slices through two covers of a 4 cm cube. Four 2 cm squares meet edge to edge. Four 3 cm squares overlap in the middle. A second layer completes each cover.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/overlapping-copies.svg)

## Why the cube needs precisely eight

Could seven slightly smaller cubes work if you placed them more cleverly? Choose any two corners of the original. They differ by the full four centimetres in at least one direction. Two corners on the same edge are four centimetres apart along that edge. Two diagonally opposite corners differ by four centimetres along all three axes.

Even a copy measuring 3.99 centimetres on each side falls short along the axis that matters. Wherever you slide it, it can contain **at most one original corner**. Seven copies would leave at least one corner out. The cuts gave us an arrangement that works with eight, and the corners give us a reason every arrangement with seven must fail.

This explains what remained open for nearly seventy years. The cube had already established a lower limit on any universal guarantee. Fourteen was a proven upper limit. Nobody needed to find a solid that took fourteen. The unresolved possibility was much more modest: somewhere among all the uneven, pointed or lopsided convex solids, could even one require a **ninth** copy?

## How shining a light tells you where to put a copy

Start with one flat face of the cheese cube. Shine a distant light straight at its centre. Imagine continuing a ray a little farther after it hits. At the centre of the face, that step takes the ray inside the cheese. At an edge of the same face, the ray can run along the adjoining face. In this puzzle a point counts as **illuminated** only when the next step takes the ray into the interior. Grazing contact is exactly what a light can miss.

That rule makes the satellite illustration easier to read. Follow a beam aimed diagonally at a corner of the cube-shaped Earth. It heads inward past all three faces that meet there. Pick a different corner and at least one of those requirements reverses. A beam that needs to head left at one corner would need to head right at the other. This is the lighting version of the eight-corner argument.

![The view orbits a cube-shaped Earth. Eight satellites send beams to different corners, lighting the faces they enter. Markers record the corners reached.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/cube-planet.svg)

> **Why a light can stand in for a copy.** Lay a transparent, full-size copy exactly over the original cube. Shine a lamp from the left, then slide the transparent copy a little toward the lamp. The centre of the original left face now sits *inside* the copy. You could shrink the copy slightly and still cover that point. A ray grazing an edge gives you no such margin there.

Vladimir Boltyanski proved the general connection behind that experiment. If a collection of light directions illuminates the entire surface of a convex solid, the **same number of smaller copies** can cover the whole solid, interior included. The reverse also holds. The [paper gives the equivalence in Proposition 2.15](https://arxiv.org/html/2611.32334v3). It lets the researchers work on the surface for the rest of the proof. Every direction they can account for there counts toward the original covering problem.

Watch the white point on the original face. As the green copy moves toward the lamp and shrinks, that point stays put. The space between the point and the green outline is the margin the light direction gives us.

![In a side view, a transparent copy moves toward a lamp and shrinks slightly. The marked centre of the original face ends up inside the smaller copy.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/light-to-copy.svg)

## Two lights reduce the problem to one loop

Picture the pear-shaped cheese suspended between two distant lamps, one overhead and one below. Follow a vertical line through the middle of the cheese. It enters at the top and leaves at the bottom. The upper lamp reaches the first point, and the lower lamp reaches the second. The same reasoning works along every vertical line that passes through the interior, even a little way in from the edge.

Now slide that line sideways until it *just* touches the widest part of the rind. Send a ray down it or up it and the result is the same. The ray brushes the cheese and carries on through the air. Viewed from overhead, the contact point sits on the outline. Follow the outline all the way around and you trace a loop **on the rind**. Geometers call it the *shadow boundary*.

![A cube of cheese separates into eight smaller cubes over a cutting board. Beside it, opposite lights graze the widest ring of a pear-shaped cheese. The ring tips into view and six more directions illuminate its arcs.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/shadow-boundary.svg)

The animation lifts the loop off the pear so you can see its far side. On a ball the loop would be an equator. On an uneven solid it can tilt, bend and pass through corners. The authors choose a viewing direction that avoids looking straight along a line segment on the surface. For such a view the missed points form a single closed curve. Two lamps have accounted for everything else.

There are six lamps left in the budget. A loop is convenient because you can start anywhere, walk along it, and mark off six consecutive sections. The difficulty is showing that a single lamp can reach **every point of its assigned section**. A strip of rind can turn a corner partway along. A lamp facing its first point might only graze its last.

## How short must a section be for one lamp to reach it?

A centimetre has different significance depending on which way you travel across the cheese. Imagine a piece ten centimetres long and only two centimetres thick. A one-centimetre step in the long direction uses a tenth of the available span. The same step sideways uses half. If you want to know whether a smaller replica can contain a curved strip, those fractions tell you more than the distance alone.

The proof measures a trip around the rind in those terms. Break the trip into tiny straight steps. For each step, find the longest straight segment that would fit anywhere inside the cheese **parallel to that step**. Compare the step with that segment, then add up the contributions along the trip. In the authors’ units, a full available span counts as two. In our example, the one-centimetre step lengthwise costs 0.2 units. Sideways it costs one.

![Two 1 cm marks on a 10 cm by 2 cm cheese block. The lengthwise mark uses a tenth of the full span, while the crosswise mark uses half of it.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/directional-ruler.svg)

Here is what that choice of ruler buys. Each short step can fit along a segment in a scaled copy. A step using a tenth of an available span needs only a tenth-scale copy for its two ends. Convexity lets the proof combine successive steps: the sampled points along the walk fit into one copy whose scale is at most the sum of those fractions. Take finer and finer steps and the argument covers the curve between the sample points as well.

If a section of rind measures **less than two units**, those fractions add up to less than one full copy. The authors prove that the entire section fits inside a strictly smaller replica and that its placement supplies one direction of light for the whole section. We finally have a way to decide where one lamp’s job can end and the next can begin.

## Where the last six directions come from

Suppose you can find a view whose loop measures 11.4 units. Walk around it and make a mark every 1.9 units. On returning to your starting point, you have six sections. Each falls below the two-unit threshold. Each therefore gets one lighting direction. The arithmetic works for **any loop shorter than twelve**. What the researchers still owe us is a reason that every shape has a suitable view.

Picture the measured length as a ring rolling along a ruler. Each time a mark touches down, another 1.9 units have gone by. The ring stands for the distance along the rind; the actual shadow boundary can bend out of a plane.

![A ring rolls one full turn, laying six equal arcs end to end along a ruler. Each arc measures 1.9 units, for a total of 11.4.](/blogs/tutorial/assets/hadwiger-covering-conjecture-3d/six-arc-lengths.svg)

They start with solids made of flat faces. Turn one in your hand and watch its outline. An edge appears on the outline when one of the faces meeting there turns toward you and the other turns away. Over many viewing angles, an edge’s contribution depends on its length and on how often that happens. This gives the authors a way to average the outline length over directions without guessing which view to use.

Before taking that average, they can stretch or compress the solid in a convenient way. Picture stretching the four-centimetre cheese cube into a brick. Its eight little copies stretch with it and still cover it. Undo the stretch and the covering comes back with them. The same principle lets the researchers put an irregular solid into a standard position for their calculation. They show that, apart from cubes and their stretched or skewed versions, the average for sufficiently close outer approximations falls below twelve. If every direction gave twelve or more, that average would be impossible.

There is a subtlety in carrying the argument over to a curved rind. A many-faced shell can hug a ball closely while its outline takes tiny zigzags around the equator. The shell looks right, yet a thread following the zigzags can be longer than a thread following the smooth ball. The [shadow-boundary argument in the paper](https://arxiv.org/html/2611.32334v3#S3.SS4) uses progressively closer outer shells to establish one suitably short loop **on the original solid itself**. The cube family already has its separate eight-piece solution.

That finishes the count. Two opposite directions reach the surface on either side of the loop. Six more reach the six sections of the loop. Every surface point now has a light, so Boltyanski’s result gives eight smaller copies covering every point of the solid.

## What Gemini found and Lean checked

The authors credit an experimental system built on **Gemini 4 Carbon** with discovering the proof, with guidance from Aiger and Žužić. A second system using the same model produced a formal version in **Lean 4**. All three authors checked the mathematics and worked on the written explanation. The [preprint includes their Lean files](https://arxiv.org/abs/2611.32334).

Lean’s role matters for a claim about *every* convex solid. You could try a million computer-generated shapes, find an arrangement of eight lights for each, and still have to answer for the next shape. A formal proof expresses the assumptions and deductions precisely enough for a program to check that the conclusion follows for any shape meeting those assumptions. Readers of the earlier [Gemini and Lean work on quantum circuits](/news/gemini-lean-quantum-circuits/) will recognize that division of labour between finding an argument and checking it.

Back on the cutting board, the cube does two jobs. Its eight pieces show how a covering can work, and its eight corners show why a smaller universal number could never work. The pear poses the harder question because its cuts offer no obvious arrangement. The proof finds its answer on the rind: choose the right view, follow the one curve the first two lights miss, and six more directions finish the job.
