# 0.12.615 (Kyle) Falconer: cut the figures out of his reference sheet (grid lines painted out, then cut on distance from the dark background)
from PIL import Image
import numpy as np
from scipy import ndimage
import os
im=np.array(Image.open('falconer_ref.png').convert('RGB')).astype(int)
H,W,_=im.shape
L=im.mean(-1)
def peaks(v,lo,hi):
    out=[]
    for i in range(lo,hi):
        nb=(v[max(0,i-5):i-2].mean()+v[i+3:i+6].mean())/2
        if v[i]-nb>4:out.append(i)
    return out
gx=peaks(np.median(L[60:700,:],axis=0),100,1268);gy=peaks(np.median(L[:,100:1270],axis=1),40,715)
img=im.copy()
def fill_cols(xs):
    xs=sorted(set(xs));
    for x in xs:
        l=x-1
        while l in xs:l-=1
        r=x+1
        while r in xs:r+=1
        l=max(0,l-1);r=min(W-1,r+1)
        col=im[:,x];nz=(col.max(-1)-col.min(-1)<=9)&(col.max(-1)<0x48);img[nz,x]=((im[:,l]+im[:,r])//2)[nz]
def fill_rows(ys):
    ys=sorted(set(ys))
    for y in ys:
        u=y-1
        while u in ys:u-=1
        d=y+1
        while d in ys:d+=1
        u=max(0,u-1);d=min(H-1,d+1)
        row=img[y,:];nz=(row.max(-1)-row.min(-1)<=9)&(row.max(-1)<0x48);img[y,nz]=((img[u,:]+img[d,:])//2)[nz]
fill_cols(gx);fill_rows(gy)
bg=np.array([14,18,21])
dist=np.sqrt(((img-bg)**2).sum(-1))
os.makedirs('/tmp/falc',exist_ok=True)
def cut(name,x0,y0,x1,y1,th=11):
    m=dist[y0:y1,x0:x1]>th
    m=ndimage.binary_opening(m,iterations=1)
    m=ndimage.binary_closing(m,iterations=2);m=ndimage.binary_fill_holes(m)
    lab,n=ndimage.label(m)
    if n==0:return None
    sz=ndimage.sum(m,lab,range(1,n+1));big=max(sz);keep=np.zeros_like(m)
    for i,s in enumerate(sz):
        if s>=max(25,big*.05):keep|=lab==i+1
    rgba=np.zeros((y1-y0,x1-x0,4),np.uint8);rgba[...,:3]=np.clip(img[y0:y1,x0:x1],0,255);rgba[...,3]=keep*255
    ys,xs=np.nonzero(keep);bb=(xs.min(),ys.min(),xs.max()+1,ys.max()+1)
    o=Image.fromarray(rgba).crop(bb);o.save(f'/tmp/falc/{name}.png');return o.size
F={'A1':(118,62,215,205),'A2':(222,62,345,205),'A3':(385,62,520,205),'A4':(560,62,680,205),'A5':(740,62,880,190),'A6':(920,70,1010,190),
   'B2':(228,188,318,272),'B3':(388,188,515,272),'B4':(560,188,680,272),'B5':(735,188,890,272),'B6':(925,188,1050,272),'B7':(1090,215,1240,272),
   'C1':(122,268,215,365),'C2':(225,268,320,365),'C3':(388,268,515,365),'C4':(560,268,680,365),'C5':(735,277,880,365),'C6':(925,280,1050,365),'C7':(1090,300,1240,365),
   'F1':(215,390,330,490),'F2':(380,390,480,490),'F3':(555,390,660,490),'F4':(730,385,830,490),'F5':(915,395,1040,490),'F6':(1110,380,1225,485),'F7':(925,495,1015,560),'F8':(1115,575,1230,675)}
if __name__=='__main__':
    print('grid cols',gx[:30],'rows',gy[:30])
    for k,v in F.items():print(k,cut(k,*v))
