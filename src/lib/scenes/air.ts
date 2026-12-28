/** Twelve cartons on a floor scale, packed loosely (0) and tightly (1). The yellow box is the room that an airline counts. The sizes are those of `PACKS` in ../load.ts. */
import { MeshStandardMaterial, Vector3, type Scene } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { PACKS } from "../load";
import { box, dice, texture } from "../kit3d";
import { mergeGeometries, mix, Outline, part, put, steel, type Pose } from "./show";

const TOP = 0.11, L = 0.4, H = 0.3;
/** x, height of the middle, z, turn in degrees, and whether it stands on its side. */
type Spot = [x: number, y: number, z: number, turn: number, side?: boolean];
/** The same carton in both: where it stands loosely, where it ends, when it goes, and how high it is lifted. */
const CARTONS: [Spot, Spot, number, number][] = [
  [[-0.4, 0.15, -0.2, 0], [-0.4, 0.15, -0.2, 0], 0, 0], [[0, 0.15, -0.2, 0], [0, 0.15, -0.2, 0], 0, 0], [[0.4, 0.15, -0.2, 0], [0.4, 0.15, -0.2, 0], 0, 0], [[-0.39, 0.15, 0.2, -2], [-0.4, 0.15, 0.2, 0], 0.02, 0], [[0.39, 0.15, 0.2, 2], [0.4, 0.15, 0.2, 0], 0.02, 0],
  [[-0.39, 0.45, -0.18, 4], [-0.4, 0.45, -0.2, 0], 0.04, 0], [[0.1, 0.45, -0.17, -6], [0, 0.45, -0.2, 0], 0.08, 0], [[-0.36, 0.45, 0.19, -4], [-0.4, 0.45, 0.2, 0], 0.12, 0], [[0.37, 0.45, 0.19, 5], [0.4, 0.45, 0.2, 0], 0.16, 0],
  [[-0.33, 0.8, 0.24, 5, true], [0, 0.15, 0.2, 0], 0.26, 0.24], [[0.24, 0.75, 0.02, 14], [0, 0.45, 0.2, 0], 0.46, 0.2], [[-0.33, 0.75, -0.16, -8], [0.4, 0.45, -0.2, 0], 0.62, 0.22],
];
export function air(scene: Scene): Pose {
  scene.environmentIntensity = 0.5;
  // The scale: a steel plate with a chequered top, in a dark frame.
  const plate = new MeshStandardMaterial({ map: texture(1024, 768, (c, w, h) => { c.fillStyle = "#7d8784"; c.fillRect(0, 0, w, h); const r = dice(5); for (let y = 0; y < h; y += 24) for (let x = 0; x < w; x += 24) { const odd = (x + y) / 24 % 2; c.save(); c.translate(x + 12, y + 12); c.rotate(odd ? 0.785 : -0.785); c.fillStyle = `rgba(222,232,228,${0.32 + r() * 0.16})`; c.fillRect(-8, -2, 16, 4); c.restore(); } for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(20,30,28,${r() * 0.1})`; c.fillRect(r() * w, r() * h, r() * 170, 2 + r() * 5); } }), roughness: 0.45, metalness: 0.55 });
  put(scene, box(1.56, 0.02, 1.16, 0, TOP - 0.01), plate); put(scene, mergeGeometries([box(1.62, 0.085, 0.05, 0, 0.0525, 0.6), box(1.62, 0.085, 0.05, 0, 0.0525, -0.6), box(0.05, 0.085, 1.2, 0.8, 0.0525), box(0.05, 0.085, 1.2, -0.8, 0.0525), box(1.5, 0.05, 1.1, 0, 0.06)]), steel("#232d2b", { roughness: 0.6 }));
  put(scene, mergeGeometries([-1, 1].flatMap(a => [-1, 1].map(b => box(0.1, 0.02, 0.1, a * 0.7, 0.01, b * 0.5)))), steel("#101514"));
  const plain = (long: boolean) => texture(512, 512, (c, w, h) => { const r = dice(long ? 11 : 23); c.fillStyle = "#b3916c"; c.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(${r() < 0.5 ? "255,238,210" : "84,52,20"},${r() * 0.06})`; c.fillRect(r() * w, r() * h, 90 * r(), 1); } for (let x = 0; x < w; x += 6) { c.fillStyle = "rgba(90,58,24,.035)"; c.fillRect(x, 0, 3, h); }
    c.fillStyle = "rgba(214,184,138,.75)"; if (long) c.fillRect(0, h * 0.44, w, h * 0.12); else { c.fillRect(w * 0.44, 0, w * 0.12, h * 0.2); } c.strokeStyle = "rgba(60,36,12,.5)"; c.lineWidth = 2; if (long) { c.beginPath(); c.moveTo(0, h / 2); c.lineTo(w, h / 2); c.stroke(); }
    const dark = c.createLinearGradient(0, 0, 0, h); dark.addColorStop(0, "rgba(50,28,8,.0)"); dark.addColorStop(1, `rgba(50,28,8,${long ? 0 : 0.28})`); c.fillStyle = dark; c.fillRect(0, 0, w, h); c.strokeStyle = "rgba(70,42,16,.35)"; c.lineWidth = 5; c.strokeRect(0, 0, w, h); });
  /** One side carries the shipping label and the arrows that say which way is up. */
  const label = texture(512, 384, (c, w, h) => { c.drawImage(plain(false).image as HTMLCanvasElement, 0, 0, w, h); c.fillStyle = "#f6f4ee"; c.fillRect(w * 0.56, h * 0.34, w * 0.34, h * 0.42); c.fillStyle = "#1b1b1b"; const r = dice(9); for (let x = 0; x < w * 0.27; x += 5) c.fillRect(w * 0.595 + x, h * 0.39, 1 + r() * 3, h * 0.13); for (let i = 0; i < 4; i++) c.fillRect(w * 0.595, h * (0.57 + i * 0.04), w * (0.12 + r() * 0.13), 4); c.strokeStyle = "rgba(38,26,14,.8)"; c.lineWidth = 6; for (const x of [0.13, 0.23]) { c.beginPath(); c.moveTo(w * x, h * 0.72); c.lineTo(w * x, h * 0.48); c.moveTo(w * (x - 0.03), h * 0.55); c.lineTo(w * x, h * 0.47); c.lineTo(w * (x + 0.03), h * 0.55); c.stroke(); } });
  const mat = (map: ReturnType<typeof texture>, tone: string) => new MeshStandardMaterial({ map, color: tone, roughness: 0.86, envMapIntensity: 0.75 }), long = plain(true), side = plain(false), shape = new RoundedBoxGeometry(L - 0.004, H - 0.003, L - 0.004, 2, 0.006), tones = ["#ffffff", "#ece4da", "#f6efe6"].map(t => [mat(side, t), mat(side, t), mat(long, t), mat(long, t), mat(label, t), mat(side, t)]);
  const all = CARTONS.map((c, i) => ({ c, m: put(scene, shape, tones[i % 3]) }));
  const room = new Outline(0.007); room.position.y = TOP; scene.add(room); const [loose, tight] = [PACKS.loose, PACKS.tight], marks = { height: new Vector3(), length: new Vector3(0, TOP - 0.02, loose.w / 2), width: new Vector3(loose.l / 2, TOP - 0.02, 0) };
  return {
    marks, seconds: [4.2], view: () => ({ round: 33, above: 17, x: 0, y: 0.43, z: 0, w: 2.25, h: 1.82 }),
    at(t) {
      for (const { c: [a, b, when, lift], m } of all) {
        const long = lift ? 0.3 : 0.16, k = part(t, when, when + long), over = lift ? part(t, when + long * 0.22, when + long * 0.7) : k, up = lift ? part(t, when, when + long * 0.4) * (1 - part(t, when + long * 0.55, when + long)) : 0, down = lift ? part(t, when + long * 0.55, when + long) : k;
        m.position.set(mix(a[0], b[0], over), TOP + mix(a[1], b[1], down) + up * lift, mix(a[2], b[2], over)); m.rotation.set((a[4] ? -Math.PI / 2 : 0) * (1 - over), ((a[3] * Math.PI) / 180) * (1 - over), 0);
      }
      const h = mix(loose.h, tight.h, part(t, 0.9, 1)); room.size(loose.l + 0.03, h + 0.015, loose.w + 0.03); room.show(1); marks.height.set(-loose.l / 2, TOP + h / 2, loose.w / 2);
    },
  };
}
