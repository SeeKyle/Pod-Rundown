# 0.12.642 (Kyle): The_Painter dressed to match Snappy!: blue jacket -> Snappy's leaf green, grey-blue beret -> Snappy's violet.
# Only her own body is recoloured (the biggest blob in each frame), so the blue in her rainbow paint splashes stays rainbow.
import numpy as np,colorsys
from PIL import Image
from scipy import ndimage
S=np.array(Image.open('/home/claude/pod2/art/crawl_painter_defringed.png').convert('RGBA'))
FW,FH=200,140;H,W=S.shape[:2]
out=S.copy()
for r in range(H//FH):
  for c in range(W//FW):
    f=S[r*FH:(r+1)*FH,c*FW:(c+1)*FW];a=f[...,3]>60
    if a.sum()<50:continue
    lab,n=ndimage.label(a);sz=ndimage.sum(a,lab,range(1,n+1));body=lab==(1+int(np.argmax(sz)))
    ys=np.nonzero(body.any(1))[0];top,bot=ys[0],ys[-1];hatline=top+int((bot-top)*.24)
    o=out[r*FH:(r+1)*FH,c*FW:(c+1)*FW]
    for y,x in zip(*np.nonzero(body)):
      R,G,B,A=f[y,x];h,l,s=colorsys.rgb_to_hls(R/255,G/255,B/255);hd=h*360
      if 185<=hd<=235 and s>.22:   # jacket blue -> leaf green
        nh,ns,nl=130/360,min(1,s*1.05),l*0.95
      elif y<=hatline and 180<=hd<=250 and l<.6:   # beret -> violet
        nh,ns,nl=262/360,max(.45,min(1,s*2.2)),l*1.05
      else:continue
      r2,g2,b2=colorsys.hls_to_rgb(nh,nl,ns);o[y,x,:3]=[int(r2*255),int(g2*255),int(b2*255)]
Image.fromarray(out).save('/home/claude/pod2/crawl_painter.png');print('ok')
