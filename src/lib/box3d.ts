/** The container, the trailer and the pallets as real 3D, for the load planner and the opening story. Metres: x along the box with the doors at the far end, y up, z across.
    It only draws when something changes, so that a phone stays cool. `makeStage` gives nothing on a computer without fast graphics; the page then keeps its drawing or picture. */
import { AmbientLight, BoxGeometry, BufferGeometry, CanvasTexture, Color, CylinderGeometry, DirectionalLight, DoubleSide, EdgesGeometry, Float32BufferAttribute, Group, InstancedMesh, LineBasicMaterial, LineSegments, MathUtils, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, NeutralToneMapping, PCFShadowMap, PerspectiveCamera, Plane, PlaneGeometry, PMREMGenerator, RepeatWrapping, Scene, ShadowMaterial, SRGBColorSpace, Vector3, WebGLRenderer, type Material, type Object3D, type Texture } from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { BOXES, fits, floor, type Box, type Kind, type Load } from "./load";

const WALL = 0.05, FLOOR = 0.16;
type Paint = (c: CanvasRenderingContext2D, w: number, h: number) => void;
/** A small random generator that always gives the same row, so that a box looks the same each time. */
const dice = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
function texture(w: number, h: number, paint: Paint, repeat = false): CanvasTexture {
  const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d")!, w, h);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; if (repeat) t.wrapS = t.wrapT = RepeatWrapping; return t;
}
/** Paint that has been at sea: streaks, scratches and rust at the bottom, with the name on it. */
const paint = (color: string, name: string): Paint => (c, w, h) => {
  const r = dice(7); c.fillStyle = color; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(${r() < 0.5 ? "255,250,215" : "96,62,0"},${0.02 + r() * 0.045})`; c.fillRect(r() * w, r() * h * 0.7, 2 + r() * 9, h * (0.1 + r() * 0.5)); }
  for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(84,38,16,${0.1 + r() * 0.24})`; c.beginPath(); c.ellipse(r() * w, h * (0.9 + r() * 0.1), 3 + r() * 16, 2 + r() * 8, 0, 0, 7); c.fill(); }
  for (let i = 0; i < 40; i++) { c.strokeStyle = `rgba(255,235,220,${0.1 + r() * 0.16})`; c.lineWidth = 1 + r() * 1.6; const x = r() * w, y = r() * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + r() * 90 - 45, y + r() * 26 - 13); c.stroke(); }
  const shade = c.createLinearGradient(0, 0, 0, h); shade.addColorStop(0, "rgba(70,44,0,.3)"); shade.addColorStop(0.1, "rgba(70,44,0,.03)"); shade.addColorStop(0.62, "rgba(70,44,0,0)"); shade.addColorStop(1, "rgba(66,38,0,.42)"); c.fillStyle = shade; c.fillRect(0, 0, w, h);
  if (name) { c.fillStyle = "rgba(11,35,32,.94)"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `600 ${h * 0.3}px "Readex Pro", sans-serif`; c.save(); c.scale(1.6, 1); c.fillText(name, w / 3.2, h * 0.48); c.restore(); }
};
const planks: Paint = (c, w, h) => { const r = dice(3); for (let y = 0; y < 8; y++) { c.fillStyle = `hsl(${26 + r() * 6} ${30 + r() * 8}% ${34 + r() * 8}%)`; c.fillRect(0, (y * h) / 8, w, h / 8 - 2); for (let i = 0; i < 26; i++) { c.fillStyle = `rgba(30,14,4,${r() * 0.16})`; c.fillRect(r() * w, (y * h) / 8 + r() * (h / 8), 40 + r() * 220, 1.5); } } };
const card: Paint = (c, w, h) => { const r = dice(11); c.fillStyle = "#b88957"; c.fillRect(0, 0, w, h); for (let i = 0; i < 200; i++) { c.fillStyle = `rgba(${r() < 0.5 ? "255,240,215" : "90,56,22"},${r() * 0.07})`; c.fillRect(r() * w, r() * h, 60 * r(), 1 + r() * 2); } c.fillStyle = "rgba(206,176,130,.9)"; c.fillRect(0, h * 0.44, w, h * 0.12); c.fillStyle = "rgba(250,248,242,.95)"; c.fillRect(w * 0.62, h * 0.64, w * 0.26, h * 0.22); c.fillStyle = "#333"; for (let i = 0; i < 9; i++) c.fillRect(w * (0.65 + i * 0.023), h * 0.68, i % 3 ? 2 : 4, h * 0.1); };

