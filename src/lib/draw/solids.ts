/** The things that SendCargo draws as a blueprint, in metres: x to the front, y to the side, z up.
    A thing is a list of flat faces and a few thin lines on them. Two readers use it: scripts/draw.mjs makes the drawings in the pages, src/lib/scenes/network.ts builds the 3D plan on the home page. */
export type P3 = [number, number, number];
export interface Solid { faces: P3[][]; thin: P3[][]; /** The one thing in a drawing that is ready: it is filled with yellow. */ hot?: boolean }
export type Thing = Solid[];

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
export const move = (t: Thing, dx: number, dy: number, dz = 0, turn = 0, size = 1): Thing => {
  const c = Math.cos(turn), s = Math.sin(turn), f = ([x, y, z]: P3): P3 => [(x * c - y * s) * size + dx, (x * s + y * c) * size + dy, z * size + dz];
  return t.map(q => ({ ...q, faces: q.faces.map(p => p.map(f)), thin: q.thin.map(p => p.map(f)) }));
};
/** A flat shape that is pulled up. The points go round against the clock, seen from above. */
export const rise = (base: [number, number][], z: number, h: number, thin: P3[][] = []): Solid => ({
  faces: [base.map(([x, y]): P3 => [x, y, z + h]), [...base].reverse().map(([x, y]): P3 => [x, y, z]), ...base.map(([x, y], i): P3[] => { const [a, b] = base[(i + 1) % base.length]; return [[x, y, z], [a, b, z], [a, b, z + h], [x, y, z + h]]; })], thin,
});
export const box = (x: number, y: number, z: number, l: number, w: number, h: number, thin: P3[][] = []): Solid => rise([[x, y], [x + l, y], [x + l, y + w], [x, y + w]], z, h, thin);
/** A skin over rings of points, such as a hull or a fuselage. */
export function loft(rings: P3[][], thin: number[] = []): Solid {
  const n = rings[0].length, faces: P3[][] = [[...rings[0]].reverse(), rings.at(-1)!];
  for (let i = 0; i < rings.length - 1; i++) for (const k of range(n)) { const q = (k + 1) % n; faces.push([rings[i][k], rings[i][q], rings[i + 1][q], rings[i + 1][k]]); }
  return { faces, thin: thin.map(i => [...rings[i], rings[i][0]]) };
}
/** A round bar along x, y or z. */
export function bar(axis: "x" | "y" | "z", at: P3, long: number, r: number, n = 20, r2 = r): Solid {
  const ring = (d: number, q: number) => range(n).map((k): P3 => { const a = (k / n) * Math.PI * 2, u = Math.cos(a) * q, v = Math.sin(a) * q; return axis === "x" ? [at[0] + d, at[1] + u, at[2] + v] : axis === "y" ? [at[0] + v, at[1] + d, at[2] + u] : [at[0] + u, at[1] + v, at[2] + d]; });
  return loft([ring(0, r), ring(long, r2)]);
}

