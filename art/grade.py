"""One color grade for every photo: quiet greens and greys, blue becomes teal, orange and red-orange become the yellow of the load.
Use: python art/grade.py photo.jpg name [strength 0-1] [top 0-1] - writes src/assets/photos/name.webp, 2400 wide at most."""
import sys, os
import numpy as np
from PIL import Image
def smooth(x, a, b): t = np.clip((x-a)/(b-a), 0, 1); return t*t*(3-2*t)
def hsv(a):
    mx, mn = a.max(2), a.min(2); d = mx-mn+1e-6; r, g, b = a[..., 0], a[..., 1], a[..., 2]
    h = np.where(mx == r, ((g-b)/d) % 6, np.where(mx == g, (b-r)/d+2, (r-g)/d+4))*60; return h, d/(mx+1e-6), mx
def grade(im, strength=1.):
    a = np.asarray(im.convert('RGB'), np.float32)/255; h, s, v = hsv(a); lum = (a*[.2126, .7152, .0722]).sum(2)
    # how much a point belongs to the load: warm and strong
    warm = smooth(h, 8, 24)*(1-smooth(h, 54, 66))*smooth(s, .48, .74)*smooth(v, .32, .58)
    cool = smooth(h, 165, 190)*(1-smooth(h, 262, 300)); 
    g = lum[..., None]; quiet = g+(a-g)*(.30-.16*(smooth(h, 262, 290)*(1-smooth(h, 340, 356))))[..., None]                       # everything else goes quiet
    teal = g*np.array([.70, .99, .93])+(a-g)*np.array([.10, .14, .14]); q = quiet*(1-(cool*smooth(s, .1, .5))[..., None])+teal*(cool*smooth(s, .1, .5))[..., None]
    top = np.maximum(lum, v*.80); yellow = np.stack([top*1.16, top*1.0, top*.10+.0*lum], 2); q = q*(1-warm[..., None])+yellow*warm[..., None]
    l = (q*[.2126, .7152, .0722]).sum(2)[..., None]; dark = (1-smooth(l, 0, .55)); tint = np.array([0/255, 38/255, 31/255])
    q = q+dark*(tint*.62)*(1-l); q = q*(1-dark*.10); q = q+smooth(l, .6, 1)*np.array([-.015, .004, -.004])*(1-warm[..., None])
    q = np.clip(q, 0, 1); q = q+(q*q*(3-2*q)-q)*.35                # a little more contrast
    return Image.fromarray((np.clip(a*(1-strength)+q*strength, 0, 1)*255+.5).astype(np.uint8))
def main(src, name, strength=1., wide=2400):
    im = Image.open(src).convert('RGB')
    if im.width > wide: im = im.resize((wide, round(im.height*wide/im.width)), Image.LANCZOS)
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'assets', 'photos', name+'.webp'); grade(im, float(strength)).save(out, quality=78, method=6)
if __name__ == '__main__': main(*sys.argv[1:])