const box = (l: number, h: number, w: number, x = 0, y = 0, z = 0) => new BoxGeometry(l, h, w).translate(x, y, z);
/** A sheet of steel with ribs, standing in the x-y plane. The picture on it lies flat over the ribs, as real paint does. */
function ribbed(long: number, high: number, step = 0.28, deep = 0.042): BufferGeometry {
  const n = Math.max(1, Math.round(long / step)), s = long / n, line: [number, number][] = []; for (let i = 0; i < n; i++) line.push([i * s, 0], [i * s + s * 0.26, 0], [i * s + s * 0.5, -deep], [i * s + s * 0.76, -deep]); line.push([long, 0]);
  const p: number[] = [], uv: number[] = [];
  for (let i = 0; i < line.length - 1; i++) { const [a, za] = line[i], [b, zb] = line[i + 1]; for (const [x, y, z] of [[a, 0, za], [b, 0, zb], [b, high, zb], [a, 0, za], [b, high, zb], [a, high, za]]) { p.push(x - long / 2, y, z); uv.push(x / long, y / high); } }
  const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(p, 3)); g.setAttribute("uv", new Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); return g;
}

export interface Look { /** Degrees round the box and above the floor. */ round: number; above: number; far: number; /** The point that the camera looks at. */ x?: number; y?: number }
export interface Stage {
  /** Puts a load in a box. Pallets that are new come in through the doors. */
  fill(kind: Box, load: Load): void;
  look(l: Partial<Look>): void; turn(by: number): void;
  /** 0 shut, 1 open. */ doors(open: number): void;
  /** 0 only the lines of the box, 1 the box itself. In between a light goes along it and turns the lines into steel. */ scan(share: number): void;
  /** 1 a whole box, 0 without the near wall and the roof. */ skin(solid: number): void;
  /** Sets how far the pallets are in, from 0 to 1, for somebody who scrolls. */ loaded(share: number): void;
  draw(): void; size(): void; stop(): void; readonly canvas: HTMLCanvasElement;
}
interface Options { /** The name on the side. */ name?: string; /** Keep the near wall, the roof and the doors. */ whole?: boolean }
type Pallet = { x: number; y: number; z: number; l: number; w: number; now: number; to: number; wait: number };

/** A computer without a graphics card draws 3D in software, which makes the whole page slow. It gets the picture. Tests and our own pictures ask for 3D with #3d in the address, or #box for the container without a floor. */
function slow(): boolean {
  if (/^#(3d|box)$/.test(location.hash)) return false;
  const gl = document.createElement("canvas").getContext("webgl2"), info = gl?.getExtension("WEBGL_debug_renderer_info"); if (!gl) return true;
  const card = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)); gl.getExtension("WEBGL_lose_context")?.loseContext();
  return /swiftshader|llvmpipe|softpipe|basic render/i.test(card);
}

