/** What all 3D on the website shares: the light, the camera, the floor, paint, wood, cardboard and pallets. Metres, y up.
    `open3d` gives nothing on a computer without fast graphics; the page then keeps its picture. */
import { AmbientLight, BoxGeometry, BufferGeometry, CanvasTexture, DirectionalLight, Float32BufferAttribute, Mesh, MeshBasicMaterial, NeutralToneMapping, PCFShadowMap, PerspectiveCamera, PlaneGeometry, PMREMGenerator, RepeatWrapping, Scene, SRGBColorSpace, WebGLRenderer } from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

export type Paint = (c: CanvasRenderingContext2D, w: number, h: number) => void;
/** A small random generator that always gives the same row, so that a box looks the same each time. */
export const dice = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
export function texture(w: number, h: number, paint: Paint, repeat = false): CanvasTexture {
  const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d")!, w, h);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; if (repeat) t.wrapS = t.wrapT = RepeatWrapping; return t;
}
/** Paint that has been at sea: streaks, scratches and rust at the bottom, with the name on it. */
export const paint = (color: string, name: string): Paint => (c, w, h) => {
  const r = dice(7); c.fillStyle = color; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(${r() < 0.5 ? "255,250,215" : "96,62,0"},${0.02 + r() * 0.045})`; c.fillRect(r() * w, r() * h * 0.7, 2 + r() * 9, h * (0.1 + r() * 0.5)); }
  for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(84,38,16,${0.1 + r() * 0.24})`; c.beginPath(); c.ellipse(r() * w, h * (0.9 + r() * 0.1), 3 + r() * 16, 2 + r() * 8, 0, 0, 7); c.fill(); }
  for (let i = 0; i < 40; i++) { c.strokeStyle = `rgba(255,235,220,${0.1 + r() * 0.16})`; c.lineWidth = 1 + r() * 1.6; const x = r() * w, y = r() * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + r() * 90 - 45, y + r() * 26 - 13); c.stroke(); }
  const shade = c.createLinearGradient(0, 0, 0, h); shade.addColorStop(0, "rgba(70,44,0,.3)"); shade.addColorStop(0.1, "rgba(70,44,0,.03)"); shade.addColorStop(0.62, "rgba(70,44,0,0)"); shade.addColorStop(1, "rgba(66,38,0,.42)"); c.fillStyle = shade; c.fillRect(0, 0, w, h);
  if (name) { c.fillStyle = "rgba(11,35,32,.94)"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `600 ${h * 0.3}px "Readex Pro", sans-serif`; c.save(); c.scale(1.6, 1); c.fillText(name, w / 3.2, h * 0.48); c.restore(); }
};
export const planks: Paint = (c, w, h) => { const r = dice(3); for (let y = 0; y < 8; y++) { c.fillStyle = `hsl(${26 + r() * 6} ${30 + r() * 8}% ${34 + r() * 8}%)`; c.fillRect(0, (y * h) / 8, w, h / 8 - 2); for (let i = 0; i < 26; i++) { c.fillStyle = `rgba(30,14,4,${r() * 0.16})`; c.fillRect(r() * w, (y * h) / 8 + r() * (h / 8), 40 + r() * 220, 1.5); } } };
export const card: Paint = (c, w, h) => { const r = dice(11); c.fillStyle = "#b88957"; c.fillRect(0, 0, w, h); for (let i = 0; i < 200; i++) { c.fillStyle = `rgba(${r() < 0.5 ? "255,240,215" : "90,56,22"},${r() * 0.07})`; c.fillRect(r() * w, r() * h, 60 * r(), 1 + r() * 2); } c.fillStyle = "rgba(206,176,130,.9)"; c.fillRect(0, h * 0.44, w, h * 0.12); c.fillStyle = "rgba(250,248,242,.95)"; c.fillRect(w * 0.62, h * 0.64, w * 0.26, h * 0.22); c.fillStyle = "#333"; for (let i = 0; i < 9; i++) c.fillRect(w * (0.65 + i * 0.023), h * 0.68, i % 3 ? 2 : 4, h * 0.1); };

export const box = (l: number, h: number, w: number, x = 0, y = 0, z = 0) => new BoxGeometry(l, h, w).translate(x, y, z);
/** A sheet of steel with ribs, standing in the x-y plane. The picture on it lies flat over the ribs, as real paint does. */
export function ribbed(long: number, high: number, step = 0.28, deep = 0.042): BufferGeometry {
  const n = Math.max(1, Math.round(long / step)), s = long / n, line: [number, number][] = []; for (let i = 0; i < n; i++) line.push([i * s, 0], [i * s + s * 0.26, 0], [i * s + s * 0.5, -deep], [i * s + s * 0.76, -deep]); line.push([long, 0]);
  const p: number[] = [], uv: number[] = [];
  for (let i = 0; i < line.length - 1; i++) { const [a, za] = line[i], [b, zb] = line[i + 1]; for (const [x, y, z] of [[a, 0, za], [b, 0, zb], [b, high, zb], [a, 0, za], [b, high, zb], [a, high, za]]) { p.push(x - long / 2, y, z); uv.push(x / long, y / high); } }
  const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(p, 3)); g.setAttribute("uv", new Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); return g;
}

