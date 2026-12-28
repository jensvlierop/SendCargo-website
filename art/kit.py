"""Building blocks for the pictures of the SendCargo website. Metres, Z up."""
import bpy, bmesh, math, os, random
from mathutils import Vector
R = random.Random(7)
def out(name): d = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out'); os.makedirs(d, exist_ok=True); return os.path.join(d, name + '.png')
def rgb(h, a=1):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16)/255 for i in (0, 2, 4)]
    return tuple((x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4) for x in c) + (a,)
GREEN, DEEP, MINT, YELLOW, SAND, WHITE, STEEL, BLUE, OCHRE, RED = '#1d5a49', '#0f4238', '#9fc4b6', '#f2cc00', '#cdb083', '#dcd9d0', '#84898a', '#2f6690', '#b98a35', '#7e2f20'; ORANGE = '#dd4710'
BOXES = ['#1d5a49', '#0f4238', '#8a3a29', '#6e2f24', '#234466', '#2f6690', '#a9adab', '#cfccc3', '#b5873c', '#17564a', '#5b6266', '#7d3527']
_m = {}
def mat(color, rough=.55, metal=0, emit=0, bump=None, glass=False):
    if not emit: import real; return real.plain(color, rough, metal)
    k = (color, rough, metal, emit, bump, glass)
    if k in _m: return _m[k]
    m = bpy.data.materials.new(str(k)); m.use_nodes = True; n = m.node_tree.nodes; b = n['Principled BSDF']
    b.inputs['Base Color'].default_value = rgb(color); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if emit: b.inputs['Emission Color'].default_value = rgb(color); b.inputs['Emission Strength'].default_value = emit
    if bump:
        scale, strength = bump; t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = scale; t.inputs['Detail'].default_value = 6
        c = n.new('ShaderNodeTexCoord'); u = n.new('ShaderNodeBump'); u.inputs['Strength'].default_value = strength
        l = m.node_tree.links; l.new(c.outputs['Object'], t.inputs['Vector']); l.new(t.outputs['Fac'] if 'Fac' in t.outputs else t.outputs[0], u.inputs['Height']); l.new(u.outputs[0], b.inputs['Normal'])
    _m[k] = m; return m
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); _m.clear(); _mesh.clear(); __import__('real').forget()
_mesh = {}
def link(o): bpy.context.scene.collection.objects.link(o); return o
def obj(mesh, loc=(0,0,0), rot=0, m=None, scale=(1,1,1)):
    o = bpy.data.objects.new('o', mesh); o.location = loc; o.rotation_euler = rot if isinstance(rot, tuple) else (0, 0, rot); o.scale = scale
    if m:
        if not mesh.materials: mesh.materials.append(None)
        o.material_slots[0].link = 'OBJECT'; o.material_slots[0].material = m
    return link(o)
def cube_mesh(bev=0):
    k = ('cube', bev)
    if k not in _mesh:
        me = bpy.data.meshes.new('c'); b = bmesh.new(); bmesh.ops.create_cube(b, size=1)
        b.to_mesh(me); _mesh[k] = me
    return _mesh[k]
def box(x, y, z, w, d, h, color, rough=.6, rot=0, bev=.04, **k):
    """A block whose foot stands at z."""
    o = obj(cube_mesh(), (x, y, z+h/2), rot, color if not isinstance(color, str) else mat(color, rough, **k), (w, d, h))
    if bev and min(w, d, h) > bev*3:
        v = o.modifiers.new('b', 'BEVEL'); v.width = bev; v.segments = 2
        # scale is on the object, so bake it in to keep even edges
        o.data = o.data.copy(); o.data.transform(__import__('mathutils').Matrix.Diagonal((w, d, h, 1))); o.scale = (1, 1, 1); o.material_slots[0].link = 'OBJECT'
    return o
