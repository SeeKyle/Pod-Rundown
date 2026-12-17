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
