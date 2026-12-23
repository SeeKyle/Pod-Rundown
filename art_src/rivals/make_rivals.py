"""0.12.929 the five PvP rivals: original pixel busts, 80x80, five faces each (idle, talk, blink, smug, beaten). Out: crawl_rivals.png (400x400)."""
import numpy as np, math
from PIL import Image, ImageDraw
N=80;YY,XX=np.mgrid[0:N,0:N].astype(float)
def hx(s):return tuple(int(s[i:i+2],16) for i in (0,2,4))
def ramp(*c):return [hx(x) for x in c]          # dark -> light
BAY=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16.0-.47
class Cv:
    def __init__(s):s.a=np.zeros((N,N,4),np.uint8)
    def lay(s,m,lum,R,out=True,dith=.35):
        n=len(R);b=BAY[(YY.astype(int))%4,(XX.astype(int))%4]
        i=np.clip(np.floor(lum*n+b*dith),0,n-1).astype(int);col=np.array(R,np.uint8)[i]
        s.a[m]=np.dstack([col,np.full((N,N),255,np.uint8)])[m]
        if out:
            p=np.pad(m,1);inn=p[:-2,1:-1]&p[2:,1:-1]&p[1:-1,:-2]&p[1:-1,2:];e=m&~inn
            d=tuple(int(v*.45) for v in R[0]);s.a[e]=d+(255,)
    def ell(s,cx,cy,rx,ry,R,clip=None,out=True,amb=.5,lx=-.5,ly=-.65,dith=.35):
        u,v=(XX-cx)/rx,(YY-cy)/ry;r=u*u+v*v;m=r<=1
        if clip is not None:m&=clip
        z=np.sqrt(np.clip(1-r,0,1));l=amb+.42*(u*lx+v*ly)+.22*(z-.5);s.lay(m,l,R,out,dith);return m
    def poly(s,P,R,lum=None,clip=None,out=True,dith=.35):
        im=Image.new('1',(N,N));ImageDraw.Draw(im).polygon([tuple(p) for p in P],fill=1);m=np.array(im)
        if clip is not None:m&=clip
        ys,xs=np.where(m)
        if not len(xs):return m
        x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
        l=lum if lum is not None else .85-.35*(XX-x0)/(x1-x0)-.35*(YY-y0)/(y1-y0)
        s.lay(m,l*np.ones((N,N)),R,out,dith);return m
    def px(s,pts,c):
        c=hx(c) if isinstance(c,str) else c
        for x,y in pts:
            if 0<=x<N and 0<=y<N:s.a[int(y),int(x)]=c+(255,)
    def rect(s,x,y,w,h,c):s.px([(x+i,y+j) for i in range(w) for j in range(h)],c)
    def line(s,P,c,w=1):
        im=Image.fromarray(s.a);ImageDraw.Draw(im).line([tuple(p) for p in P],fill=hx(c)+(255,),width=w);s.a=np.array(im)
