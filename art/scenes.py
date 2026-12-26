"""The large pictures. python scenes.py <size from 0 to 1> <names>, for example: python scenes.py 0.3 port"""
import sys, math, time; sys.path.insert(0, __file__.rsplit('/', 1)[0] or '.'); import kit; from kit import *
def port():
    world('#3f8fae', '#ffd3a0', 1.0, '#d99a68'); sun(205, 13, 5.5, '#ffbe80', 1.5)
    water(1600, 900, (0, -450, 0), '#0b5560', .16, .45); box(0, 160, -3, 1600, 320, 5, '#b7a78f', .9, bev=0); box(0, 2, -3, 1600, 3, 5.5, '#6f6a60', .9, bev=0)
    group(lambda: ship(170, 27, 6, 8, '#006652'), (10, -19, 0), math.pi)
    for i, x in enumerate((-62, -8, 47, 122, -135)): group(lambda: crane(34, 36, 14, [GREEN, DEEP, GREEN, DEEP, GREEN][i], trolley=[.3, .5, .42, .3, .6][i], drop=[13, 8, 17, 9, 11][i], load=[ORANGE, MINT, SAND, WHITE, GREEN][i]), (x, 6, 2))
    for x in range(-190, 200, 42):
        for y in (52, 78, 104): stack(x, y, 2, 3, 5, 4)
    for x in (-95, -30, 25, 80): group(lambda: truck(R.choice(BOXES)), (x, 32, 2), 0 if x % 2 else math.pi)
    camera((-118, -104, 27), (-4, 8, 17), 30); fog(.0011)
def sea():
    world('#4a9cb4', '#ffdcb0', 1.15, '#d9a878'); sun(290, 24, 5, '#ffd0a0'); water(3000, 3000, (0, 0, 0), '#0a525e', .1, .55)
    group(lambda: ship(190, 28, 6, 10, '#006652'), (0, 0, 0), math.radians(8))
    for s in (-1, 1):
        for i in range(60):
            t = i/60; x = 90-t*330; y = s*(6+t*64)+R.uniform(-2, 2); o = box(x*.99-y*.14, y*.99+x*.14, -.25, 7*(1-t*.6), 1.6*(1-t*.5), .36, '#e6f1ee', .9, rot=s*-.2+.14, bev=0)
    for i in range(90): t = i/90; o = box(-98-t*180, -13+R.uniform(-9, 9)*(1+t), -.25, 9*(1-t*.7), 1.3, .35, '#d9ebe6', .9, rot=.14, bev=0)
    camera((150, -135, 74), (8, 4, 8), 40); fog(.0006)
def road():
    world('#4a97b0', '#ffd6a6', 1.0, '#d79d68'); sun(235, 17, 5.5, '#ffc288', 1.2)
    f = lambda x, y: min(1, max(0, (abs(y)-13)/42)); terrain(1000, 520, '#d9a062', (0, 0, -.6), 34, .014, 420, flat=f, seed=3)
    box(0, 0, -.5, 1000, 15, .52, '#4d4a47', .9, bev=0); [box(x, 0, .03, 4, .2, .02, WHITE, bev=0) for x in range(-300, 300, 10)]; [box(0, s*6.6, .03, 1000, .2, .02, WHITE, bev=0) for s in (-1, 1)]
    group(lambda: truck(ORANGE, WHITE), (8, -3.2, .05)); group(lambda: truck(GREEN, DEEP), (-44, -3.2, .05)); group(lambda: truck(MINT, WHITE), (-6, 3.4, .05), math.pi); group(lambda: truck(SAND, DEEP), (-120, 3.4, .05), math.pi)
    [cyl(x, s*8.4, 0, .06, 1, WHITE, seg=8) for x in range(-200, 200, 20) for s in (-1, 1)]
    camera((36, -25, 6.2), (3, 1, 3.2), 31); fog(.0009, box_size=(1400, 900, 120))
def air():
    world('#2f6f86', '#ffc690', .95, '#f0a877'); sun(200, 9, 5, '#ffbd85', 1.5)
    group(plane, (0, 0, 60), math.radians(24)); m = mat('#fff1e2', 1)
    prism([(-4000, -900), (4000, -900), (4000, 4000), (-4000, 4000)], 1, '#0a7480', (0, 0, -60), rough=.85)
    for i in range(75):
        x, y = R.uniform(-420, 420), R.uniform(-60, 900)
        for k in range(9): r = R.uniform(5, 15); obj(sphere(), (x+R.gauss(0, 24), y+R.gauss(0, 11), -36+R.uniform(-2, 5)), 0, m, (r*1.5, r*1.1, r*.6))
    camera((74, -92, 96), (-10, 6, 63), 35, shift=(-.17, 0)); fog(.00035, '#ffdcbc', (1600, 1400, 60))
def sphere():
    if 'sph' not in kit._mesh:
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=4, radius=1); o = bpy.context.object; me = o.data; bpy.data.objects.remove(o)
        for p in me.polygons: p.use_smooth = True
        kit._mesh['sph'] = me
    return kit._mesh['sph']
