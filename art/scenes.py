"""The large pictures. python scenes.py <size from 0 to 1> <names>, for example: python scenes.py 0.3 port"""
import sys, math, time; sys.path.insert(0, __file__.rsplit('/', 1)[0] or '.'); import kit, real, journey; from kit import *; from real import *
from journey import light, quay, scenery, shed
def haze(d=.0006, color='#cfd8dc', h=120): fog(d, color, (3000, 3000, h))
def sea():
    light(24, 205); sheet_at(6000, 6000, ocean('#0f2b34', '#1a434b', .07, 1.5)); ship(290, 42, 8, 17, '#16324a'); wake(0, 0, .15, 0, 290, 21, .22, 2.6); haze(.0004)
    camera((250, -190, 150), (28, 6, 6), 44)
def port():
    light(20, 215); sheet_at(3000, 3000, ocean('#132e35', '#22484d', .07, 1.2), (0, -1500+q0, -4)); quay(-330, 330, q0, [-250+i*13.6 for i in range(38)]); [stack(-250+i*13.6, 72, .06, 1, 8, 5, thin=.5) for i in range(38)]; flat([(-900, 60), (900, 60), (900, 900), (-900, 900)], .0, concrete('#a39c90'))
    for i in range(38): stack(-250+i*13.6, 110, .06, 1, 9, 4, thin=.5)
    for x, c in ((-128, 0), (-62, 0), (4, 0), (70, 0), (136, 0)): group(lambda: crane(40, 52, 16, '#2b5f86', 20, R.uniform(.25, .7), R.uniform(8, 22), R.choice((None, '#8a3a29', '#cfccc3', ORANGE)), 17), (x, 1.5, .1))
    group(lambda: ship(270, 38, 7, 15, '#123c35'), (-10, -33.5, -4), 0)
    for i in range(16): group(lambda: truck(R.choice(BOXES), R.choice([WHITE, '#23364d', '#7a1f1c'])), (R.uniform(-240, 240), R.choice((7, 11, 46.5)), .1), R.choice((0, math.pi)))
    haze(.00045, '#f0d2ac'); camera((-215, -135, 92), (-30, 14, 6), 34)
q0 = -9.5
def yard():
    light(30, 230); flat([(-300, -300), (300, -300), (300, 300), (-300, 300)], 0, concrete('#9b958a')); [stack(-104+i*13.4, y, .02, 1, 8, 5, thin=.7) for i in range(17) for y in (-52, -20, 12, 44, 76)]; [sheet_at(300, 7, asphalt('#55534f', (y-1, y+1)), (0, y, .03)) for y in (-36, -4, 28, 60)]
    container(-15, -24.5, .02+5*CH+.1, ORANGE); [group(lambda: truck(R.choice(BOXES)), (x, y, .05), r) for x, y, r in ((-40, -4, 0), (32, -36, math.pi), (18, 28, 0), (60, -4, 0), (-60, 28, math.pi))]; camera((-46, -92, 88), (0, -2, 6), 42)
def europe(): light(30, 222); scenery(); haze(.0008); camera((-26, -78, 74), (62, 22, 0), 36)
def plant(): light(24, 236); scenery(); haze(.001, '#e8d2b0'); camera((556, -72, 62), (612, 26, 4), 34)
def open_box():
    """A container with one side open, so that you see the loads of several companies."""
    light(40, 246); flat([(-60, -60), (60, -60), (60, 60), (-60, 60)], 0, concrete('#a49d92', 4.)); container(0, 0, 0, DEEP, open_side=True); kinds = ['crate', 'boxes', 'green', 'drums', 'sacks', 'boxes', 'crate', 'boxes', 'sacks']
    for i, k in enumerate(kinds): [pallet(-5.2+i*1.27, y, .2, k if y < 0 else R.choice(kinds), math.pi/2) for y in (-.55, .52)]
    for x, y, k, r in ((-4.4, -3.6, 'boxes', .15), (-1.2, -4.4, 'green', -.1), (2.4, -3.7, 'drums', .3), (5.6, -4.6, 'crate', -.2)): pallet(x, y, 0, k, r)
    stack(4, 9, 0, 3, 3, 3, thin=.3); camera((-9.5, -15, 6.2), (.4, -.6, .9), 34)
S = dict(port=(port, .35), sea=(sea, .45), yard=(yard, .4), europe=(europe, .5), plant=(plant, .3), shared=(open_box, .35))
if __name__ == '__main__':
    s = float(sys.argv[1]); only = sys.argv[2:]
    for n, (f, e) in S.items():
        if only and n not in only: continue
        t = time.time(); kit.R.seed(7); reset(); f(); render(kit.out(n), 2400, 1350, 48, s, e); print(n, round(time.time()-t), flush=True)
