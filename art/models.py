"""Small models without a background, for the menu, the services and the sectors, and three more scenes."""
import sys, math, time; sys.path.insert(0, __file__.rsplit('/', 1)[0] or '.'); import kit, journey; from kit import *
from scenes import forklift
def flat(): p = box(0, 0, -.05, 600, 600, .05, WHITE, bev=0); p.is_shadow_catcher = True
def m_sea(): water(150, 62, (0, 0, .05), '#1f8f93', .3, .3, .25); group(lambda: ship(112, 20, 5, 6, '#006652'), (0, 0, 0), 0); return 150, 6
def m_road(): box(0, 0, 0, 24, 6.5, .25, '#5b5956', bev=.1); [box(x, 0, .25, 2, .16, .02, WHITE, bev=0) for x in (-10, -5, 0, 5, 10)]; group(lambda: truck(GREEN, WHITE), (-1, 0, .25)); return 24, 1.6
def m_air(): plane(); return 74, 0
def m_customs():
    box(0, 0, 0, 18, 13, .25, '#cfc7b6'); box(0, 0, .25, 18, 5, .05, '#5b5956', bev=0); [box(x, y, .25, .5, .5, 5.4, WHITE) for x in (-3, 3) for y in (-4.6, 4.6)]; box(0, 0, 5.6, 8, 11.5, .8, DEEP); box(0, 0, 6.4, 8.4, 11.9, .3, WHITE); box(0, 4.3, .25, 3, 1.8, 2.5, WHITE); box(0, 4.3, 1.2, 3.1, 1.9, .9, '#13292c', .1, bev=0); beam((-4.2, -3.6, 1.3), (-4.2, 2, 4.6), .18, ORANGE); box(0, -5.8, 5.75, 5, .1, .5, MINT, emit=1.2, bev=0); container(-1.2, 0, .9, GREEN, 0, L20); box(-1.2, 0, .3, 6.2, 2, .6, '#26302f'); return 22, 2.6
def m_storage():
    box(0, 0, 0, 12, 7, .25, '#cfc7b6')
    for x in (-5, -1.7, 1.7, 5): [box(x, y, .25, .12, .12, 6, DEEP, bev=0) for y in (.6, 1.9)]
    for lv in range(3):
        [box(0, y, .4+lv*2, 10.2, .1, .15, ORANGE, bev=0) for y in (.62, 1.88)]
        for i in range(8): R.random() < .9 and pallet(-4.35+i*1.24, 1.25, .55+lv*2, R.choice(['boxes', 'green', 'crate', 'sacks', 'drums']))
    group(forklift, (-1.8, -1.6, .25), math.radians(35)); return 13.5, 2.7
def m_shared():
    container(0, 0, 0, DEEP, 0, L20, True); box(0, 0, .13, L20-.3, CW-.3, .05, '#9b7448', bev=0)
    for i, k in enumerate(('boxes', 'green', 'drums', 'sacks', 'crate')): [pallet(-2.2+i*1.08, y*.55, .18, k, math.pi/2) for y in (-1, 1)]
    pallet(-1.8, -2.6, 0, 'boxes', .2); pallet(.4, -2.7, 0, 'drums'); return 8.4, 1.1
def m_machinery():
    pallet(0, 0, 0, 'none'); box(0, 0, .13, 2.6, 1.3, .14, '#b98a55', bev=.01); box(-.35, 0, .27, 1.5, .9, .95, GREEN, .3, metal=.2); cyl(.75, 0, .75, .5, .5, '#c9cfcd', (0, math.pi/2, 0), .25, metal=.8); cyl(1.05, 0, .75, .16, .5, STEEL, (0, math.pi/2, 0), .2, metal=.9); [box(-.95+i*.17, 0, .4, .05, .96, .7, DEEP, bev=0) for i in range(7)]; box(-.5, 0, 1.22, .5, .5, .22, ORANGE, .4); a = [(.52*math.cos(t*math.pi/12)*(1 if t % 2 else .82), .52*math.sin(t*math.pi/12)*(1 if t % 2 else .82)) for t in range(24)]; g = prism(a, .22, OCHRE, (1.75, -.75, .52), rough=.3, metal=.5); g.rotation_euler = (math.radians(78), 0, .3); return 5, .6
