/** The container, the trailer and the pallets as real 3D, for the load planner. Metres: x along the box with the doors at the far end, y up, z across.
    It only draws when something changes, so that a phone stays cool. `makeStage` gives nothing on a computer without fast graphics; the page then keeps its drawing or picture. */
import { BufferGeometry, Color, CylinderGeometry, DoubleSide, Group, InstancedMesh, MathUtils, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, ShadowMaterial, type Material, type Object3D, type Texture } from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { box, card, dice, floorNet, goodsOf, open3d, paint, palletOf, planks, ribbed, texture } from "./kit3d";
import { BOXES, fits, floor, type Box, type Kind, type Load } from "./load";

const WALL = 0.05, FLOOR = 0.16;
export interface Look { /** Degrees round the box and above the floor. */ round: number; above: number; far: number; /** The point that the camera looks at. */ x?: number; y?: number }
export interface Stage {
  /** Puts a load in a box. Pallets that are new come in through the doors. */
  fill(kind: Box, load: Load): void;
  look(l: Partial<Look>): void; turn(by: number): void;
  draw(): void; size(): void; stop(): void; readonly canvas: HTMLCanvasElement;
}
type Pallet = { x: number; y: number; z: number; l: number; w: number; now: number; to: number; wait: number };

export function makeStage(canvas: HTMLCanvasElement, /** What stands on the side. */ name = ""): Stage | null {
  const base3d = open3d(canvas); if (!base3d) return null; const { gl, scene, camera, phone, calm } = base3d;
  const wide = gl.capabilities.maxTextureSize >= 2048 && !phone ? 2048 : 1024;

  const steel = (map?: Texture, color = "#ffffff", extra = {}) => new MeshStandardMaterial({ map: map ?? null, color, roughness: 0.52, metalness: 0.12, side: DoubleSide, ...extra });
  const inner = steel(texture(1024, 512, paint("#dcb400", "")), "#ffffff", { envMapIntensity: 0.4, roughness: 0.66 }), frame = steel(undefined, "#eec400"), dark = steel(undefined, "#1d2725", { roughness: 0.6 }), metal = steel(undefined, "#aab2ae", { roughness: 0.34, metalness: 0.8 }), wood = new MeshStandardMaterial({ map: texture(512, 512, planks, true), color: "#c9bdb0", roughness: 0.85, envMapIntensity: 0.45 }), pine = new MeshStandardMaterial({ color: "#a98352", roughness: 0.9, envMapIntensity: 0.6 }), goods = new MeshStandardMaterial({ map: texture(256, 256, card), roughness: 0.82, vertexColors: true, envMapIntensity: 0.7 }), film = new MeshStandardMaterial({ color: "#eef5f3", transparent: true, opacity: 0.17, roughness: 0.16, metalness: 0.1, depthWrite: false, envMapIntensity: 2.4 }), rubber = new MeshStandardMaterial({ color: "#1b1f1e", roughness: 0.9 });
  const ground = new Mesh(new PlaneGeometry(60, 60).rotateX(-Math.PI / 2), new ShadowMaterial({ opacity: 0.42, color: "#000d0a" })); ground.receiveShadow = true; scene.add(ground);
  /** The soft dark under the box, where no light comes. */
  const under = new Mesh(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new MeshBasicMaterial({ transparent: true, depthWrite: false, map: texture(256, 128, (c, w, h) => { c.filter = "blur(14px)"; c.fillStyle = "rgba(0,28,22,.75)"; c.fillRect(26, 26, w - 52, h - 52); }) })); under.position.y = 0.004; scene.add(under);
  scene.add(floorNet());
  const shell = new Group(), stock = new Group(); scene.add(shell, stock);
  const put = (g: BufferGeometry, m: Material, to: Object3D = shell, cast = true) => { const x = new Mesh(g, m); x.castShadow = cast; x.receiveShadow = true; to.add(x); return x; };
  const empty = (g: Group) => { g.traverse(x => { (x as Mesh).geometry?.dispose(); }); g.clear(); };

  let kind: Box | "" = "", inside = BOXES.c20, pallets: Pallet[] = [], wooden: InstancedMesh | null = null, cartons: InstancedMesh | null = null, films: InstancedMesh | null = null, base = FLOOR;
  function build(k: Box) {
    kind = k; inside = BOXES[k]; empty(shell); const L = inside.long + WALL * 2, W = inside.wide + WALL * 2, H = 2.59, truck = k === "truck"; base = truck ? 1.16 : FLOOR;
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
  }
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
    for (const p of pallets) { if (p.wait > 0) { p.wait -= d; busy = true; } else if (p.now !== p.to) { p.now = calm ? p.to : MathUtils.clamp(p.now + Math.sign(p.to - p.now) * d * 2.4, 0, 1); if (Math.abs(p.now - p.to) < 0.001) p.now = p.to; busy = true; } }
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
    draw, size() { const { clientWidth: w, clientHeight: h } = canvas; if (!w || !h) return; gl.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); aim(); },
    stop() { cancelAnimationFrame(timer); empty(shell); empty(stock); gl.dispose(); },
  };
  new ResizeObserver(() => self.size()).observe(canvas); self.size(); return self;
}
