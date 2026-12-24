from meat_runfire_parts import *
# 0.12.952/953 (Kyle): Meat's walk-and-fire and run-and-fire rows: his running legs + his real firing upper body (level, up, down). Rows 19-24 of crawl_meat.png
import sys;S=S[:19*FH]
import meat_runfire_parts as mk;mk.S=S
def comp(lr,li,ur,ui):
    L=fr(lr,li);U=fr(ur,ui);lx,ly,_=buckle(L);ux,uy,_=buckle(U);lx,ly,ux,uy=map(lambda v:int(round(v)),(lx,ly,ux,uy))
    Y,X=np.mgrid[0:FH,0:FW];dx,dy=X-lx,Y-ly
    L[(dy<=2)|((dx>=15)&(dy<=12))|((dx>=22)&(dy<=14))]=0
    dx,dy=X-ux,Y-uy;m=(dy<=3)|((dx>=10)&(dy<=6)&(dx<18))|((dx>=18)&(dy<=10))|((dx>=23)&(dy<=26))
    # drop specks of the firing frame's own leg
    U[~m]=0;U=np.roll(U,(ly-uy,lx-ux),(0,1))
    o=Image.fromarray(L);o.alpha_composite(Image.fromarray(U));o=np.array(o)
    from scipy import ndimage as nd
    lab,n=nd.label(o[...,3]>0,np.ones((3,3)));sz=nd.sum(o[...,3]>0,lab,range(1,n+1))
    for k,v in enumerate(sz):
        if v<40:o[lab==k+1]=0
    return o
rows=[]
for lr in(5,6):
    for ur in(7,8,9):rows.append(np.concatenate([comp(lr,i,ur,i%4) for i in range(8)],1))
new=np.concatenate(rows,0)
Image.fromarray(np.concatenate([S,new],0)).save('crawl_meat.png');print(np.concatenate([S,new],0).shape)
pv=new;bg=Image.new('RGBA',(pv.shape[1],pv.shape[0]),(120,120,140,255));bg.alpha_composite(Image.fromarray(pv))
w=Image.new('RGB',(1600,780));
for r in range(6):w.paste(bg.crop((0,r*176+40,1600,r*176+170)).convert('RGB'),(0,r*130))
w.save('b.png')
z=bg.crop((0,3*176+40,800,3*176+176)).resize((1600,272),0).convert('RGB');z.save('c.png');q=bg.crop((0,5*176+40,800,5*176+176)).resize((1600,272),0).convert('RGB');k=Image.new('RGB',(1600,544));k.paste(z,(0,0));k.paste(q,(0,272));k.save('c.png')
