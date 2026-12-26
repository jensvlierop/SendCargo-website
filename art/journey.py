"""The long scene that moves while you scroll, seen from a drone, and the pieces that move over it. All with one camera, so 1 metre is the same everywhere."""
import sys, math, time; sys.path.insert(0, __file__.rsplit('/', 1)[0] or '.'); import kit, real; from kit import *; from real import *
LEN, HIGH, TOP, TILT = 640, 86, 52, 58
def cam(cx, cz, wide):
    t = math.radians(TILT); d = Vector((0, math.cos(t), -math.sin(t))); up = Vector((0, math.sin(t), math.cos(t))); p = Vector((cx, 0, 0)) + up*cz - d*400; camera(p, p+d, ortho=wide)
def light(el=36, az=222):
    w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True; t = w.node_tree; n = t.nodes.new('ShaderNodeTexSky'); n.sky_type = 'MULTIPLE_SCATTERING'; n.sun_disc = False; n.sun_elevation = math.radians(el); n.sun_rotation = math.radians(90-az); t.links.new(n.outputs[0], t.nodes['Background'].inputs[0]); t.nodes['Background'].inputs[1].default_value = .085
    sun(az, el, 4.6, '#ffe3c0', .6)
def lane(x0, x1, y, w=8., dash=True):
    sheet_at(x1-x0, w, asphalt('#4b4b49', (y-2.8, y-1, y+1, y+2.8)), ((x0+x1)/2, y, .06))
    for s in (-1, 1): sheet_at(x1-x0, .14, line(), ((x0+x1)/2, y+s*(w/2-.4), .075))
    if dash: [sheet_at(3, .14, line(), (x, y, .075)) for x in range(int(x0)+2, int(x1), 9)]
def shed(w, d, h, roof='#b4b5b0', wall='#cfcac0', docks=0, stripe=None, sky=True):
    """A modern hall from above: ribbed roof, skylights, machines, docks on the side of the viewer."""
    box(0, 0, 0, w, d, h, sheet(wall, 1.3), bev=0); sheet_at(w, d, sheet(roof, .9), (0, 0, h+.02))
    for s in (-1, 1): box(0, s*d/2, h-.4, w+.5, .5, 1.1, plain('#8e908c'), bev=0); box(s*w/2, 0, h-.4, .5, d+.5, 1.1, plain('#8e908c'), bev=0)
    if sky: [box(x, y, h, 1.3, d*.3, .25, plain('#dfe6e4', .25), bev=0) for x in frange(-w/2+5, w/2-4, 6.5) for y in (-d*.23, d*.23)]
    for i in range(max(2, int(w/11))): x = -w/2+6+i*(w-12)/max(1, int(w/11)-1)+R.uniform(-1, 1); y = R.uniform(-1.5, 1.5); box(x, y, h, 2.6, 1.8, 1.3, plain('#a9aca9', .4)); cyl(x-.6, y, h+1.3, .5, .12, plain('#3a3c3c')); cyl(x+.6, y, h+1.3, .5, .12, plain('#3a3c3c')); box(x, y+2, h, .4, 3, .35, plain('#9da09d', .4), bev=0)
    if stripe: box(0, -d/2-.06, h-1.9, w, .1, 1.1, plain(stripe), bev=0)
    for i in range(docks): x = -w/2+w*(i+.5)/docks; box(x, -d/2-.08, .9, 3.4, .14, 3.6, plain('#33383a'), bev=0); box(x, -d/2-.5, .5, 3.6, .8, .5, plain('#22262a'), bev=0); [sheet_at(.15, 14, line(), (x+s*2.3, -d/2-8, .09)) for s in (-1, 1)]
def frange(a, b, s):
    while a < b: yield a; a += s
def rig(x, y, rot, color, cab=WHITE): return group(lambda: truck(color, cab), (x, y, .08), rot)
def house(x, y, rot):
    def make():
        w, d = R.uniform(9, 12), R.uniform(7, 8.5); box(0, 0, 0, w, d, 4.6, plain(R.choice(['#cdbfa8', '#9c6b54', '#d6d0c2', '#8f5f4b'])), bev=0); t = tiles(R.choice(['#8a4634', '#6e4437', '#5b5552', '#94533c']))
        r = prism([(-d/2-.5, 0), (d/2+.5, 0), (0, d*.42)], w+.8, t, (-(w+.8)/2, 0, 4.6)); r.rotation_euler = (math.pi/2, 0, math.pi/2); box(w*.28, .9, 5.6, .8, .8, 2.6, plain('#7c4a3b'), bev=0); [box(q, -1.9, 5.9, 1, .9, .12, glass(), rot=0) for q in ()]
        flat([(-w*.9, -d*1.35), (w*.9, -d*1.35), (w*.9, d*1.2), (-w*.9, d*1.2)], .04+R.random()*.05, grass('#5d7040', '#7c8a4f')); sheet_at(3, d, concrete('#9c958a', 1.), (w*.3, -d*.9, .07)); R.random() < .8 and car(w*.3, -d*1.0, .08, math.pi/2)
        [tree(R.uniform(-w*.8, w*.1), d*R.uniform(.75, 1.05), 0, R.uniform(1.2, 2.4)) for i in range(3)]; [bush(q, -d*1.32, 0, .8) for q in frange(-w*.85, w*.1, 1.2)]
    return group(make, (x, y, 0), rot)
