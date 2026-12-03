# 0.12.668 Kid Mode bat v2, from Kyle's clean cut-out of his son's drawing (transparent background).
# The yellow was just unfilled paper: the body becomes a bat shade, the marker lines stay dark. Built at 3x the normal bat sheet
# (156x102 frames) and drawn at 1/3 scale, so it's the same size in game but keeps the drawing's detail.
import numpy as np
from PIL import Image
from scipy import ndimage as nd
im=np.asarray(Image.open('/home/claude/pod2/art/kid_bat_src.png').convert('RGBA')).astype(float)
V=im[...,:3].max(-1);S=V-im[...,:3].min(-1);A=(im[...,3]>128)&~((V>215)&(S<40))
ink=A&(V<125)
lab,n=nd.label(A);sizes=nd.sum(A,lab,range(1,n+1));big=np.argmax(sizes)+1;A=A&(lab==big)|ink&nd.binary_dilation(lab==big,iterations=40)   # drop specks off the edge
ys,xs=np.where(A);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
fill=np.array([108,84,122.]);line=np.array([20,14,26.])
# a soft shade so it isn't flat: a touch lighter in the middle (the face and belly), darker toward the wing tips
H,W=y1-y0,x1-x0;yy,xx=np.mgrid[0:H,0:W];cx,cy=W/2,H*.45;d=np.sqrt(((xx-cx)/(W/2))**2+((yy-cy)/(H/2))**2)
shade=(1.18-.38*np.clip(d,0,1))[...,None]
out=np.zeros((H,W,4));Asub=A[y0:y1,x0:x1];Isub=nd.binary_dilation(ink[y0:y1,x0:x1],iterations=2)
out[Asub,:3]=(fill*shade)[Asub];out[Asub,3]=255;out[Isub]=[*line,255]
# eyes: a little glint so the face reads
BIG=Image.fromarray(np.clip(out,0,255).astype(np.uint8))
R=3;FW,FH=52*R,34*R;sheet=Image.new('RGBA',(FW*4,FH*4),(0,0,0,0))
def fit(h,w):return BIG.resize((w,h),Image.LANCZOS)
def paste(img,col,row,dy=0):sheet.alpha_composite(img,(col*FW+(FW-img.width)//2,row*FH+(FH-img.height)//2+dy))
for i,(h,w) in enumerate([(100,118),(88,122),(74,126),(88,122)]):paste(fit(h,w),i,0)
paste(fit(92,120).rotate(-18,resample=Image.BICUBIC,expand=False),0,1)
paste(fit(100,118),0,2)
paste(fit(96,116).rotate(180,resample=Image.BICUBIC),0,3)
a=np.asarray(sheet).copy();a[...,3]=np.where(a[...,3]>100,255,0);Image.fromarray(a).save('/home/claude/pod2/crawl_kidbat.png');print('ok',sheet.size,(W,H))
