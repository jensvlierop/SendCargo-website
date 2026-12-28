/** One pallet in a warehouse, in the five steps of the page about storage: its place is kept free, it is counted, it goes into the rack, comes out again and is counted once more. */
import { CylinderGeometry, DoubleSide, InstancedMesh, Matrix4, Color, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, Group, TorusGeometry, type BufferGeometry, type DirectionalLight, type Scene } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { box, card, dice, goodsOf, paint, palletOf, texture } from "../kit3d";
import { between, concrete, mergeGeometries, MINT, mix, Outline, part, put, steel, YELLOW, type Pose } from "./show";

const BAY = 2.8, LEVELS = [0, 2, 4], DEEP = 1.05, OUT = 2.7, TALL = 1.3, MINE = LEVELS[1] + 0.02, AWAY = OUT + 3.6;
const tube = (r: number, long: number, x = 0, y = 0, z = 0) => new CylinderGeometry(r, r, long, 24).rotateZ(Math.PI / 2).translate(x, y, z);
const soft = (l: number, h: number, w: number, r: number, x = 0, y = 0, z = 0): BufferGeometry => new RoundedBoxGeometry(l, h, w, 3, r).translate(x, y, z);

function rack(scene: Scene) {
  const holes = texture(64, 1024, (c, w, h) => { c.fillStyle = "#33524b"; c.fillRect(0, 0, w, h); c.fillStyle = "#0c1d19"; for (let y = 8; y < h; y += 32) for (const x of [16, 40]) c.fillRect(x, y, 8, 15); });
  const posts: BufferGeometry[] = [], thin: BufferGeometry[] = [], beams: BufferGeometry[] = [], feet: BufferGeometry[] = [];
  for (let i = -2; i <= 3; i++) {
    const x = (i - 0.5) * BAY; for (const z of [-DEEP / 2, DEEP / 2]) { posts.push(box(0.09, 5.9, 0.07, x, 2.95, z)); feet.push(box(0.17, 0.012, 0.15, x, 0.006, z)); }
    for (let k = 0; k < 6; k++) { const a = box(0.03, 1.36, 0.03).rotateX((k % 2 ? 1 : -1) * 0.86).translate(x, 0.75 + k * 0.9, 0); thin.push(a); } for (const y of [0.25, 5.7]) thin.push(box(0.03, 0.03, DEEP, x, y, 0));
    if (i < 3) for (const y of LEVELS.slice(1)) for (const z of [-DEEP / 2 - 0.02, DEEP / 2 + 0.02]) { const m = x + BAY / 2; beams.push(box(BAY - 0.09, 0.12, 0.045, m, y - 0.06, z), box(0.012, 0.2, 0.055, x + 0.05, y - 0.07, z), box(0.012, 0.2, 0.055, x + BAY - 0.05, y - 0.07, z)); }
  }
  put(scene, mergeGeometries(posts), new MeshStandardMaterial({ map: holes, roughness: 0.55, metalness: 0.3 })); put(scene, mergeGeometries([...thin, ...feet]), steel("#8b9692", { metalness: 0.55, roughness: 0.42 })); put(scene, mergeGeometries(beams), steel("#c3cbc7", { metalness: 0.35, roughness: 0.45 }));
}
/** What other customers have there: pallets of different heights, with a free place here and there. */
function stock(scene: Scene, goods: MeshStandardMaterial, pine: MeshStandardMaterial, film: MeshStandardMaterial) {
  const r = dice(41), heights = [0.85, 1.15, 1.45], spots: [number, number, number][][] = [[], [], []], m = new Matrix4(), tone = new Color();
  for (let b = -2; b <= 2; b++) LEVELS.forEach((y, l) => { for (let i = -1; i <= 1; i++) { const n = Math.floor(r() * 3), gone = r() < 0.12; if (gone || (b === 0 && l === 1 && i === 0)) continue; spots[n].push([b * BAY + i * 0.88 + (r() - 0.5) * 0.04, l ? y : 0, (r() - 0.5) * 0.05]); } });
  spots.forEach((list, n) => { const h = heights[n], parts: [BufferGeometry, MeshStandardMaterial][] = [[palletOf(1.16, 0.76), pine], [goodsOf(1.13, 0.73, h).translate(0, 0.145, 0), goods], [box(1.155, h - 0.04, 0.755, 0, 0.145 + h / 2), film]];
    parts.forEach(([g, mat], q) => { const x = new InstancedMesh(g, mat, list.length); list.forEach((s, i) => { x.setMatrixAt(i, m.makeRotationY(Math.PI / 2 + (r() - 0.5) * 0.03).setPosition(...s)); if (q === 1) x.setColorAt(i, tone.setHSL(0.08 + r() * 0.025, 0.03 + r() * 0.24, 0.34 + r() * 0.42)); }); x.castShadow = q < 2; x.receiveShadow = q < 2; x.frustumCulled = false; scene.add(x); }); });
}
/** A counterbalance truck with a closed cab. Its forks point to the rack, and its origin is the middle of the pallet on them. */
function lift() {
  const truck = new Group(), forks = new Group(), yellow = new MeshStandardMaterial({ map: texture(512, 512, paint("#d8b000", "")), roughness: 0.42, metalness: 0.1 }), dark = steel("#1c2523", { roughness: 0.6 }), metal = steel("#79837f", { metalness: 0.75, roughness: 0.35 }), rubber = steel("#141817", { roughness: 0.92, metalness: 0 }), glass = new MeshStandardMaterial({ color: "#0c1a18", roughness: 0.08, metalness: 0.4, transparent: true, opacity: 0.4 });
  put(truck, mergeGeometries([soft(1.06, 0.5, 1.5, 0.05, 0, 0.5, 1.72), soft(1.06, 0.6, 0.5, 0.06, 0, 0.86, 2.4), soft(1.0, 0.16, 0.42, 0.05, 0, 1.2, 2.36), box(1.0, 0.34, 0.5, 0, 0.92, 1.92), soft(1.1, 0.1, 0.55, 0.04, 0, 0.72, 1.12)]), yellow);
  put(truck, mergeGeometries([box(1.0, 0.16, 1.75, 0, 0.24, 1.75), ...[-1, 1].flatMap(s => [box(0.06, 1.28, 0.06, s * 0.47, 1.4, 1.08), box(0.06, 0.98, 0.06, s * 0.47, 1.56, 2.18), box(0.06, 0.06, 1.16, s * 0.47, 2.05, 1.63)]), ...[0, 1, 2, 3, 4].map(i => box(1.0, 0.045, 0.05, 0, 2.06, 1.1 + i * 0.265)), ...[0.78, 0.86, 0.94, 1.02].map(y => box(0.5, 0.03, 0.02, 0, y, 2.65)), box(1.065, 0.012, 1.0, 0, 0.6, 1.6), box(1.065, 0.3, 0.012, 0, 0.62, 1.42), box(1.065, 0.3, 0.012, 0, 0.62, 2.0), box(0.32, 0.05, 0.42, 0, 0.79, 1.36),
    // The seat, the dashboard and the wheel in the cab.
    soft(0.46, 0.12, 0.46, 0.05, 0, 1.12, 1.78), soft(0.44, 0.56, 0.12, 0.05, 0, 1.42, 2.02), box(0.8, 0.26, 0.14, 0, 0.92, 1.22), new CylinderGeometry(0.02, 0.02, 0.36, 10).rotateX(-0.7).translate(0, 1.12, 1.36), new TorusGeometry(0.15, 0.016, 8, 28).rotateX(Math.PI / 2 - 0.7).translate(0, 1.26, 1.47)]), dark);
  put(truck, mergeGeometries([-1, 1].map(s => box(0.07, 0.14, 0.02, s * 0.44, 1.06, 2.655))), steel("#a51d14", { roughness: 0.25 })); put(truck, mergeGeometries([-1, 1].map(s => box(0.012, 0.05, 0.9, s * 0.533, 0.45, 1.75))), steel("#e8efec", { roughness: 0.3 }));
  put(truck, mergeGeometries([box(0.88, 1.2, 0.012, 0, 1.4, 1.1), box(0.88, 0.8, 0.012, 0, 1.62, 2.17), box(0.012, 1.02, 0.98, 0.47, 1.5, 1.63), box(0.012, 1.02, 0.98, -0.47, 1.5, 1.63)]), glass);
  put(truck, mergeGeometries([[0.3, 1.12, 0.46], [0.24, 2.32, 0.46]].flatMap(([r, z, x]) => [-1, 1].map(s => tube(r, 0.22, s * x, r, z)))), rubber); put(truck, mergeGeometries([[0.3, 1.12, 0.46], [0.24, 2.32, 0.46]].flatMap(([r, z, x]) => [-1, 1].map(s => tube(r * 0.56, 0.235, s * x, r, z)))), metal);
  put(truck, mergeGeometries([-1, 1].flatMap(s => [box(0.07, 2.75, 0.13, s * 0.36, 1.47, 0.84), box(0.04, 2.6, 0.09, s * 0.27, 1.45, 0.82)])), dark); put(truck, mergeGeometries([tube(0.035, 0.7, 0, 2.8, 0.86), tube(0.035, 0.7, 0, 0.3, 0.86), ...[-1, 1].map(s => new CylinderGeometry(0.03, 0.03, 2.2, 16).translate(s * 0.17, 1.45, 0.86))]), metal);
  put(truck, mergeGeometries([-1, 1].map(s => new CylinderGeometry(0.06, 0.06, 0.05, 20).rotateX(Math.PI / 2).translate(s * 0.4, 1.95, 1.03))), new MeshBasicMaterial({ color: "#fff7d8" }));
  put(forks, mergeGeometries([-1, 1].flatMap(s => [box(0.12, 0.035, 1.12, s * 0.2, 0.072, 0.07), box(0.12, 0.55, 0.04, s * 0.2, 0.33, 0.64)])), metal); put(forks, mergeGeometries([box(0.82, 0.07, 0.05, 0, 0.2, 0.69), box(0.82, 0.07, 0.05, 0, 0.55, 0.69), ...[-2, -1, 0, 1, 2].map(i => box(0.025, 0.62, 0.03, i * 0.19, 0.86, 0.69)), box(0.82, 0.03, 0.03, 0, 1.16, 0.69)]), dark);
  truck.add(forks); return { truck, forks };
}
export function storage(scene: Scene, sun: DirectionalLight): Pose {
  sun.position.set(6, 10, 9); Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -8, far: 34 }); scene.environmentIntensity = 0.5;
  const goods = new MeshStandardMaterial({ map: texture(256, 256, card), roughness: 0.82, vertexColors: true, envMapIntensity: 0.7 }), pine = new MeshStandardMaterial({ color: "#a98352", roughness: 0.9, envMapIntensity: 0.6 }), film = new MeshStandardMaterial({ color: "#eef5f3", transparent: true, opacity: 0.15, roughness: 0.16, metalness: 0.1, depthWrite: false, envMapIntensity: 2.4 });
  concrete(scene, 26, 1.5); rack(scene); stock(scene, goods, pine, film);
  // The place on the floor where goods come in and go out.
  const mark = put(scene, new PlaneGeometry(1.5, 1.9).rotateX(-Math.PI / 2).translate(0, 0.006, OUT), new MeshBasicMaterial({ transparent: true, depthWrite: false, map: texture(300, 380, (c, w, h) => { c.strokeStyle = "rgba(255,230,0,.82)"; c.lineWidth = 16; c.strokeRect(12, 12, w - 24, h - 24); const r = dice(8); c.globalCompositeOperation = "destination-out"; for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(0,0,0,${r() * 0.5})`; c.fillRect(r() * w, r() * h, r() * 12, r() * 5); } }) }), false); mark.renderOrder = 1;
  const mine = new Group(); mine.rotation.y = Math.PI / 2; put(mine, palletOf(1.16, 0.76), pine); put(mine, goodsOf(1.13, 0.73, TALL).translate(0, 0.145, 0), new MeshStandardMaterial({ map: goods.map, color: "#fff3e0", roughness: 0.8, vertexColors: true, envMapIntensity: 0.8 })); put(mine, box(1.155, TALL - 0.04, 0.755, 0, 0.145 + TALL / 2), film, false); scene.add(mine);
  const place = new Outline(0.022), around = new Outline(0.018); place.size(0.86, 1.6, 1.24).position.set(0, MINE, 0); around.size(0.88, TALL + 0.2, 1.28); scene.add(place, around);
  /** The light that goes down along the goods while they are counted. */
  const beam = new Group(); beam.add(new Mesh(new PlaneGeometry(0.98, 1.38).rotateX(-Math.PI / 2), new MeshBasicMaterial({ color: YELLOW, transparent: true, opacity: 0.3, side: DoubleSide, depthWrite: false, toneMapped: false }))); const edge = new Outline(0.014).size(0.98, 0.001, 1.38); beam.add(edge); scene.add(beam);
  const { truck, forks } = lift(); scene.add(truck);
  const count = (t: number, from: number, z: number, color: string) => { const k = (t - from) / 0.36, on = k > 0 && k < 1; beam.visible = on; if (on) beam.position.set(0, mix(TALL + 0.24, 0.04, part(k, 0.05, 0.95)), z); around.position.set(0, 0, z); around.color(color); return part(t, from, from + 0.08); };
  const views = [{ round: 37, above: 13, x: 0, y: 2.35, z: 0.9, w: 6.6, h: 5.7 }, { round: 47, above: 15, x: 0, y: 1.35, z: 2.1, w: 5.4, h: 4.2 }, { round: 34, above: 9, x: -0.3, y: 2.3, z: 1.2, w: 6.6, h: 5.6 }, { round: 48, above: 12, x: -0.2, y: 1.8, z: 2, w: 6.8, h: 5.4 }, { round: 40, above: 15, x: 0, y: 1.35, z: 2.1, w: 5.4, h: 4.2 }];
  return {
    seconds: [4.5, 6.5, 5, 5], view: t => between(views, t),
    at(t) {
      // z is where the middle of the forks is, up how high they are, and `held` whether the pallet is on them.
      let z = OUT + 4.6, up = 0.14, held = true, pallet: [number, number] = [0, OUT], seen = 0;
      if (t <= 1) { z = mix(OUT + 4.6, OUT, part(t, 0, 0.36)); up = 0.14 * (1 - part(t, 0.36, 0.42)); if (t > 0.42) { held = false; z = mix(OUT, AWAY, part(t, 0.42, 0.66)); } seen = count(t, 0.6, OUT, YELLOW); }
      else if (t <= 2) {
        const k = t - 1; z = mix(AWAY, OUT, part(k, 0, 0.16)); up = 0; held = k > 0.16; seen = 1 - part(k, 0.1, 0.16); beam.visible = false;
        if (held) { up = mix(0, MINE + 0.12, part(k, 0.17, 0.42)); z = mix(OUT, 0, part(k, 0.38, 0.62)); up -= 0.12 * part(k, 0.62, 0.7); if (k > 0.7) { held = false; pallet = [MINE, 0]; z = mix(0, 1.6, part(k, 0.7, 0.85)); up = mix(MINE, 0.14, part(k, 0.84, 1)); z = mix(z, AWAY, part(k, 0.86, 1)); } }
      } else if (t <= 3) {
        const k = t - 2; held = false; pallet = [MINE, 0]; beam.visible = false; z = mix(AWAY, 1.6, part(k, 0, 0.26)); up = mix(0.14, MINE, part(k, 0, 0.28)); if (k > 0.3) z = mix(1.6, 0, part(k, 0.3, 0.46));
        if (k > 0.46) { held = true; up = MINE + 0.12 * part(k, 0.46, 0.54); z = mix(0, OUT, part(k, 0.54, 0.8)); up = mix(up, 1.0, part(k, 0.8, 1)); }
      } else {
        const k = t - 3; up = mix(1.0, 0, part(k, 0, 0.26)); z = OUT; if (k > 0.26) { held = false; up = 0; z = mix(OUT, AWAY, part(k, 0.28, 0.56)); } seen = count(k, 0.55, OUT, MINT);
      }
      truck.position.z = z; forks.position.y = up; mine.position.set(0, held ? up : pallet[0], held ? z : pallet[1]);
      around.show(seen); place.show(t < 2 ? 1 - part(t, 1.62, 1.8) : 0.8 * part(t, 2.62, 2.8) * (1 - part(t, 3, 3.3))); place.color(t < 2 ? YELLOW : MINT);
    },
  };
}