def quay(x0, x1, q, yard):
    """The edge of a port with rails, marks, lamps and rows of containers."""
    c = concrete('#a19b90', 6.); flat([(x0, q), (x1, q), (x1+6, 70), (x0-6, 70)], .05, c); box((x0+x1)/2, q-.5, -5, x1-x0, 1.2, 5.3, plain('#6f6b63'), bev=0); box((x0+x1)/2, q+.1, .3, x1-x0, .3, .06, plain('#c9a227'), bev=0)
    for x in frange(x0+3, x1, 7): box(x, q-1.3, -2.2, 1.6, .7, 2.2, plain('#17191a'), .9); cyl(x+3, q+.9, .1, .22, .5, plain('#2a2c2c'))
    for y in (1.5, 14.5): [sheet_at(x1-x0-4, .09, plain('#4b4643', .4, .7), ((x0+x1)/2, y+s, .1)) for s in (-.12, .12)]; sheet_at(x1-x0-4, .8, asphalt('#54524e'), ((x0+x1)/2, y, .09))
    for x in frange(x0+10, x1, 34):
        for y in (19.5, 53): cyl(x, y, 0, .22, 19, plain('#9a9d9c', .4)); box(x, y, 19, 3, .5, .3, plain('#8b8e8d'), bev=0)
    for x in yard: stack(x, 34, .06, 1, 8, 4, thin=.55); [sheet_at(.16, 26, line('#c9a227'), (x+s*6.7, 34, .1)) for s in (-1, 1)]
    for i in range(7): x = R.uniform(x0+4, x1-4); car(x, R.uniform(17, 19), .1, R.choice((0, math.pi)))
def cranes(side):
    """Two cranes at a quay. They are also drawn on their own, because the truck and the ship pass under them."""
    for i, x in enumerate(((104, 152), (466, 512))[side]): group(lambda: crane(29, 29, 10, ('#2b5f86', '#b9bcb8')[side], 13, .62 if i else .2, 10, (None if i == 0 else ('#8a3a29', '#cfccc3')[side]), 12), (x, 1.5, .1))
def customs():
    group(lambda: (box(0, 3, 6.6, 15, 30, .9, sheet('#c4c2ba', 1.), bev=0), box(0, -12.1, 6.5, 15.3, .3, 1.3, plain(DEEP), bev=0), [box(s*7.6, 3, 6.5, .3, 30, 1.3, plain(DEEP), bev=0) for s in (-1, 1)], [box(x, y, 0, .7, .7, 6.6, plain('#d8d5cc'), bev=0) for x in (-6, 6) for y in (2, 9, 16)], [box(0, y, .1, 4, 1.6, 2.7, plain('#dcd9d0')) for y in (3, 10)], [box(x, y, 7.5, 2.4, 1.8, 1.2, plain('#a3a5a2', .4)) for x, y in ((-3, 8), (3, 12))]), (541, 0, .1))
