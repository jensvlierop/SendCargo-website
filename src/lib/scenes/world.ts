/** The stories with more than one container: a truck that gets its load, an order that is collected, a day in a warehouse, a network that is built, the delivery terms and the trade in both directions.
    They follow the rule of the whole website: a plan is a thin line, and what is done is yellow steel. */
import { InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, PlaneGeometry, Group, type BufferGeometry, type DirectionalLight, type MeshStandardMaterial, type Scene } from "three";
import { box } from "../kit3d";
import { at, body, boxOf, DECK, gantry, gate, hall, pallet, plane, RACK, racks, ship, Thing, tractor, trailer, type Parts } from "./models";
import { between, mergeGeometries, MINT, mix, Outline, part, put, YELLOW, type Pose, type View } from "./show";

export type World = "truck" | "order" | "dock" | "yard";
type Build = (scene: Scene, sun: DirectionalLight, phone: boolean) => Pose;
const v = (round: number, above: number, x: number, y: number, z: number, w: number, h: number): View => ({ round, above, x, y, z, w, h });
const light = (scene: Scene, sun: DirectionalLight, size: number) => { scene.environmentIntensity = 0.52; sun.intensity = 3; sun.position.set(size * 0.5, size, size * 0.65); sun.shadow.normalBias = 0.05; Object.assign(sun.shadow.camera, { left: -size, right: size, top: size, bottom: -size, near: 0.5, far: size * 3 }); };
/** A route on the floor: straight pieces between square stops. `go(k)` makes the first part of it solid yellow. */
function route(scene: Scene, points: [number, number][], thick = 0.09, stops: number[] = [0, points.length - 1]) {
  const way = new Group(), plan = new MeshBasicMaterial({ color: MINT, transparent: true, opacity: 0.6 }), done = new MeshBasicMaterial({ color: YELLOW, toneMapped: false }), legs = points.slice(1).map((b, i) => ({ a: points[i], b, l: Math.hypot(b[0] - points[i][0], b[1] - points[i][1]) })), all = legs.reduce((s, l) => s + l.l, 0);
  const strip = (m: MeshBasicMaterial, y: number, w: number) => legs.map(({ a, b, l }) => { const g = new Mesh(new PlaneGeometry(1, w).rotateX(-Math.PI / 2).translate(0.5, 0, 0), m); g.position.set(a[0], y, a[1]); g.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]); g.scale.x = l; way.add(g); return g; });
  strip(plan, 0.012, thick * 0.4); const gold = strip(done, 0.02, thick), marks = stops.map(i => { const s = thick * 3.4, m = new Mesh(new PlaneGeometry(s, s).rotateX(-Math.PI / 2), done), o = new Outline(thick * 0.35, MINT).size(s, 0.001, s); m.position.set(points[i][0], 0.026, points[i][1]); o.position.copy(m.position); way.add(m, o); return { m, o, far: legs.slice(0, i).reduce((q, l) => q + l.l, 0) / all }; });
  scene.add(way); return { way, go(k: number) { let left = k * all; legs.forEach((l, i) => { const mine = Math.max(0, Math.min(l.l, left)); left -= l.l; gold[i].visible = mine > 0.001; gold[i].scale.x = Math.max(0.001, mine); }); for (const s of marks) { s.m.visible = k >= s.far - 0.001 && k > 0; s.o.visible = !s.m.visible; } } };
}
/** The four ropes and the frame that hold a container. */
const spreader = (L: number): Parts => [[mergeGeometries([box(L - 0.1, 0.22, 0.3, 0, 0.55, 0), ...[-1, 1].map(s => box(0.24, 0.2, 2.44, s * (L / 2 - 0.12), 0.52, 0)), box(1.3, 0.4, 1.1, 0, 0.8, 0), ...[-1, 1].flatMap(a => [-1, 1].map(b => box(0.1, 0.5, 0.1, a * (L / 2 - 0.1), 0.24, b * 1.12)))]), "dark"], [mergeGeometries([-1, 1].flatMap(a => [-1, 1].map(b => box(0.035, 16, 0.035, a * 0.5, 9, b * 0.4)))), "metal"]];

