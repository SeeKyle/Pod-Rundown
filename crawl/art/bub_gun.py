# 0.12.608 (Kyle) Bub's revolver redrawn in every shooting frame (flat colors, thick outline like the rest of him)
from PIL import Image, ImageDraw
import numpy as np, math, sys
from scipy import ndimage
src,out=sys.argv[1],sys.argv[2]
im=Image.open(src).convert('RGBA');arr=np.array(im).astype(int)
OUT=(0,0,2,255)
STEEL=(150,154,170,255);STEEL_HI=(196,200,214,255);STEEL_DK=(78,80,96,255);BLUED=(46,48,60,255)
WOOD=(122,76,44,255);WOOD_DK=(86,52,30,255)
def gun_polys():
    # local coords: +x toward the muzzle, origin at the web of the hand, y down
    P=[]
    P.append(('barrel',[(4,-9),(30,-9),(31,-8),(31,-4),(4,-4)],STEEL))
    P.append(('sight',[(28,-11),(30,-11),(30,-9),(28,-9)],STEEL_DK))
    P.append(('cyl',[(-4,-11),(6,-11),(8,-9),(8,-1),(6,1),(-4,1),(-6,-1),(-6,-9)],BLUED))
    P.append(('frame',[(-10,-9),(-6,-9),(-6,2),(-10,2)],STEEL))
    P.append(('hammer',[(-14,-14),(-10,-12),(-8,-9),(-11,-8),(-14,-11)],STEEL_DK))
    P.append(('guard',[(-6,1),(2,1),(2,6),(-1,8),(-5,7),(-6,4)],BLUED))
    P.append(('guard_hole',[(-4,2),(0,2),(0,5),(-3,6),(-4,5)],None))
    P.append(('grip',[(-12,1),(-5,1),(-6,8),(-9,15),(-15,14),(-14,8)],WOOD))
    return P
def tf(pts,ang,ox,oy,s=1.0,flipy=False):
    c,sn=math.cos(ang),math.sin(ang)
    return [(ox+(x*c-(y*(-1 if flipy else 1))*sn)*s, oy+(x*sn+(y*(-1 if flipy else 1))*c)*s) for x,y in pts]
def draw_gun(fr,ang,ox,oy,s=1.0):
    L=Image.new('RGBA',fr.size,(0,0,0,0));d=ImageDraw.Draw(L)
    for nm,pts,c in gun_polys():
        q=tf(pts,ang,ox,oy,s)
        d.polygon(q,fill=(0,0,0,0) if c is None else c)
    la=np.array(L);m=la[...,3]>0
    ring=ndimage.binary_dilation(m,iterations=2)&~m
    base=np.array(fr);base[ring]=OUT;base[m]=la[m]
    fr.paste(Image.fromarray(base,'RGBA'))
def old_gun(a):
    R,G,B,A=a[...,0],a[...,1],a[...,2],a[...,3]
    grey=(A>200)&(abs(R-G)<4)&(B-R>8)&(B-R<20)&(R>115)&(R<145)
    dark=(A>200)&(abs(R-G)<3)&(B-R>4)&(B-R<9)&(R>24)&(R<38)
    m=grey|dark
    lab,n=ndimage.label(ndimage.binary_dilation(m,iterations=2))
    if n==0:return None
    sizes=ndimage.sum(m,lab,range(1,n+1));k=int(np.argmax(sizes))+1
    return m&(lab==k)
im2=im.copy()
for row in (4,5,6):
    prev=None
    for col in range(5):
        x0,y0=col*240,row*200
        fr=im.crop((x0,y0,x0+240,y0+200));a=np.array(fr).astype(int)
        m=old_gun(a)
        R,G,B,A=a[...,0],a[...,1],a[...,2],a[...,3]
        skin=(abs(R-124)<8)&(abs(G-138)<8)&(abs(B-112)<8)
        if m is None or m.sum()<40:
            if prev is None:continue
            # gun kicked out of frame in the original: reuse the last pose, following the hand, with extra kick
            ang,ox,oy,hand=prev
            hs=skin.copy();hs[:,:140]=0;ys,xs=np.nonzero(hs)
            if len(xs)==0:continue
            top=np.argsort(ys)[:max(1,len(ys)//3)];hn=np.array([xs[top].mean(),ys[top].mean()])
            ox,oy=ox+hn[0]-hand[0],oy+hn[1]-hand[1];ang=ang-.35
            fx=np.zeros_like(A,bool);tip_old=None;a2=a.copy()
        else:
            ys,xs=np.nonzero(m)
            pts=np.stack([xs,ys],1).astype(float);mu=pts.mean(0);u,sv,vt=np.linalg.svd(pts-mu);v=vt[0]
            if v[0]<0:v=-v
            proj=(pts-mu)@v;near=pts[proj<np.percentile(proj,15)].mean(0);tip_old=pts[proj>np.percentile(proj,90)].mean(0)
            ang=math.atan2(v[1],v[0])
            body=(A>200)&~m&~((R<8)&(G<8)&(B<8))
            clear=m|(ndimage.binary_dilation(m,iterations=3)&~ndimage.binary_dilation(body,iterations=1)&(R<8))
            # muzzle flash / smoke / casing: warm or pale pixels out past the hand
            warm=(A>60)&(R>170)&(R-B>60)
            pale=(A>60)&(R>150)&(abs(R-G)<20)&(abs(G-B)<25)&~m
            fx=(warm|pale)&(np.arange(240)[None,:]>near[0]+4)
            a2=a.copy();a2[clear]=[0,0,0,0]
            fxpix=a[fx].copy();a2[fx]=[0,0,0,0]
            ox,oy=near[0]-2*v[0]+3*(-v[1]),near[1]-2*v[1]+3*v[0]
            hs=skin&ndimage.binary_dilation(m,iterations=10);yy,xx=np.nonzero(hs)
            hand=np.array([xx.mean(),yy.mean()]) if len(xx) else near
            prev=(ang,ox,oy,hand)
        fr2=Image.fromarray(a2.astype('uint8'),'RGBA')
        S=1.15;draw_gun(fr2,ang,ox,oy,S)
        a3=np.array(fr2).astype(int)
        if m is not None and m.sum()>=40:
            sk=skin&ndimage.binary_dilation(m,iterations=10);a3[sk]=a[sk]
            if fx.any():
                tx,ty=tf([(32,-6)],ang,ox,oy,S)[0];dx,dy=int(round(tx-tip_old[0])),int(round(ty-tip_old[1]))
                fy,fxx=np.nonzero(fx)
                for (yy2,xx2),px in zip(zip(fy,fxx),fxpix):
                    X,Y=xx2+dx,yy2+dy
                    if 0<=X<240 and 0<=Y<200:a3[Y,X]=px
        else:
            hs=skin.copy();hs[:,:140]=0;a3[hs]=a[hs]
        im2.paste(Image.fromarray(a3.astype('uint8'),'RGBA'),(x0,y0))
im2.save(out);print('ok')
