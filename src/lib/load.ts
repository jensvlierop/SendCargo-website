/** How pallets fit in a container or a trailer. Usual sizes, in metres and tonnes: a first guide, not a loading plan. */
export type Kind = "euro" | "block";
export type Box = "c20" | "c40" | "truck";
export interface Load { count: number; kind: Kind; height: number; weight: number; stack: boolean }
export const BOXES: Record<Box, { long: number; wide: number; high: number; tonnes: number; most: Record<Kind, number> }> = {
  c20: { long: 5.9, wide: 2.35, high: 2.25, tonnes: 28, most: { euro: 11, block: 9 } },
  c40: { long: 12.03, wide: 2.35, high: 2.25, tonnes: 26, most: { euro: 24, block: 21 } },
  truck: { long: 13.6, wide: 2.45, high: 2.6, tonnes: 24, most: { euro: 33, block: 26 } },
};
export interface Place { x: number; y: number; l: number; w: number }
/** The places on the floor, filled from the closed end. */
export function floor(box: Box, kind: Kind): Place[] {
  const b = BOXES[box], short = kind === "euro" ? 0.8 : 1, rows: { l: number; w: number; y: number }[] =
    box === "truck" ? (kind === "euro" ? [0, 1, 2].map(i => ({ l: 1.2, w: 0.8, y: i * 0.815 })) : [0, 1].map(i => ({ l: 1, w: 1.2, y: i * 1.24 }))) : [{ l: 1.2, w: short, y: 0.03 }, { l: short, w: 1.2, y: b.wide - 1.23 }];
  return rows.flatMap(r => Array.from({ length: Math.floor((b.long + 0.001) / r.l) }, (_, i) => ({ x: i * r.l, y: r.y, l: r.l, w: r.w }))).sort((p, q) => p.x - q.x || p.y - q.y).slice(0, b.most[kind]);
}
export function fits(box: Box, load: Load) {
  const b = BOXES[box], high = load.height / 100, places = b.most[load.kind], layers = high > b.high ? 0 : load.stack ? Math.max(1, Math.floor(b.high / high)) : 1;
  const byRoom = places * layers, byWeight = Math.floor((b.tonnes * 1000) / load.weight), each = Math.min(byRoom, byWeight);
  if (!each) return { tall: true as const, units: 0, share: 0, heavy: false, first: 0, layers: 0 };
  const units = Math.ceil(load.count / each), first = Math.min(load.count, each);
  return { tall: false as const, units, layers, first, heavy: byWeight < byRoom && load.count > byWeight, share: Math.min(1, Math.max(load.count / byRoom, (load.count * load.weight) / (b.tonnes * 1000)) / units) };
}
type P3 = [number, number, number];
const at = ([x, y, z]: P3) => `${(x * 90 - y * 46 + 118).toFixed(1)},${(x * 25 + y * 33 - z * 88 + 250).toFixed(1)}`, shape = (points: P3[], css: string) => `<polygon points="${points.map(at).join(" ")}" class="${css}"/>`;
const block = (x: number, y: number, z: number, l: number, w: number, h: number, css: string) => shape([[x, y + w, z], [x + l, y + w, z], [x + l, y + w, z + h], [x, y + w, z + h]], `${css} front`) + shape([[x + l, y, z], [x + l, y + w, z], [x + l, y + w, z + h], [x + l, y, z + h]], `${css} end`) + shape([[x, y, z + h], [x + l, y, z + h], [x + l, y + w, z + h], [x, y + w, z + h]], `${css} top`);
/** The part of the drawing to show, so that a short container is not drawn small. */
export const view = (box: Box) => ({ c20: "0 10 660 490", c40: "0 0 1220 660", truck: "0 0 1360 690" })[box];
/** The drawing: the floor, the two walls at the back and the pallets of the first box. */
export function draw(box: Box, load: Load): string {
  const b = BOXES[box], f = fits(box, load), h = load.height / 100, wall = 2.55; let left = f.first, out = "";
  out += shape([[0, 0, 0], [b.long, 0, 0], [b.long, b.wide, 0], [0, b.wide, 0]], "ground") + shape([[0, 0, 0], [b.long, 0, 0], [b.long, 0, wall], [0, 0, wall]], "wall") + shape([[0, 0, 0], [0, b.wide, 0], [0, b.wide, wall], [0, 0, wall]], "wall side");
  for (let x = 0.2; x < b.long; x += 0.2) out += `<polyline points="${at([x, 0, 0.08])} ${at([x, 0, wall - 0.08])}" class="rib"/>`;
  const many = floor(box, load.kind).map(p => ({ ...p, n: 0 }));
  // Fill the floor first, then the second layer.
  for (let layer = 0; layer < f.layers && left > 0; layer++) for (const p of many) { if (left <= 0) break; p.n++; left--; }
  many.forEach((p, i) => { for (let k = 0; k < p.n; k++) { const z = k * h; out += `<g class="pallet" style="--i:${i}">${block(p.x + 0.02, p.y + 0.02, z, p.l - 0.05, p.w - 0.05, 0.13, "wood")}${block(p.x + 0.03, p.y + 0.03, z + 0.13, p.l - 0.07, p.w - 0.07, Math.max(0.1, h - 0.16), "goods")}</g>`; } });
  return out;
}

/** What an airline charges for: the weight on the scale, or 167 kilos for each cubic metre when that is more. Metres and kilos. */
export const charged = (l: number, h: number, w: number, weight: number) => Math.round(Math.max(weight, l * h * w * 167));
/** The same twelve boxes, packed in two ways, for the page about air freight. */
export const PACKS = { loose: { l: 1.2, h: 1, w: 0.8, weight: 90 }, tight: { l: 1.2, h: 0.6, w: 0.8, weight: 90 } } as const;