/** For carriers: a truck in lines becomes a real one, gets a container and drives its route. */
const truck: Build = (scene, sun, phone) => {
  light(scene, sun, 13); const cab = new Thing(scene, tractor(), phone), back = new Thing(scene, trailer(), phone), plan = new Thing(scene, boxOf(), phone), load = new Thing(scene, boxOf(), phone).real(1), hook = new Thing(scene, spreader(6.06), phone).real(1), way = route(scene, [[5.5, 3.2], [-17, 3.2]], 0.12);
  const views = [v(-38, 12, -1.3, 1.7, 0, 11, 6), v(-52, 8, -2.6, 1.9, 0, 8.6, 5.6), v(-28, 13, -1, 1.6, 0, 11, 6), v(-34, 9, -1.2, 2.8, 0, 11.5, 7.6), v(-40, 14, -13, 1.6, 1, 13, 7)];
  return { clip: true, seconds: [2.4, 2.4, 2.4, 2.4], view: t => between(views, t), at(t) {
    const x = -12 * part(t, 3.1, 3.95), down = part(t, 2.2, 2.72), away = part(t, 2.78, 3.02); cab.move(x).real(part(t, 0.08, 0.92)); back.move(x).real(part(t, 1.08, 1.8)); plan.move(x, DECK).show(1 - part(t, 2.0, 2.2));
    const y = DECK + (1 - down) * 9; load.move(x, y).show(t > 2.02 ? 1 : 0); hook.move(x, y + 2.59 + away * 9).show(t > 2.02 && t < 3.02 ? 1 : 0); way.go(t < 3 ? 0.001 : mix(0.22, 0.78, part(t, 3.1, 3.95)) + 0.22 * part(t, 3.8, 4));
  } };
};

/** For importers: an order in lines, two ways to bring it, the truck that collects it, the check, and the door of the warehouse. */
const order: Build = (scene, sun, phone) => {
  light(scene, sun, 15); const cab = new Thing(scene, tractor(), phone), back = new Thing(scene, trailer(), phone), van = new Thing(scene, body(), phone), sea = new Thing(scene, at(ship(), 0, 0, 0, 0, 0.62), phone), sky = new Thing(scene, at(plane(), 0, 0, 0, 0, 0.7), phone, 18), store = new Thing(scene, at(hall(9, 6, 4.4, 2), 0, 0, 0, -90), phone);
  const spots: [number, number][] = [[-1.3, 0.62], [0, 0.62], [1.3, 0.62], [-1.3, -0.62], [0, -0.62], [1.3, -0.62]], high = [1.35, 1.1, 1.5, 1.2, 1.45, 1.0], goods = spots.map((_, i) => new Thing(scene, pallet(high[i]), phone)), beam = put(scene, new PlaneGeometry(2.7, 2.7).rotateY(Math.PI / 2), new MeshBasicMaterial({ color: YELLOW, transparent: true, opacity: 0.26, side: 2, depthWrite: false, toneMapped: false }), false), rim = new Outline(0.03).size(0.001, 2.7, 2.7); scene.add(rim);
  const views = [v(34, 20, 0, 0.6, 0, 5.4, 3.2), v(20, 13, 0.2, 2.9, -2.5, 10.5, 9), v(54, 13, -0.2, 1.9, 0, 11, 6.4), v(32, 12, -0.2, 2.2, 0, 8.6, 5.4), v(-40, 17, 1.6, 1.9, 0, 17.5, 8)], IN = 1.35;
  return { clip: true, seconds: [2.4, 2.8, 2.4, 2.6], view: t => between(views, t), at(t) {
    const here = part(t, 0.25, 0.6) * (1 - part(t, 1.0, 1.25)), come = part(t, 1.12, 1.5), x = -9 * (1 - come), through = part(t, 2.0, 2.3) * (1 - part(t, 3.0, 3.25)), ends = part(t, 3.12, 3.6);
    sea.move(0.2, 0, -5.2).show(here).real(here > 0.98 ? part(t, 0.62, 0.95) : 0); sky.move(0.6, 5.6, -5.2).show(here); if (t > 1) sea.real(1 - part(t, 1, 1.12));
    for (const q of [cab, back]) q.move(x).show(part(t, 1.1, 1.3)).real(part(t, 1.4, 1.75)); van.move(x, DECK).show(part(t, 1.1, 1.3)).real(part(t, 1.45, 1.8) * (1 - through)).glass(through > 0.02 || (t > 1.1 && t < 1.5));
    store.move(8.7).show(part(t, 3.05, 3.3)).real(ends);
    goods.forEach((g, i) => { const [a, b] = spots[i], w = part(t, 1.55 + (i % 3) * 0.05, 1.8 + (i % 3) * 0.06), to: [number, number] = [-0.9 + (i % 3) * 1.4, b * 0.9]; g.move(mix(a + (t > 1 ? part(t, 1.0, 1.3) * 5.6 : 0), to[0], w), mix(0, DECK + 0.1, part(w, 0, 0.35)), mix(b, to[1], w)).real(part(t, 0.1 + i * 0.05, 0.5 + i * 0.06)); });
    const scan = part(t, 2.3, 3.0); beam.visible = rim.visible = scan > 0.001 && scan < 0.999; beam.position.set(mix(-3.3, 3.3, scan), DECK + IN, 0); rim.position.set(beam.position.x, DECK, 0);
  } };
};

