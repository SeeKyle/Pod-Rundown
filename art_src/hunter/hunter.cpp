// The Vampire_Hunter in cathar gear (0.12.973, Kyle): wide hat, high-collared leather coat, silver breastplate, stakes, vials, lantern, crossbow. Same sculpting method as Captain_Ryder.
#include <cmath>
#include <cstdio>
#include <vector>
#include <algorithm>
using namespace std;typedef float F;
struct V{F x,y,z;V(F a=0,F b=0,F c=0):x(a),y(b),z(c){}V operator+(V o)const{return V(x+o.x,y+o.y,z+o.z);}V operator-(V o)const{return V(x-o.x,y-o.y,z-o.z);}V operator*(F k)const{return V(x*k,y*k,z*k);}V operator*(V o)const{return V(x*o.x,y*o.y,z*o.z);}};
F dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}F len(V a){return sqrtf(dot(a,a));}V nor(V a){return a*(1/max(1e-6f,len(a)));}V cr(V a,V b){return V(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
F cl(F x,F a=0,F b=1){return x<a?a:x>b?b:x;}F mix(F a,F b,F t){return a+(b-a)*t;}V mixv(V a,V b,F t){return a+(b-a)*t;}F ss(F a,F b,F x){F t=cl((x-a)/(b-a));return t*t*(3-2*t);}
F smin(F a,F b,F k){F h=max(k-fabsf(a-b),0.f)/k;return min(a,b)-h*h*k*.25f;}F smax(F a,F b,F k){return -smin(-a,-b,k);}
F hs(int x,int y,int z){unsigned n=x*374761393u+y*668265263u+z*2147483647u;n=(n^(n>>13))*1274126177u;return ((n^(n>>16))&0xffff)/65535.f;}
F ns(V p){int X=floorf(p.x),Y=floorf(p.y),Z=floorf(p.z);F a=p.x-X,b=p.y-Y,c=p.z-Z;a=a*a*(3-2*a);b=b*b*(3-2*b);c=c*c*(3-2*c);
 return mix(mix(mix(hs(X,Y,Z),hs(X+1,Y,Z),a),mix(hs(X,Y+1,Z),hs(X+1,Y+1,Z),a),b),mix(mix(hs(X,Y,Z+1),hs(X+1,Y,Z+1),a),mix(hs(X,Y+1,Z+1),hs(X+1,Y+1,Z+1),a),b),c);}
F fb(V p){return ns(p)*.5f+ns(p*2.03f)*.25f+ns(p*4.1f)*.125f+ns(p*8.2f)*.0625f;}
F cap(V p,V a,V b,F r0,F r1){V pa=p-a,ba=b-a;F h=cl(dot(pa,ba)/dot(ba,ba));return len(pa-ba*h)-mix(r0,r1,h);}
F ell(V p,V c,V r){V q=p-c;V a(q.x/r.x,q.y/r.y,q.z/r.z),b(q.x/(r.x*r.x),q.y/(r.y*r.y),q.z/(r.z*r.z));F k0=len(a),k1=len(b);return k0*(k0-1)/max(k1,1e-5f);}
F box(V p,V c,V h,F r){V q=p-c;q=V(fabsf(q.x)-h.x+r,fabsf(q.y)-h.y+r,fabsf(q.z)-h.z+r);return len(V(max(q.x,0.f),max(q.y,0.f),max(q.z,0.f)))+min(max(q.x,max(q.y,q.z)),0.f)-r;}
V along(V p,V a,V b,F&t){V d=nor(b-a);t=dot(p-a,d);return p-a-d*t;}
enum{SKIN=1,COAT,GOLD,WHITE,PANT,BOOT,HAT,HAIR,WOOD,BRASS,STEEL,EYE,LEATH,ROPE,RED,IRON,SILV,GLASS,GLOW,GLOVE,ASH};
struct H{F d;int m;};static inline void U(H&h,F d,int m){if(d<h.d){h.d=d;h.m=m;}}
#define NEAR(C,R) (len(p-(C))-(R)<h.d)   // skip a whole group when its bounding ball is farther than what we already have
// p in body space: x forward, y up, z toward the camera side
// rig: each arm belongs to one shoulder (N = camera side, F = far side); elbows and knees are solved from where the hands and feet go
V SN(-.02,1.47,.215),EN,HN,SF(.02,1.47,-.215),EF,HF,G0,G1,A0,A1,KN,AN,KF,AF;F LEAN=0,HIP=0,SWAY=0,LIE=0,FLASH=0;int HARP=0;F BOLT=1,LSW=0;
V ik(V a,V&b,F l0,F l1,V bend){V d=b-a;F D=len(d);if(D>(l0+l1)*.995f){b=a+d*((l0+l1)*.995f/D);d=b-a;D=len(d);}F x=(l0*l0-l1*l1+D*D)/(2*D),h=sqrtf(max(0.f,l0*l0-x*x));V u=d*(1/D);V n=nor(bend-u*dot(bend,u));return a+u*x+n*h;}
H map(V p){H h={9,0};F bb=len(p-V(.1,1.0,0))-1.6f;if(bb>.4f){h.d=bb;return h;}if(LIE!=0){F c=cosf(LIE),s=sinf(LIE);V q=p-V(0,.30f*fabsf(sinf(LIE)),0);p=V(q.x*c-q.y*s,q.x*s+q.y*c,q.z);p.x-=0;}
 // legs
 V hn(.0,.95f+HIP,.10),kn=KN,an=AN,hf(.02,.95f+HIP,-.10),kf=KF,af=AF;F w=.006f*sinf(p.y*46+p.x*14)*ss(.95f,.55f,p.y);
 F l=min(smin(cap(p,hn,kn,.105,.072),cap(p,kn,an,.070,.055),.05f),smin(cap(p,hf,kf,.105,.072),cap(p,kf,af,.070,.055),.05f));U(h,l+w,PANT);
 for(int i=0;i<2;i++){V k=i?kf:kn,a=i?af:an;V top=mixv(k,a,.12f);F b=smin(cap(p,mixv(k,a,.2f),a,.086,.066),cap(p,a+V(0,-.045,0),a+V(.15,-.062,0),.060,.046),.06f);b=smax(b,-(p.y-(a.y-.107f)),.01f);b+=.004f*sinf((p.y+p.x*.4f)*70)*ss(.30f,.12f,p.y);F t;V q=along(p,top,a,t);F cuff=max(fabsf(len(q)-.092f)-.008f,fabsf(t-.03f)-.045f);U(h,b,BOOT);U(h,cuff-.004f,BOOT);}
 {F c=cosf(LEAN),s=sinf(LEAN);V q=p-V(0,.98f+HIP,0);p=V(q.x*c-q.y*s,q.x*s+q.y*c+.98f,q.z);F k=ss(1.08f,.45f,p.y);p.x-=(SWAY-LEAN*.35f)*k;}
 F t=smin(ell(p,V(.0,1.32,0),V(.150,.20,.205)),ell(p,V(.01,1.05,0),V(.135,.18,.165)),.10f);{F a=atan2f(p.z,p.x);F kn=.0045f*sinf(a*52)+.0035f*sinf(p.y*210+sinf(a*26)*2.5f);U(h,(t-kn*.8f)*.85f,PANT);}
 {F pl=t-.022f-.012f*ss(.10f,.0f,fabsf(p.z))*ss(.0f,.08f,p.x);pl=smax(pl,max(1.075f+.10f*fabsf(p.z)-p.y,p.y-1.485f),.012f);U(h,pl*.85f,SILV);
  F rim=max(fabsf(pl+.002f)-.009f,fabsf(p.y-1.085f-.10f*fabsf(p.z))-.012f);U(h,rim*.8f,GOLD);
  F cx=min(max(fabsf(p.z-.010f)-.021f,fabsf(p.y-1.285f)-.135f),max(fabsf(p.y-1.335f)-.020f,fabsf(p.z-.010f)-.080f));U(h,max(max(fabsf(t-.038f)-.012f,cx),-p.x)*.8f,GOLD);}
 // coat
 F fold=.010f*sinf(atan2f(p.z,p.x)*13+p.y*3)*ss(1.05f,.6f,p.y)+.006f*(fb(p*9)-.4f);
 F c=t-.028f;c=smin(c,cap(p,V(-.01,1.475,-.17),V(-.01,1.475,.17),.085,.085),.09f);F open=p.x-(.075f+.05f*ss(1.45f,1.0f,p.y));open=max(open,fabsf(p.z)-(.085f+.10f*ss(1.35f,1.0f,p.y)));c=smax(c,-smax(.035f-p.x,fabsf(p.z)-(.118f+.030f*ss(1.45f,1.05f,p.y)),.02f),.012f);
 F ry=1.12f*ss(1.10f,.34f,p.y);V q=V(p.x+.03f*ry+.10f*ry*ry,0,p.z);F R=.165f+.15f*ry;F sk=fabsf(len(V(q.x*1.0f,0,q.z*.86f))-R)-.011f;sk=max(sk,max(p.y-1.08f,(HIP<-.25f?.45f:.32f)-p.y+.035f*sinf(p.z*9)));sk=smax(sk,p.x-(.07f-.16f*ry),.02f);c=min(c,sk*.8f);c=c+fold*.8f;U(h,c,COAT);
 F trim=max(fabsf(p.x-(.066f-.16f*ry))-.013f,fabsf(sk)-.010f);U(h,trim*.8f,COAT);

 for(int s=-1;s<2;s+=2)for(int i=0;i<3;i++){V b(.112f,1.14f+i*.10f,s*.142f);U(h,ell(p,b,V(.012,.016,.016)),SILV);}
 // sash and belt
 F sash=max(fabsf(t-.004f)-.016f,fabsf(p.y-.975f+.10f*p.z)-.040f)+.004f*sinf(p.y*160+p.z*20);U(h,sash-.002f,LEATH);U(h,box(p,V(.150,.975,0),V(.012,.034,.036),.006f),BRASS);
 {F st=p.y-1.02f-p.z*.22f;U(h,max(fabsf(c-.004f)-.010f,max(fabsf(st)-.018f,-1.f)),LEATH);}
 if(NEAR(V(.02,.92,.22),.22f))for(int i=0;i<3;i++){V a(.075f-.055f*i,1.045f+.008f*i,.205f+.006f*i),b(.060f-.062f*i,.80f,.238f+.006f*i);F tt;V q=along(p,a,b,tt);F L=len(b-a);F r=max(len(q)-(.0165f*ss(L+.004f,L-.075f,tt)+.002f),max(-tt,tt-L));U(h,r*.7f,ASH);}
 {V a(.10,.955,.215),b(-.10,.945,.24);U(h,cap(p,a,b,.020,.020),LEATH);}
 if(NEAR(V(.14,.92,.085),.13f))for(int i=0;i<2;i++){V a(.150f-.02f*i,.955f,.055f+.062f*i);U(h,cap(p,a,a+V(0,-.075f,0),.0175,.020),GLASS);U(h,cap(p,a+V(0,.012f,0),a+V(0,.024f,0),.011,.011),WOOD);}
 if(NEAR(V(-.20f+LSW*.5f,.80f,.26f),.24f)){V L(-.215f+LSW,.735f,.275f);V q=p-L;U(h,cap(p,V(-.17,.96,.235),L+V(0,.105f,0),.007,.007),IRON);U(h,box(q,V(0,.075,0),V(.040,.010,.040),.006f),IRON);U(h,box(q,V(0,-.075,0),V(.044,.011,.044),.006f),IRON);U(h,max(len(V(q.x,0,q.z))-.040f+.9f*max(0.f,q.y-.085f),max(.085f-q.y,q.y-.125f))*.7f,IRON);
  V s(fabsf(q.x)-.034f,q.y,fabsf(q.z)-.034f);U(h,max(max(fabsf(s.x),fabsf(s.z))-.0065f,fabsf(q.y)-.075f),IRON);U(h,box(q,V(0,0,0),V(.028,.066,.028),.010f),GLOW);}
 // arms
 F wr=.005f*sinf(p.x*60+p.y*50)+.007f*(fb(p*14)-.4f);F ar=min(smin(cap(p,SN,EN,.082,.066),cap(p,EN,mixv(EN,HN,.80f),.064,.060),.04f),smin(cap(p,SF,EF,.080,.064),cap(p,EF,mixv(EF,HF,.80f),.062,.058),.04f));U(h,ar+wr,COAT);
 for(int i=0;i<2;i++){V e=i?EF:EN,g=i?HF:HN;F tt;V q=along(p,e,g,tt);F L=len(g-e);F r=len(q);U(h,max(fabsf(r-.070f)-.012f,fabsf(tt-L*.68f)-.062f)-.006f-.05f*max(0.f,L*.68f-tt),GLOVE);
  F hd=smin(cap(p,mixv(e,g,.86f),g,.038,.042),ell(p,g+V(.03,-.005,0),V(.052,.040,.036)),.03f);V d=nor(G1-G0);for(int k=0;k<4;k++){V f0=g+d*(.012f+.022f*k)+V(0,i?-.02:.02,i?-.030:.034);hd=smin(hd,cap(p,f0,f0+V(0,i?.035:-.040,i?.055:-.012),.0135,.012),.012f);}U(h,hd,GLOVE);}
 // layered silver shoulder plates
 for(int i=0;i<2;i++){V S=i?SF:SN;if(!NEAR(S,.22f))continue;F z=i?-1.f:1.f;for(int k=0;k<3;k++){V c0=S+V(-.004f,.040f-.052f*k,z*(.004f+.026f*k));V r0(.118f-.010f*k,.074f-.004f*k,.098f-.012f*k);F e=ell(p,c0,r0);e=max(e,c0.y-.018f-p.y);e=max(e,-(e+.022f));U(h,e*.8f,k==2?SILV:SILV);F e2=max(fabsf(e+.004f)-.007f,fabsf(p.y-c0.y+.016f)-.006f);U(h,e2*.8f,GOLD);}}
 // neck, cravat
 U(h,cap(p,V(0,1.50,0),V(.015,1.63,0),.062,.058),SKIN);{F sc=max(fabsf(len(V(p.x-.016f,0,p.z))-.080f)-.024f,fabsf(p.y-1.580f+.20f*p.x)-.040f)-.006f;U(h,sc+.004f*sinf(p.y*150+p.z*60)+.005f*(fb(p*24)-.4f),RED);}
 {F y=p.y-1.52f,R0=.112f+.30f*max(0.f,y),fr=p.x-(.052f-.10f*max(0.f,y));F co=max(fabsf(len(V(p.x+.016f,0,p.z*.94f))-R0)-.0095f,max(max(-y-.03f,y-.200f-.09f*ss(.0f,-.10f,p.x)*0.f),fr))-.003f;U(h,co*.8f,COAT);}
if(NEAR(V(.03,1.80,0),.36f)){
 // head
 V H0(.035,1.735,0);V a=p-H0;V s(a.x,a.y,fabsf(a.z));F f=ell(a,V(-.005,.035,0),V(.100,.105,.079));f=smin(f,ell(a,V(.032,-.045,0),V(.066,.075,.058)),.05f);f=smin(f,ell(a,V(.062,-.098,0),V(.030,.024,.030)),.035f);f=smin(f,cap(s,V(-.02,-.05,.055),V(.045,-.095,.030),.018,.018),.03f);f=smin(f,ell(s,V(.062,-.012,.045),V(.022,.020,.022)),.025f);
 f=smin(f,cap(s,V(.090,.032,.010),V(.078,.030,.052),.012,.010),.018f);f=smax(f,-ell(s,V(.098,.010,.034),V(.020,.014,.018)),.014f);f=smin(f,cap(a,V(.094,.022,0),V(.118,-.026,0),.009,.0135),.014f);f=smin(f,ell(s,V(.108,-.030,.011),V(.010,.008,.009)),.010f);f=smin(f,ell(a,V(.092,-.056,0),V(.013,.0065,.024)),.010f);f=smin(f,ell(a,V(.088,-.070,0),V(.013,.0075,.020)),.010f);f=smax(f,-cap(s,V(.108,-.0625,0),V(.092,-.063,.022),.0022,.002),.004f);f+=.0016f*(fb(a*95)-.4f);f-=.0022f*ss(.4f,1.f,sinf(a.y*230+a.z*a.z*900))*ss(.03f,.055f,a.y)*ss(.05f,.09f,a.x);f+=.0035f*exp(-powf((len(V(s.x-.088f,s.y+.035f,s.z-.040f))-.028f)/.004f,2))*ss(.0f,-.03f,a.y);
 F ear=smax(ell(s,V(-.010,-.005,.080),V(.022,.032,.010)),-ell(s,V(-.004,-.004,.091),V(.012,.020,.008)),.006f);U(h,smin(f,ear,.008f),SKIN);U(h,len(s-V(.0800,.009,.034))-.0122f,EYE);U(h,max(len(s-V(.0800,.009,.034))-.0142f,-(fabsf(s.y-.0085f)-.0042f)),SKIN);
 F hr=smax(ell(a,V(-.020,.030,0),V(.100,.108,.086)),-(.058f-s.x)*-1.f*1.f-0.f,.01f);hr=smax(ell(a,V(-.022,.026,0),V(.100,.112,.087)),max(s.x-.045f+.25f*max(0.f,-a.y),-.075f-a.y),.012f);hr=min(hr,cap(s,V(.018,.02,.078),V(.020,-.050,.070),.011,.007));hr=smin(hr,cap(a,V(-.105,-.03,0),V(-.150,-.20,.02),.026,.012),.03f);U(h,hr+.004f*(ns(V(a.x*50+a.y*30,a.y*26,s.z*210))-.5f)+.0025f*(ns(V(a.x*70,a.y*120+a.x*90,s.z*70))-.5f),HAIR);U(h,len(a-V(-.112,-.055,0))-.029f,LEATH);
 F br=cap(s,V(.105,.035,.013),V(.088,.034,.054),.0075,.0055);U(h,br+.003f*(ns(a*220)-.5f),HAIR);
 {F b=ell(a,V(.066,-.108,0),V(.034,.030,.030));F mo=smin(cap(s,V(.112,-.048,.004),V(.098,-.062,.032),.0075,.006),cap(s,V(.098,-.062,.032),V(.086,-.095,.034),.006,.005),.01f);b=smin(b,mo,.008f);b=smax(b,-cap(s,V(.112,-.0665,0),V(.099,-.068,.016),.0042,.003),.004f);b+=.006f*(ns(V(a.x*170,a.y*34,a.z*190))-.5f);U(h,b*.8f,HAIR);}
 // the hat: tall crown, wide brim that dips front and back, buckled band
 {V q=a-V(-.012,.078,0);F c0=cosf(-.07f),s0=sinf(-.07f);q=V(q.x*c0+q.y*s0,-q.x*s0+q.y*c0,q.z);F an2=atan2f(q.z,q.x),rr=len(V(q.x*.97f,0,q.z*1.02f));F wav=.010f*sinf(an2*2+.4f)+.005f*sinf(an2*5+1)+.24f*max(0.f,fabsf(q.z)-.11f)-.19f*max(0.f,fabsf(q.x)-.12f);F br2=max(fabsf(q.y-wav)-.0065f,rr-.284f-.006f*sinf(an2*3+2))-.003f;
  F R1=.106f-.155f*max(0.f,q.y-.01f);F cr2=smax(len(V(q.x*.98f,0,q.z*1.08f))-R1,max(-q.y,q.y-.168f+.05f*fabsf(q.x+.02f)),.014f)-.006f;U(h,smin(br2,cr2,.022f)*.8f+.004f*(fb(q*26)-.4f),HAT);
  U(h,max(fabsf(len(V(q.x*.98f,0,q.z*1.08f))-.1075f+.10f*max(0.f,q.y-.01f))-.010f,fabsf(q.y-.030f)-.018f)*.8f,LEATH);{V b=V(q.x-.108f*.82f,q.y-.030f,q.z-.058f);U(h,max(max(fabsf(b.y)-.024f,len(V(b.x,0,b.z))-.026f),-max(fabsf(b.y)-.011f,len(V(b.x,0,b.z))-.013f)),SILV);}}
}
 // the crossbow, held at a slant so the bow reads
 if(NEAR(G0+nor(G1-G0)*.36f,.58f)){F tt;V q=along(p,G0,G1,tt);V d=nor(G1-G0),up=nor(V(0,1,0)-d*d.y),sd=cr(d,up);const F RL=.72f;F u0=dot(q,up),v0=dot(q,sd),u=u0*cosf(RL)+v0*sinf(RL),v=-u0*sinf(RL)+v0*cosf(RL);V w(tt,u,v);
  F st=box(w,V(.33,-.012,0),V(.33,.024,.021),.010f);st=smin(st,box(w,V(-.01,-.040,0),V(.085,.052,.022),.018f),.05f);st=smin(st,cap(w,V(.17,-.03,0),V(.145,-.105,0),.020,.018),.03f);U(h,st+.0008f*sinf(tt*200+u*60),WOOD);
  U(h,box(w,V(-.094,-.040,0),V(.008,.054,.024),.006f),SILV);U(h,box(w,V(.60,-.004,0),V(.040,.036,.032),.008f),SILV);U(h,box(w,V(.30,.006,0),V(.035,.024,.028),.006f),IRON);
  {V g=w-V(.705,-.005,0);U(h,len(V(len(V(g.x,0,g.z*.8f))-.040f,g.y,0))-.0085f,IRON);}
  V m(w.x,w.y,fabsf(w.z));F k=BOLT>.5f?0.f:.045f;V e0(.625,.004,0),e1(.590f+k*.4f,.004,.155),e2(.500f+k,.004,.285);F bow=smin(cap(m,e0,e1,.0225,.0180),cap(m,e1,e2,.0180,.0100),.02f);U(h,bow,SILV);U(h,cap(m,e2,e2+V(.022,0,.012),.0120,.0090),GOLD);
  V nk(BOLT>.5f?.315f:.52f,.018,0);U(h,cap(m,e2,nk,.0068,.0068),ROPE);
  if(BOLT>.5f){U(h,cap(w,V(.31,.026,0),V(.70,.026,0),.0095,.0095),WOOD);U(h,cap(w,V(.70,.026,0),V(.80,.026,0),.0205,.002),SILV);}
  U(h,cap(w,V(.24,.022,.036),V(.20,-.02,.052),.009,.009),IRON);}
 // melee: a wooden stake. Casting: a silver cross held up high
 if(HARP==1&&NEAR((A0+A1)*.5f,.24f)){V d=nor(A1-A0);F tt;V q=along(p,A0,A1,tt);F L=len(A1-A0);U(h,max(len(q)-(.0245f*ss(L+.004f,L-.13f,tt)+.002f),max(-tt,tt-L))*.7f,ASH);U(h,max(fabsf(len(q)-.026f)-.005f,fabsf(tt-.045f)-.020f),LEATH);}
 if(HARP==3&&NEAR((A0+A1)*.5f,.30f)){V d=nor(A1-A0);F tt;V q=along(p,A0,A1,tt);V n(cosf(.58f),0,-sinf(.58f));n=nor(n-d*dot(n,d));V b=cr(d,n);V w(tt,dot(q,n),dot(q,b));F L=len(A1-A0);F cr3=min(box(w,V(L*.5f,0,0),V(L*.5f,.021,.014),.006f),box(w,V(L*.66f,0,0),V(.021,.105,.014),.006f));U(h,cr3,SILV);U(h,len(w-V(L*.66f,0,.012))-.020f,GLOW);}
 return h;}
V nrm(V p){F e=.0009f;F a=map(p+V(e,-e,-e)).d,b=map(p+V(-e,-e,e)).d,c=map(p+V(-e,e,-e)).d,d=map(p+V(e,e,e)).d;return nor(V(e,-e,-e)*(a/e)+V(-e,-e,e)*(b/e)+V(-e,e,-e)*(c/e)+V(e,e,e)*(d/e));}
F shad(V p,V l){F r=1,t=.012f;for(int i=0;i<44&&t<1.6f;i++){F d=map(p+l*t).d;r=min(r,.5f+.5f*d/(.045f*t));if(r<0)break;t+=cl(d,.008f,.09f);}r=cl(r);return r*r*(3-2*r);}
F ao(V p,V n){F o=0,s=1;for(int i=1;i<=5;i++){F h=.016f*i*i*.55f+.008f;o+=(h-map(p+n*h).d)*s;s*=.72f;}return cl(1-3.4f*o);}
V env(V r){F u=r.y*.5f+.5f;V c=mixv(V(.10,.09,.09),V(.34,.42,.55),u);F k=ss(.80f,.97f,dot(r,nor(V(.55,.65,.55))));F k2=ss(.86f,.98f,dot(r,nor(V(-.8,.35,.15))));return c+V(2.6,2.3,1.9)*k+V(.5,.9,1.6)*k2;}
struct M{V a;F r,m;};
M mat(int m,V p){F n=fb(p*22),g=fb(p*7+V(3,1,2)),f=ns(p*230);M o={V(.5,.5,.5),.7,0};switch(m){
 case SKIN:{V a=p-V(.035,1.735,0);F st=ss(.012f,-.03f,a.y)*ss(-.06f,.02f,a.x)*(p.y>1.62f);o.a=mixv(V(.60,.37,.27),V(.66,.31,.23),ss(.45f,.75f,n));o.a=mixv(o.a,V(.36,.25,.20),st*(.42f+.35f*ns(p*420)));if(p.y>1.62f)o.a=mixv(o.a,V(.70,.28,.22),.35f*ss(.03f,.0f,len(a-V(.112,-.024,0))));if(a.x>.085f&&fabsf(a.y+.063f)<.012f&&fabsf(a.z)<.024f&&p.y>1.6f)o.a=mixv(o.a,V(.55,.24,.20),.7f);o.a=o.a*(.86f+.28f*n);o.r=.46f;break;}
 case COAT:o.a=mixv(V(.066,.041,.030),V(.034,.025,.021),g)*(.62f+.8f*n)*(.90f+.2f*f);o.a=mixv(o.a,V(.17,.125,.092),.45f*ss(.85f,.36f,p.y)*ss(.30f,.62f,g+.12f));o.r=.40f+.32f*n;break;case GOLD:o.a=mixv(V(.95,.70,.30),V(.46,.31,.12),ss(.42f,.7f,n));o.r=.30f+.25f*n;o.m=1;break;
 case ASH:{F w=fb(V(p.x*40,p.y*10,p.z*40));o.a=mixv(V(.36,.26,.16),V(.18,.12,.07),ss(.3f,.65f,w));o.r=.7f;break;}
 case SILV:o.a=mixv(V(.80,.84,.90),V(.46,.49,.55),ss(.44f,.74f,n));o.r=.25f+.30f*n;o.m=1;break;case GLASS:o.a=V(.07,.30,.44);o.r=.08f;break;case GLOVE:o.a=V(.095,.058,.036)*(.6f+.9f*n);o.r=.45f;break;case GLOW:o.a=V(1,.6,.2);break;
 case WHITE:o.a=V(.36,.32,.245)*(.62f+.6f*n)*(.92f+.16f*f);o.a=mixv(o.a,V(.36,.27,.18),.35f*ss(.5f,.75f,g));o.r=.85f;break;case PANT:o.a=V(.052,.052,.060)*(.6f+.8f*n)*(.92f+.16f*f);o.a=mixv(o.a,V(.13,.11,.10),.45f*ss(.8f,.45f,p.y)*g*1.8f);o.r=.88f;break;
 case BOOT:o.a=V(.045,.032,.026)*(.7f+1.1f*n);o.a=mixv(o.a,V(.15,.11,.08),.55f*ss(.14f,.0f,p.y)*ss(.35f,.7f,g+.1f));o.r=.34f+.35f*g;break;case HAT:o.a=V(.034,.029,.031)*(.6f+1.0f*n);o.r=.55f;break;case HAIR:o.a=mixv(V(.060,.044,.036),V(.20,.155,.125),powf(ns(V(p.x*90,p.y*18,p.z*240)),1.4f)*(.55f+.6f*fb(p*16)));o.r=.48f;break;
 case WOOD:{F w=fb(V(p.x*8,p.y*40,p.z*40));o.a=mixv(V(.30,.135,.055),V(.10,.040,.018),ss(.3f,.65f,w));o.r=.36f;break;}case BRASS:o.a=mixv(V(.78,.52,.22),V(.26,.17,.09),ss(.4f,.72f,n));o.r=.26f+.4f*n;o.m=1;break;case STEEL:o.a=mixv(V(.62,.64,.67),V(.26,.20,.16),ss(.48f,.72f,n));o.r=.24f+.4f*n;o.m=1;break;
 case IRON:o.a=mixv(V(.17,.19,.215),V(.115,.085,.065),ss(.50f,.74f,n));o.r=.42f+.3f*n;o.m=.35f;break;
 case EYE:{V a=p-V(.035,1.735,0);V q=V(a.x,a.y-.010f,fabsf(a.z)-.034f);F r=len(V(0,q.y,a.z*1.f-(a.z>0?.036f:-.030f)));o.a=r<.0028f?V(.01,.01,.01):r<.0062f?V(.16,.27,.36):V(.44,.39,.35);o.r=.10f;break;}
 case LEATH:o.a=V(.17,.085,.042)*(.6f+.9f*n);o.r=.5f;break;case ROPE:o.a=V(.50,.38,.22)*(.6f+.8f*n);o.r=.9f;break;case RED:o.a=V(.155,.014,.022)*(.5f+.9f*n)*(.9f+.2f*f);o.r=.75f;break;}
 return o;}
V shade(V p,V n,V v,int m){if(m==GLOW)return V(2.3,.80,.10)*(.75f+.5f*ns(p*60));M o=mat(m,p);V L[3]={nor(V(.55,.72,.62)),nor(V(-.85,.42,.05)),nor(V(-.1,.15,1))};V C[3]={V(4.0,3.35,2.55),V(.95,1.45,2.3),V(.14,.15,.19)};F A=ao(p,n);V f0=mixv(V(.04,.04,.04),o.a,o.m),df=o.a*(1-o.m),c;
 for(int i=0;i<3;i++){V l=L[i];F nl=dot(n,l),s=i<2?shad(p+n*.006f,l):1;F wrap=m==SKIN?cl((nl+.28f)/1.28f):cl(nl);V h=nor(l+v);F nh=cl(dot(n,h)),vh=cl(dot(v,h)),nv=cl(dot(n,v),.05f,1),a=o.r*o.r,a2=a*a,dd=nh*nh*(a2-1)+1,D=a2/(3.14159f*dd*dd),k=(o.r+1)*(o.r+1)/8,G=cl(nl)/(cl(nl)*(1-k)+k)*nv/(nv*(1-k)+k);V Fr=f0+(V(1,1,1)-f0)*powf(1-vh,5);V sp=Fr*(D*G/(4*nv*max(cl(nl),.05f))*cl(nl));V dif=df*(wrap/3.14159f*1.9f);if(m==SKIN)dif=dif*mixv(V(1.25,.75,.62),V(1,1,1),ss(0,.5f,nl));c=c+(dif+sp)*C[i]*(m==SKIN?mix(.25f,1.f,s):s);}
 {V lp(-.215f+LSW,.735f,.275f);V L2=lp+V(0,0,.10)-p;F d2=dot(L2,L2);c=c+o.a*V(2.2,1.05,.35)*(cl(dot(n,nor(L2))*.7f+.3f)*.020f/(d2+.018f));}V r=n*(2*dot(n,v))-v;V am=mixv(V(.10,.075,.065),V(.17,.20,.27),n.y*.5f+.5f);F fr=powf(1-cl(dot(n,v)),4);c=c+df*am*(A*.95f);c=c+env(r)*(o.m>0?o.a*(1-o.r*.75f):V(1,1,1)*((.04f+.35f*fr)*(1-o.r)))*A;if(m==COAT||m==HAT||m==RED)c=c+o.a*(fr*1.6f*A);return c;}
int main(int ac,char**av){F P[32]={0};for(int i=8;i<ac&&i<40;i++)P[i-8]=atof(av[i]);int k=0;LEAN=P[k++];HIP=P[k++];SWAY=P[k++];AN=V(P[0+3],.11f+P[4],.17);AF=V(P[5],.11f+P[6],-.15);k=7;int gm=P[k++];F gx=P[k++],gy=P[k++],ga=P[k++];HARP=P[k++];F ha=P[k++];HN=V(P[13],P[14],P[15]);HF=V(P[16],P[17],P[18]);LIE=P[19];F hs2=P[20];
 KN=ik(V(0,.95f+HIP,.10),AN,.44,.42,V(1,.1,.05));KF=ik(V(.02,.95f+HIP,-.10),AF,.44,.42,V(1,.1,-.05));
 if(gm==0){V d=nor(V(cosf(ga),sinf(ga),-.30f));G0=V(gx,gy,.27);G1=G0+d*1.0f;HN=G0+d*.155f+V(0,-.045,0);HF=G0+d*.47f+V(0,-.035,.0);}else{G0=V(-.25,1.50,-.22);G1=V(-.31,.64,.20);}
 {V d=nor(V(cosf(ha),sinf(ha),0));A0=HN-d*hs2;A1=A0+d*(HARP==3?.36f:.34f);}BOLT=P[21];LSW=P[22];
 EN=ik(SN,HN,.30,.30,V(-.55,-.75,.45));EF=ik(SF,HF,.30,.31,V(-.25,-.8,-.5));int W=atoi(av[1]),Hh=atoi(av[2]);F yaw=atof(av[3]),cx=atof(av[4]),cy=atof(av[5]),ht=atof(av[6]);const char*out=av[7];vector<unsigned char>I(W*Hh*4);F c=cosf(yaw),s=sinf(yaw);
#pragma omp parallel for schedule(dynamic,4)
 for(int y=0;y<Hh;y++)for(int x=0;x<W;x++){V C;F A=0;for(int k=0;k<4;k++){F u=((x+.25f+.5f*(k&1))/Hh-.5f*W/Hh)*ht+cx,v=(.5f-(y+.25f+.5f*(k>>1))/Hh)*ht+cy;auto T=[&](V q){return V(q.x*c+q.z*s,q.y,-q.x*s+q.z*c);};V o=T(V(u,v,3)),d=T(nor(V(0,-.05f,-1)));o.y+=.15f;F t=1.2f;H h;bool hit=false;for(int i=0;i<190&&t<5;i++){h=map(o+d*t);if(h.d<.0007f){hit=true;break;}t+=h.d*.72f;}if(hit){V p=o+d*t;V col=shade(p,nrm(p),d*-1,h.m);{F g=fb(p*31+V(7,2,5))*.55f+ns(p*170)*.18f;col=col*(.66f*(.72f+.62f*g));}auto ac=[](F x){x=max(0.f,x);return cl(x*(2.51f*x+.03f)/(x*(2.43f*x+.59f)+.14f));};C=C+V(powf(ac(col.x),.4545f),powf(ac(col.y),.4545f),powf(ac(col.z),.4545f));A+=1;}}
  unsigned char*q=&I[(y*W+x)*4];if(A>0){C=C*(1/A);q[0]=C.x*255;q[1]=C.y*255;q[2]=C.z*255;q[3]=A/4*255;}}
 FILE*f=fopen(out,"wb");fwrite(I.data(),1,I.size(),f);fclose(f);}