/* ---- goods ---- */
const W = 2.44, H = 2.59;
/** A container on its floor. The long side lies along x, the doors are in front. */
export function container(x: number, y: number, z: number, L = 12.19, hot = false, ribs = true): Solid {
  const n = Math.round(L * 1.5), thin: P3[][] = [];
  if (ribs) for (const i of range(n)) { const q = x + (L * (i + 0.5)) / n; thin.push([[q, y + W, z + 0.22], [q, y + W, z + H - 0.2]]); }
  if (ribs) for (const k of [0.17, 0.36, 0.5, 0.64, 0.83]) thin.push([[x + L, y + W * k, z + 0.1], [x + L, y + W * k, z + H - 0.1]]);
  return { ...box(x, y, z, L, W, H, thin), hot };
}
/** The same container across, with its long side along y. */
export const across = (x: number, y: number, z: number, L = 12.19, hot = false, ribs = true): Solid => {
  const thin: P3[][] = []; if (ribs) { const n = Math.round(L * 1.5); for (const i of range(n)) { const q = y + (L * (i + 0.5)) / n; thin.push([[x + W, q, z + 0.22], [x + W, q, z + H - 0.2]]); } for (const k of [0.17, 0.36, 0.5, 0.64, 0.83]) thin.push([[x + W * k, y + L, z + 0.1], [x + W * k, y + L, z + H - 0.1]]); }
  return { ...box(x, y, z, W, L, H, thin), hot };
};
/** A Euro pallet with cartons: 1.2 by 0.8 metre. */
export function pallet(x: number, y: number, z: number, high: number, hot = false, l = 1.2, w = 0.8, fine = false): Thing {
  const wood = [0, 1, 2].map(i => box(x, y + (i * (w - 0.1)) / 2, z, l, 0.1, 0.022)), blocks = [0, 1, 2].flatMap(i => [0, 1, 2].map(j => box(x + (j * (l - 0.145)) / 2, y + (i * (w - 0.1)) / 2, z + 0.022, 0.145, 0.1, 0.078)));
  const thin: P3[][] = [], b = z + 0.144, X = x + l, Y = y + w, rows = Math.max(1, Math.round(high / 0.3));
  for (const i of range(rows - 1)) { const q = b + ((i + 1) * high) / rows; thin.push([[X, y, q], [X, Y, q], [x, Y, q]]); }
  for (const i of range(rows)) { const a = b + (i * high) / rows, c = a + high / rows, s = i % 2 ? [0.25, 0.75] : [0.5]; for (const k of s) thin.push([[x + l * k, Y, a], [x + l * k, Y, c]], [[X, y + w * k, a], [X, y + w * k, c]]); }
  return [...(fine ? [...wood, ...blocks] : [box(x, y, z, l, w, 0.122)]), box(x, y, z + 0.122, l, w, 0.022), { ...box(x, y, b, l, w, high, thin), hot }];
}