def forklift():
    box(0, 0, .35, 1.7, 1.05, .75, ORANGE, .35, bev=.08); box(-.6, 0, 1.1, .6, 1, .35, '#23302e'); wheels((-.55, .6), .5, .3); [beam((x, y, 1.1), (x*.8, y, 2.2), .07, '#23302e') for x in (-.75, .6) for y in (-.45, .45)]; box(-.05, 0, 2.2, 1.5, 1.05, .07, '#23302e'); [box(1.05, y, .1, .12, .1, 2.6, '#3a4644') for y in (-.32, .32)]; [box(1.7, y, .3, 1.2, .12, .06, '#3a4644', bev=0) for y in (-.25, .25)]; pallet(1.85, 0, .36, 'green', math.pi/2)
def hall():
    world('#9fc0bb', '#ffe2bd', .35); box(0, 0, -.2, 60, 90, .2, '#b9b3a6', .28, bev=0); box(0, 0, 11, 60, 90, .3, '#e8ebe6', bev=0); box(-14.2, 0, 0, .3, 90, 11, '#dfe6e1', bev=0); box(14.2, 0, 0, .3, 90, 11, '#dfe6e1', bev=0); box(0, 40, 0, 30, .3, 11, '#dfe6e1', bev=0)
    for sx in (-1, 1):
        for x0 in (4.6, 10.4):
            for y in range(-24, 38, 3): [box(sx*(x0+q), y, 0, .1, .1, 8.6, DEEP, .4, bev=0) for q in (-.55, .55)]
            for lv in range(5):
                [box(sx*(x0+q), 7, .15+lv*1.95, .08, 62, .13, ORANGE, .4, bev=0) for q in (-.5, .5)]
                for y in range(-23, 37, 1): R.random() < .84 and pallet(sx*x0, y, .28+lv*1.95, R.choice(['boxes', 'boxes', 'crate', 'sacks', 'green', 'boxes']), math.pi/2)
    for y in range(-24, 40, 8): lamp(0, y, 10.6, 1.4, 420, '#fff0d8', 5); box(0, y, 10.7, 1.4, 5, .08, '#fff4e2', emit=5, bev=0)
    [box(s*2.7, 7, .003, .1, 62, .006, OCHRE, bev=0) for s in (-1, 1)]
    group(forklift, (.9, -13.5, 0), math.radians(118)); pallet(-1.6, -8, 0, 'boxes', .1, 4); pallet(-1.7, -6.4, 0, 'crate', .05); lamp(0, 38, 5, 9, 1500, '#ffc993', 8, (0, -1, -.15)); camera((-1.2, -23, 1.9), (.5, 0, 2.6), 27)
def customs():
    world('#4d9ab2', '#ffd8aa', 1.0, '#d0a070'); sun(222, 19, 4.6, '#ffc58c', 1.5); box(0, 0, -.3, 700, 700, .3, '#c9b593', .95, bev=0); box(0, 0, -.02, 700, 34, .06, '#57544f', .9, bev=0)
    [box(0, y, .05, 700, .18, .01, WHITE, bev=0) for y in (-6, 0, 6)]
    box(0, 0, 7.4, 15, 42, 1.0, DEEP, .4); box(0, 0, 8.4, 15.6, 42.6, .5, WHITE); [box(x, y, 0, .8, .8, 7.4, WHITE) for x in (-6, 6) for y in (-18, -9, 0, 9, 18)]
    for y in (-13.5, -4.5, 4.5, 13.5): box(0, y, 7.32, 11, .5, .08, '#fff2d6', emit=8, bev=0)
    for y in (-9, 0, 9): box(1, y, .1, 5, 1.7, .25, '#d8d2c4'); box(1.4, y, .35, 2.7, 1.5, 2.6, WHITE); box(1.4, y, 1.35, 2.76, 1.56, 1.0, '#13292c', .08, bev=0); box(7.45, y, 7.55, .1, 4, .7, MINT, emit=1.6, bev=0)
    for y, c, x in ((-4.5, ORANGE, 9), (-13.5, GREEN, 0), (4.5, MINT, -10), (13.5, SAND, -4)): group(lambda: truck(c, WHITE if c != SAND else DEEP), (x, y, .05))
    for i, y in enumerate((-13.5, -4.5, 4.5, 13.5)): beam((8.6 if i != 1 else 3.6, y-3.4, 1.1), ((8.6 if i != 1 else 3.6), y-3.4+(5.4 if i != 1 else .3), 1.1 if i != 1 else 6.2), .16, ORANGE)
    for x in range(-90, -20, 19): [group(lambda: truck(R.choice(BOXES)), (x, y, .05)) for y in (-13.5, -4.5, 4.5) if R.random() < .75]
    for x in range(-60, 60, 14): palm(x, 25+R.random()*3, 0, 7+R.random()*2)
    stack(-40, 60, 0, 6, 6, 4); camera((40, -27, 8.5), (0, -1.5, 3.6), 30); fog(.0010)
