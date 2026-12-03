import random
from PIL import Image, ImageDraw
R=random.Random(5)
W,H=150,86;im=Image.new('RGBA',(W,H));d=ImageDraw.Draw(im)
OUT=(30,20,28,255);DK=(58,44,46,255);TAN=(176,142,104,255);TAN2=(150,118,86,255);BR=(104,84,78,255);BR2=(84,66,62,255);HI=(214,186,146,255)
TR=(36,30,32,255);TR2=(70,62,64,255);WH=(96,88,90,255)
# tracks: far side peeks above, near side along the bottom (3/4 view: front at left, a little toward us)
d.polygon([(14,58),(30,50),(132,50),(146,60),(140,78),(122,84),(24,84),(10,74)],fill=TR,outline=OUT)
for i in range(7):   # road wheels on the near side
    cx=34+i*15;d.ellipse([cx-7,64,cx+7,80],fill=WH,outline=OUT);d.ellipse([cx-3,69,cx+3,75],fill=TR2)
for x in range(16,144,4):d.line([(x,82),(x+2,84)],fill=TR2)   # tread teeth
for x in range(20,140,5):d.point((x,52),fill=TR2)
# hull: side plane + the sloped front plate (front faces left and a bit toward us)
d.polygon([(8,52),(22,40),(128,40),(146,50),(140,62),(18,62)],fill=TAN,outline=OUT)   # deck
d.polygon([(8,52),(18,62),(18,66),(6,58)],fill=BR,outline=OUT)   # front plate
d.polygon([(18,62),(140,62),(138,68),(20,68)],fill=BR2,outline=OUT)   # side skirt
d.line([(22,41),(127,41)],fill=HI)
for x0,y0,w in ((34,44,20),(70,46,26),(110,43,18)):   # camo blotches
    d.ellipse([x0,y0,x0+w,y0+8],fill=BR)
d.rectangle([128,44,140,50],fill=DK,outline=OUT)   # engine grille
for x in range(130,140,2):d.line([(x,45),(x,49)],fill=BR2)
# turret (3/4: angled front cheeks at left)
d.polygon([(44,40),(52,24),(104,22),(116,30),(114,42),(50,44)],fill=TAN2,outline=OUT)
d.polygon([(44,40),(52,24),(58,26),(54,42)],fill=BR,outline=OUT)   # left cheek (front face)
d.line([(53,25),(103,23)],fill=HI)
d.ellipse([74,26,98,36],fill=BR,outline=None)
d.ellipse([88,16,104,26],fill=DK,outline=OUT);d.ellipse([91,18,101,23],fill=BR)   # commander's hatch
d.line([(108,24),(110,0)],fill=(160,140,120,255),width=1)   # antenna
# gun: points front-left and slightly toward us
d.polygon([(4,36),(46,30),(48,35),(6,41)],fill=DK,outline=OUT);d.rectangle([0,34,8,42],fill=DK,outline=OUT);d.ellipse([1,36,5,40],fill=(10,8,8,255))
d.line([(8,36),(46,31)],fill=TR2)
d.rectangle([46,28,56,38],fill=BR2,outline=OUT)   # mantlet
# run-down: rust, scratches, dirt, blood
px=im.load()
for y in range(H):
    for x in range(W):
        c=px[x,y]
        if c[3] and c!=OUT and R.random()<.14:px[x,y]=(int(c[0]*.78),int(c[1]*.74),int(c[2]*.72),255)
for i in range(16):
    x0=R.randrange(10,140);y0=R.randrange(26,66)
    for k in range(R.randrange(4,12)):
        x=x0+R.randrange(-3,4);y=y0+R.randrange(-2,3)+k//3
        if 0<=x<W and 0<=y<H and px[x,y][3]:px[x,y]=R.choice([(120,12,16,255),(150,20,24,255),(90,8,12,255)])
    for k in range(R.randrange(2,8)):
        if y0+k<H and px[x0,y0+k][3]:px[x0,y0+k]=(110,10,14,255)
im=im.crop(im.getbbox());im.save('/tmp/mil/n_tank.png')
im.resize((im.size[0]*4,im.size[1]*4),Image.NEAREST).save('/tmp/mil/z_tank.png');print(im.size)