/** For warehouses: a hall in lines, the truck that is expected, the count, the racks, what leaves again, and the hall that works. */
const dock: Build = (scene, sun, phone) => {
  light(scene, sun, 17); const BAYS = 3, shelf = new Thing(scene, racks(BAYS), phone), roof = new Thing(scene, hall(10.5, 6.4, 5.6, 3), phone), cab = new Thing(scene, at(tractor(), 0, 0, 0, 90), phone), back = new Thing(scene, at([...trailer(), ...at(body(), 0, DECK)], 0, 0, 0, 90), phone);
  const n = 12, tall = [1.25, 1.0, 1.4], goods = [...Array(n).keys()].map(i => { const g = new Thing(scene, at(pallet(tall[i % 3]), 0, 0, 0, 90), phone); return g; }), SHELF = -1.9, floor = (i: number): [number, number, number] => [-3.4 + (i % 6) * 1.36, 0, 0.55 + Math.floor(i / 6) * 1.5], place = (i: number): [number, number, number] => { const b = i % BAYS, f = Math.floor(i / 6), s = Math.floor(i / 3) % 2; return [(b - 1) * RACK.bay + (s ? 0.62 : -0.62), RACK.floors[f + (f === 0 ? 0 : 0)], SHELF]; };
  const net = new Outline(0.03, YELLOW).size(8.6, 0.001, 3.6), sheet = put(scene, new PlaneGeometry(8.6, 3.6).rotateX(-Math.PI / 2), new MeshBasicMaterial({ color: YELLOW, transparent: true, opacity: 0.2, side: 2, depthWrite: false, toneMapped: false }), false); scene.add(net);
  const views = [v(32, 20, 0, 2, 0, 13, 8), v(36, 22, 0.4, 1.9, 2.5, 15.5, 10), v(24, 24, 0, 1, 0.9, 10.5, 6), v(30, 14, 0, 2.2, -0.8, 10.5, 6.6), v(38, 21, 0.4, 1.9, 2.5, 15.5, 10), v(34, 20, 0.2, 2.4, 1.6, 16.5, 10)];
  return { clip: true, seconds: [2.4, 2.4, 2.4, 2.4, 2.4], view: t => between(views, t), at(t) {
    roof.move(0, 0, -0.2).glass(t < 4.05).show(t < 4 ? 1 - 0.55 * part(t, 1.2, 1.6) : mix(0.45, 1, part(t, 4, 4.2))).real(part(t, 4.2, 4.85)); shelf.move(0, 0, SHELF).show(1).real(part(t, 0.1, 0.75));
    const there = part(t, 0.1, 0.75) * (1 - part(t, 1.75, 2)) + part(t, 3.05, 3.35), z = 7.1 + 11 * (1 - there), seen = Math.min(1, there * 2); for (const q of [cab, back]) q.move(3.2, 0, z + (q === cab ? 0 : 0)).show(seen).real(t > 3 ? part(t, 3.3, 3.6) : 0); back.glass(t < 2.9);
    goods.forEach((g, i) => {
      const out = part(t, 1.05 + (i % 6) * 0.03, 1.5 + (i % 6) * 0.04), up = part(t, 2.1 + i * 0.03, 2.5 + i * 0.035), leaves = i % 4 === 1 ? part(t, 3.4 + i * 0.015, 3.8 + i * 0.015) : 0, a: [number, number, number] = [3.2 + (i % 2 ? 0.55 : -0.55), DECK + 0.1, 4.6 + Math.floor(i / 2) * 0.98 + (z - 7.1)], b = floor(i), c = place(i), over = Math.sin(Math.PI * up) * 0.9;
      let x = mix(a[0], b[0], out), y = mix(a[1], b[1], out), q = mix(a[2], b[2], out); x = mix(x, c[0], part(up, 0, 0.75)); y = mix(y, c[1], part(up, 0.1, 0.6)) + over * (c[1] < 1 ? 0 : 0.4); q = mix(q, c[2], part(up, 0.45, 1)); if (leaves) { x = mix(c[0], 3.2, part(leaves, 0, 0.7)); y = mix(c[1], DECK + 0.1, part(leaves, 0.1, 0.8)); q = mix(c[2], 5.4 + (i % 3), leaves); }
      g.move(x, y, q).show(part(t, 0.3, 0.6)).real(part(t, 1.0 + (i % 6) * 0.04, 1.4 + (i % 6) * 0.05)).group.visible &&= t > 0.32 && !(leaves > 0.97 && t > 3.9); });
    const scan = part(t, 1.62, 1.98); sheet.visible = net.visible = scan > 0.001 && scan < 0.999; sheet.position.set(0, mix(1.9, 0.05, scan), 1.3); net.position.copy(sheet.position);
  } };
};

