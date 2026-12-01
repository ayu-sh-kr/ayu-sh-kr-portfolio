/** Geometry for the nine views. Time is measured in steps, so buttons and playback
 * follow exactly the same paths. SVG coordinates stay fixed while a reader compares states. */
type Point = [number, number];
type Step = [label: string, caption: string];
export interface Study {
  title: string;
  steps: Step[];
  draw: (time: number) => string;
}

const ink = "#232a24";
const green = "#c8e5a2";
const gold = "#f0be78";
const cheese = ["#fae1a9", "#dab579", "#a98150"];
const sage = ["#d9e4c9", "#99ad8d", "#718673"];
const warm = ["#f6d6a1", "#ddb478", "#ad8558"];

function progress(time: number, start: number) {
  const n = Math.max(0, Math.min(1, time - start));
  return n * n * (3 - 2 * n);
}

function polygon(points: Point[], fill: string, stroke = ink, width = 1.4) {
  return `<polygon points="${points.map(p => p.join(",")).join(" ")}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round"/>`;
}

function line(x: number, y: number, x2: number, y2: number, color: string, width = 2, dashed = false) {
  return `<path d="M${x} ${y}L${x2} ${y2}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"${dashed ? ' stroke-dasharray="4 4"' : ""}/>`;
}

function dot(x: number, y: number, r = 4, color = gold) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="#253026" stroke-width="1.8"/>`;
}

function label(x: number, y: number, value: string, color = "#dfe6d7") {
  return `<text x="${x}" y="${y}" fill="${color}" text-anchor="middle">${value}</text>`;
}

function group(x: number, y: number, content: string, opacity = 1) {
  return `<g transform="translate(${x} ${y})" opacity="${opacity}">${content}</g>`;
}

function arrow(x: number, y: number, xx: number, yy: number, color = green, dashed = false) {
  const angle = Math.atan2(yy - y, xx - x);
  return line(x, y, xx, yy, color, 2.8, dashed) + polygon([[xx, yy], [xx - 9 * Math.cos(angle - .48), yy - 9 * Math.sin(angle - .48)], [xx - 9 * Math.cos(angle + .48), yy - 9 * Math.sin(angle + .48)]], color, color, 1);
}

/** Project a rectangular prism with equal horizontal axes; the origin is its back bottom corner. */
function block(x: number, y: number, a: number, b: number, h: number, colors: string[]) {
  const point = (u: number, v: number, z: number): Point => [x + .866 * (u - v), y + .5 * (u + v) - z];
  return polygon([point(0, b, 0), point(a, b, 0), point(a, b, h), point(0, b, h)], colors[1])
    + polygon([point(a, 0, 0), point(a, b, 0), point(a, b, h), point(a, 0, h)], colors[2])
    + polygon([point(0, 0, h), point(a, 0, h), point(a, b, h), point(0, b, h)], colors[0]);
}

function triangle(x: number, y: number, w: number, h: number, fill: string) {
  return polygon([[x, y], [x + w, y], [x, y - h]], fill);
}

function wedge(t: number) {
  const add = progress(t, 0) * (1 - progress(t, 2));
  const depth = 1.5 + 3 * progress(t, 1);
  const s = .5 + progress(t, 2) / 6;
  const w = 126, h = 101, dx = 47, dy = -29;
  const face = (x: number, y: number) => {
    let art = triangle(x, y, w, h, "url(#gap-wedge)");
    art += triangle(x, y, w * s, h * s, cheese[0]) + triangle(x + w * (1 - s), y, w * s, h * s, cheese[1]) + triangle(x, y - h * (1 - s), w * s, h * s, cheese[2]);
    const overlap = 2 * s - 1;
    for (const [u, v] of [[1 - s, 0], [0, 1 - s], [1 - s, 1 - s]]) art += triangle(x + w * u, y - h * v, w * overlap, h * overlap, "url(#overlap-wedge)");
    return art;
  };
  const plane = depth / 6;
  const skin: Point[] = [[0, -h], [dx, dy - h], [w + dx, dy], [w, 0]];
  const seventh = triangle(w / 6, -h / 6, w * .5, h * .5, "#b8d4a1");
  const prism = polygon(skin, "#c79e63")
    + polygon([[w, 0], [w + dx, dy], [dx, dy], [0, 0]], "#a18155")
    + polygon(skin, "url(#rind-wedge)", "none", 0)
    + line(dx * plane, -h + dy * plane, w + dx * plane, dy * plane, green, 3, true)
    + face(0, 0) + group(0, 0, seventh, add);
  const patchOpacity = add * (1 - progress((depth - 2.9) * 5, 0));
  const section = face(0, 0) + group(0, 0, seventh, patchOpacity)
    + dot(w / 3, -h / 3, 3, t > 2.85 ? green : gold);
  const witness = group(0, 0, line(44, -35, 79, -67, gold, 1.4) + label(101, -67, "Void", gold), (1 - patchOpacity) * (1 - progress(t, 2)));
  return group(32, 170, prism) + group(265, 170, section + witness)
    + label(109, 207, "6 cm wedge") + label(325, 207, `Cut at ${Number(depth.toFixed(1))} cm`)
    + line(213, 56, 213, 182, "#454d40", 1);
}

function cube(t: number) {
  const span = 41, complete = progress(t, 1), seven = progress(t, 0);
  let art = "";
  for (const z of [0, 1]) for (const [u, v] of [[0, 0], [0, 1], [1, 0], [1, 1]]) {
    const last = z === 1 && u + v === 2;
    const opacity = z === 0 ? 1 : last ? complete : seven;
    const lift = z === 0 ? 0 : last ? (1 - complete) * 45 : (1 - seven) * 25;
    art += group(0, -lift, block(113 + .866 * span * (u - v), 138 + .5 * span * (u + v) - z * span, span, span, span, last ? warm : sage), opacity);
  }
  const recess = polygon([[113, 97], [148.5, 117.5], [148.5, 158.5], [113, 138]], "#5e5849")
    + polygon([[113, 97], [77.5, 117.5], [77.5, 158.5], [113, 138]], "#6e6653")
    + polygon([[113, 138], [148.5, 158.5], [113, 179], [77.5, 158.5]], "url(#gap-cube)");
  const gap = group(0, 0, recess + line(77.5, 117.5, 113, 138, gold, 2.4, true) + line(113, 138, 148.5, 117.5, gold, 2.4, true) + line(113, 138, 113, 179, gold, 2.4, true) + dot(113, 138, 5), seven * (1 - complete));
  let layers = "";
  for (const z of [1, 0]) for (const i of [0, 1, 2, 3]) {
    const x = 264 + (i % 2) * 32, y = 40 + (1 - z) * 88 + Math.floor(i / 2) * 28;
    const filled = z === 0 ? 1 : i === 3 ? complete : seven;
    layers += `<rect x="${x}" y="${y}" width="31" height="27" fill="url(#gap-cube)" stroke="#999985"/>`
      + group(0, 0, `<rect x="${x}" y="${y}" width="31" height="27" fill="${i === 3 && z === 1 ? gold : sage[z]}" stroke="#263324"/>`, filled);
  }
  return art + gap + layers + label(365, 73, "Top") + label(365, 163, "Base") + label(111, 209, `${t < .55 ? 4 : t < 1.55 ? 7 : 8} copies`);
}

function convex(t: number) {
  const r = 43 * progress(t, 0);
  const originX = 128, baseY = 178, height = 128, width = 183, centreY = 117, x = 148;
  const edge = originX, gap = Math.sqrt(Math.max(0, r * r - 20 * 20));
  const outline = `M${edge} ${baseY - height}L${edge + width} ${baseY}H${edge}V${centreY + r}a${r || .001} ${r || .001} 0 0 0 0 ${-2 * r}Z`;
  return `<path d="${outline}" fill="#ebcd93" stroke="#d4ae6e" stroke-width="2"/>`
    + line(edge + 3, baseY - height + 4, edge + width - 7, baseY - 2, "#bc915a", 4)
    + `<path d="${outline}" fill="url(#rind-convex)"/>`
    + line(x, 77, x, centreY - gap, ink, 3) + line(x, centreY + gap, x, 164, ink, 3)
    + line(x, centreY - gap, x, centreY + gap, gold, 3, true) + dot(x, 77) + dot(x, 164)
    + label(110, 81, "A") + label(110, 169, "B")
    + group(0, 0, line(67, 119, 125, 119, gold, 1.6) + label(53, 109, "Air", gold), progress(t, 0));
}

const pages = () => `<rect x="126" y="116" width="182" height="55" rx="2" fill="#d7bc8a" stroke="#e6ca98"/><path d="M127 117v53h5v-53Z" fill="#8b6641"/>
  <path d="M130 119H304M130 166H304" stroke="#94724a" stroke-width="4"/>
  <path d="M137 132h157m-154 8h148m-150 8h155m-156 8h147" stroke="#a48b65" fill="none"/>`;

function rays(t: number) {
  const a = progress(t, 0) * Math.PI / 2, x = 210, y = 116, ux = Math.sin(a), uy = Math.cos(a);
  const source: Point = [x - ux * 90, y - uy * 90], tip: Point = [x + ux * 40, y + uy * 40];
  return pages() + arrow(...source, x - ux * 8, y - uy * 8) + arrow(x + ux * 6, y + uy * 6, ...tip, t > .93 ? gold : "#35472e", true)
    + dot(x, y) + label(221, 198, t < .5 ? "The ray enters the pages" : "The ray grazes the cover")
    + group(source[0], source[1], `<g transform="rotate(${-a * 180 / Math.PI})"><path d="M-8-13H8l5 12h-26Z" fill="#809178" stroke="#d3e1b8"/><path d="M-12 1h24" stroke="#e5f2c9" stroke-width="3"/></g>`);
}

function copy(t: number) {
  const rise = 24 * progress(t, 0), scale = 1 - .20 * progress(t, 1);
  const w = 182 * scale, h = 55 * scale;
  return pages() + `<rect x="${217 - w / 2}" y="${143.5 - rise - h / 2}" width="${w}" height="${h}" fill="#c8e5a2" fill-opacity=".22" stroke="${green}" stroke-width="2.6"/>`
    + dot(210, 116, 5) + arrow(210, 36, 210, 64) + label(275, 48, "Light")
    + line(207, 116, 150, 86, gold, 1.2) + label(113, 82, "Fixed dot", gold);
}

/** A slightly oblique view keeps the rear vertex distinct from the front vertex.
 * Each incoming direction is collinear with the spatial diagonal to its corner. */
function satellite(t: number) {
  const project = (u: number, v: number, z: number): Point => [215 + 48 * u - 32 * v, 114 + 15 * u + 19 * v - 40 * z];
  const face = (vertices: number[][], fill: string) => polygon(vertices.map(([u, v, z]) => project(u, v, z)), fill);
  const globe = face([[-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]], "#7d9488")
    + face([[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1]], "#526f63")
    + face([[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], "#becbb2");
  let grid = "", signals = "";
  for (const j of [-.5, 0, .5]) {
    grid += line(...project(j, -1, 1), ...project(j, 1, 1), "#93a391", .7)
      + line(...project(-1, j, 1), ...project(1, j, 1), "#93a391", .7)
      + line(...project(j, 1, 1), ...project(j, 1, -1), "#a4b3a2", .7)
      + line(...project(1, -1, j), ...project(1, 1, j), "#7a9384", .7);
  }
  const corners = [[1, 1, 1], [-1, -1, 1], [1, -1, 1], [-1, 1, 1], [1, 1, -1], [-1, 1, -1], [1, -1, -1], [-1, -1, -1]];
  corners.forEach(([u, v, z], i) => {
    const opacity = i === 0 ? 1 : Math.max(0, Math.min(1, 7 * t - i + 1));
    // The two vertices nearest the line of sight project close to the centre.
    // Use an asymmetric inward direction within their octant for a readable projected beam.
    const offset = i === 0 || i === 7 ? project(u * 2.15, v * .25, z * .65) : project(u, v, z);
    const [xx, yy] = project(u, v, z);
    const vx = offset[0] - 215, vy = offset[1] - 114, norm = Math.hypot(vx, vy);
    const length = i === 0 || i === 7 ? 106 : Math.min(48, 39 / Math.max(.65, Math.abs(vy / norm)));
    const lx = xx + vx / norm * length, ly = yy + vy / norm * length;
    const bus = '<g transform="rotate(-15)"><path d="M-14-4h9v7h-9zm19 0h9v7H5z" fill="#8fa9a8" stroke="#d0ded6"/><path d="M-11-4v7m3-7v7m16-7v7m3-7v7" stroke="#455c54"/><rect x="-4" y="-5" width="8" height="10" rx="2" fill="#dbc085"/><path d="m0-5 4-5" stroke="#e6cf9b"/></g>';
    signals += group(0, 0, line(lx, ly, xx, yy, i === 7 ? gold : green, 1.8, i === 7) + group(lx, ly, bus) + dot(xx, yy, 3.4, i === 7 ? gold : green), opacity);
  });
  return globe + grid + signals;
}

function boundary(t: number) {
  const rim = progress(t, 0), arcs = progress(t, 1);
  const body = 'M215 43C184 43 154 96 153 137C152 169 175 190 213 191C252 193 277 169 277 139C276 101 249 43 215 43Z';
  let six = "";
  for (let i = 0; i < 6; i++) {
    const angle = (i + .5) * Math.PI / 3;
    const x = 215 + 62 * Math.cos(angle), y = 139 + 12 * Math.sin(angle);
    const entry = angle - Math.PI / 6, exit = angle + Math.PI / 6;
    const start: Point = [215 + 62 * Math.cos(entry), 139 + 12 * Math.sin(entry)];
    const end: Point = [215 + 62 * Math.cos(exit), 139 + 12 * Math.sin(exit)];
    const color = i % 2 ? gold : green;
    const phase = Math.max(0, Math.min(1, arcs * 6 - i));
    six += group(0, 0, `<path d="M${start} A62 12 0 0 1 ${end}" fill="none" stroke="${color}" stroke-width="4"/>`
      + arrow(x + 34 * Math.cos(angle), y + 27 * Math.sin(angle), x, y, color) + dot(...start, 2.6), phase);
  }
  const poles = arrow(215, 10, 215, 37) + arrow(215, 219, 215, 196)
    + line(196, 24, 196, 44, green, 1.4) + line(234, 24, 234, 44, green, 1.4)
    + line(195, 213, 195, 195, green, 1.4) + line(235, 213, 235, 195, green, 1.4);
  return `<path d="${body}" fill="url(#rind-light-boundary)" stroke="#efcf91" stroke-width="1.7"/>
    <path d="${body}" fill="url(#rind-boundary)"/>
    <path d="M203 52c-16 10-27 31-34 49" stroke="#e6c894" stroke-width="3" fill="none" stroke-linecap="round"/>`
    + poles + group(0, 0, '<path d="M153 139a62 12 0 0 0 124 0" fill="none" stroke="#fee4a9" stroke-width="4"/><path d="M153 139a62 12 0 0 1 124 0" fill="none" stroke="#fee4a9" stroke-width="2" stroke-dasharray="4 4"/>', rim) + six;
}

function ruler(t: number) {
  const p = progress(t, 0), cx = 128 + 137 * p, cy = 123;
  const angle = -90 * p;
  let ticks = "";
  for (let i = 0; i <= 10; i++)ticks += line(87 + i * 24, 84, 87 + i * 24, 91, "#bcbea8", 1);
  return polygon([[87, 98], [103, 87], [343, 87], [327, 98]], cheese[0]) + polygon([[327, 98], [343, 87], [343, 135], [327, 146]], cheese[2])
    + polygon([[87, 98], [327, 98], [327, 146], [87, 146]], cheese[1]) + ticks + label(205, 72, "10 cm")
    + line(356, 98, 356, 146, "#bbbea9", 1.5) + label(383, 128, "2 cm")
    + `<g transform="translate(${cx} ${cy}) rotate(${angle})">${line(-12, 0, 12, 0, ink, 4)}${line(-12, -4, -12, 4, ink)}${line(12, -4, 12, 4, ink)}</g>`
    + line(95, 180, 319, 180, "#414940", 8) + line(95, 180, 95 + 224 * (.1 + .4 * p), 180, green, 8)
    + label(205, 210, t < .5 ? "1 cm uses ⅒ of the span" : "1 cm uses ½ of the span");
}

function arcs(t: number) {
  const q = progress(t, 0), unroll = progress(t, 1), radius = 45, base = 181, start = 68;
  const cx = start + 2 * Math.PI * radius * unroll, cy = base - radius;
  let ring = "", strip = "";
  for (let i = 0; i < 6; i++) {
    const theta = Math.PI / 2 + 2 * Math.PI * unroll - i * Math.PI / 3;
    const a: Point = [cx + radius * Math.cos(theta), cy + radius * Math.sin(theta)];
    const b: Point = [cx + radius * Math.cos(theta - Math.PI / 3), cy + radius * Math.sin(theta - Math.PI / 3)];
    const col = i % 2 ? gold : green;
    ring += `<path d="M${a} A${radius} ${radius} 0 0 0 ${b}" fill="none" stroke="${q > .3 ? col : green}" stroke-width="5"/>`
      + group(0, 0, dot(...a, 3.5), q);
    const l = start + radius * Math.PI * i / 3, r = Math.min(cx, l + radius * Math.PI / 3);
    if (r > l) strip += line(l, base, r, base, col, 5) + line(l, base - 5, l, base + 6, ink, 2);
  }
  return line(start, base, start + 2 * Math.PI * radius, base, "#586151", 2) + strip + ring
    + label(211, 45, t < .5 ? "Loop length · 11.4 units" : "6 equal arcs · 1.9 units each")
    + label(start, 209, "0") + label(351, 209, "11.4");
}

export const studies: Record<string, Study> = {
  wedge: {
    title: "Where is the hole inside the wedge?", draw: wedge, steps: [
      ["Half size", "Three copies in front and three behind leave a triangular tunnel."],
      ["Add a seventh", "At 1.5 cm the seventh half-size wedge reaches into the gap."],
      ["Cut deeper", "At 4.5 cm the seventh copy has ended. The striped triangle is still empty."],
      ["Grow six", "Return to six copies at two-thirds size. Their edges meet at the dot. Green hatching marks overlap."]]
  },
  cube: {
    title: "Which corner does the seventh copy miss?", draw: cube, steps: [
      ["Four", "Four half-size cubes fill the base. The upper layer is empty."], ["Seven", "Three more fill the upper layer except its front corner. Find the striped square in the top view."], ["Eight", "The gold cube fills the last corner. All eight positions are occupied."]]
  },
  convex: {
    title: "Does the segment stay in the cheese?", draw: convex, steps: [
      ["Whole wedge", "A and B lie on the triangular face. Every point between them lies on cheese."], ["Take a bite", "The endpoints stay fixed. The dashed middle crosses air, so this wedge fails the test."]]
  },
  rays: {
    title: "When does a ray illuminate the dot?", draw: rays, steps: [
      ["From above", "Extend the ray a little beyond the dot. It enters the pages."], ["From the side", "Turn the lamp level with the cover. The extension stays on the surface."]]
  },
  copy: {
    title: "How can a smaller copy keep the dot?", draw: copy, steps: [
      ["Align", "The green copy starts exactly over the book. The dot is on both covers."], ["Slide", "Move the green copy toward the lamp. The original dot now lies below its top edge."], ["Shrink", "Shrink the copy on every side. There is still room around the original dot."]]
  },
  satellite: {
    title: "Why does a cube need eight light directions?", draw: satellite, steps: [
      ["One corner", "Follow one incoming beam. To enter at the corner it must pass inward across all three adjoining faces."], ["Eight corners", "Each corner needs its own inward direction. The dashed guide shows the corner hidden behind the cube."]]
  },
  boundary: {
    title: "What do two opposite lights miss?", draw: boundary, steps: [
      ["Two lights", "The upper and lower rays reach opposite sides of the rind."], ["Trace the rim", "Where a ray only grazes the rind, a closed loop remains. Dashes trace its far side."], ["Light the arcs", "The six arrows represent directions for short arcs of a suitably chosen loop."]]
  },
  ruler: {
    title: "How long is the same one-centimetre step?", draw: ruler, steps: [
      ["Lengthwise", "One centimetre uses one tenth of the 10 cm span. It costs 0.2 units."], ["Crosswise", "Turn the same mark through 90°. It now uses half the 2 cm span and costs one unit."]]
  },
  arcs: {
    title: "How does one loop become six short arcs?", draw: arcs, steps: [
      ["One loop", "Use a loop of length 11.4 as an example. The proof needs a length strictly below twelve."], ["Divide", "Six equally long arcs measure 1.9 units apiece, each below the two-unit limit."], ["Unroll", "Follow each arc onto the ruler. The six lengths add up to the original 11.4 units."]]
  },
};
