/** A steel building that goes back to the factory: the five steps of the plan for a project, from the last day to the first.
    It comes apart in the opposite order of building, becomes three shipments, stands on three flat racks and ends as three orders on timber. The thin lines are the drawing, which stays. */
import { BufferAttribute, BufferGeometry, Color, EdgesGeometry, ExtrudeGeometry, Group, Matrix4, MeshStandardMaterial, Quaternion, Shape, Vector3, type DirectionalLight, type Mesh, type Scene } from "three";
import { box, dice, paint, planks, texture } from "../kit3d";
import { between, concrete, lines, mergeGeometries, mix, Outline, part, put, steel, type Pose } from "./show";

const ZINC = new Color("#ffffff"), RAW = ["#5b666b", "#7b5a4c", "#4f5f63"].map(c => new Color(c));
const SPAN = 5.6, WIDE = 5.6, FLOORS = [2.9, 5.8], ROWS = [4.4, 0.2, -4];
/** A rolled steel section along x, with a plate and bolt heads at each end. */
function section(long: number, high: number, wide: number, web = 0.014, flange = 0.022): BufferGeometry {
  const h = high / 2, w = wide / 2, t = web / 2, f = flange, r = 0.018, s = new Shape(); s.moveTo(-w, -h); s.lineTo(w, -h); s.lineTo(w, -h + f); s.lineTo(t + r, -h + f); s.lineTo(t, -h + f + r); s.lineTo(t, h - f - r); s.lineTo(t + r, h - f); s.lineTo(w, h - f); s.lineTo(w, h); s.lineTo(-w, h); s.lineTo(-w, h - f); s.lineTo(-t - r, h - f); s.lineTo(-t, h - f - r); s.lineTo(-t, -h + f + r); s.lineTo(-t - r, -h + f); s.lineTo(-w, -h + f); s.closePath();
  const body = new ExtrudeGeometry(s, { depth: long, bevelEnabled: false }).translate(0, 0, -long / 2).rotateY(Math.PI / 2), ends = [-1, 1].flatMap(e => [box(0.02, high + 0.03, wide + 0.03, e * (long / 2)), ...[-1, 1].flatMap(a => [-1, 1].map(b => box(0.045, 0.03, 0.03, e * (long / 2), a * h * 0.6, b * w * 0.62)))]);
  return mergeGeometries([body, ...ends]);
}
interface Piece { mesh: Mesh; high: number; built: Vector3; turn: Quaternion; lies: Vector3; group: number; when: number }
export function building(scene: Scene, sun: DirectionalLight): Pose {
  sun.position.set(9, 15, 10); sun.shadow.normalBias = 0.05; Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -12, far: 46 }); scene.environmentIntensity = 0.55;
  const r = dice(17), zinc = texture(512, 512, (c, w, h) => { c.fillStyle = "#b4bdb9"; c.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(${r() < 0.5 ? "240,248,245" : "82,96,92"},${r() * 0.1})`; c.beginPath(); c.ellipse(r() * w, r() * h, 8 + r() * 26, 5 + r() * 14, r() * 3, 0, 7); c.fill(); } }, true); zinc.repeat.set(0.6, 0.6);
  const metal = () => new MeshStandardMaterial({ map: zinc, roughness: 0.44, metalness: 0.5, envMapIntensity: 1.2 }), skins = [metal(), metal(), metal()], shapes = { column: section(5.8, 0.3, 0.3), main: section(5.28, 0.38, 0.19), cross: section(5.28, 0.32, 0.17), floor: section(5.3, 0.24, 0.13) }, highs = { column: 0.3, main: 0.38, cross: 0.32, floor: 0.24 };
  const X = new Vector3(1, 0, 0), up = new Quaternion().setFromUnitVectors(X, new Vector3(0, 1, 0)), across = new Quaternion().setFromUnitVectors(X, new Vector3(0, 0, 1)), flat = new Quaternion(), pieces: Piece[] = [];
  const add = (kind: keyof typeof shapes, group: number, at: Vector3, turn: Quaternion) => { const mesh = put(scene, shapes[kind], skins[group]); pieces.push({ mesh, high: highs[kind], built: at, turn, lies: new Vector3(), group, when: 0 }); };
  for (const x of [0, -SPAN, SPAN]) for (const z of [-1, 1]) add("column", 2, new Vector3(x, 2.98, (z * WIDE) / 2), up);
  FLOORS.forEach((y, i) => { const g = 1 - i; for (const x of [-1, 1]) for (const z of [-1, 1]) add("main", g, new Vector3((x * SPAN) / 2, y - 0.19, (z * WIDE) / 2), flat); for (const x of [-1, 0, 1]) add("cross", g, new Vector3(x * SPAN, y - 0.16, 0), across); for (const x of [-0.75, -0.25, 0.25, 0.75].map(q => q * SPAN)) add("floor", g, new Vector3(x, y - 0.12, 0), across); });
  // How each shipment is stacked, on timber. What comes off first lies below.
  const taken = [0, 1, 2].map(g => { const mine = pieces.filter(p => p.group === g); return g < 2 ? mine.reverse() : mine; });
  const BASE = 0.1, layers = [[4, 3, 4], [4, 3, 4], [3, 3]], tops: number[] = [], timber: { g: BufferGeometry; group: number; when: number }[] = [];
  const STARTS = [0.02, 0.32, 0.64], ROOM = 0.19, LONG = 0.16; taken.forEach((mine, g) => mine.forEach((p, i) => { p.when = STARTS[g] + (i / mine.length) * ROOM; }));
  layers.forEach((rows, g) => { const mine = taken[g]; let n = 0, y = BASE; for (const many of rows) { const row = mine.slice(n, n + many), high = Math.max(...row.map(p => p.high)), step = many === 4 && row[0].high < 0.3 ? 0.4 : many === 4 ? 0.42 : 0.56; row.forEach((p, i) => p.lies.set(0, y + p.high / 2, (i - (many - 1) / 2) * step)); timber.push({ g: mergeGeometries([-1.9, 0, 1.9].map(x => box(0.09, 0.08, 1.75, x, y - 0.05, 0))), group: g, when: row[0].when + LONG * 0.55 }); n += many; y += high + 0.1; } tops[g] = y - 0.02; });
  const wood = new MeshStandardMaterial({ color: "#b08a5c", roughness: 0.9, envMapIntensity: 0.6 }), stacks = timber.map(b => { const m = put(scene, b.g, wood); m.position.z = ROWS[b.group]; return { m, when: b.when }; });
  const pads = put(scene, mergeGeometries([-1, 0, 1].flatMap(x => [-1, 1].map(z => box(0.7, 0.08, 0.7, x * SPAN, 0.04, (z * WIDE) / 2)))), new MeshStandardMaterial({ color: "#8d9692", roughness: 0.95 }));
  concrete(scene, 40);
  // The drawing of the building.
  const m = new Matrix4(), plan = lines(mergeGeometries(pieces.map(p => { const g = p.mesh.geometry; g.computeBoundingBox(); const b = g.boundingBox!; return new EdgesGeometry(box(b.max.x * 2, p.high, b.max.z * 2)).applyMatrix4(m.compose(p.built, p.turn, new Vector3(1, 1, 1))); })), 0.3); scene.add(plan);
  // The slings and the hoist line of every piece that hangs.
  const rope = new BufferGeometry(); rope.setAttribute("position", new BufferAttribute(new Float32Array(pieces.length * 18), 3)); const ropes = lines(rope, 0.75, "#dfe9e5"); ropes.frustumCulled = false; scene.add(ropes);
  const flats = [0, 1, 2].map(g => { const f = flatRack(); f.position.z = ROWS[g]; scene.add(f); return f; }), rooms = [0, 1, 2].map(g => { const o = new Outline(0.03).size(5.95, tops[g], 2); scene.add(o); return o; });
  const views = [{ round: 36, above: 15, x: 0, y: 2.6, z: 0, w: 14.5, h: 10 }, { round: 47, above: 27, x: 0, y: 1.4, z: 0.2, w: 13.4, h: 11 }, { round: 54, above: 24, x: 0, y: 0.6, z: 0.2, w: 12.8, h: 9 }, { round: 40, above: 21, x: 0, y: 1.1, z: 0.2, w: 14, h: 10 }, { round: 62, above: 19, x: 0, y: 0.6, z: 0.2, w: 12.6, h: 8 }], at = new Vector3(), turn = new Quaternion();
  return {
    seconds: [8, 2.2, 5, 5], view: t => between(views, t),
    at(t) {
      const three = t - 2, last = t - 3, hoist = part(three, 0, 0.22) * (1 - part(three, 0.72, 0.95)) + part(last, 0, 0.2) * (1 - part(last, 0.72, 0.95)), deck = part(three, 0.72, 0.95) * (1 - part(last, 0, 0.2)), high = hoist * 1.5 + deck * DECK;
      const pos = rope.attributes.position as BufferAttribute; pos.array.fill(0);
      pieces.forEach((p, i) => {
        const k = Math.min(1, Math.max(0, (t - p.when) / LONG)), over = part(k, 0.25, 0.78), top = Math.max(p.built.y, 1) + 1.5, y0 = mix(p.built.y, top, part(k, 0, 0.34)), rest = p.lies.y + high;
        at.set(mix(p.built.x, 0, over), k < 0.6 ? y0 : mix(top, rest, part(k, 0.6, 1)), mix(p.built.z, ROWS[p.group] + p.lies.z, over)); turn.slerpQuaternions(p.turn, flat, over); p.mesh.position.copy(at); p.mesh.quaternion.copy(turn);
        if (k > 0 && k < 1) { const a = new Vector3(1.5, p.high / 2, 0), b = new Vector3(-1.5, p.high / 2, 0); if (p.turn === up) { a.set(2.7, 0, 0); b.set(mix(2.7, -2.7, over), 0, 0); } a.applyQuaternion(turn).add(at); b.applyQuaternion(turn).add(at); const h = new Vector3((a.x + b.x) / 2, Math.max(a.y, b.y) + 1.3, (a.z + b.z) / 2); [a, h, b, h, h, new Vector3(h.x, h.y + 26, h.z)].forEach((v, n) => pos.setXYZ(i * 6 + n, v.x, v.y, v.z)); }
      });
      pos.needsUpdate = true;
      stacks.forEach(s => { s.m.visible = t > s.when; s.m.position.y = high; });
      const come = part(three, 0.2, 0.66), go = part(last, 0.2, 0.7); flats.forEach((f, g) => { f.visible = come > 0 && go < 1; f.position.x = (1 - come) * (-17 - g * 1.5) + go * (17 + g * 1.5); });
      rooms.forEach((o, g) => { o.position.set(0, high, ROWS[g]); o.show(part(t, 1.05 + g * 0.22, 1.4 + g * 0.22) * (1 - part(three, 0, 0.3))); });
      // Before it is galvanised, steel is dark. Each factory has its own order.
      skins.forEach((s, g) => s.color.lerpColors(ZINC, RAW[g], part(last, 0.62, 0.95)));
      plan.material.opacity = 0.3 * part(t, 0, 0.2) * (1 - 0.55 * part(t, 1, 2)) * (1 - part(last, 0.3, 0.9)); pads.visible = t < 2.2;
    },
  };
}
const DECK = 0.62;
/** A flat rack of 20 feet: a container without sides and roof, for pieces that don't fit in a box. */
function flatRack(): Group {
  const f = new Group(), L = 6.4, W = 2.4, H = 2.3, yellow = new MeshStandardMaterial({ map: texture(512, 512, paint("#f2c900", "")), roughness: 0.5, metalness: 0.12 }), dark = steel("#1d2725", { roughness: 0.6 });
  put(f, mergeGeometries([box(L, 0.42, 0.1, 0, 0.33, W / 2 - 0.05), box(L, 0.42, 0.1, 0, 0.33, -W / 2 + 0.05), ...[-1, 1].flatMap(e => [box(0.16, H, 0.16, e * (L / 2 - 0.08), H / 2, W / 2 - 0.08), box(0.16, H, 0.16, e * (L / 2 - 0.08), H / 2, -W / 2 + 0.08), box(0.1, 0.14, W, e * (L / 2 - 0.08), H - 0.07), box(0.1, 0.42, W, e * (L / 2 - 0.08), 0.33), box(0.04, H - 0.7, W - 0.3, e * (L / 2 - 0.08), H / 2 + 0.2), ...[-0.66, -0.22, 0.22, 0.66].map(z => box(0.09, H - 0.6, 0.07, e * (L / 2 - 0.08), H / 2 + 0.2, z))])]), yellow);
  put(f, mergeGeometries([-1, 1].flatMap(e => [-1, 1].flatMap(z => [0.06, H - 0.02].map(y => box(0.2, 0.13, 0.18, e * (L / 2 - 0.09), y, z * (W / 2 - 0.08)))))), dark);
  const deck = box(L - 0.3, 0.05, W - 0.18, 0, DECK - 0.065), uv = deck.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * 2.2); put(f, deck, new MeshStandardMaterial({ map: texture(512, 512, planks, true), color: "#c9bdb0", roughness: 0.85, envMapIntensity: 0.45 })); return f;
}
