"""Works out how clear a photo may be behind white words: the `veil` of each photo in src/lib/images.ts.
The photo lies over the dark green ground. Its brightest areas have to keep a contrast of 4.5 with white. Run: python art/veil.py"""
import glob, os
import numpy as np
from PIL import Image, ImageFilter
GROUND = np.array([0, 38, 31]) / 255
light = lambda c: np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4) @ np.array([0.2126, 0.7152, 0.0722])
for f in sorted(glob.glob("src/assets/photos/*.webp")):
    im = Image.open(f).convert("RGB"); im.thumbnail((400, 400)); a = np.asarray(im.filter(ImageFilter.GaussianBlur(1.5))) / 255; a = a[int(len(a) * 0.12):]
    best = next((v for v in np.arange(0.86, 0.3, -0.02) if 1.05 / (np.percentile(light(a * v + GROUND * (1 - v)), 98.5) + 0.05) >= 4.6), 0.32)
    print(os.path.basename(f)[:-5], round(float(best), 2))
