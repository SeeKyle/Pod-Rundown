# Kyle's pirate hero (0.12.918 concept): flat colours and chunky shapes like Lumber_Jack. Tricorn with a skull badge, striped shirt,
# open captain's coat, cutlass, flintlock, bomb + pouch on the belt. Drawn from joints at low resolution, outlined, then doubled.
from PIL import Image, ImageDraw
import math, json
W,H=124,104; AX,AY=50,98; SC=2
K=(18,9,18)
C=dict(skin=(222,160,122),skinD=(176,112,88),beard=(70,58,62),beardL=(104,88,88),hat=(44,36,56),hatL=(74,60,88),trim=(226,176,66),badge=(236,230,214),
 coat=(128,38,44),coatD=(86,26,38),shirt=(230,222,204),stripe=(52,84,128),belt=(60,38,34),buck=(226,176,66),pants=(66,74,96),pantsD=(46,50,70),boot=(74,48,40),bootD=(52,34,34),
 steel=(196,216,228),steelD=(120,148,170),wood=(130,80,48),iron=(92,96,110),bomb=(40,42,54),bombL=(88,92,112),fuse=(255,196,70),spark=(255,240,170),fire=(255,140,40),keg=(140,86,50),kegD=(98,58,40),pouch=(150,108,62),eye=(20,12,20))
rad=math.radians
def pt(o,a,l): return (o[0]+math.sin(rad(a))*l,o[1]+math.cos(rad(a))*l)     # angle 0 = straight down, + = forward (right)
class Fr:
    def __init__(s): s.out=Image.new('RGBA',(W,H),(0,0,0,0))
    def part(s,f,inner=True):          # each part gets its own dark edge, so overlaps read cleanly
        L=Image.new('RGBA',(W,H),(0,0,0,0));f(ImageDraw.Draw(L));p=L.load();o=s.out.load()
        src=[(x,y) for y in range(H) for x in range(W) if p[x,y][3]]
        if inner:
            for x,y in src:
                for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):
                    X,Y=x+dx,y+dy
                    if 0<=X<W and 0<=Y<H and not p[X,Y][3]: o[X,Y]=K+(255,)
        for x,y in src:o[x,y]=p[x,y]
def limb(d,a,b,w,c):
    n=max(1,int(math.dist(a,b)*2))
    for i in range(n+1):
        x=a[0]+(b[0]-a[0])*i/n;y=a[1]+(b[1]-a[1])*i/n;r=w/2
        d.rectangle([round(x-r),round(y-r),round(x-r)+w-1,round(y-r)+w-1],fill=c)
