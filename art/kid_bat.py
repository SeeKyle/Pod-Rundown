# 0.12.666 Kid Mode bat: cut Kyle's son's bat drawing off the yellow paper, drop the fireflies, keep the paper inside the outline
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd
im=Image.open('/tmp/kb/src.png').convert('RGB');a=np.asarray(im).astype(float)
r,g,b=a[...,0],a[...,1],a[...,2];V=a.max(-1);
ink=(V<120)                      # dark green/black marker lines
ink[:200,:]=False;ink[1640:,:]=False;ink[:,:30]=False;ink[:,1075:]=False   # writing, fridge, edges
ink[200:448,395:1005]=False;ink[395:612,300:628]=False;ink[:590,:145]=False   # fireflies and the tile on the fridge
lab,n=nd.label(ink);boxes=[(390,200,1000,495),(300,395,625,655)]   # firefly areas (x0,y0,x1,y1)
keep=np.zeros_like(ink)
for i,sl in enumerate(nd.find_objects(lab),1):
    ys,xs=sl;cy=(ys.start+ys.stop)/2;cx=(xs.start+xs.stop)/2;size=(lab[sl]==i).sum()
    if size<60:continue
    if any(x0<=cx<=x1 and y0<=cy<=y1 for x0,y0,x1,y1 in boxes) and (ys.stop-ys.start)<300:continue
    keep|=(lab==i)
# solid shape = everything enclosed by the drawing (close gaps first)
solid=nd.binary_fill_holes(nd.binary_closing(keep,iterations=14))
ys,xs=np.where(solid);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
print('bbox',x0,y0,x1,y1)
paper=np.array([246,226,60.])
H,W=y1-y0,x1-x0
out=np.zeros((H,W,4))
inkc=nd.binary_dilation(keep,iterations=7)[y0:y1,x0:x1]
sol=solid[y0:y1,x0:x1]
out[sol]=[*paper,255]
out[inkc]=[34,48,20,255]
Image.fromarray(out.astype(np.uint8)).save('/tmp/kb/cut_full.png')
# ---- sprite sheet in the normal bat's layout: 52x34 frames; row 0 = 4 flap frames, 1 = swoop, 2 = hurt, 3 = death
INK=Image.fromarray((nd.binary_dilation(keep,iterations=4)[y0:y1,x0:x1]*255).astype(np.uint8));SOL=Image.fromarray((sol*255).astype(np.uint8))
class Big:
    def resize(self,sz,_=None):
        ic=np.asarray(INK.resize(sz,Image.BOX)).astype(float)/255;sc=np.asarray(SOL.resize(sz,Image.BOX)).astype(float)/255
        o=np.zeros((sz[1],sz[0],4),np.uint8);o[sc>.45]=[*paper.astype(int),255];o[ic>.5]=[30,42,18,255];return Image.fromarray(o)
BIG=Big()
FW,FH=52,34;sheet=Image.new('RGBA',(FW*4,FH*4),(0,0,0,0))
def fit(h,w=44):return BIG.resize((w,max(6,h)),Image.LANCZOS)
def paste(img,col,row):
    sheet.alpha_composite(img,(col*FW+(FW-img.width)//2,row*FH+(FH-img.height)//2))
for i,h in enumerate([34,29,23,29]):paste(fit(h,42 if h>26 else 45),i,0)
paste(fit(28,46).rotate(-18,resample=Image.NEAREST,expand=False),0,1)
paste(fit(34,42),0,2)   # hurt: the game flashes it
paste(fit(30).rotate(180),0,3)
a2=np.asarray(sheet).copy();a2[...,3]=np.where(a2[...,3]>110,255,0);L2,n2=nd.label(a2[...,3]>0)
for q in range(1,n2+1):
    if (L2==q).sum()<12:a2[L2==q,3]=0
ring=nd.binary_dilation(a2[...,3]>0)&(a2[...,3]==0);a2[ring]=[22,30,14,255];   # a thin dark outline so it reads on dark backgrounds
Image.fromarray(a2).save('/tmp/kb/crawl_kidbat.png')
print('sheet',sheet.size)