/** Cartons on a pallet, a little uneven, darker near the floor. */
export function goodsOf(l: number, w: number, high: number): BufferGeometry {
  const across = Math.round(l / 0.4), deep = Math.round(w / 0.4), up = Math.max(1, Math.round(high / 0.34)), a = l / across, b = w / deep, c = high / up, r = dice(5), all: BufferGeometry[] = [];
  for (let i = 0; i < across; i++) for (let j = 0; j < deep; j++) for (let k = 0; k < up; k++) if (i === 0 || j === 0 || k === up - 1 || i === across - 1 || j === deep - 1) all.push(new BoxGeometry(a - 0.008, c - 0.006, b - 0.008).rotateY((r() - 0.5) * 0.012).translate((i + 0.5) * a - l / 2, (k + 0.5) * c, (j + 0.5) * b - w / 2));
  const g = mergeGeometries(all), at = g.attributes.position, shade: number[] = [];
  for (let i = 0; i < at.count; i++) { const foot = Math.min(1, 0.5 + at.getY(i) * 0.9), v = foot * (at.getY(i) > high - 0.02 ? 1 : 0.9); shade.push(v, v, v); }
  g.setAttribute("color", new Float32BufferAttribute(shade, 3)); return g;
}
/** The wooden pallet itself. */
export const palletOf = (l: number, w: number) => mergeGeometries([...[0, 1, 2, 3, 4].map(i => box(l, 0.022, w * 0.15, 0, 0.133, -w / 2 + w * (0.075 + i * 0.2125))), ...[-1, 0, 1].flatMap(i => [box(l, 0.022, w * 0.13, 0, 0.011, i * w * 0.435), ...[-1, 0, 1].map(j => box(0.12, 0.1, w * 0.13, j * (l / 2 - 0.07), 0.072, i * w * 0.435))])]);
/** A computer without a graphics card draws 3D in software, which makes the whole page slow. It gets the picture. Tests and our own pictures ask for 3D with #3d in the address, or #box for the container without a floor. */
function slow(): boolean {
  if (/^#(3d|box)$/.test(location.hash)) return false;
  const gl = document.createElement("canvas").getContext("webgl2"), info = gl?.getExtension("WEBGL_debug_renderer_info"); if (!gl) return true;
  const card = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)); gl.getExtension("WEBGL_lose_context")?.loseContext();
  return /swiftshader|llvmpipe|softpipe|basic render/i.test(card);
}

/** A canvas with a camera, daylight and shadows. `clip` allows a plane to cut through the scene. */
export function open3d(canvas: HTMLCanvasElement, clip = false) {
  if (slow()) return null;
  let gl: WebGLRenderer; try { gl = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power", failIfMajorPerformanceCaveat: true }); } catch { return null; }
  const phone = matchMedia("(max-width: 760px)").matches, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  gl.setPixelRatio(Math.min(devicePixelRatio, phone ? 1.6 : 2)); gl.toneMapping = NeutralToneMapping; gl.toneMappingExposure = 0.98; gl.shadowMap.enabled = true; gl.shadowMap.type = PCFShadowMap; gl.shadowMap.autoUpdate = false; gl.localClippingEnabled = clip;
  const scene = new Scene(), camera = new PerspectiveCamera(28, 1, 0.1, 120), pm = new PMREMGenerator(gl), room = new RoomEnvironment(); scene.environment = pm.fromScene(room, 0.03).texture; scene.environmentIntensity = 0.42; pm.dispose();
  const sun = new DirectionalLight(0xfff0dc, 2.9); sun.position.set(7, 9, 6); sun.castShadow = true; sun.shadow.mapSize.setScalar(phone ? 1024 : 2048); sun.shadow.normalBias = 0.03; sun.shadow.bias = -0.0002; sun.shadow.radius = 5; Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 7, bottom: -7, near: 1, far: 32 }); scene.add(sun, sun.target, new AmbientLight(0xcfe6dd, 0.12));
  return { gl, scene, camera, sun, phone, calm };
}
/** The floor: a net of one metre that fades out, as on a drawing. */
export function floorNet(size = 30): Mesh {
  const net = new Mesh(new PlaneGeometry(size, size).rotateX(-Math.PI / 2), new MeshBasicMaterial({ transparent: true, depthWrite: false, map: texture(2048, 2048, (c, w) => { c.strokeStyle = "rgba(143,224,200,.34)"; c.lineWidth = 2; for (let i = 0; i <= size; i++) { const q = (i * w) / size; c.beginPath(); c.moveTo(q, 0); c.lineTo(q, w); c.moveTo(0, q); c.lineTo(w, q); c.stroke(); } const fade = c.createRadialGradient(w / 2, w / 2, w * 0.1, w / 2, w / 2, w * 0.42); fade.addColorStop(0, "#000"); fade.addColorStop(1, "transparent"); c.globalCompositeOperation = "destination-in"; c.fillStyle = fade; c.fillRect(0, 0, w, w); }) })); net.position.y = 0.002; net.visible = location.hash !== "#box"; return net;
}
