/** The opening of the home page: the network as a blueprint in 3D. The map lies flat, with a factory, cranes, a ship, an aircraft and a warehouse on it, drawn from the same shapes as the drawings in the pages (src/lib/draw/solids.ts).
    One rule: a plan is a line, and what works is solid. So the way ahead is dotted, and turns yellow when the ship or the truck has done it. */
import { BufferGeometry, Color, EdgesGeometry, Float32BufferAttribute, Fog, Group, MathUtils, Mesh, MeshBasicMaterial, PerspectiveCamera, Scene, Vector2, Vector3, WebGLRenderer } from "three";
import { LineMaterial } from "three/addons/lines/LineMaterial.js";
import { LineSegments2 } from "three/addons/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/addons/lines/LineSegmentsGeometry.js";
import coast from "../../content/coast.json";
import map from "../../content/map.json";
import { container, crane, factory, hall, plane, ship, truck, type P3, type Thing } from "../draw/solids";

const PAPER = "#00261f", MINT = "#8fe0c8", YELLOW = "#ffe600", INK = "#06231e";
/** From the map to the scene: ten units of the map are one here. */
const put = (x: number, y: number, up = 0): P3 => [(x - 640) / 10, up, (y - 520) / 10];
const at = map.places as unknown as Record<string, [number, number]>;
/** The points of a line of the map, at equal distances. */
function points(d: string, every = 2): P3[] { const p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", d); const l = p.getTotalLength(), n = Math.max(2, Math.round(l / every)); return Array.from({ length: n + 1 }, (_, i) => { const q = p.getPointAtLength((l * i) / n); return put(q.x, q.y); }); }
const pairs = (line: P3[]) => line.slice(1).flatMap((p, i) => [...line[i], ...p]);
export interface Net { still(share: number): void; stop(): void }
/** The part of the screen that belongs to the map, as shares of its width and height, and the angle of the camera round and above. */
interface View { round: number; above: number; x: [number, number]; y: [number, number] }
const VIEWS: Record<"ltr" | "rtl" | "tall" | "tallRtl", View> = {
  ltr: { round: 15, above: 44, x: [0.42, 0.95], y: [0.2, 0.86] }, rtl: { round: 66, above: 44, x: [0.06, 0.56], y: [0.18, 0.8] },
  tall: { round: 18, above: 52, x: [0.05, 0.9], y: [0.13, 0.38] }, tallRtl: { round: 62, above: 52, x: [0.07, 0.94], y: [0.13, 0.38] },
};

export function network(root: HTMLElement, canvas: HTMLCanvasElement, rtl: boolean): Net | null {
  let gl: WebGLRenderer; try { gl = new WebGLRenderer({ canvas, antialias: true, powerPreference: "low-power", failIfMajorPerformanceCaveat: true }); } catch { return null; }
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, small = matchMedia("(max-width: 760px)"), scene = new Scene(), camera = new PerspectiveCamera(26, 1, 1, 400), size = new Vector2(1, 1), paints: LineMaterial[] = [];
  gl.setPixelRatio(Math.min(devicePixelRatio, 2)); scene.background = new Color(PAPER); scene.fog = new Fog(PAPER, 80, 190);
  const pen = (color: string, width: number, opacity = 1, more = {}) => { const m = new LineMaterial({ color, linewidth: width, transparent: opacity < 1, opacity, fog: true, ...more }); paints.push(m); return m; };
  const lines = (p: number[], m: LineMaterial, to: Group | Scene = scene) => { const l = new LineSegments2(new LineSegmentsGeometry().setPositions(p), m); if (m.dashed) l.computeLineDistances(); l.frustumCulled = false; to.add(l); return l; };
  const thick = small.matches ? 0.8 : 1;

  // The sheet: a net of small and large squares, and the coast.
  const net: number[] = [], wide: number[] = []; for (let i = -90; i <= 90; i += 3) { const to = i % 15 ? net : wide; to.push(-90, 0, i, 90, 0, i, i, 0, -90, i, 0, 90); }
  lines(net, pen(MINT, 1, 0.07)); lines(wide, pen(MINT, 1, 0.17)); lines((coast as number[][]).flatMap(r => pairs(Array.from({ length: r.length / 2 }, (_, i) => put(r[i * 2], r[i * 2 + 1], 0.02)))), pen(MINT, 1.35 * thick, 0.8));

  // The things on it. Their faces have the colour of the paper, so that they hide what stands behind them.
  const paper = new MeshBasicMaterial({ color: PAPER, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 2 }), load = new MeshBasicMaterial({ color: YELLOW, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 2 }), edge = pen("#a5ead6", 1.25 * thick), fine = pen(MINT, 0.8, 0.5), dark = pen(INK, 1);
  function build(thing: Thing, thins = true): Group {
    const g = new Group(), faces: Record<"on" | "off", number[]> = { on: [], off: [] }, sharp: Record<"on" | "off", number[]> = { on: [], off: [] }, thin: number[] = [], v = ([x, y, z]: P3): P3 => [x, z, y];
    for (const s of thing) {
      const own: number[] = []; for (const f of s.faces) { const p = f.map(v); for (let i = 1; i < p.length - 1; i++) own.push(...p[0], ...p[i + 1], ...p[i]); } const to = s.hot ? "on" : "off";
      if (own.length) { const b = new BufferGeometry(); b.setAttribute("position", new Float32BufferAttribute(own, 3)); const e = new EdgesGeometry(b, 30); sharp[to].push(...(e.attributes.position.array as unknown as number[])); faces[to].push(...own); b.dispose(); e.dispose(); }
      if (thins || !s.faces.length) for (const t of s.thin) thin.push(...pairs(t.map(v)));
    }
    for (const k of ["on", "off"] as const) if (faces[k].length) { const b = new BufferGeometry(); b.setAttribute("position", new Float32BufferAttribute(faces[k], 3)); const m = new Mesh(b, k === "on" ? load : paper); m.frustumCulled = false; g.add(m); lines(sharp[k], k === "on" ? dark : edge, g); }
    if (thin.length) lines(thin, fine, g); scene.add(g); return g;
  }
  const stand = (g: Group, x: number, y: number, scale: number, turn = 0) => { const [a, b, c] = put(x, y); g.position.set(a, b, c); g.scale.setScalar(scale); g.rotation.y = turn; return g; };
  const yard = [[2, 3, 1, 2], [3, 2, 2, 1]], boxes = (dx: number): Thing => yard.flatMap((r, i) => r.flatMap((n, k) => Array.from({ length: n }, (_, u) => ({ faces: [], thin: [], x: dx + i * 14, y: -14 + k * 9, u })))).flatMap(({ x, y, u }) => [{ ...container(x, y, u * 2.6, 12.19, false, false), thin: [] }]);
  stand(build([...crane(30, 17, 16, 38, 22), ...boxes(26)], false), at.rotterdam[0] + 3, at.rotterdam[1] + 1, 0.075); stand(build(factory(), false), 512, 326, 0.085, -0.3);
  stand(build([...crane(30, 17, 16, 38), ...boxes(26)], false), at.jeddah[0] + 2, at.jeddah[1] - 6, 0.075, -0.35); stand(build(hall(56, 26, 11, 7, 3), false), at.riyadh[0] + 8, at.riyadh[1] - 36, 0.085, 0);
  const load5 = [[3, 4, 4, 4, 3], [4, 4, 4, 4, 3], [3, 4, 4, 4, 3], [4, 4, 3, 4, 2], [3, 3, 3, 2, 2], [2, 2, 3, 2, 1]], vessel = build(ship(112, 18, load5, [2, 1, 3], false), false), lorry = build(truck(true), false), jet = build(plane(), false);
  vessel.scale.setScalar(0.07); lorry.scale.setScalar(0.22); jet.scale.setScalar(0.075);

  // The ways. All are drawn as a plan; the first one is at work.
  const plan = pen(MINT, 1.7 * thick, 0.95, { dashed: true, dashSize: 0.36, gapSize: 0.42 }), legs = map.routes[0].legs.map(l => points(l.d)), sea = legs[0], road = legs[1];
  for (const r of map.routes.slice(1)) for (const l of r.legs) if (l.mode !== "air") lines(pairs(points(l.d)), plan);
  const flight = points(map.routes[2].legs[0].d), high = (i: number) => Math.sin((i / (flight.length - 1)) * Math.PI) * 9; flight.forEach((p, i) => { p[1] = high(i); }); lines(pairs(flight), plan);
  lines(pairs([...sea, ...road].map((p): P3 => [p[0], 0.03, p[2]])), plan); const way = [...sea, ...road].map((p): P3 => [p[0], 0.06, p[2]]), done = lines(pairs(way), pen(YELLOW, 3.4 * thick, 1, { fog: false })), full = way.length - 1;
  const marks = Object.fromEntries(Object.entries(at).map(([k, [x, y]]) => { const [a, , c] = put(x, y), q = k === "jeddah" || k === "rotterdam" || k === "riyadh" ? 0.62 : 0.42, g = new Group(), b = new BufferGeometry(), s = [[-q, -q], [q, -q], [q, q], [-q, q]]; b.setAttribute("position", new Float32BufferAttribute([0, 2, 1, 0, 3, 2].flatMap(i => [s[i][0], 0, s[i][1]]), 3)); const m = new Mesh(b, new MeshBasicMaterial({ color: PAPER })); g.add(m); lines(s.flatMap((p, i) => [p[0], 0.01, p[1], s[(i + 1) % 4][0], 0.01, s[(i + 1) % 4][1]]), edge, g); g.position.set(a, 0.08, c); scene.add(g); return [k, { g, m }]; }));
  const on = new Color(YELLOW), off = new Color(PAPER);

  const tags = [...root.querySelectorAll<HTMLElement>("[data-at]")], spot = new Vector3();
  let share = 0, rise = 0, px = 0, py = 0, qx = 0, qy = 0;
  const follow = (g: Group, line: P3[], k: number, up = 0) => { const f = MathUtils.clamp(k, 0, 1) * (line.length - 1), i = Math.min(Math.floor(f), line.length - 2), a = line[i], b = line[i + 1], u = f - i, far = line[Math.min(i + 6, line.length - 1)], near = line[Math.max(i - 5, 0)]; g.position.set(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + up, a[2] + (b[2] - a[2]) * u); g.rotation.set(0, -Math.atan2(far[2] - near[2], far[0] - near[0]), 0); };
  const cut = (sea.length - 1) / full;
  /** `share` is the moment: until 0.72 the ship sails, until 0.92 the truck drives, and then it stands at the door. */
  function pose() {
    const s = MathUtils.smootherstep(share, 0.03, 0.72), t = MathUtils.smootherstep(share, 0.74, 0.92), way2 = s < 1 ? s * cut : cut + t * (1 - cut);
    follow(vessel, sea, s * 0.985 + 0.015); vessel.position.y = 0; vessel.translateX(-3.9); vessel.translateZ(0.2); follow(lorry, road, t); lorry.translateX(-1.8); lorry.translateZ(-0.27); lorry.visible = s > 0.985; follow(jet, flight, 1 - ((share * 1.6 + 0.35) % 1), 0.2); jet.translateX(-2.4); jet.visible = true;
    (done.geometry as LineSegmentsGeometry).instanceCount = Math.max(0, Math.round(way2 * full)); const get = (k: string, yes: boolean) => marks[k].m.material.color.copy(yes ? on : off); get("rotterdam", true); get("jeddah", s >= 0.995); get("riyadh", t >= 0.995);
    for (const e of tags) e.classList.toggle("on", e.dataset.at === "rotterdam" || (e.dataset.at === "jeddah" && s >= 0.995) || (e.dataset.at === "riyadh" && t >= 0.995));
  }
  // The camera stands so far away that the whole way just fits in the part of the screen that belongs to the map.
  const edges = [...sea.filter((_, i) => i % 6 === 0), ...road, put(...at.dammam), put(at.milan[0], at.milan[1] - 40), put(at.rotterdam[0], at.rotterdam[1] - 34), put(at.riyadh[0], at.riyadh[1] + 24)].map(p => new Vector3(p[0], 0, p[2])), see = { far: 100, x: 0, z: 0 };
  let view = VIEWS.ltr;
  const stay = (round: number, above: number, far: number, x: number, z: number) => { const a = MathUtils.degToRad(round), u = MathUtils.degToRad(above); camera.position.set(x + Math.sin(a) * Math.cos(u) * far, Math.sin(u) * far, z + Math.cos(a) * Math.cos(u) * far); camera.lookAt(x, 0, z); };
  function solve() {
    const tall = size.x / size.y < 0.9; view = VIEWS[tall ? (rtl ? "tallRtl" : "tall") : rtl ? "rtl" : "ltr"]; Object.assign(see, { far: 100, x: 0, z: 0 }); camera.clearViewOffset();
    const a = MathUtils.degToRad(view.round), half = Math.tan(MathUtils.degToRad(camera.fov / 2)), w = view.x[1] - view.x[0], h = view.y[1] - view.y[0], cx = view.x[0] + view.x[1] - 1, cy = 1 - view.y[0] - view.y[1];
    for (let i = 0; i < 14; i++) {
      stay(view.round, view.above, see.far, see.x, see.z); camera.updateMatrixWorld(); const spots = edges.map(p => p.clone().project(camera)), xs = spots.map(p => p.x), ys = spots.map(p => p.y), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const right = ((x0 + x1) / 2 - cx) * see.far * half * camera.aspect, up = (((y0 + y1) / 2 - cy) * see.far * half) / Math.sin(MathUtils.degToRad(view.above)); see.x += Math.cos(a) * right - Math.sin(a) * up; see.z += -Math.sin(a) * right - Math.cos(a) * up; see.far *= 1 + (Math.max((x1 - x0) / 2 / w, (y1 - y0) / 2 / h) - 1) * 0.8;
    }
    camera.near = see.far / 20; camera.far = see.far * 3; camera.updateProjectionMatrix(); (scene.fog as Fog).near = see.far * 1.05; (scene.fog as Fog).far = see.far * 2.1;
  }
  const aim = () => stay(view.round * (1 - rise) + qx * 3, MathUtils.lerp(view.above, 84, rise) + qy * 2, see.far * (1 + rise * 0.1), see.x, see.z);
  function draw() { pose(); aim(); gl.render(scene, camera); for (const e of tags) { const [x, y] = at[e.dataset.at!]; spot.set(...put(x, y)).project(camera); e.style.translate = `${((spot.x + 1) / 2) * size.x}px ${((1 - spot.y) / 2) * size.y}px`; } }
  const fit = () => { const { clientWidth: w, clientHeight: h } = canvas; if (!w || !h) return; size.set(w, h); gl.setSize(w, h, false); for (const m of paints) m.resolution.set(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); solve(); draw(); };
  // It moves only while somebody can see it. Whoever asked for less motion sees the end of the journey.
  let run = 0, last = 0, seen = false; const LONG = 26;
  const tick = (now: number) => { run = seen ? requestAnimationFrame(tick) : 0; const d = Math.min((now - last) / 1000, 0.1); last = now; share = (share + d / LONG) % 1; qx += (px - qx) * Math.min(1, d * 3); qy += (py - qy) * Math.min(1, d * 3); const box = root.getBoundingClientRect(); rise = MathUtils.smoothstep(-box.top / box.height, 0, 1) * 0.8; draw(); };
  new ResizeObserver(fit).observe(canvas); share = calm ? 0.97 : 0.1; fit();
  const watch = new IntersectionObserver(e => { seen = !calm && e.at(-1)!.isIntersecting; if (seen && !run) { last = performance.now(); run = requestAnimationFrame(tick); } }); watch.observe(canvas);
  if (!calm && matchMedia("(hover:hover) and (pointer:fine)").matches) root.addEventListener("pointermove", e => { px = (e.clientX / innerWidth) * 2 - 1; py = (e.clientY / innerHeight) * 2 - 1; });
  return { still(s) { seen = false; cancelAnimationFrame(run); run = 0; watch.disconnect(); share = s; draw(); }, stop() { seen = false; watch.disconnect(); gl.dispose(); } };
}
