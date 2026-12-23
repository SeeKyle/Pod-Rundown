# 24 icons for the new summoner gear (0.12.922), row 39-40 of crawl_gear.png: original 32x32 drawings in a bone / moss / soul-green family.
from PIL import Image, ImageDraw
import sys
K=(12,10,16,255);BN=(230,220,196,255);BD=(164,150,122,255);WD=(118,76,48,255);WL=(164,112,70,255);GR=(70,220,130,255);GL=(176,255,200,255);GD=(24,110,72,255);IR=(98,108,122,255);IL=(168,182,198,255);LE=(112,70,46,255);LL=(160,106,68,255);LD=(72,44,34,255);GO=(222,170,64,255);GB=(255,222,130,255);RD=(186,50,54,255);PU=(140,88,214,255);PL=(196,156,255,255);BK=(44,40,56,255);BM=(76,70,96,255)
def new():
    im=Image.new('RGBA',(32,32),(0,0,0,0));return im,ImageDraw.Draw(im)
def fin(im,glow=None):
    p=im.load();o=im.copy();q=o.load();N=((1,0),(-1,0),(0,1),(0,-1))
    for y in range(32):
        for x in range(32):
            if p[x,y][3]==0 and any(0<=x+a<32 and 0<=y+b<32 and p[x+a,y+b][3] for a,b in N):q[x,y]=K
    if glow:
        r=o.copy();z=r.load()
        for y in range(32):
            for x in range(32):
                if q[x,y][3]==0 and any(0<=x+a<32 and 0<=y+b<32 and q[x+a,y+b][3] for a,b in N) and (x+y)%2==0:z[x,y]=glow
        o=r
    return o
def paw(d,x,y,c):d.rectangle([x,y,x+3,y+2],fill=c);[d.point((x+i,y-2+(i in(0,3))),fill=c) for i in(0,1,3)]
def crook(c,l,tip=None):
    im,d=new();d.line([(9,30),(18,10)],fill=c,width=3);d.line([(8,29),(17,10)],fill=l);d.arc([14,2,27,15],180,430,fill=c,width=3);d.arc([15,3,26,14],190,330,fill=l)
    if tip:d.ellipse([18,6,23,11],fill=tip[0]);d.ellipse([19,7,21,9],fill=tip[1])
    return im
def vest(m,l,dk):
    im,d=new();d.polygon([(8,4),(12,3),(16,9),(20,3),(24,4),(27,12),(24,14),(25,28),(7,28),(8,14),(5,12)],fill=m);d.polygon([(8,4),(12,3),(15,9),(15,28),(7,28),(8,14),(5,12)],fill=l);d.line([(16,9),(16,28)],fill=dk);return im,d
def cloak(m,l,dk):
    im,d=new();d.polygon([(12,3),(20,3),(25,9),(29,29),(23,27),(20,30),(16,27),(12,30),(9,27),(3,29),(7,9)],fill=m);d.polygon([(12,3),(8,9),(4,27),(9,25),(13,8)],fill=l);d.polygon([(13,4),(19,4),(20,11),(16,14),(12,11)],fill=dk);return im,d
