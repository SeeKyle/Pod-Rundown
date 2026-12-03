"""Crypt Crawl - Quarantine Zone biome art (0.12.593). Builds crawl_bg_qz.png (backdrop layers) and crawl_qz.png (street decals),
and writes the atlas['bg']['qz'] entry + atlas['qz'] decal rects into crawl_atlas.json."""
import json, math, random
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
R=random.Random(7)
D='/home/claude/pod2/'
src=Image.open(D+'crawl_bg.png').convert('RGBA')
A=json.load(open(D+'crawl_atlas.json'))
city=A['bg']['city']
crop=lambda r:src.crop((r[0],r[1],r[0]+r[2],r[1]+r[3]))
sky=crop(city['layers'][0]['r']); far=crop(city['layers'][1]['r']); mid=crop(city['layers'][2]['r']); road=crop(city['layers'][3]['r'])
FONT=ImageFont.load_default()
def txt(d,xy,s,fill):d.text(xy,s,font=FONT,fill=fill)

def warm(img,k=1.0):
    img=img.copy();p=img.load()
    for y in range(img.size[1]):
        for x in range(img.size[0]):
            c=p[x,y]
            if c[3]:g=(c[0]+c[1]+c[2])/3;p[x,y]=(int(min(255,c[0]*(1-k)+(g*1.08+12)*k)),int(min(255,c[1]*(1-k)+(g*.98+6)*k)),int(min(255,c[2]*(1-k)+(g*.86)*k)),c[3])
    return img
sky=warm(sky,.85);road=warm(road,.6)
# ---- far skyline: an orange fire glow along the bottom, smoke columns
far=far.copy()
_px=far.load()
for _y in range(far.size[1]):
    for _x in range(far.size[0]):
        c=_px[_x,_y]
        if c[3]:g=(c[0]+c[1]+c[2])/3;_px[_x,_y]=(int(g*1.08+12),int(g*.98+6),int(g*.86),c[3])
ov=Image.new('RGBA',far.size);od=ImageDraw.Draw(ov)
for y in range(far.size[1]):
    k=max(0,(y-150)/150);od.line([(0,y),(far.size[0],y)],fill=(255,110,40,int(70*k*k)))
far=Image.alpha_composite(far,ov)
sm=Image.new('RGBA',far.size);sd=ImageDraw.Draw(sm)
for cx in (90,300,470):
    for i in range(40):
        y=260-i*6;r=6+i*.9;x=cx+math.sin(i*.35)*8+i*1.5
        sd.ellipse([x-r,y-r*.6,x+r,y+r*.6],fill=(30,26,30,max(0,60-i)))
    sd.ellipse([cx-6,262,cx+6,272],fill=(255,140,40,120))
far=Image.alpha_composite(far,sm)

# ---- mid buildings: 0.12.595 (Kyle) their own buildings, warmer, not the downtown ones
import sys;sys.path.insert(0,D+'art');import make_qz_bldg
mid,QSHOPS,QOPEN=make_qz_bldg.make(mid);md=ImageDraw.Draw(mid)
def vbanner(img,x,y,h,col,word):
    d=ImageDraw.Draw(img);d.rectangle([x,y,x+13,y+h],fill=col);d.rectangle([x,y,x+13,y+2],fill=(30,30,30,255))
    for i,ch in enumerate(word):txt(d,(x+4,y+5+i*10),ch,(20,20,20,255))
    d.polygon([(x,y+h),(x+7,y+h-5),(x+13,y+h)],fill=(0,0,0,0))
vbanner(mid,212,40,108,(232,200,40,255),'QUARANTINE');vbanner(mid,610,40,110,(200,40,40,255),'KEEP OUT')
vbanner(mid,905,70,90,(232,200,40,255),'CDC ZONE')

# ---- the fence on the sidewalk (sp 1): chain link, posts, razor wire, banners, sandbags, a checkpoint and a light tower
FW,FH=544,72;fence=Image.new('RGBA',(FW,FH));fd=ImageDraw.Draw(fence)
base=FH-2
def mesh(d,x0,x1,top,bot,a=75,torn=None):
    s=5
    for x in range(x0-(bot-top),x1,s):
        for y in range(top,bot):
            for xx in (x+(y-top),x+(bot-top)-(y-top)):
                if x0<=xx<x1 and not(torn and torn[0]<=xx<torn[1] and y>torn[2]):
                    fence.putpixel((xx,y),(150,158,166,a))
