/** Plays a small 3D story that belongs to a text. A scene knows only one thing: how everything stands at a moment `t`, where 0 is the first step, 1 the second and so on.
    So it can go forward, back and jump, and always ends in the same picture. It draws only while something moves. */
import { DirectionalLight, Group, LineBasicMaterial, LineSegments, MathUtils, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, ShadowMaterial, Vector3, type BufferGeometry, type Material, type Object3D, type PerspectiveCamera, type Scene } from "three";
import { mergeGeometries as merge } from "three/addons/utils/BufferGeometryUtils.js";
import { gsap } from "gsap";
import { box, dice, floorNet, open3d, texture } from "../kit3d";

/** Where the camera stands: degrees round the scene and above the floor, the point it looks at, and how much of the scene has to be in view, in metres. */
export interface View { round: number; above: number; x: number; y: number; z: number; w: number; h: number }
export interface Pose { at(t: number): void; view(t: number): View; /** How long each step takes to play, in seconds. */ seconds: number[]; /** Parts are cut off by a plane. */ clip?: boolean; /** Places in the scene that a text in the page follows. */ marks?: Record<string, Vector3> }
export interface Show { to(step: number): void; jump(step: number): void; /** Goes along with the scrolling of the page, a little behind it so that it stays smooth. */ follow(t: number): void; readonly now: number; onDraw?: (place: (mark: string) => { x: number; y: number }) => void }

export const YELLOW = "#ffe600", MINT = "#8fe0c8";
/** The share, from 0 to 1, of the part of `t` between two moments, with a soft start and end. */
export const part = (t: number, from: number, to: number) => MathUtils.smootherstep(t, from, to);
export const mix = MathUtils.lerp;
/** The view at `t`, between the views of the steps. */
export const between = (views: View[], t: number): View => { const i = Math.min(Math.floor(t), views.length - 2), k = part(t - i, 0, 1), a = views[i], b = views[i + 1]; return Object.fromEntries((Object.keys(a) as (keyof View)[]).map(n => [n, mix(a[n], b[n], k)])) as unknown as View; };
export const steel = (color: string, extra = {}) => new MeshStandardMaterial({ color, roughness: 0.52, metalness: 0.15, ...extra });
export function put(to: Object3D, g: BufferGeometry, m: Material | Material[], shadow = true): Mesh { const x = new Mesh(g, m); x.castShadow = x.receiveShadow = shadow; to.add(x); return x; }