def scenery():
    q = -9.5
    sheet_at(1200, 900, ocean('#152f36', '#22464a', .08, 1., (318, 440)), (320, 100, -3))
    # Europe
    flat([(-90, -200), (62, -200), (68, -60), (74, q), (184, q), (190, 30), (204, 80), (230, 300), (-90, 300)], -.02, grass())
    for (x, y, w, d), (a, b, rot) in zip(((-52, 78, 56, 60), (10, 84, 60, 50), (70, 92, 52, 44), (-50, -46, 50, 48), (6, -47, 54, 46), (48, -52, 24, 50)), (('#6f7f42', '#8c944f', .1), ('#a08d55', '#b9a66a', 1.5), ('#4f6b37', '#6a8044', .1), ('#7e6a4a', '#96805b', .05), ('#5f7a3c', '#7b8f4b', 1.55), ('#a5915b', '#bda970', .1))): sheet_at(w, d, field(a, b, 1.1, rot), (x, y, .02))
    for x in frange(-70, 66, 3.1): R.random() < .8 and tree(x+R.uniform(-1, 1), 51+R.uniform(-1.5, 1.5), 0, R.uniform(1.6, 3.4)); R.random() < .75 and tree(x+R.uniform(-1, 1), -19+R.uniform(-1, 1), 0, R.uniform(1.5, 2.8))
    for i in range(130): x = R.uniform(188, 206); tree(R.uniform(60, 76), R.uniform(-60, -14), 0, R.uniform(1.8, 3.6))
    for i in range(16): tree(-20+R.uniform(-1, 1), 52+i*3.4, 0, R.uniform(1.8, 3)); tree(41+R.uniform(-1, 1), 54+i*3, 0, R.uniform(1.8, 3))
    lane(-100, 183.5, -4)
    flat([(-9, 0), (58, 0), (58, 47), (-9, 47)], .03, asphalt('#57564f')); group(lambda: shed(48, 22, 9, docks=6, stripe=DEEP), (24, 33, 0)); group(lambda: shed(13, 9, 7, '#8d8f8c', '#7b4a3b', sky=False), (-1, 36, 0))
    rig(8.2, 13.6, math.pi/2, '#a9adab'); rig(24.1, 13.6, math.pi/2, '#234466', '#23364d'); rig(40, 13.6, math.pi/2, WHITE, '#7a1f1c')
    for i in range(9): R.random() < .8 and car(-6.5+(i % 3)*0, 5+i*2.7, .05, 0); sheet_at(5, .12, line(), (-6.3, 3.7+i*2.7, .06))
    [pallet(50+i*1.7, 18+(i % 2)*2, .05, k) for i, k in enumerate(('boxes', 'crate', 'boxes', 'sacks'))]
    for x, y, r in ((-28, 12, .1), (-46, 13, -.1), (-27, 34, 3.2), (-46, 33, 3.0), (-64, 14, .05), (-64, 34, 3.1)): house(x, y, r)
    for x in (4, 30, 52): tree(x+R.uniform(-1, 1), 49, 0, 3)
    quay(76, 184, q, (92, 105.5, 119, 132.5, 146, 159.5, 173))
    cranes(0)
    # the sea
    for x, y, r in ((238, 8, math.pi*.97), (300, 2, .06)): group(lambda: (prism(hull(13, 4, .45), 1.5, plain('#d9d6cd', .4), (0, 0, 0)), prism(hull(12, 3.4, .45), .06, plain('#8a7660', .8), (0, 0, 1.5)), soft(-.8, 0, 1.4, 4.2, 2.6, 1.9, plain('#e4e1d9', .3), .3), soft(-.3, 0, 2.2, 3.4, 2.65, .7, glass(), .1), cyl(-1.4, 0, 3.3, .06, 2.4, plain('#dcd9d0'))), (x, y, -3), r); wake(x, y, -2.9, r, 13, 1.8, .35, 4)
    group(lambda: ship(158, 25, 6, 9), (338, 42, -3), math.pi+.02); wake(338, 42, -2.88, math.pi+.02, 158, 12.5, .2, 2.2)
    # port of arrival and customs
    flat([(720, -220), (560, -220), (553, -60), (546, q), (436, q), (430, 30), (418, 70), (396, 320), (720, 320)], -.02, desert())
    quay(438, 546, q, (450, 463.5, 477, 490.5, 504, 517.5))
    cranes(1)
    lane(440, 720, -4)
    customs()
    # Saudi Arabia
    o = terrain(330, 190, '#c79a66', (690, 175, -.4), 22, .018, 260, flat=lambda x, y: min(1, max(0, (y+75)/60))*min(1, max(0, (x+150)/70)), seed=5); o.material_slots[0].material = desert()
    for i in range(170): x, y = R.uniform(556, 700), R.choice((R.uniform(-60, -11), R.uniform(3, 8), R.uniform(46, 90))); bush(x, y, 0, R.uniform(.3, .9))
    flat([(572, 0), (640, 0), (640, 50), (572, 50)], .03, asphalt('#77716a')); group(lambda: shed(54, 24, 10, '#dad6cb', '#d9cfbb', docks=6, stripe=ORANGE), (606, 32, 0)); rig(583.5, 11.4, math.pi/2, WHITE); rig(610.5, 11.4, math.pi/2, '#8a3a29'); rig(628.5, 11.4, math.pi/2, '#a9adab', '#23364d')
    for x in frange(556, 700, 9.5): palm(x+R.random(), -10.6, 0, 7+R.random()*2); (x < 572 or x > 640) and palm(x+R.random(), 3, 0, 7+R.random()*2)
    for i in range(9): R.random() < .8 and car(575+i*2.9, 3.4, .05, math.pi/2)
    for x, y, w, h in ((560, 26, 13, 14), (560, 45, 14, 22), (650, 16, 14, 18), (668, 14, 13, 12), (652, 38, 15, 26), (670, 36, 13, 16)):
        box(x, y, 0, w, w, h, windows(R.choice(['#cbb993', '#d8cbb0', '#bfae8c'])), bev=0); sheet_at(w, w, concrete('#b3a78f', 3.), (x, y, h+.02)); [(box(x+s*w/2, y, h, .3, w+.3, 1, plain('#cdbf9f'), bev=0), box(x, y+s*w/2, h, w+.3, .3, 1, plain('#cdbf9f'), bev=0)) for s in (-1, 1)]
        box(x+2, y+2, h, 4, 3.4, 2.8, plain('#c2b494'), bev=0); cyl(x-3.5, y+3, h, 1, 1.8, plain('#d9d9d4', .4)); [box(x-4+k*1.9, y-3.5, h, 1.3, 1.1, 1, plain('#b9bbb7', .4)) for k in range(5)]
    flat([(553, 3), (570, 3), (570, 17), (553, 17)], .02, asphalt('#77716a')); [R.random() < .8 and car(555+i*2.9, y, .04, math.pi/2) for i in range(5) for y in (6, 13)]
