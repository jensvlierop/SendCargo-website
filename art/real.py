"""Materials and things that look real from the air: worn steel, asphalt, water, fields, trees. Used by all pictures."""
import bpy, bmesh, math, kit
from kit import R, rgb, obj, box, cyl, prism, beam, group, link
from mathutils import Vector, Matrix, noise
_r = {}
class M:
    """A small helper to build a material from nodes."""
    def __init__(s, name):
        s.m = bpy.data.materials.new(name); s.m.use_nodes = True; s.t = s.m.node_tree; s.b = s.t.nodes['Principled BSDF']; s.pos = s.n('ShaderNodeNewGeometry').outputs['Position']
    def n(s, kind, props=None, *inp, **named):
        n = s.t.nodes.new(kind)
        for k, v in (props or {}).items(): setattr(n, k, v)
        for i, v in list(enumerate(inp))+[(k.replace('_', ' '), v) for k, v in named.items()]: v is not None and s.put(n.inputs[i], v)
        return n
    def put(s, i, v):
        if isinstance(v, bpy.types.NodeSocket): s.t.links.new(v, i)
        elif isinstance(v, str): i.default_value = rgb(v)
        else: i.default_value = v
    def set(s, **k):
        for a, v in k.items(): s.put(s.b.inputs[a.replace('_', ' ')], v)
        return s.m
    def scaled(s, x, y, z, src=None, rot=0): return s.n('ShaderNodeMapping', None, src or s.pos, Rotation=(0, 0, rot), Scale=(x, y, z)).outputs[0]
    def noise(s, scale, detail=6, rough=.55, vec=None, dist=0): return s.n('ShaderNodeTexNoise', None, Vector=vec or s.pos, Scale=scale, Detail=detail, Roughness=rough, Distortion=dist).outputs[0]
    def ramp(s, f, *stops):
        n = s.n('ShaderNodeValToRGB', None, f); e = n.color_ramp.elements; e[0].position, e[1].position = stops[0][0], stops[-1][0]; e[0].color, e[1].color = [rgb(c) if isinstance(c, str) else (c, c, c, 1) for c in (stops[0][1], stops[-1][1])]
        for p, c in stops[1:-1]: x = e.new(p); x.color = rgb(c) if isinstance(c, str) else (c, c, c, 1)
        return n.outputs[0]
    def mix(s, f, a, b, mode='MIX'):
        n = s.t.nodes.new('ShaderNodeMix'); n.data_type = 'RGBA'; n.blend_type = mode; s.put(n.inputs[0], f); s.put(n.inputs[6], a); s.put(n.inputs[7], b); return n.outputs[2]
    def math(s, op, a, b=0, c=0): return s.n('ShaderNodeMath', dict(operation=op), a, b, c).outputs[0]
    def bump(s, h, strength=.3, dist=.05, normal=None): return s.n('ShaderNodeBump', None, Height=h, Strength=strength, Distance=dist, Normal=normal).outputs[0]
    def up(s): return s.n('ShaderNodeSeparateXYZ', None, s.n('ShaderNodeNewGeometry').outputs['Normal']).outputs[2]
def made(f):
    def g(*a, **k):
        key = (f.__name__, a, tuple(sorted(k.items())))
        if key not in _r: _r[key] = f(*a, **k)
        return _r[key]
    return g
def clear(): _r.clear()
@made
def plain(color, rough=.55, metal=0, wear=.5):
    """Any painted or built surface: never one even colour."""
    s = M('plain'); c = s.mix(s.math('MULTIPLY', s.ramp(s.noise(.35), (.35, 0.), (.7, 1.)), .35*wear), color, s.mix(1., color, '#8a8070', 'MULTIPLY')); c = s.mix(s.math('MULTIPLY', s.ramp(s.noise(6, 8, .7), (.45, 0.), (.75, 1.)), .3*wear), c, '#5c564c')
    s.set(Roughness=s.n('ShaderNodeMapRange', None, s.noise(3), .3, .7, max(.05, rough-.12), min(1., rough+.15)).outputs[0]); return s.set(Base_Color=c, Metallic=metal, Normal=s.bump(s.noise(9, 4), .12*wear, .02))
