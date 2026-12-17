# Odessa_Graves: recolor of Kyle's sword-fighter sheets into her own look:
# deep purple robe, bone-white sash with crimson beads, deep brown skin, black hair with a purple sheen,
# dark wood scabbard, bone-wrapped hilt, white face-paint dots under the eyes, a teal spirit glow in the eyes.
from PIL import Image
import glob,os
MAP={
 (36,34,52):(54,26,66),(58,63,94):(92,46,112),(27,36,71):(70,32,88),(20,18,29):(24,12,30),  # robe / hair shades -> deep purples
 (6,6,8):(10,6,12),
 (189,106,98):(112,64,46),(233,181,163):(150,96,66),(186,117,106):(120,70,50),(125,56,51):(80,42,30),  # skin -> deep brown
 (240,181,65):(222,212,186),(207,117,43):(52,150,70),(255,137,51):(120,226,110),   # sash gold -> bone, orange -> crimson beads
 (47,87,83):(74,44,28),   # green scabbard -> dark wood
 (173,47,69):(214,204,178),(171,81,48):(60,140,64),  # red hilt wrap -> bone wrap; brown accents -> crimson
 (59,32,39):(40,20,30),(179,185,209):(168,206,178),(227,230,255):(214,255,224),
}
def head_rows(im,x0,w):
    # rows of the head: from the top of the figure down to where the robe starts widening (first row with robe-mid pixels)
    top=None
    for y in range(im.height):
        for x in range(x0,x0+w):
            if im.getpixel((x,y))[3]>0:top=y;break
        if top is not None:break
    return top
def proc(path,out):
    im=Image.open(path).convert('RGBA');px=im.load();W,H=im.size
    orig=im.copy();op=orig.load()
    for y in range(H):
        for x in range(W):
            p=px[x,y]
            if p[3]==0:continue
            k=p[:3]
            if k in MAP:px[x,y]=MAP[k]+(p[3],)
    # face paint + eye glow: eye pixels are the dark-brown (171,81,48) or (125,56,51) pixels that sit on face skin in the head area
    fw=128
    for f in range(W//fw):
        x0=f*fw;top=head_rows(orig,x0,fw)
        if top is None:continue
        for y in range(top,min(H,top+24)):
            for x in range(x0,x0+fw):
                p=op[x,y]
                if p[:3] in ((171,81,48),(125,56,51)) and p[3]>0:
                    # eye: teal glint
                    px[x,y]=(120,255,110,255)
                    for dy in (2,):
                        q=op[x,y+dy] if y+dy<H else (0,0,0,0)
                        if q[:3] in ((233,181,163),(189,106,98)):px[x,y+dy]=(236,232,220,255)
    im.save(out)
for f in sorted(glob.glob('orig_*.png')):
    proc(f,f.replace('orig_','odessa_'))
print('ok')

# ---- bone-charm necklace, placed per frame on the neck/chest skin so it follows every pose ----
SK={(189,106,98),(233,181,163),(186,117,106)}
BONE=(226,216,190,255);BONE2=(160,148,122,255);GLOW=(120,255,110,255)
def skin_comps(orig,x0):
    px=orig.load();W,H=orig.size;seen=set();out=[]
    tops=[y for y in range(H) if any(px[x,y][3]>0 for x in range(x0,x0+128))]
    if not tops:return None,[]
    top=tops[0]
    for y in range(H):
        for x in range(x0,x0+128):
            if (x,y) in seen or px[x,y][3]==0 or px[x,y][:3] not in SK:continue
            st=[(x,y)];seen.add((x,y));pts=[]
            while st:
                a,b=st.pop();pts.append((a,b))
                for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
                    c=(a+dx,b+dy)
                    if c in seen or not(x0<=c[0]<x0+128 and 0<=c[1]<H):continue
                    if px[c][3]>0 and px[c][:3] in SK:seen.add(c);st.append(c)
            out.append(pts)
    return top,out
def necklace(name):
    orig=Image.open(f'orig_{name}.png').convert('RGBA');im=Image.open(f'odessa_{name}.png').convert('RGBA');px=im.load();op=orig.load()
    for f in range(im.width//128):
        x0=f*128;top,cs=skin_comps(orig,x0)
        if top is None:continue
        neck=[c for c in cs if len(c)>=8 and 19<=min(p[1] for p in c)-top<=23 and max(p[1] for p in c)-top<=40]
        if not neck:continue   # neck hidden (arm across it, or lying down): no necklace showing
        c=max(neck,key=len);ys=[p[1] for p in c];y0=min(ys);xs=[p[0] for p in c if p[1]==y0+2] or [p[0] for p in c]
        r=y0+2;xa,xb=min(xs)-1,max(xs)+1
        for x in range(xa,xb+1):
            if op[x,r][3]>0:px[x,r]=BONE if (x-xa)%2==0 else BONE2
        wide=(xb-xa)>=6
        cx=(xa+xb)//2 if wide else xb-1
        for dx,dy,col in((0,1,BONE),(-1,2,BONE),(0,2,GLOW),(1,2,BONE),(0,3,BONE2)):
            x,y=cx+dx,r+dy
            if op[x,y][3]>0:px[x,y]=col
    im.save(f'odessa_{name}.png')
for n in ['Idle','Walk','Run','Attack','Guard','Hurt','Dead']:necklace(n)
print('necklace ok')