def cyl(x, y, z, r, h, color, rot=(0,0,0), rough=.5, seg=24, **k):
    key = ('cyl', seg)
    if key not in _mesh:
        me = bpy.data.meshes.new('y'); b = bmesh.new(); bmesh.ops.create_cone(b, cap_ends=True, segments=seg, radius1=1, radius2=1, depth=1); b.to_mesh(me); _mesh[key] = me
        for p in me.polygons: p.use_smooth = len(p.vertices) == 4
    return obj(_mesh[key], (x, y, z+(h/2 if rot == (0,0,0) else 0)), rot, mat(color, rough, **k) if isinstance(color, str) else color, (r, r, h))
def prism(pts, h, color, loc=(0,0,0), rot=0, rough=.6, **k):
    """An outline in x and y, pulled up by h."""
    me = bpy.data.meshes.new('p'); b = bmesh.new(); f = b.faces.new([b.verts.new((x, y, 0)) for x, y in pts]); r = bmesh.ops.extrude_face_region(b, geom=[f])
    bmesh.ops.translate(b, vec=(0,0,h), verts=[v for v in r['geom'] if isinstance(v, bmesh.types.BMVert)]); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(me)
    return obj(me, loc, rot, color if not isinstance(color, str) else mat(color, rough, **k))
def beam(a, b, t, color, **k):
    a, b = Vector(a), Vector(b); d = b-a; o = obj(cube_mesh(), (a+b)/2, 0, mat(color, .5, **k) if isinstance(color, str) else color, (t, t, d.length)); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = d.to_track_quat('Z', 'Y'); return o
L40, L20, CW, CH = 12.19, 6.06, 2.44, 2.59
def cont_mesh(L, open_side=False):
    k = ('cont', L, open_side)
    if k in _mesh: return _mesh[k]
    me = bpy.data.meshes.new('cont'); b = bmesh.new()
    def cb(x, y, z, w, d, h):
        bmesh.ops.create_cube(b, size=1, matrix=__import__('mathutils').Matrix.Translation((x, y, z)) @ __import__('mathutils').Matrix.Diagonal((w, d, h, 1)))
    p = .16
    for sx in (-1, 1):
        for sy in (-1, 1): cb(sx*(L/2-p/2), sy*(CW/2-p/2), CH/2, p, p, CH)
    for z in (p/2, CH-p/2):
        for sy in (-1, 1): cb(0, sy*(CW/2-p/2), z, L, p, p)
        for sx in (-1, 1): cb(sx*(L/2-p/2), 0, z, p, CW, p)
    # walls as a folded sheet
    def wall(n, at, axis, half):
        step = 2*half/n; pts = []
        for i in range(n+1): pts.append((-half+i*step, .0 if i % 4 in (0, 1) else -.07))
        lo = [];hi = []
        for u, dep in pts:
            q = (u, at-math.copysign(1, at)*(.03-dep)) if axis == 'x' else (at-math.copysign(1, at)*(.03-dep), u)
            lo.append(b.verts.new((*q, .1))); hi.append(b.verts.new((*q, CH-.1)))
        for i in range(n): b.faces.new((lo[i], lo[i+1], hi[i+1], hi[i]))
    N = int(L*7)//4*4+1
    if not open_side: wall(N, -CW/2, 'x', L/2-.1)
    wall(N, CW/2, 'x', L/2-.1); wall(17, L/2, 'y', CW/2-.1)
    # doors with bars at the other end
    cb(-L/2+.05, 0, CH/2, .05, CW-.2, CH-.2)
    for y in (-.8, -.35, .35, .8): cb(-L/2, y, CH/2, .06, .06, CH-.25)
    cb(0, 0, .08, L-.1, CW-.1, .08); n = int(L*2.4)*2+1; x0 = -L/2+.35; step = (L-.7)/n; pts = [(x0+i*step, CH-.03-(.035 if i % 4 in (2, 3) else 0)) for i in range(n+1)]
    for i in range(n): (x, z), (x2, z2) = pts[i], pts[i+1]; b.faces.new([b.verts.new(c) for c in ((x, -CW/2+.15, z), (x2, -CW/2+.15, z2), (x2, CW/2-.15, z2), (x, CW/2-.15, z))])
    for sx in (-1, 1):
        for sy in (-1, 1): cb(sx*(L/2-.09), sy*(CW/2-.08), CH-.02, .2, .18, .1)
    b.normal_update(); b.to_mesh(me); _mesh[k] = me; return me