@made
def steel(color, fresh=False):
    """The painted steel of a container: each one has faded and rusted a little differently."""
    s = M('steel'); o = s.n('ShaderNodeObjectInfo').outputs; off = s.n('ShaderNodeVectorMath', dict(operation='ADD'), s.pos, s.n('ShaderNodeCombineXYZ', None, s.math('MULTIPLY', o['Random'], 37.), s.math('MULTIPLY', o['Random'], 91.), 0.).outputs[0]).outputs[0]
    fade = s.n('ShaderNodeHueSaturation', None, Saturation=s.math('ADD', s.math('MULTIPLY', o['Random'], .3), .72 if not fresh else .95), Value=s.math('ADD', s.math('MULTIPLY', o['Random'], .45), .72 if not fresh else .9), Color=color).outputs[0]
    top = s.ramp(s.up(), (.6, 0.), (.9, 1.)); k = .35 if fresh else 1
    dust = s.math('MULTIPLY', top, s.math('MULTIPLY', s.ramp(s.noise(.5, 8, .65, off), (.3, .15), (.75, .75)), .55*k)); c = s.mix(dust, fade, '#a39a8c')
    streak = s.ramp(s.noise(1., 7, .7, s.scaled(2.2, 2.2, .18, off)), (.52, 0.), (.72, 1.)); c = s.mix(s.math('MULTIPLY', streak, .5*k), c, '#4a3b31')
    rust = s.ramp(s.noise(2.6, 10, .72, off), (.62, 0.), (.68, 1.)); c = s.mix(s.math('MULTIPLY', rust, .75*k), c, '#6b3a22')
    return s.set(Base_Color=c, Roughness=s.mix(rust, s.ramp(s.noise(2, 5, .6, off), (.3, .38), (.7, .62)), (.9, .9, .9, 1)), Normal=s.bump(s.noise(1.6, 3, .5, off), .25, .03))
@made
def asphalt(tone='#4a4a49', tracks=None):
    s = M('asphalt'); c = s.mix(s.ramp(s.noise(.09, 8, .65), (.3, 0.), (.7, 1.)), tone, s.mix(.35, tone, '#8d877c')); c = s.mix(s.math('MULTIPLY', s.ramp(s.noise(.6, 9, .7), (.55, 0.), (.7, 1.)), .5), c, '#2b2b2b')
    crack = s.n('ShaderNodeTexVoronoi', dict(feature='DISTANCE_TO_EDGE'), Vector=s.n('ShaderNodeVectorMath', dict(operation='ADD'), s.pos, s.n('ShaderNodeTexNoise', None, Vector=s.pos, Scale=.5).outputs[1]).outputs[0], Scale=.07).outputs[0]; c = s.mix(s.math('MULTIPLY', s.ramp(crack, (0., .5), (.005, 0.)), s.ramp(s.noise(.05, 3), (.45, 0.), (.6, 1.))), c, '#2b2a28')
    if tracks is not None:
        y = s.n('ShaderNodeSeparateXYZ', None, s.pos).outputs[1]
        for t in tracks: c = s.mix(s.math('MULTIPLY', s.ramp(s.math('ABSOLUTE', s.math('SUBTRACT', y, t)), (.1, .55), (.55, 0.)), s.ramp(s.noise(.2, 4, .6, s.scaled(.25, 3, 1)), (.3, .3), (.7, 1.))), c, '#2c2b2a')
    return s.set(Base_Color=c, Roughness=.88, Normal=s.bump(s.noise(40, 2), .15, .01))
