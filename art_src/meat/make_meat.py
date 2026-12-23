"""0.12.930 Meat: big burly brawler in Lumber_Jack's ultra-flat style (one flat color per part, far side darker, no face, thick dark edge).
Metal knuckles in one stance, hip-fired gatling in the other. Writes crawl_meat.png + meat_atlas.json + a labelled panel."""
import math,json,numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont
W,H,AX,AY=200,176,84,168
K=(38,26,36)
C=dict(glove=(58,48,46),gloveD=(42,36,36),grip=(40,34,32),mask=(44,44,54),maskL=(82,84,98),skin=(240,190,160),skinD=(186,134,114),top=(62,66,76),topD=(42,44,54),plate=(104,112,124),plateL=(146,154,164),plateD=(74,80,92),pant=(108,100,88),pantD=(74,68,64),boot=(76,64,62),bootD=(54,46,48),hair=(38,30,34),steel=(198,210,218),steelD=(132,146,158),
 gun=(84,92,106),gunL=(144,156,170),gunD=(50,54,66),pack=(76,66,50),brass=(224,174,66),brassD=(168,120,44),red=(168,34,40),redD=(112,24,34),eye=(255,70,50),fire=(255,150,50),spark=(255,236,150),belt=(48,38,36))
r=math.radians
def pt(o,a,l):return (o[0]+math.sin(r(a))*l,o[1]+math.cos(r(a))*l)
KER=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7))
K3=np.ones((3,3),np.uint8)
class F:
    def __init__(s):s.a=np.zeros((H,W,4),np.uint8)
    def part(s,fn,edge=True):
        """soft joints: where a part overlaps another, its edge is a blended shadow instead of a black line; only the outside gets the dark outline.
        Every part is beveled (lit from the upper left) so the armor reads as hard ridges."""
        im=Image.new('RGBA',(W,H),(0,0,0,0));fn(ImageDraw.Draw(im));p=np.array(im);m=p[...,3]>0
        if edge:
            u=m.astype(np.uint8);near=(cv2.dilate(u,K3)>0)&~m;e=(cv2.dilate(u,KER)>0)&~m&~near;on=s.a[...,3]>0;k=np.array(K,np.float32)
            for z,q in((near,.62),(e,.30)):
                w=z&on;s.a[w,:3]=(s.a[w,:3]*(1-q)+k*q).astype(np.uint8);w=z&~on;s.a[w]=K+(255,)
            sh=lambda dx,dy:cv2.warpAffine(u,np.float32([[1,0,dx],[0,1,dy]]),(W,H))>0
            c=p[...,:3].astype(np.float32);lit=m&~sh(2,2);lit2=m&~sh(1,1);dk=m&~sh(-3,-3);dk2=m&~sh(-1,-1)
            c[dk]*=.80;c[dk2]*=.86;c[lit]=c[lit]*.86+255*.10;c[lit2]=c[lit2]*.90+255*.07;p[...,:3]=np.clip(c,0,255).astype(np.uint8)
        s.a[m]=p[m]
def soften(a):                                                    # a light blend over the finished frame, silhouette kept crisp
    b=a.astype(np.float32);al=b[...,3:]/255;g=cv2.GaussianBlur(b[...,:3]*al,(0,0),.8);ga=cv2.GaussianBlur(al[...,0],(0,0),.8)[...,None];g=g/np.maximum(ga,.01)
    o=a.copy();m=a[...,3]>0;o[m,:3]=(b[m,:3]*.45+g[m]*.55).clip(0,255).astype(np.uint8);return o
def limb(d,a,b,w0,w1,c):
    n=max(2,int(math.dist(a,b)*2))
    for i in range(n+1):
        t=i/n;x=a[0]+(b[0]-a[0])*t;y=a[1]+(b[1]-a[1])*t;q=(w0+(w1-w0)*t)/2;d.ellipse([x-q,y-q,x+q,y+q],fill=c)