def feeder(L=78, B=15):
    """The ship in the story: the bridge is in front, so that the cranes reach the containers."""
    n = hull(L, B, .2); side, deck = paint('#123c35'), plain('#6b4035', .85, 0, .9)
    prism(n, 6, side, (0, 0, -.5)); prism([(x*1.002, y*1.008) for x, y in n], 1.4, plain('#712a1e'), (0, 0, -1)); prism([(x*.985, y*.95) for x, y in n], .08, deck, (0, 0, 5.5)); prism([(x*1.003, y*1.008) for x, y in n], .22, plain('#dcd9d0'), (0, 0, 4.5)); rail(n, 5.5)
    bridge(L*.285, 5.5, B*.94, 7, 3, '#123c35', ORANGE); [(cyl(L*.42, s*1.8, 5.6, .5, 1.2, plain('#3b4a46'), (math.pi/2, 0, 0)), cyl(L*.45, s*1.2, 5.6, .16, .6, plain('#2a2c2c'))) for s in (-1, 1)]; box(L*.42, 0, 5.6, 1.6, 1.4, 1.1, '#3b4a46')
    for b in range(4):
        box(-L/2+8.6+b*12.9, 0, 5.4, 12.3, B*.93, .5, plain('#5e4138'), bev=.05); [box(-L/2+2.1+b*12.9, y, 5.6, .35, .35, 3.4, plain('#8b8e8a'), bev=0) for y in (-6.6, -2.2, 2.2, 6.6)]
        for r in range(5):
            for k in range(3 if r else 2):
                if not (r == 0 and b == 1 and k == 1): container(-L/2+8.6+b*12.9, (r-2)*2.62, 5.6+k*CH, R.choice(BOXES))
def catcher():
    p = box(0, 0, -.05, 200, 200, .05, WHITE, bev=0); p.is_shadow_catcher = True
PX = 1080/HIGH
def shot(name, fn, cx, cz, w, h, scale, alpha=True, samples=40, floor=False):
    t = time.time(); kit.R.seed(11); reset(); light(); fn(); floor and catcher(); cam(cx, cz, w); render(kit.out(name), round(w*PX), round(h*PX), samples, scale, .32, alpha=alpha); print(name, round(time.time()-t), flush=True)
if __name__ == '__main__':
    s = float(sys.argv[1]); only = sys.argv[2:]
    for n, a in dict(journey=(scenery, LEN/2, TOP-HIGH/2, LEN, HIGH, s, False), rig=(lambda: truck(ORANGE, WHITE, False), 1, 1, 24, 10, s, True, 40, True), load=(lambda: container(0, 0, 0, ORANGE), 0, 1, 14, 6, s), feeder=(feeder, 0, 4, 84, 44, s), wake=(lambda: wake(0, 0, .1, 0, 78, 7.4, .2, 1.8), -22, 4, 140, 44, s), over1=(lambda: cranes(0), 128, TOP-HIGH/2, 90, HIGH, s), over2=(lambda: (cranes(1), customs()), 500, TOP-HIGH/2, 104, HIGH, s), look=(scenery, float(sys.argv[3]) if only[:1] == ['look'] else 0, TOP-HIGH/2, 153, HIGH, s, False)).items():
        if (not only and n != 'look') or n in only: shot(n, *a)
