/** Containers and trucks seen from the side, in metres, for the blocks that compare them. Everything is drawn at the same scale, with the ground at 0.
    `line` and `thin` are the thing itself, `goods` is the load in it and `rest` is the load of others. */
export interface Side { line: string; thin: string; goods: string; rest: string }
const n = (v: number) => String(Math.round(v * 100) / 100), y = (z: number) => n(-z);
const rect = (x: number, z: number, w: number, h: number) => `M${n(x)} ${y(z)}h${n(w)}v${n(-h)}h${n(-w)}Z`;
const circle = (x: number, z: number, r: number) => `M${n(x - r)} ${y(z)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const many = (from: number, count: number, step: number, one: (x: number, i: number) => string) => Array.from({ length: count }, (_, i) => one(from + i * step, i)).join("");
/** Pallets in a row: the wood, and the goods on it. */
const pallets = (x: number, z: number, count: number, long: number, high: number) => many(x, count, long, p => rect(p + 0.03, z, long - 0.06, 0.14) + rect(p + 0.03, z + 0.14, long - 0.06, high - 0.14));
/** A container, cut open: the outside, the room inside, the corners and the doors at the end. */
const shell = (x: number, z: number, long: number, high: number, wall = 0.09): [string, string] => [rect(x, z, long, high) + rect(x + wall, z + 0.17, long - 2 * wall, high - 0.17 - wall), [[x, z], [x + long - 0.18, z], [x, z + high - 0.16], [x + long - 0.18, z + high - 0.16]].map(([a, b]) => rect(a, b, 0.18, 0.16)).join("")];
/** The truck that pulls. `x` is where the load ends. */
const cab = (x: number): [string, string] => {
  const f = x + 2.5; return [`M${n(x + 0.25)} ${y(0.95)}V${y(3.55)}Q${n(x + 0.3)} ${y(3.8)} ${n(x + 0.7)} ${y(3.8)}H${n(f - 0.55)}L${n(f - 0.04)} ${y(2.35)}V${y(0.45)}H${n(f - 0.35)}M${n(f - 1.4)} ${y(0.62)}H${n(x + 0.12)}M${n(x + 0.25)} ${y(1)}H${n(x - 0.9)}` + circle(f - 0.87, 0.5, 0.5) + circle(x - 0.4, 0.5, 0.5),
    `M${n(f - 1.35)} ${y(2.25)}V${y(3.2)}H${n(f - 0.42)}L${n(f - 0.14)} ${y(2.25)}ZM${n(f - 1.35)} ${y(2)}V${y(1.1)}M${n(f - 0.4)} ${y(0.95)}H${n(f - 0.04)}` + circle(f - 0.87, 0.5, 0.24) + circle(x - 0.4, 0.5, 0.24)];
};
const wheels = (...at: number[]): [string, string] => [at.map(x => circle(x, 0.5, 0.5)).join(""), at.map(x => circle(x, 0.5, 0.24)).join("")];
const side = (parts: [string, string][], goods: string, rest = ""): Side => ({ line: parts.map(p => p[0]).join(""), thin: parts.map(p => p[1]).join(""), goods, rest });
/** A trailer of 13.6 m with a curtain, on three axles. */
const trailer = (goods: string, rest = "") => side([[rect(0, 1.15, 13.6, 2.85) + rect(0, 1, 13.6, 0.15), `M4.9 ${y(1)}V${y(0.5)}H9.4V${y(1)}`], wheels(1.9, 3.2, 4.5), cab(13.6)], goods, rest);
const chassis: [string, string] = [rect(0, 1, 12.6, 0.2), `M5.2 ${y(1)}L5.5 ${y(0.45)}H8.9L9.2 ${y(1)}`];
export const SIDES = {
  c20: side([shell(0, 0, 6.06, 2.59)], pallets(0.13, 0.17, 7, 0.82, 1.9)),
  c40: side([shell(0, 0, 12.19, 2.59)], pallets(0.13, 0.17, 14, 0.85, 1.9)),
  high: side([shell(0, 0, 12.19, 2.89)], pallets(0.13, 0.17, 14, 0.85, 2.3)),
  cold: side([shell(0, 0, 12.19, 2.89, 0.16), [`M11.5 ${y(0.17)}V${y(2.73)}`, circle(11.79, 2.1, 0.2) + many(0, 5, 0.16, d => `M11.6 ${y(0.5 + d)}H11.96`)]], pallets(0.22, 0.17, 13, 0.85, 1.9)),
  flat: side([[rect(0, 0, 12.19, 0.6) + rect(0, 0.6, 0.35, 1.95) + rect(11.84, 0.6, 0.35, 1.95), many(0.6, 19, 0.6, x => `M${n(x)} ${y(0.08)}V${y(0.52)}`)]], rect(1.9, 0.6, 8.4, 0.25) + rect(2.3, 0.85, 4.6, 2.35) + rect(6.9, 0.85, 3, 1.5) + circle(4.6, 2.02, 0.8) + `M7.4 ${y(2.35)}V${y(2.95)}H8.4V${y(2.35)}`),
  full: trailer(pallets(0.1, 1.15, 11, 1.22, 2.35)),
  part: trailer(pallets(10.94, 1.15, 2, 1.22, 2.35), pallets(0.1, 1.15, 8, 1.22, 2.35)),
  box: side([chassis, wheels(1.7, 3, 4.3), cab(12.8)], rect(0.2, 1.2, 12.19, 2.59) + many(0.62, 41, 0.28, x => `M${n(x)} ${y(1.4)}V${y(3.6)}`)),
  low: side([[`M0 ${y(1.05)}H3.9L4.4 ${y(0.75)}H11.1L11.7 ${y(1.35)}H14V${y(1.1)}H11.9L11.3 ${y(0.45)}H4.3L3.8 ${y(0.8)}H0Z`, ""], wheels(0.9, 2.1, 3.3), cab(13.6)], rect(4.9, 0.75, 5.8, 0.3) + rect(5.2, 1.05, 3.4, 3.1) + rect(8.6, 1.05, 1.8, 1.9) + circle(6.9, 2.6, 1.05) + `M9 ${y(2.95)}V${y(3.7)}H10V${y(2.95)}`),
} satisfies Record<string, Side>;
export type SideName = keyof typeof SIDES;
