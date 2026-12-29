/** The things that stand in the stories of `world.ts`: truck, hall, factory, crane, ship, plane, gate, racks and pallets, in metres and with y up.
    Each is a list of shapes with the material that they are made of. A `Thing` shows it as a plan in thin lines, as the real thing, or partly both: `real` is where the cut between them stands. */
import { Box3, type BufferGeometry, CylinderGeometry, DoubleSide, EdgesGeometry, ExtrudeGeometry, Group, LatheGeometry, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, Plane, Shape, Vector2, Vector3, type Scene } from "three";
import { LineMaterial } from "three/addons/lines/LineMaterial.js"; import { LineSegments2 } from "three/addons/lines/LineSegments2.js"; import { LineSegmentsGeometry } from "three/addons/lines/LineSegmentsGeometry.js"; import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { box, card, goodsOf, paint, palletOf, ribbed, texture } from "../kit3d";
import { mergeGeometries, MINT } from "./show";

export const INK = "#00261f";
export type Stuff = "skin" | "frame" | "dark" | "metal" | "white" | "glass" | "rubber" | "lamp" | "red" | "wood" | "goods" | "stone" | "wall" | "paint";
export type Parts = [BufferGeometry, Stuff][];
let skins: Record<string, ReturnType<typeof texture>> | null = null;
const stuff = (kind: Stuff, planes: Plane[]) => {
  skins ??= { skin: texture(1024, 512, paint("#ffdd00", "")), card: texture(256, 256, card) }; const o = { side: DoubleSide, clippingPlanes: planes, clipShadows: true };
  switch (kind) {
    case "skin": return new MeshStandardMaterial({ ...o, map: skins.skin, roughness: 0.5, metalness: 0.14 });
    case "frame": return new MeshStandardMaterial({ ...o, color: "#f2cd00", roughness: 0.5, metalness: 0.14 });
    case "dark": return new MeshStandardMaterial({ ...o, color: "#1d2725", roughness: 0.6, metalness: 0.15 });
    case "metal": return new MeshStandardMaterial({ ...o, color: "#aab3af", roughness: 0.34, metalness: 0.75 });
    case "white": return new MeshStandardMaterial({ ...o, color: "#dfe8e4", roughness: 0.42, metalness: 0.08 });
    case "glass": return new MeshStandardMaterial({ ...o, color: "#0a1d1a", roughness: 0.1, metalness: 0.5 });
    case "rubber": return new MeshStandardMaterial({ ...o, color: "#141817", roughness: 0.92 });
    case "lamp": return new MeshStandardMaterial({ ...o, color: "#fff6d2", emissive: "#fff1b8", emissiveIntensity: 0.9 });
    // Buildings and cranes are grey-green steel, trucks and ships dark green paint, so that the load stays the only yellow.
    case "wall": return new MeshStandardMaterial({ ...o, color: "#86a59a", roughness: 0.55, metalness: 0.2 });
    case "paint": return new MeshStandardMaterial({ ...o, color: "#1a5a4c", roughness: 0.3, metalness: 0.25 });
    case "red": return new MeshStandardMaterial({ ...o, color: "#a51d14", roughness: 0.3 });
    case "wood": return new MeshStandardMaterial({ ...o, color: "#a98352", roughness: 0.9 });
    case "goods": return new MeshStandardMaterial({ ...o, map: skins.card, vertexColors: true, roughness: 0.85 });
    case "stone": return new MeshStandardMaterial({ ...o, color: "#7d8b86", roughness: 0.9 });
  }
};
/** Puts a model somewhere else: turned by `turn` degrees, `size` times as large. */
export const at = (parts: Parts, x: number, y = 0, z = 0, turn = 0, size = 1): Parts => { const m = new Matrix4().makeRotationY((turn * Math.PI) / 180).scale(new Vector3(size, size, size)).setPosition(x, y, z); return parts.map(([g, s]) => [g.clone().applyMatrix4(m), s]); };