/** A box in thin lines with clear sides: the plan of something, or the room that it takes. The lines keep their thickness when the size changes. */
export class Outline extends Group {
  #bars: Mesh[] = []; #side: Mesh; #line: MeshBasicMaterial; #glass: MeshBasicMaterial;
  constructor(public thick = 0.012, color = YELLOW) {
    super(); this.#line = new MeshBasicMaterial({ color, transparent: true, toneMapped: false }); this.#glass = new MeshBasicMaterial({ color, transparent: true, opacity: 0.07, depthWrite: false, toneMapped: false });
    for (let i = 0; i < 12; i++) this.#bars.push(put(this, box(1, 1, 1), this.#line, false)); this.#side = put(this, box(1, 1, 1), this.#glass, false);
  }
  /** Length, height and width. The box stands on its own origin. */
  size(l: number, h: number, w: number) {
    const e = this.thick, s = [-1, 1]; let i = 0;
    for (const a of s) for (const b of s) { const x = this.#bars[i++], y = this.#bars[i++], z = this.#bars[i++]; x.scale.set(l + e, e, e); x.position.set(0, a < 0 ? 0 : h, (b * w) / 2); y.scale.set(e, h, e); y.position.set((a * l) / 2, h / 2, (b * w) / 2); z.scale.set(e, e, w + e); z.position.set((a * l) / 2, b < 0 ? 0 : h, 0); }
    this.#side.scale.set(l, h, w); this.#side.position.y = h / 2; return this;
  }
  /** 0 is not there, 1 is clear. */
  show(share: number) { this.visible = share > 0.004; this.#line.opacity = share; this.#glass.opacity = share * 0.07; }
  color(c: string) { this.#line.color.set(c); this.#glass.color.set(c); }
}
/** A concrete floor that fades out into the dark, `size` metres across. */
export function concrete(scene: Scene, size: number, z = 0) {
  const map = texture(1024, 1024, (c, w) => {
    const r = dice(29); c.fillStyle = "#5d6d68"; c.fillRect(0, 0, w, w);
    for (let i = 0; i < 520; i++) { const x = r() * w, y = r() * w, q = 20 + r() * 110, g = c.createRadialGradient(x, y, 0, x, y, q); g.addColorStop(0, `rgba(${r() < 0.5 ? "150,170,163" : "20,38,34"},${0.03 + r() * 0.07})`); g.addColorStop(1, "transparent"); c.fillStyle = g; c.fillRect(x - q, y - q, q * 2, q * 2); }
    for (let i = 0; i < 90; i++) { c.strokeStyle = `rgba(15,26,24,${r() * 0.16})`; c.lineWidth = 1 + r() * 2; const x = r() * w, y = r() * w; c.beginPath(); c.moveTo(x, y); c.lineTo(x + r() * 40 - 20, y + r() * 160 - 80); c.stroke(); }
    const fade = c.createRadialGradient(w / 2, w / 2, w * 0.12, w / 2, w / 2, w * 0.5); fade.addColorStop(0, "rgba(0,0,0,.78)"); fade.addColorStop(1, "transparent"); c.globalCompositeOperation = "destination-in"; c.fillStyle = fade; c.fillRect(0, 0, w, w);
  });
  const floor = put(scene, new PlaneGeometry(size, size).rotateX(-Math.PI / 2), new MeshStandardMaterial({ map, transparent: true, depthWrite: false, roughness: 0.62, metalness: 0.05, envMapIntensity: 0.8 })); floor.castShadow = false; floor.position.set(0, 0.001, z); floor.renderOrder = -2;
}
export const lines = (g: BufferGeometry, opacity: number, color = MINT) => new LineSegments(g, new LineBasicMaterial({ color, transparent: true, opacity }));
/** One shape out of many. Some shapes of three.js have an index and others not, and they only go together without. */
export const mergeGeometries = (all: BufferGeometry[]) => merge(all.map(g => (g.index ? g.toNonIndexed() : g)));

export function play(canvas: HTMLCanvasElement, build: (scene: Scene, sun: DirectionalLight, phone: boolean) => Pose, /** Moves the scene aside, as a share of the width, to leave room for words. */ aside = () => 0): Show | null {
  const three = open3d(canvas); if (!three) return null; const { gl, scene, camera, sun, phone } = three;
  const shade = new Mesh(new PlaneGeometry(80, 80).rotateX(-Math.PI / 2), new ShadowMaterial({ opacity: 0.45, color: "#000d0a" })), net = floorNet(40); shade.receiveShadow = true; net.renderOrder = -1; scene.add(shade, net);
  const pose = build(scene, sun, phone), state = { t: 0 }, spot = new Vector3(); let timer = 0, moving: gsap.core.Tween | undefined;
  const draw = () => { timer = 0; pose.at(state.t); aim(camera, pose.view(state.t), 1 - Math.abs(aside()) * 1.8); gl.shadowMap.needsUpdate = true; gl.render(scene, camera); self.onDraw?.(name => { spot.copy(pose.marks![name]).project(camera); return { x: (spot.x + 1) * 50, y: (1 - spot.y) * 50 }; }); }, ask = () => { timer ||= requestAnimationFrame(draw); };
  const self: Show = {
    to(step) {
      moving?.kill(); const from = state.t; let long = 0; for (let i = 0; i < pose.seconds.length; i++) long += pose.seconds[i] * Math.max(0, Math.min(Math.max(from, step), i + 1) - Math.max(Math.min(from, step), i));
      // Somebody who scrolls fast, or back, doesn't wait for every movement.
      moving = gsap.to(state, { t: step, duration: step < from ? Math.min(1.6, long) : Math.min(long, Math.max(4.5, long / 2.4)), ease: "sine.inOut", onUpdate: ask });
    },
    follow(t) { moving?.kill(); moving = gsap.to(state, { t, duration: 0.7, ease: "power2.out", onUpdate: ask }); },
    jump(step) { moving?.kill(); state.t = step; ask(); }, get now() { return state.t; },
  };
  const size = () => { const { clientWidth: w, clientHeight: h } = canvas; if (!w || !h) return; gl.setSize(w, h, false); camera.aspect = w / h; if (aside()) camera.setViewOffset(w, h, -aside() * w, 0, w, h); else camera.clearViewOffset(); camera.updateProjectionMatrix(); draw(); };
  gl.localClippingEnabled = !!pose.clip;
  new ResizeObserver(size).observe(canvas); size(); return self;
}
function aim(camera: PerspectiveCamera, v: View, room: number) {
  const a = MathUtils.degToRad(v.round), b = MathUtils.degToRad(v.above), half = Math.tan(MathUtils.degToRad(camera.fov / 2)), far = Math.max(v.h / 2 / half, v.w / 2 / half / camera.aspect / room);
  camera.position.set(v.x + Math.sin(a) * Math.cos(b) * far, v.y + Math.sin(b) * far, v.z + Math.cos(a) * Math.cos(b) * far); camera.lookAt(v.x, v.y, v.z);
}