/** For the page about joining: a small world in lines, in which each company that is checked becomes real, until the first load goes through all of them. */
const yard: Build = (scene, sun, phone) => {
  light(scene, sun, 17); const store = new Thing(scene, at(hall(6.6, 4.4, 3, 3), 0, 0, 0, 0), phone), desk = new Thing(scene, at(gate(0.9), 0, 0, 0, 90, 0.9), phone), crane = new Thing(scene, at(gantry(), 0, 0, 0, 0), phone), boat = new Thing(scene, at(ship(), 0, 0, 0, 90, 0.95), phone), lorry = new Thing(scene, at([...tractor(), ...trailer(), ...at(boxOf(), 0, DECK)], 0, 0, 0, 180, 0.62), phone);
  const way = route(scene, [[-6.6, 1.3], [3.2, 1.3]], 0.14, [0, 1]), views = [v(-28, 28, 0.6, 2.4, -0.6, 23, 14), v(-34, 22, -3.6, 1.8, 0, 15, 9), v(-22, 20, 2.0, 3, 0, 16.5, 11), v(-26, 27, 0.8, 2.4, -0.6, 22.5, 14)];
  return { clip: true, seconds: [2.4, 2.4, 2.4], view: t => between(views, t), at(t) {
    store.move(-5.6, 0, -2.4).real(part(t, 0.1, 0.8)); desk.move(-1.2, 0, 1.3).real(part(t, 1.05, 1.5)); crane.move(3.6, 0, -2.6).real(part(t, 1.35, 1.95)); boat.move(8.0, 0, -1.4).real(part(t, 2.0, 2.45)); lorry.move(mix(-6.4, 1.6, part(t, 2.4, 2.95)), 0, 1.3).real(part(t, 0.4, 0.95)); way.go(part(t, 2.4, 2.95));
  } };
};
export const WORLDS: Record<World, Build> = { truck, order, dock, yard };

