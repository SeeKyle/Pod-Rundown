# 0.12.609 (Kyle) Druid walk-and-cast: her casting upper body (staff forward, tip glowing) on her walking legs, 8 frames
from PIL import Image
import numpy as np, sys
im=Image.open(sys.argv[1]).convert('RGBA');W,H=im.size
FW,FH=64,56;WAIST=31
def fr(row,i):return np.array(im.crop((i*FW,row*FH,(i+1)*FW,(row+1)*FH))).astype(int)
def staff(a):
    R,G,B,A=a[...,0],a[...,1],a[...,2],a[...,3]
    return (A>100)&(R>95)&(G>40)&(G<120)&(B<75)&(R-G>35)
cast=fr(3,1)           # ranged frame 1: staff out front, tip lit
cs=staff(cast)
out=Image.new('RGBA',(W,H+FH),(0,0,0,0));out.paste(im,(0,0))
for i in range(8):
    w=fr(0,i);ws=staff(w)
    # hips line up: shift the cast top so its waist sits on the walking legs (they bob)
    def top(a):
        ys=np.nonzero(a[...,3].max(1)>100)[0];return ys.min() if len(ys) else 0
    dy=top(w)-top(fr(0,0))
    o=np.zeros_like(w)
    legs=w.copy();legs[ws]=0              # walking legs without their own staff
    o[WAIST:]=legs[WAIST:]
    up=np.roll(cast,dy,axis=0)
    o[:WAIST]=up[:WAIST]
    # the cast staff runs down past the waist: lay it over the legs
    us=np.roll(cs,dy,axis=0);m=us.copy();m[:WAIST]=False
    o[m]=up[m]
    out.paste(Image.fromarray(o.astype('uint8'),'RGBA'),(i*FW,H))
out.save(sys.argv[2]);print('ok',out.size)
