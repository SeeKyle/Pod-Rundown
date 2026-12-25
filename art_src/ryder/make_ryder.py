"""Captain_Ryder: renders every animation frame from the 3D model (ryder.cpp), writes crawl_ryder.png + ryder_atlas.json."""
import subprocess,math,json,os,sys
import numpy as np,cv2
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__));B='/tmp/ryder_bin'
subprocess.run(['g++','-O3','-march=native','-ffast-math','-fopenmp','-include','cstdlib',D+'/ryder.cpp','-o',B],check=True)
W,H,AX,AY=240,180,112,170;PX=60.5
def pose(lean=0,hip=0,sway=0,an=(-.15,0),af=(.30,0),gun=(-.10,1.07,.24),harp=0,ha=0,hn=(.2,1.0,.3),hf=(.3,1.1,-.25),lie=0,grip=.62,flash=0):
    g=(0,*gun) if gun else (1,0,0,0)
    return [lean,hip,sway,*an,*af,*g,harp,ha,*hn,*hf,lie,grip],flash
def shot(P,W=W,H=H,px=PX,ax=AX,ay=AY,yaw=.58):
    ht=H/px;cx=(W/2-ax)/px;cy=ht/2-(H-ay)/px
    subprocess.run([B,*map(str,(W,H,yaw,cx,cy,ht)),'/tmp/ry.raw',*('%.4f'%x for x in P)],check=True)
    return np.frombuffer(open('/tmp/ry.raw','rb').read(),np.uint8).reshape(H,W,4).copy()
def finish(a,flash,P):
    rgb=a[...,:3].astype(np.float32);bl=cv2.GaussianBlur(rgb,(0,0),1.1);rgb=np.clip(rgb*1.55-bl*.55,0,255);rgb=np.clip((rgb-10)*1.24+12,0,255);al=a[...,3]>110
    e=(cv2.dilate(al.astype(np.uint8),np.ones((3,3),np.uint8))>0)&~al;o=np.zeros_like(a);o[al,:3]=rgb[al];o[al,3]=255;o[e]=(16,12,14,235)
    if flash:
        im=Image.fromarray(o);from PIL import ImageDraw;d=ImageDraw.Draw(im);gx,gy,ga=P[8:11];n=math.sqrt(1.09);q3=(gx+math.cos(ga)/n*.985,gy+math.sin(ga)/n*.985-.98,.27-.30/n*.985);l=P[0];tx=q3[0]*math.cos(l)+q3[1]*math.sin(l);ty=-q3[0]*math.sin(l)+q3[1]*math.cos(l)+.98+P[1];x=AX+(tx*math.cos(.58)-q3[2]*math.sin(.58))*PX+3;y=AY-ty*PX;ga-=l;u=lambda r,t:(x+math.cos(ga+t)*r,y-math.sin(ga+t)*r)
        import random;random.seed(flash);q=flash
        d.polygon([u(q*(1 if i%2==0 else .42)*random.uniform(.75,1.1),-.75+1.5*i/8) for i in range(9)]+[u(0,0)],fill=(255,140,40,255));d.polygon([u(q*.62*(1 if i%2==0 else .5),-.5+i/6) for i in range(7)]+[u(0,0)],fill=(255,226,130,255));o=np.array(im)
    return Image.fromarray(o)
