# SimAnyCity turns OpenStreetMap into a playable city builder

Start a city on a blank grid and you decide where the first road goes. Start in Barcelona and the streets are already there. **SimAnyCity**, a browser-based city builder shared on Show HN, uses OpenStreetMap geometry as its starting point. The decisions that follow, from zoning a block to paying for its services, belong to the game.

The [playable Barcelona map](https://lusob.github.io/simanycity/sim.html?city=barcelona&play=1) gives you a quick way to see the difference. For a familiar starting point, choose Eixample from the place menu and look for a patch beside an existing street. The street can tell you where a new zone might fit. Whether it grows depends on a separate set of rules.

## How a street becomes part of the game

For a bundled city, the browser finds the map tiles that overlap the area you selected and loads their compressed data. Those tiles contain geographic features such as road lines and the outlines of buildings, parks and water. A custom location takes a different path: the game requests OpenStreetMap data for the selected area while you wait, so loading it depends on the map service responding.

The [map loader and simulation source](https://github.com/lusob/simanycity/blob/6fc775e8c10ed821d04524f66ae6137887eb22fc/sim.js) show what happens next. The game lays a grid of **16-metre cells** over the chosen area. It walks the road lines to mark the cells they pass through and samples points inside each cell to work out how much of a shape, such as a park or a patch of water, falls there. That conversion is what lets the game look up whether a plot is beside a road without tracing a map feature every time a building needs access.

The grid is also a design choice. A diagonal street can still look diagonal in the 3D view, while construction and zoning work in squares. You inherit the broad shape of Barcelona without having to draw a new building around the exact outline of each real plot.

## What makes the block grow

Zone an empty patch for housing and its cells are marked for residential use. They can develop when they have power, are close enough to a road and there is residential demand. The simulation evaluates those conditions as game time advances. OpenStreetMap supplies the street; it does not supply the residents or say how much housing the city needs.

That split matters when you change something. Adding a road or a power connection changes which cells can develop. Raising taxes changes the game's finances, and operating roads and services comes out of the budget. The code tracks those effects as game state, so a familiar street pattern can play out differently depending on what you build and how you pay for it.

Your changes stay with the browser you save in. The save routine records the selected city, budget, taxes, time and grid state in local storage. It compresses repeated cell values into runs, so a row of identical cells can be stored as a value and a count rather than a long list.

Back in Barcelona, try zoning two empty patches: one beside a powered street and one farther away. The same zoning tool marks both as housing, but the disconnected patch must wait for access, even when there is housing demand. That is the interesting part of starting with a real city: the street layout gives you a different problem to solve before you place your first building.

## Sources

- [SimAnyCity source and project notes](https://github.com/lusob/simanycity)
- [SimAnyCity’s custom map loader](https://github.com/lusob/simanycity/blob/main/live.js)
- [OpenStreetMap data licence and attribution](https://www.openstreetmap.org/copyright)
