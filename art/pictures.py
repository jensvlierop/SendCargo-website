"""Turns the rendered pictures in art/out into the files of the website: a little more contrast, without the last trace of shadow around loose pieces, saved as WebP."""
import os
from PIL import Image, ImageEnhance as E
HERE = os.path.dirname(os.path.abspath(__file__)); FROM = os.path.join(HERE, 'out'); TO = os.path.join(HERE, '..', 'src', 'assets')
def grade(i): return E.Contrast(E.Color(i).enhance(1.06)).enhance(1.05)
for f in sorted(os.listdir(FROM)):
    n = f[:-4]; i = Image.open(os.path.join(FROM, f))
    if n == 'journey': i, folder, n = grade(i.convert('RGB')), 'journey', 'scene'
    elif n in ('rig', 'load', 'feeder', 'wake', 'over1', 'over2'): folder = 'journey'; a = i.getchannel('A').point(lambda a: max(0, (a-20)*255//235)); i = grade(i.convert('RGB')); i.putalpha(a)
    else: continue  # drafts
    i.save(os.path.join(TO, folder, n + '.webp'), quality=86, method=6); print(folder, n, i.size)
