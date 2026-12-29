/** Makes the blueprint drawings of the pages from src/lib/draw/solids.ts: node scripts/draw.mjs [name ...]
    It looks from one corner, at the same angle for every drawing, and leaves out each line that something stands in front of. The result is src/content/drawings.json. Add `--look` for a page with all of them in test-results. */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { across, box, container, crane, factory, frame, gate, hall, lifter, move, pallet, plane, racks, ship, truck } from "../src/lib/draw/solids.ts";
import { empty, hold, machine, reefer, steel, tank } from "../src/lib/draw/goods.ts";

const C = Math.cos(Math.PI / 6), S = 0.5, flat = ([x, y, z]) => [(x - y) * C, (x + y) * S - z, (x + y + z)];
const load = [[4, 4, 5, 5, 4, 4, 3], [5, 5, 5, 5, 5, 4, 4], [5, 5, 4, 5, 5, 5, 4], [4, 5, 5, 5, 4, 4, 3], [4, 4, 5, 4, 4, 4, 3], [3, 4, 4, 4, 3, 3, 2], [2, 3, 3, 3, 2, 2, 1]];
const stack = (x, y, rows) => rows.flatMap((n, r) => Array.from({ length: n }, (_, k) => container(x, y + r * 2.8, k * 2.6)));
const ground = lines => [{ faces: [], thin: lines }];
/** Each drawing: what stands in it, and the sizes that are written next to it as [from, to, metres, which side]. */
const THINGS = {
  truck: { is: truck(true), sizes: [[[0.5, 3.6, 0], [16.5, 3.6, 0], 16.5], [[-1.1, 2.42, 0], [-1.1, 2.42, 4], 4]] },
  ship: { is: ship(128, 20, load, [3, 6, 2]), sizes: [] },
  plane: { is: [...plane(), ...move(pallet(0, 0, 0, 2.2, true, 3.18, 2.44), 45.2, 12, 0), ...move(pallet(0, 0, 0, 2, false, 3.18, 2.44), 45.2, 17, 0), ...move(pallet(0, 0, 0, 2.3, false, 3.18, 2.44), 45.2, 22, 0)], sizes: [] },
  container: { is: open(), sizes: [[[0, 3.7, 0], [12.19, 3.7, 0], 12.19], [[-0.9, 0, 2.59], [-0.9, 2.44, 2.59], 2.44, -1], [[-0.55, 3, 0], [-0.55, 3, 2.59], 2.59]] },
  hall: { is: [...hall(56, 26, 9.5, 8, 5), ...[0, 2, 6].flatMap(i => move(truck(), i * 7 + 4.72, 26.6, 0, Math.PI / 2)), ...ground([[[-2, 58, 0], [62, 58, 0]], [[-2, 66, 0], [62, 66, 0]]])], sizes: [] },
  racks: { is: [...racks(5, 2), ...ground([[[-1, 6.6, 0], [15, 6.6, 0]], [[-1, 9, 0], [15, 9, 0]]])], sizes: [] },
  gate: { is: [...gate(), ...move(truck(true), 15.5, 7, 0), ...move(truck(), -21, 7, 0), ...move(truck(), -4, 12.4, 0), ...ground([[[-24, 0, 0], [36, 0, 0]], [[-24, 17.6, 0], [36, 17.6, 0]], ...[5.9, 11.3].flatMap(y => [[[-24, y, 0], [-3, y, 0]], [[14, y, 0], [36, y, 0]]])])], sizes: [] },
  factory: { is: [...factory(), ...move(truck(true), 20, 38, 0), ...ground([[[-14, 36, 0], [66, 36, 0]], [[-14, 44, 0], [66, 44, 0]]])], sizes: [] },
  frame: { is: [...frame(), ...move(lifter(), 50, 6, 0), { ...box(43.75, 1, 14.5, 0.42, 12, 0.6), hot: true }, ...ground([[[44, 7, 25], [44, 1.4, 15.1]], [[44, 7, 25], [44, 12.6, 15.1]], ...[4, 5].map(i => [[i * 8, 0, 0], [i * 8, 24, 0]]), [[0, 24.6, 0], [41, 24.6, 0]]])], sizes: [] },
  pallet: { is: [...pallet(0, 0, 0, 0.9, false, 1.2, 0.8, true), box(0, 0, 1.044, 0.6, 0.8, 0.3, [[[0, 0.8, 1.044], [0, 0.8, 1.344]]]), box(0.6, 0, 1.044, 0.6, 0.4, 0.3), { ...box(0.6, 0.4, 1.044, 0.6, 0.4, 0.3), hot: true }], sizes: [[[0, 1.08, 0], [1.2, 1.08, 0], 1.2], [[1.48, 0, 0], [1.48, 0.8, 0], 0.8], [[-0.12, 0.9, 0], [-0.12, 0.9, 1.344], 1.34]] },
  port: { is: port(), sizes: [] },
  machine: { is: machine(), sizes: [[[0, 3.1, 0], [6.06, 3.1, 0], 6.06]] },
  steel: { is: steel(), sizes: [[[0, 3.4, 0], [12.19, 3.4, 0], 12.19]] },
  tank: { is: tank(), sizes: [[[0, 3.2, 0], [6.06, 3.2, 0], 6.06]] },
  reefer: { is: reefer(), sizes: [[[0, 3.6, 0], [12.19, 3.6, 0], 12.19]] },
  hold: { is: hold(), sizes: [[[-0.2, 2.01, 0.1], [-0.2, 2.01, 1.73], 1.63]] },
  empty: { is: empty(), sizes: [] },
};
/** The near side of this container is left out, so that the load can be seen. */
function open() {
  const L = 12.19, W = 2.44, H = 2.59, a = [box(0, 0, 0, L, W, 0.12), box(0, -0.06, 0, L, 0.06, H, Array.from({ length: 36 }, (_, i) => [[(L * (i + 0.5)) / 36, 0, 0.2], [(L * (i + 0.5)) / 36, 0, H - 0.15]])), box(-0.06, -0.06, 0, 0.06, W + 0.06, H)];
  for (let i = 0; i < 9; i++) for (let r = 0; r < 2; r++) if (i < 8 || r) a.push(...pallet(0.2 + i * 1.3, 0.2 + r * 1.06, 0.12, r ? [1.5, 1.7, 1.3, 1.7, 1.5, 1.2, 1.6, 1.4, 1.5][i] : 1.7, i === 6 && r === 1, 1.2, 0.98));
  const p = 0.09; for (const x of [0, L - p]) a.push(box(x, W - p, 0.12, p, p, H - 0.24)); a.push(box(0, W - p, H - 0.12, L, p, 0.12), box(L - p, 0, H - 0.12, p, W, 0.12), box(L - p, 0, 0, p, p, H));
  const d = [[L, W], [L + 0.95, W + 0.68], [L + 0.92, W + 0.73], [L - 0.03, W + 0.05]]; a.push({ faces: [d.map(q => [...q, H]), ...d.map((q, i) => { const n = d[(i + 1) % 4]; return [[...q, 0], [...n, 0], [...n, H], [...q, H]]; })], thin: [0.3, 0.7].map(k => [[L + 0.95 * k, W + 0.68 * k, 0.1], [L + 0.95 * k, W + 0.68 * k, H - 0.1]]) }); return a;
}
function port() {
  const a = [], yard = [[3, 2, 3, 4], [4, 3, 2, 3], [2, 4, 3, 3], [3, 3, 4, 2]];
  a.push(...move(ship(128, 20, load, null), -13, -72, 0, Math.PI / 2)); for (const [y, l] of [[-46, null], [-4, 25]]) a.push(...move(crane(30, 17, 16, 38, l), 3, y, 0));
  yard.forEach((r, i) => a.push(...stack(38 + i * 13.4, -50, r), ...stack(38 + i * 13.4, -30, yard[(i + 2) % 4]))); a.push(...move(truck(), 46, -9, 0), ...move(truck(), 74, -9, 0), ...move(hall(49, 22, 9, 7), 42, 8, 0));
  a.push(...ground([[[0.4, -76, 0], [0.4, 46, 0]], [[31, -76, 0], [31, 46, 0]], [[33, -12, 0], [100, -12, 0]], [[33, -4, 0], [100, -4, 0]], ...Array.from({ length: 11 }, (_, i) => [[34 + i * 6, -8, 0], [37 + i * 6, -8, 0]])])); return a;
}

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => { const l = Math.hypot(...a) || 1; return a.map(x => x / l); };
/** The normal of a face, also when it is not quite flat. */
const normal = f => { const n = [0, 0, 0]; f.forEach((p, i) => { const q = f[(i + 1) % f.length]; n[0] += (p[1] - q[1]) * (p[2] + q[2]); n[1] += (p[2] - q[2]) * (p[0] + q[0]); n[2] += (p[0] - q[0]) * (p[1] + q[1]); }); return unit(n); };
function draw({ is, sizes }) {
  const front = [], tris = [], edges = new Map(), fills = [], thin = [], key = p => p.map(x => Math.round(x * 500)).join();
  is.forEach((s, id) => {
    for (const f of s.faces) {
      const n = normal(f), near = n[0] + n[1] + n[2] > 1e-6, p = f.map(flat); if (near) (s.hot ? fills : front).push(p);
      for (let i = 1; i < p.length - 1; i++) tris.push([p[0], p[i], p[i + 1]]);
      f.forEach((a, i) => { const b = f[(i + 1) % f.length], ka = key(a), kb = key(b); if (ka === kb) return; const k = `${id}:${ka < kb ? ka + "|" + kb : kb + "|" + ka}`; (edges.get(k) ?? edges.set(k, { a, b, on: [], hot: s.hot }).get(k)).on.push({ n, near }); });
    }
    for (const l of s.thin) for (let i = 0; i < l.length - 1; i++) thin.push({ a: l[i], b: l[i + 1], hot: s.hot });
  });
  // What stands in front of the yellow thing gets the colour of the paper again.
  const over = (f, [x, y]) => { for (let i = 1; i < f.length - 1; i++) { const [a, b, c] = [f[0], f[i], f[i + 1]], d = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]); if (Math.abs(d) < 1e-9) continue; const u = ((x - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (y - a[1])) / d, v = ((b[0] - a[0]) * (y - a[1]) - (x - a[0]) * (b[1] - a[1])) / d; if (u >= 0 && v >= 0 && u + v <= 1) return a[2] + u * (b[2] - a[2]) + v * (c[2] - a[2]); } return null; };
  const cover = new Set(); for (const f of fills) { const xs = f.map(p => p[0]), ys = f.map(p => p[1]), lo = [Math.min(...xs), Math.min(...ys)], hi = [Math.max(...xs), Math.max(...ys)], q = Math.max(hi[0] - lo[0], hi[1] - lo[1]) / 60; for (let x = lo[0] + q / 2; x < hi[0]; x += q) for (let y = lo[1] + q / 2; y < hi[1]; y += q) { const z = over(f, [x, y]); if (z !== null) for (const g of front) if (!cover.has(g)) { const w = over(g, [x, y]); if (w !== null && w > z + 0.01) cover.add(g); } } }
  const sharp = [...edges.values()].filter(({ on }) => on.some(x => x.near) && (on.length < 2 || !on.every(x => x.near) || on[0].n[0] * on[1].n[0] + on[0].n[1] * on[1].n[1] + on[0].n[2] * on[1].n[2] < 0.86));
  // Which triangles lie over a small square of the paper.
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const t of tris) for (const p of t) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); }
  const N = 90, cell = Math.max(x1 - x0, y1 - y0) / N + 1e-6, net = new Map(), size = Math.max(x1 - x0, y1 - y0);
  for (const t of tris) { const [a, b, c] = t, d = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]); if (Math.abs(d) < 1e-9) continue; t.d = d; const xs = t.map(p => p[0]), ys = t.map(p => p[1]); for (let i = Math.floor((Math.min(...xs) - x0) / cell); i <= Math.floor((Math.max(...xs) - x0) / cell); i++) for (let j = Math.floor((Math.min(...ys) - y0) / cell); j <= Math.floor((Math.max(...ys) - y0) / cell); j++) { const k = i * 1000 + j; (net.get(k) ?? net.set(k, []).get(k)).push(t); } }
  const eps = size * 0.0011, hidden = ([x, y, z]) => { for (const t of net.get(Math.floor((x - x0) / cell) * 1000 + Math.floor((y - y0) / cell)) ?? []) { const [a, b, c] = t, u = ((x - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (y - a[1])) / t.d, v = ((b[0] - a[0]) * (y - a[1]) - (x - a[0]) * (b[1] - a[1])) / t.d; if (u > 0.0005 && v > 0.0005 && u + v < 0.9995 && a[2] + u * (b[2] - a[2]) + v * (c[2] - a[2]) > z + eps * 2.2) return true; } return false; };
  const seen = new Set(), scale = 1000 / size, step = size / 700, out = { l: [], t: [], hl: [], ht: [] };
  const trace = (list, to) => { for (const { a, b, hot } of list) {
    const p = flat(a), q = flat(b), long = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(2, Math.ceil(long / step)); if (long < size * 0.0004) continue; const at = i => p.map((v, k) => v + ((q[k] - v) * i) / n); let from = null;
    const close = i => { if (from === null) return; const s = at(from), e = at(i), id = [s, e].map(v => v.slice(0, 2).map(w => Math.round(w * scale)).join()).sort().join("|"); from = null; if (Math.hypot(e[0] - s[0], e[1] - s[1]) < size * 0.0004 || seen.has(id)) return; seen.add(id); out[(hot ? "h" : "") + to].push([s, e]); };
    for (let i = 0; i <= n; i++) { const m = at(Math.min(n - 0.02, Math.max(0.02, i))); if (hidden(m)) close(i - 1 < 0 ? 0 : i - 0.5); else if (from === null) from = i ? i - 0.5 : 0; } close(n);
  } };
  trace(sharp, "l"); trace(thin, "t");
  // The sizes, with arrows on both ends.
  const marks = [], k = size * 0.012; for (const [a, b, m, side = 1] of sizes) { const p = flat(a), q = flat(b), l = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], n = [-u[1], u[0]], head = (o, s) => [[o[0] + s * u[0] * k + n[0] * k * 0.36, o[1] + s * u[1] * k + n[1] * k * 0.36], o, [o[0] + s * u[0] * k - n[0] * k * 0.36, o[1] + s * u[1] * k - n[1] * k * 0.36]]; let turn = (Math.atan2(u[1], u[0]) * 180) / Math.PI; if (turn > 90 || turn <= -90) turn += 180; marks.push({ lines: [[p, q], head(p, 1), head(q, -1)], at: [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], turn, m, side }); }
  const all = [...out.l, ...out.t, ...out.hl, ...marks.flatMap(m => m.lines)].flat(), X0 = Math.min(...all.map(p => p[0])), Y0 = Math.min(...all.map(p => p[1])), X1 = Math.max(...all.map(p => p[0])), Y1 = Math.max(...all.map(p => p[1])), pad = size * 0.025;
  const num = v => String(Math.round(v * 10) / 10), pt = p => `${num((p[0] - X0 + pad) * scale)} ${num((p[1] - Y0 + pad) * scale)}`;
  // Lines that meet are written as one line, which keeps the file small and the corners clean.
  const path = segs => { const at = new Map(), k2 = p => pt(p); segs.forEach((s, i) => s.forEach(p => { const k = k2(p); (at.get(k) ?? at.set(k, []).get(k)).push(i); })); const used = new Set(); let d = ""; const next = (k, not) => (at.get(k) ?? []).find(i => !used.has(i) && i !== not); segs.forEach((s, i) => { if (used.has(i)) return; used.add(i); const chain = [k2(s[0]), k2(s[1])]; for (let j; (j = next(chain.at(-1), i)) !== undefined; ) { used.add(j); const [a, b] = segs[j].map(k2); chain.push(a === chain.at(-1) ? b : a); } d += `M${chain.join("L")}`; }); return d; };
  return { size: [Math.round((X1 - X0 + 2 * pad) * scale), Math.round((Y1 - Y0 + 2 * pad) * scale)], fill: fills.map(f => `M${f.map(pt).join("L")}Z`).join(""), cover: [...cover].map(f => `M${f.map(pt).join("L")}Z`).join(""), line: path(out.l), thin: path(out.t), hotLine: path(out.hl), hotThin: path(out.ht), marks: marks.map(m => ({ d: m.lines.map(l => `M${l.map(pt).join("L")}`).join(""), x: Number(num((m.at[0] - X0 + pad) * scale)), y: Number(num((m.at[1] - Y0 + pad) * scale)), turn: Math.round(m.turn * 10) / 10, m: m.m, side: m.side })) };
}
const file = "src/content/drawings.json", args = process.argv.slice(2), names = args.filter(a => !a.startsWith("--")), made = names.length && existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
for (const n of names.length ? names : Object.keys(THINGS)) { made[n] = draw(THINGS[n]); console.log(n, made[n].size.join(" x "), `${Math.round(JSON.stringify(made[n]).length / 1024)} KB`); }
writeFileSync(file, `{\n${Object.entries(made).map(([n, d]) => `${JSON.stringify(n)}: ${JSON.stringify(d)}`).join(",\n")}\n}\n`);
if (args.includes("--look")) { mkdirSync("test-results", { recursive: true }); const p = (c, d) => `<path class="${c}" d="${d}"/>`; writeFileSync("test-results/drawings.html", `<style>body{margin:0;background:#00251f;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;grid-auto-rows:max-content}svg{width:100%;background:#00332b}path{fill:none;stroke:#8fe0c8;stroke-width:1.2;vector-effect:non-scaling-stroke}.t{stroke-width:.7;opacity:.6}.f{fill:#ffe600;stroke:none}.c{fill:#00332b;stroke:none}.h{stroke:#0b2320}.m{stroke:#fff}text{fill:#fff;font:22px sans-serif}</style>${Object.values(made).map(d => `<svg viewBox="0 0 ${d.size.join(" ")}">${p("f", d.fill) + p("c", d.cover) + p("t", d.thin) + p("", d.line) + p("h t", d.hotThin) + p("h", d.hotLine) + d.marks.map(m => p("m", m.d) + `<text text-anchor="middle" transform="translate(${m.x} ${m.y}) rotate(${m.turn})" y="${m.side > 0 ? 28 : -10}">${m.m.toFixed(2)} m</text>`).join("")}</svg>`).join("")}`); }
