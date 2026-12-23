# Season 1 "Dead Tide": 12 icons, 32x32, added as row 38 of crawl_gear.png. Original drawings.
from PIL import Image, ImageDraw
import math,sys
K=(14,8,20,255);IR=(92,104,122,255);IL=(150,166,184,255);ID=(56,62,80,255);BR=(214,160,60,255);BL=(255,214,120,255);BD=(140,92,36,255);TL=(58,240,208,255);TM=(30,168,156,255);TD=(16,92,98,255);WD=(124,78,50,255);WL=(164,108,70,255);RD=(196,56,60,255);BN=(226,218,196,255);BNd=(160,148,124,255);PU=(150,90,220,255)
def new():
    im=Image.new('RGBA',(32,32),(0,0,0,0));return im,ImageDraw.Draw(im)
def outline(im,glow=None):
    p=im.load();o=im.copy();q=o.load()
    for y in range(32):
        for x in range(32):
            if p[x,y][3]==0 and any(0<=x+a<32 and 0<=y+b<32 and p[x+a,y+b][3] for a,b in((1,0),(-1,0),(0,1),(0,-1))):q[x,y]=K
    if glow:
        r=o.copy();z=r.load()
        for y in range(32):
            for x in range(32):
                if q[x,y][3]==0 and any(0<=x+a<32 and 0<=y+b<32 and q[x+a,y+b][3] for a,b in((1,0),(-1,0),(0,1),(0,-1))) and (x+y)%2==0:z[x,y]=glow
        o=r
    return o
def bottle(liq,li,extra=None):
    im,d=new();d.rectangle([13,3,18,5],fill=BD);d.rectangle([14,6,17,10],fill=(120,150,160,255));d.polygon([(14,10),(17,10),(23,15),(24,26),(21,28),(10,28),(7,26),(8,15)],fill=(96,128,142,255))
    d.polygon([(8,17),(23,17),(23,26),(21,27),(10,27),(8,26)],fill=liq);d.line([(8,17),(23,17)],fill=li);d.line([(10,19),(10,24)],fill=li);d.rectangle([12,12,13,14],fill=(190,216,222,255));d.line([(9,15),(22,15)],fill=BR)
    if extra:extra(d)
    return im
