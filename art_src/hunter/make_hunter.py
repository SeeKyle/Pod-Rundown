"""The Vampire_Hunter in cathar gear: renders every animation frame from the 3D model (hunter.cpp), writes crawl_falconer.png (his key is still 'falconer') + hunter_atlas.json.
   python3 make_hunter.py            build the sheet
   python3 make_hunter.py idle,run   preview rows
   python3 make_hunter.py big        one large close-up"""
import subprocess,math,json,os,sys
import numpy as np,cv2
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__));B='/tmp/hunter_bin'
subprocess.run(['g++','-O3','-march=native','-ffast-math','-fopenmp','-include','cstdlib',D+'/hunter.cpp','-o',B],check=True)
W,H,AX,AY=240,164,126,152;PX=60.5
def pose(lean=0,hip=0,sway=0,an=(-.15,0),af=(.30,0),gun=(-.02,1.10,.16),harp=0,ha=0,hn=(.2,1.0,.3),hf=(.3,1.1,-.25),lie=0,grip=.07,bolt=1,lan=0):
    g=(0,*gun) if gun else (1,0,0,0)
    return [lean,hip,sway,*an,*af,*g,harp,ha,*hn,*hf,lie,grip,bolt,lan]
def shot(P,W=W,H=H,px=PX,ax=AX,ay=AY,yaw=.58):
    ht=H/px;cx=(W/2-ax)/px;cy=ht/2-(H-ay)/px
    subprocess.run([B,*map(str,(W,H,yaw,cx,cy,ht)),'/tmp/hu.raw',*('%.4f'%x for x in P)],check=True)
    return np.frombuffer(open('/tmp/hu.raw','rb').read(),np.uint8).reshape(H,W,4).copy()
def finish(a):
    rgb=a[...,:3].astype(np.float32);bl=cv2.GaussianBlur(rgb,(0,0),1.1);rgb=np.clip(rgb*1.55-bl*.55,0,255);rgb=np.clip((rgb-10)*1.24+12,0,255);al=a[...,3]>110
    e=(cv2.dilate(al.astype(np.uint8),np.ones((3,3),np.uint8))>0)&~al;o=np.zeros_like(a);o[al,:3]=rgb[al];o[al,3]=255;o[e]=(16,12,14,235);return Image.fromarray(o)