@made
def concrete(tone='#a39d92', slab=6.):
    s = M('concrete'); c = s.mix(s.ramp(s.noise(.06, 9, .68), (.28, 0.), (.72, 1.)), tone, s.mix(.4, tone, '#6f6a62')); c = s.mix(s.math('MULTIPLY', s.ramp(s.noise(.35, 9, .72), (.55, 0.), (.72, 1.)), .55), c, '#4d4a45')
    b = s.n('ShaderNodeTexBrick', dict(offset=0.), Vector=s.pos, Color1=(1, 1, 1, 1), Color2=(.86, .86, .86, 1), Mortar=(.25, .25, .25, 1), Scale=1., Mortar_Size=.05, Brick_Width=slab, Row_Height=slab).outputs[0]; c = s.mix(.55, c, b, 'MULTIPLY')
    skid = s.ramp(s.noise(.5, 5, .6, s.scaled(.12, 2.4, 1)), (.6, 0.), (.72, 1.)); c = s.mix(s.math('MULTIPLY', skid, .4), c, '#35332f'); return s.set(Base_Color=c, Roughness=.85)
@made
def field(a, b, rows=1.2, rot=0., crop=.6):
    s = M('field'); c = s.mix(s.ramp(s.noise(.05, 9, .68), (.3, 0.), (.7, 1.)), a, b); w = s.n('ShaderNodeTexWave', None, Vector=s.scaled(1, 1, 1, rot=rot), Scale=rows, Distortion=.8, Detail=3.).outputs[1]
    c = s.mix(crop, c, s.ramp(w, (.2, '#6d6a52'), (.8, '#ffffff')), 'MULTIPLY'); c = s.mix(.5, c, s.ramp(s.noise(1.3, 9, .8), (.3, '#7d7d74'), (.7, '#ffffff')), 'MULTIPLY'); return s.set(Base_Color=c, Roughness=1., Normal=s.bump(s.noise(2.5, 8, .8), .8, .3))
@made
def grass(a='#56693a', b='#7d8450'):
    s = M('grass'); c = s.mix(s.ramp(s.noise(.04, 10, .7), (.3, 0.), (.7, 1.)), a, b); c = s.mix(s.ramp(s.noise(.25, 9, .75), (.62, 0.), (.8, .6)), c, '#94805a'); c = s.mix(.6, c, s.ramp(s.noise(2.2, 9, .85), (.3, '#6e6e62'), (.7, '#ffffff')), 'MULTIPLY'); return s.set(Base_Color=c, Roughness=1., Normal=s.bump(s.noise(3, 9, .85), 1., .35))
@made
def desert(a='#c79a66', b='#ddb98a', ripple=1.):
    s = M('desert'); c = s.mix(s.ramp(s.noise(.02, 9, .62), (.3, 0.), (.7, 1.)), a, b); c = s.mix(s.ramp(s.noise(.14, 10, .72), (.55, 0.), (.75, .55)), c, '#a07a52'); c = s.mix(.45, c, s.ramp(s.noise(1.8, 9, .85), (.3, '#8d8274'), (.65, '#ffffff')), 'MULTIPLY')
    w = s.n('ShaderNodeTexWave', None, Vector=s.scaled(1, 1, 1, rot=.5), Scale=.35, Distortion=7., Detail=4., Detail_Scale=.7).outputs[1]; return s.set(Base_Color=c, Roughness=1., Normal=s.bump(s.noise(1.1, 9, .75), .5, .3, s.bump(w, .35*ripple, .5)))
@made
def ocean(deep='#12303a', mid='#1c464d', rough=.09, size=1., reef=None):
    """Waves of several sizes. With reef=(from x, to x) the water gets shallow and turquoise."""
    s = M('ocean'); c = s.mix(s.ramp(s.noise(.012, 6, .6), (.3, 0.), (.7, 1.)), deep, mid)
    if reef:
        x = s.n('ShaderNodeSeparateXYZ', None, s.pos).outputs[0]; r = s.n('ShaderNodeMapRange', None, s.math('ADD', x, s.math('MULTIPLY', s.noise(.03, 8, .62), 90.)), reef[0]+45., reef[1]+45., 0., 1.).outputs[0]; c = s.mix(s.ramp(r, (0., 0.), (1., 1.)), c, s.ramp(s.noise(.07, 9, .68), (.3, '#17545c'), (.55, '#257a7c'), (.8, '#5d9f94')))
    a = s.noise(.16/size, 4, .55, s.scaled(1, 2.2, 1, rot=.35)); b = s.noise(.9/size, 5, .6, s.scaled(1, 1.8, 1, rot=-.3)); d = s.noise(4/size, 4, .6)
    foam = s.ramp(s.math('MULTIPLY', s.noise(.35/size, 10, .75), s.noise(.05/size, 3)), (.43, 0.), (.5, .8)); c = s.mix(foam, c, '#c9d6d4')
    return s.set(Base_Color=c, Roughness=rough, IOR=1.33, Normal=s.bump(d, .25, .06, s.bump(b, .5, .22, s.bump(a, .6, 1.1))))
