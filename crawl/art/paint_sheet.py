# 0.12.616 (Kyle) the Painter's sheet: idle, walk/run, brush sweep (attack), paint flick (summon), plus a hurt and a falling death built from her idle
from PIL import Image, ImageEnhance
import numpy as np, json
S='/tmp/paint/';FW,FH,AX,AY=200,140,60,138
def load(k):
    im=np.array(Image.open(S+k+'.png').convert('RGBA')).astype(int)
    sat=im[...,:3].max(-1)-im[...,:3].min(-1)
    g=(sat<20)&(im[...,3]>0)
    for y in range(im.shape[0]):   # long grey runs = leftover grid line
        run=0
        for x in range(im.shape[1]+1):
            if x<im.shape[1] and g[y,x]:run+=1
            else:
                if run>=22:im[y,x-run:x,3]=0
                run=0
    o=Image.fromarray(im.astype('uint8'));bb=o.getbbox();return o.crop(bb)
def feetx(im):
    a=np.array(im)[...,3]>0;h=a.shape[0];sub=a[int(h*.75):,:min(a.shape[1],105)];ys,xs=np.nonzero(sub);return xs.mean() if len(xs) else im.width/2
def frame(im,dy=0):
    f=Image.new('RGBA',(FW,FH));x=round(AX-feetx(im));f.alpha_composite(im,(max(0,min(FW-im.width,x)),max(0,AY-im.height+dy)));return f
idle=[frame(load(f'idle{i}')) for i in range(4)]
run=[frame(load(f'run{i}')) for i in range(8)]
atk=[frame(load(f'atk{i}')) for i in range(4)]
air=[frame(load(f'air{i}')) for i in range(4)]
base=load('idle0')
def tint(im,col,amt):
    a=np.array(im).astype(float);a[...,:3]=a[...,:3]*(1-amt)+np.array(col)*amt;return Image.fromarray(a.clip(0,255).astype('uint8'))
hurt=[frame(tint(base,(255,90,90),.35)),frame(base,1)]
def fall(im,ang,dark):
    r=im.rotate(ang,expand=True,resample=Image.BICUBIC);r=Image.merge('RGBA',(*ImageEnhance.Brightness(r.convert('RGB')).enhance(dark).split(),r.split()[3]));return r
death=[frame(fall(base,-25,.95)),frame(fall(base,-60,.85)),frame(fall(base,-88,.75))]
ROWS=[('idle',idle),('walk',run),('run',run),('melee',atk),('ranged',atk),('cast',air),('summon',air),('hurt',hurt),('death',death)]
W=FW*8;sheet=Image.new('RGBA',(W,FH*len(ROWS)));at={}
for ri,(nm,fr) in enumerate(ROWS):
    for i,f in enumerate(fr):sheet.alpha_composite(f,(i*FW,ri*FH))
    at[nm]={'fw':FW,'fh':FH,'n':len(fr),'ax':AX,'ay':AY,'x':0,'y':ri*FH,'img':'painter','pre':0.68,'art':1,'faceR':1}
at['death']['fall']=0
sheet.save('/home/claude/pod2/crawl_painter.png')
A=json.load(open('/home/claude/pod2/crawl_atlas.json'));A['units']['painter']=at;json.dump(A,open('/home/claude/pod2/crawl_atlas.json','w'),separators=(',',':'))
print('ok',sheet.size)
