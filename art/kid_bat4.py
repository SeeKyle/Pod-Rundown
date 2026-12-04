# 0.12.669 Kid Mode bat, "enhanced" pass. Still his drawing, line for line, just colored in like a finished cartoon:
# wing skin dusky purple and darker where his scribbles cross it, a softer fuzzy face, pink inner ears, glowing amber eyes,
# white fangs, a warm furry body, soft shading along his lines and a little moonlight rim on top.
import numpy as np
from PIL import Image
from scipy import ndimage as nd
im=np.asarray(Image.open('/home/claude/pod2/art/kid_bat_src.png').convert('RGBA')).astype(float)
V=im[...,:3].max(-1);S=V-im[...,:3].min(-1);A=(im[...,3]>128)&~((V>215)&(S<40))
ink=A&(V<125)
lab0,n0=nd.label(A);sz0=nd.sum(A,lab0,range(1,n0+1));A=(lab0==np.argmax(sz0)+1)|(ink&nd.binary_dilation(lab0==np.argmax(sz0)+1,iterations=40))
ink&=A;fill=A&~ink
H,W=A.shape;yy,xx=np.mgrid[0:H,0:W]
lab,n=nd.label(fill&~nd.binary_dilation(ink,iterations=1));sz=nd.sum(fill,lab,range(1,n+1));com=nd.center_of_mass(fill,lab,range(1,n+1))
face_id=None
for i,(cy,cx) in enumerate(com):
    if 290<=cx<=487 and 380<=cy<=600 and sz[i]>20000:face_id=i+1
region=np.zeros((H,W),np.int8)   # 0 wing, 1 face, 2 ear, 3 body, 4 fang
for i,(cy,cx) in enumerate(com):
    m=lab==i+1
    if i+1==face_id:region[m]=1
    elif cy<410 and 245<cx<480:region[m]=2
    elif 300<cx<500 and cy>=560 and sz[i]<500 and cy<640:region[m]=4
    elif 290<cx<500 and cy>620:region[m]=3
    else:region[m]=0
# leftover fill pixels (thin slivers next to lines) take their nearest region
lbl=(lab>0);idx=nd.distance_transform_edt(~lbl,return_distances=False,return_indices=True);region=region[idx[0],idx[1]]
col={0:np.array([92,62,118.]),1:np.array([168,138,176.]),2:np.array([214,128,160.]),3:np.array([110,80,96.]),4:np.array([246,240,226.])}
out=np.zeros((H,W,3))
for k,c in col.items():out[region==k]=c
# light from the top-left, a touch of falloff toward the wing tips
cx,cy=W*.5,H*.45;rad=np.clip(np.sqrt(((xx-cx)/(W*.55))**2+((yy-cy)/(H*.55))**2),0,1)
light=1.12-.30*rad-.10*(yy/H)
# soft shading along his lines (like ink bleeding into paint)
d=nd.distance_transform_edt(~ink);ao=np.clip(.62+.38*(d/9),0,1)
out*= (light*ao)[...,None]
# wing scribbles: inside the wings, the dense scribbled bands read as darker skin folds
dens=nd.uniform_filter(ink.astype(float),25);out[region==0]*= (1-.35*np.clip(dens[region==0]*3,0,1))[...,None]
# eyes: the ink blobs inside the face glow amber with a white glint
il,ni=nd.label(ink);eyes=np.zeros((H,W),bool)
for j,sl in enumerate(nd.find_objects(il),1):
    ys,xs=sl;cyy=(ys.start+ys.stop)/2;cxx=(xs.start+xs.stop)/2
    if 320<cxx<430 and 430<cyy<520 and (ys.stop-ys.start)<90 and (xs.stop-xs.start)<45 and (region[int(cyy),int(cxx)]==1 or nd.binary_dilation(region==1,iterations=6)[int(cyy),int(cxx)]):eyes|=il==j
glow=nd.gaussian_filter(eyes.astype(float),9);out+=np.array([255,170,40.])[None,None,:]*np.clip(glow*1.6,0,.55)[...,None]*A[...,None]
inkc=np.array([26,14,34.]);out[ink]=inkc;out[eyes]=[255,196,64]
for j,sl in enumerate(nd.find_objects(nd.label(eyes)[0]),1):
    ys,xs=sl;gy,gx=ys.start+6,xs.start+(xs.stop-xs.start)//2;out[max(0,gy-4):gy+4,max(0,gx-3):gx+3]=[255,255,235]
# moonlight rim along the top edges, dark outline all round
up=A&~np.roll(A,6,axis=0);rim=nd.binary_dilation(up,iterations=1)&A&~ink;out[rim]=out[rim]*.7+np.array([200,190,235.])*.3
edge=nd.binary_dilation(A,iterations=4)&~A
o=np.zeros((H,W,4));o[A,:3]=np.clip(out[A],0,255);o[A,3]=255;o[edge]=[14,8,20,255]
# ---- 0.12.670 real flapping: cut the two wings off the body and swing them down around the shoulders
bodyc=np.array(nd.center_of_mass(A&(region!=0)))   # (y,x)
wing=A&(region==0)
wL=wing&(xx<bodyc[1]);wR=wing&(xx>=bodyc[1])
def layer(m):
    mm=nd.binary_dilation(m,iterations=4)&~nd.binary_dilation(A&~m&~(region==0)&False,iterations=0)
    L=np.zeros((H,W,4));sel=(m|(edge&nd.binary_dilation(m,iterations=5)));L[sel]=o[sel];return L
oB=o.copy();bm=A&~wing;sel=bm|(edge&~nd.binary_dilation(wing,iterations=5));oB[~sel]=0
oL=layer(wL);oR=layer(wR)
def pivot(m):
    ys,xs=np.where(m);d=(ys-bodyc[0])**2+(xs-bodyc[1])**2;k=np.argmin(d);return (xs[k],ys[k])
pL,pR=(285,770),(600,755)   # wing roots, where his arms meet the wings
PAD=500
def img(a):I=Image.fromarray(np.clip(a,0,255).astype(np.uint8));C=Image.new('RGBA',(W+2*PAD,H+2*PAD),(0,0,0,0));C.paste(I,(PAD,PAD));return C
IB,IL,IR=img(oB),img(oL),img(oR)
def frame(ang,squash=1.0):
    C=Image.new('RGBA',IB.size,(0,0,0,0))
    for I,p,sgn in [(IL,pL,1),(IR,pR,-1)]:
        cx,cy=p[0]+PAD,p[1]+PAD
        J=I
        if squash!=1.0:   # foreshortening: squash the wing toward its shoulder
            J=I.transform(I.size,Image.AFFINE,(1,0,0,0,1/squash,cy-cy/squash),resample=Image.BICUBIC)
        C.alpha_composite(J.rotate(sgn*ang,center=(cx,cy),resample=Image.BICUBIC))
    C.alpha_composite(IB);return C
F={'up':frame(0),'mid':frame(42,.9),'down':frame(84,.78),'tuck':frame(55,.85),'hurt':frame(15)}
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
a=np.asarray(sheet).copy();a[...,3]=np.where(a[...,3]>100,255,0);Image.fromarray(a).save('/tmp/kb/crawl_kidbat4.png');print('ok',sz,pL,pR)
