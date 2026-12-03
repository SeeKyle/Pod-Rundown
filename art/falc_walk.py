# 0.12.640 (Kyle): the Falconer's walk swapped between two differently scaled poses (he squished). A real walk cycle instead: his own idle pose
# with the legs swinging (front/back), a 1px bob; walk-and-shoot does the same from his aiming pose.
import numpy as np
from PIL import Image
S=np.array(Image.open('/home/claude/pod2/art/crawl_falconer_prewalk.png').convert('RGBA'))
FW,FH=240,150
def fr(r,c):return S[r*FH:(r+1)*FH,c*FW:(c+1)*FW].copy()
def gap(a,y0,y1,x0,x1):
    cols=(a[y0:y1,x0:x1,3]>0).sum(0);return x0+int(np.argmin(cols[5:-5]))+5
def walk(base,s,bob):
    a=base;o=np.zeros_like(a);H=a.shape[0]
    ys=np.nonzero(a[...,3].any(1))[0];top,bot=ys[0],ys[-1];hip=top+int((bot-top)*.68)
    xs=np.nonzero(a[hip:bot,:,3].any(0))[0];sp=gap(a,hip+8,bot-2,xs[0],xs[-1]+1)
    for y in range(H):
        if y<hip:
            m=a[y,:,3]>0;o[y][m]=a[y][m]
            continue
        k=(y-hip)/max(1,bot-hip)
        for side in (0,1):   # back leg first, front leg on top
            d=int(round((s if side==0 else -s)*k));xr=range(0,sp) if side==0 else range(sp,FW)
            for x in xr:
                if a[y,x,3]==0:continue
                nx=x+d
                if 0<=nx<FW:o[y,nx]=a[y,x]
    if bob:o=np.roll(o,-bob,axis=0)
    return o
idle=fr(0,0);aim=fr(1,0)
CYC=[(8,0),(0,1),(-8,0),(0,1)]
out=S.copy()
for i,(s,b) in enumerate(CYC):
    out[1*FH:2*FH,i*FW:(i+1)*FW]=walk(idle,s,b)
out[4*FH:5*FH,:]=0
for i,(s,b) in enumerate(CYC):out[4*FH:5*FH,i*FW:(i+1)*FW]=walk(aim,s,b)
Image.fromarray(out).save('/home/claude/pod2/crawl_falconer.png')
import json
A=json.load(open('/home/claude/pod2/crawl_atlas.json'));U=A['units']['falconer'];U['walk']['n']=4;U['walkfire']['n']=4;U['run']=dict(U['walk'])
json.dump(A,open('/home/claude/pod2/crawl_atlas.json','w'),separators=(',',':'));print('ok')
