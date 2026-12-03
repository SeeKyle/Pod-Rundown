# 0.12.608 (Kyle) Bub fanning the hammer: hip-held revolver, off hand slapping the hammer back, 4 frames
from PIL import Image, ImageDraw
import sys
src=sys.argv[1]; out=sys.argv[2]
im=Image.open(src).convert('RGBA')
W,H=im.size
base=im.crop((0,800,240,1000))          # ranged frame 0: arm out, no flash
new=Image.new('RGBA',(W,H+200),(0,0,0,0));new.paste(im,(0,0))
OUT=(0,0,2,255);SLV=(62,70,92,255);SLV2=(56,60,80,255);SKIN=(124,138,112,255);SKIN2=(104,118,94,255)
SH=(124,66)     # far shoulder
HAM=(166,56)    # hammer, just behind the cylinder
# hand positions per frame: wind up high, slap the hammer, sweep past, come back
P=[(155,34),(158,45),(157,40),(154,31)]   # one hand chopping up and down right over the hammer: up, SLAP, rising, high
for i,(hx,hy) in enumerate(P):
    f=base.copy()
    # recoil: on the slap frame the gun hand kicks up a pixel or two
    if i==1:
        g=f.crop((150,48,196,78));clr=Image.new('RGBA',g.size,(0,0,0,0));f.paste(clr,(150,48));f.alpha_composite(g,(150,46))
    d=ImageDraw.Draw(f)
    ex,ey=((SH[0]+hx)//2,(SH[1]+hy)//2)   # one fat forearm straight from the chest
    for w,c in [(26,OUT),(19,SLV2)]:
        d.line([SH,(ex,ey),(hx,hy)],fill=c,width=w,joint='curve')
    d.line([SH,(ex,ey)],fill=SLV,width=7)
    # hand: a flat palm, fingers toward the gun
    r=10
    d.ellipse((hx-r-2,hy-r-2,hx+r+2,hy+r+2),fill=OUT)
    d.ellipse((hx-r,hy-r,hx+r,hy+r),fill=SKIN)
    d.ellipse((hx-r+2,hy,hx+r-1,hy+r),fill=SKIN2)
    new.paste(f,(i*240,H))
new.save(out)
print('ok',new.size)
