# SimAnyCity turns OpenStreetMap into a playable city builder

Drag a rectangle for new housing across an empty lot in Barcelona. The first few rows look fine. Then, halfway across the lot, the squares turn red. You can still see the street from there. How close does a house have to be?

In **SimAnyCity**, the answer is three squares. This browser game builds a city from OpenStreetMap data, and one of the first things it does with Barcelona’s streets is count how many steps it takes to reach one.

Open the [Barcelona map](https://lusob.github.io/simanycity/sim.html?city=barcelona&play=1) and choose Eixample from the place menu. As you try the residential zoning tool, watch what happens near a corner. A square that’s too far from the street you started on may be close enough to the one around the corner.

## How SimAnyCity measures a walk to the street

OpenStreetMap describes a road as a line that can bend, run diagonally or follow the curve of a coastline. The game needs a way to measure the distance to that line from every plot in the neighbourhood.

For a city like Barcelona, the browser loads the pieces of the map that cover your chosen area. Each piece, called a tile, contains features such as streets, building outlines, parks and water. If you pick a custom location, the game [requests that data from OpenStreetMap](https://github.com/lusob/simanycity/blob/main/live.js) as you wait.

The [map loader](https://github.com/lusob/simanycity/blob/6fc775e8c10ed821d04524f66ae6137887eb22fc/sim.js) divides the land into **16-metre squares**. It follows each road along its length, marking the squares it crosses. A diagonal avenue still looks diagonal in the 3D view. On the grid underneath, it looks like a staircase.

Now picture every road square labelled zero. The game gives the squares immediately above, below and on either side a one. From there it works outwards to two, then three. Wherever two streets come into range, the shorter distance wins.

That’s why the preview changes colour as you drag. The game has already worked out which squares have road access. The zoning tool just reads the numbers.

## When will the houses go up?

Once you’ve marked out a residential area, let the clock run. Even along the same stretch of street, one plot can sit empty while houses go up next door. Each plot needs power and the city needs demand for housing. Even then, the simulation gives each plot a chance to develop, with better odds where land values are higher.

You can inspect an empty square to check its power and road access. If both are in place, take a look at the residential demand bar. A second road won’t help much if nobody wants to move in, and you’ll pay for its upkeep every month.

Save the game and your browser keeps a local copy of the grid along with the city budget, tax rate and date. When you come back to Barcelona in the same browser, you can pick up where you left off.

Try that first lot again. This time, start at the corner and drag inwards from both streets. If only a handful of squares in the middle turn red, you might leave the centre of the block open. You’ve just found out how much housing you can fit along the streets Barcelona already has.

## Sources

- [SimAnyCity source and project notes](https://github.com/lusob/simanycity)
- [SimAnyCity’s custom map loader](https://github.com/lusob/simanycity/blob/main/live.js)
- [OpenStreetMap data licence and attribution](https://www.openstreetmap.org/copyright)
