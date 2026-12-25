# The Vampire_Hunter's Silver_Cross (0.12.972): a massive standing silver cross on a stone foot. Our own design: flared arms, a halo ring, a blue stone, engraved edges.
from PIL import Image, ImageDraw
import math, sys, json
W,H=84,116; SC=2; AX,AY=42,110
K=(16,14,26); S0=(238,246,252); S1=(196,212,228); S2=(146,166,190); S3=(98,116,144); GEM=(120,214,255); GEML=(226,250,255); GEMD=(52,120,190)
ST0=(150,146,152); ST1=(112,108,118); ST2=(78,74,88); GOLD=(226,190,104)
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
def cross(crack=0):
    f=Fr();cx=42;cy=36
    # halo ring behind the crossing
    f.part(lambda d:(d.ellipse([cx-20,cy-20,cx+20,cy+20],fill=S2),d.arc([cx-20,cy-20,cx+20,cy+20],180,300,fill=S0,width=2),d.arc([cx-20,cy-20,cx+20,cy+20],20,120,fill=S3,width=2)))
    o=f.out.load()
    for y in range(H):
        for x in range(W):
            r=math.hypot(x-cx,y-cy)
            if r<14.5:o[x,y]=(0,0,0,0)
            elif r<15.6:o[x,y]=K+(255,)
    # stone foot
    f.part(lambda d:(d.polygon([(cx-24,110),(cx-20,103),(cx+20,103),(cx+24,110)],fill=ST1),d.line([cx-20,103,cx+20,103],fill=ST0),d.line([cx-23,110,cx+23,110],fill=ST2)))
    f.part(lambda d:(d.polygon([(cx-16,102),(cx-13,95),(cx+13,95),(cx+16,102)],fill=ST1),d.line([cx-13,95,cx+13,95],fill=ST0),d.line([cx-16,102,cx+16,102],fill=ST2)))
    sh=[(cx-9,94),(cx-6,86),(cx-5,cy+8),(cx-5,cy+5),(cx-9,cy+5),(cx-22,cy+7),(cx-30,cy+10),(cx-32,cy),(cx-30,cy-10),(cx-22,cy-7),(cx-9,cy-5),(cx-5,cy-5),(cx-6,cy-14),(cx-8,cy-24),(cx-10,cy-31),(cx,cy-34),
        (cx+10,cy-31),(cx+8,cy-24),(cx+6,cy-14),(cx+5,cy-5),(cx+9,cy-5),(cx+22,cy-7),(cx+30,cy-10),(cx+32,cy),(cx+30,cy+10),(cx+22,cy+7),(cx+9,cy+5),(cx+5,cy+5),(cx+5,cy+8),(cx+6,86),(cx+9,94)]
    f.part(lambda d:d.polygon(sh,fill=S1))
    p=f.out.load();M=Image.new('L',(W,H),0);ImageDraw.Draw(M).polygon(sh,fill=255);m=M.load();g=lambda x,y:0<=x<W and 0<=y<H and m[x,y]
    for y in range(H):
        for x in range(W):
            if not m[x,y]:continue
            lt=not g(x-1,y) or not g(x,y-1);dk=not g(x+1,y) or not g(x,y+1);l2=not g(x-2,y) or not g(x,y-2);d2=not g(x+2,y) or not g(x,y+2);e4=min([k for k in range(1,7) if not(g(x-k,y) and g(x+k,y) and g(x,y-k) and g(x,y+k))] or [7])
            c=S1
            if x>cx+1 and not abs(y-cy)<8:c=(178,195,214)
            if y>cy+1 and abs(x-cx)>8:c=(178,195,214)
            if e4==4:c=S3                         # engraved line that follows the edge
            if d2:c=S2
            if l2:c=S0 if not d2 else c
            if dk:c=S3
            if lt and not dk:c=S0
            p[x,y]=c+(255,)
    d=ImageDraw.Draw(f.out)
    # diamond studs on the arms, little notches down the shaft
    for q in ((cx-25,cy),(cx+25,cy),(cx,cy-25)): d.polygon([(q[0]-2,q[1]),(q[0],q[1]-2),(q[0]+2,q[1]),(q[0],q[1]+2)],fill=GOLD,outline=S3)
    for y in range(cy+18,86,9): d.line([cx-1,y,cx+1,y],fill=S3);d.point([cx,y+1],fill=S0)
    f.part(lambda d:d.polygon([(cx-7,cy),(cx,cy-7),(cx+7,cy),(cx,cy+7)],fill=GOLD))
    f.part(lambda d:(d.polygon([(cx-4,cy),(cx,cy-4),(cx+4,cy),(cx,cy+4)],fill=GEM),d.polygon([(cx,cy+4),(cx+4,cy),(cx,cy)],fill=GEMD),d.line([cx-2,cy-1,cx-1,cy-2],fill=GEML)))
    if crack:
        d=ImageDraw.Draw(f.out)
        for L in ([(cx+4,50),(cx+1,55),(cx+3,60),(cx-3,67)],[(cx-28,cy-4),(cx-22,cy-1),(cx-19,cy+4)],[(cx-2,cy-30),(cx+1,cy-24),(cx-1,cy-19)],[(cx+18,cy+5),(cx+21,cy),(cx+19,cy-4)],[(cx-3,80),(cx+1,84),(cx-1,90)]): d.line(L,fill=K)
    return f.out
S=Image.new('RGBA',(W*SC*2,H*SC),(0,0,0,0))
for i in(0,1):S.paste(cross(i).resize((W*SC,H*SC),Image.NEAREST),(i*W*SC,0))
S.save(sys.argv[1] if len(sys.argv)>1 else 'crawl_silvercross.png')
json.dump({'idle':dict(x=0,y=0,fw=W*SC,fh=H*SC,n=2,ax=AX*SC,ay=AY*SC,img='silvercross',pre=.812,faceR=1)},open('cross_atlas.json','w'))