def pose(**k):
    P=dict(x=0,y=0,lean=0,lf=(14,-4),lb=(-16,-8),af=(22,26),ab=(-20,24),gun=None,ga=90,spin=0,flash=0,fist=1,lie=0,head=0,arc=None,hold=None,sling=1,sm=0,wide=0,sway=0,kn=None);P.update(k);f=F();T,S=20,19
    foot=lambda l:math.cos(r(l[0]))*T+math.cos(r(l[0]+l[1]))*S
    hip=(AX+P['x'],AY-5-max(foot(P['lf']),foot(P['lb']))-P['y']);L=P['lean'];co,si=math.cos(r(L)),math.sin(r(L));R=lambda x,y:(hip[0]+x*co-y*si,hip[1]+x*si+y*co)
    def leg(l,c,b,ox):
        h=(hip[0]+ox,hip[1]-2);k=pt(h,l[0],T);a=pt(k,l[0]+l[1],S)
        def g(d):
            limb(d,h,k,19,15,c);limb(d,k,a,15,11,c);m=(k[0]*.4+a[0]*.6,k[1]*.4+a[1]*.6);limb(d,m,a,11,11,b);d.rounded_rectangle([a[0]-6,a[1]-2,a[0]+10,a[1]+5],3,fill=b)
        f.part(g);f.part(lambda d:d.polygon([(k[0]-3,k[1]-6),(k[0]+7,k[1]-6),(k[0]+8,k[1]+1),(k[0]+3,k[1]+6),(k[0]-2,k[1]+2)],fill=C['plate'] if c==C['pant'] else C['plateD']))
    sF,sB=(R(18,-41),R(-19,-41)) if P['wide'] else (R(-5,-37),R(13,-36))
    def armj(s0,a):e=pt(s0,a[0],17);return e,pt(e,a[0]+a[1],16)
    def knife(h,ang):
        g=lambda a,u:pt(pt(h,ang,a),ang+90,u)
        f.part(lambda d:d.polygon([g(7,-3.4),g(27,-3.6),g(31,-1),g(36,4.4),g(28,3.8),g(7,3.6)],fill=C['steel']))
        im=Image.fromarray(f.a);d=ImageDraw.Draw(im);d.line([g(9,-1),g(26,-1)],fill=C['steelD'],width=2);d.line([g(8,3),g(28,3.4),g(34,4)],fill=(238,244,248),width=1)
        for q in(11,14,17):d.line([g(q,-4),g(q+1.5,-3)],fill=C['steelD'],width=1)
        f.a=np.array(im);f.part(lambda d:limb(d,g(6,-6),g(6,6),3.5,3.5,C['brassD']));f.part(lambda d:limb(d,g(-9,0),g(4,0),5,5,C['grip']))
    def arm(s0,a,near):
        e,h=armj(s0,a);c=C['skin'] if near else C['skinD'];st=C['steel'] if near else C['steelD']
        f.part(lambda d:(limb(d,s0,e,21 if near else 18,19 if near else 17,c),limb(d,e,h,16,12,c)))
        bracer(e,h,near)
        if near and P['kn'] is not None:knife(pt(e,a[0]+a[1],19),P['kn'])
        def fist(d):
            q=pt(e,a[0]+a[1],19);d.rounded_rectangle([q[0]-8,q[1]-7.5,q[0]+8,q[1]+7.5],4,fill=C['glove'] if near else C['gloveD'])
        f.part(fist);q=pt(e,a[0]+a[1],19);t=a[0]+a[1]
        im=Image.fromarray(f.a);dd=ImageDraw.Draw(im);dd.line([pt(pt(q,t,5),t+90,-5),pt(pt(q,t,5),t+90,5)],fill=st,width=4)
        f.a=np.array(im)
        if P['wide']:pauldron(s0,abs(a[0])*.55,1 if near else -1)
        elif near:pauldron(s0,a[0])
        return h
    def bracer(e,h,near):
        q0=(e[0]*.62+h[0]*.38,e[1]*.62+h[1]*.38);q1=(e[0]*.08+h[0]*.92,e[1]*.08+h[1]*.92);f.part(lambda d:limb(d,q0,q1,15,14,C['plate'] if near else C['plateD']))
        im=Image.fromarray(f.a);m=((q0[0]+q1[0])/2,(q0[1]+q1[1])/2);ang=math.atan2(q1[1]-q0[1],q1[0]-q0[0])+math.pi/2;ImageDraw.Draw(im).line([m[0]-5*math.cos(ang),m[1]-5*math.sin(ang),m[0]+5*math.cos(ang),m[1]+5*math.sin(ang)],fill=C['red'] if near else C['redD'],width=3);f.a=np.array(im)
    def pauldron(s0,a,side=0):
        t=max(-70,min(70,a*.45));m=-1 if side>0 else 1;t=-t if side<0 else t;u0=lambda x,y:(s0[0]+x*math.cos(r(-t))-y*math.sin(r(-t)),s0[1]+x*math.sin(r(-t))+y*math.cos(r(-t)))
        u=lambda x,y:u0(x*m*(.8 if side else 1),y*(.85 if side else 1)-(2 if side else 0))
        f.part(lambda d:d.polygon([u(-12,5),u(-13,-3),u(-8,-11),u(1,-13),u(9,-10),u(13,-2),u(12,6),u(0,9)],fill=C['plate']))
        im=Image.fromarray(f.a);d=ImageDraw.Draw(im);d.line([u(-10,-3),u(-6,-9),u(2,-11),u(8,-8)],fill=C['plateL'],width=2);d.line([u(-12,2),u(0,4),u(12,2)],fill=C['plateD'],width=2);d.line([u(-1,-6),u(3,0)],fill=C['plateD'],width=1)
        for x in(-9,9):
            z=u(x,5);d.point([z],fill=K)
        f.a=np.array(im)
        f.part(lambda d:d.polygon([u(-13,-3),u(-9,-8),u(-17,-12)],fill=C['plateL']))
    def gat(o,ang,spin,flash):
        g=lambda a,u:pt(pt(o,ang,a),ang+90,u)
        f.part(lambda d:d.polygon([g(-16,-7),g(6,-9),g(8,8),g(-14,8)],fill=C['gun']))
        f.part(lambda d:(d.polygon([g(-12,8),g(0,8),g(-2,18),g(-12,17)],fill=C['pack'])))
        f.part(lambda d:d.polygon([g(8,-6),g(46,-6),g(46,6),g(8,6)],fill=C['gunD']))
        im=Image.fromarray(f.a);d=ImageDraw.Draw(im)
        for i in range(3):
            u=((i*4+spin*4/3)%12)-6;u=max(-4.4,min(4.4,u));d.line([g(9,u),g(46,u)],fill=C['gunL'],width=2)
        for a in (14,30,43):d.line([g(a,-6),g(a,6)],fill=C['gun'],width=4)
        d.line([g(-14,-5),g(4,-7)],fill=C['gunL'],width=2);f.a=np.array(im)
        if flash:
            q=flash;f.part(lambda d:d.polygon([g(48,-4),g(52+q*.4,-9),g(54+q*.5,-4),g(52+q*1.6,0),g(54+q*.5,4),g(52+q*.4,9),g(48,4)],fill=C['fire']),False);f.part(lambda d:d.polygon([g(48,-2.5),g(50+q*.9,0),g(48,2.5)],fill=C['spark']),False)
    if P['sling'] and P['gun'] is None and not P['lie']:   # slung across his back
        gat(R(-16,-20),P['lean']*-1+152,0,0)
    if P['gun'] is not None:f.part(lambda d:d.polygon([R(-27,-40),R(-14,-42),R(-13,-10),R(-25,-10)],fill=C['pack']))   # ammo pack
    def garm(s0,hh,near):
        dx,dy=hh[0]-s0[0],hh[1]-s0[1];D=max(1,math.hypot(dx,dy));b=math.sqrt(max(9,17*17-(D/2)**2));e=((s0[0]+hh[0])/2-dy/D*b*(1 if near else .5),(s0[1]+hh[1])/2+dx/D*b*(1 if near else .5))
        if near and e[0]>s0[0]:e=((s0[0]+hh[0])/2-abs(dy)/D*b,(s0[1]+hh[1])/2+dx/D*b*.4)
        c=C['skin'] if near else C['skinD'];f.part(lambda d:(limb(d,s0,e,21 if near else 17,19 if near else 14,c),limb(d,e,hh,15,12,c)));bracer(e,hh,near)
        f.part(lambda d:d.rounded_rectangle([hh[0]-8,hh[1]-7,hh[0]+8,hh[1]+7],4,fill=C['glove'] if near else C['gloveD']))
        im=Image.fromarray(f.a);dd=ImageDraw.Draw(im);dd.line([hh[0]+(4 if near else -4),hh[1]-(5 if near else -5),hh[0]+5,hh[1]+5],fill=C['steel'] if near else C['steelD'],width=3);f.a=np.array(im)
        if near:pauldron(s0,-20)
    if P['gun'] is None:arm(sB,P['ab'],False)
    else:garm(sB,pt(pt(R(*P['gun']),P['ga'],17),P['ga']+90,-10),False)
    leg(P['lb'],C['pantD'],C['bootD'],-5);leg(P['lf'],C['pant'],C['boot'],5)
    f.part(lambda d:(d.polygon([R(-15,2),R(-18,-12),R(-25,-30),R(-24,-43),R(-10,-50),R(8,-50),R(20,-43),R(22,-30),R(18,-12),R(15,2)],fill=C['top']),d.ellipse([R(6,-34)[0]-11,R(6,-34)[1]-9,R(6,-34)[0]+12,R(6,-34)[1]+9],fill=C['top'])))
    im=Image.fromarray(f.a);d=ImageDraw.Draw(im);d.polygon([R(-25,-30),R(-24,-43),R(-11,-49),R(-10,-10),R(-14,0),R(-18,-12)],fill=C['topD']);d.polygon([R(-15,2),R(-15,-3),R(15,-3),R(15,2)],fill=C['belt']);q=R(8,-1);d.rectangle([q[0]-2,q[1]-2,q[0]+2,q[1]+2],fill=C['brass'])
    d.polygon([R(-9,-44),R(15,-44),R(21,-33),R(17,-19),R(-8,-19)],fill=C['plate']);d.line([R(-8,-42),R(14,-42),R(19,-33)],fill=C['plateL'],width=2);d.line([R(3,-39),R(4,-20)],fill=C['plateD'],width=2);d.line([R(9,-37),R(13,-30)],fill=C['plateD'],width=1);d.line([R(8,-33),R(12,-27)],fill=C['plateD'],width=1)
    for x in(-7,1,9):d.polygon([R(x,-16),R(x+5,-16),R(x+5,-6),R(x,-6)],fill=C['pack'])
    a0,a1=R(-15,-46),R(17,-15)
    for i in range(13):
        q=(a0[0]+(a1[0]-a0[0])*i/12,a0[1]+(a1[1]-a0[1])*i/12);d.line([q[0]-2,q[1]+2.5,q[0]+2,q[1]-2.5],fill=C['brass'] if i%2 else C['brassD'],width=2)
    f.a=np.array(im);f.part(lambda d:d.polygon([R(-12,-1),R(-4,-1),R(-7+P['sway'],15),R(-11+P['sway'],11),R(-14+P['sway'],17)],fill=C['red']))
    n=R(2,-50);hd=(n[0]+3+P['head']*.2+L*.08,n[1]-9)
    f.part(lambda d:limb(d,R(0,-46),(hd[0]-1,hd[1]+5),20,18,C['mask']))
    x,y=hd
    f.part(lambda d:(d.ellipse([x-10,y-13,x+10,y+6],fill=C['mask']),d.rounded_rectangle([x-10,y-6,x+9,y+10],4,fill=C['mask'])))
    f.part(lambda d:d.polygon([(x-9,y+1),(x+1,y+2),(x+10,y+1),(x+12,y+5),(x+9,y+12),(x+1,y+14),(x-7,y+10)],fill=C['steel']))
    im=Image.fromarray(f.a);d=ImageDraw.Draw(im);d.arc([x-7,y-11,x+7,y+3],200,330,fill=C['maskL'],width=1);d.line([x-6,y-5,x-6,y+1],fill=C['maskL']);d.rounded_rectangle([x-1,y-6,x+10,y-1],2,fill=C['skin']);d.rectangle([x+1,y-6,x+10,y-5],fill=C['skinD']);d.rectangle([x+4,y-4,x+8,y-2],fill=K);d.rectangle([x+5,y-4,x+7,y-3],fill=C['eye']);d.polygon([(x-8,y+3),(x-2,y+4),(x-1,y+11),(x-6,y+9)],fill=C['steelD']);d.polygon([(x+1,y+5),(x+11,y+5),(x+9,y+9),(x+2,y+9)],fill=K)
    d.polygon([(x+2,y+5),(x+5,y+5),(x+3.5,y+9)],fill=(250,250,240));d.polygon([(x+7,y+5),(x+10,y+5),(x+8.5,y+9)],fill=(250,250,240));f.a=np.array(im)
    if P['hold']:                                                                      # a poor zombie over his head
        z=P['hold'];q=(hip[0]+z[0],hip[1]+z[1]);a=z[2];u=lambda x,y:(q[0]+x*math.cos(r(a))-y*math.sin(r(a)),q[1]+x*math.sin(r(a))+y*math.cos(r(a)))
        f.part(lambda d:(limb(d,u(-10,2),u(-26,9),9,7,(74,80,92)),limb(d,u(-10,-1),u(-28,-3),9,7,(94,100,112))));f.part(lambda d:limb(d,u(-10,0),u(12,0),17,17,(122,86,82)));f.part(lambda d:limb(d,u(8,2),u(20,14),7,6,(134,154,124)));f.part(lambda d:d.ellipse([u(21,0)[0]-8,u(21,0)[1]-8,u(21,0)[0]+8,u(21,0)[1]+8],fill=(146,168,134)))
    if P['gun'] is not None:
        g0=R(*P['gun']);gat(g0,P['ga'],P['spin'],P['flash']);garm(sF,pt(pt(g0,P['ga'],-9),P['ga']+90,-2),True)
    else:arm(sF,P['af'],True)
    if P['arc']:
        a0,a1,R0=P['arc'];o=sF;f.part(lambda d:[d.ellipse([q[0]-w,q[1]-w,q[0]+w,q[1]+w],fill=(236,240,244)) for i in range(40) for q in [pt(o,a0+(a1-a0)*i/39,R0)] for w in [1+5*i/39]],False)
    a=f.a
    if P['lie']:
        big=Image.new('RGBA',(W*2,H*2),(0,0,0,0));big.paste(Image.fromarray(a),(W//2,H//2));im=big.rotate(P['lie'],resample=0,center=(AX+W//2,AY-26+H//2));bb=im.getbbox();im=im.crop(bb);o=Image.new('RGBA',(W,H),(0,0,0,0));o.paste(im,(max(2,AX-im.width//2),AY+3-im.height));a=np.array(o)
    return Image.fromarray(soften(a))
sin=lambda t:math.sin(t*2*math.pi);S={}
def st(t,A,B):a=A*sin(t+.25);lift=max(0,-math.cos(t*2*math.pi+math.pi*.5))*B;return (a+lift*.35,-lift-4)
B1=dict(lf=(20,-8),lb=(-20,-10))
S['idle']=[pose(kn=128,**B1,lean=2+sin(i/6),af=(20+2*sin(i/6),70),ab=(-6-2*sin(i/6),74),y=-.0+.6*sin(i/6),head=sin(i/6)) for i in range(6)]
S['walk']=[pose(kn=100-12*sin(i/8+.25),lf=st(i/8,24,34),lb=st(i/8+.5,24,34),af=(10-20*sin(i/8+.25),44),ab=(2+20*sin(i/8+.25),40),lean=4,sway=-3-2*sin(i/8),y=abs(sin(i/8))*1.2) for i in range(8)]
S['run']=[pose(kn=118-30*sin(i/8+.25),lf=st(i/8,40,66),lb=st(i/8+.5,40,66),af=(0-38*sin(i/8+.25),78),ab=(0+38*sin(i/8+.25),78),lean=14,sway=-10-3*sin(i/4),y=abs(sin(i/8+.1))*4) for i in range(8)]
W1=dict(lf=(30,-18),lb=(-30,-8))
S['melee']=[pose(af=(-120,-20),ab=(40,60),kn=-195,lean=-9,lf=(12,-6),lb=(-20,-10)),pose(af=(-150,-16),ab=(46,60),kn=-215,lean=-13,lf=(10,-6),lb=(-22,-14)),pose(af=(96,-6),ab=(-30,50),kn=78,lean=16,x=6,**W1,arc=(185,88,58)),pose(af=(70,-10),ab=(-34,50),kn=38,lean=21,x=8,lf=(34,-22),lb=(-34,-6)),pose(af=(40,50),ab=(-10,50),kn=110,lean=8,x=3,**B1)]
S['gidle']=[pose(gun=(12,-14),ga=84,**B1,lean=1+sin(i/6),y=.6*sin(i/6),head=sin(i/6)) for i in range(6)]
S['gwalk']=[pose(gun=(12,-14+.8*sin(i/4)),ga=82,lf=st(i/8,22,32),lb=st(i/8+.5,22,32),lean=3,sway=-3-2*sin(i/8),y=abs(sin(i/8))*1.2) for i in range(8)]
S['grun']=[pose(gun=(12,-15+1.5*sin(i/4)),ga=74,lf=st(i/8,38,62),lb=st(i/8+.5,38,62),lean=12,sway=-9-3*sin(i/4),y=abs(sin(i/8+.1))*4) for i in range(8)]
def shoot(a,gy=-14):return [pose(gun=(12-(i%2)*2,gy),ga=a,spin=i,flash=[16,9,20,11][i],**W1,lean=-3-(i%2)*2) for i in range(4)]
S['ranged']=shoot(90);S['rangedUp']=shoot(122,-18);S['rangedDown']=shoot(66,-14)
S['spinup']=[pose(gun=(12,-14),ga=88,spin=i,**W1,lean=-2) for i in range(4)]
S['toGun']=[pose(**B1,af=(-20,-50),ab=(-10,40),lean=4),pose(**B1,af=(-120,-20),ab=(10,60),lean=-6),pose(**B1,gun=(6,-34),ga=132,lean=-4),pose(**W1,gun=(12,-14),ga=92,lean=2)]
S['toFists']=[pose(**B1,gun=(8,-26),ga=128,lean=-2),pose(**B1,af=(-110,-20),ab=(10,50),lean=-4),pose(**B1,af=(60,110),ab=(60,100),lean=4),pose(**W1,kn=140,af=(50,60),ab=(40,90),lean=8)]
S['grab']=[pose(**W1,af=(84,6),ab=(70,10),lean=22,x=6),pose(**W1,af=(120,20),ab=(110,20),lean=10,x=3),pose(**B1,af=(172,4),ab=(176,2),lean=-4,y=1),pose(**B1,af=(178,4),ab=(182,2),lean=-12),pose(**W1,af=(104,0),ab=(96,0),lean=20,x=6),pose(**B1,af=(50,30),ab=(20,40),lean=10,x=3)]
S['tale']=[pose(wide=1,**B1,af=(110+20*sin(i/4),40),ab=(-60-18*sin(i/4),-40),lean=-3+3*sin(i/4),head=4*sin(i/4)) for i in range(4)]
S['flex']=[pose(wide=1,**B1,af=(60,90),ab=(-50,-90),lean=0),pose(wide=1,**B1,af=(96,84),ab=(-96,-84),lean=-5),pose(wide=1,**B1,af=(100,92),ab=(-100,-92),lean=-7,y=1),pose(wide=1,**B1,af=(98,88),ab=(-98,-88),lean=-5)]
S['hurt']=[pose(kn=130,af=(50,50),ab=(30,60),lean=-15,x=-3,lf=(26,-10),lb=(-10,-18)),pose(kn=122,af=(34,50),ab=(10,50),lean=-7,x=-1,**B1)]
S['ghurt']=[pose(gun=(10,-16),ga=112,lean=-15,x=-3,lf=(26,-10),lb=(-10,-18)),pose(gun=(12,-14),ga=96,lean=-6,x=-1,**B1)]
S['death']=[pose(af=(60,40),ab=(30,50),lean=-18,lf=(22,-18),lb=(-6,-28)),pose(sling=0,af=(80,10),ab=(10,40),lean=-20,lf=(54,-92),lb=(24,-94)),pose(sling=0,af=(100,10),ab=(0,40),lean=-14,lf=(30,-30),lb=(10,-30),lie=48),pose(sling=0,af=(30,10),ab=(0,10),lean=0,lf=(16,-6),lb=(-8,-6),lie=88)]
rows=list(S);N=max(map(len,S.values()));sh=Image.new('RGBA',(W*N,H*len(rows)),(0,0,0,0));meta={}
for i,k in enumerate(rows):
    for j,im in enumerate(S[k]):sh.paste(im,(j*W,i*H))
    meta[k]=dict(x=0,y=i*H,fw=W,fh=H,n=len(S[k]),ax=AX,ay=AY+3,img='meat',faceR=1,pre=.675)
sh.save('/home/claude/cdw/crawl_meat.png');json.dump(meta,open('/home/claude/cdw/art_src/meat/meat_atlas.json','w'))
bg=Image.new('RGB',sh.size,(62,68,80));bg.paste(sh,(0,0),sh);bg.save('/home/claude/work/meat.png');print(sh.size,rows)
