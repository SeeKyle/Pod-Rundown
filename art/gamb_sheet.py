# 0.12.628 (Kyle) the GAMBLER: CraftPix free "City Trader" NPC 1 (hooded trenchcoat guy). The pack only has idles/talk/approval,
# so: idle = Idle, coin flick = Dialogue pointing, slot machine = Dialogue coat-open (pulls it out of his coat), coin flip = Idle_2 arm up,
# walk/run = his idle with the coat hem swaying and feet shuffling; hurt and a falling death are built from his idle.
from PIL import Image, ImageEnhance
import numpy as np, json
S='/home/claude/pod2/art/gambler/Trader_1/'
X0,Y0,FW,FH=0,32,150,96;AX,AY=60,95;PX=2
def strip(n):im=Image.open(S+n+'.png').convert('RGBA');return [im.crop((j*128,0,j*128+128,128)) for j in range(im.width//128)]
idle=strip('Idle');id2=strip('Idle_2');dia=strip('Dialogue')
def fr(im,dy=0,dx=0):
    f=Image.new('RGBA',(FW,FH));c=im.crop((0,Y0,128,Y0+FH));f.paste(c,(PX+dx,dy),c);return f
def walkf(im,p):
    a=np.array(im);o=np.zeros_like(a);H=a.shape[0]
    sway=1.6*np.sin(p);fa=round(2.6*np.sin(p));bob=int(round(abs(np.cos(p))))
    for y in range(H):
        row=a[y]
        if y<100:o[y-bob if y-bob>=0 else 0]=np.where(row[...,3:4]>0,row,o[y-bob if y-bob>=0 else 0]);continue
        if y<120:
            d=int(round(sway*(y-100)/20));o[y-bob]=np.roll(row,d,axis=0)
        else:
            for x in range(128):
                if row[x,3]==0:continue
                d=fa if x<57 else -fa;nx=x+d
                if 0<=nx<128:o[y,nx]=row[x]
    return Image.fromarray(o)
import math
walk=[fr(walkf(idle[i%6],i/6*2*math.pi)) for i in range(6)]
def tint(im,col,amt):
    a=np.array(im).astype(float);a[...,:3]=a[...,:3]*(1-amt)+np.array(col)*amt;return Image.fromarray(a.clip(0,255).astype('uint8'))
base=fr(idle[0])
def fall(im,ang,dark):
    big=Image.new('RGBA',(FW*2,FH*2));big.alpha_composite(im,(FW//2,FH//2))
    r=big.rotate(ang,center=(FW//2+AX,FH//2+AY),resample=Image.NEAREST);r=Image.merge('RGBA',(*ImageEnhance.Brightness(r.convert('RGB')).enhance(dark).split(),r.split()[3]))
    import math as _m;lift=int(round(9*abs(_m.sin(_m.radians(ang)))));out=r.crop((FW//2,FH//2+lift,FW//2+FW,FH//2+FH+lift));return out
hurt=[tint(base,(255,80,80),.22),fr(idle[0],1,0)]
death=[fall(base,-25,.95),fall(base,-60,.85),fall(base,-88,.72)]
melee=[fr(id2[i]) for i in [2,3,4,5]]
ranged=[fr(dia[i]) for i in [2,3,1]]
cast=[fr(dia[i]) for i in [6,7,8,9,10,11]]
flip=[fr(id2[i]) for i in [1,2,3,4,3]]
ROWS=[('idle',[fr(f) for f in idle]),('walk',walk),('run',walk),('melee',melee),('ranged',ranged),('cast',cast),('summon',flip),('hurt',hurt),('death',death)]
W=FW*6;sheet=Image.new('RGBA',(W,FH*len(ROWS)));at={}
for ri,(nm,frs) in enumerate(ROWS):
    for i,f in enumerate(frs):sheet.alpha_composite(f,(i*FW,ri*FH))
    at[nm]={'fw':FW,'fh':FH,'n':len(frs),'ax':AX,'ay':AY,'x':0,'y':ri*FH,'img':'gambler','pre':0.5,'art':1,'faceR':1}
at['death']['fall']=0;at['idle']['pk']=1.65;at['idle']['ph']=50
sheet.save('/home/claude/pod2/crawl_gambler.png')
A=json.load(open('/home/claude/pod2/crawl_atlas.json'));A['units']['gambler']=at;json.dump(A,open('/home/claude/pod2/crawl_atlas.json','w'),separators=(',',':'))
print('ok',sheet.size)
