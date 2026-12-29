/** One yellow container, and everything that happens to it: a plan that becomes real, goods that go in, a crane, a ship, a truck, and the check at customs.
    A story is a row of moments. Each says how everything stands, and `at` fills in what lies between. Lines are the plan; steel, wood and goods are the real thing. */
import { BoxGeometry, type BufferGeometry, CylinderGeometry, LatheGeometry, Vector2, DoubleSide, EdgesGeometry, ExtrudeGeometry, Float32BufferAttribute, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, Plane, PointLight, Shape, SpotLight, Vector3, type DirectionalLight, type Material, type Scene } from "three";
import { LineSegments2 } from "three/addons/lines/LineSegments2.js"; import { LineSegmentsGeometry } from "three/addons/lines/LineSegmentsGeometry.js"; import { LineMaterial } from "three/addons/lines/LineMaterial.js";
import { box, card, dice, goodsOf, paint, palletOf, planks, ribbed, texture } from "../kit3d";
import { between, mergeGeometries, MINT, mix, part, type Pose, type View } from "./show";

export type Story = "journey" | "check" | "file" | "lift" | "grow" | "plan" | "tank";
/** `real` is how much of the box is steel instead of lines, from 0 to 1. `goods` how many pallets are in it, `glass` whether you can look through the lines, `ship` and `truck` whether they are there. */
interface Moment { real: number; open: number; goods: number; glass: number; lift: number; hook: number; ship: number; truck: number; view: View }
const L = 6.06, W = 2.44, H = 2.59, DECK = 2.2, ABOARD = DECK + H + 0.12, ONROAD = 1.24, INK = "#00261f";
const v = (round: number, above: number, y: number, w: number, h: number, x = 0): View => ({ round, above, x, y, z: 0, w, h });
const none: Moment = { real: 0, open: 0, goods: 0, glass: 0, lift: 0, hook: 0, ship: 0, truck: 0, view: v(38, 13, 1.35, 7.6, 4.6) }, m = (x: Partial<Moment>): Moment => ({ ...none, ...x });
export const STORIES: Record<Story, Moment[]> = {
  journey: [
    m({ view: v(30, 12, 1.3, 8.4, 4.8) }),
    m({ real: 1, open: 1, goods: 1, view: v(56, 11, 1.35, 7.4, 4.6, 1.3) }),
    m({ real: 1, goods: 1, lift: 2.9, hook: 1, view: v(34, 5, 3.6, 8.2, 7) }),
    m({ real: 1, goods: 1, lift: ABOARD, ship: 1, view: v(33, 25, 4.4, 41, 16, 2.4) }),
    m({ real: 1, goods: 1, lift: ONROAD, truck: 1, view: v(36, 9, 2, 11.5, 5.4, -1) }),
    m({ real: 0, goods: 1, glass: 1, lift: ONROAD, truck: 1, view: v(28, 14, 2.3, 8.2, 5) }),
    m({ real: 1, open: 1, goods: 1, lift: ONROAD, truck: 1, view: v(56, 10, 2.3, 9, 5.4, 1) }),
  ],
  // What is in it, the papers beside it, the two compared, declared, released.
  check: [m({}), m({ goods: 1, glass: 1, view: v(30, 16, 1.35, 7.2, 4.6) }), m({ real: 0.5, goods: 1, glass: 1, view: v(24, 12, 1.35, 7.4, 4.6) }), m({ real: 1, goods: 1, view: v(42, 12, 1.35, 7.4, 4.6) }), m({ real: 1, goods: 1, lift: 1.9, hook: 1, view: v(40, 6, 2.9, 8, 6.2) })],
  file: [m({ real: 1, goods: 1, lift: 2.4, hook: 1, view: v(40, 6, 3.2, 8, 6.4) }), m({ real: 0, goods: 1, glass: 1, view: v(30, 15, 1.35, 7.2, 4.6) }), m({ real: 0.5, goods: 1, glass: 1, view: v(24, 12, 1.35, 7.4, 4.6) }), m({ real: 1, open: 1, goods: 1, view: v(58, 11, 1.35, 6.8, 4.6, 0.6) })],
  lift: [m({}), m({ real: 0.5, view: v(24, 12, 1.35, 7.4, 4.6) }), m({ real: 1, lift: 2.9, hook: 1, view: v(40, 5, 3.6, 8.2, 7) }), m({ real: 1, open: 1, goods: 1, view: v(58, 11, 1.35, 6.6, 4.6, 0.6) })],
  grow: [m({}), m({ real: 0.3, view: v(30, 12, 1.35, 7.4, 4.6) }), m({ real: 0.62, view: v(38, 12, 1.35, 7.4, 4.6) }), m({ real: 1, lift: ABOARD, ship: 1, view: v(33, 25, 4.4, 41, 16, 2.4) })],
  // A tank for liquids, from Saudi Arabia to Europe: the plan, the price, the factory, the ship, looked through at customs, delivered.
  tank: [m({}), m({ real: 0.5, view: v(24, 12, 1.35, 7.4, 4.6) }), m({ real: 1, lift: ONROAD, truck: 1, view: v(36, 9, 2, 11.5, 5.4, -1) }), m({ real: 1, lift: ABOARD, ship: 1, view: v(33, 25, 4.4, 41, 16, 2.4) }), m({ real: 0, goods: 1, glass: 1, view: v(30, 14, 1.35, 7.2, 4.6) }), m({ real: 1, goods: 1, lift: ONROAD, truck: 1, view: v(52, 10, 2, 10.5, 5.6, -0.6) })],
  plan: [m({ view: v(20, 12, 1.3, 7.2, 4.4) }), m({ real: 1, view: v(44, 12, 1.3, 7.2, 4.4) })],
};
/** When each thing happens on the way from one moment to the next. Doors close before a crane pulls, and open after the box stands. */
const early = [0.02, 0.36], late = [0.62, 0.98];
function pose(from: Moment, to: Moment, k: number): Omit<Moment, "view"> {
  const go = (n: Exclude<keyof Moment, "view">, [a, b]: number[]) => mix(from[n], to[n], part(k, a, b)), rises = to.lift > from.lift;
  return { real: go("real", to.open > from.open ? [0.04, 0.6] : [0.08, 0.92]), open: go("open", to.open > from.open ? [0.52, 0.9] : early), goods: go("goods", [0.6, 1]), glass: go("glass", to.glass > from.glass ? [0, 0.1] : [0.86, 1]), lift: go("lift", rises ? [0.4, 1] : [0.05, 0.7]), hook: go("hook", to.hook > from.hook ? [0.12, 0.42] : late), ship: go("ship", to.ship > from.ship ? [0.1, 0.5] : [0.3, 0.7]), truck: go("truck", to.truck > from.truck ? [0.45, 0.85] : [0.1, 0.5]) };
}