/** The delivery terms: six parts of the way, each a plan until the seller arranges it. They stand above the six words of the page; on a phone in two rows. */
export function chain(who: () => { from: readonly number[]; to: readonly number[] }, rtl: boolean): Build {
  return (scene, sun, phone) => {
    light(scene, sun, phone ? 14 : 24); const STEP = 8.2, flat = rtl ? -1 : 1;
    const parts: Parts[] = [at([...tractor(), ...trailer(), ...at(boxOf(), 0, DECK)], 0.4, 0, 0, 215, 0.66), at(gate(0.9), 0, 0, 0, 32, 0.92), at(gantry(), -1.0, 0, 0, -28, 0.66), at(ship(), 0.2, 0, 0, 28, 0.64), at(gate(0.08), 0, 0, 0, 32, 0.92), at(hall(7, 5, 3.2, 3), 0, 0, 0, 28, 0.74)];
    const things = parts.map((p, i) => { const x = phone ? ((i % 3) - 1) * STEP * flat : (i - 2.5) * STEP * flat; return new Thing(scene, p, phone).move(x, 0, phone ? (i < 3 ? -4.4 : 4.4) : 0); });
    return { clip: true, seconds: [1.3], view: () => (phone ? v(0, 38, 0, 1.2, 0.2, STEP * 3.45, 16) : v(0, 15, 0, 1.9, 0, STEP * 6, 8)), at(t) { const { from, to } = who(); things.forEach((x, i) => x.real(mix(from[i], to[i], part(t, i * 0.09, 0.5 + i * 0.09)))); } };
  };
}

/** The trade in both directions: one container for each billion euros. The last one is as long as what is left. */
export function stacks(values: [number, number]): Build {
  return (scene, sun, phone) => {
    light(scene, sun, 26); const L = 6.06, W = 2.44, H = 2.59, spots: { m: Matrix4; when: number }[][] = [[], []], ROW = 2;
    values.forEach((value, side) => { const n = Math.ceil(value - 0.001), deep = 2; for (let i = 0; i < n; i++) { const share = Math.min(1, value - i), k = Math.floor(i / (ROW * deep)), a = i % ROW, b = Math.floor(i / ROW) % deep, x = (side ? 1 : -1) * 8.6 + (a - 0.5) * (L + 0.16) * 1, z = (b - 0.5) * (W + 0.12); spots[side].push({ m: new Matrix4().makeScale(share, 1, 1).setPosition(x - ((1 - share) * L) / 2, k * (H + 0.02), z), when: i / n }); } });
    const all = spots.map(() => new Map<string, BufferGeometry[]>()).map((map, side) => { for (const [g, s] of boxOf()) map.set(s, [...(map.get(s) ?? []), g]); const model = new Thing(scene, boxOf(), phone); scene.remove(model.group); return [...map.values()].map((g, i) => { const mat = ((model.solid.children[i] as Mesh).material as MeshStandardMaterial).clone(); mat.clippingPlanes = []; if (side && i < 2) mat.color.set(i ? "#7fd3ba" : "#9fe6d0"), (mat.map = null); const x = new InstancedMesh(mergeGeometries(g), mat, spots[side].length); x.castShadow = x.receiveShadow = true; x.frustumCulled = false; scene.add(x); return x; }); });
    const m = new Matrix4(), views = [v(-24, 20, 0, 9, 0, phone ? 34 : 40, 30), v(-15, 13, 0, 12.6, 0, phone ? 34 : 40, 35)];
    return { seconds: [3.6], view: t => between(views, t), at(t) { spots.forEach((list, side) => { list.forEach((s, i) => { const k = part(t, s.when * 0.8, s.when * 0.8 + 0.2); m.copy(s.m); m.elements[13] += (1 - k) * 6; if (k < 0.01) m.scale({ x: 0.0001, y: 0.0001, z: 0.0001 } as never); for (const x of all[side]) x.setMatrixAt(i, m); }); for (const x of all[side]) x.instanceMatrix.needsUpdate = true; }); } };
  };
}