/* ---- what carries them ---- */
const wheel = (x: number, y: number, r = 0.5, w = 0.36): Thing => { const ring: P3[] = range(21).map(k => { const a = (k / 20) * Math.PI * 2; return [x + Math.cos(a) * r * 0.55, y + w, r + Math.sin(a) * r * 0.55]; }); return [{ ...bar("y", [x, y, r], w, r, 24), thin: [ring] }]; };
/** A tractor with a trailer for one container: 16.5 metres long and 4 metres high. It drives to the front. */
export function truck(hot = false): Thing {
  const all: Thing = [box(0.1, 0.35, 0.95, 13.4, 1.75, 0.22), box(0.1, 0.1, 1.17, 13, 2.25, 0.14), container(0.5, 0, 1.31, 12.19, hot)];
  for (const x of [1.7, 3.0, 4.3]) for (const y of [2.06, 0.02]) all.push(...wheel(x, y));
  all.push(box(6.2, 2.15, 0.45, 3.4, 0.12, 0.6), box(10.6, 0.5, 0.6, 5, 1.45, 0.34)); for (const x of [11.6, 15.3]) for (const y of [2.06, 0.02]) all.push(...wheel(x, y));
  // The cab: a sloped front with a windscreen, a door and a step.
  const side: [number, number][] = [[13.75, 0.75], [16.5, 0.75], [16.5, 1.75], [16.12, 3.55], [15.7, 3.86], [13.75, 3.86]], a = 0.02, b = 2.42, F = (y: number) => side.map(([x, z]): P3 => [x, y, z]);
  const cab = loft([F(a), F(b)].map(r => r.reverse())); cab.thin = [[[14.75, b, 0.9], [14.75, b, 3.45], [15.95, b, 3.45], [16.3, b, 1.95], [16.3, b, 0.9]], [[14.95, b, 2.05], [14.95, b, 3.25], [15.82, b, 3.25], [16.12, b, 2.05], [14.95, b, 2.05]], ...[[[16.44, a + 0.12, 2.05], [16.44, b - 0.12, 2.05], [16.17, b - 0.12, 3.35], [16.17, a + 0.12, 3.35], [16.44, a + 0.12, 2.05]]] as P3[][], ...[0.95, 1.15, 1.35, 1.55].map((z): P3[] => [[16.5, 0.45, z], [16.5, 2, z]]), [[16.5, 0.1, 1], [16.5, 0.38, 1], [16.5, 0.38, 1.25], [16.5, 0.1, 1.25], [16.5, 0.1, 1]], [[16.5, 2.07, 1], [16.5, 2.35, 1], [16.5, 2.35, 1.25], [16.5, 2.07, 1.25], [16.5, 2.07, 1]]];
  return [...all, cab];
}
/** A ship for containers. The bow is in front, on x. */
export function ship(long = 128, wide = 20, load: number[][] = [], hot: [number, number, number] | null = null, ribs = true): Thing {
  const h = 9, w = wide / 2, sheer = (k: number) => h + Math.max(0, k - 0.8) * 14, plan = (k: number, z: number) => { const nose = 1 - (1 - z) * 0.05; return k < 0.06 ? w * (0.82 + 3 * k) : k < 0.74 ? w : w * Math.sqrt(Math.max(0, 1 - ((k - 0.74) / (0.26 * nose)) ** 2.1)); };
  const ks = [0, 0.03, 0.06, 0.3, 0.55, 0.74, 0.8, 0.85, 0.89, 0.925, 0.955, 0.975, 0.99], ring = (k: number): P3[] => { const x = k * long, up = sheer(k), t = Math.max(0.12, plan(k, 1)), b = Math.max(0.1, plan(Math.min(k + (k > 0.74 ? 0.035 : 0), 0.99), 0.4) * 0.94); return [[x, -t, up], [x, -b, 0], [x, b, 0], [x, t, up]]; };
  const hull = loft(ks.map(ring)); hull.thin = [ks.map((k): P3 => { const [, , b, t] = ring(k), q = 0.42; return [k * long, b[1] + (t[1] - b[1]) * q, t[2] * q]; }), ks.map((k): P3 => { const t = ring(k)[3]; return [k * long, t[1], t[2] - 1]; })];
  const x0 = 3, house: Thing = [box(x0, -w + 1.4, h, 10, wide - 2.8, 15, [...range(4).map((i): P3[] => [[x0, w - 1.4, h + 3 + i * 3], [x0 + 10, w - 1.4, h + 3 + i * 3]]), ...range(4).map((i): P3[] => [[x0 + 10, -w + 1.4, h + 3 + i * 3], [x0 + 10, w - 1.4, h + 3 + i * 3]])]), box(x0 - 0.4, -w - 0.4, h + 15, 10.8, wide + 0.8, 3, [[[x0 + 10.4, -w + 0.4, h + 16.6], [x0 + 10.4, w - 0.4, h + 16.6]], ...range(8).map((i): P3[] => [[x0 + 10.4, -w + 0.4 + (i * (wide - 0.8)) / 7, h + 16.6], [x0 + 10.4, -w + 0.4 + (i * (wide - 0.8)) / 7, h + 17.6]]), [[x0 + 10.4, -w + 0.4, h + 17.6], [x0 + 10.4, w - 0.4, h + 17.6]]]), box(x0 + 1, -2.6, h + 18, 5, 5.2, 5.4), bar("z", [x0 + 8.6, 0, h + 18], 7, 0.22, 8)];
  const boxes: Solid[] = []; load.forEach((row, b) => row.forEach((n, c) => { for (const k of range(n)) boxes.push(container(16.5 + b * 12.95, -((row.length * 2.56) / 2) + c * 2.56, h + 0.5 + k * 2.62, 12.19, !!hot && hot[0] === b && hot[1] === c && hot[2] === k, ribs)); }));
  return [hull, ...house, ...boxes];
}
/** A crane on a quay. It reaches over the water at -x. */
export function crane(high = 30, wide = 17, deep = 16, arm = 36, lift: number | null = null): Thing {
  const a: Thing = [], q = 1.3, up = high; for (const x of [0, wide]) for (const y of [0, deep]) a.push(box(x, y, 0, q, q, up), box(x - 0.8, y - 1.4, 0, q + 1.6, q + 2.8, 0.9));
  a.push(...[0, deep].map(y => box(q, y + 0.2, up * 0.44, wide - q, 0.9, 1.1)), box(0, q, up - 1.6, q, deep - q, 1.6), box(wide, q, up - 1.6, q, deep - q, 1.6), ...[0, wide].map(x => box(x, 0, up, q, deep + q, 1.4)));
  const g = up + 1.4, m = deep / 2; for (const y of [m - 2.2, m + 2.2]) a.push(box(-arm, y, g, arm + wide + 14, 1, 1.7)); for (const x of [-arm, -arm * 0.5, wide + 13]) a.push(box(x, m - 1.2, g + 0.3, 1, 3.4, 1));
  a.push(box(wide + 3, m - 2.6, g + 1.7, 8, 6.6, 3.8)); for (const y of [m - 1.9, m + 2.5]) a.push(box(0.2, y, g + 1.7, 0.8, 0.8, 13)); a.push(box(0.2, m - 1.9, g + 14.7, 0.8, 5.2, 0.8));
  const stay = (y: number): P3[][] => [[[0.6, y, g + 15.4], [-arm + 2, y, g + 1.7]], [[0.6, y, g + 15.4], [-arm * 0.45, y, g + 1.7]], [[0.6, y, g + 15.4], [wide + 13, y, g + 1.7]]]; a.push({ faces: [], thin: [...stay(m - 1.5), ...stay(m + 2.9)] });
  if (lift !== null) { const x = -arm * 0.55, z = lift; a.push(box(x - 1.6, m - 1.6, g - 0.8, 3.2, 4.2, 0.8), across(x - 1.22, m - 5.6, z, 12.19, true), box(x - 1.1, m - 5.4, z + 2.8, 2.2, 11.8, 0.4), { faces: [], thin: [-1, 1].flatMap(s => [-4.6, 5.4].map((e): P3[] => [[x + s * 0.9, m + 0.5, g - 0.8], [x + s * 0.9, m + e, z + 3.2]])) }); }
  return a;
}
/** An aircraft for freight, with the nose on +x and its cargo door open to the side. */
export function plane(): Thing {
  const n = 28, r = 3.1, ring = (x: number, q: number, z: number): P3[] => range(n).map(k => { const a = (k / n) * Math.PI * 2; return [x, Math.cos(a) * r * q, z + Math.sin(a) * r * q * (q > 0.99 ? 1.08 : 1)]; });
  const body = loft([ring(0, 0.08, 7.4), ring(3, 0.3, 7), ring(9, 0.66, 6.3), ring(17, 0.96, 5.4), ring(20, 1, 5.2), ring(53, 1, 5.2), ring(57, 0.93, 5.05), ring(60, 0.76, 4.8), ring(62.2, 0.5, 4.5), ring(63.4, 0.22, 4.3), ring(63.7, 0.06, 4.25)], [4, 5]);
  const at = (x: number, a: number): P3 => [x, Math.cos(a) * r, 5.2 + Math.sin(a) * r * 1.08], door = (x0: number, x1: number, a0: number, a1: number): P3[] => { const up = range(7).map(i => a0 + ((a1 - a0) * i) / 6); return [...up.map(a => at(x0, a)), ...up.map(a => at(x1, a)).reverse(), at(x0, a0)]; };
  body.thin.push(door(45, 48.6, -0.05, 0.85), door(26, 28.6, -0.6, -0.12), [[60.4, 1.2, 6.05], [61.2, 0.9, 5.9], [61.2, 0, 6.15], [60.2, 0, 6.6], [60.4, 1.2, 6.05]], ...[24, 30, 36, 42, 50].map(x => range(15).map(i => at(x, -0.75 + (i * 2.4) / 14))));
  const slab = (p: [number, number][], z: number, t: number, rise1 = 0): Solid => { const y = p.map(q => q[1]), y0 = Math.min(...y), dy = Math.max(...y) - y0 || 1, up = (q: [number, number]) => z + (Math.abs(q[1]) - Math.min(...p.map(v => Math.abs(v[1])))) / dy * rise1; const top = p.map((q): P3 => [q[0], q[1], up(q) + t]), low = p.map((q): P3 => [q[0], q[1], up(q)]); return { faces: [top, [...low].reverse(), ...p.map((_, i): P3[] => { const j = (i + 1) % p.length; return [low[i], low[j], top[j], top[i]]; })], thin: [] }; };
  const wing: [number, number][] = [[41.5, 2.4], [26, 31], [22.4, 31], [24.6, 12], [25.6, 2.4]], tail: [number, number][] = [[9.6, 0.9], [3.6, 11], [0.8, 11], [2.6, 0.9]], flip = (p: [number, number][]) => p.map(([x, y]): [number, number] => [x, -y]).reverse();
  const right = slab([...wing], 3.8, 0.45, 2.6), flap: P3[][] = [[[27.4, 3, 4.3], [26.4, 12, 5.1], [24.3, 30, 6.75]], [[30.5, 12, 5.12], [24.9, 12, 5.12]]]; right.thin = flap;
  const engine = (x: number, y: number, z: number): Thing => [{ ...loft([0, 1.2, 4.2, 5.4].map((d, i) => range(20).map((k): P3 => { const a = (k / 20) * Math.PI * 2, q = [0.95, 1.32, 1.5, 1.38][i]; return [x + d, y + Math.cos(a) * q, z + Math.sin(a) * q]; })), [2]) }, box(x + 0.4, y - 0.18, z + 1.2, 4, 0.36, 1)];
  const fin = ([[9.5, 7.6], [2.2, 17.4], [-1, 17.4], [1.2, 7.6]] as [number, number][]).map(([x, z]) => [x, z] as const), F = (y: number) => fin.map(([x, z]): P3 => [x, y, z]);
  return [body, right, slab(flip(wing), 3.8, 0.45, 2.6), slab([...tail], 7.2, 0.3, 0.9), slab(flip(tail), 7.2, 0.3, 0.9), { ...loft([F(-0.22), F(0.22)].map(q => q.reverse())), thin: [[[3.6, 0.22, 8], [0.7, 0.22, 17.2]]] }, ...engine(32.6, 10.6, 2.6), ...engine(27.6, 20.4, 3.5), ...engine(32.6, -10.6, 2.6), ...engine(27.6, -20.4, 3.5)];
}