sin=lambda t:math.sin(t*2*math.pi);S={}
def st(t,A,L):return (.06+A*sin(t+.25),max(0,L*sin(t+.5)))
S['idle']=[pose(lean=.02+.012*sin(i/6),hip=-.012+.008*sin(i/6),gun=(-.02,1.10+.008*sin(i/6),-.20+.02*sin(i/6)),lan=.012*sin(i/6)) for i in range(6)]
S['walk']=[pose(lean=.05,hip=-.03+.02*abs(sin(i/8)),sway=-.03+.03*sin(i/4),an=st(i/8,.27,.13),af=st(i/8+.5,.27,.13),gun=(-.02,1.09,-.14+.03*sin(i/4)),lan=.04*sin(i/8)) for i in range(8)]
S['run']=[pose(lean=.22,hip=-.07+.05*abs(sin(i/8+.1)),sway=-.14+.05*sin(i/4),an=st(i/8,.42,.30),af=st(i/8+.5,.42,.30),gun=(-.04,1.08,.10+.06*sin(i/4)),lan=-.05+.05*sin(i/8)) for i in range(8)]
W1=dict(an=(-.24,0),af=(.36,0))
def shoot(a):return [pose(lean=.05,hip=-.05,**W1,gun=(.00,1.33,a)),pose(lean=-.05,hip=-.06,**W1,gun=(-.05,1.34,a+.06),bolt=0),pose(lean=-.08,hip=-.06,**W1,gun=(-.07,1.33,a+.13),bolt=0),pose(lean=-.01,hip=-.04,**W1,gun=(-.02,1.28,a),bolt=0)]
S['ranged']=shoot(.0);S['rangedUp']=shoot(.40);S['rangedDown']=shoot(-.30)
S['walkfire']=[pose(lean=.05,hip=-.04+.02*abs(sin(i/8)),sway=-.04+.03*sin(i/4),an=st(i/8,.27,.13),af=st(i/8+.5,.27,.13),gun=(-.01,1.31,.0+.02*sin(i/4)),bolt=1 if i<3 else 0,lan=.04*sin(i/8)) for i in range(8)]
S['reload']=[pose(hip=-.03,lean=.08,gun=(.10,1.24,-.85),bolt=0),pose(hip=-.05,lean=.16,gun=(.10,1.20,-.95),bolt=0),pose(hip=-.03,lean=.04,gun=(.08,1.24,-.75),bolt=1),pose(hip=-.02,gun=(.02,1.14,-.35),bolt=1)]
S['cast']=[pose(lean=.10,hip=-.12,an=(-.30,0),af=(.42,0),sway=-.08,gun=(.00,1.33,.02)),pose(lean=.12,hip=-.13,an=(-.30,0),af=(.44,0),sway=-.10,gun=(.01,1.33,.0)),pose(lean=-.10,hip=-.10,an=(-.32,0),af=(.44,0),sway=.03,gun=(-.10,1.36,.14),bolt=0),pose(lean=-.04,hip=-.08,an=(-.30,0),af=(.42,0),gun=(-.05,1.32,.06),bolt=0)]
C0=dict(gun=None,harp=3,ha=1.571)
S['pray']=[pose(**C0,hn=(.20,1.26,.24),hf=(.16,1.12,.02),grip=.05,lean=.06,hip=-.02),pose(**C0,hn=(.38,1.52,.18),hf=(.10,1.02,-.28),grip=.05,lean=-.04,hip=-.02),pose(**C0,hn=(.44,1.80,.16),hf=(-.10,1.02,-.34),grip=.05,lean=-.12,hip=-.02,**W1),pose(**C0,hn=(.44,1.82,.16),hf=(-.12,1.04,-.34),grip=.05,lean=-.13,hip=-.02,**W1)]
S['melee']=[pose(gun=None,harp=1,ha=.5,hn=(-.30,1.50,.30),hf=(.34,1.24,-.20),lean=-.14,**W1),pose(gun=None,harp=1,ha=-.10,hn=(.20,1.48,.26),hf=(.10,1.14,-.30),lean=.08,hip=-.04,**W1),pose(gun=None,harp=1,ha=-.22,hn=(.56,1.28,.16),hf=(-.08,1.12,-.34),lean=.24,hip=-.08,sway=-.08,an=(-.32,.02),af=(.46,0)),pose(gun=None,harp=1,ha=-.30,hn=(.40,1.12,.20),hf=(.12,1.06,-.28),lean=.12,**W1)]
S['use']=[pose(gun=None,hn=(.20,1.14,.16),hf=(.24,1.16,-.06),lean=.06),pose(gun=None,hn=(.16,1.20,.18),hf=(.26,1.10,-.04),lean=.08),pose(gun=None,hn=(.24,1.10,.14),hf=(.22,1.20,-.08),lean=.05)]
S['hurt']=[pose(lean=-.26,hip=-.05,an=(-.10,0),af=(.34,.06),gun=(-.08,1.06,.35),lan=.06),pose(lean=-.12,hip=-.03,gun=(-.06,1.08,.05),lan=.03)]
S['death']=[pose(lean=-.24,hip=-.08,an=(-.08,0),af=(.34,.04),gun=(-.08,1.02,.5)),pose(lean=-.10,hip=-.42,an=(-.42,.02),af=(.10,.0),gun=None,hn=(.25,.95,.32),hf=(.35,1.0,-.24)),pose(lie=-.9,lean=-.05,hip=-.1,gun=None,hn=(.35,1.30,.34),hf=(.30,1.2,-.28)),pose(lie=-1.53,lean=0,gun=None,hn=(.02,.92,.36),hf=(.18,1.35,-.35),an=(-.02,0),af=(.12,0))]
if __name__=='__main__':
    a=sys.argv[1] if len(sys.argv)>1 else ''
    if a=='big':
        o=Image.new('RGB',(400*3,640),(70,72,88))
        for j,P in enumerate([S['idle'][0],S['ranged'][0],S['pray'][2]]):
            im=Image.fromarray(shot(P,400,640,275,170,600));o.paste(im,(j*400,0),im)
        o.save('/tmp/hu_big.png');sys.exit()
    if a:
        rows=a.split(',');o=Image.new('RGB',(W*8,H*len(rows)),(62,68,80))
        for i,k in enumerate(rows):
            for j,P in enumerate(S[k][:8]):im=finish(shot(P));o.paste(im,(j*W,i*H),im)
        o.save('/tmp/hu.png');sys.exit()
    rows=list(S);N=max(map(len,S.values()));sh=Image.new('RGBA',(W*N,H*len(rows)));M={}
    for i,k in enumerate(rows):
        for j,P in enumerate(S[k]):sh.paste(finish(shot(P)),(j*W,i*H))
        M[k]=dict(x=0,y=i*H,fw=W,fh=H,n=len(S[k]),ax=AX,ay=AY,img='falconer',faceR=1,pre=.69)
    M['idle']['pk']=2.75   # portrait crop: tall enough for the hat
    sh.save(D+'/../../crawl_falconer.png');json.dump(M,open(D+'/hunter_atlas.json','w'));print(sh.size,rows)
