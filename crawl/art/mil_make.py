import sys,random
from PIL import Image, ImageDraw
from collections import Counter
R=random.Random(3)
def offs(im,p):
    w,h=im.size;px=im.load();cx=Counter();cy=Counter()
    for y in range(0,h,3):
        for x in range(1,w):
            if px[x,y]!=px[x-1,y]:cx[x%p]+=1
    for x in range(0,w,3):
        for y in range(1,h):
            if px[x,y]!=px[x,y-1]:cy[y%p]+=1
    return cx.most_common(1)[0][0],cy.most_common(1)[0][0]
def native(path,p,bgcols,flip=False):
    im=Image.open(path).convert('RGBA');ox,oy=offs(im.convert('RGB'),p)
    w=(im.size[0]-ox)//p;h=(im.size[1]-oy)//p
    out=Image.new('RGBA',(w,h));src=im.load();o=out.load()
    for y in range(h):
        for x in range(w):
            c=src[ox+x*p+p//2,oy+y*p+p//2]
            o[x,y]=(0,0,0,0) if (c[3]<128 or c[:3] in bgcols) else (c[0],c[1],c[2],255)
    if flip:out=out.transpose(Image.FLIP_LEFT_RIGHT)
    return out
def drop_shadow(im,sh):
    w,h=im.size;px=im.load();from collections import deque
    q=deque((x,y) for x in range(w) for y in range(h) if px[x,y][3]==0)
    seen=set(q)
    while q:
        x,y=q.popleft()
        for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):
            a,b=x+dx,y+dy
            if 0<=a<w and 0<=b<h and (a,b) not in seen:
                c=px[a,b]
                if c[3] and abs(c[0]-sh[0])+abs(c[1]-sh[1])+abs(c[2]-sh[2])<10:
                    px[a,b]=(0,0,0,0);seen.add((a,b));q.append((a,b))
    return im
def trim(im):return im.crop(im.getbbox())
def bloody(im,n,seed):
    r=random.Random(seed);px=im.load();w,h=im.size
    for i in range(n):
        x0=r.randrange(4,w-4);y0=r.randrange(int(h*.25),int(h*.8))
        for k in range(r.randrange(4,12)):
            x=x0+r.randrange(-3,4);y=y0+r.randrange(-2,3)+(k//3)
            if 0<=x<w and 0<=y<h and px[x,y][3]:px[x,y]=r.choice([(120,12,16,255),(150,20,24,255),(90,8,12,255)])
        for k in range(r.randrange(2,7)):   # drips
            if 0<=y0+k<h and px[x0,y0+k][3]:px[x0,y0+k]=(110,10,14,255)
    # grime: darken randomly
    for y in range(h):
        for x in range(w):
            c=px[x,y]
            if c[3] and r.random()<.12:px[x,y]=(int(c[0]*.75),int(c[1]*.72),int(c[2]*.7),255)
    return im
hum=trim(drop_shadow(native('/tmp/mil/hum.png',5,[(255,255,255),(0,0,0)]),(41,40,51)))
mrap=trim(drop_shadow(native('/tmp/mil/mrap.png',4,[(255,255,255)],flip=True),(41,40,51)))
tank=native('/tmp/mil/tank.png',1200/64 if False else 19,[(255,255,255),(219,36,117)])
tank=trim(tank);tank=tank.resize((tank.size[0]*2,tank.size[1]*2),Image.NEAREST)
for i,im in enumerate((hum,mrap,tank)):bloody(im,14 if i<2 else 10,i+1)
for n,im in (('hum',hum),('mrap',mrap),('tank',tank)):
    im.save('/tmp/mil/n_'+n+'.png');im.resize((im.size[0]*4,im.size[1]*4),Image.NEAREST).save('/tmp/mil/z_'+n+'.png');print(n,im.size)