export class Thing {
  readonly group = new Group(); readonly solid = new Group(); #keep = new Plane(new Vector3(-1, 0, 0), 0); #rest = new Plane(new Vector3(1, 0, 0), 0); #plan = new Group(); #cover: Mesh; #side: MeshBasicMaterial; #line: LineMaterial; #edge: LineSegments2; #from: number; #to: number; #share = 1; #glass = false; #real = 0;
  constructor(scene: Scene, parts: Parts, phone = false, /** Lines are drawn where two sides meet at more than this angle. */ angle = 28) {
    const sorted = new Map<Stuff, BufferGeometry[]>(); for (const [g, s] of parts) sorted.set(s, [...(sorted.get(s) ?? []), g]);
    for (const [s, list] of sorted) { const mesh = new Mesh(mergeGeometries(list), stuff(s, [this.#keep])); mesh.castShadow = mesh.receiveShadow = true; this.solid.add(mesh); }
    const all: number[] = []; for (const [g] of parts) all.push(...(new EdgesGeometry(g, angle).attributes.position.array as unknown as number[]));
    this.#line = new LineMaterial({ color: MINT, linewidth: phone ? 1.1 : 1.5, transparent: true, opacity: 0.88, clippingPlanes: [this.#rest] }); const line = new LineSegments2(new LineSegmentsGeometry().setPositions(all), this.#line); line.frustumCulled = false;
    this.#side = new MeshBasicMaterial({ color: INK, side: DoubleSide, transparent: true, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 2, clippingPlanes: [this.#rest] });
    this.#cover = new Mesh(mergeGeometries(parts.map(([g]) => { const c = g.clone(); c.deleteAttribute("color"); return c; })), this.#side); this.#plan.add(this.#cover, line); this.group.add(this.solid, this.#plan);
    const b = new Box3().setFromObject(this.solid), p = 0.12; this.#from = b.min.x - 0.05; this.#to = b.max.x + 0.05;
    const c: [number, number][] = [[b.min.y - 0.01, b.min.z - p], [b.max.y + p, b.min.z - p], [b.max.y + p, b.max.z + p], [b.min.y - 0.01, b.max.z + p]];
    this.#edge = new LineSegments2(new LineSegmentsGeometry().setPositions(c.flatMap(([y, z], i) => [0, y, z, 0, ...c[(i + 1) % 4]])), new LineMaterial({ color: "#ffffff", linewidth: phone ? 1.8 : 2.4 })); this.#edge.frustumCulled = false; this.group.add(this.#edge); scene.add(this.group); this.real(0);
  }
  /** Moves the thing. The cut goes along. */
  move(x: number, y = 0, z = 0) { this.group.position.set(x, y, z); return this.real(this.#real); }
  /** 0 is only a plan, 1 is all steel. */
  real(k: number) {
    this.#real = k; const cut = this.#from + (this.#to - this.#from) * k, world = cut + this.group.position.x, all = k > 0.999, none = k < 0.001; this.#keep.constant = all ? 900 : world; this.#rest.constant = all ? -900 : none ? 900 : -world;
    this.solid.visible = !none; this.#plan.visible = !all; this.#edge.visible = !all && !none; this.#edge.position.x = cut; return this;
  }
  /** How clear the plan is, from 0 to 1. What is real can't fade, and is there or not. */
  show(share: number) { this.#share = share; this.group.visible = share > 0.01; this.#line.opacity = share * 0.88; this.#side.opacity = Math.min(1, share * 1.4); this.#side.depthWrite = share > 0.6; this.#cover.visible = !this.#glass; return this; }
  /** Without sides you can look through the plan, at what is in it. */
  glass(on: boolean) { this.#glass = on; this.#cover.visible = !on; return this.show(this.#share); }
}

const soft = (l: number, h: number, w: number, r: number, x: number, y: number, z: number): BufferGeometry => new RoundedBoxGeometry(l, h, w, 3, r).translate(x, y, z);
const shape = (points: [number, number][]) => { const s = new Shape(); points.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; };
/** A side view that is as thick as `deep`, from z = -deep/2 to deep/2. */
const slab = (points: [number, number][], deep: number, round = 0): BufferGeometry => new ExtrudeGeometry(shape(points), { depth: deep - round * 2, bevelEnabled: round > 0, bevelSize: round, bevelThickness: round, bevelSegments: 3 }).translate(0, 0, -deep / 2 + round);
const rod = (r: number, long: number, x: number, y: number, z: number, along: "x" | "y" | "z" = "y", r2 = r) => { const g = new CylinderGeometry(r2, r, long, 22); if (along === "x") g.rotateZ(Math.PI / 2); if (along === "z") g.rotateX(Math.PI / 2); return g.translate(x, y, z); };
const wheels = (list: number[], out = 1.02): Parts => list.flatMap(x => [-1, 1].flatMap(s => [[rod(0.5, 0.34, x, 0.5, s * out, "z"), "rubber"], [rod(0.3, 0.36, x, 0.5, s * out, "z"), "metal"], [rod(0.11, 0.42, x, 0.5, s * out, "z"), "dark"]] as Parts));

/** A container with its doors at the end of x. */
export function boxOf(L = 6.06, W = 2.44, H = 2.59): Parts {
  const x = L / 2, z = W / 2, wall = H - 0.28;
  return [
    [ribbed(L - 0.24, wall).translate(0, 0.16, z - 0.03), "skin"], [ribbed(L - 0.24, wall).rotateY(Math.PI).translate(0, 0.16, -z + 0.03), "skin"], [ribbed(W - 0.24, wall).rotateY(-Math.PI / 2).translate(-x + 0.03, 0.16, 0), "skin"], [ribbed(W - 0.24, wall, 0.5, 0.03).rotateY(Math.PI / 2).translate(x - 0.03, 0.16, 0), "skin"], [ribbed(L - 0.2, W - 0.12, 0.28, 0.02).rotateX(-Math.PI / 2).translate(0, H - 0.05, z - 0.06), "skin"],
    [mergeGeometries([...[z - 0.04, -z + 0.04].flatMap(q => [box(L - 0.3, 0.16, 0.08, 0, 0.08, q), box(L - 0.3, 0.1, 0.08, 0, H - 0.06, q)]), ...[-x + 0.05, x - 0.05].flatMap(q => [box(0.1, 0.16, W - 0.3, q, 0.08, 0), box(0.1, 0.12, W - 0.3, q, H - 0.07, 0)]), ...[-x + 0.08, x - 0.08].flatMap(a => [-z + 0.08, z - 0.08].map(b => box(0.16, H - 0.26, 0.16, a, H / 2, b)))]), "frame"],
    [mergeGeometries([-x + 0.09, x - 0.09].flatMap(a => [-z + 0.09, z - 0.09].flatMap(b => [0.06, H - 0.06].map(c => box(0.19, 0.13, 0.19, a, c, b))))), "dark"],
    [mergeGeometries([-0.75, -0.3, 0.3, 0.75].flatMap(q => [rod(0.022, wall - 0.04, x + 0.04, H / 2 + 0.02, q), box(0.03, 0.035, 0.24, x + 0.06, 1.05, q + 0.08)])), "metal"],
  ];
}
/** A European truck that drives to the start of x. */
export function tractor(): Parts {
  const side: [number, number][] = [[0, 0.75], [2.25, 0.75], [2.25, 3.42], [0.5, 3.42], [0.16, 2.0], [0, 1.75]], glass: [number, number][] = [[0.52, 1.98], [1.32, 1.98], [1.32, 2.78], [0.72, 2.78]];
  return at([
    [slab(side, 2.44, 0.1), "paint"], [slab([[0.75, 3.46], [2.25, 3.46], [2.25, 4.0], [1.75, 4.0]], 2.2, 0.08), "paint"], [slab(glass, 2.67), "glass"],
    [slab([[0.03, 2.14], [0.2, 2.14], [0.5, 3.3], [0.32, 3.3]], 2.14), "glass"], [box(0.34, 0.07, 2.36, 0.33, 3.36, 0), "dark"], [mergeGeometries([0, 1, 2, 3, 4].map(i => box(0.05, 0.07, 1.7, -0.11, 1.02 + i * 0.15, 0))), "dark"], [soft(0.34, 0.42, 2.46, 0.06, 0.06, 0.62, 0), "dark"],
    [mergeGeometries([-1, 1].map(s => box(0.06, 0.16, 0.42, -0.12, 0.68, s * 0.92))), "lamp"], [mergeGeometries([-1, 1].flatMap(s => [soft(0.14, 0.62, 0.26, 0.04, 0.1, 2.42, s * 1.42), box(0.05, 0.05, 0.3, 0.2, 2.76, s * 1.3), box(0.62, 0.05, 0.06, 1.0, 1.72, s * 1.335)])), "dark"],
    [mergeGeometries([-1, 1].flatMap(s => [box(0.5, 0.05, 0.3, 0.42, 0.42, s * 1.06), box(0.46, 0.05, 0.28, 0.42, 0.72, s * 1.1)])), "metal"], [mergeGeometries([-1, 1].map(s => rod(0.31, 0.95, 2.5, 0.72, s * 0.92, "x"))), "metal"],
    [mergeGeometries([box(3.9, 0.26, 0.86, 2.9, 0.86, 0), box(0.12, 1.5, 0.5, 2.36, 1.7, 0.6), rod(0.55, 0.1, 3.8, 1.06, 0)]), "dark"], [mergeGeometries([-1, 1].map(s => slab([[3.2, 0.8], [3.36, 1.1], [3.65, 1.14], [3.95, 1.14], [4.24, 1.1], [4.4, 0.8], [4.3, 0.8], [4.16, 1.04], [3.44, 1.04], [3.3, 0.8]], 0.44).translate(0, 0, s * 1.0))), "dark"],
    ...wheels([1.12, 3.8]),
  ], -3.03 - 2.75);
}
/** The trailer under a container of 6 metres. Its floor is at DECK. */
export const DECK = 1.24;
export const trailer = (): Parts => [
  [mergeGeometries([-0.42, 0.42].flatMap(z => [box(6.6, 0.05, 0.16, -0.05, 1.2, z), box(6.6, 0.24, 0.03, -0.05, 1.06, z), box(6.6, 0.05, 0.16, -0.05, 0.93, z)])), "dark"], [mergeGeometries([-2.94, -1, 1, 2.94].map(x => box(0.2, 0.14, 2.4, x, 1.17, 0))), "dark"], [mergeGeometries([-1, 1].flatMap(s => [box(0.1, 0.85, 0.1, -1.05, 0.55, s * 0.62), box(0.26, 0.05, 0.26, -1.05, 0.13, s * 0.62)])), "metal"],
  [box(0.08, 0.2, 2.42, 3.28, 0.86, 0), "dark"], [mergeGeometries([-1, 1].map(s => box(0.03, 0.11, 0.42, 3.33, 0.87, s * 0.92))), "red"], [mergeGeometries([-1, 1].map(s => slab([[1.05, 1.0], [1.05, 1.1], [3.1, 1.1], [3.1, 1.0]], 0.38).translate(0, 0, s * 1.02))), "dark"], ...wheels([1.55, 2.65]),
];
/** A closed truck body, for pallets, on the same trailer. Open at the back. */
export const body = (L = 6.4, H = 2.7): Parts => { const x = L / 2, z = 1.24; return [[ribbed(L - 0.1, H - 0.2, 0.8, 0.012).translate(0, 0.1, z), "skin"], [ribbed(L - 0.1, H - 0.2, 0.8, 0.012).rotateY(Math.PI).translate(0, 0.1, -z), "skin"], [box(0.05, H - 0.1, 2.44, -x, H / 2, 0), "skin"], [box(L, 0.05, 2.48, 0, H, 0), "white"], [box(L, 0.1, 2.5, 0, 0.05, 0), "dark"], [mergeGeometries([-1, 1].flatMap(s => [box(0.09, H, 0.09, x, H / 2, s * z), box(0.09, H, 0.09, -x, H / 2, s * z), box(L, 0.08, 0.08, 0, H, s * z)])), "frame"], [box(0.09, 0.12, 2.5, x, H, 0), "frame"]]; };
export const pallet = (high = 1.2, x = 0, y = 0, z = 0): Parts => at([[palletOf(1.16, 0.96), "wood"], [goodsOf(1.12, 0.92, high).translate(0, 0.145, 0), "goods"]], x, y, z);

/** Doors in a wall that looks to z: a dark shutter in a yellow frame. */
const door = (x: number, w: number, h: number, z: number): Parts => [[mergeGeometries([...Array(Math.round(h / 0.28)).keys()].map(i => box(w, 0.24, 0.05, x, 0.14 + i * 0.28, z))), "dark"], [mergeGeometries([box(0.14, h + 0.14, 0.16, x - w / 2 - 0.07, h / 2 + 0.07, z), box(0.14, h + 0.14, 0.16, x + w / 2 + 0.07, h / 2 + 0.07, z), box(w + 0.28, 0.14, 0.16, x, h + 0.07, z)]), "frame"]];
/** A warehouse with doors for trucks at the front. */
export function hall(L = 7, W = 5, H = 3.2, doors = 3): Parts {
  const x = L / 2, z = W / 2, step = (L - 1) / doors;
  return [[ribbed(L, H, 0.4, 0.05).translate(0, 0, z), "wall"], [ribbed(L, H, 0.4, 0.05).rotateY(Math.PI).translate(0, 0, -z), "wall"], [ribbed(W, H, 0.4, 0.05).rotateY(Math.PI / 2).translate(x, 0, 0), "wall"], [ribbed(W, H, 0.4, 0.05).rotateY(-Math.PI / 2).translate(-x, 0, 0), "wall"], [box(L + 0.24, 0.2, W + 0.24, 0, H + 0.08, 0), "dark"], [box(L + 0.1, 0.16, W + 0.1, 0, 0.08, 0), "stone"],
    [mergeGeometries([-0.28, 0.12].map(q => box(1.1, 0.34, 0.8, q * L, H + 0.35, -0.2 * W))), "metal"], ...[...Array(doors).keys()].flatMap(i => door(-x + 0.5 + step * (i + 0.5), step * 0.62, H * 0.62, z + 0.03)), ...[0.5].map(() => [box(L * 0.94, 0.05, 0.75, 0, H * 0.78, z + 0.38), "dark"] as Parts[number])];
}
/** The gate of customs: a desk, a roof over the road and a barrier. */
export const gate = (open = 0.5): Parts => { const bar = mergeGeometries([0, 1, 2, 3, 4, 5].map(i => box(0.46, 0.13, 0.09, 0.3 + i * 0.5, 0, 0))).rotateZ(open).translate(-1.15, 1.05, 1.3); return [[box(1.5, 0.16, 5, -2.0, 0.08, 0), "stone"], [soft(1.2, 2.1, 2.2, 0.05, -2.0, 1.2, 0), "wall"], [box(1.24, 0.75, 1.8, -2.0, 1.55, 0), "glass"], [box(0.9, 0.75, 2.24, -2.0, 1.55, 0), "glass"], [box(6.2, 0.28, 5, 0.4, 3.35, 0), "wall"], [box(6.3, 0.1, 5.1, 0.4, 3.53, 0), "dark"], [mergeGeometries([[-2.0, -2.0], [-2.0, 2.0], [2.9, -2.0], [2.9, 2.0]].map(([a, b]) => box(0.2, 3.2, 0.2, a, 1.6, b))), "metal"], [bar, "frame"], [box(0.26, 1.15, 0.26, -1.15, 0.6, 1.3), "dark"], [mergeGeometries([-0.6, 0.6, 1.8].map(q => box(0.6, 0.04, 0.5, q, 3.19, 0))), "lamp"]]; };
/** A crane on a quay, with its arm over the water at the end of x. */
export function gantry(): Parts {
  const beam = (l: number, h: number, w: number, x: number, y: number, z: number): Parts[number] => [box(l, h, w, x, y, z), "wall"];
  return [...[-1.5, 1.5].flatMap(x => [-1.6, 1.6].map(z => beam(0.36, 6.2, 0.36, x, 3.3, z))), ...[-1.6, 1.6].flatMap(z => [beam(3.3, 0.3, 0.3, 0, 2.6, z), beam(3.3, 0.34, 0.34, 0, 6.2, z), [slab([[-1.4, 2.8], [-1.2, 2.8], [1.45, 6.05], [1.25, 6.05]], 0.16).translate(0, 0, z), "wall"] as Parts[number]]), ...[-1.5, 1.5].map(x => beam(0.3, 0.34, 3.5, x, 6.2, 0)), beam(10.6, 0.42, 0.3, 1.7, 6.7, 0.55), beam(10.6, 0.42, 0.3, 1.7, 6.7, -0.55), beam(0.3, 0.3, 1.4, 6.9, 6.7, 0), beam(0.3, 0.3, 1.4, -3.5, 6.7, 0), beam(0.3, 2.3, 0.3, 1.5, 7.9, 0),
    [mergeGeometries([[1.5, 9.0, 6.4, 6.9], [1.5, 9.0, -3.2, 6.9]].map(([a, b, c, d]) => { const l = Math.hypot(c - a, d - b); return rod(0.05, l, 0, 0, 0, "x").rotateZ(Math.atan2(d - b, c - a)).translate((a + c) / 2, (b + d) / 2, 0); })), "metal"], [box(1.9, 1.0, 1.5, -2.4, 7.4, 0), "white"], [box(0.9, 0.24, 1.3, 4.3, 6.42, 0), "dark"], [soft(0.8, 0.85, 0.75, 0.06, 3.3, 5.95, 0.2), "glass"], [mergeGeometries([[3.6, -0.4], [5.0, -0.4], [3.6, 0.4], [5.0, 0.4]].map(([a, b]) => rod(0.025, 2.2, a, 5.3, b))), "metal"], [box(2.1, 0.16, 0.9, 4.3, 4.18, 0), "dark"],
    ...at(boxOf(3, 1.25, 1.3), 4.3, 2.8), [mergeGeometries([-1.6, 1.6].map(z => box(4.1, 0.3, 0.5, 0, 0.15, z))), "dark"]];
}
/** A small container ship that sails to the start of x. */
export function ship(rows = 4): Parts {
  const hull = new Shape(); hull.moveTo(5.4, -1.25); hull.lineTo(-3.4, -1.25); hull.quadraticCurveTo(-5.0, -1.0, -6.1, 0); hull.quadraticCurveTo(-5.0, 1.0, -3.4, 1.25); hull.lineTo(5.4, 1.25); hull.closePath(); const deck = (d: number) => new ExtrudeGeometry(hull, { depth: d, bevelEnabled: false, curveSegments: 12 }).rotateX(-Math.PI / 2), loads: Parts = [];
  for (let i = 0; i < rows; i++) for (const z of [-0.56, 0.56]) for (let k = 0; k < (i === 0 ? 1 : i === rows - 1 ? 2 : (i + (z > 0 ? 1 : 0)) % 2 ? 3 : 2); k++) loads.push(...at(boxOf(1.86, 1.08, 1.0).filter(([, s]) => s !== "metal" && s !== "dark"), -2.9 + i * 1.95, 1.32 + k * 1.02, z));
  return [[deck(0.5), "dark"], [deck(0.8).translate(0, 0.5, 0), "paint"], [mergeGeometries([box(8.8, 0.07, 0.05, 1.0, 1.42, -1.22), box(8.8, 0.07, 0.05, 1.0, 1.42, 1.22)]), "metal"], [soft(1.1, 3.3, 2.1, 0.05, 4.6, 2.95, 0), "white"], [box(1.14, 0.42, 2.14, 4.58, 4.1, 0), "glass"], [box(0.9, 0.18, 2.7, 4.5, 4.68, 0), "white"], [rod(0.24, 1.0, 5.0, 5.1, 0), "paint"], [rod(0.04, 1.4, 4.3, 5.4, 0), "metal"], ...loads];
}
/** A cargo plane that flies to the start of x. */
export function plane(): Parts {
  const long = [[0, 0], [0.22, 0.12], [0.42, 0.42], [0.58, 0.95], [0.64, 1.7], [0.64, 6.4], [0.55, 7.4], [0.36, 8.5], [0.12, 9.5], [0, 9.6]].map(([r, y]) => new Vector2(r, y)), wing = (points: [number, number][], thick: number) => new ExtrudeGeometry(shape(points), { depth: thick, bevelEnabled: false }).rotateX(Math.PI / 2);
  return at([[new LatheGeometry(long, 16).rotateZ(-Math.PI / 2), "white"], ...[-1, 1].flatMap(s => [[wing([[3.3, s * 0.4], [5.6, s * 0.4], [6.9, s * 5.2], [6.2, s * 5.2]], 0.12).translate(0, -0.2, 0), "white"], [wing([[8.1, s * 0.15], [9.2, s * 0.15], [9.7, s * 1.9], [9.2, s * 1.9]], 0.08).translate(0, 0.18, 0), "white"], [rod(0.3, 1.2, 4.1, -0.62, s * 1.75, "x", 0.24), "metal"], [rod(0.22, 0.06, 3.48, -0.62, s * 1.75, "x"), "dark"]] as Parts), [slab([[7.7, 0.45], [9.2, 0.3], [9.9, 2.3], [9.2, 2.3]], 0.1), "frame"], [slab([[0.33, 0.24], [0.62, 0.24], [0.74, 0.44], [0.5, 0.44]], 0.86), "glass"]], -4.8);
}
/** Racks along x: places of 2.7 metres, with two floors above the ground. */
export const RACK = { bay: 2.7, floors: [0.06, 1.75, 3.45], deep: 1.1 };
export const racks = (bays: number): Parts => { const L = bays * RACK.bay, xs = [...Array(bays + 1).keys()].map(i => -L / 2 + i * RACK.bay), z = RACK.deep / 2; return [[mergeGeometries(xs.flatMap(x => [-z, z].map(q => box(0.1, 4.9, 0.08, x, 2.45, q)))), "dark"], [mergeGeometries(xs.flatMap(x => [0.5, 1.6, 2.7, 3.8].flatMap((y, i) => [box(0.04, 1.5, 0.04).rotateX(i % 2 ? 0.79 : -0.79).translate(x, y + 0.5, 0), box(0.04, 0.04, RACK.deep, x, y, 0)]))), "metal"], [mergeGeometries(RACK.floors.slice(1).flatMap(y => [-z, z].map(q => box(L, 0.13, 0.05, 0, y - 0.07, q)))), "frame"]]; };