sin=lambda t:math.sin(t*2*math.pi);S={}
def st(t,A,L):return (.06+A*sin(t+.25),max(0,L*sin(t+.5)))
S['idle']=[pose(lean=.02+.012*sin(i/6),hip=-.012+.008*sin(i/6),gun=(-.10,1.07+.008*sin(i/6),.20+.02*sin(i/6))) for i in range(6)]
S['walk']=[pose(lean=.05,hip=-.03+.02*abs(sin(i/8)),sway=-.03+.03*sin(i/4),an=st(i/8,.27,.13),af=st(i/8+.5,.27,.13),gun=(-.10,1.06,.22+.03*sin(i/4))) for i in range(8)]
S['run']=[pose(lean=.22,hip=-.07+.05*abs(sin(i/8+.1)),sway=-.14+.05*sin(i/4),an=st(i/8,.42,.30),af=st(i/8+.5,.42,.30),gun=(-.12,1.05,.42+.06*sin(i/4))) for i in range(8)]
W1=dict(an=(-.24,0),af=(.36,0))
def shoot(a):return [pose(lean=.06,hip=-.05,**W1,gun=(-.06,1.18,a)),pose(lean=-.10,hip=-.06,**W1,gun=(-.16,1.20,a+.10),flash=34),pose(lean=-.16,hip=-.06,**W1,gun=(-.20,1.20,a+.24),flash=16),pose(lean=-.05,hip=-.04,**W1,gun=(-.12,1.12,a+.10))]
S['ranged']=shoot(.02);S['rangedUp']=shoot(.42);S['rangedDown']=shoot(-.26)
S['reload']=[pose(hip=-.03,gun=(.06,.86,1.05)),pose(hip=-.03,lean=.05,gun=(.06,.84,1.10)),pose(hip=-.03,lean=.02,gun=(.05,.88,1.0)),pose(hip=-.02,gun=(-.08,1.04,.4))]
S['throw']=[pose(gun=None,harp=1,ha=.10,hn=(-.10,1.60,.36),hf=(.42,1.35,-.20),lean=-.10,**W1),pose(gun=None,harp=1,ha=.16,hn=(-.34,1.62,.34),hf=(.48,1.42,-.18),lean=-.24,hip=-.04,an=(-.30,0),af=(.34,.05)),pose(gun=None,harp=1,ha=.02,hn=(.30,1.70,.28),hf=(.10,1.20,-.30),lean=.16,hip=-.05,an=(-.26,0),af=(.42,0)),pose(gun=None,harp=2,hn=(.50,1.34,.20),hf=(-.05,1.15,-.36),lean=.30,hip=-.07,an=(-.30,.02),af=(.44,0)),pose(gun=None,harp=2,hn=(.42,1.18,.18),hf=(.30,1.10,-.16),lean=.12,hip=-.05,**W1)]
S['haul']=[pose(gun=None,harp=2,hn=(.46,1.22,.14),hf=(.34,1.10,-.12),lean=.34,hip=-.10,an=(-.36,.10),af=(.40,.16),sway=-.22),pose(gun=None,harp=2,hn=(.24,1.12,.20),hf=(.44,1.22,-.10),lean=.40,hip=-.12,an=(-.42,.16),af=(.30,.24),sway=-.26)]
S['aim']=[pose(gun=None,hn=(.10,1.0,.34),hf=(.52,1.62,-.16),lean=-.02),pose(gun=None,hn=(.05,1.0,.34),hf=(.54,1.70,-.18),lean=-.05)]
S['melee']=[pose(gun=None,harp=2,hn=(-.34,1.62,.30),hf=(.30,1.20,-.22),lean=-.16,**W1),pose(gun=None,harp=2,hn=(.50,1.40,.20),hf=(-.02,1.12,-.34),lean=.20,hip=-.05,**W1),pose(gun=None,harp=2,hn=(.40,1.08,.20),hf=(.10,1.05,-.30),lean=.14,**W1)]
S['use']=[pose(gun=None,hn=(.20,1.14,.16),hf=(.24,1.16,-.06),lean=.06),pose(gun=None,hn=(.16,1.20,.18),hf=(.26,1.10,-.04),lean=.08),pose(gun=None,hn=(.24,1.10,.14),hf=(.22,1.20,-.08),lean=.05)]
S['hurt']=[pose(lean=-.26,hip=-.05,an=(-.10,0),af=(.34,.06),gun=(-.14,1.02,.60)),pose(lean=-.12,hip=-.03,gun=(-.12,1.05,.38))]
S['death']=[pose(lean=-.24,hip=-.08,an=(-.08,0),af=(.34,.04),gun=(-.12,.98,.7)),pose(lean=-.10,hip=-.42,an=(-.42,.02),af=(.10,.0),gun=None,harp=2,hn=(.25,.95,.32),hf=(.35,1.0,-.24)),pose(lie=-.9,lean=-.05,hip=-.1,gun=None,harp=2,hn=(.35,1.30,.34),hf=(.30,1.2,-.28)),pose(lie=-1.53,lean=0,gun=None,harp=2,hn=(.02,.92,.36),hf=(.18,1.35,-.35),an=(-.02,0),af=(.12,0))]
if __name__=='__main__':
    if len(sys.argv)>1:
        rows=sys.argv[1].split(',')
        o=Image.new('RGB',(W*6,H*len(rows)),(62,68,80))
        for i,k in enumerate(rows):
            for j,(P,f) in enumerate(S[k][:6]):
                im=finish(shot(P),f,P);o.paste(im,(j*W,i*H),im)
        o.save('/home/claude/work/ry.png');sys.exit()
    rows=list(S);N=max(map(len,S.values()));sh=Image.new('RGBA',(W*N,H*len(rows)));M={}
    for i,k in enumerate(rows):
        for j,(P,f) in enumerate(S[k]):sh.paste(finish(shot(P),f,P),(j*W,i*H))
        M[k]=dict(x=0,y=i*H,fw=W,fh=H,n=len(S[k]),ax=AX,ay=AY,img='ryder',faceR=1,pre=.69)
    M['idle']['pk']=2.7   # portrait crop: tall enough for the hat
    sh.save('/home/claude/cdw/crawl_ryder.png');json.dump(M,open(D+'/ryder_atlas.json','w'));print(sh.size,rows)