def container(x, y, z, color=None, rot=0, L=L40, open_side=False):
    return obj(cont_mesh(L, open_side), (x, y, z), rot, __import__('real').steel(color or R.choice(BOXES), color == YELLOW))
def stack(x, y, z, nx, ny, nz, rot=0, colors=None, gap=.35, thin=.25):
    c, s = math.cos(rot), math.sin(rot)
    for i in range(nx):
        for j in range(ny):
            top = nz - (R.randrange(0, nz) if R.random() < thin and nz > 1 else 0)
            for k in range(top):
                u, v = (i-(nx-1)/2)*(L40+.5), (j-(ny-1)/2)*(CW+gap); container(x+u*c-v*s, y+u*s+v*c, z+k*(CH+.02), R.choice(colors or BOXES), rot)
def group(fn, loc, rot=0, scale=1):
    """Everything that fn builds, moved as one."""
    have = set(bpy.data.objects); fn(); e = bpy.data.objects.new('e', None); link(e)
    for o in set(bpy.data.objects)-have-{e}:
        if o.parent is None: o.parent = e
    e.location = loc; e.rotation_euler = (0, 0, rot); e.scale = (scale,)*3; return e
def wheels(xs, half, r=.5):
    for x in xs:
        for s in (-1, 1):
            cyl(x, s*half, r, r, .34, '#17201f', (math.pi/2, 0, 0), .8); cyl(x, s*(half+.12), r, r*.5, .16, '#c9cfcd', (math.pi/2, 0, 0), .35, metal=.8)
def truck(color=YELLOW, cab=WHITE, load=True):
    """Drives towards +x. The cab is in front."""
    from real import soft, glass, paint, plain
    dark, p, g = plain('#1c1e1f', .7), paint(cab), glass()
    for y in (-.45, .45): box(-1.2, y, 1.0, 12.4, .16, .3, dark, bev=0)
    for x in (-7.1, -5.1, -3, 0, 2.4, 4.6): box(x, 0, 1.05, .22, 2.3, .2, dark, bev=0)
    wheels((-6.4, -5.1, -3.8), 1.05); wheels((4.2, 7.9), 1.05); box(5.9, 0, .75, 5.4, 1.1, .35, dark); [soft(6.1, s*1.0, .55, 1.5, .5, .6, plain('#a9adad', .3, .8), .12) for s in (-1, 1)]
    for x in (-6.4, -5.1, -3.8, 4.2): [box(x, s*1.05, 1.03, 1.1, .4, .05, dark, bev=0) for s in (-1, 1)]
    if load: container(-1.2, 0, 1.3, color)
    soft(7.75, 0, .7, 2.3, 2.46, 2.95, p, .22, taper=(.28, 0, .1)); soft(7.35, 0, 3.55, 1.75, 2.15, .62, p, .2, taper=(.95, 0, .16)); soft(8.80, 0, 2.05, .2, 2.12, 1.02, g, .08, taper=(.12, -.1, .06))
    for s in (-1, 1):
        soft(7.95, s*1.2, 2.1, 1.05, .1, .85, g, .04, taper=(.2, 0, .05)); box(9.02, s*1.42, 2.2, .14, .26, .75, dark, bev=.03); soft(6.45, s*1.12, .9, .5, .2, 2.5, p, .06); soft(8.95, s*.86, .92, .1, .42, .22, plain('#e9ebe8', .1), .04)
    soft(8.9, 0, .45, .24, 2.4, .8, plain('#2a2d2e', .6), .1); box(8.93, 0, 1.35, .06, 1.6, .5, dark, bev=0); [cyl(6.35, s*.75, 1.5, .07, 2.3, plain('#c5c8c8', .25, .9), seg=10) for s in (1,)]; box(5.6, 0, 1.15, 1.6, .9, .08, plain('#8a8d8c', .4, .8), bev=0)
