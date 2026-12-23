# Dead_Tide: a black wave full of the dead. Original pixel art, 3 frames, moving right
from PIL import Image, ImageDraw
import math,random,sys
W,H,N=110,84,3;out=Image.new('RGBA',(W*N,H),(0,0,0,0))
C=[(10,20,34,255),(14,38,54,255),(18,62,76,255),(26,96,104,255),(48,150,146,255),(120,226,208,255),(226,255,248,255)]
B=(222,214,192,255);BD=(140,132,120,255);K=(6,10,18,255)
SK=["..####..",".######.","########","#..##..#","#..##..#","###..###",".######.",".#.##.#."]
for f in range(N):
    random.seed(4);im=Image.new('RGBA',(W,H),(0,0,0,0));p=im.load();ph=f/N*2*math.pi
    # back slope, crest at x~78, curling lip to the right
    def top(x):
        if x<80:return 78-66*(max(0,x)/80)**1.7+1.6*math.sin(x*.35+ph)
        return 12+((x-80)/14)**2*9
    for x in range(W):
        t=top(x)
        for y in range(H):
            k=max(0,(y-12)/72);face=85-13*math.sin(math.pi*k**.8)+13*k**3       # concave front, the foot runs out ahead
            if y>=t and (x<=face or (y<30 and x<96 and y<t+9)):
                d=(y-t);u=(x+3*math.sin(y*.22+ph))/W
                i=5 if d<2 else 4 if d<4 else 3 if d<8+3*math.sin(x*.3+ph) else 2 if d<20+4*math.sin(x*.2-ph) else 1 if d<40 else 0
                if x>face-3 and y>=30:i=4
                p[x,y]=C[i]
    # streaks
    for i in range(26):
        x=random.randint(8,74);y=int(top(x))+random.randint(9,50)
        for q in range(random.randint(4,11)):
            X=x+q;Y=y-int(q*.55)
            if 0<=X<W and 0<=Y<H and p[X,Y][3]:p[X,Y]=C[3 if i%3 else 4]
    # skulls and reaching hands
    def skull(x,y):
        for j,r in enumerate(SK):
            for i,c in enumerate(r):
                X,Y=x+i,y+j
                if 0<=X<W and 0<=Y<H and p[X,Y][3]:p[X,Y]=(B if c=='#' and i<6 else BD if c=='#' else K if j in(3,4) else p[X,Y])
    for x,y,o in((58,34,0),(42,56,1),(62,50,2),(22,71,1),(54,70,0)):skull(x,y+round(1.5*math.sin(ph+o*2)))
    for x,y,o in((50,46,0),(68,36,1),(33,66,2),(73,60,0)):
        y+=round(2*math.sin(ph+o*2))
        for q in range(9):
            for w in(0,1):
                if p[x+w,y+q][3]:p[x+w,y+q]=BD
        for q in(-1,1,3):
            for z in range(3):
                X,Y=x+q-(1 if q<0 and z else 0),y-z-1
                if 0<=X<W and 0<=Y<H and p[X,Y][3]:p[X,Y]=B
    # foam
    for i in range(70):
        x=random.randint(60,98);y=int(top(min(x,94)))+random.randint(-4,2)+round(math.sin(ph+i))
        if 0<=x<W and 0<=y<H:p[x,y]=C[6 if i%2 else 5]
    for i in range(60):
        x=random.randint(66,109);y=H-1-random.randint(0,6)
        p[x,y]=C[6 if (i+f)%3 else 5]
    out.paste(im,(f*W,0))
out.save(sys.argv[1]);b=Image.new('RGBA',out.size,(58,44,48,255));b.alpha_composite(out);b.resize((out.width*4,out.height*4),0).save('/tmp/wave.png')
