"""The relief map under the route explorer, in the projection of src/content/map.json: Mercator, ten units for each degree.
Download NE2_50M_SR_W from naturalearthdata.com (public domain) and run: python art/relief.py path/to/NE2_50M_SR_W.tif"""
import math, os, sys
import numpy as np
from PIL import Image, ImageFilter
Image.MAX_IMAGE_PIXELS=None
src=Image.open(sys.argv[1]).convert('RGB'); a=np.asarray(src); H,W=a.shape[:2]
merc=lambda d: math.degrees(math.log(math.tan(math.pi/4+math.radians(d)/2)))
TOP=merc(-60)+225
X0,Y0,X1,Y1=260,190,1010,900; S=3.2
xs=(np.arange(int((X1-X0)*S))+.5)/S+X0+1400; ys=(np.arange(int((Y1-Y0)*S))+.5)/S+Y0+560
lon=xs/10-180; lat=np.degrees(2*np.arctan(np.exp(np.radians(TOP-ys/10)))-np.pi/2)
fx=(lon+180)/360*W-.5; fy=(90-lat)/180*H-.5
x=np.floor(fx).astype(int); y=np.floor(fy).astype(int); u=(fx-x)[None,:,None]; v=(fy-y)[:,None,None]
g=lambda yy,xx:a[np.ix_(yy,xx%W)].astype('f4')
im=(g(y,x)*(1-u)+g(y,x+1)*u)*(1-v)+(g(y+1,x)*(1-u)+g(y+1,x+1)*u)*v
sea=((im[...,2]>im[...,0]+14)&(im[...,2]>im[...,1]+2)).astype('f4')
sea=np.asarray(Image.fromarray((sea*255).astype('u1')).filter(ImageFilter.GaussianBlur(1.6)),'f4')/255
near=np.asarray(Image.fromarray((sea*255).astype('u1')).resize((300,268)).filter(ImageFilter.GaussianBlur(5)).resize((im.shape[1],im.shape[0])),'f4')/255
l=im.mean(2,keepdims=True); land=(l+(im-l)*.85)/255
land=np.clip(land,0,1)**1.9*np.array([.47,.50,.45])+np.array([.015,.035,.03])
water=np.array([.012,.085,.10])+(1-near)[...,None]*np.array([.03,.16,.16])
o=land*(1-sea[...,None])+water*sea[...,None]
Image.fromarray((np.clip(o,0,1)*255).astype('u1')).save(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'assets', 'relief.webp'), quality=82, method=5)