def crane(h=30, reach=34, back=14, color=GREEN, span=16, trolley=.35, drop=12, load=YELLOW, wide=15):
    """Ship-to-shore crane. The sea is towards -y, the quay towards +y."""
    t = 1.05
    for x in (-wide/2, wide/2):
        beam((x, 0, 0), (x, 0, h), t, color); beam((x, span, 0), (x, span, h), t, color); beam((x, 0, h*.42), (x, span, h*.42), t*.8, color); beam((x, 0, h*.42), (x, span, h), t*.45, color)
        beam((x*.45, back+span, h), (x*.45, -reach, h), t*1.05, color); beam((x*.6, 4, h), (0, 4, h+13), t*.6, color); beam((x*.6, 4, h+0), (x, 4, h), t, color)
        for y in (0, span): box(x, y, 0, 3.6, 1.5, 1.2, '#23302e')
    for y in (0, span): beam((-wide/2, y, h), (wide/2, y, h), t, color); beam((-wide/2, y, 5), (wide/2, y, 5), t*.7, color)
    for y in range(-int(reach), int(back+span), 7): beam((-wide*.225, y, h), (wide*.225, y, h), .5, color)
    for y in (-reach*.55, -reach*.95, back+span-2): beam((0, 4, h+13), (0, y, h+.6), .28, '#cfd8d5')
    box(0, back+span-6, h+.6, 5, 7.4, 3.2, __import__('real').sheet('#b7bab6', 1.4), bev=0); box(1.2, back+span-7, h+3.8, 1.8, 2.4, .9, '#8e918e'); [box(s*wide*.3, (back+span-reach)/2, h+.55, .8, back+span+reach, .1, '#8b8e8a', bev=0) for s in (-1, 1)]; y = -reach*trolley; box(0, y, h-1.5, 5.4, 3.4, 1.4, '#23302e'); box(2.6, y+3.4, h-4.2, 2, 2.3, 2.4, WHITE, .3)
    if load:
        z = h-drop
        for sx in (-3.4, 3.4):
            for sy in (-.8, .8): beam((sx*.5, y+sy, h-1.5), (sx, y+sy, z+CH+.4), .07, '#141c1b')
        box(0, y, z+CH, 12, 2.2, .45, OCHRE); container(0, y, z, load)
def hull(L, B, bow=.2, n=14):
    """The outline of a ship, bow towards +x: a straight side and a round, pointed bow."""
    side = [(-L/2, B*.40), (-L/2+B*.12, B*.47), (-L/2+B*.4, B/2)]+[(L/2-L*bow*(1-math.sin(a)), B/2*math.cos(a)**.62) for a in [i/n*math.pi/2 for i in range(n)]]
    return side+[(L/2, 0)]+[(x, -y) for x, y in reversed(side)]
def rail(pts, z, k=.97):
    for h in (.55, 1.05): [beam((a[0]*k, a[1]*k, z+h), (b[0]*k, b[1]*k, z+h), .07, '#d8d5cc') for a, b in zip(pts, pts[1:]+pts[:1])]
