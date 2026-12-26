"""Turns the rendered pictures in art/out into the files of the website: more contrast and colour, saved as WebP."""
import os
from PIL import Image, ImageEnhance as E
HERE = os.path.dirname(os.path.abspath(__file__)); FROM = os.path.join(HERE, 'out'); TO = os.path.join(HERE, '..', 'src', 'assets')
def grade(i): return E.Brightness(E.Contrast(E.Color(i.convert('RGB')).enhance(1.22)).enhance(1.16)).enhance(.98)
for f in sorted(os.listdir(FROM)):
    n = f[:-4]; i = Image.open(os.path.join(FROM, f)); piece = n in ('rig', 'load', 'feeder')
    if n == 'journey': i, folder, n = i.convert('RGB'), 'journey', 'scene'
    elif piece: folder = 'journey'
    elif n.startswith('m-'): folder, n = 'models', n[2:]; i.putalpha(i.getchannel('A').point(lambda a: max(0, (a-26)*255//229)))  # without the last trace of shadow, which would show as a box
    else: i, folder = grade(i), 'scenes'
    os.makedirs(os.path.join(TO, folder), exist_ok=True); i.save(os.path.join(TO, folder, n + '.webp'), quality=88, method=6); print(folder, n, i.size)
