# The ghost ship for The Ghost Broadside set: original pixel art, one pixel = one world pixel
from PIL import Image, ImageDraw
import random,sys
random.seed(7);W,H=150,112;im=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(im)
K=(3,22,28,255);H1=(12,58,64,255);H2=(18,84,88,255);H3=(30,116,114,255);HL=(64,176,164,255);S1=(58,150,142,255);S2=(104,206,190,255);S3=(168,240,224,255);M=(16,52,56,255);G=(190,255,240,255)
# hull
hull=[(14,66),(22,70),(118,70),(134,62),(128,76),(118,88),(108,92),(34,92),(24,86),(16,76)]
d.polygon(hull,fill=H1)
d.polygon([(16,72),(130,72),(127,77),(17,77)],fill=H2);d.polygon([(18,79),(126,79),(122,83),(21,83)],fill=H2)
d.line([(15,71),(131,71)],fill=HL);d.line([(18,78),(127,78)],fill=K);d.line([(22,84),(121,84)],fill=K);d.line([(28,89),(113,89)],fill=K)
# stern castle
d.polygon([(8,48),(34,50),(34,70),(14,70)],fill=H2);d.line([(8,48),(34,50)],fill=HL);d.line([(9,53),(34,55)],fill=K);d.line([(11,61),(34,62)],fill=K)
for x in(13,20,27):d.rectangle([x,56,x+3,59],fill=G)
d.rectangle([5,42,7,49],fill=M);d.rectangle([4,38,8,42],fill=G)      # stern lantern
# bow + bowsprit + figurehead
d.polygon([(112,64),(134,60),(130,70),(112,70)],fill=H3);d.line([(130,61),(148,46)],fill=M,width=2);d.rectangle([132,64,136,68],fill=S2);d.point([(135,65)],fill=K)
# gun ports
for i in range(7):
    x=36+i*12;d.rectangle([x,73,x+5,76],fill=K);d.rectangle([x+1,74,x+6,75],fill=HL)
# rail
for x in range(36,112,5):d.line([(x,66),(x,70)],fill=H3)
d.line([(34,65),(113,65)],fill=HL)
# masts
def mast(x,t):d.rectangle([x,t,x+2,69],fill=M);d.line([(x,t),(x,69)],fill=H3)
mast(38,16);mast(70,4);mast(98,20)
def sail(x0,y0,x1,y1,bulge):
    for y in range(y0,y1+1):
        k=(y-y0)/(y1-y0);b=int(bulge*(1-(2*k-1)**2));tear=random.randint(0,4) if k>.8 else random.choice((0,0,0,1))
        for x in range(x0+b//3+(tear if k>.8 else 0),x1+b-tear+1):
            u=(x-x0-b//3)/(x1-x0+1);c=S1 if u<.25 else S2 if u<.8 else S3
            if k>.86 and random.random()<.45:continue
            im.putpixel((min(W-1,x),y),c)
        if int(k*10)%4==0 and y%3==0:
            pass
    d.line([(x0-2,y0-1),(x1+2,y0-1)],fill=M,width=2)
sail(28,20,52,34,5);sail(25,38,55,58,7)
sail(60,9,84,24,5);sail(57,28,88,56,8)
sail(90,24,109,36,4);sail(88,40,112,58,6)
# rips
for (x,y,l) in((40,44,9),(47,24,6),(66,34,12),(80,42,9),(72,13,6),(98,46,7),(103,28,5)):
    for i in range(l):
        for q in range(1+(i%3==0)):im.putpixel((x+i//3+q,y+i),(0,0,0,0))
# skull on the main sail
sk=["..#####..",".#######.","#########","##..#..##","##..#..##","####.####",".#######.","..#.#.#..","..#.#.#.."]
for j,r in enumerate(sk):
    for i,c in enumerate(r):
        if c=='#':im.putpixel((69+i,33+j),H1)
# rigging, crow's nest, flag
for a,b in(((38,17),(16,49)),((71,5),(39,17)),((71,5),(99,21)),((99,21),(146,47)),((38,30),(26,66)),((72,30),(54,66)),((100,34),(112,66))):d.line([a,b],fill=(30,96,98,255))
d.rectangle([66,2,76,4],fill=H3)
for i in range(13):im.putpixel((73+i,int(-0+1+(i%5>2)))if False else (57-i+13,1+(i%6>2)),S3)
# outline
p=im.load();o=im.copy();q=o.load()
for y in range(H):
    for x in range(W):
        if p[x,y][3]==0 and any(0<=x+a<W and 0<=y+b<H and p[x+a,y+b][3] for a,b in((1,0),(-1,0),(0,1),(0,-1))):q[x,y]=K
# it fades into mist at the waterline
for y in range(84,H):
    for x in range(W):
        if q[x,y][3] and random.random()<(y-84)/10:q[x,y]=(0,0,0,0)
o.save(sys.argv[1]);b=Image.new('RGBA',(W,H),(10,20,34,255));b.alpha_composite(o);b.resize((W*5,H*5),0).save('/tmp/ship.png')