def pose(**k):
    P=dict(x=0,y=0,lean=0,head=0,lf=(14,-4),lb=(-14,-10),af=(18,30),ab=(-12,20),front='cutlass',wf=None,back=None,wb=None,flash=0,arc=None,coat=0,lie=0,item=None,squash=0,bomb=1,smoke=0,shut=0)
    P.update(k);f=Fr();T=11;S=11
    foot=lambda l:math.cos(rad(l[0]))*T+math.cos(rad(l[0]+l[1]))*S
    hip=(AX+P['x'],AY-3-max(foot(P['lf']),foot(P['lb']))-P['y'])
    up=pt(hip,180-P['lean'],15);sh=(up[0],up[1]+2);R=lambda dx,dy:(hip[0]+dx*math.cos(rad(P['lean']))-dy*math.sin(rad(P['lean'])),hip[1]+dx*math.sin(rad(P['lean']))+dy*math.cos(rad(P['lean'])))
    def leg(l,c,b,ox):
        h=(hip[0]+ox,hip[1]);k=pt(h,l[0],T);a=pt(k,l[0]+l[1],S)
        def g(d):
            limb(d,h,k,6,c);limb(d,k,a,5,c);m=((k[0]*.45+a[0]*.55),(k[1]*.45+a[1]*.55));limb(d,m,a,6,b);d.rectangle([round(a[0]-3),round(a[1]-1),round(a[0]+5),round(a[1]+2)],fill=b)
        f.part(g)
    def weapon(kind,hand,ang,kind2=0):
        if kind=='cutlass':
            fl=-1 if kind2 else 1;L=lambda a,u:pt(pt(hand,ang,a),ang+90*fl,u)     # Kyle's red outline: long, wide belly, notch in the back, tip sweeping up
            top=[(2,2),(18,2.4),(20,5.4),(23,5.2),(29,7.6),(36,14)];low=[(34,6.5),(31,2.2),(27,-.8),(20,-2.2),(2,-2)]
            f.part(lambda d:(d.polygon([L(*q) for q in top+low],fill=C['steel']),d.line([L(a-.4,u-.6) for a,u in top[2:5]],fill=C['steelD']),d.line([L(a,u-.6) for a,u in top[:2]],fill=C['steelD'])))
            f.part(lambda d:(limb(d,pt(hand,ang-90,3),pt(hand,ang+90,3),2,C['trim']),limb(d,hand,pt(hand,ang+180,3),2,C['trim'])))
        elif kind=='pistol':
            def g(d):
                a=pt(hand,ang,1);limb(d,a,pt(hand,ang,9),3,C['wood']);limb(d,pt(pt(hand,ang,4),ang+90,1),pt(pt(hand,ang,13),ang+90,1),2,C['iron']);limb(d,hand,pt(hand,ang-62,4),3,C['wood'])
                m=pt(hand,ang,13);d.rectangle([round(m[0])-1,round(m[1])-2,round(m[0]),round(m[1])],fill=C['trim'])
            f.part(g)
        elif kind=='bomb': bomb(hand[0]+1,hand[1]+3,4)
        elif kind=='keg': keg(hand[0]+3,hand[1])
        elif kind=='rod': f.part(lambda d:limb(d,pt(hand,ang,-4),pt(hand,ang,9),1,C['iron']))
    def bomb(x,y,r):
        x,y=round(x),round(y);f.part(lambda d:(d.ellipse([x-r,y-r,x+r,y+r],fill=C['bomb']),d.rectangle([x-r+2,y-r+2,x-r+3,y-r+3],fill=C['bombL']),d.rectangle([x-1,y-r-1,x+1,y-r],fill=C['iron'])))
        if r>3:
            d=ImageDraw.Draw(f.out);d.line([x,y-r-2,x+2,y-r-4],fill=C['pouch']);d.rectangle([x+2,y-r-6,x+3,y-r-5],fill=C['fuse']);d.point([x+4,y-r-7],fill=C['spark'])
    def keg(x,y):
        x,y=round(x),round(y);f.part(lambda d:(d.rectangle([x-6,y-7,x+6,y+7],fill=C['keg']),d.rectangle([x-7,y-4,x+7,y+4],fill=C['keg']),d.rectangle([x+3,y-7,x+5,y+7],fill=C['kegD']),d.rectangle([x-7,y-4,x+7,y-3],fill=C['iron']),d.rectangle([x-7,y+3,x+7,y+4],fill=C['iron']),d.rectangle([x-1,y-1,x+1,y+1],fill=C['fuse'])))
    def arm(a,c,ox,kind,wa):
        s0=(sh[0]+ox,sh[1]+(2 if ox>0 else 1.5));e=pt(s0,a[0],8);h=pt(e,a[0]+a[1],8);wa=a[0]+a[1] if wa is None else wa
        if kind and kind!='keg':weapon(kind,h,wa)
        f.part(lambda d:(limb(d,s0,s0,7,c),limb(d,s0,e,6,c),limb(d,e,h,5,c)));f.part(lambda d:limb(d,h,h,4,C['skin'] if c==C['coat'] else C['skinD']))
        c2=pt(e,a[0]+a[1],5);ImageDraw.Draw(f.out).rectangle([round(c2[0])-2,round(c2[1])-1,round(c2[0])+2,round(c2[1])],fill=C['trim'])
        if kind=='keg':weapon(kind,h,wa)
        return h
    arm(P['ab'],C['coatD'],1,P['back'],P['wb'])
    if P['front']!='cutlass' and not P['lie']:weapon('cutlass',R(3,-3),-62,1)
    leg(P['lb'],C['pantsD'],C['bootD'],-2)
    # coat tail
    cw=P['coat'];f.part(lambda d:d.polygon([R(-7,-9),R(3,-9),R(1,6),R(-6-cw,12-abs(cw)*.25),R(-11-cw,10-abs(cw)*.3)],fill=C['coatD']))
    leg(P['lf'],C['pants'],C['boot'],1)
    # barrel torso: striped shirt, open coat
    def torso(d):
        for i in range(17):
            y=-15+i;w0=-7 if i>1 else -5;w1=[4,6,7,7,8,8,8,9,9,9,9,8,8,7,6,6,6][i];c=C['shirt'] if (i//2)%2==0 else C['stripe']
            for x2 in range(w0*2,w1*2+1):
                q=R(x2/2,y);cc=C['coatD'] if x2/2<-1.2-(i*.06) else c
                if i in(13,14):cc=C['belt'] if abs(x2/2-4)>1.6 else C['buck']
                d.point([round(q[0]),round(q[1])],fill=cc)
    f.part(torso)
    ImageDraw.Draw(f.out).polygon([R(-6,-6),R(-2,-6),R(-2,2),R(-5,4),R(-7,1)],fill=C['coatD'])   # coat back and tail are one piece, so it can't read as an arm
    q=R(1,1);ImageDraw.Draw(f.out).rectangle([round(q[0])-1,round(q[1])-1,round(q[0])+1,round(q[1])+2],fill=C['belt'])
    if P['bomb']:
        q=R(6,2);bomb(q[0],q[1],3)
    # head
    hd=(up[0]+2+P['head']*.12+P['lean']*.05,up[1]-4);x,y=round(hd[0]),round(hd[1])
    def head(d):
        d.rectangle([x-4,y-5,x+5,y+3],fill=C['skin']);d.rectangle([x+6,y-2,x+7,y],fill=C['skin']);d.rectangle([x-4,y-5,x-2,y+2],fill=C['beard'])
        d.polygon([(x-3,y+1),(x+6,y+1),(x+7,y+4),(x+5,y+8),(x+3,y+10),(x-1,y+7),(x-3,y+4)],fill=C['beard']);d.rectangle([x+3,y+1,x+7,y+2],fill=C['beardL']);d.line([x+3,y+4,x+4,y+7],fill=C['beardL'])
        d.rectangle([x+3,y-3,x+5,y-3],fill=C['beard']);d.rectangle([x+4,y-2,x+4,y-1],fill=C['eye'] if not P['shut'] else C['skinD'])
    f.part(head);ImageDraw.Draw(f.out).rectangle([x-3,y+1,x-2,y+2],fill=C['trim'])   # gold earring
    def hat(d):
        d.polygon([(x-4,y-5),(x-5,y-11),(x+1,y-13),(x+6,y-11),(x+6,y-5)],fill=C['hatL'])
        d.polygon([(x-11,y-9),(x-5,y-7),(x+6,y-7),(x+12,y-10),(x+9,y-4),(x+4,y-4),(x-5,y-4),(x-9,y-5)],fill=C['hat'])
        d.line([(x-11,y-9),(x-5,y-7),(x+6,y-7),(x+12,y-10)],fill=C['trim'])
    f.part(hat);d=ImageDraw.Draw(f.out);d.rectangle([x+1,y-11,x+4,y-9],fill=C['badge']);d.rectangle([x+2,y-8,x+3,y-8],fill=C['badge']);d.point([(x+1,y-10),(x+4,y-10)],fill=K)
    if P['arc']:      # sword trail
        a0,a1=P['arc'];s0=(sh[0]+2,sh[1]+4);d=ImageDraw.Draw(f.out);o=f.out.load()
        for i in range(260):
            t=i/259;a=a0+(a1-a0)*t
            for r in range(int(49-8*t),50):
                q=pt(s0,a,r);X,Y=round(q[0]),round(q[1])
                if 0<=X<W and 0<=Y<H and not o[X,Y][3]:o[X,Y]=(214,234,244,255) if r>=47 else (150,180,200,255)
    h=arm(P['af'],C['coat'],-2,P['front'],P['wf'])
    wa=P['wf'] if P['wf'] is not None else sum(P['af'])
    if P['flash']:
        m=pt(h,wa,16);d=ImageDraw.Draw(f.out);r=P['flash']
        d.polygon([pt(m,wa,r*2),pt(m,wa+70,r),pt(m,wa+180,1),pt(m,wa-70,r)],fill=C['fire']);d.polygon([pt(m,wa,r*1.2),pt(m,wa+70,r*.5),pt(m,wa-70,r*.5)],fill=C['spark'])
    if P['smoke']:
        m=pt(h,wa,16+P['smoke']);d=ImageDraw.Draw(f.out);r=P['smoke']/2;d.ellipse([m[0]-r,m[1]-r-3,m[0]+r,m[1]+r-3],fill=(150,150,160,255));d.ellipse([m[0]-r-3,m[1]-r-5,m[0]-1,m[1]-5],fill=(190,190,198,255))
    im=f.out
    if P['item']=='kegdown':
        f.part(lambda d:None);keg(AX+24,AY-7);im=f.out
    if P['lie']:
        im=im.rotate(P['lie'],resample=0,center=(AX,AY-18));bb=im.getbbox();im2=Image.new('RGBA',(W,H),(0,0,0,0));im2.paste(im,(0,min(0,0)+(AY+1-bb[3])));im=im2
    return im
S={};sin=lambda t:math.sin(t*2*math.pi)
G=dict(front='cutlass',back=None)
S['idle']=[pose(**G,af=(14,32),wf=78,ab=(-2,22),lf=(16,-6),lb=(-14,-8),y=-.0,lean=1+1*sin(i/6),head=sin(i/6)*2,coat=round(sin(i/6)*1.4)) for i in range(6)]
def step(t,A,B):    # one leg through a stride
    a=A*sin(t+.25);lift=max(0,-math.cos(t*2*math.pi+math.pi*.5+.0))*B;return (a+lift*.35,-lift-5)
S['walk']=[pose(**G,lf=step(i/8,25,34),lb=step(i/8+.5,25,34),af=(12-12*sin(i/8+.25),32),wf=76-5*sin(i/8),ab=(2+16*sin(i/8+.25),22),lean=3,y=abs(sin(i/8))*.8,coat=2+round(1.5*sin(i/4))) for i in range(8)]
S['run']=[pose(**G,lf=step(i/8,42,70),lb=step(i/8+.5,42,70),af=(4-30*sin(i/8+.25),62),wf=96-14*sin(i/8),ab=(0+34*sin(i/8+.25),62),lean=13,y=abs(sin(i/8+.1))*3,coat=6+round(2*sin(i/4))) for i in range(8)]
st=dict(lf=(24,-14),lb=(-22,-10))
S['melee']=[pose(**G,af=(-60,-50),wf=-150,lean=-7,ab=(10,30),lf=(12,-8),lb=(-18,-8)),pose(**G,af=(150,24),wf=212,lean=-4,ab=(10,30),**st),pose(**G,af=(108,6),wf=138,lean=6,x=2,ab=(0,30),arc=(205,146),lf=(30,-20),lb=(-26,-6),coat=3),pose(**G,af=(64,6),wf=78,lean=14,x=4,ab=(-10,24),arc=(158,92),lf=(36,-26),lb=(-32,-6),coat=6),pose(**G,af=(26,14),wf=66,lean=9,x=3,**st,ab=(-6,24),coat=3)]
S['stab']=[pose(**G,af=(-46,120),wf=90,lean=-6,lf=(14,-10),lb=(-16,-14)),pose(**G,af=(-30,110),wf=90,lean=4,x=1,**st),pose(**G,af=(88,2),wf=90,lean=16,x=7,lf=(46,-40),lb=(-40,-2),ab=(-26,10),coat=7),pose(**G,af=(60,30),wf=88,lean=9,x=4,lf=(34,-26),lb=(-30,-4),coat=3)]
A=dict(front='pistol',back=None,ab=(-4,22))
def shoot(da):
    o=lambda k:90+da+k
    return [pose(**A,af=(50,20),wf=70+da*.4,**st),pose(**A,af=(84+da*.8,6),wf=o(0),lean=-da*.12,**st),pose(**A,af=(86+da*.8,4),wf=o(3),flash=5,lean=-2-da*.12,**st),pose(**A,af=(96+da*.8,20),wf=o(24),smoke=6,lean=-6-da*.12,coat=-1,**st),pose(**A,af=(80+da*.6,14),wf=o(8),smoke=9,lean=-2,**st)]
S['ranged']=shoot(0);S['rangedUp']=shoot(38);S['rangedDown']=shoot(-32)
Rl=dict(front='rod',back='pistol',lf=(14,-6),lb=(-14,-8))
S['reload']=[pose(**{**Rl,'front':None},af=(30,70),ab=(40,50),wb=150,lean=2),pose(**{**Rl,'front':None},af=(-4,30),ab=(40,50),wb=160,lean=4),pose(**Rl,af=(70,80),wf=0,ab=(40,40),wb=165,lean=3),pose(**Rl,af=(50,80),wf=0,ab=(40,40),wb=165,lean=5),pose(**Rl,af=(70,80),wf=0,ab=(40,40),wb=165,lean=3),pose(front='pistol',back=None,ab=(-4,22),af=(40,60),wf=120,lf=(14,-6),lb=(-14,-8))]
S['throw']=[pose(front='bomb',back=None,ab=(-2,20),af=(10,60),bomb=0,lean=2,**st),pose(front='bomb',back=None,ab=(14,20),af=(-60,-40),bomb=0,lean=-9,lf=(18,-20),lb=(-16,-16)),pose(front='bomb',back=None,ab=(8,20),af=(190,-10),bomb=0,lean=-4,lf=(26,-26),lb=(-22,-8)),pose(front=None,back=None,ab=(-6,20),af=(110,-14),bomb=0,lean=13,x=3,lf=(34,-26),lb=(-30,-4),coat=5),pose(front=None,back=None,ab=(-4,22),af=(40,10),bomb=0,lean=8,x=2,**st,coat=2)]
S['keg']=[pose(front='keg',back=None,af=(30,60),ab=(30,50),bomb=1,lean=-5,lf=(16,-10),lb=(-16,-10)),pose(front='keg',back=None,af=(60,36),ab=(50,30),lean=6,lf=(24,-30),lb=(-14,-30)),pose(front='keg',back=None,af=(56,-20),ab=(50,0),lean=26,lf=(40,-66),lb=(-6,-66)),pose(front=None,back=None,af=(60,10),ab=(20,40),lean=14,lf=(24,-34),lb=(-16,-26),item='kegdown'),pose(front='pistol',back=None,ab=(-4,22),af=(30,40),wf=80,lean=0,x=-2,**st,item='kegdown')]
S['hurt']=[pose(**G,af=(40,50),wf=130,ab=(20,60),lean=-14,x=-2,shut=1,coat=-3,lf=(24,-10),lb=(-10,-16)),pose(**G,af=(24,40),wf=90,ab=(10,40),lean=-7,x=-1,shut=1,coat=-1,**st)]
S['death']=[pose(**G,af=(50,40),wf=130,ab=(20,50),lean=-16,shut=1,lf=(20,-16),lb=(-8,-26)),pose(front=None,af=(70,10),ab=(10,30),lean=-18,shut=1,lf=(50,-90),lb=(20,-90)),pose(front=None,af=(90,10),ab=(0,30),lean=-14,shut=1,lf=(30,-30),lb=(10,-30),lie=48),pose(front=None,af=(30,10),ab=(0,10),lean=0,shut=1,lf=(16,-6),lb=(-8,-6),lie=88)]
rows=list(S);N=max(len(v) for v in S.values());fw,fh=W*SC,H*SC
sheet=Image.new('RGBA',(fw*N,fh*len(rows)),(0,0,0,0));meta={}
for r,k in enumerate(rows):
    for i,im in enumerate(S[k]):sheet.paste(im.resize((fw,fh),0),(i*fw,r*fh))
    meta[k]=dict(x=0,y=r*fh,fw=fw,fh=fh,n=len(S[k]),ax=AX*SC,ay=(AY+1)*SC,img='pirate',faceR=1)
sheet.save('crawl_pirate.png');json.dump(meta,open('pirate_atlas.json','w'),indent=1)
# labelled panel for Kyle
from PIL import ImageFont
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf',15);lab={'idle':'IDLE','walk':'WALK','run':'RUN','melee':'CUTLASS SLASH','stab':'LUNGE','ranged':'FLINTLOCK','rangedUp':'AIM UP','rangedDown':'AIM DOWN','reload':'RELOAD','throw':'THROW BOMB','keg':'PLACE POWDER KEG','hurt':'HURT','death':'DOWNED'}
pan=Image.new('RGB',(fw*N+20,(fh+22)*len(rows)+10),(66,72,84));d=ImageDraw.Draw(pan)
for r,k in enumerate(rows):
    y=r*(fh+22)+6;d.rectangle([0,y,pan.width,y+20],fill=(44,48,58));d.text((10,y+1),lab[k],font=F,fill=(255,210,90));row=sheet.crop((0,r*fh,fw*N,(r+1)*fh));pan.paste(row,(10,y+20),row)
pan.save('Pirate_Sprite_Panel.png')