def m_chemicals(): [pallet(x, y, 0, 'drums', r) for x, y, r in ((-.75, .1, 0), (.75, .2, .1))]; [drum(x, y, 0, c) for x, y, c in ((0, -.9, ORANGE), (.75, -.95, GREEN), (-.72, -.95, BLUE))]; return 3.1, .45
def m_food():
    pallet(-.7, .1, 0, 'green', 0); pallet(.75, .15, 0, 'sacks', .08); fr = [('#d8432b', .11), ('#e9a02e', .12), ('#7da63e', .11)]
    for j, x in enumerate((-.75, 0, .75)):
        box(x, -1, 0, .62, .44, .22, '#c99a66', .9, bev=.01); box(x, -1, .16, .54, .36, .05, '#8a6238', bev=0)
        for a in range(4):
            for b in range(3): bpy.ops.mesh.primitive_uv_sphere_add(radius=.075, location=(x-.2+a*.135, -1.12+b*.12, .27)); o = bpy.context.object; o.data.materials.append(mat(fr[j][0], .35)); [setattr(p, 'use_smooth', True) for p in o.data.polygons]
    return 3.1, .5
def m_construction():
    for k in range(3):
        for i in range(4-k):
            x = (i-(3-k)/2)*.62
            [box(x, 0, .12+k*.52+z, .5, 3.6, .06, '#b7573d', .5, bev=0) for z in (0, .4)]; box(x, 0, .18+k*.52, .06, 3.6, .36, '#b7573d', .5, bev=0)
    [box(0, y, 0, 3, .16, .12, '#b98a55', bev=0) for y in (-1.3, 0, 1.3)]
    for i in range(7): cyl(2.2+(i % 4)*.3+(.15 if i > 3 else 0), 0, .16+(.27 if i > 3 else 0), .14, 3.4, '#c9cfcd', (math.pi/2, 0, 0), .3, metal=.8)
    return 7.3, .75
def m_health():
    pallet(0, .2, 0, 'none'); [box(x, .2, .13+z, .58, .78, .5, WHITE, .5) for x in (-.3, .3) for z in (0, .52)]
    for x in (-.3, .3):
        for z in (.38, .9): box(x, -.2, z-.1, .22, .03, .07, GREEN, bev=0); box(x, -.205, z-.175, .07, .03, .22, GREEN, bev=0)
    box(1.25, -.1, 0, .7, .55, .55, BLUE, .4); box(1.25, -.1, .55, .74, .59, .09, WHITE, .4); [cyl(-.95+i*.17, -.75, 0, .06, .2, ['#8fdcc4', '#f1efe8', '#f45c1a', '#8fdcc4'][i]) for i in range(4)]; return 3.2, .5
def m_retail():
    for x, y, z, w, d, h, c in ((-.5, .2, 0, .9, .7, .6, '#c99a66'), (.45, .25, 0, .8, .7, .5, '#d8ae7c'), (-.35, .2, .6, .7, .6, .45, GREEN), (.5, .2, .5, .6, .5, .4, WHITE), (0, -.6, 0, .6, .5, .38, ORANGE), (.8, -.5, 0, .5, .45, .3, '#c99a66'), (-.85, -.55, 0, .55, .5, .34, MINT), (.05, .2, 1.05, .45, .4, .3, '#c99a66')): box(x, y, z, w, d, h, c, .8, bev=.012); box(x, y, z, .07, d+.006, h+.004, '#efe0c4', .5, bev=0)
    return 2.9, .55
