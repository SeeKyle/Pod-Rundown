from PIL import Image
import numpy as np
S=np.array(Image.open('/home/claude/cdw/crawl_meat.png').convert('RGBA'))
FW,FH=200,176
def fr(row,i):return S[row*FH:(row+1)*FH,i*FW:(i+1)*FW].copy()
def buckle(a):
    r,g,b,al=[a[...,k].astype(int) for k in range(4)]
    m=(al>200)&(r>190)&(g>130)&(g<200)&(b<90)&(abs(r-g)<90);m[:90]=0;m[130:]=0;m[:,:70]=0;m[:,112:]=0
    ys,xs=np.nonzero(m);return (xs.mean(),ys.mean(),len(xs)) if len(xs) else None
if __name__=='__main__':
    for n,row,c in(('idle',4,6),('walk',5,8),('run',6,8),('rng',7,4),('up',8,4),('dn',9,4)):print(n,[tuple(round(v,1) for v in (buckle(fr(row,i)) or (0,0,0))) for i in range(c)])
    im=np.concatenate([fr(6,0),fr(6,1),fr(6,2),fr(7,0),fr(8,0),fr(9,0)],1)
    bg=Image.new('RGBA',(im.shape[1],im.shape[0]),(120,120,140,255));bg.alpha_composite(Image.fromarray(im));bg.crop((0,40,1200,176)).resize((2400,272),0).convert('RGB').save('a.png')
