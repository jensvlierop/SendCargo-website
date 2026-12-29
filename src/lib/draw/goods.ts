/** What the goods of each sector travel in, in metres. For the page Industries, and an empty truck for an address that does not exist. */
import { bar, box, loft, pallet, truck, type P3, type Solid, type Thing } from "./solids.ts";
const W = 2.44, range = (n: number) => Array.from({ length: n }, (_, i) => i);
/** A container without its near side, so that the load can be seen. */
function opened(L: number, H: number): Thing {
  const p = 0.09, ribs = Math.round(L * 3);
  return [box(0, 0, 0, L, W, 0.12), box(0, -0.06, 0, L, 0.06, H, range(ribs).map((i): P3[] => [[(L * (i + 0.5)) / ribs, 0, 0.2], [(L * (i + 0.5)) / ribs, 0, H - 0.15]])), box(-0.06, -0.06, 0, 0.06, W + 0.06, H, range(6).map((i): P3[] => [[0, 0.2 + i * 0.4, 0.2], [0, 0.2 + i * 0.4, H - 0.15]])),
    ...[0, L - p].map(x => box(x, W - p, 0.12, p, p, H - 0.24)), box(0, W - p, H - 0.12, L, p, 0.12), box(L - p, 0, H - 0.12, p, W, 0.12), box(L - p, 0, 0, p, p, H)];
}
/** A machine on its frame in a container of 20 feet. */
export function machine(): Thing {
  const hot = (s: Solid): Solid => ({ ...s, hot: true });
  return [...opened(6.06, 2.59), ...[0.7, 2.9, 5].map(x => box(x, 0.35, 0.12, 0.16, 1.7, 0.14)),
    hot(box(0.5, 0.45, 0.26, 5, 1.5, 0.16)), hot(box(0.6, 0.6, 0.42, 1.25, 1.2, 1.65, [[[0.75, 1.8, 0.6], [1.7, 1.8, 0.6], [1.7, 1.8, 1.9], [0.75, 1.8, 1.9], [0.75, 1.8, 0.6]], [[0.95, 1.8, 1.35], [1.5, 1.8, 1.35], [1.5, 1.8, 1.7], [0.95, 1.8, 1.7], [0.95, 1.8, 1.35]]])),
    hot(box(2.1, 0.7, 0.42, 1.7, 1, 0.85, [[[2.95, 1.7, 0.42], [2.95, 1.7, 1.27]]])), hot(bar("z", [2.95, 1.2, 1.27], 0.75, 0.4, 24)), hot(box(4.05, 0.75, 0.42, 1.2, 0.9, 0.3)), hot({ ...bar("x", [4.05, 1.2, 1.12], 1.15, 0.4, 24), thin: range(4).map(i => range(25).map((k): P3 => [4.25 + i * 0.25, 1.2 + Math.cos((k / 24) * Math.PI * 2) * 0.4, 1.12 + Math.sin((k / 24) * Math.PI * 2) * 0.4])) })];
}
/** Steel profiles on a flat rack: a floor of 40 feet with two ends. */
export function steel(): Thing {
  const L = 12.19, end = (x: number): Solid => box(x, 0, 0.6, 0.22, W, 1.75, range(5).map((i): P3[] => [[x + 0.22, 0.3 + i * 0.46, 0.75], [x + 0.22, 0.3 + i * 0.46, 2.2]])), beam = (y: number, z: number, hot = false): Thing => [box(0.7, y, z, 10.8, 0.3, 0.03), box(0.7, y + 0.135, z + 0.03, 10.8, 0.03, 0.24), box(0.7, y, z + 0.27, 10.8, 0.3, 0.03)].map(s => ({ ...s, hot }));
  const a: Thing = [box(0, 0, 0, L, W, 0.6, range(9).map((i): P3[] => [[0.7 + i * 1.35, W, 0.12], [0.7 + i * 1.35, W, 0.48]])), end(0), end(L - 0.22)];
  range(3).forEach(k => { for (const x of [2, 5.9, 9.8]) a.push(box(x, 0.14, 0.6 + k * 0.42, 0.12, 2.16, 0.12)); range(6 - k).forEach(i => a.push(...beam(0.16 + i * 0.36 + k * 0.18, 0.72 + k * 0.42, k === 2 && i > 1))); });
  return a;
}
/** A tank in the frame of a container of 20 feet, and drums on a pallet. */
export function tank(): Thing {
  const L = 6.06, H = 2.59, p = 0.13, mid: [number, number] = [W / 2, 1.33], ring = (x: number, r: number) => range(29).map((k): P3 => [x, mid[0] + Math.cos((k / 28) * Math.PI * 2) * r, mid[1] + Math.sin((k / 28) * Math.PI * 2) * r]);
  const skin = [[0.22, 0.62], [0.34, 0.9], [0.52, 1.02], [L - 0.52, 1.02], [L - 0.34, 0.9], [L - 0.22, 0.62]].map(([x, r]) => ring(x, r).slice(0, 28)), a: Thing = [{ ...loft(skin), thin: [1.6, 3.03, 4.46].map(x => ring(x, 1.02)), hot: true }, { ...bar("z", [L / 2, W / 2, 2.32], 0.16, 0.26, 20), hot: true }];
  for (const x of [0, L - p]) { for (const y of [0, W - p]) a.push(box(x, y, 0, p, p, H)); a.push(box(x, p, 0, p, W - 2 * p, p), box(x, p, H - p, p, W - 2 * p, p)); }
  for (const y of [0, W - p]) a.push(box(p, y, 0, L - 2 * p, p, p), box(p, y, H - p, L - 2 * p, p, p));
  const [x0, y0] = [7.5, 0.6]; a.push(box(x0, y0, 0, 1.2, 1.2, 0.14)); for (const i of [0, 1]) for (const j of [0, 1]) { const x = x0 + 0.3 + i * 0.6, y = y0 + 0.3 + j * 0.6, r = 0.29; a.push({ ...bar("z", [x, y, 0.14], 0.88, r, 24), thin: [0.32, 0.62, 0.85].map(h => range(25).map((k): P3 => [x + Math.cos((k / 24) * Math.PI * 2) * r, y + Math.sin((k / 24) * Math.PI * 2) * r, 0.14 + h])) }); }
  return a;
}
/** A refrigerated container of 40 feet. The machine that cools it closes the front. */
export function reefer(): Thing {
  const L = 12.19, H = 2.9, a = opened(L, H), circle = (y: number, z: number, r: number): P3[] => range(25).map((k): P3 => [L + 0.02, y + Math.cos((k / 24) * Math.PI * 2) * r, z + Math.sin((k / 24) * Math.PI * 2) * r]);
  range(8).forEach(i => [0.12, 1.24].forEach((y, r) => a.push(...pallet(0.25 + i * 1.3, y, 0.12, 2, r === 1 && i > 4, 1.2, 1.05))));
  a.push(box(L - 0.75, 0, 0.12, 0.7, W, H - 0.24)); a.push({ faces: [], thin: [circle(0.72, 2.2, 0.36), circle(1.72, 2.2, 0.36), circle(0.72, 2.2, 0.08), circle(1.72, 2.2, 0.08), [[L + 0.02, 0.1, 1.62], [L + 0.02, W - 0.1, 1.62]], [[L + 0.02, 0.2, 0.3], [L + 0.02, 1.3, 0.3], [L + 0.02, 1.3, 1.4], [L + 0.02, 0.2, 1.4], [L + 0.02, 0.2, 0.3]], ...range(5).map((i): P3[] => [[L + 0.02, 0.3, 0.5 + i * 0.18], [L + 0.02, 1.2, 0.5 + i * 0.18]]), [[L + 0.02, 1.55, 0.9], [L + 0.02, 2.2, 0.9], [L + 0.02, 2.2, 1.35], [L + 0.02, 1.55, 1.35], [L + 0.02, 1.55, 0.9]]] });
  return a;
}
/** Two containers for the hold of an aircraft, with the corner cut off that follows its round side. */
export function hold(): Thing {
  const one = (x: number, hot: boolean): Thing => {
    const D = 1.53, F = (k: number): P3[] => ([[0, 0], [1.56, 0], [2.01, 0.52], [2.01, 1.63], [0, 1.63]] as [number, number][]).map(([y, z]) => [x + k, y, z + 0.1]);
    const s = loft([F(0), F(D)]); s.thin = [...range(6).map((i): P3[] => [[x + 0.15 + i * 0.246, 2.01, 0.72], [x + 0.15 + i * 0.246, 2.01, 1.63]]), [[x + D, 0.15, 0.25], [x + D, 1.5, 0.25], [x + D, 1.86, 0.7], [x + D, 1.86, 1.58], [x + D, 0.15, 1.58], [x + D, 0.15, 0.25]], [[x + D, 1, 0.25], [x + D, 1, 1.58]], ...[0.55, 0.95, 1.3].map((z): P3[] => [[x + D, 0.15, z], [x + D, z > 0.6 ? 1.86 : 1.72, z]])];
    return [box(x, 0, 0, D, 1.56, 0.1), { ...s, hot }];
  };
  return [...one(0, false), ...one(1.75, true)];
}
/** The truck without its container. */
export const empty = (): Thing => truck().filter((_, i) => i !== 2);