def ic():
    out=[]
    def skull(d):d.rectangle([13,19,18,22],fill=BN);d.rectangle([14,23,17,24],fill=BN);d.point([(14,21),(17,21)],fill=K)
    out.append(bottle((38,44,70,255),(84,100,150,255),skull))
    im,d=new();d.polygon([(10,2),(14,2),(17,12),(15,13)],fill=RD);d.polygon([(22,2),(18,2),(15,12),(17,13)],fill=(120,30,44,255));d.ellipse([8,12,24,28],fill=BD);d.ellipse([9,13,23,27],fill=BR);d.ellipse([11,15,21,25],fill=TD);d.line([(16,16),(16,24)],fill=TL);d.line([(13,18),(19,18)],fill=TL);d.arc([12,17,20,24],20,160,fill=TL);d.point([(11,15),(12,14)],fill=BL);out.append(im)
    im,d=new();d.polygon([(6,6),(12,4),(16,7),(20,4),(26,6),(28,13),(24,14),(24,27),(16,30),(8,27),(8,14),(4,13)],fill=IR);d.polygon([(8,7),(12,5),(16,8),(16,29),(9,26),(9,13)],fill=IL);d.line([(16,8),(16,29)],fill=ID);
    for y in(13,18,23):d.line([(9,y),(23,y)],fill=ID);d.point([(11,y+2),(21,y+2)],fill=BL)
    for x,y in((22,10),(11,20),(20,25)):d.ellipse([x-1,y-1,x+2,y+2],fill=TM);d.point((x,y),fill=TL)
    out.append(im)
    im,d=new();d.ellipse([12,1,20,9],fill=IL);d.ellipse([14,3,18,7],fill=(0,0,0,0));d.rectangle([14,8,18,27],fill=IR);d.line([(15,8),(15,26)],fill=IL);d.rectangle([8,10,24,12],fill=WD);d.line([(8,10),(24,10)],fill=WL);d.polygon([(16,30),(6,25),(2,17),(5,16),(9,22),(14,25),(18,25),(23,22),(27,16),(30,17),(26,25)],fill=IR);d.line([(5,18),(9,24),(15,28)],fill=IL);d.polygon([(1,19),(3,14),(7,18)],fill=IL);d.polygon([(31,19),(29,14),(25,18)],fill=IR);d.point([(17,14),(17,18),(16,22)],fill=TL);out.append(im)
    def sp(d):
        for x,y in((12,21),(16,24),(19,20),(15,19)):d.rectangle([x,y,x+1,y+1],fill=(255,170,60,255))
    out.append(bottle((40,24,24,255),(120,60,40,255),sp))
    im,d=new();
    d.polygon([(3,24),(8,29),(14,23),(9,18)],fill=BD);d.polygon([(9,18),(14,23),(21,16),(16,11)],fill=WD);d.polygon([(16,11),(21,16),(28,9),(23,4)],fill=BR);d.line([(4,24),(24,5)],fill=BL);d.line([(9,18),(14,23)],fill=BL);d.line([(16,11),(21,16)],fill=BL);d.polygon([(23,4),(28,9),(30,7),(25,2)],fill=TL);out.append(im)
    im,d=new();d.polygon([(9,3),(14,6),(18,6),(23,3),(29,10),(26,14),(24,12),(26,29),(18,30),(16,14),(14,30),(6,29),(8,12),(6,14),(3,10)],fill=(40,66,92,255));d.polygon([(9,3),(14,6),(15,14),(13,29),(7,28),(9,12)],fill=(62,98,128,255));d.line([(16,8),(16,14)],fill=BN);d.line([(8,20),(14,20)],fill=BD);d.line([(18,20),(25,20)],fill=BD);d.line([(11,14),(9,18),(12,18),(10,23)],fill=TL);d.line([(21,14),(20,18),(22,18),(21,23)],fill=TM);out.append(im)
    im,d=new();d.polygon([(1,22),(3,28),(9,26),(12,20),(8,17)],fill=WD);d.line([(2,23),(9,18)],fill=WL);d.polygon([(8,17),(12,21),(21,14),(18,10)],fill=WL);d.polygon([(15,12),(17,15),(31,5),(29,2)],fill=IR);d.line([(15,12),(29,2)],fill=IL);d.rectangle([12,8,20,10],fill=BR);d.rectangle([11,7,12,11],fill=TL);d.rectangle([20,7,21,11],fill=BD);d.line([(12,20),(14,23)],fill=BR);d.point([(23,8),(26,6)],fill=TL);d.polygon([(28,1),(31,1),(31,6)],fill=TL);out.append(im)
    def no(d):d.line([(13,23),(13,19),(18,18),(18,22)],fill=(240,255,250,255));d.rectangle([11,23,13,24],fill=(240,255,250,255));d.rectangle([16,22,18,23],fill=(240,255,250,255))
    out.append(bottle(TM,TL,no))
    im,d=new();d.arc([6,0,26,20],180,360,fill=BR);d.line([(6,10),(12,17)],fill=BR);d.line([(26,10),(20,17)],fill=BR);d.polygon([(16,29),(7,20),(7,16),(11,13),(16,16),(21,13),(25,16),(25,20)],fill=BR);d.polygon([(16,26),(10,20),(10,17),(12,15),(16,18),(20,15),(22,17),(22,20)],fill=TD);d.rectangle([14,18,18,21],fill=TL);d.rectangle([15,22,17,23],fill=TL);d.point([(15,20),(17,20)],fill=TD);d.point([(8,17),(9,16)],fill=BL);out.append(im)
    im,d=new();d.polygon([(16,2),(22,6),(27,18),(28,29),(22,27),(19,30),(16,27),(13,30),(10,27),(4,29),(5,18),(10,6)],fill=(28,74,84,255));d.polygon([(16,2),(10,6),(6,18),(5,27),(10,25),(14,8)],fill=(44,112,116,255));d.polygon([(16,6),(20,9),(19,15),(13,15),(12,9)],fill=K);d.point([(14,11),(18,11)],fill=TL);
    for x in(9,16,23):d.ellipse([x-1,20,x+1,22],fill=PU);d.point((x,24),fill=TL)
    d.rectangle([14,16,18,17],fill=BR);out.append(im)
    im,d=new();d.arc([12,1,20,9],180,360,fill=BL);d.rectangle([14,5,18,7],fill=BD);d.polygon([(12,8),(20,8),(23,13),(24,21),(28,25),(4,25),(8,21),(9,13)],fill=BR);d.polygon([(12,8),(15,8),(13,20),(9,24),(5,24),(9,20),(10,13)],fill=BL);d.line([(8,21),(24,21)],fill=BD);d.rectangle([14,26,18,29],fill=IL);d.rectangle([14,13,19,16],fill=TD);d.rectangle([15,17,18,18],fill=TD);d.point([(15,14),(18,14)],fill=TL);d.line([(2,12),(4,16)],fill=TL);d.line([(30,12),(28,16)],fill=TL);d.line([(1,17),(2,21)],fill=TM);d.line([(31,17),(30,21)],fill=TM);out.append(im)
    # The Abyssal Choir (added 0.12.922, always last so old item ids keep their pictures)
    PL=(196,150,255,255);PD=(70,44,120,255);PW=(238,226,255,255)
    def sw(d):d.arc([11,17,21,27],0,300,fill=PL);d.arc([13,19,19,25],120,420,fill=PW);d.point((16,22),fill=PW)
    out.append(bottle((74,44,140,255),PL,sw))
    im,d=new();d.polygon([(4,20),(8,14),(16,12),(24,14),(28,20),(24,27),(16,30),(8,27)],fill=TD);d.polygon([(6,20),(10,15),(16,13),(16,29),(9,26)],fill=TM);d.ellipse([9,5,23,19],fill=PL);d.ellipse([10,6,20,16],fill=PW);d.ellipse([15,8,23,18],fill=(150,112,214,255));d.ellipse([12,8,14,10],fill=(255,255,255,255))
    for x in(9,13,18,22):d.line([(x,23),(x+(1 if x>15 else -1),26)],fill=TL)
    out.append(im)
    im,d=new();d.polygon([(12,2),(20,2),(24,8),(29,20),(25,22),(27,30),(5,30),(7,22),(3,20),(8,8)],fill=PD);d.polygon([(12,2),(9,8),(5,19),(9,20),(7,29),(14,29),(14,8)],fill=(104,70,168,255));d.polygon([(13,3),(19,3),(16,9)],fill=K);d.line([(16,9),(16,29)],fill=BR)
    for x,y in((8,26),(13,27),(18,26),(23,27)):d.arc([x-2,y-3,x+2,y+2],180,360,fill=TL)
    d.rectangle([12,15,20,16],fill=BR);d.rectangle([15,14,17,17],fill=PW);out.append(im)
    im,d=new();d.line([(5,30),(19,12)],fill=WD,width=3);d.line([(5,29),(18,12)],fill=WL);d.arc([13,1,30,18],150,480,fill=TM,width=2);d.arc([14,2,29,17],160,330,fill=TL);d.ellipse([18,6,25,13],fill=PL);d.ellipse([19,7,22,10],fill=PW);d.point([(28,3),(12,5),(29,17)],fill=PL);d.line([(9,24),(12,26)],fill=BR);out.append(im)
    return [outline(i,(40,190,170,150)) for i in out]
src,dst=sys.argv[1:3];sh=Image.open(src).convert('RGBA');n=Image.new('RGBA',(512,38*32),(0,0,0,0));n.paste(sh.crop((0,0,512,37*32)),(0,0));L=ic();order=L   # same order as SEASON.items
for i,im in enumerate(order):n.paste(im,(i*32,37*32))
n.save(dst)
p=Image.new('RGBA',(16*32,32),(30,24,40,255))
for i,im in enumerate(L):p.alpha_composite(im,(i*32,0))
p.resize((16*32*4,128),0).save('/tmp/ic.png')