L=[]
def add(im,r):L.append(fin(im,{5:(255,154,46,150),6:(255,77,109,160),7:(255,60,50,190)}.get(r)))
# r0
im,d=new();d.line([(8,29),(20,6)],fill=WD,width=3);d.line([(7,28),(19,6)],fill=WL);d.line([(20,6),(26,9)],fill=WD,width=2);d.line([(13,17),(17,20)],fill=BD);d.point([(22,4),(24,12)],fill=WL);add(im,0)
im,d=new();d.polygon([(10,4),(22,4),(23,12),(26,28),(6,28),(9,12)],fill=(126,120,104,255));d.polygon([(10,4),(15,4),(14,28),(6,28),(9,12)],fill=(158,152,132,255));d.line([(8,14),(24,14)],fill=LD);d.rectangle([11,17,20,22],fill=(104,98,86,255));[d.rectangle([x,y,x+1,y+1],fill=(0,0,0,0)) for x,y in((9,24),(21,10),(22,25))];add(im,0)
im,d=new();d.polygon([(13,9),(19,9),(22,20),(25,24),(7,24),(10,20)],fill=(146,92,58,255));d.polygon([(13,9),(15,9),(13,20),(10,23),(8,23),(11,19)],fill=(190,128,82,255));d.rectangle([14,5,18,8],fill=LD);d.rectangle([14,25,18,27],fill=IR);d.point([(19,13),(20,18),(15,17)],fill=(96,58,40,255));add(im,0)
# r1
add(crook(WD,WL),1)
im,d=new();d.polygon([(9,3),(23,3),(25,27),(20,30),(12,30),(7,27)],fill=LE);d.polygon([(9,3),(14,3),(13,29),(7,26)],fill=LL);[d.line([(8,y),(24,y)],fill=LD) for y in(8,14,20,26)];[d.rectangle([x,y,x+1,y+1],fill=BN) for x,y in((18,10),(21,11),(17,17),(20,18))];add(im,1)
im,d=new();d.arc([4,2,22,18],90,350,fill=LE,width=2);d.rectangle([14,15,26,26],fill=(60,120,190,255));d.rectangle([14,15,26,18],fill=(110,170,230,255));d.rectangle([17,20,23,24],fill=IL);d.line([(17,24),(23,24)],fill=IR);add(im,1)
# r2
im,d=new();d.line([(8,30),(16,17)],fill=WD,width=3);d.ellipse([11,3,26,18],fill=BN);d.ellipse([12,4,20,13],fill=(250,244,226,255));d.rectangle([15,9,17,11],fill=K);d.rectangle([21,10,23,12],fill=K);[d.line([(x,15),(x,18)],fill=BD) for x in(16,19,22)];d.line([(12,20),(7,17)],fill=RD);d.line([(12,20),(8,22)],fill=GD);add(im,2)
im,d=vest(LE,LL,LD);paw(d,18,19,BN);d.line([(8,24),(24,24)],fill=LD);d.rectangle([15,23,17,25],fill=GO);add(im,2)
im,d=new();d.rectangle([11,3,21,6],fill=WD);d.polygon([(10,7),(22,7),(25,11),(25,28),(7,28),(7,11)],fill=(76,112,126,255));d.rectangle([9,11,11,25],fill=(140,180,190,255));[(d.rectangle([x-1,y-1,x+1,y+1],fill=GD),d.point((x,y),fill=GL)) for x,y in((15,13),(20,17),(14,20),(19,24),(22,11))];add(im,2)
# r3
im,d=new();d.line([(16,1),(9,12)],fill=IR);d.line([(16,1),(23,12)],fill=IR);d.polygon([(9,12),(23,12),(26,18),(22,26),(10,26),(6,18)],fill=GO);d.polygon([(9,12),(14,12),(12,25),(10,25),(7,18)],fill=GB);[d.rectangle([x,16,x+1,21],fill=GD) for x in(11,15,19)];[d.point((x,18),fill=GL) for x in(11,15,19)];d.rectangle([12,27,20,28],fill=IR);d.point([(12,8),(20,7),(15,5),(18,9)],fill=GR);add(im,3)
im,d=cloak((52,84,72,255),(82,122,100,255),K);paw(d,8,19,BN);paw(d,20,17,BN);paw(d,14,23,BN);add(im,3)
im,d=new();[(d.rectangle([x,12,x+5,27],fill=BN),d.rectangle([x+4,12,x+5,27],fill=BD),d.line([(x+2,9),(x+2,11)],fill=K),d.polygon([(x+2,2),(x+4,7),(x+2,10),(x,7)],fill=c),d.point((x+2,7),fill=(255,255,255,255))) for x,c in((8,GR),(18,PL))];d.rectangle([5,28,26,29],fill=IR);d.line([(5,28),(26,28)],fill=IL);add(im,3)
# r4
im,d=new();d.line([(6,30),(16,14)],fill=IR,width=3);d.line([(5,29),(15,14)],fill=IL);[d.line([a,b],fill=BN,width=2) for a,b in(((16,14),(12,4)),((17,13),(19,2)),((18,14),(25,6)),((17,16),(27,14)))];d.ellipse([13,11,20,18],fill=GD);d.ellipse([15,12,18,15],fill=GL);add(im,4)
im,d=vest((150,110,34,255),(206,156,54,255),(84,58,20,255));[d.polygon([(x,y-2),(x+2,y-1),(x+2,y+1),(x,y+2),(x-2,y+1),(x-2,y-1)],fill=(92,62,20,255)) for x,y in((12,15),(20,15),(12,22),(20,22),(16,19))];[d.point((x,y),fill=GB) for x,y in((12,15),(20,22),(16,19))];add(im,4)
im,d=new();d.ellipse([6,4,25,21],fill=BN);d.ellipse([7,5,17,14],fill=(250,244,226,255));d.rectangle([10,19,21,26],fill=BN);d.rectangle([9,11,13,16],fill=K);d.rectangle([18,11,22,16],fill=K);d.point([(11,13),(20,13)],fill=GL);d.point([(11,14),(20,14),(12,13),(19,13)],fill=GR);d.rectangle([15,17,16,18],fill=K);[d.line([(x,22),(x,26)],fill=BD) for x in(12,15,18)];d.line([(26,10),(30,8)],fill=GR);d.line([(27,14),(30,14)],fill=GR);add(im,4)
# r5
im,d=new();d.polygon([(3,10),(8,6),(20,12),(28,24),(25,30),(17,28),(12,20),(5,16)],fill=BN);d.polygon([(4,10),(8,7),(19,13),(27,24),(24,22),(17,16),(6,12)],fill=(250,244,226,255));d.line([(12,20),(18,11)],fill=GO,width=2);d.line([(18,28),(26,20)],fill=GO,width=2);d.ellipse([18,23,26,30],fill=LD);d.line([(2,9),(4,13)],fill=GO,width=2);d.line([(8,20),(10,27)],fill=RD);add(im,5)
im,d=cloak((104,72,52,255),(146,106,76,255),K);[d.line([(x,8+abs(16-x)//3),(x-1,12+abs(16-x)//3)],fill=BN) for x in range(6,28,3)];d.polygon([(7,3),(11,8),(6,9)],fill=(146,106,76,255));d.polygon([(25,3),(21,8),(26,9)],fill=(104,72,52,255));d.point([(14,8),(18,8)],fill=GB);d.rectangle([14,15,18,18],fill=GO);add(im,5)
im,d=new();d.polygon([(2,16),(9,8),(16,6),(23,8),(30,16),(23,24),(16,26),(9,24)],fill=BM);d.polygon([(5,16),(11,10),(16,9),(21,10),(27,16),(21,22),(16,23),(11,22)],fill=(214,236,220,255));d.ellipse([11,10,21,22],fill=GR);d.ellipse([12,11,17,17],fill=GL);d.rectangle([15,11,17,21],fill=K);d.line([(2,16),(9,8)],fill=GO);d.line([(30,16),(23,24)],fill=GO);add(im,5)
# r6
im,d=new();d.line([(7,31),(15,14)],fill=BK,width=3);d.line([(6,30),(14,14)],fill=BM);[(d.ellipse([x-3,y-3,x+3,y+3],fill=BN),d.point([(x-1,y),(x+1,y)],fill=K),d.point((x,y+3),fill=BD)) for x,y in((10,8),(17,4),(24,8),(17,12))];d.ellipse([15,6,20,10],fill=GR);d.point((17,8),fill=GL);add(im,6)
im,d=new();d.polygon([(16,2),(24,6),(28,14),(26,24),(16,30),(6,24),(4,14),(8,6)],fill=(70,28,82,255));d.polygon([(16,2),(8,6),(4,14),(6,24),(16,30)],fill=(112,50,126,255));[d.line([(6,y),(16,y+3),(26,y)],fill=K) for y in(9,15,21)];d.line([(16,3),(16,29)],fill=GO);[d.ellipse([x-1,y-1,x+1,y+1],fill=GR) for x,y in((11,14),(21,14),(12,20),(20,20))];add(im,6)
im,d=new();d.ellipse([4,5,27,28],fill=GO);d.ellipse([5,6,20,20],fill=GB);d.ellipse([7,8,24,25],fill=(20,44,50,255));d.polygon([(16,9),(18,16),(16,17),(14,16)],fill=GR);d.polygon([(16,24),(18,17),(16,16),(14,17)],fill=BN);[paw(d,x,y,GD) for x,y in((9,14),(20,14))];d.rectangle([14,1,17,4],fill=GO);d.point((16,16),fill=(255,255,255,255));add(im,6)
# r7
im=crook(GO,GB,(GR,GL));d=ImageDraw.Draw(im);[d.point(p,fill=GL) for p in((12,4),(28,5),(28,15),(6,20))];d.rectangle([12,20,15,21],fill=(255,255,255,255));add(im,7)
im,d=cloak((22,40,52,255),(36,66,80,255),K);[(d.rectangle([x,y,x+3,y+2],fill=GR),d.point([(x,y+3),(x+3,y+3)],fill=GD),d.point([(x+1,y+1),(x+2,y+1)],fill=K)) for x,y in((7,16),(14,18),(21,16),(10,23),(18,23))];d.point([(14,8),(18,8)],fill=GL);d.line([(11,12),(21,12)],fill=GO);add(im,7)
im,d=new();d.arc([3,2,28,26],120,420,fill=GO,width=3);d.arc([4,3,27,25],180,330,fill=GB);d.ellipse([11,18,21,28],fill=GD);d.ellipse([12,19,18,25],fill=GR);d.ellipse([13,20,15,22],fill=GL);[d.rectangle([x,y,x+1,y+1],fill=(255,255,255,255)) for x,y in((5,9),(15,2),(25,9))];add(im,7)
assert len(L)==24
src,dst=sys.argv[1:3];sh=Image.open(src).convert('RGBA');n=Image.new('RGBA',(512,40*32),(0,0,0,0));n.paste(sh.crop((0,0,512,38*32)),(0,0))
for i,im in enumerate(L):n.paste(im,(i%16*32,(38+i//16)*32))
n.save(dst);p=Image.new('RGBA',(12*32,64),(30,24,40,255))
for i,im in enumerate(L):p.alpha_composite(im,(i%12*32,i//12*32))
p.resize((12*32*4,256),0).save('/tmp/si.png')
