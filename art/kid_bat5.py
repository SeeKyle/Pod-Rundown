# 0.12.671 Kid Mode bat flap built from Kyle's own cleaned-up downstroke frame (kid_bat_down.png): his wings are cut at the
# shoulders and swung up from there for the other frames, so every frame shares his clean body.
import numpy as np
from PIL import Image
from scipy import ndimage as nd
a=np.asarray(Image.open('/home/claude/pod2/art/kid_bat_down.png').convert('RGBA')).copy()
nv=(a[...,3]>0)&(abs(a[...,0].astype(int)-30)<8)&(abs(a[...,1].astype(int)-40)<8)&(abs(a[...,2].astype(int)-55)<8);a[nv,3]=0
H,W=a.shape[:2];yy,xx=np.mgrid[0:H,0:W];op=a[...,3]>0
SL,SR=(372,318),(484,318)   # shoulders
wl=op&(xx<SL[0])&(yy>250);wr=op&(xx>SR[0])&(yy>255)
def lay(m):b=np.zeros_like(a);b[m]=a[m];return Image.fromarray(b)
body=op&~wl&~wr;IB,IL,IR=lay(body),lay(wl),lay(wr)
PAD=300
def pad(I):C=Image.new('RGBA',(W+2*PAD,H+2*PAD),(0,0,0,0));C.paste(I,(PAD,PAD));return C
IB,IL,IR=pad(IB),pad(IL),pad(IR)
def frame(up,sq=1.0):   # up = degrees the wings are lifted from his downstroke
    C=Image.new('RGBA',IB.size,(0,0,0,0))
    for I,p,sg in [(IL,SL,-1),(IR,SR,1)]:
        cx,cy=p[0]+PAD,p[1]+PAD;J=I
        if sq!=1.0:J=I.transform(I.size,Image.AFFINE,(1/sq,0,cx-cx/sq,0,1,0),resample=Image.BICUBIC)
        C.alpha_composite(J.rotate(sg*up,center=(cx,cy),resample=Image.BICUBIC))
    C.alpha_composite(IB);return C
F={'up':frame(78,.85),'mid':frame(40,.93),'down':frame(0),'tuck':frame(30,.9),'hurt':frame(55,.9)}
bb=None
for C in F.values():
    b=C.getbbox();bb=b if bb is None else (min(bb[0],b[0]),min(bb[1],b[1]),max(bb[2],b[2]),max(bb[3],b[3]))
for k in F:F[k]=F[k].crop(bb)
R=3;FW,FH=72*R,56*R;sheet=Image.new('RGBA',(FW*4,FH*4),(0,0,0,0))
cw,ch=F['up'].size;scl=min((FW-6)/cw,(FH-4)/ch);sz=(max(1,round(cw*scl)),max(1,round(ch*scl)))
def put(I,col,row,rot=0):
    J=I.resize(sz,Image.LANCZOS)
    if rot:J=J.rotate(rot,resample=Image.BICUBIC,expand=False)
    sheet.alpha_composite(J,(col*FW+(FW-J.width)//2,row*FH+(FH-J.height)//2))
for i,k in enumerate(['up','mid','down','mid']):put(F[k],i,0)
put(F['tuck'],0,1,-18);put(F['hurt'],0,2);put(F['mid'],0,3,180)
o=np.asarray(sheet).copy();o[...,3]=np.where(o[...,3]>100,255,0);Image.fromarray(o).save('/home/claude/pod2/crawl_kidbat.png');print('ok',sz)
fr=[]
for i in range(4):
    c=Image.fromarray(o).crop((i*FW,0,(i+1)*FW,FH));bg=Image.new('RGBA',(FW,FH),(30,40,55,255));bg.alpha_composite(c);fr.append(bg.convert('RGB').resize((FW*2,FH*2),Image.LANCZOS))
fr[0].save('/tmp/kb/kidbat_flap.gif',save_all=True,append_images=fr[1:],duration=90,loop=0)