segs=[(0,136),(136,272),(272,408),(408,544)]
for i,(a,b) in enumerate(segs):
    top=18;torn=(a+40,a+80,top+18) if i==2 else None
    mesh(fd,a,b,top,base,torn=torn)
    if torn:   # the torn flap hanging down
        for k in range(14):fd.line([(torn[0]+k*3,torn[2]),(torn[0]+k*3+6,base)],fill=(150,158,166,90))
    fd.line([(a,top),(b,top)],fill=(170,176,182,255),width=2)
    fd.rectangle([a,top-2,a+3,base],fill=(110,116,124,255));fd.line([(a,top-2),(a,base)],fill=(190,196,202,255))
    for k in range(int((b-a)/9)):   # razor wire coils
        cx=a+4+k*9;fd.ellipse([cx-6,top-14,cx+6,top-1],outline=(176,182,190,200))
        fd.point((cx-3,top-13),fill=(230,235,240,255));fd.point((cx+4,top-3),fill=(230,235,240,255))
# banners on the mesh
def hbanner(x,y,w,col,word,tc=(20,20,20,255)):
    fd.rectangle([x,y,x+w,y+13],fill=col);fd.rectangle([x,y,x+w,y+1],fill=(0,0,0,90));txt(fd,(x+4,y+1),word,tc)
    fd.point((x+1,y+1),fill=(220,220,220,255));fd.point((x+w-1,y+1),fill=(220,220,220,255))
hbanner(10,30,86,(232,200,40,255),'QUARANTINE');hbanner(154,26,74,(200,40,40,255),'KEEP OUT',(250,240,230,255))
hbanner(296,40,40,(235,235,230,255),'CDC')
def biohaz(cx,cy,r,col):
    for a in (90,210,330):
        x=cx+math.cos(math.radians(a))*r*.55;y=cy-math.sin(math.radians(a))*r*.55
        fd.ellipse([x-r*.45,y-r*.45,x+r*.45,y+r*.45],outline=col,width=2)
    fd.ellipse([cx-2,cy-2,cx+2,cy+2],fill=col)
fd.rectangle([346,30,372,56],fill=(232,200,40,255));biohaz(359,43,12,(20,20,20,255))
hbanner(430,34,98,(240,240,236,255),'NO ENTRY',(200,30,30,255))
for x in range(0,FW,10):   # hazard tape along the bottom
    fd.polygon([(x,base-10),(x+5,base-10),(x+9,base-6),(x+4,base-6)],fill=(232,200,40,255))
    fd.polygon([(x+5,base-10),(x+10,base-10),(x+14,base-6),(x+9,base-6)],fill=(20,20,20,255))
for sx in (100,240,500):   # sandbag piles
    for row in range(3):
        for k in range(4-row):
            x=sx+k*10+row*5;y=base-5-row*5;fd.ellipse([x,y,x+10,y+6],fill=(150,128,90,255),outline=(96,80,56,255))
fence.save('/tmp/pt/qz_fence.png')

# ---- ground: the city street, hazard paint on the curb, chalk X marks, drag stains
gnd=road.copy();gd=ImageDraw.Draw(gnd)
for x in range(0,gnd.size[0],12):
    gd.polygon([(x,6),(x+6,6),(x+9,9),(x+3,9)],fill=(214,184,40,255));gd.polygon([(x+6,6),(x+12,6),(x+15,9),(x+9,9)],fill=(26,26,26,255))
for x,y in ((40,26),(180,36)):
    gd.line([(x-4,y-3),(x+4,y+3)],fill=(220,60,60,200),width=1);gd.line([(x-4,y+3),(x+4,y-3)],fill=(220,60,60,200),width=1)
for x in (100,210):
    for k in range(20):gd.point((x+k*2,30+int(math.sin(k*.6)*2)),fill=(110,14,18,200))

# ---- the foreground fence (sp 1.3): big, close, see-through
GW,GH=640,120;fg=Image.new('RGBA',(GW,GH));gd2=ImageDraw.Draw(fg)
def bigmesh(x0,x1,top,bot,a=95):
    s=12
    for x in range(x0-(bot-top),x1,s):
        for y in range(top,bot):
            for xx in (x+(y-top),x+(bot-top)-(y-top)):
                if x0<=xx<x1:
                    fg.putpixel((xx,y),(120,128,136,a))
                    if xx+1<x1:fg.putpixel((xx+1,y),(70,76,84,a))
