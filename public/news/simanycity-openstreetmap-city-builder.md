# How SimAnyCity turns OpenStreetMap streets into a playable city

Barcelona’s Eixample district is easy to recognise from above. Long, straight streets divide it into blocks with the corners cut off. In **SimAnyCity**, those corners can help decide where the next apartment building goes.

The browser-based city builder, [shared on Hacker News on 13 December](https://news.ycombinator.com/item?id=50876236), uses OpenStreetMap data to bring real neighbourhoods into a simulation. Players can take over a city with its streets and buildings already in place, then decide where to add housing and how to pay for public services.

The project includes a [map of Barcelona](https://lusob.github.io/simanycity/sim.html?city=barcelona&play=1) alongside other prepared cities. Its [custom map loader](https://github.com/lusob/simanycity/blob/main/live.js) can also fetch data for a location someone picks, so a neighbourhood can be part of the game even if the developer has never mapped it by hand.

## How SimAnyCity decides which plots have road access

A detail in the [simulation code](https://github.com/lusob/simanycity/blob/6fc775e8c10ed821d04524f66ae6137887eb22fc/sim.js) explains why the shape of a street matters. For a home to go up on an empty residential plot, the nearest road has to be within **three squares**. Measuring that distance takes a little work when the road runs at an angle.

For Barcelona, the browser loads the map in small pieces called tiles. Each tile contains lines tracing the streets and outlines of features such as buildings and parks. The game lays a grid of 16-metre squares over the area, follows each street and marks every square it crosses.

A diagonal stretch of road still looks smooth in the 3D view. On the grid underneath, it forms a staircase. From each step, the simulation counts outwards one square at a time, moving across or down the grid in either direction. It stops at three.

That gives the browser a record of road access across the whole block. When a player marks out land for housing, the game can immediately highlight the squares beyond the reach of any street.

Try counting from a road square to a plot two squares east and two south. Even if the plot looks close on the map, that route takes four steps. A road square one step closer could put the same plot within reach. Check the nearest bend before spending money on another street.

## What happens inside the block

Two neighbouring plots can have the same road access and still develop months apart. Both need electricity, and there has to be demand for housing across the city. Once those conditions are in place, the simulation gives each plot a chance to develop. Higher land values improve the odds.

Extending a street into the block brings more land within reach, but the city pays for that road every month. Raising taxes to cover the bill can soften the very demand that made the extra housing attractive.

Back in Eixample, a clipped corner brings the road a little closer to the centre of the block. Where that bend puts a plot within three squares of the street, the city already has the access it needs. A small detail of Barcelona’s street plan can save its virtual mayor the cost of a new road.

For a different kind of city simulation, [PGSimCity Night Shift](/news/pgsimcity-night-shift-postgresql-19/) puts you on call for the PostgreSQL database behind a fictional railway.

## Sources

- [SimAnyCity source and project notes](https://github.com/lusob/simanycity)
- [OpenStreetMap data licence and attribution](https://www.openstreetmap.org/copyright)
