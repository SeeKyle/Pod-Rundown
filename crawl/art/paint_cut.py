# 0.12.616 (Kyle) the Painter: cut her frames from the free sprite sheet (flat grey background, black grid)
from PIL import Image
import numpy as np
from scipy import ndimage
import os
im=np.array(Image.open('painter_ref.png').convert('RGB')).astype(int)
H,W,_=im.shape;bg=np.array([185,185,185]);dist=np.sqrt(((im-bg)**2).sum(-1))
L=im.mean(-1)
grid=np.zeros((H,W),bool)
sat=im.max(-1)-im.min(-1)
for x in [99,100,199,200,299,300,399,400,499,500,599,600,699,700]:
    for xx in (x-1,x,x+1):grid[:,xx]|=(sat[:,xx]<18)&(L[:,xx]<170)
for y in [131,132,399,400,499,500,599,600,699,700]:
    for yy in (y-1,y,y+1):grid[yy,:]|=(sat[yy,:]<18)&(L[yy,:]<170)
# a row line around y~270 between jump and run (broken by figures)
for y in range(255,300):
    if ((sat[y,:]<18)&(L[y,:]<170)).mean()>.3:
        for yy in (y-1,y,y+1):grid[yy,:]|=(sat[yy,:]<18)&(L[yy,:]<170)
fgm=(dist>28)&~grid
os.makedirs('/tmp/paint',exist_ok=True)
def cut(name,x0,y0,x1,y1):
    m=fgm[y0:y1,x0:x1].copy()
    lab,n=ndimage.label(m);sz=ndimage.sum(m,lab,range(1,n+1)) if n else []
    keep=np.zeros_like(m)
    sub=im[y0:y1,x0:x1]
    for i,s in enumerate(sz):
        c=lab==i+1
        if s<12:continue
        col=sub[c];sat=(col.max(-1)-col.min(-1)).mean();dark=(col.mean(-1)<70).mean()
        if sat<30 and s<700:continue   # label text / grid scraps
        ys_,xs_=np.nonzero(c)
        if ys_.max()-ys_.min()<=3 or xs_.max()-xs_.min()<=3:continue   # thin lines
        keep|=c
    rgba=np.zeros((y1-y0,x1-x0,4),np.uint8);rgba[...,:3]=sub;rgba[...,3]=keep*255
    ys,xs=np.nonzero(keep);
    if not len(xs):return None
    o=Image.fromarray(rgba).crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1));o.save(f'/tmp/paint/{name}.png');return (o.size,xs.min()+x0,ys.max()+y0)
F={}
for i in range(4):F[f'idle{i}']=(i*100+2,25,i*100+98,130)
for i in range(5):F[f'jump{i}']=(i*100+2,160,i*100+98,270)
for i in range(8):F[f'run{i}']=(i*100+2,300,i*100+98,398)
for i in range(4):F[f'atk{i}']=(i*200+2,440,i*200+198,598)
for i in range(4):F[f'air{i}']=(i*200+2,620,i*200+198,780)
if __name__=='__main__':
    for k,v in F.items():print(k,cut(k,*v))