for a,b in ((0,250),(250,420)):   # two sections, then a gap with just a bent post
    bigmesh(a,b,30,GH)
    gd2.rectangle([a,22,a+7,GH],fill=(70,76,84,235));gd2.line([(a+2,22),(a+2,GH)],fill=(150,156,164,235),width=2)
    gd2.rectangle([a,28,b,32],fill=(96,102,110,220))
    for k in range((b-a)//20):cx=a+10+k*20;gd2.ellipse([cx-13,2,cx+13,30],outline=(150,156,164,200),width=2)
gd2.line([(420,40),(436,GH)],fill=(70,76,84,235),width=8)   # a bent post at the end
gd2.rectangle([40,58,200,82],fill=(232,200,40,200));txt(gd2,(52,64),'QUARANTINE  ZONE',(20,20,20,255))
fg.save('/tmp/pt/qz_fg.png')

# ---- pack the backdrop sheet
parts=[('sky',sky),('far',far),('mid',mid),('road',gnd),('fence',fence),('fg',fg)]
W=max(p.size[0] for _,p in parts);H=sum(p.size[1]+2 for _,p in parts)
sheet=Image.new('RGBA',(W,H));pos={};y=0
for n,p in parts:sheet.alpha_composite(p,(0,y));pos[n]=[0,y,p.size[0],p.size[1]];y+=p.size[1]+2
sheet.save(D+'crawl_bg_qz.png',optimize=True)
L=[dict(l) for l in city['layers']]
for l,n in zip(L,['sky','far','mid','road']):l['r']=pos[n];l['img']='bgqz'
L[2]['shops']=QSHOPS;L[2]['openB']=QOPEN;L[2].pop('lamps',None)
fenceL=dict(r=pos['fence'],y=round(L[3]['y']+6-FH*.75,2),sp=1.0,w=FW*.75,h=FH*.75,tile=FW*.75,img='bgqz')
A['bg']['qz']=dict(fill='#1e1614',top='#0a0606',artTop=city.get('artTop',67),layers=L+[fenceL],fg=dict(r=pos['fg'],w=GW/3,h=GH/3,sp=1.3,period=GW/3+150,img='bgqz'))

# ---- street decals (drawn by code on the road): corpses, guns, casings, trash, debris, barrels
dec=Image.new('RGBA',(400,40));dd=ImageDraw.Draw(dec);rect={}
x=0
def add(n,w,h,f):
    global x
    f(x,0);rect[n]=[x,0,w,h];x+=w+2
def bodybag(x0,y0):dd.rounded_rectangle([x0,y0+3,x0+22,y0+9],3,fill=(22,22,26,255));dd.line([(x0+3,y0+4),(x0+19,y0+4)],fill=(70,70,80,255));dd.rectangle([x0+18,y0+5,x0+19,y0+6],fill=(180,180,180,255))
def soldier(x0,y0):
    dd.ellipse([x0-2,y0+7,x0+26,y0+13],fill=(110,12,16,200))
    dd.rectangle([x0+5,y0+5,x0+19,y0+9],fill=(70,84,52,255));dd.rectangle([x0+19,y0+6,x0+24,y0+8],fill=(48,58,36,255))
    dd.ellipse([x0,y0+4,x0+6,y0+10],fill=(200,160,130,255));dd.ellipse([x0,y0+3,x0+6,y0+7],fill=(60,72,44,255))
    dd.rectangle([x0+8,y0+3,x0+11,y0+5],fill=(70,84,52,255))
def hazsuit(x0,y0):
    dd.ellipse([x0-1,y0+8,x0+24,y0+13],fill=(110,12,16,180))
    dd.rectangle([x0+5,y0+5,x0+20,y0+10],fill=(220,196,50,255));dd.rectangle([x0+20,y0+6,x0+24,y0+9],fill=(30,30,30,255))
    dd.ellipse([x0,y0+4,x0+7,y0+11],fill=(220,196,50,255));dd.rectangle([x0+1,y0+6,x0+5,y0+8],fill=(120,170,190,255))
def civ(x0,y0):
    dd.ellipse([x0-2,y0+7,x0+22,y0+13],fill=(110,12,16,210))
    dd.rectangle([x0+5,y0+5,x0+15,y0+9],fill=(90,60,110,255));dd.rectangle([x0+15,y0+6,x0+21,y0+8],fill=(50,60,90,255))
    dd.ellipse([x0,y0+4,x0+6,y0+10],fill=(190,150,120,255));dd.ellipse([x0,y0+3,x0+6,y0+6],fill=(60,40,26,255))
def rifle(x0,y0):dd.rectangle([x0,y0+8,x0+14,y0+9],fill=(36,36,40,255));dd.rectangle([x0+3,y0+10,x0+5,y0+11],fill=(36,36,40,255));dd.rectangle([x0-3,y0+8,x0,y0+10],fill=(90,64,40,255));dd.rectangle([x0+8,y0+10,x0+9,y0+12],fill=(36,36,40,255))
def pistol(x0,y0):dd.rectangle([x0,y0+9,x0+5,y0+10],fill=(40,40,44,255));dd.rectangle([x0,y0+11,x0+1,y0+12],fill=(40,40,44,255))
def trash(x0,y0):dd.ellipse([x0,y0+3,x0+10,y0+12],fill=(26,28,32,255));dd.ellipse([x0+7,y0+5,x0+16,y0+12],fill=(34,36,40,255));dd.point((x0+3,y0+4),fill=(90,90,100,255))
def debris(x0,y0):
    for k,(a,b,c) in enumerate(((0,7,6),(5,5,5),(9,8,4),(12,6,5))):dd.polygon([(x0+a,y0+12),(x0+a+c/2,y0+b),(x0+a+c,y0+12)],fill=(110-k*8,108-k*8,104-k*8,255))
    dd.line([(x0+2,y0+6),(x0+14,y0+10)],fill=(140,70,40,255))
def barrel(x0,y0):dd.rectangle([x0,y0+2,x0+8,y0+12],fill=(70,90,60,255));dd.rectangle([x0,y0+5,x0+8,y0+5],fill=(40,50,36,255));dd.rectangle([x0,y0+9,x0+8,y0+9],fill=(40,50,36,255));dd.rectangle([x0+1,y0+2,x0+7,y0+3],fill=(20,14,10,255))
def tire(x0,y0):dd.ellipse([x0,y0+6,x0+12,y0+12],fill=(20,20,22,255));dd.ellipse([x0+4,y0+8,x0+8,y0+10],fill=(60,60,64,255))
def cone(x0,y0):dd.polygon([(x0+1,y0+12),(x0+4,y0+3),(x0+7,y0+12)],fill=(240,110,30,255));dd.rectangle([x0+2,y0+7,x0+6,y0+8],fill=(240,240,240,255));dd.rectangle([x0,y0+12,x0+8,y0+12],fill=(200,90,20,255))
def papers(x0,y0):
    for a,b in ((0,9),(5,11),(9,8)):dd.polygon([(x0+a,y0+b),(x0+a+4,y0+b-1),(x0+a+5,y0+b+2),(x0+a+1,y0+b+3)],fill=(214,210,196,255))
def helmet(x0,y0):dd.pieslice([x0,y0+6,x0+8,y0+14],180,360,fill=(64,76,48,255));dd.rectangle([x0,y0+10,x0+8,y0+10],fill=(44,52,32,255))
def gasmask(x0,y0):dd.ellipse([x0,y0+6,x0+7,y0+12],fill=(40,44,40,255));dd.ellipse([x0+1,y0+7,x0+3,y0+9],fill=(140,180,190,255));dd.ellipse([x0+4,y0+7,x0+6,y0+9],fill=(140,180,190,255));dd.rectangle([x0+2,y0+11,x0+5,y0+13],fill=(80,80,80,255))
for n,w,h,f in (('bodybag',23,12,bodybag),('soldier',27,14,soldier),('hazsuit',25,14,hazsuit),('civ',23,14,civ),('rifle',16,13,rifle),('pistol',6,13,pistol),
                ('trash',17,13,trash),('debris',17,13,debris),('barrel',9,13,barrel),('tire',13,13,tire),('cone',9,13,cone),('papers',15,13,papers),('helmet',9,13,helmet),('gasmask',8,14,gasmask)):
    add(n,w,h,f)
dec=dec.crop((0,0,x,16));dec.save(D+'crawl_qz.png',optimize=True)
A['qz']=rect
json.dump(A,open(D+'crawl_atlas.json','w'),separators=(',',':'))
print('ok',pos,rect)
