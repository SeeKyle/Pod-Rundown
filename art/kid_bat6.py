# 0.12.672 Kid Mode bat flap: upstroke = the enhanced drawing's own wings (frame 1), downstroke = Kyle's cleaned frame with the
# wings tucked in tighter to the body (last frame), and two frames between where each wing turns edge-on as it flips over.
# Cycle: up, flip, flip, down, flip, flip. All frames share Kyle's clean body. Needs /tmp/kb/src_wL.png etc from kid_bat4 (dump).
import numpy as np
from PIL import Image
from scipy import ndimage as nd
a=np.asarray(Image.open('/home/claude/pod2/art/kid_bat_down.png').convert('RGBA')).copy()
nv=(a[...,3]>0)&(abs(a[...,0].astype(int)-30)<8)&(abs(a[...,1].astype(int)-40)<8)&(abs(a[...,2].astype(int)-55)<8);a[nv,3]=0
H,W=a.shape[:2];yy,xx=np.mgrid[0:H,0:W];op=a[...,3]>0
SL,SR=(372,318),(484,318)
wl=op&(xx<SL[0])&(yy>250);wr=op&(xx>SR[0])&(yy>255)
def lay(m):b=np.zeros_like(a);b[m]=a[m];return Image.fromarray(b)
PAD=420;CW,CH=W+2*PAD,H+2*PAD
def pad(I,dx=0,dy=0):C=Image.new('RGBA',(CW,CH),(0,0,0,0));C.paste(I,(PAD+dx,PAD+dy));return C
IB=pad(lay(op&~wl&~wr))
TUCK=16   # his wings slide in under the body so the joins don't show
HL,HR=pad(lay(wl),TUCK,-4),pad(lay(wr),-TUCK,-4)
hpL,hpR=(SL[0]+TUCK+PAD,SL[1]-4+PAD),(SR[0]-TUCK+PAD,SR[1]-4+PAD)
# the enhanced drawing's wings, scaled and placed so its face lines up with his frame's face
s=(93/204+154/328)/2;srcC=((287+491)/2,(332+660)/2);hisC=((368+461)/2,(142+296)/2)
def place(path):
    I=Image.open(path);J=I.resize((round(I.width*s),round(I.height*s)),Image.LANCZOS);C=Image.new('RGBA',(CW,CH),(0,0,0,0))
    C.alpha_composite(J,(round(hisC[0]-srcC[0]*s)+PAD,round(hisC[1]-srcC[1]*s)+PAD));return C
OL,OR=place('/tmp/kb/src_wL.png'),place('/tmp/kb/src_wR.png')
mp=lambda p:(hisC[0]+(p[0]-srcC[0])*s+PAD,hisC[1]+(p[1]-srcC[1])*s+PAD)
opL,opR=mp((300,765)),mp((585,752))
def xf(I,p,ang,sx):   # rotate about the shoulder, then squash across (edge-on as it flips)
    J=I
    if sx!=1:J=J.transform(J.size,Image.AFFINE,(1/sx,0,p[0]-p[0]/sx,0,1,0),resample=Image.BICUBIC)
    return J.rotate(ang,center=p,resample=Image.BICUBIC)
def frame(L,R):
    C=Image.new('RGBA',(CW,CH),(0,0,0,0));C.alpha_composite(L);C.alpha_composite(R);C.alpha_composite(IB);return C
F=[frame(OL,OR),
   frame(xf(OL,opL,30,.55),xf(OR,opR,-30,.55)),
   frame(xf(HL,hpL,-28,.55),xf(HR,hpR,28,.55)),
   frame(HL,HR)]
bb=None
for C in F:
    b=C.getbbox();bb=b if bb is None else (min(bb[0],b[0]),min(bb[1],b[1]),max(bb[2],b[2]),max(bb[3],b[3]))
F=[C.crop(bb) for C in F]
R=3;FW,FH=72*R,64*R;sheet=Image.new('RGBA',(FW*6,FH*4),(0,0,0,0))
cw,ch=F[0].size;scl=min((FW-6)/cw,(FH-4)/ch);sz=(round(cw*scl),round(ch*scl))
def put(I,col,row,rot=0):
    J=I.resize(sz,Image.LANCZOS)
    if rot:J=J.rotate(rot,resample=Image.BICUBIC,expand=False)
    sheet.alpha_composite(J,(col*FW+(FW-J.width)//2,row*FH+(FH-J.height)//2))
for i,k in enumerate([0,1,2,3,2,1]):put(F[k],i,0)
put(F[2],0,1,-18);put(F[1],0,2);put(F[3],0,3,180)
o=np.asarray(sheet).copy();o[...,3]=np.where(o[...,3]>100,255,0);Image.fromarray(o).save('/home/claude/pod2/crawl_kidbat.png');print('ok',sz,sheet.size)
fr=[]
for i in range(6):
    c=Image.fromarray(o).crop((i*FW,0,(i+1)*FW,FH));bg=Image.new('RGBA',(FW,FH),(30,40,55,255));bg.alpha_composite(c);fr.append(bg.convert('RGB').resize((FW*2,FH*2),Image.LANCZOS))
fr[0].save('/tmp/kb/kidbat_flap.gif',save_all=True,append_images=fr[1:],duration=85,loop=0)
