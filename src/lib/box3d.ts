/** The container, the trailer and the pallets as real 3D, for the load planner and the opening story. Metres: x along the box with the doors at the far end, y up, z across.
    It only draws when something changes, so that a phone stays cool. `makeStage` gives nothing on a computer without fast graphics; the page then keeps its drawing or picture. */
import { BufferGeometry, Color, CylinderGeometry, DoubleSide, EdgesGeometry, Group, InstancedMesh, LineBasicMaterial, LineSegments, MathUtils, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, Plane, PlaneGeometry, ShadowMaterial, Vector3, type Material, type Object3D, type Texture } from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { box, card, dice, floorNet, goodsOf, open3d, paint, palletOf, planks, ribbed, texture } from "./kit3d";
import { BOXES, fits, floor, type Box, type Kind, type Load } from "./load";

const WALL = 0.05, FLOOR = 0.16;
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

export function makeStage(canvas: HTMLCanvasElement, { name = "", whole = false }: Options = {}): Stage | null {
  const base3d = open3d(canvas, whole); if (!base3d) return null; const { gl, scene, camera, phone, calm } = base3d;
  const wide = gl.capabilities.maxTextureSize >= 2048 && !phone ? 2048 : 1024;

  const steel = (map?: Texture, color = "#ffffff", extra = {}) => new MeshStandardMaterial({ map: map ?? null, color, roughness: 0.52, metalness: 0.12, side: DoubleSide, ...extra });
  const YELLOW = "#ffd800", sides = steel(texture(wide, wide / 4, paint(YELLOW, name))), plain = steel(texture(512, 512, paint(YELLOW, ""))), roof = steel(texture(512, 512, paint("#f2cb00", ""), true)), inner = steel(texture(1024, 512, paint("#dcb400", "")), "#ffffff", { envMapIntensity: 0.4, roughness: 0.66 }), frame = steel(undefined, "#eec400"), dark = steel(undefined, "#1d2725", { roughness: 0.6 }), metal = steel(undefined, "#aab2ae", { roughness: 0.34, metalness: 0.8 }), wood = new MeshStandardMaterial({ map: texture(512, 512, planks, true), color: "#c9bdb0", roughness: 0.85, envMapIntensity: 0.45 }), pine = new MeshStandardMaterial({ color: "#a98352", roughness: 0.9, envMapIntensity: 0.6 }), goods = new MeshStandardMaterial({ map: texture(256, 256, card), roughness: 0.82, vertexColors: true, envMapIntensity: 0.7 }), film = new MeshStandardMaterial({ color: "#eef5f3", transparent: true, opacity: 0.17, roughness: 0.16, metalness: 0.1, depthWrite: false, envMapIntensity: 2.4 }), rubber = new MeshStandardMaterial({ color: "#1b1f1e", roughness: 0.9 });
  // The near wall and the roof fade, so they have a paint of their own.
  const nearPaint = sides.clone(), roofPaint = roof.clone(), nearFrame = frame.clone(), nearDark = dark.clone(); for (const m of [nearPaint, roofPaint, nearFrame, nearDark]) m.transparent = true;
  const ground = new Mesh(new PlaneGeometry(60, 60).rotateX(-Math.PI / 2), new ShadowMaterial({ opacity: 0.42, color: "#000d0a" })); ground.receiveShadow = true; scene.add(ground);
  /** The soft dark under the box, where no light comes. */
  const under = new Mesh(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new MeshBasicMaterial({ transparent: true, depthWrite: false, map: texture(256, 128, (c, w, h) => { c.filter = "blur(14px)"; c.fillStyle = "rgba(0,28,22,.75)"; c.fillRect(26, 26, w - 52, h - 52); }) })); under.position.y = 0.004; scene.add(under);
  scene.add(floorNet());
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