export function makeStage(canvas: HTMLCanvasElement, { name = "", whole = false }: Options = {}): Stage | null {
  if (slow()) return null;
  let gl: WebGLRenderer; try { gl = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power", failIfMajorPerformanceCaveat: true }); } catch { return null; }
  const phone = matchMedia("(max-width: 760px)").matches, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  gl.setPixelRatio(Math.min(devicePixelRatio, phone ? 1.6 : 2)); gl.toneMapping = NeutralToneMapping; gl.toneMappingExposure = 0.98; gl.shadowMap.enabled = true; gl.shadowMap.type = PCFShadowMap; gl.shadowMap.autoUpdate = false; gl.localClippingEnabled = whole;
  const scene = new Scene(), camera = new PerspectiveCamera(28, 1, 0.1, 120), pm = new PMREMGenerator(gl), room = new RoomEnvironment(); scene.environment = pm.fromScene(room, 0.03).texture; scene.environmentIntensity = 0.42; pm.dispose();
  const sun = new DirectionalLight(0xfff0dc, 2.9); sun.position.set(7, 9, 6); sun.castShadow = true; sun.shadow.mapSize.setScalar(phone ? 1024 : 2048); sun.shadow.normalBias = 0.03; sun.shadow.bias = -0.0002; sun.shadow.radius = 5; Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 7, bottom: -7, near: 1, far: 32 }); scene.add(sun, sun.target, new AmbientLight(0xcfe6dd, 0.12));
  const wide = gl.capabilities.maxTextureSize >= 2048 && !phone ? 2048 : 1024;

  const steel = (map?: Texture, color = "#ffffff", extra = {}) => new MeshStandardMaterial({ map: map ?? null, color, roughness: 0.52, metalness: 0.12, side: DoubleSide, ...extra });
  const YELLOW = "#ffd800", sides = steel(texture(wide, wide / 4, paint(YELLOW, name))), plain = steel(texture(512, 512, paint(YELLOW, ""))), roof = steel(texture(512, 512, paint("#f2cb00", ""), true)), inner = steel(texture(1024, 512, paint("#dcb400", "")), "#ffffff", { envMapIntensity: 0.4, roughness: 0.66 }), frame = steel(undefined, "#eec400"), dark = steel(undefined, "#1d2725", { roughness: 0.6 }), metal = steel(undefined, "#aab2ae", { roughness: 0.34, metalness: 0.8 }), wood = new MeshStandardMaterial({ map: texture(512, 512, planks, true), color: "#c9bdb0", roughness: 0.85, envMapIntensity: 0.45 }), pine = new MeshStandardMaterial({ color: "#a98352", roughness: 0.9, envMapIntensity: 0.6 }), goods = new MeshStandardMaterial({ map: texture(256, 256, card), roughness: 0.82, vertexColors: true, envMapIntensity: 0.7 }), film = new MeshStandardMaterial({ color: "#eef5f3", transparent: true, opacity: 0.17, roughness: 0.16, metalness: 0.1, depthWrite: false, envMapIntensity: 2.4 }), rubber = new MeshStandardMaterial({ color: "#1b1f1e", roughness: 0.9 });
  // The near wall and the roof fade, so they have a paint of their own.
  const nearPaint = sides.clone(), roofPaint = roof.clone(), nearFrame = frame.clone(), nearDark = dark.clone(); for (const m of [nearPaint, roofPaint, nearFrame, nearDark]) m.transparent = true;
  const ground = new Mesh(new PlaneGeometry(60, 60).rotateX(-Math.PI / 2), new ShadowMaterial({ opacity: 0.42, color: "#000d0a" })); ground.receiveShadow = true; scene.add(ground);
  /** The soft dark under the box, where no light comes. */
  const under = new Mesh(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new MeshBasicMaterial({ transparent: true, depthWrite: false, map: texture(256, 128, (c, w, h) => { c.filter = "blur(14px)"; c.fillStyle = "rgba(0,28,22,.75)"; c.fillRect(26, 26, w - 52, h - 52); }) })); under.position.y = 0.004; scene.add(under);
  /** The floor: a net of one metre that fades out, as on a drawing. */
  const net = new Mesh(new PlaneGeometry(30, 30).rotateX(-Math.PI / 2), new MeshBasicMaterial({ transparent: true, depthWrite: false, map: texture(2048, 2048, (c, w) => { c.strokeStyle = "rgba(143,224,200,.34)"; c.lineWidth = 2; for (let i = 0; i <= 30; i++) { const q = (i * w) / 30; c.beginPath(); c.moveTo(q, 0); c.lineTo(q, w); c.moveTo(0, q); c.lineTo(w, q); c.stroke(); } const fade = c.createRadialGradient(w / 2, w / 2, w * 0.1, w / 2, w / 2, w * 0.42); fade.addColorStop(0, "#000"); fade.addColorStop(1, "transparent"); c.globalCompositeOperation = "destination-in"; c.fillStyle = fade; c.fillRect(0, 0, w, w); }) })); net.position.y = 0.002; net.visible = location.hash !== "#box"; scene.add(net);
  const shell = new Group(), stock = new Group(); scene.add(shell, stock);
  // The scan: steel shows on one side of a plane that goes along the box, and lines on the other side.
  const steelSide = new Plane(new Vector3(-1, 0, 0), 99), lineSide = new Plane(new Vector3(1, 0, 0), 99), ink = new LineBasicMaterial({ color: "#ffe600", transparent: true, opacity: 0.62, clippingPlanes: [lineSide] }), light = new Group(), lines: LineSegments[] = [];
  if (whole) for (const x of [sides, plain, roof, inner, frame, dark, metal, wood, nearPaint, roofPaint, nearFrame, nearDark]) { x.clippingPlanes = [steelSide]; x.clipShadows = true; }
  const sheet = new PlaneGeometry(3.1, 3).rotateY(Math.PI / 2).translate(0, 1.35, 0); light.add(new Mesh(sheet, new MeshBasicMaterial({ color: "#ffe600", transparent: true, opacity: 0.13, side: DoubleSide, depthWrite: false })), new LineSegments(new EdgesGeometry(sheet), new LineBasicMaterial({ color: "#ffe600" }))); light.visible = false; scene.add(light);
  const put = (g: BufferGeometry, m: Material, to: Object3D = shell, cast = true) => { const x = new Mesh(g, m); x.castShadow = cast; x.receiveShadow = true; to.add(x); return x; };
  const empty = (g: Group) => { g.traverse(x => { (x as Mesh).geometry?.dispose(); }); g.clear(); };

  let kind: Box | "" = "", inside = BOXES.c20, near: Mesh[] = [], leaves: Group[] = [], pallets: Pallet[] = [], wooden: InstancedMesh | null = null, cartons: InstancedMesh | null = null, films: InstancedMesh | null = null, byHand = -1, base = FLOOR;
  function build(k: Box) {
    kind = k; inside = BOXES[k]; near = []; leaves = []; lines.length = 0; empty(shell); const L = inside.long + WALL * 2, W = inside.wide + WALL * 2, H = 2.59, truck = k === "truck"; base = truck ? 1.16 : FLOOR;
    under.scale.set(L + 1.1, 1, W + 1.1); const deck = box(L, 0.05, W, 0, base - 0.025, 0), uv = deck.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * (L / 3)); put(deck, wood);
    if (truck) {
      put(mergeGeometries([box(L, 0.16, 0.12, 0, base - 0.13, W / 2 - 0.06), box(L, 0.16, 0.12, 0, base - 0.13, -W / 2 + 0.06), box(L * 0.86, 0.24, 0.14, 0.4, base - 0.3, 0.5), box(L * 0.86, 0.24, 0.14, 0.4, base - 0.3, -0.5), box(0.1, 0.12, W, L / 2 - 0.05, base - 0.2, 0)]), dark);
      const wheel = (x: number, z: number) => new CylinderGeometry(0.5, 0.5, 0.34, 28).rotateX(Math.PI / 2).translate(x, 0.5, z), rim = (x: number, z: number) => new CylinderGeometry(0.27, 0.27, 0.36, 20).rotateX(Math.PI / 2).translate(x, 0.5, z), axles = [L / 2 - 1.5, L / 2 - 2.85, L / 2 - 4.2].flatMap(x => [1, -1].map(s => [x, s * (W / 2 - 0.2)] as const));
      put(mergeGeometries(axles.map(a => wheel(...a))), rubber); put(mergeGeometries(axles.map(a => rim(...a))), metal); put(mergeGeometries([1, -1].map(s => box(0.12, 0.92, 0.12, -L / 2 + 2.6, 0.46, s * 0.72))), dark);
      const high = 2.7, back = ribbed(W, high, 0.3, 0.03); put(back.rotateY(Math.PI / 2).translate(-L / 2, base, 0), steel(undefined, "#e9efec"));
      const curtain = ribbed(L, high, 0.42, 0.03); put(curtain.translate(0, base, -W / 2), steel(texture(wide, wide / 4, (c, w, h) => { c.fillStyle = "#0a5b4b"; c.fillRect(0, 0, w, h); if (name) { c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `600 ${h * 0.36}px "Readex Pro", sans-serif`; c.save(); c.scale(0.8, 1); c.fillText(name, w / 1.6, h * 0.5); c.restore(); } }), "#fff", { roughness: 0.7, metalness: 0 }));
      put(mergeGeometries([box(L, 0.1, 0.08, 0, base + high, -W / 2), box(0.08, 0.1, W, -L / 2, base + high, 0), ...[-L / 2, L / 2].map(x => box(0.09, high, 0.09, x, base + high / 2, -W / 2)), box(0.09, high, 0.09, -L / 2, base + high / 2, W / 2)]), metal); return;
    }
    const wall = H - FLOOR - 0.06, x = L / 2, z = W / 2;
    put(mergeGeometries([box(L, 0.15, 0.06, 0, 0.12, -z + 0.03), box(L, 0.08, 0.07, 0, H - 0.05, -z + 0.03), ...[-x + 0.06, x - 0.06].map(q => box(0.12, H - 0.1, 0.12, q, H / 2, -z + 0.06)), box(0.08, 0.15, W, -x + 0.04, 0.12, 0), box(0.08, 0.1, W, -x + 0.04, H - 0.06, 0), box(0.1, 0.15, W, x - 0.05, 0.12, 0), box(0.12, H - 0.1, 0.12, -x + 0.06, H / 2, z - 0.06), box(L, 0.15, 0.06, 0, 0.12, z - 0.03)]), frame);
    put(mergeGeometries([-x + 0.09, x - 0.09].flatMap(a => [-z + 0.08, z - 0.08].flatMap(b => [0.06, H - 0.06].filter(c => c < 1 || b < 0).map(c => box(0.2, 0.13, 0.18, a, c, b))))), dark);
    put(ribbed(L - 0.2, wall).translate(0, FLOOR, -z + 0.04), inner); put(ribbed(W - 0.2, wall).rotateY(Math.PI / 2).translate(-x + 0.04, FLOOR, 0), inner);
    if (!whole) return;
    near.push(put(ribbed(L - 0.2, wall).translate(0, FLOOR, z - 0.02), nearPaint), put(ribbed(L - 0.2, W - 0.1, 0.4, 0.02).rotateX(-Math.PI / 2).translate(0, H - 0.05, z - 0.05), roofPaint), put(mergeGeometries([box(L, 0.08, 0.07, 0, H - 0.05, z - 0.03), box(0.12, H - 0.1, 0.12, x - 0.06, H / 2, z - 0.06), box(0.12, 0.14, W, x - 0.06, H - 0.08, 0)]), nearFrame), put(mergeGeometries([-x + 0.09, x - 0.09].map(a => box(0.2, 0.13, 0.18, a, H - 0.06, z - 0.08))), nearDark));
    for (const s of [1, -1]) {
      const leaf = new Group(), w = z - 0.13; leaf.position.set(x, 0, s * (z - 0.12)); shell.add(leaf); leaves.push(leaf);
      put(ribbed(w, H - 0.36, 0.5, 0.025).rotateY(Math.PI / 2).translate(0, 0.2, (-s * w) / 2), plain, leaf);
      const bars = [0.24, 0.74].map(q => -s * w * q); put(mergeGeometries(bars.flatMap(b => [new CylinderGeometry(0.022, 0.022, H - 0.3, 10).translate(0.055, H / 2, b), box(0.07, 0.05, 0.13, 0.05, 0.62, b), box(0.07, 0.05, 0.13, 0.05, 1.9, b), box(0.03, 0.045, 0.42, 0.09, 1.12, b + s * 0.16)])), metal, leaf);
    }
    const all: Mesh[] = []; shell.traverse(x => { if ((x as Mesh).isMesh) all.push(x as Mesh); }); for (const x of all) { const l = new LineSegments(new EdgesGeometry(x.geometry, 24), ink); lines.push(l); x.parent!.add(l); }
  }
  function goodsOf(l: number, w: number, high: number): BufferGeometry {
    const across = Math.round(l / 0.4), deep = Math.round(w / 0.4), up = Math.max(1, Math.round(high / 0.34)), a = l / across, b = w / deep, c = high / up, r = dice(5), all: BufferGeometry[] = [];
    for (let i = 0; i < across; i++) for (let j = 0; j < deep; j++) for (let k = 0; k < up; k++) if (i === 0 || j === 0 || k === up - 1 || i === across - 1 || j === deep - 1) all.push(new BoxGeometry(a - 0.008, c - 0.006, b - 0.008).rotateY((r() - 0.5) * 0.012).translate((i + 0.5) * a - l / 2, (k + 0.5) * c, (j + 0.5) * b - w / 2));
    const g = mergeGeometries(all), at = g.attributes.position, shade: number[] = [];
    for (let i = 0; i < at.count; i++) { const foot = Math.min(1, 0.5 + at.getY(i) * 0.9), v = foot * (at.getY(i) > high - 0.02 ? 1 : 0.9); shade.push(v, v, v); }
    g.setAttribute("color", new Float32BufferAttribute(shade, 3)); return g;
  }
  const palletOf = (l: number, w: number) => mergeGeometries([...[0, 1, 2, 3, 4].map(i => box(l, 0.022, w * 0.15, 0, 0.133, -w / 2 + w * (0.075 + i * 0.2125))), ...[-1, 0, 1].flatMap(i => [box(l, 0.022, w * 0.13, 0, 0.011, i * w * 0.435), ...[-1, 0, 1].map(j => box(0.12, 0.1, w * 0.13, j * (l / 2 - 0.07), 0.072, i * w * 0.435))])]);
  const m = new Matrix4(), tint = new Color();
  /** Puts every pallet where it is now. One that is out has no size. */
  const place = () => {
    if (!wooden || !cartons) return;
    pallets.forEach((p, i) => {
      if (p.now <= 0.001) m.makeScale(0, 0, 0); else { const e = 1 - (1 - p.now) ** 3; m.makeRotationY(p.l === 1.2 ? 0 : Math.PI / 2).setPosition(p.x + (1 - e) * (inside.long / 2 - p.x + 2.4), base + p.y, p.z); }
      wooden!.setMatrixAt(i, m); cartons!.setMatrixAt(i, m); films!.setMatrixAt(i, m);
    });
    wooden.instanceMatrix.needsUpdate = cartons.instanceMatrix.needsUpdate = films!.instanceMatrix.needsUpdate = true; gl.shadowMap.needsUpdate = true;
  };
  let shape = "", before = 0, timer = 0, dirty = true;
  const step = (now: number) => {
    timer = 0; const d = Math.min(0.05, (now - before) / 1000 || 0.016); before = now; let busy = false;
    if (byHand < 0) for (const p of pallets) { if (p.wait > 0) { p.wait -= d; busy = true; } else if (p.now !== p.to) { p.now = calm ? p.to : MathUtils.clamp(p.now + Math.sign(p.to - p.now) * d * 2.4, 0, 1); if (Math.abs(p.now - p.to) < 0.001) p.now = p.to; busy = true; } }
    if (busy) { place(); dirty = true; } if (dirty) { dirty = false; gl.render(scene, camera); } if (busy) ask(); else before = 0;
  };
  const ask = () => { timer ||= requestAnimationFrame(step); }, draw = () => { dirty = true; ask(); };
  const ways: Look = { round: 34, above: 20, far: 14 };
  const aim = () => { const a = MathUtils.degToRad(ways.round), b = MathUtils.degToRad(ways.above), far = ways.far * Math.max(1, 1.45 / camera.aspect), x = ways.x ?? 0, y = ways.y ?? 1.1; camera.position.set(x + Math.sin(a) * Math.cos(b) * far, y + Math.sin(b) * far, Math.cos(a) * Math.cos(b) * far); camera.lookAt(x, y, 0); draw(); };
  const self: Stage = {
    canvas,
    fill(k, load: Load) {
      if (k !== kind) { build(k); pallets = []; shape = ""; gl.shadowMap.needsUpdate = true; }
      const f = fits(k, load), high = Math.max(0.1, load.height / 100 - 0.15), short = load.kind === ("euro" satisfies Kind) ? 0.8 : 1, key = `${load.kind}${load.height}${load.stack}`, spots: Pallet[] = [];
      for (let up = 0; up < f.layers; up++) for (const p of floor(k, load.kind)) spots.push({ x: p.x + p.l / 2 - inside.long / 2, y: (up * load.height) / 100, z: p.y + p.w / 2 - inside.wide / 2, l: p.l, w: p.w, now: 0, to: 0, wait: 0 });
      if (key !== shape || spots.length !== pallets.length) {
        const kept = pallets; pallets = spots; pallets.forEach((p, i) => { p.now = kept[i]?.now ?? 0; }); shape = key; empty(stock); wooden?.dispose(); cartons?.dispose(); films?.dispose();
        // Every pallet is drawn 1.2 m across; the ones that stand the other way are turned with their own matrix.
        wooden = new InstancedMesh(palletOf(1.16, short - 0.04), pine, spots.length); cartons = new InstancedMesh(goodsOf(1.13, short - 0.07, high).translate(0, 0.145, 0), goods, spots.length);
        films = new InstancedMesh(box(1.155, high - 0.05, short - 0.045, 0, 0.145 + high / 2, 0), film, spots.length); films.frustumCulled = false; stock.add(films);
        const r = dice(19); for (const x of [wooden, cartons]) { x.castShadow = x.receiveShadow = true; x.frustumCulled = false; stock.add(x); } spots.forEach((_, i) => cartons!.setColorAt(i, tint.setHSL(0.08 + r() * 0.02, 0.22, 0.66 + r() * 0.26)));
      }
      let n = 0; pallets.forEach((p, i) => { const to = i < f.first ? 1 : 0; if (to !== p.to && to) p.wait = calm ? 0 : n++ * 0.035; p.to = to; if (calm) p.now = to; }); place(); draw();
    },
    look(l) { Object.assign(ways, l); aim(); }, turn(by) { ways.round = MathUtils.clamp(ways.round + by, -78, 78); aim(); },
    doors(open) { leaves.forEach((l, i) => { l.rotation.y = (i ? 1 : -1) * open * Math.PI * -1.4; }); gl.shadowMap.needsUpdate = true; draw(); },
    scan(share) { const at = MathUtils.lerp(-inside.long / 2 - 0.4, inside.long / 2 + 0.4, share), busy = share < 0.999; steelSide.constant = busy ? at : 99; lineSide.constant = -at; for (const l of lines) l.visible = busy; light.visible = busy && share > 0.001; light.position.x = at; under.visible = share > 0.5; gl.shadowMap.needsUpdate = true; draw(); },
    skin(solid) { for (const x of near) { x.visible = solid > 0.01; x.castShadow = solid > 0.5; (x.material as Material).opacity = solid; (x.material as Material).depthWrite = solid > 0.98; } gl.shadowMap.needsUpdate = true; draw(); },
    loaded(share) { byHand = share; const n = pallets.filter(p => p.to).length; pallets.forEach((p, i) => { p.now = p.to ? MathUtils.clamp(share * (n * 0.55 + 1) - i * 0.55, 0, 1) : 0; }); place(); draw(); },
    draw, size() { const { clientWidth: w, clientHeight: h } = canvas; if (!w || !h) return; gl.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); aim(); },
    stop() { cancelAnimationFrame(timer); empty(shell); empty(stock); gl.dispose(); },
  };
  new ResizeObserver(() => self.size()).observe(canvas); self.size(); return self;
}
