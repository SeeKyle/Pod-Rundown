# 0.12.633 (Kyle): The_Painter's edges had a speckled white halo (old background left on the cut-out). Drop light fringe pixels on the edge and
# turn soft half-see-through edge pixels into her dark outline colour.
import numpy as np,colorsys
from PIL import Image
im=np.array(Image.open('/home/claude/pod2/art/crawl_painter_prefringe.png').convert('RGBA')).astype(int)
def edge(a):
    A=a[...,3]>40;H,W=A.shape;e=np.zeros_like(A)
    P=np.pad(A,1)
    nb=~P[:-2,1:-1]|~P[2:,1:-1]|~P[1:-1,:-2]|~P[1:-1,2:]
    return A&nb
rgb=im[...,:3];mx=rgb.max(-1);mn=rgb.min(-1);light=(mx+mn)/2;sat=(mx-mn)/np.maximum(1,mx)
for k in range(2):
    E=edge(im);fringe=E&(light>120)&(sat<.28)
    im[fringe,3]=0
im[(im[...,3]>0)&(im[...,3]<=40),3]=0   # faint specks
E=edge(im);soft=E&(im[...,3]<230)
im[soft,0]=28;im[soft,1]=20;im[soft,2]=34;im[soft,3]=np.maximum(im[soft,3],200)
Image.fromarray(im.astype('uint8')).save('/home/claude/pod2/crawl_painter.png')
print('ok')