@made
def foam(length, half, spread, x, y, rot):
    """White water beside and behind a ship at x, y that sails towards rot: clear where there is none."""
    s = M('foam'); o = s.n('ShaderNodeVectorRotate', dict(rotation_type='Z_AXIS'), Vector=s.n('ShaderNodeVectorMath', dict(operation='SUBTRACT'), s.pos, (x, y, 0.)).outputs[0], Angle=-rot).outputs[0]; q = s.n('ShaderNodeSeparateXYZ', None, o).outputs; back = s.math('MAXIMUM', 0., s.math('ADD', length/2, s.math('MULTIPLY', q[0], -1.))); edge = s.math('SUBTRACT', s.math('ABSOLUTE', q[1]), s.math('ADD', half, s.math('MULTIPLY', back, spread*.25)))
    wide = min(7., half*1.6+1); arms = s.ramp(s.math('ABSOLUTE', s.math('DIVIDE', edge, wide)), (0., 1.), (.45, .4), (1., 0.)); trail = s.math('MULTIPLY', s.ramp(s.math('DIVIDE', s.math('ABSOLUTE', q[1]), half*1.3), (.3, .95), (1., 0.)), s.ramp(s.math('DIVIDE', s.math('SUBTRACT', back, length*.97), length*2.), (0., 0.), (.02, 1.), (1., 0.)))
    near = s.math('MULTIPLY', s.math('MAXIMUM', arms, trail), s.math('MULTIPLY', s.ramp(s.math('DIVIDE', back, length), (0., 0.), (.05, 1.)), s.ramp(s.math('DIVIDE', back, length*2.6), (.3, 1.), (1., 0.)))); t = s.math('MULTIPLY', s.noise(.8, 10, .75, s.scaled(.35, 1, 1, o)), near); a = s.ramp(t, (.32, 0.), (.55, .85)); s.m.blend_method = 'BLEND' if hasattr(s.m, 'blend_method') else None; return s.set(Base_Color='#dfe8e6', Roughness=.7, Alpha=a)
def wake(x, y, z, rot, length, half, spread=.2, reach=1.6):
    w, c, s = length*reach, math.cos(rot), math.sin(rot); b = length/2-w/2+2; return sheet_at(w, half*8, foam(length, half, spread, x, y, rot), (x+c*b, y+s*b, z), rot)
@made
def leaves(a='#2f4524', b='#5d7038'):
    s = M('leaves'); o = s.n('ShaderNodeObjectInfo').outputs['Random']; c = s.mix(s.ramp(s.noise(1.6, 8, .8), (.35, 0.), (.65, 1.)), a, b); c = s.n('ShaderNodeHueSaturation', None, Hue=s.math('ADD', .47, s.math('MULTIPLY', o, .06)), Value=s.math('ADD', .7, s.math('MULTIPLY', o, .6)), Color=c).outputs[0]; return s.set(Base_Color=c, Roughness=.9, Normal=s.bump(s.noise(5, 6, .8), 1., .3))
@made
def tiles(color='#8f4a35'):
    s = M('tiles'); o = s.pos; w = s.n('ShaderNodeTexWave', dict(bands_direction='X'), Vector=o, Scale=1.4, Distortion=.3).outputs[1]; v = s.n('ShaderNodeTexWave', dict(bands_direction='Z', wave_profile='SAW'), Vector=o, Scale=1., Distortion=.2).outputs[1]
    c = s.mix(s.ramp(s.noise(.9, 8, .7), (.3, 0.), (.7, 1.)), color, s.mix(.5, color, '#3f302a')); return s.set(Base_Color=c, Roughness=.9, Normal=s.bump(s.math('ADD', w, v), .6, .08))
