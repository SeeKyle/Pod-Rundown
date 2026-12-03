"""0.12.595 (Kyle): Quarantine Zone buildings of their own (not the downtown ones), warmer and less blue.
Draws a 1088x300 strip in the city strip's layout (storefront band 266-292, sidewalk below) and returns it with shop/opening spots."""
import random
from PIL import Image, ImageDraw
def make(city_mid):
    R=random.Random(11);W,H=1088,300;im=Image.new('RGBA',(W,H));d=ImageDraw.Draw(im)
    PAL=[((56,38,34),(42,28,26)),((62,54,46),(46,40,34)),((46,44,40),(34,32,30)),((60,42,32),(44,30,24)),((40,38,40),(30,28,30)),((66,58,48),(50,44,36))]
    x=0;B=[];shops=[];openB=[]
    kinds=['pharmacy','pawn','deli','hardware','grocery','liquor','bank']
    while x<W:
        w=R.randrange(72,150);w=min(w,W-x) if W-x>=60 else W-x
        top=R.randrange(30,190);col,dk=R.choice(PAL);B.append((x,w,top))
        d.rectangle([x,top,x+w-1,266],fill=col+(255,))
        # brick / panel texture
        for y in range(top,266,3):
            for xx in range(x+(y//3%2)*3,x+w,6):d.point((xx,y),fill=dk+(255,))
        d.line([(x,top),(x+w-1,top)],fill=tuple(min(255,c+40) for c in col)+(255,));d.rectangle([x,top+1,x+w-1,top+3],fill=dk+(255,))
        d.line([(x,top),(x,266)],fill=(30,24,24,255));d.line([(x+w-1,top),(x+w-1,266)],fill=(30,24,24,255))
        # collapsed corner now and then
        if R.random()<.35:
            cw=R.randrange(12,30);side=R.random()<.5;cx0=x if side else x+w-cw
            for k in range(cw):
                hgt=int((cw-k if side else k)*R.uniform(.6,1.2))
                d.line([(cx0+k,top),(cx0+k,top+hgt)],fill=(0,0,0,0))
        # windows
        ww,wh=4,6;gx=R.choice([7,8,9]);gy=R.choice([9,10,11])
        for wy in range(top+8,252,gy):
            for wx in range(x+6,x+w-ww-4,gx):
                r=R.random()
                if r<.025:c=[(255,130,40),(255,200,90)]   # burning
                elif r<.12:c=[(84,60,40),(64,44,28)]   # boarded
                elif r<.16:c=[(130,118,84),(100,92,66)]   # lit (dim yellow)
                else:c=[(16,14,16),(26,22,24)]
                d.rectangle([wx,wy,wx+ww-1,wy+wh-1],fill=c[0]+(255,));d.line([(wx,wy+wh//2),(wx+ww-1,wy+wh//2)],fill=c[1]+(255,))
                if r<.025:
                    d.rectangle([wx-1,wy-1,wx+ww,wy+wh],outline=(255,140,50,80))
                    for k in range(1,5):d.point((wx+2+R.randrange(-1,2),wy-2-k*3),fill=(40,34,34,120))   # a wisp of smoke
                if c[0]==(84,60,40):d.line([(wx,wy+1),(wx+ww-1,wy+wh-2)],fill=(70,48,30,255))
        # fire escape
        if R.random()<.5 and w>90:
            fx=x+R.randrange(10,w-40)
            for wy in range(top+20,252,gy*2):
                d.rectangle([fx,wy,fx+28,wy],fill=(40,34,34,255));d.line([(fx,wy-5),(fx+28,wy-5)],fill=(40,34,34,180))
                d.line([(fx+4,wy),(fx+24,wy+gy*2)],fill=(40,34,34,200))
        # roof stuff
        if R.random()<.45 and top>40:
            tx=x+R.randrange(8,max(9,w-26));d.rectangle([tx,top-14,tx+14,top-4],fill=(84,62,46,255));d.polygon([(tx-1,top-14),(tx+7,top-20),(tx+15,top-14)],fill=(60,44,34,255))
            for k in (2,12):d.line([(tx+k,top-4),(tx+k,top)],fill=(50,40,34,255))
        if R.random()<.3 and w>100 and top>60:   # a billboard
            bx=x+R.randrange(6,w-60);txtc=R.choice([('EVACUATE',(220,60,50)),('CDC',(230,230,220)),('STAY INSIDE',(232,200,40))])
            d.rectangle([bx,top-30,bx+54,top-12],fill=(30,28,28,255));d.rectangle([bx+1,top-29,bx+53,top-13],fill=(70,64,56,255))
            d.text((bx+4,top-27),txtc[0],fill=txtc[1]+(255,))
            for k in (8,46):d.line([(bx+k,top-12),(bx+k,top)],fill=(40,36,34,255))
        # street level: boarded / shuttered storefront band
        d.rectangle([x,266,x+w-1,292],fill=(34,28,28,255));d.line([(x,266),(x+w-1,266)],fill=(90,74,62,255))
        for sx in range(x+4,x+w-14,22):
            if R.random()<.6:
                d.rectangle([sx,272,sx+16,291],fill=(64,58,54,255))
                for yy in range(273,291,2):d.line([(sx,yy),(sx+16,yy)],fill=(50,46,44,255))
            else:
                d.rectangle([sx,272,sx+16,291],fill=(110,80,50,255));d.line([(sx,276),(sx+16,284)],fill=(80,56,34,255));d.line([(sx,286),(sx+16,280)],fill=(80,56,34,255))
        cx=x+w/2
        if w>=80 and R.random()<.55:shops.append([round(cx,1),R.choice(kinds),min(70,w-10)])
        elif w>=60:openB.append([round(cx,1),min(60,w-10)])
        x+=w
    # graffiti & blood on the street level
    for i in range(18):
        gx=R.randrange(0,W-20);gy=R.randrange(268,288);c=R.choice([(200,40,40),(230,230,230),(120,200,90),(232,200,40)])
        for k in range(R.randrange(6,16)):d.point((gx+k,gy+int(2*__import__('math').sin(k*.8))),fill=c+(220,))
    im.alpha_composite(city_mid.crop((0,292,W,300)),(0,292))
    return im,shops,openB