/* ---- buildings ---- */
/** A warehouse with doors for trucks on the long side, at +y. */
export function hall(l = 56, w = 26, h = 9.5, doors = 8, hot = -1): Thing {
  const thin: P3[][] = [[[0, w, h - 1], [l, w, h - 1]], [[l, 0, h - 1], [l, w, h - 1]], ...range(Math.floor(l / 7) - 1).map((i): P3[] => [[(i + 1) * 7, 0, h], [(i + 1) * 7, w, h]]), [[0, w / 2, h], [l, w / 2, h]]], a: Thing = [box(0, 0, 0, l, w, h, thin)], step = l / doors;
  for (const i of range(doors)) { const x = i * step + step / 2 - 1.7, d = box(x, w, 1.1, 3.4, 0.5, 3.6, [0.25, 0.5, 0.75].map((k): P3[] => [[x, w + 0.5, 1.1 + 3.6 * k], [x + 3.4, w + 0.5, 1.1 + 3.6 * k]])); d.hot = i === hot; a.push(d, box(x + 0.3, w + 0.5, 0.2, 0.4, 0.4, 0.8), box(x + 2.7, w + 0.5, 0.2, 0.4, 0.4, 0.8)); }
  for (const i of range(3)) a.push(box(9 + i * 16, w * 0.24, h, 4, 3, 1.5)); return a;
}
/** A factory: a hall with a saw-tooth roof, a tower and a loading door. */
export function factory(): Thing {
  const a: Thing = [], l = 48, w = 30, h = 8, n = 4, s = l / n; a.push(box(0, 0, 0, l, w, h, [[[l, 0, 1], [l, w, 1]], [[0, w, 1], [l, w, 1]]]));
  for (const i of range(n)) { const x = i * s, F = (y: number): P3[] => [[x, y, h], [x + s, y, h], [x + s, y, h + 5]]; const t = loft([F(0), F(w)].map(q => [...q].reverse())); t.thin = [...range(9).map((k): P3[] => [[x + s, (w * (k + 0.5)) / 9, h + 0.7], [x + s, (w * (k + 0.5)) / 9, h + 4.3]]), [[x + s, 0.8, h + 0.7], [x + s, w - 0.8, h + 0.7]], [[x + s, 0.8, h + 4.3], [x + s, w - 0.8, h + 4.3]]]; a.push(t); }
  a.push(box(l, 4, 0, 12, 18, 6, [[[l + 12, 6, 3.6], [l + 12, 20, 3.6]], [[l + 12, 6, 5], [l + 12, 20, 5]], ...range(8).map((k): P3[] => [[l + 12, 6 + k * 2, 3.6], [l + 12, 6 + k * 2, 5]])]), bar("z", [-6, 6, 0], 27, 1.5, 24, 1.1), bar("z", [-6, 12, 0], 22, 1.2, 24, 0.9), bar("z", [-7, 22, 0], 11, 3.2, 28), bar("x", [-6, 12, 9], 6, 0.5, 12));
  for (const i of range(5)) { const x = 5 + i * 9; a.push(box(x, w, 0, 4, 0.35, 4.6, [1, 2, 3].map((k): P3[] => [[x, w + 0.35, k * 1.15], [x + 4, w + 0.35, k * 1.15]]))); } return a;
}
/** The steel of a hall that is not finished yet. */
export function frame(): Thing {
  const a: Thing = [], w = 24, h = 9, n = 6, s = 8, t = 0.42; for (const i of range(n)) { const x = i * s; a.push(box(x, 0, 0, t, t, h), box(x, w - t, 0, t, t, h));
    if (i < 4) for (const m of [0, 1]) { const y0 = m ? w : 0, y1 = w / 2, top: P3[] = [[x, y0, h], [x, y1, h + 3.4], [x, y1, h + 4], [x, y0, h + 0.6]], far = top.map((p): P3 => [p[0] + t, p[1], p[2]]); a.push(loft(m ? [far, top] : [top, far])); } }
  for (const y of [0, w - t]) for (const i of range(3)) a.push(box(i * s + t, y, h - 0.4, s - t, t, 0.4)); for (const i of range(3)) for (const k of [0.33, 0.66, 1]) a.push(box(i * s + t, (w / 2) * k - 0.12, h + 3.4 * k + 0.55, s - t, 0.24, 0.24), ...(k < 1 ? [box(i * s + t, w - (w / 2) * k - 0.12, h + 3.4 * k + 0.55, s - t, 0.24, 0.24)] : []));
  a.push({ faces: [], thin: [[[t, w - t / 2, 0.2], [s, w - t / 2, h - 0.4]], [[s, w - t / 2, 0.2], [t, w - t / 2, h - 0.4]]] }); return a;
}
/** A mobile crane with a beam on its hook. */
export function lifter(): Thing {
  const a: Thing = [box(0, 0, 1, 13, 2.75, 1), box(10.6, 0.1, 2, 2.2, 2.5, 1.3), box(2.4, 0.2, 2, 5, 2.4, 1.8)]; for (const x of [1.3, 3, 8.2, 9.9]) for (const y of [-0.05, 2.4]) a.push(...wheel(x + 0.4, y, 0.62, 0.4));
  const from: P3 = [6.4, 0.9, 3.4], to: P3 = [-6, 0.9, 25], q = 0.5, p = (o: P3): P3[] => [[o[0], o[1], o[2]], [o[0] + q, o[1], o[2] + q * 0.5], [o[0] + q, o[1] + 0.9, o[2] + q * 0.5], [o[0], o[1] + 0.9, o[2]]]; a.push(loft([p(from), p(to)])); return a;
}
/** Racks with pallets: `n` bays long and four places high. One place is free, one is ready. */
export function racks(n = 5, rows = 2, hot: [number, number] = [3, 1], free: string[] = ["1,2", "4,3", "0,3"]): Thing {
  const a: Thing = [], bay = 2.8, up = 1.9, deep = 1.1, levels = 4; for (const r of range(rows)) { const y = r * 4.4; for (const i of range(n + 1)) for (const d of [0, deep - 0.1]) a.push(box(i * bay, y + d, 0, 0.1, 0.1, levels * up - 0.3));
    for (const i of range(n)) for (const k of range(levels)) { if (k) for (const d of [0, deep - 0.08]) a.push(box(i * bay + 0.1, y + d, k * up - 0.14, bay - 0.1, 0.08, 0.14)); for (const s of [0, 1]) if (!free.includes(`${i},${k}`) || r) { const h = [1.3, 1.1, 1.35, 0.9][(i * 3 + k * 5 + s * 2 + r) % 4], x = i * bay + 0.2 + s * 1.28; a.push(box(x, y - 0.05, k * up, 1.2, 1.2, 0.14), { ...box(x, y - 0.05, k * up + 0.14, 1.2, 1.2, h, [[[x, y + 1.15, k * up + 0.14 + h / 2], [x + 1.2, y + 1.15, k * up + 0.14 + h / 2]], [[x + 0.6, y + 1.15, k * up + 0.14], [x + 0.6, y + 1.15, k * up + 0.14 + h]]]), hot: r === rows - 1 && i === hot[0] && k === hot[1] && s === 0 }); } }
  } return a;
}
/** A customs gate: a roof over three lanes, with booths and barriers. */
export function gate(): Thing {
  const a: Thing = [], lane = 5.4, n = 3; a.push(box(0, 0, 6.2, 11, lane * n + 2, 1.1, [[[11, 0, 6.75], [11, lane * n + 2, 6.75]]]));
  for (const i of range(n + 1)) { const y = i * lane + 0.4; a.push(box(2, y, 0.2, 0.6, 0.6, 6), box(8.4, y, 0.2, 0.6, 0.6, 6), box(-1.5, y - 0.3, 0, 14, 1.5, 0.2)); if (i) a.push(box(4, y - 0.1, 0.2, 2.8, 1.1, 2.5, [[[4.2, y + 1, 1.3], [6.6, y + 1, 1.3], [6.6, y + 1, 2.3], [4.2, y + 1, 2.3], [4.2, y + 1, 1.3]], [[6.8, y + 0.1, 1.3], [6.8, y + 0.8, 1.3], [6.8, y + 0.8, 2.3], [6.8, y + 0.1, 2.3], [6.8, y + 0.1, 1.3]]])); a.push(box(11, y + 0.1, 0.2, 0.4, 0.4, 1)); }
  for (const i of [0, 1]) a.push({ ...box(11.1, i * lane + 0.9, 1, 0.2, lane - 0.7, 0.2) }); return a;
}