@made
def sheet(color='#b9bab6', step=.8, axis='X'):
    """Roof and wall plates with ribs."""
    s = M('sheet'); w = s.n('ShaderNodeTexWave', dict(bands_direction=axis), Vector=s.pos, Scale=step, Distortion=0.).outputs[1]; c = s.mix(s.ramp(s.noise(.08, 9, .7), (.3, 0.), (.72, .8)), color, s.mix(.6, color, '#75695b')); c = s.mix(s.ramp(s.noise(1, 8, .75, s.scaled(.15, 1.5, 1) if axis == 'X' else s.scaled(1.5, .15, 1)), (.58, 0.), (.75, .5)), c, '#5a5045'); return s.set(Base_Color=c, Roughness=.5, Metallic=.15, Normal=s.bump(s.ramp(w, (.55, 0.), (.9, 1.)), .7, .08))
@made
def windows(wall='#c9bda6', glass='#23343a', w=3., h=3.4):
    """The front of an office or flat, with rows of windows."""
    s = M('windows'); o = s.pos; q = s.n('ShaderNodeSeparateXYZ', None, o).outputs; u = s.n('ShaderNodeCombineXYZ', None, s.math('ADD', q[0], q[1]), q[2], 0.).outputs[0]
    b = s.n('ShaderNodeTexBrick', dict(offset=0.), Vector=u, Color1=(0, 0, 0, 1), Color2=(.25, .25, .25, 1), Mortar=(1, 1, 1, 1), Scale=1., Mortar_Size=.55, Mortar_Smooth=.02, Brick_Width=w, Row_Height=h).outputs[0]; side = s.math('SUBTRACT', 1., s.ramp(s.up(), (.4, 0.), (.6, 1.))); k = s.math('MULTIPLY', side, s.math('SUBTRACT', 1., s.ramp(b, (.4, 0.), (.6, 1.))))
    base = s.mix(s.ramp(s.noise(.12, 8, .7), (.3, 0.), (.7, 1.)), wall, s.mix(.4, wall, '#7a6c58')); return s.set(Base_Color=s.mix(k, base, glass), Roughness=s.mix(k, (.85,)*3+(1,), (.12,)*3+(1,)))
@made
def glass(tone='#0c1417'): return M('glass').set(Base_Color=tone, Roughness=.06, Coat_Weight=1.)
@made
def paint(color): s = M('paint'); return s.set(Base_Color=s.mix(s.ramp(s.noise(1.5, 8, .7), (.5, 0.), (.8, .35)), color, '#8b8274'), Roughness=.32, Coat_Weight=.5, Coat_Roughness=.12)
@made
def line(color='#d8d5cb', worn=.5):
    """Paint on the ground that wheels have worn off."""
    s = M('line'); return s.set(Base_Color=color, Roughness=.8, Alpha=s.ramp(s.noise(1.7, 9, .75), (.3+.12*worn, 0.), (.48+.1*worn, .9)))
def sheet_at(w, d, m, loc=(0, 0, 0), rot=0):
    me = bpy.data.meshes.new('f'); b = bmesh.new(); bmesh.ops.create_grid(b, x_segments=1, y_segments=1, size=.5); b.to_mesh(me); return obj(me, loc, rot, m, (w, d, 1))
def flat(pts, z, m):
    me = bpy.data.meshes.new('g'); b = bmesh.new(); f = b.faces.new([b.verts.new((x, y, z)) for x, y in pts]); b.normal_update()
    if f.normal.z < 0: f.normal_flip()
    b.to_mesh(me); return obj(me, (0, 0, 0), 0, m)
_mesh = {}
def forget(): _mesh.clear(); _r.clear()
def tree_mesh(i):
    k = ('tree', i)
    if k not in _mesh:
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5, radius=1); o = bpy.context.object; me = o.data; bpy.data.objects.remove(o); q = Vector((i*7.3, i*3.1, i*1.7))
        for v in me.vertices:
            p = v.co.copy(); big = noise.noise(p*1.5+q)*.42; mid = noise.noise(p*4+q)*.26; small = noise.noise(p*11+q)*.13; v.co = p*(1+big+mid+small); v.co.z = v.co.z*.95+.75
        for p in me.polygons: p.use_smooth = False
        _mesh[k] = me
    return _mesh[k]