def city():
    world('#3f8fae', '#ffd2a2', 1.05, '#d09a6c'); sun(232, 20, 5, '#ffc890', 1.5); box(0, 0, -.3, 1400, 1400, .3, '#cdb48b', .95, bev=0); box(0, -9, -.02, 1400, 14, .06, '#54514d', .9, bev=0)
    for i in range(150):
        x, y = R.uniform(-330, 330), R.uniform(130, 520); h = R.choice((14, 20, 26, 34))*(1+.4*R.random()); w = R.uniform(14, 30); box(x, y, 0, w, w*.8, h, R.choice(['#dcc39a', '#e8d6b6', '#cfae7f', '#efe4cf']), .85, bev=0); [box(x, y-w*.4-.05, 3+k*4, w*.86, .1, 1.5, '#2f4a4d', .15, bev=0) for k in range(int(h//4)-1)]
    for x, y, w, h, c in ((-70, 240, 24, 120, '#7fb3b0'), (-20, 300, 28, 165, '#8fc3bd'), (38, 230, 22, 98, '#d9c9a7'), (90, 290, 30, 140, '#6aa09f'), (-130, 300, 26, 92, '#e3d3b2'), (150, 250, 24, 80, '#9ec7c0')):
        o = prism([(-w/2, -w/2), (w/2, -w/2), (w/2, w/2), (-w/2, w/2)], h, c, (x, y, 0), .2, rough=.18, metal=.3); [box(x, y, k*6, w*1.01, w*1.01, .5, WHITE, rot=.2, bev=0) for k in range(1, int(h//6))]; prism([(-w/3, -w/3), (w/3, -w/3), (w/3, w/3), (-w/3, w/3)], h*.12, c, (x, y, h), .6, rough=.2)
    box(-8, 26, 0, 66, 30, 11, WHITE, .5); box(-8, 26, 11, 67, 31, 1.1, DEEP); box(-8, 10.9, 7.6, 66, .3, 1.2, ORANGE, bev=0)
    for i in range(6): x = -34+i*10.4; box(x, 10.9, 1.1, 4, .2, 4.2, '#33504b' if i != 3 else '#fff0d0', emit=0 if i != 3 else 2.5, bev=0); box(x, 9.8, 0, 4.4, 2.2, 1.1, '#8a8578')
    group(lambda: truck(ORANGE), (-2.8, 1.4, .05), -math.pi/2); group(lambda: truck(GREEN, DEEP), (-23.6, 1.4, .05), -math.pi/2); group(lambda: truck(MINT, WHITE), (30, -11.5, .05))
    for x in (-62, 16, 29, 42, 55, 68): palm(x, -19.5, 0, 7+R.random()*2)
    camera((-42, -44, 12), (2, 22, 11), 31); fog(.0009)
def shared():
    world('#cfe3da', '#f4e4cc', .8); sun(230, 38, 3, '#ffe0b8', 4); box(0, 0, -.2, 400, 400, .2, '#e9d9bd', .9, bev=0); container(0, 0, 0, DEEP, 0, L40, True); box(0, 0, .13, L40-.3, CW-.3, .05, '#9b7448', bev=0)
    kinds = ['boxes']*2+['green']*2+['drums']*2+['sacks']*2+['crate']*3
    for i, k in enumerate(kinds):
        for y in (-.5, .5): pallet(-5.3+i*.98, y*1.02, .18, k, math.pi/2)
    for i, (x, k) in enumerate(((-6.5, 'boxes'), (-3.9, 'green'), (-1.7, 'drums'), (.9, 'sacks'), (3.4, 'crate'))): pallet(x, -3.2-(i % 2)*.5, 0, k, .15*(i-2))
    group(forklift, (6.9, -3.4, 0), math.radians(160)); lamp(0, -7, 6, 10, 700, '#fff1dc', 3, (0, 1, -.7)); camera((-5.5, -13.5, 5.4), (.5, -.6, 1.05), 33)
def yard():
    world('#86b0b2', '#ffdcb0', .8); sun(215, 33, 4.4, '#ffd2a0', 1.5); box(0, 0, -.2, 900, 900, .2, '#b9aa91', .92, bev=0)
    for gx in range(-3, 4):
        for gy in range(-3, 4): stack(gx*46, gy*24, 0, 3, 6, 4, thin=.5)
    for gy in range(-3, 4):
        for x in range(-150, 150, 34): R.random() < .6 and group(lambda: truck(R.choice(BOXES+[ORANGE]), R.choice([WHITE, DEEP])), (x+R.random()*12, gy*24+12, 0), R.choice((0, math.pi)))
    container(0, 0, 4*CH+.1, ORANGE); camera((-30, -62, 74), (2, -2, 0), 42)
EXP = dict(port=.5, sea=.55, road=.4, air=.35, hall=.15, customs=.4, city=.4, shared=.05, yard=.3)
S = dict(port=port, sea=sea, road=road, air=air, hall=hall, customs=customs, city=city, shared=shared, yard=yard)
if __name__ == '__main__':
    scale = float(sys.argv[1]); w, h = 1920, 1080
    for n in sys.argv[2:]:
        t = time.time(); kit.R.seed(7); reset(); S[n](); render(kit.out(n), w, h, 44, scale, EXP[n]); print(n, round(time.time()-t), flush=True)
