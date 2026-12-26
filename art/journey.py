"""The long scene that moves while you scroll, and the pieces that move over it. All with one camera, so 1 metre is the same everywhere."""
import sys, math, time; sys.path.insert(0, __file__.rsplit('/', 1)[0] or '.'); import kit; from kit import *
from scenes import forklift
LEN, HIGH, TILT = 640, 86, 27
def cam(cx, cz, wide):
    t = math.radians(TILT); d = Vector((0, math.cos(t), -math.sin(t))); up = Vector((0, math.sin(t), math.cos(t))); p = Vector((cx, 0, 0)) + up*cz - d*400; camera(p, p+d, ortho=wide)
def light():
    world('#a9cdd6', '#ffe0b4', .85); sun(228, 34, 4.2, '#ffd6a6', 2)
def factory(w, d, h, wall, roof, n=4):
    box(0, 0, 0, w, d, h, wall, .8)
    for i in range(n):
        s = w/n; p = prism([(0, 0), (s, 0), (s, 3.4)], d, roof, (-w/2+i*s, d/2, h), .0); p.rotation_euler = (math.pi/2, 0, 0); g = box(-w/2+(i+1)*s-.05, 0, h+.4, .2, d*.94, 2.6, '#cfe6e4', .2, bev=0)
    for i in range(int(w//5)): box(-w/2+3+i*5, -d/2-.03, h*.5, 2.8, .1, h*.28, '#27454a', .15, bev=0)
def land(pts, z, color, h=6, **k): prism(pts, h, color, (0, 0, z-h), rough=.95, **k)
def turbine(x, y):
    cyl(x, y, 0, .45, 26, WHITE, seg=12); box(x, y-.8, 25.6, 1, 2.6, 1, WHITE); a0 = R.random()*2
    for i in range(3): a = a0+i*2*math.pi/3; beam((x, y-2, 26), (x+math.cos(a)*12, y-2, 26+math.sin(a)*12), .42, WHITE)
def sailboat(x, y): prism([(-3, -.8), (-3, .8), (2, .9), (4, 0), (2, -.9)], 1, WHITE, (x, y, 0)); p = prism([(-2.4, 0), (1.6, 0), (.4, 9)], .08, '#f7ead2', (x, y, 1.4)); p.rotation_euler = (math.pi/2, 0, 0)
def scenery():
    q = -9.5
    water(900, 800, (320, 100, -.4), '#1f8f93', .3, .35, .25)
    grass, sand = '#8fb573', '#e2b877'
    land([(-60, -200), (62, -200), (70, -60), (74, q), (182, q), (190, 30), (204, 80), (230, 260), (-60, 260)], 0, grass)
    land([(700, -200), (560, -200), (552, -60), (546, q), (438, q), (432, 30), (420, 70), (396, 260), (700, 260)], 0, sand)
    concrete = '#cfc7b6'; land([(78, q), (182, q), (188, 40), (72, 40)], .12, concrete, 1); land([(438, q), (546, q), (552, 40), (433, 40)], .12, concrete, 1)
    for x in range(76, 184, 6): box(x, q-.2, -1, 1.2, .6, 1, '#26302f', bev=0)
    for x in range(440, 548, 6): box(x, q-.2, -1, 1.2, .6, 1, '#26302f', bev=0)
    for a, b in ((-60, 186), (436, 700)): box((a+b)/2, -4, .08, b-a, 7.4, .1, '#5b5956', .9, bev=0); [box(x, -4, .19, 3, .22, .02, WHITE, bev=0) for x in range(a, b, 8)]
    # Europe: the sender
    group(lambda: factory(44, 20, 9, '#c9735a', DEEP), (24, 18, 0)); box(24, 7.8, 0, 6, .5, 5.4, '#fff0d0', emit=1.5, bev=0); cyl(8, 30, 0, 1.4, 24, '#b9614a'); cyl(13, 31, 0, 1.4, 20, '#b9614a'); [pallet(33+i*2, 5, .1, k) for i, k in enumerate(('boxes', 'crate', 'boxes'))]
    group(forklift, (30, 3.4, .1), math.radians(160))
    for i in range(70):
        x, y = R.uniform(-58, 70), R.choice((R.uniform(36, 150), R.uniform(-60, -13))); tree(x, y, 0, R.uniform(4, 8), R.choice(['#4f8a55', '#3f7a4f', '#6b9a4f']))
    for x, y in ((-30, 26), (-18, 30), (-40, 38), (-8, 60), (20, 70), (48, 58), (62, 44)):
        box(x, y, 0, 8, 7, 5, WHITE, .8, bev=0); r = prism([(-4.4, 0), (4.4, 0), (0, 3.6)], 7.6, '#b95a43', (x, y+3.8, 5)); r.rotation_euler = (math.pi/2, 0, 0)
    for i in range(6): turbine(222+i*15, 34+(i % 2)*18)
    # port of departure
    for i, x in enumerate((104, 152)): group(lambda: crane(29, 26, 10, [GREEN, DEEP][i], 13, .62 if i else .2, 10, None if i == 0 else MINT, 12), (x, 1.5, .1))
    for x in (92, 105, 118, 131, 144, 157, 170): stack(x, 32, .1, 1, 5, 4)
    # at sea
    for x, y in ((226, 8), (300, 6), (326, 26), (246, 22), (408, 62), (428, 14)): sailboat(x, y)
    group(lambda: ship(110, 18, 4, 5, '#2c6f8f', WHITE), (352, 78, 0), math.pi); terrain(90, 60, '#d8bd8a', (374, 28, -2.6), 13, .035, 70, flat=lambda x, y: max(0, 1-(x/44)**2-(y/29)**2)); [palm(360+i*5, 16+(i % 3)*2, .5, 6) for i in range(5)]; cyl(384, 20, 3, 1.7, 15, WHITE); cyl(384, 20, 8, 1.76, 3.2, ORANGE); cyl(384, 20, 18, 1.3, 2.4, '#fff0c0', emit=2)
    # port of arrival and customs
    for i, x in enumerate((466, 512)): group(lambda: crane(29, 26, 10, [DEEP, GREEN][i], 13, .62 if i else .2, 10, SAND if i else None, 12), (x, 1.5, .1))
    for x in (450, 463, 476, 489, 502, 515): stack(x, 32, .1, 1, 5, 4)
    group(lambda: (box(0, 4, 7, 12, 26, 1, DEEP), box(0, 4, 8, 12.6, 26.6, .4, WHITE), [box(x, y, 0, .8, .8, 7, WHITE) for x in (-5, 5) for y in (4, 16)], box(0, 9.5, .2, 5, 2, 3, WHITE), box(0, 9.5, 1.5, 5.1, 2.1, 1, '#13292c', .1, bev=0), box(0, -9.05, 7.2, 7, .1, .8, MINT, emit=1.3, bev=0)), (541, 0, .1))
    # Saudi Arabia: the road and the receiver
    terrain(300, 230, '#dda362', (668, 160, -.05), 30, .02, 200, flat=lambda x, y: min(1, max(0, (y+100)/70))*min(1, max(0, (x+148)/70)), seed=5)
    for x in range(436, 640, 11): palm(x+R.random()*3, 14 if x > 555 else 46, 0, 6.5+R.random()*2)
    for x in range(560, 660, 17): palm(x, -17-R.random()*7, 0, 6+R.random()*2)
    group(lambda: (box(0, 0, 0, 46, 20, 9, WHITE, .6), box(0, 0, 9, 46.8, 20.8, .9, DEEP), box(0, -10.05, 6.6, 46, .2, 1, ORANGE, bev=0), [box(-18+i*9, -10.06, .9, 4.4, .2, 4.4, '#33504b' if i != 1 else '#fff0d0', emit=1.5 if i == 1 else 0, bev=0) for i in range(5)]), (606, 20, 0))
    for x, y, w, h in ((566, 60, 10, 20), (581, 66, 12, 30), (598, 60, 11, 26), (615, 68, 12, 33), (632, 60, 10, 22), (647, 66, 12, 28)): box(x, y, 0, w, w, h, R.choice(['#9cc9c3', '#e6d3ae', '#7fb3b0', '#d9c39a']), .25, metal=.1); [box(x, y, k*4, w+.2, w+.2, .35, WHITE, bev=0) for k in range(1, h//4)]
def feeder(L=78, B=15):
    """The ship in the story: the bridge is in front, so that the cranes reach the containers."""
    n = [(-L/2, -B*.45), (-L/2, B*.45), (-L/2+3, B/2), (L*.34, B/2), (L*.44, B*.3), (L/2, 0), (L*.44, -B*.3), (L*.34, -B/2), (-L/2+3, -B/2)]
    prism(n, 6, DEEP, (0, 0, -.5), rough=.35); prism([(x*1.003, y*1.01) for x, y in n], 1.4, RED, (0, 0, -1)); prism([(x*1.004, y*1.012) for x, y in n], .3, WHITE, (0, 0, 4.3)); prism([(L*.3, -B/2), (L*.34, -B/2), (L*.44, -B*.3), (L/2+1, 0), (L*.44, B*.3), (L*.34, B/2), (L*.3, B/2)], 2.4, DEEP, (0, 0, 5.5), rough=.35)
    box(L*.29, 0, 5.5, 8, B*.84, 11, WHITE); [box(L*.29, -B*.42-.04, 7.4+i*2.6, 6.4, .1, 1, '#12292c', .1, bev=0) for i in range(3)]; box(L*.29, 0, 16.5, 7, B*1.02, 2.4, WHITE); box(L*.29, -B*.51-.03, 17.1, 6, .1, 1.2, '#0d2326', .06, bev=0); box(L*.29-1, 3, 18.9, 2.4, 3, 3.6, ORANGE); cyl(L*.32, 0, 18.9, .15, 5, WHITE)
    for b in range(4):
        for r in range(5):
            for k in range(3 if r else 2):
                if not (r == 0 and b == 1 and k == 1): container(-L/2+8.6+b*12.9, (r-2)*2.62, 5.6+k*CH, R.choice(BOXES))
def catcher():
    p = box(0, 0, -.05, 200, 200, .05, WHITE, bev=0); p.is_shadow_catcher = True
PX = 1080/HIGH
def shot(name, fn, cx, cz, w, h, scale, alpha=True, samples=40, floor=False):
    t = time.time(); kit.R.seed(11); reset(); light(); fn(); floor and catcher(); cam(cx, cz, w); render(kit.out(name), round(w*PX), round(h*PX), samples, scale, .25, alpha=alpha); print(name, round(time.time()-t), flush=True)
if __name__ == '__main__':
    s = float(sys.argv[1]); only = sys.argv[2:]
    for n, a in dict(journey=(scenery, LEN/2, 17, LEN, HIGH, s, False), rig=(lambda: truck(ORANGE, WHITE, False), 1, 1, 24, 10, s, True, 40, True), load=(lambda: container(0, 0, 0, ORANGE), 0, 1, 14, 6, s), feeder=(feeder, 0, 9, 84, 34, s)).items():
        if not only or n in only: shot(n, *a)