const wire = (parts: BufferGeometry[], angle: number, color: string, thick: number, cut: Plane[] = []) => {
  const all: number[] = []; for (const g of parts) all.push(...(new EdgesGeometry(g, angle).attributes.position.array as unknown as number[]));
  const mat = new LineMaterial({ color, linewidth: thick, transparent: true, clippingPlanes: cut }); const line = new LineSegments2(new LineSegmentsGeometry().setPositions(all), mat); line.frustumCulled = false; return { line, mat };
};
/** Something that stands in the scene as a drawing: thin lines, and dark sides that hide what is behind them. */
function drawn(scene: Scene, parts: BufferGeometry[], angle = 25) {
  const group = new Group(), side = new MeshBasicMaterial({ color: INK, transparent: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }), { line, mat } = wire(parts, angle, MINT, 1.6);
  group.add(new Mesh(mergeGeometries(parts), side), line); scene.add(group); return { group, show(x: number) { group.visible = x > 0.01; side.opacity = Math.min(1, x * 1.4); side.depthWrite = x > 0.6; mat.opacity = x * 0.85; } };
}

export const container = (name: Story) => (scene: Scene, sun: DirectionalLight, phone: boolean): Pose => {
  const story = STORIES[name], thick = phone ? 1.3 : 1.7; scene.environmentIntensity = 0.5; sun.intensity = 3.1; sun.position.set(6, 11, 7); Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 12, bottom: -10, far: 40 });
  const rim = new SpotLight(MINT, 150, 40, 0.6, 0.6); rim.position.set(-9, 6, -8); scene.add(rim, rim.target);
  // The plan stands on one side of the cut and the steel on the other.
  const keep = new Plane(new Vector3(-1, 0, 0), 0), rest = new Plane(new Vector3(1, 0, 0), 0);
  const steel = (o: object, cut = true) => new MeshStandardMaterial({ roughness: 0.5, metalness: 0.14, side: DoubleSide, clippingPlanes: cut ? [keep] : [], clipShadows: true, ...o });
  const skin = steel({ map: texture(phone ? 1024 : 2048, 1024, paint("#ffdd00", "")) }), frame = steel({ color: "#f2cd00" }), dark = steel({ color: "#1d2725" }), metal = steel({ color: "#b4bcb8", metalness: 0.8, roughness: 0.32 }), wood = steel({ map: texture(512, 512, planks, true), metalness: 0, roughness: 0.85 });
  const load = new Group(); scene.add(load); const lines: BufferGeometry[] = [], x = L / 2, z = W / 2, wall = H - 0.28, y0 = 0.16;
  const add = (g: BufferGeometry, mat: Material, to: Group = load) => { const it = new Mesh(g, mat); it.castShadow = it.receiveShadow = true; to.add(it); if (to === load) lines.push(g); };
  const tank = name === "tank"; if (tank) {
    const R = 1.1, ends: [number, number][] = [[0, 0], [0.35, 0.03], [0.75, 0.15], [1.0, 0.32], [R, 0.55]], long = L - 0.5, side = [...ends, ...ends.map(([a, b]) => [a, long - b] as [number, number]).reverse()].map(([a, b]) => new Vector2(a, b)), my = H / 2 + 0.06;
    const shell = new LatheGeometry(side, 48).rotateZ(-Math.PI / 2).translate(-long / 2, my, 0); shell.deleteAttribute("uv"); shell.setAttribute("uv", new Float32BufferAttribute([...Array(shell.attributes.position.count).keys()].flatMap(i => [shell.attributes.position.getX(i) / long + 0.5, (shell.attributes.position.getY(i) - my) / R / 2 + 0.5]), 2)); add(shell, skin);
    add(mergeGeometries([-1.75, -0.6, 0.6, 1.75].map(q => new CylinderGeometry(R + 0.03, R + 0.03, 0.09, 48, 1, true).rotateZ(Math.PI / 2).translate(q, my, 0))), frame);
    add(mergeGeometries([box(L - 0.9, 0.04, 0.5, 0, H - 0.02, 0), new CylinderGeometry(0.28, 0.28, 0.2, 24).translate(0, H, 0), new CylinderGeometry(0.12, 0.12, 0.34, 18).rotateZ(Math.PI / 2).translate(x - 0.2, 0.36, 0), ...[-0.55, -0.95].map(q => box(0.04, H - 0.4, 0.04, x - 0.02, H / 2, q)), ...[0.5, 0.85, 1.2, 1.55, 1.9].map(q => box(0.04, 0.03, 0.4, x - 0.02, q, -0.75))]), metal);
    add(mergeGeometries([-1, 1].flatMap(e => [-1, 1].map(s => { const l = Math.hypot(W - 0.3, 0.75); return box(0.1, 0.1, l).rotateX(s * 0.35).translate(e * (x - 0.08), H / 2 + s * 0.0, 0); }))), frame); add(mergeGeometries([-1, 1].flatMap(e => [-1, 1].map(s => box(0.5, 0.7, 0.1, e * 1.9, 0.42, s * 0.62)))), dark);
  } else {
  add(ribbed(L - 0.24, wall).translate(0, y0, z - 0.03), skin); add(ribbed(L - 0.24, wall).rotateY(Math.PI).translate(0, y0, -z + 0.03), skin); add(ribbed(W - 0.24, wall).rotateY(-Math.PI / 2).translate(-x + 0.03, y0, 0), skin);
  add(ribbed(L - 0.2, W - 0.12, 0.28, 0.02).rotateX(-Math.PI / 2).translate(0, H - 0.05, z - 0.06), skin);
  }
  add(mergeGeometries([...[z - 0.04, -z + 0.04].flatMap(q => [box(L - 0.3, 0.16, 0.08, 0, 0.08, q), box(L - 0.3, 0.1, 0.08, 0, H - 0.06, q)]), ...[-x + 0.05, x - 0.05].flatMap(q => [box(0.1, 0.16, W - 0.3, q, 0.08, 0), box(0.1, 0.12, W - 0.3, q, H - 0.07, 0)]), ...[-x + 0.08, x - 0.08].flatMap(a => [-z + 0.08, z - 0.08].map(b => box(0.16, H - 0.26, 0.16, a, H / 2, b)))]), frame);
  add(mergeGeometries([-x + 0.09, x - 0.09].flatMap(a => [-z + 0.09, z - 0.09].flatMap(b => [0.06, H - 0.06].map(c => box(0.19, 0.13, 0.19, a, c, b))))), dark); if (!tank) add(box(L - 0.2, 0.05, W - 0.2, 0, 0.15, 0), wood);
  // The doors, each on its own hinge at the far end.
  const wide = W / 2 - 0.17, doors = (tank ? [] : [1, -1]).map(s => {
    const hinge = new Group(), leaf = ribbed(wide, wall - 0.1, 0.4, 0.03), bars = mergeGeometries([0.28, 0.72].flatMap(q => [new CylinderGeometry(0.022, 0.022, wall - 0.06, 10).translate((q - 0.5) * wide, wall / 2, 0.05), box(0.05, 0.05, 0.05, (q - 0.5) * wide, 0.1, 0.05), box(0.05, 0.05, 0.05, (q - 0.5) * wide, wall - 0.15, 0.05), box(0.24, 0.035, 0.03, (q - 0.5) * wide + 0.08, 0.95, 0.075)])), seal = mergeGeometries([box(wide, 0.05, 0.03, 0, 0.02, 0.01), box(wide, 0.05, 0.03, 0, wall - 0.1, 0.01), box(0.05, wall - 0.1, 0.03, -wide / 2, wall / 2 - 0.05, 0.01), box(0.05, wall - 0.1, 0.03, wide / 2, wall / 2 - 0.05, 0.01)]);
    for (const [g, mat] of [[leaf, skin], [bars, metal], [seal, dark]] as const) { g.rotateY(Math.PI / 2).translate(0, 0, (-s * wide) / 2); add(g, mat, hinge); if (g !== bars) lines.push(g.clone().translate(x - 0.02, y0 + 0.02, s * (z - 0.14))); }
    hinge.position.set(x - 0.02, y0 + 0.02, s * (z - 0.14)); load.add(hinge); return { hinge, s };
  });
  const plan = wire(lines, 25, MINT, thick, [rest]), cover = new Mesh(tank ? lines[0].clone() : new BoxGeometry(L - 0.12, H - 0.1, W - 0.12).translate(0, H / 2, 0), new MeshBasicMaterial({ color: INK, clippingPlanes: [rest], polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })); load.add(plan.line, cover);
  const edge = new LineSegments2(new LineSegmentsGeometry().setPositions([[-0.02, -1], [-0.02, 1], [H + 0.14, 1], [H + 0.14, -1]].flatMap(([a, b], i, l) => { const [c, d] = l[(i + 1) % 4]; return [0, a, b * (z + 0.14), 0, c, d * (z + 0.14)]; })), new LineMaterial({ color: "#ffffff", linewidth: thick * 1.7 })); load.add(edge);
  // The goods, two pallets next to each other. They go in through the doors.
  const pine = steel({ color: "#a98352", metalness: 0, roughness: 0.9 }, false), goods = steel({ map: texture(256, 256, card), vertexColors: true, metalness: 0, roughness: 0.85 }, false), lamp = new PointLight(0xfff1cf, 0, 9); lamp.position.set(1.4, 2.3, 0); load.add(lamp);
  const r = dice(4), pallets = (tank ? [] : [3, 2, 1, 0]).flatMap(i => [1, -1].map(s => { const p = new Group(); add(palletOf(1.16, 1), pine, p); add(goodsOf(1.1, 0.95, 1.7 + r() * 0.16).translate(0, 0.145, 0), goods, p); p.position.set(0, 0.18, s * 0.56); load.add(p); return { p, x: x - 0.85 - i * 1.25 }; }));
  // In the tank stands a liquid, which you see when the tank is only lines.
  const wet = tank ? new Mesh(new CylinderGeometry(1.0, 1.0, L - 1.1, 40, 1, false, Math.PI, Math.PI).rotateZ(Math.PI / 2), new MeshStandardMaterial({ color: "#ffd800", roughness: 0.25, metalness: 0, side: DoubleSide, transparent: true, opacity: 0.85 })) : null; if (wet) { wet.position.y = H / 2 + 0.06; load.add(wet); }
  // The crane takes the box at its four corners.
  const crane = new Group(), grey = steel({ color: "#2a3633", roughness: 0.55 }, false), rope = steel({ color: "#8d9995", metalness: 0.7, roughness: 0.4 }, false);
  add(mergeGeometries([box(L - 0.1, 0.22, 0.3, 0, H + 0.75, 0), ...[-1, 1].map(s => box(0.24, 0.2, W, s * (x - 0.12), H + 0.72, 0)), box(1.3, 0.4, 1.1, 0, H + 1, 0), ...[-1, 1].flatMap(a => [-1, 1].map(b => box(0.1, 0.62, 0.1, a * (x - 0.1), H + 0.35, b * (z - 0.1))))]), grey, crane);
  add(mergeGeometries([-1, 1].flatMap(a => [-1, 1].map(b => new CylinderGeometry(0.02, 0.02, 14, 8).translate(a * 0.5, H + 8.2, b * 0.4)))), rope, crane); scene.add(crane);

  const uses = (n: "ship" | "truck") => story.some(s => s[n] > 0);
  const ship = uses("ship") ? (() => {
    const hull = new Shape(); hull.moveTo(-17.5, -5.2); hull.lineTo(13, -5.2); hull.quadraticCurveTo(19.5, -4, 23, 0); hull.quadraticCurveTo(19.5, 4, 13, 5.2); hull.lineTo(-17.5, 5.2); hull.closePath();
    const body = new ExtrudeGeometry(hull, { depth: DECK, bevelEnabled: false, curveSegments: 10 }).rotateX(-Math.PI / 2), all: BufferGeometry[] = [body, box(3, 11, 9.4, -15.6, DECK + 5.5, 0), box(2.2, 1.4, 11.6, -15.2, DECK + 11.2, 0)], q = dice(17);
    for (let i = -2; i <= 2; i++) for (let j = -1; j <= 2; j++) for (let k = 0; k < 3; k++) { const mine = i === 0 && j === 1 && k >= 1; if (mine || (k === 2 && (q() < 0.5 || (j >= 1 && i >= 0)))) continue; if (k >= 1 && j === 2 && i >= 0 && i < 2) continue; all.push(box(L, H, W, i * (L + 0.42), DECK + H / 2 + 0.04 + k * (H + 0.04), (j - 1) * (W + 0.1))); }
    return drawn(scene, all, 30);
  })() : null;
  const truck = uses("truck") ? (() => {
    const cab = new Shape(); cab.moveTo(0, 0.55); cab.lineTo(2.1, 0.55); cab.lineTo(2.1, 3.3); cab.lineTo(1.9, 3.5); cab.lineTo(0.42, 3.42); cab.lineTo(0.12, 1.95); cab.lineTo(0, 1.8); cab.closePath();
    const wheel = (a: number, b: number) => new CylinderGeometry(0.5, 0.5, 0.32, 26).rotateX(Math.PI / 2).translate(a, 0.5, b), shut = new Shape(); shut.moveTo(0.5, 2.05); shut.lineTo(1.5, 2.05); shut.lineTo(1.5, 3.1); shut.lineTo(0.68, 3.1); shut.closePath();
    return drawn(scene, [new ExtrudeGeometry(cab, { depth: 2.4, bevelEnabled: false }).translate(-x - 2.75, 0, -1.2), new ExtrudeGeometry(shut, { depth: 2.42, bevelEnabled: false }).translate(-x - 2.75, 0, -1.21), box(L + 1.9, 0.2, 0.9, -0.75, 1.0, 0), box(L + 0.1, 0.12, 2.3, 0, 1.16, 0), ...[-x - 2, -x + 0.35, x - 2.4, x - 1.15].flatMap(a => [wheel(a, 0.98), wheel(a, -0.98)])], 20);
  })() : null;

  return {
    seconds: story.slice(1).map(() => 2.4), clip: true,
    view: t => between(story.map(s => s.view), t),
    at(t) {
      const i = Math.min(Math.floor(t), story.length - 2), s = pose(story[i], story[i + 1], t - i), cut = mix(-x - 0.16, x + 0.16, s.real), whole = s.real > 0.999, empty = s.real < 0.001;
      keep.constant = whole ? 90 : cut; rest.constant = whole ? -90 : -cut; load.position.y = s.lift; edge.position.x = cut; edge.visible = !whole && !empty; plan.line.visible = !whole; cover.visible = !whole && s.glass < 0.5;
      for (const d of doors) d.hinge.rotation.y = -d.s * 2.05 * s.open;
      const seen = s.goods > 0 && (s.open > 0 || (s.glass >= 0.5 && !whole)); pallets.forEach((p, n) => { const k = part(s.goods, n * 0.08, 0.44 + n * 0.08), room = i > 0 && story[i].goods === 1 && story[i + 1].goods === 1 ? 1 : k; p.p.visible = seen && room > 0.01; p.p.position.x = p.x + (1 - room) * (x - p.x + 2.4); p.p.scale.setScalar(Math.min(1, room * 5)); }); lamp.intensity = 16 * s.open; if (wet) { wet.visible = s.goods > 0.01 && !whole && s.glass > 0.5; wet.scale.set(1, Math.max(0.01, s.goods), 1); }
      crane.visible = s.hook > 0.01; crane.position.y = s.lift + (1 - s.hook) * 7; ship?.show(s.ship); truck?.show(s.truck);
    },
  };
};