def mir(P,c=40):return [(2*c-x,y) for x,y in P]
def eyes(c,E,y,dx,iris,white='f4efe4',w=7,lid='1a1014',brow=None,bc='201410',angry=0,glow=False):
    """E: idle talk blink smug beaten"""
    for s in (-1,1):
        cx=40+s*dx
        if E in('blink',):
            c.rect(int(cx-w//2),y+1,w,1,lid)
        elif E=='beaten':
            for i in range(-2,3):c.px([(cx+i,y+i*(1 if s<0 else -1)*.6+1)],lid);c.px([(cx+i,y+1+abs(i)*0+(-1 if s*i>0 else 1)*0)],lid)
            c.rect(int(cx-w//2),y-1,w,1,lid)
        else:
            h=3 if E=='smug' else 5;top=y-2+(2 if E=='smug' else 0)
            c.rect(int(cx-w//2),top,w,h,white);c.rect(int(cx-w//2),top-1,w,1,lid)
            c.rect(int(cx-1+(0 if E!='smug' else s*0)),top,3,h,iris);c.px([(cx,top+h//2)],lid);c.px([(cx-1,top)],'ffffff')
            c.px([(cx-w//2,top+h-1),(cx+w//2,top+h-1)],lid)
        if brow is not None:
            by=y-6+(1 if E=='smug' and s<0 else 0)-(2 if E=='smug' and s>0 else 0)-(1 if E=='talk' else 0);a=angry if E!='beaten' else -2
            for i in range(-4,5):
                yy=by-round(s*i*a/4)*1 if a else by
                c.px([(cx+i,yy),(cx+i,yy+1)][:brow],bc)
def mouth(c,E,y,lip='6a2a2a',teeth='f2ead8',w=6,fang=False,x=40,inn='2a0c10'):
    if E in('idle','blink'):
        c.rect(x-w,y,2*w,1,lip);c.px([(x-w-1,y-1)],lip)
    elif E=='talk':
        c.rect(x-w+1,y-2,2*w-2,6,inn);c.rect(x-w+2,y-3,2*w-4,1,lip);c.rect(x-w+2,y+4,2*w-4,1,lip);c.rect(x-w,y-1,1,4,lip);c.rect(x+w-1,y-1,1,4,lip);c.rect(x-w+2,y-2,2*w-4,2,teeth);c.rect(x-2,y+2,5,2,'a84848')
    elif E=='smug':
        c.rect(x-w+1,y+1,2*w-3,1,lip);c.px([(x+w-2,y),(x+w-1,y-1),(x+w,y-2)],lip);c.rect(x+1,y,4,1,teeth)
    else:
        for i in range(-w,w):c.px([(x+i,y+(1 if (i//2)%2 else 0))],lip)
    if fang and E in('talk','smug','idle'):c.px([(x-3,y+(0 if E=='talk' else 1)),(x-3,y+(1 if E=='talk' else 2)),(x+3,y+(0 if E=='talk' else 1)),(x+3,y+(1 if E=='talk' else 2))],'ffffff')
def sweat(c,E,x=60,y=24):
    if E=='beaten':
        for q in ((x,y),(x-41,y+4)):c.px([(q[0],q[1]),(q[0]-1,q[1]+1),(q[0],q[1]+1),(q[0]+1,q[1]+1),(q[0]-1,q[1]+2),(q[0],q[1]+2),(q[0]+1,q[1]+2)],'8fd8ff');c.px([(q[0]-1,q[1]+1)],'e8faff')

def granny(E):
    c=Cv();S=ramp('6f4a3c','a87860','cfa084','e6bea0','f3d6bc');G=ramp('565262','84808f','aeaab8','d2cfd8','f0eef2');W=ramp('2b1a38','47295a','673f7e','8b5fa0');Y=ramp('4a3a12','8a6a1e','cfa534','f7dd7c')
    c.ell(40,12,11,9,G);c.line([(24,17),(57,6)],'efe6cc',2);c.ell(23,17,3,3,ramp('9a9078','efe6cc','fffaf0'));c.ell(26,15,2.4,2.4,ramp('9a9078','efe6cc'));c.ell(58,5,3,3,ramp('9a9078','efe6cc','fffaf0'))   # bone hairpin
    c.ell(40,84,37,27,W);c.poly([(12,66),(40,58),(68,66),(56,80),(40,71),(24,80)],ramp('3d2450','70478a','9a6cb0','c49ad4'))
    for x in range(14,68,5):c.px([(x,74+(x%2)),(x+1,75),(x+2,74)],'d8b4e6')
    c.ell(40,33,24,23,G);c.poly([(33,52),(47,52),(48,64),(32,64)],S,.35);c.ell(40,37,19,22,S)
    c.ell(29,22,14,9,G);c.ell(51,22,14,9,G);c.line([(40,14),(39,22)],'6a6676')
    c.ell(40,45,3.6,3.4,ramp('b87860','e8b092','f8d2b8'),amb=.6)
    for p in ([(26,49),(28,52),(29,54)],[(54,49),(52,52),(51,54)],[(31,30),(35,29)],[(45,29),(49,30)]):c.line(p,'b98468')
    c.ell(28,47,4,2.4,ramp('d88c78','eaa48e'),out=False);c.ell(52,47,4,2.4,ramp('d88c78','eaa48e'),out=False)
    eyes(c,E,39,10,'4f8a4a',brow=1,bc='a5a1ae',w=7)
    for x in (30,50):                                                      # big round glasses
        m=((XX-x)**2+(YY-39)**2);r=(m<=74)&(m>=52);c.a[r]=hx('c99b2e')+(255,);r2=r&(YY<37)&(XX<x);c.a[r2]=hx('f7dd7c')+(255,);c.px([(x-5,34),(x-4,33),(x-5,35)],'ffffff')
    c.line([(38,38),(42,38)],'c99b2e',2);mouth(c,E,54,'8a3c3c',w=5);(c.px([(34,52),(46,52),(35,53),(45,53)],'8a3c3c') if E in('idle','blink') else None);sweat(c,E,62,25)
    c.ell(40,68,4,4,Y);c.px([(39,67),(41,67),(40,69)],'2b1a38')            # skull brooch
    return c.a
def sarge(E):
    c=Cv();S=ramp('5a3422','8a5638','b87a52','d79a6e','ecb88c');U=ramp('23301c','37492a','50683a','6e8850');H=ramp('1f2a1a','34462a','4c633a','6b8650','8ea86c')
    c.ell(40,86,40,28,U);c.poly([(24,62),(40,72),(56,62),(52,58),(28,58)],ramp('18210f','2a381c','3f5228'));c.poly([(30,52),(50,52),(52,67),(28,67)],S,.3)
    c.poly([(21,26),(59,26),(60,44),(55,57),(47,63),(33,63),(25,57),(20,44)],S,.92-.3*(XX-20)/40-.32*(YY-24)/40)      # square head
    c.ell(20,41,3.4,6,S);c.ell(60,41,3.4,6,S)
    c.poly([(26,49),(54,49),(55,56),(47,62),(33,62),(25,56)],ramp('6b4430','8c5d42','a9775a'),.75-.3*(YY-49)/13,out=False,dith=.9)       # stubble
    c.ell(40,45,4.4,4.6,S,amb=.62);c.line([(37,48),(43,48)],'6a3c26')
    c.poly([(14,25),(17,14),(29,6),(44,4),(58,9),(65,20),(64,27),(50,24),(28,24)],H);c.poly([(13,24),(28,21),(52,21),(66,25),(64,30),(50,27),(28,27),(15,30)],ramp('16200f','2b3a20','42562f'))
    c.poly([(36,9),(40,6),(44,9),(44,16),(40,19),(36,16)],ramp('8a6a1e','cfa534','f7dd7c'));c.rect(39,10,2,6,'5a3a10');c.rect(37,12,6,2,'5a3a10')
    c.line([(52,31),(56,40),(54,46)],'f2c8a4');c.line([(53,31),(57,40)],'8a4a34')                                         # scar
    eyes(c,E,38,9,'5a4632',brow=2,bc='3a2214',angry=2,w=7);mouth(c,E,55,'4a2014',w=7)
    if E in('idle','blink','smug'):c.line([(46,55),(57,51)],'e8cf94');c.px([(57,51)],'fff2c8')                               # toothpick
    for i,x in enumerate((13,17,21)):c.rect(x,73,3,3,['c0392b','2f6fb0','e0b030'][i]);c.rect(x,77,3,2,'cfa534')
    c.line([(33,66),(38,76)],'b8bcc4');c.line([(47,66),(42,76)],'b8bcc4');c.ell(40,77,3,2.6,ramp('6a707a','b8bcc4','eef2f6'));sweat(c,E,63,32)
    return c.a
def vex(E):
    c=Cv();S=ramp('6a3e34','a06450','cc8c70','e8b094','f6cdb2');K=ramp('0c6a72','12a0a0','25d6c4','8ffbe6');B=ramp('141420','23233a','373756','52527c');P=ramp('7a1250','c0247c','f04aa4','ff9ad0')
    c.ell(40,87,33,26,B);c.poly([(20,64),(33,58),(40,68),(47,58),(60,64),(55,79),(25,79)],ramp('1c1c2c','2e2e4a','44446a'));c.line([(33,60),(40,69),(47,60)],'25d6c4');c.poly([(34,52),(46,52),(47,63),(33,63)],S,.32)
    c.ell(40,38,18,21.5,S);c.poly([(22,30),(24,20),(40,15),(56,20),(58,30),(54,26),(40,22),(26,26)],ramp('1b1420','32243c','4c385a'))
    for i,(x,h,t) in enumerate([(28,15,20),(33,6,30),(39,1,38),(45,4,48),(51,10,57),(55,17,62)]):c.poly([(x-5,25),(t,h),(x+6,24)],K if i%2==0 else P)
    c.px([(39,8),(38,11),(45,12),(33,13)],'ffffff')
    c.ell(21,39,5,8,B);c.ell(59,39,5,8,B);c.ell(20,39,2.4,4.5,P);c.ell(60,39,2.4,4.5,P);c.line([(20,31),(23,18),(31,13)],'52527c',2);c.line([(60,31),(57,18),(50,13)],'52527c',2)
    c.line([(22,46),(27,55),(33,57)],'52527c',2);c.ell(33,57,2.4,2,ramp('c0247c','ff9ad0'))
    c.ell(40,44,2.6,2.6,S,amb=.6,out=False);c.px([(39,46),(41,46)],'a06450')
    eyes(c,E,38,8,'d02888',brow=2,bc='12a0a0',angry=1,w=7)
    c.poly([(26,45),(33,45),(29.5,50)],K,.7,out=False);c.px([(49,46),(51,46),(50,47),(52,48)],'c98a70')                    # face paint, freckles
    mouth(c,E,53,'8a3446',w=5);c.px([(44,54),(45,55)],'e8eef4')                                                               # lip ring
    c.rect(28,72,24,6,'0d0d16');[c.px([(30+i*3,74+(i*7%3))],['25d6c4','f04aa4','f7dd7c'][i%3]) for i in range(7)];sweat(c,E,61,24)
    return c.a
def doc(E):
    c=Cv();S=ramp('6a4c34','a07c58','caa47c','e4c49c','f4dfc0');H=ramp('7a86a0','a8b4c8','d0dae6','f4f8fc');W=ramp('7c8896','aab6c2','d4dde4','f6fafc');O=ramp('6a2c08','b0500e','ea8420','ffc060')
    for cx,cy,rx,ry in [(17,28,11,12),(63,28,11,12),(22,14,11,10),(58,14,11,10),(40,9,14,9),(13,42,7,8),(67,42,7,8)]:c.ell(cx,cy,rx,ry,H)
    for P in ([(12,12),(3,5),(17,8)],[(68,12),(77,5),(63,8)],[(8,30),(0,26),(9,23)],[(72,30),(80,26),(71,23)],[(33,3),(30,0),(39,2)],[(50,3),(54,0),(45,2)]):c.poly(P,H,.7)
    c.ell(40,87,36,27,W);c.poly([(30,60),(40,79),(50,60),(46,57),(34,57)],ramp('25323e','38505f','527083'));c.poly([(38,62),(42,62),(43,77),(37,77)],O,.6)
    c.poly([(22,64),(33,58),(39,79),(27,79)],W,.8);c.poly(mir([(22,64),(33,58),(39,79),(27,79)]),W,.5);c.poly([(35,52),(45,52),(46,62),(34,62)],S,.32)
    c.ell(40,37,18,23,S);c.poly([(24,24),(40,18),(56,24),(52,27),(40,23),(28,27)],S,.8,out=False)
    c.poly([(20,22),(60,22),(60,27),(20,27)],ramp('3a2414','5e3c20','80562e'))                                                 # goggles pushed up
    for x in (31,49):c.ell(x,23,8,7.4,O);c.ell(x,23,5.6,5.2,ramp('0f5a52','1f9c86','5ae0b8','d0fff0'));c.px([(x-3,20),(x-2,19),(x-3,21)],'ffffff')
    c.ell(40,45,3,5,S,amb=.62);c.poly([(26,53),(31,49),(39,51),(39,54),(31,55)],H,.75);c.poly(mir([(26,53),(31,49),(39,51),(39,54),(31,55)]),H,.6)   # moustache
    c.px([(52,34),(53,35),(54,36),(53,34),(25,47),(26,48),(25,49),(27,47)],'5c4434')                                            # soot
    eyes(c,E,39,8,'2a86c8',brow=2,bc='b8c4d4',angry=-1,w=8);mouth(c,E,57,'8a4a3a',w=4)
    c.rect(55,68,8,7,'aab6c2');c.rect(56,64,2,6,'d24a3a');c.rect(59,63,2,7,'2f6fb0');c.px([(56,64),(59,63)],'ffffff');sweat(c,E,63,34)
    return c.a
def duchess(E):
    c=Cv();S=ramp('6f6488','a196b6','cbc2d8','e6e0ee','f8f5fb');H=ramp('120a18','241430','3c224c','5e3a70');R=ramp('3a0612','6e0c20','a81a32','dc4256');K=ramp('100812','22101f','3a1c34');Y=ramp('6a4a12','b8882a','f0cc5e','fff0b0')
    c.poly([(2,80),(5,40),(17,28),(26,56),(26,80)],R);c.poly(mir([(2,80),(5,40),(17,28),(26,56),(26,80)]),R,.42);c.poly([(5,80),(9,46),(16,36),(23,58),(23,80)],K,.6);c.poly(mir([(5,80),(9,46),(16,36),(23,58),(23,80)]),K,.4)
    c.ell(40,33,24,27,H);c.ell(22,49,7,15,H);c.ell(58,49,7,15,H);c.ell(40,89,27,26,R);c.poly([(34,52),(46,52),(48,69),(40,75),(32,69)],S,.45)
    c.poly([(23,30),(27,46),(33,55),(40,60),(47,55),(53,46),(57,30),(50,20),(30,20)],S,.96-.28*(XX-22)/36-.2*(YY-20)/40)
    c.poly([(20,34),(22,17),(40,10),(58,17),(60,34),(54,25),(46,21),(40,29),(34,21),(26,25)],H)                              # widow's peak
    c.line([(28,15),(24,24)],'8a5aa0');c.line([(47,13),(54,20)],'5e3a70')
    c.poly([(29,13),(31,3),(35,9),(40,0),(45,9),(49,3),(51,13),(40,10)],Y);c.ell(40,8,2.4,2.8,R);c.px([(39,7)],'ffc0cc');c.px([(31,3),(49,3),(40,0)],'fff8dc')
    c.px([(39,46),(40,47),(41,46)],'a196b6');c.line([(38,40),(38,45)],'d8d0e4')
    for s in (-1,1):c.poly([(40+s*4,36),(40+s*9,32),(40+s*15,33),(40+s*13,41),(40+s*8,42)],ramp('8c6c9c','ae90ba'),out=False)
    eyes(c,E,38,9,'e02440',white='fff0ea',brow=1,bc='1a0e22',angry=1,w=7,lid='22101f')
    for s in (-1,1):c.px([(40+s*13,35),(40+s*14,34)],'22101f')
    mouth(c,E,52,'b0142e',w=4,fang=True);c.px([(48,48)],'22101f')
    for x in range(30,51,3):c.ell(x,64+4*math.cos((x-40)/8)-1,1.6,1.6,Y,out=False)
    c.ell(40,71,4,5,R);c.px([(38,69),(39,68)],'ffd0d8');c.ell(20,55,1.8,3,Y);c.ell(60,55,1.8,3,Y);sweat(c,E,59,22)
    return c.a
F=['idle','talk','blink','smug','beaten'];ROW=[granny,sarge,vex,doc,duchess]
sh=np.zeros((N*5,N*5,4),np.uint8)
for r,fn in enumerate(ROW):
    for i,e in enumerate(F):sh[r*N:(r+1)*N,i*N:(i+1)*N]=fn(e)
Image.fromarray(sh).save('/home/claude/cdw/crawl_rivals.png')
bg=Image.new('RGB',(400,400),(58,48,72));im=Image.fromarray(sh);bg.paste(im,(0,0),im);bg.resize((1600,1600),0).save('/home/claude/work/rivals.png')
