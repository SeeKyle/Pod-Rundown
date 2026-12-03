# 0.12.608 (Kyle) a light top-edge rim on Bub (and his gun) so the flat art has a little more shape
from PIL import Image
import numpy as np, sys
im=np.array(Image.open(sys.argv[1]).convert('RGBA')).astype(int)
R,G,B,A=im[...,0],im[...,1],im[...,2],im[...,3]
ink=(A>150)&(R<12)&(G<12)&(B<12)
col=(A>150)&~ink
up1=np.zeros_like(ink);up1[1:]=ink[:-1]
up2=np.zeros_like(ink);up2[2:]=ink[:-2]
rim=col&(up1|up2)
# no rim on fire, flash or blood: only cool/neutral colors
cool=(B>=R-10)|((abs(R-G)<30)&(G>90))
rim&=cool
out=im.copy()
out[rim,:3]=np.minimum(255,(im[rim,:3]*1.16+10)).astype(int)
Image.fromarray(out.astype('uint8'),'RGBA').save(sys.argv[2]);print('rim',rim.sum())
