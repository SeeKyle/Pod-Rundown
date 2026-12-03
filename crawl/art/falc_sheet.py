# 0.12.615 (Kyle) Falconer + falcon sprite sheets, built from the cut frames (rows rescaled to one size, feet lined up)
from PIL import Image, ImageEnhance
import numpy as np, json
SRC='/tmp/falc/'
SC={'A':1.0,'B':134/79,'C':134/93}
FW,FH,AX,AY=240,150,100,148
def load(k):
    im=Image.open(SRC+k+'.png').convert('RGBA');s=SC.get(k[0],1)
    if s!=1:im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
    a=np.array(im)[...,3];a=(a>110).astype('uint8')*255;arr=np.array(im);arr[...,3]=a;return Image.fromarray(arr)
def feetx(im):
    a=np.array(im)[...,3]>0;h=a.shape[0];ys,xs=np.nonzero(a[int(h*.72):]);return xs.mean() if len(xs) else im.width/2
def frame(k,dy=0,sq=1.0):
    im=load(k)
    if sq!=1.0:im=im.resize((im.width,round(im.height*sq)),Image.LANCZOS)
    f=Image.new('RGBA',(FW,FH));fx=feetx(im);x=round(AX-fx);y=AY-im.height+dy
    f.alpha_composite(im,(max(0,min(FW-im.width,x)),max(0,y)));return f
ROWS=[('idle',[frame('A1'),frame('A1',0,.985),frame('A1'),frame('A1',0,1.0)]),
      ('walk',[frame('A2'),frame('C2'),frame('A2',-1),frame('C2',-1)]),
      ('run',[frame('A3'),frame('B3'),frame('C3')]),
      ('ranged',[frame('C4'),frame('A2'),frame('B4')]),
      ('walkfire',[frame('A2'),frame('C2')]),
      ('cast',[frame('A5'),frame('C5'),frame('B5')]),
      ('melee',[frame('A2'),frame('A4')]),
      ('hurt',[frame('A6'),frame('B6')]),
      ('death',[frame('C6'),frame('B7'),frame('C7')])]
W=FW*max(len(r[1]) for r in ROWS);sheet=Image.new('RGBA',(W,FH*len(ROWS)))
atlas={}
for ri,(nm,fr) in enumerate(ROWS):
    for i,f in enumerate(fr):sheet.alpha_composite(f,(i*FW,ri*FH))
    atlas[nm]={'fw':FW,'fh':FH,'n':len(fr),'ax':AX,'ay':AY,'x':0,'y':ri*FH,'img':'falconer','pre':0.93,'art':1,'faceR':1}
atlas['death']['fall']=0
sheet.save('/home/claude/pod2/crawl_falconer.png')
# falcon: 6 flying, 1 swoop, 3 new death frames (tumbling down, wings folding)
BW,BH,BX,BY=120,100,60,92
def bird(k):
    im=Image.open(SRC+k+'.png').convert('RGBA');a=np.array(im);a[...,3]=(a[...,3]>110)*255;return Image.fromarray(a)
def bframe(im,rot=0,dark=1.0,alpha=1.0):
    if rot:im=im.rotate(rot,expand=True,resample=Image.BICUBIC)
    if dark!=1.0:
        rgb=ImageEnhance.Brightness(im.convert('RGB')).enhance(dark);a=im.split()[3];im=Image.merge('RGBA',(*rgb.split(),a))
    if alpha!=1.0:
        r,g,b,a=im.split();a=a.point(lambda v:int(v*alpha));im=Image.merge('RGBA',(r,g,b,a))
    if im.width>BW or im.height>BH:
        s=min(BW/im.width,BH/im.height);im=im.resize((int(im.width*s),int(im.height*s)),Image.LANCZOS)
    f=Image.new('RGBA',(BW,BH));f.alpha_composite(im,((BW-im.width)//2,BY-im.height));return f
fly=[bframe(bird(k)) for k in ['F1','F2','F3','F4','F5','F6']]
sw=[bframe(bird('F7'))]
d0=bird('F7')
dth=[bframe(d0,rot=-60,dark=.85),bframe(d0,rot=-130,dark=.7),bframe(d0.resize((d0.width,max(8,d0.height//2)),Image.LANCZOS),rot=-180,dark=.55)]
rows=[('fly',fly),('swoop',sw),('death',dth)]
bs=Image.new('RGBA',(BW*6,BH*3))
fat={}
for ri,(nm,fr) in enumerate(rows):
    for i,f in enumerate(fr):bs.alpha_composite(f,(i*BW,ri*BH))
    fat[nm]={'fw':BW,'fh':BH,'n':len(fr),'ax':BX,'ay':BY,'x':0,'y':ri*BH,'img':'falcon','pre':0.69,'art':1,'faceR':1}
bs.save('/home/claude/pod2/crawl_falcon.png')
A=json.load(open('/home/claude/pod2/crawl_atlas.json'))
A['units']['falconer']=atlas;A['units']['falcon']=fat
json.dump(A,open('/home/claude/pod2/crawl_atlas.json','w'),separators=(',',':'))
print('ok',sheet.size,bs.size)