def tree(x, y, z=0, r=3., tone=None): return obj(tree_mesh(R.randrange(7)), (x, y, z), R.random()*6.3, tone or leaves(), (r*R.uniform(.85, 1.15), r*R.uniform(.85, 1.15), r*R.uniform(.9, 1.3)))
def bush(x, y, z=0, r=.6): return tree(x, y, z-r*.4, r, leaves('#4c5232', '#8a8255'))
def palm_mesh(i):
    k = ('palm', i)
    if k not in _mesh:
        me = bpy.data.meshes.new('palm'); b = bmesh.new(); rr = __import__('random').Random(i)
        for f in range(26):
            a = f*2.4+rr.random()*.3; ln = rr.uniform(2.6, 3.7); lift = rr.uniform(.1, 1.1); side = Vector((-math.sin(a), math.cos(a), 0)); pts = []
            for j in range(13): u = j/12; pts.append(Vector((math.cos(a)*ln*u, math.sin(a)*ln*u, lift*u*1.6-(1.2+lift)*2.0*u*u)))
            for j in range(1, 12):
                p, d = pts[j], (pts[j+1]-pts[j-1]).normalized(); w = .72*math.sin(math.pi*min(1, j/12*.92+.08))**.6
                for sgn in (-1, 1): tip = p+side*sgn*w+d*.35+Vector((0, 0, -.18)); b.faces.new([b.verts.new(c) for c in (p-d*.09, p+d*.09, tip)])
            for j in range(12): b.faces.new([b.verts.new(c) for c in (pts[j]-side*.035, pts[j]+side*.035, pts[j+1]+side*.03, pts[j+1]-side*.03)])
        b.to_mesh(me); _mesh[k] = me
    return _mesh[k]
def palm(x, y, z=0, h=7.): cyl(x, y, z, .2, h, plain('#6b5843', .95), seg=10); return obj(palm_mesh(R.randrange(4)), (x, y, z+h), R.random()*6, leaves('#3a4a26', '#6f7d44'), (R.uniform(.9, 1.15),)*3)
def soft(x, y, z, w, d, h, m, r=.2, rot=0, taper=None):
    """A block with round edges, as cars and cabs have. taper=(front, back, side) pulls in the top."""
    me = bpy.data.meshes.new('s'); b = bmesh.new(); bmesh.ops.create_cube(b, size=1); bmesh.ops.transform(b, matrix=Matrix.Diagonal((w, d, h, 1)), verts=b.verts)
    if taper:
        for v in b.verts:
            if v.co.z > 0: v.co.x += -taper[0] if v.co.x > 0 else taper[1]; v.co.y -= math.copysign(taper[2], v.co.y)
    bmesh.ops.bevel(b, geom=b.edges[:], offset=min(r, w*.45, d*.45, h*.45), segments=4, profile=.6, affect='EDGES')
    for f in b.faces: f.smooth = True
    b.to_mesh(me); o = obj(me, (x, y, z+h/2), rot, m); return o
CARS = ['#d9d9d6', '#e8e7e3', '#1d1f21', '#5e6367', '#8b9093', '#7a1f1c', '#23364d', '#b7b2a6', '#f0efec', '#3b3e40']
def car(x, y, z=0, rot=0, color=None):
    def make():
        p = paint(color or R.choice(CARS)); soft(0, 0, .28, 4.4, 1.78, .72, p, .24); soft(-.25, 0, .92, 2.5, 1.6, .55, glass(), .2, taper=(.65, .45, .16)); soft(-.3, 0, 1.36, 1.45, 1.3, .13, p, .06)
        for a in (-1.35, 1.35):
            for s in (-.82, .82): cyl(a, s, .33, .33, .22, plain('#151515', .9), (math.pi/2, 0, 0))
    return group(make, (x, y, z), rot)