M = dict(sea=m_sea, road=m_road, air=m_air, customs=m_customs, storage=m_storage, shared=m_shared, machinery=m_machinery, chemicals=m_chemicals, food=m_food, construction=m_construction, health=m_health, retail=m_retail)
def europe(): journey.scenery(); group(lambda: truck(ORANGE), (44, -4, .2)); camera((-10, -52, 24), (34, 14, 6), 30)
def plant(): journey.scenery(); group(lambda: truck(ORANGE), (586, -4, .2), math.pi); group(lambda: truck(GREEN, DEEP), (632, -4, .2), math.pi); camera((552, -44, 19), (604, 26, 11), 30)
def site():
    world('#4a9cb4', '#ffd8aa', 1.0, '#d9a878'); sun(228, 24, 5, '#ffcb94', 1.5); box(0, 0, -.3, 900, 900, .3, '#d3ad78', .95, bev=0)
    for x, y, w, d, n in ((-26, 46, 26, 18, 6), (12, 58, 22, 20, 9), (46, 44, 24, 18, 4)):
        for f in range(n+1):
            box(x, y, f*4, w, d, .45, '#d8d2c4', .9, bev=0)
            if f < n: [box(x+i*(w/2-1), y+j*(d/2-1), f*4, .8, .8, 4, '#c5beae', .9, bev=0) for i in (-1, -.33, .33, 1) for j in (-1, 0, 1)]; f < n-2 and box(x, y-d/2+.1, f*4+.45, w*.96, .12, 3.4, '#5f9c9c', .12, metal=.3, bev=0)
    for x, y, h, a in ((-6, 38, 52, .35), (34, 66, 60, 2.7)):
        for s, t in ((-1, -1), (1, -1), (1, 1), (-1, 1)): beam((x+s, y+t, 0), (x+s, y+t, h), .3, OCHRE)
        for z in range(0, h, 3): beam((x-1, y-1, z), (x+1, y-1, z+3), .16, OCHRE); beam((x-1, y+1, z), (x-1, y-1, z+3), .16, OCHRE)
        c, q = math.cos(a), math.sin(a); beam((x-c*14, y-q*14, h), (x+c*42, y+q*42, h), 1.1, OCHRE); beam((x, y, h), (x, y, h+7), .6, OCHRE); beam((x, y, h+7), (x+c*30, y+q*30, h+.5), .16, '#26302f'); beam((x, y, h+7), (x-c*13, y-q*13, h+.5), .16, '#26302f'); box(x-c*12, y-q*12, h-3, 3, 3, 3, '#8d9896'); box(x+1.6, y-1.6, h-2.6, 2, 2, 2.4, WHITE)
        lx, ly = x+c*24, y+q*24; beam((lx, ly, h), (lx, ly, h-21), .1, '#26302f'); container(lx, ly, h-24.5, ORANGE if h == 52 else MINT, a)
    group(lambda: truck(ORANGE), (-4, 4, 0)); group(lambda: (truck(GREEN, WHITE, False), [box(-1.2, y, 1.35, 11.5, .5, .55, '#b7573d', bev=0) for y in (-.8, 0, .8)]), (-34, 10, 0)); stack(38, 14, 0, 2, 3, 2)
    for x in range(-60, 70, 8): box(x, -4.5, 0, 7.6, .12, 1.9, GREEN if x % 3 else WHITE, bev=0) if x < -28 or x > 24 else None
    [pallet(8+i*2, 14, 0, k) for i, k in enumerate(('crate', 'sacks', 'crate', 'boxes'))]; camera((-34, -34, 9), (4, 30, 17), 26); fog(.0008)
if __name__ == '__main__':
    s = float(sys.argv[1]); only = sys.argv[2:]
    for n, f in M.items():
        if only and n not in only: continue
        t = time.time(); kit.R.seed(5); reset(); world('#cfe0e4', '#ffe6c6', .95); sun(232, 42, 3.6, '#ffe0b8', 5); wide, z = f(); n != 'air' and flat()
        d = Vector((-.62, -1, .62)).normalized(); camera(Vector((0, 0, z))+d*300, (0, 0, z), ortho=wide*1.12); render(kit.out('m-' + n), 960, 720, 48, s, .2, alpha=True); print('m', n, round(time.time()-t), flush=True)
    for n, f in dict(europe=europe, plant=plant, site=site).items():
        if only and n not in only: continue
        t = time.time(); kit.R.seed(11); reset(); n != 'site' and journey.light(); f(); render(kit.out(n), 1920, 1080, 44, s, .3); print(n, round(time.time()-t), flush=True)
