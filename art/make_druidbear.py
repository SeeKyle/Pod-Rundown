from PIL import Image,ImageDraw
import numpy as np
im=Image.open('/mnt/user-data/uploads/magic-castle-files/Assets/Sprites/Boss/spritesheet.png').convert('RGBA')
a=np.array(im).astype(float);rgb=a[...,:3];al=a[...,3]
lum=(rgb[...,0]*.3+rgb[...,1]*.59+rgb[...,2]*.11)/255
sat=(rgb.max(-1)-rgb.min(-1))/255
blue=(rgb[...,2]-rgb[...,0]>60)&(sat>.3)
st=np.array([0,.12,.22,.35,.5,.7,1.0])
cols=np.array([[16,10,6],[44,26,14],[78,48,26],[110,70,38],[138,92,52],[166,118,72],[214,182,136]])
def ramp(l):
  out=np.zeros(l.shape+(3,))
  for c in range(3):out[...,c]=np.interp(l,st,cols[:,c])
  return out
mane=(lum>.45)&~blue
l2=lum.copy();l2[mane]=.2+(lum[mane]-.45)*.45
new=ramp(l2)
g=np.zeros_like(new);g[...,0]=50+rgb[...,0]*.15;g[...,1]=190+rgb[...,1]*.25;g[...,2]=120+rgb[...,2]*.15
new[blue]=np.clip(g[blue],0,255)
H,W=lum.shape
fw,fh=304,142
slash=np.zeros_like(blue)
for c in range(6,11):
  x0,y0=c*fw,fh
  sub=lum[y0:y0+fh,x0:x0+fw];A=al[y0:y0+fh,x0:x0+fw]
  m=np.argwhere((sub>.6)&(A>0));
  if not len(m):continue
  top=m[:,0].min()
  sm=(sub>.35)&(A>0);sm[:top+18,:]=False
  slash[y0:y0+fh,x0:x0+fw]|=sm
gs=np.zeros_like(new);gs[...,0]=40+lum*80;gs[...,1]=150+lum*105;gs[...,2]=100+lum*90
new[slash]=np.clip(gs[slash],0,255)
paintL=Image.new('L',(W,H),0);d=ImageDraw.Draw(paintL)
fw,fh=304,142
for r,n in [(0,7),(1,11),(2,4)]:
  for c in range(n):
    x0,y0=c*fw,r*fh
    sub=lum[y0:y0+fh,x0:x0+fw];A=al[y0:y0+fh,x0:x0+fw];B=blue[y0:y0+fh,x0:x0+fw]
    m=np.argwhere((sub>.6)&(A>0)&~B)
    if len(m)==0:continue
    cy,cx=m.mean(0)
    # shoulder claw marks just below/behind the hump
    sx,sy=x0+cx+2,y0+cy+11
    for k in range(3):
      ox=k*4
      d.line([(sx+ox-3,sy-5),(sx+ox+3,sy+5)],fill=255,width=2)
    # band on the front leg: frontmost body pixel ~25px below hump
    rowy=int(min(fh-6,cy+30));rowpix=np.nonzero(A[rowy]>0)[0]
    if len(rowpix):
      fx=rowpix.min()+3
      d.line([(x0+fx,y0+rowy-1),(x0+fx+7,y0+rowy-1)],fill=255,width=2)
      d.line([(x0+fx,y0+rowy+3),(x0+fx+7,y0+rowy+3)],fill=255,width=1)
    # brow mark: frontmost pixel near hump height +6 (the head)
    hy=int(cy+8);hp=np.nonzero(A[hy]>0)[0]
    if len(hp):
      hx=hp.min()+6;d.line([(x0+hx,y0+hy-2),(x0+hx+5,y0+hy-2)],fill=255,width=1);d.point((x0+hx+2,y0+hy-4),fill=255)
pm=(np.array(paintL)>0)&(al>0)&~blue&(lum>.06)
new[pm]=np.array([70,235,175])
out=np.dstack([np.clip(new,0,255),al]).astype(np.uint8)
img=Image.fromarray(out);img.save('/tmp/bear/bear_sheet.png')
for nm,pick in [('prev',[(0,0),(0,3),(1,0),(1,4),(1,7),(2,0)])]:
  pv=Image.new('RGBA',(fw*len(pick),fh),(40,40,60,255))
  for i,(r,c) in enumerate(pick):pv.alpha_composite(img.crop((c*fw,r*fh,(c+1)*fw,(r+1)*fh)),(i*fw,0))
  pv.save('/tmp/bear/%s.png'%nm)
z=Image.new('RGBA',(fw*3,fh),(40,40,60,255))
for i,(r,c) in enumerate([(0,0),(1,7),(2,0)]):z.alpha_composite(img.crop((c*fw,r*fh,(c+1)*fw,(r+1)*fh)),(i*fw,0))
z.resize((z.width*2,z.height*2),Image.NEAREST).save('/tmp/bear/zoom.png')
