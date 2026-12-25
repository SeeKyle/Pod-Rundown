# Hardtack, Captain_Saltjaw's parrot (0.12.972). Same pixel size and dark edges as the captain. A scarlet macaw with a little eyepatch.
from PIL import Image, ImageDraw
import math, json, sys
W,H=60,50; SC=2; AX,AY=30,46
K=(18,9,18)
RED=(214,46,44); REDD=(150,28,40); REDL=(240,92,66); YEL=(250,196,60); YELD=(204,140,40); BLU=(46,112,204); BLUD=(30,66,146); GRN=(64,160,84)
FACE=(244,236,224); BEAK=(232,220,196); BEAKD=(52,42,50); FOOT=(96,84,88); PATCH=(24,16,24); EYE=(24,16,24)
rad=math.radians
def add(o,a,l): return (o[0]+math.cos(rad(a))*l,o[1]+math.sin(rad(a))*l)      # screen angles: 0 = right, 90 = down
class Fr:
    def __init__(s): s.out=Image.new('RGBA',(W,H),(0,0,0,0))
    def part(s,f):
        L=Image.new('RGBA',(W,H),(0,0,0,0));f(ImageDraw.Draw(L));p=L.load();o=s.out.load()
        src=[(x,y) for y in range(H) for x in range(W) if p[x,y][3]]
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
def wing(f,root,a,back,L=15,n=7,dark=0,fold=1.0):
    """a = where the wing points, back = where the long feathers trail"""
    R,Y,B=(REDD,YELD,BLUD) if dark else (RED,YEL,BLU)
    def g(d):
        P=[]
        for i in range(n):
            k=i/(n-1);p=add(root,a,L*.62*k);an=back+(a-back)*(k**1.25)*.92;ln=L*(.5+.5*k)*fold
            P.append((p,an,ln))
        for p,an,ln in P: limb(d,p,add(p,an,ln),3,B)
        for i,(p,an,ln) in enumerate(P):
            if i%2: limb(d,add(p,an,ln*.6),add(p,an,ln),1,BLUD if not dark else (22,46,110))
        for p,an,ln in P: limb(d,p,add(p,an,ln*.56),3,Y)
        for p,an,ln in P: limb(d,p,add(p,an,ln*.32),3,R)
        limb(d,root,add(root,a,L*.7),3,R)
        if not dark: limb(d,add(root,a,2),add(root,a,L*.6),1,REDL)
    f.part(g)
def tail(f,p,a,L=13):
    def g(d):
        limb(d,p,add(p,a+5,L*.85),2,BLUD);limb(d,p,add(p,a-4,L),2,RED);limb(d,p,add(p,a,L*.7),2,RED);limb(d,add(p,a-3,L*.7),add(p,a-4,L),2,BLU)
    f.part(g)
def body(f,c,a,L=10,w=8):
    b,h=add(c,a+180,L/2),add(c,a,L/2)
    f.part(lambda d:(limb(d,b,h,w-2,RED),limb(d,add(b,a,2),add(h,a,-2),w,RED),limb(d,add(add(b,a,1),a+90,2.5),add(add(h,a,-1),a+90,2.5),2,REDD)))
def head(f,c,tilt=0,open_=0):
    x,y=round(c[0]),round(c[1])
    def g(d):
        d.rectangle([x-3,y-3,x+2,y+3],fill=RED);d.rectangle([x-2,y-4,x+1,y+3],fill=RED);d.rectangle([x-2,y-4,x,y-4],fill=REDL)
    f.part(g)
    def bk(d):
        d.rectangle([x+3,y-3,x+5,y-1],fill=BEAK);d.rectangle([x+5,y-2,x+6,y+1],fill=BEAK);d.point([x+6,y+2],fill=BEAKD);d.rectangle([x+6,y,x+6,y+1],fill=BEAKD);d.rectangle([x+3,y+(2 if open_ else 1),x+4,y+(3 if open_ else 2)],fill=BEAKD)
    f.part(bk)
    d=ImageDraw.Draw(f.out);d.rectangle([x,y-2,x+2,y+1],fill=FACE)
    d.rectangle([x,y-2,x+1,y-1],fill=PATCH);d.line([x-3,y-4,x,y-2],fill=PATCH);d.point([x+2,y-3],fill=PATCH)      # the eyepatch
    d.point([x+1,y+1],fill=(226,170,150))
def feet(f,p,a,open_=0):
    def g(d):
        q=add(p,a,3);limb(d,p,q,2,FOOT)
        for s in (-35,0,35): limb(d,q,add(q,a+s,2 if not open_ else 3),1,FOOT)
    f.part(g)
def fly(i):
    f=Fr();A=[-108,-78,-30,28,52,-52][i];bob=[1,0,-1,-2,-1,1][i];c=(29,32+bob)     # wing angles: up, coming down, level, down, bottom, back up
    back=[-168,-178,165,132,118,-172][i]
    sh=(c[0]+1,c[1]-3)
    wing(f,(sh[0]+2,sh[1]),A+(-14 if A<0 else -22),back+(-6 if A<0 else 4),13,7,1)
    tail(f,(c[0]-5,c[1]+2),158,13);feet(f,(c[0]-1,c[1]+4),120);body(f,c,-28,10,8);head(f,(c[0]+7,c[1]-6))
    wing(f,sh,A,back,16,8);return f.out
def swoop(k=0):
    f=Fr();c=(30,28);wing(f,(31,25),-150,-172,13,7,1);tail(f,(25,24),205,13);body(f,c,38,10,8);feet(f,(33,33),48,1);feet(f,(30,34),62,1);head(f,(37,31),0,1);wing(f,(30,25),-128,-165,16,8);return f.out
def perch(k):
    f=Fr();c=(29,33);tail(f,(26,38),112,12) if 0 else tail(f,(26,37),108,9);feet(f,(29,39),90);feet(f,(32,39),90);body(f,c,-72,11,9);head(f,(32,24+(k==1)),0,k==2)
    def g(d):
        limb(d,(26,29),(24,38),5,BLU);limb(d,(26,29),(25,34),5,YEL);limb(d,(27,28),(26,31),5,RED);limb(d,(23,37),(23,41),2,BLUD)
    f.part(g);return f.out
def big(im): return im.resize((W*SC,H*SC),Image.NEAREST)
rows=[[fly(i) for i in range(6)],[swoop()],[perch(0),perch(1),perch(2)]]
S=Image.new('RGBA',(W*SC*6,H*SC*3),(0,0,0,0))
for r,L in enumerate(rows):
    for i,im in enumerate(L):S.paste(big(im),(i*W*SC,r*H*SC))
S.save(sys.argv[1] if len(sys.argv)>1 else 'crawl_parrot.png')
B=dict(fw=W*SC,fh=H*SC,ax=AX*SC,ay=AY*SC,img='parrot',pre=.812,faceR=1)
json.dump({'fly':dict(B,n=6,x=0,y=0),'swoop':dict(B,n=1,x=0,y=H*SC),'perch':dict(B,n=3,x=0,y=H*SC*2)},open('parrot_atlas.json','w'))