def bridge(x, z, w, depth, floors, color, funnel, face=1):
    """The white house where the crew lives, with the bridge on top and the chimney behind it."""
    from real import windows, plain, soft, glass
    white = plain('#dcd9d0', .45); h = floors*2.8; box(x, 0, z, depth, w*.8, h, windows('#dad7ce', w=1.7, h=2.8), bev=0)
    for i in range(1, floors): box(x+face*.5, 0, z+i*2.8-.1, depth+1.4, w*(.84 if i < floors-1 else .9), .16, white, bev=0)
    t = z+h; box(x+face*.4, 0, t, depth*.8, w*1.04, .25, white, bev=0); soft(x+face*.6, 0, t+.2, depth*.62, w*.74, 2.7, white, .2); soft(x+face*.75, 0, t+1.05, depth*.62, w*.75, 1.1, glass(), .1); box(x+face*.6, 0, t+2.9, depth*.72, w*.8, .2, white, bev=0)
    cyl(x, 0, t+3.1, .2, 6, white); box(x, 0, t+6, .35, 3.6, .3, white, bev=0); box(x, 0, t+7.6, .3, 2.2, .25, plain('#2a2c2c'), bev=0); [cyl(x-face*1.2, s*w*.26, t+3.1, .7, 1.2, white) for s in (-1, 1)]; [box(x+face*.2, s*w*.36, t+3.1, 1.2, .8, .7, plain('#a9aca9', .4), bev=0) for s in (-1, 1)]
    [soft(x-face*depth*.1, s*(w*.8/2+1), z+h*.45, depth*.7, 1.7, 1.7, plain(ORANGE), .6) for s in (-1, 1)]
    f = x-face*(depth/2+3.6); fw = min(w*.3, 6.5); soft(f, 0, z, 4.6, fw, h*1.12, paintof(funnel), .5); soft(f, 0, z+h*.92, 4.66, fw+.06, h*.09, plain('#dcd9d0'), .1); box(f, 0, z+h*.55, 5.4, fw+1, .15, white, bev=0); [cyl(f+a, b*fw*.24, z+h*1.1, .36, 1.7, plain('#191a1a')) for a in (-.9, .9) for b in (-1, 1)]; box(f, 0, z, 7, w*.55, 3.2, white, bev=0)
def paintof(c): from_real = __import__('real'); return from_real.paint(c)
def ship(L=150, B=24, tiers=5, bays=9, color='#16324a', mark=YELLOW):
    """Bow towards +x, water at z=0."""
    from real import plain, paint
    h = 9; n = hull(L, B); side = paint(color); prism(n, h, side, (0, 0, 0)); prism([(x*1.001, y*1.004) for x, y in n], 1.7, plain('#712a1e', .7), (0, 0, -.6)); prism([(x*.985, y*.96) for x, y in n], .12, plain('#6b4035', .85, 0, .9), (0, 0, h))
    b0 = [(x, y) for x, y in n if x > L*.34]; prism(b0, 2.6, side, (0, 0, h)); prism([(x*.985, y*.93) for x, y in b0], .1, plain('#6b4035', .85, 0, .9), (0, 0, h+2.6)); prism([(x*1.0015, y*1.004) for x, y in n], .3, plain('#d8d5cc'), (0, 0, h-1.4)); rail(n, h+.1); rail(b0, h+2.6)
    for s in (-1, 1):
        cyl(L*.42, s*B*.13, h+2.7, .8, 1.6, plain('#3b4a46'), (math.pi/2, 0, 0)); [cyl(L*.44+k, s*B*.09, h+2.7, .22, .8, plain('#24282a')) for k in (0, 1.2)]; [cyl(-L/2+3+k*2.4, s*B*.3, h, .26, .9, plain('#24282a')) for k in (0, .5)]
    cyl(L*.40, 0, h+2.6, .25, 9, plain('#d8d5cc')); box(-L/2+4.5, 0, h, 2.2, 3.4, 1.4, plain('#3b4a46'))
    bx = -L*.36; bridge(bx, h, B*.98, 9, 6, color, color); rows = int((B-1.2)/(CW+.1)); x0 = bx+9; bays = min(bays, int((L*.35-x0)/(L40+1.5)))
    for b in range(bays):
        x = x0+6+b*(L40+1.5); t = tiers-(1 if b == bays-1 else 0); r2 = rows-(2 if b == bays-1 else 0); box(x, 0, h, L40+.4, B*.94, .9, plain('#5e4138', .8), bev=0)
        [box(x-L40/2-.75, (r-(r2)/2)*(CW+.1), h, .3, .3, 2+t*1.5, plain('#8a8d89', .5), bev=0) for r in range(r2+1)]; box(x-L40/2-.75, 0, h+2+t*1.5, .8, r2*(CW+.1), .16, plain('#8a8d89', .5), bev=0)
        for r in range(r2):
            for k in range(t-(R.choice((1, 1, 2)) if R.random() < .3 else 0)): container(x, (r-(r2-1)/2)*(CW+.1), h+1+k*(CH+.02), mark if (b, r) == (bays//2, 1) and k == t-2 else None)
def plane(color=WHITE):
    """Nose towards +x. The body is round and tapers at both ends."""
    me = bpy.data.meshes.new('fus'); b = bmesh.new(); N = 28; rings = []
    prof = [(-33, .25, 2.2), (-28, 1.1, 1.6), (-21, 2.3, .7), (-13, 3.1, 0), (18, 3.1, 0), (24, 2.85, -.1), (28, 2.2, -.35), (30.5, 1.3, -.6), (31.8, .35, -.8)]
    for x, r, z in prof: rings.append([b.verts.new((x, r*math.cos(a*2*math.pi/N), z+r*math.sin(a*2*math.pi/N))) for a in range(N)])
    for p, q in zip(rings, rings[1:]):
        for i in range(N): b.faces.new((p[i], p[(i+1) % N], q[(i+1) % N], q[i])).smooth = True
    b.faces.new(rings[-1]); b.faces.new(rings[0][::-1]); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(me); obj(me, (0,0,0), 0, mat(color, .22))
    for s in (-1, 1):
        prism([(6, s*2.6), (-5, s*2.6), (-15.5, s*31), (-12, s*31.4)], .55, '#e4e9e6', (0, 0, -1.6), rough=.25); prism([(-15.5, s*31), (-12, s*31.4), (-13.8, s*32.6), (-16.2, s*32.4)], 2.4, YELLOW, (0, 0, -1.2))
        prism([(-24, s*1), (-29.5, s*1), (-33.5, s*11), (-31, s*11.2)], .35, '#e4e9e6', (0, 0, 1.7), rough=.25)
        for y, x in ((10.5, 1.5), (20, -5)): cyl(x, s*y, -3.4, 1.45, 5.6, DEEP, (0, math.pi/2, 0), .25); cyl(x+2.85, s*y, -3.4, 1.15, .2, '#1b2523', (0, math.pi/2, 0), .3); box(x-2, s*y, -2.6, 4.5, .5, 1.2, '#e4e9e6')
    t = prism([(-21, 0), (-29, 11.5), (-33.6, 11.5), (-31, 0)], .6, DEEP, (0, .3, 2.2)); t.rotation_euler = (math.pi/2, 0, 0); q = prism([(-27.6, 9.4), (-29, 11.5), (-33.6, 11.5), (-33.1, 9.4)], .7, YELLOW, (0, .35, 2.2)); q.rotation_euler = (math.pi/2, 0, 0)
    box(29, 0, .55, 1.6, 2.9, .75, '#10262a', .06, bev=0); [box(9, s*3.02, -.5, 4.4, .12, 3.2, '#cfd9d5', bev=0) for s in (1, -1)]
def palm(x, y, z, h=7):
    cyl(x, y, z, .22, h, '#7a5a3c', seg=8, rough=.9)
    for i in range(13):
        a = i*2*math.pi/13; p = (x, y, z+h); ln = 2.9+R.random()*.5
        for j in range(3):
            u = ln*(j+1)/3; q = (x+math.cos(a)*u, y+math.sin(a)*u, z+h+.75*math.sin(u*1.05)-(u*.42)**2); f = beam(p, q, .3, '#3f6b3b' if i % 2 else '#567f42'); f.scale = (.1, .5-.1*j, f.scale[2]*1.05); p = q
def tree(x, y, z, h=5, color='#3f7a4f'):
    cyl(x, y, z, .18, h*.45, '#6e5237', seg=8)
    for i in range(3):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=h*(.3-.04*i), location=(x+R.uniform(-.5, .5), y+R.uniform(-.5, .5), z+h*(.5+.2*i))); bpy.context.object.data.materials.append(mat(color, .9))
def drum(x, y, z, color): cyl(x, y, z, .29, .88, color, rough=.35); [cyl(x, y, z+k, .305, .03, color, rough=.35) for k in (.28, .58)]
def pallet(x, y, z, kind='boxes', rot=0, h=None):
    def make():
        for q in (-.35, 0, .35): box(0, q, 0, 1.2, .1, .1, '#b98a55', .9, bev=0)
        for q in (-.5, -.25, 0, .25, .5): box(q, 0, .1, .14, .8, .025, '#cfa06a', .9, bev=0)
        if kind == 'boxes':
            c = R.choice(['#c99a66', '#d8ae7c', '#bd8c58']); n = h or R.choice((3, 4))
            for i in range(3):
                for j in range(2):
                    for k in range(n): box((i-1)*.39, (j-.5)*.39, .13+k*.36, .375, .375, .345, c, .85, bev=.01)
            box(0, 0, .13+n*.18-.05, 1.19, .8, .06, MINT, .4, bev=0)
        elif kind == 'drums': [drum((i-.5)*.6, (j-.5)*.6, .13, BLUE) for i in (0, 1) for j in (0, 1)]
        elif kind == 'crate':
            box(0, 0, .13, 1.15, .78, 1.15, '#c2935f', .9, bev=.01)
            for q in (-.5, .5): box(q, 0, .13, .1, .82, 1.17, '#a87846', .9, bev=0)
            box(0, 0, .65, 1.17, .82, .1, '#a87846', .9, bev=0)
        elif kind == 'sacks':
            for k in range(5): [box((i-.5)*.56, 0, .13+k*.2, .54, .78, .19, WHITE, .95, bev=.07) for i in (0, 1)]
        elif kind == 'green':
            for k in range(4): [box((i-1)*.39, (j-.5)*.4, .13+k*.3, .37, .38, .27, GREEN if (i+j+k) % 2 else '#5fae7f', .6, bev=.02) for i in range(3) for j in (0, 1)]
    return group(make, (x, y, z), rot)
def terrain(w, d, color, loc=(0,0,0), amp=3, scale=.03, n=140, color2=None, ripple=True, flat=None, seed=0):
    from mathutils import noise
    me = bpy.data.meshes.new('t'); b = bmesh.new(); bmesh.ops.create_grid(b, x_segments=n, y_segments=max(8, int(n*d/w)), size=.5)
    for v in b.verts:
        x, y = v.co.x*w, v.co.y*d; q = Vector((x*scale+seed, y*scale*1.7+seed, 0)); h = 1-abs(noise.noise(q)); h = h**3*amp+noise.noise(q*3.1)*amp*.12
        if flat: f = flat(x, y); h *= f
        v.co = (x, y, h)
    for f in b.faces: f.smooth = True
    b.to_mesh(me); m = mat(color, .95, bump=(.9, .25)); o = obj(me, loc, 0, m); return o
def water(w, d, loc=(0,0,0), color='#0e5a63', scale=.22, strength=.5, rough=.12):
    me = bpy.data.meshes.new('w'); b = bmesh.new(); bmesh.ops.create_grid(b, x_segments=1, y_segments=1, size=.5); b.to_mesh(me); return obj(me, loc, 0, mat(color, rough, bump=(scale, strength)), (w, d, 1))
def world(top, horizon, strength=1.0, low=None):
    w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True; t = w.node_tree; n = t.nodes; bg = n['Background']; bg.inputs[1].default_value = strength
    c = n.new('ShaderNodeTexCoord'); s = n.new('ShaderNodeSeparateXYZ'); r = n.new('ShaderNodeValToRGB'); m = n.new('ShaderNodeMapRange'); m.inputs[1].default_value = -.15; m.inputs[2].default_value = .6
    e = r.color_ramp.elements; e[0].position = .18; e[0].color = rgb(horizon); e[1].position = .85; e[1].color = rgb(top)
    if low: x = e.new(.0); x.color = rgb(low)
    t.links.new(c.outputs['Generated'], s.inputs[0]); t.links.new(s.outputs[2], m.inputs[0]); t.links.new(m.outputs[0], r.inputs[0]); t.links.new(r.outputs[0], bg.inputs[0])
def sun(az, el, power=4, color='#ffd9a8', soft=2):
    l = bpy.data.lights.new('s', 'SUN'); l.energy = power; l.color = rgb(color)[:3]; l.angle = math.radians(soft); o = link(bpy.data.objects.new('s', l)); a, e = math.radians(az), math.radians(el)
    o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = Vector((math.cos(a)*math.cos(e), math.sin(a)*math.cos(e), math.sin(e))).to_track_quat('Z', 'Y')
def lamp(x, y, z, w, power, color='#ffffff', size_y=None, aim=(0,0,-1)):
    l = bpy.data.lights.new('a', 'AREA'); l.energy = power; l.color = rgb(color)[:3]; l.size = w
    if size_y: l.shape = 'RECTANGLE'; l.size_y = size_y
    o = link(bpy.data.objects.new('a', l)); o.location = (x, y, z); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (-Vector(aim)).to_track_quat('Z', 'Y')
def camera(at, to, lens=35, ortho=None, shift=(0, 0)):
    c = bpy.data.cameras.new('c'); o = link(bpy.data.objects.new('c', c)); o.location = at; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (Vector(at)-Vector(to)).to_track_quat('Z', 'Y')
    c.lens = lens; c.clip_end = 5000; c.shift_x, c.shift_y = shift
    if ortho: c.type = 'ORTHO'; c.ortho_scale = ortho
    bpy.context.scene.camera = o; return o
def fog(density, color='#ffd9b0', box_size=(900, 900, 90)):
    m = bpy.data.materials.new('fog'); m.use_nodes = True; n = m.node_tree; n.nodes.clear(); v = n.nodes.new('ShaderNodeVolumeScatter'); v.inputs['Color'].default_value = rgb(color); v.inputs['Density'].default_value = density; o = n.nodes.new('ShaderNodeOutputMaterial'); n.links.new(v.outputs[0], o.inputs['Volume']); obj(cube_mesh(), (0, 0, box_size[2]/2-2), 0, m, box_size)
def render(path, w, h, samples=64, scale=1.0, exposure=0, look='AgX - Medium High Contrast', alpha=False):
    s = bpy.context.scene; s.render.engine = 'CYCLES'; c = s.cycles; c.samples = max(12, int(samples*(1 if scale >= 1 else .4))); c.use_denoising = True; c.use_adaptive_sampling = True; c.adaptive_threshold = .03; c.max_bounces = 5; c.diffuse_bounces = 3; c.glossy_bounces = 3; c.sample_clamp_indirect = 4
    s.render.resolution_x, s.render.resolution_y = int(w*scale), int(h*scale); s.render.film_transparent = alpha; s.view_settings.view_transform = 'AgX'
    try: s.view_settings.look = look
    except Exception as e: print(e)
    s.view_settings.exposure = exposure; s.render.image_settings.file_format = 'PNG'; s.render.filepath = path; bpy.ops.render.render(write_still=True)
