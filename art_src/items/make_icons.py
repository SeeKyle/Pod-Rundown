# 0.12.630 (Kyle): every item gets its own icon. Picks base art that matches the item's name (a Bone Flute is a flute, a Grave Bell is a bell),
# tints it for its element (fire, frost, storm, void, holy, poison, blood), marks its rarity (grimy Crappy ... gold-red Godly rim),
# draws real bottles for potions (liquid colour = what it does), and hand-draws pixel icons the old sheet never had.
import json,re,colorsys,random,math
from PIL import Image,ImageDraw,ImageEnhance
LIB=Image.open('/home/claude/pod2/art_src/items/crawl_gear_lib.png').convert('RGBA')
def cell(i):return LIB.crop(((i%16)*32,(i//16)*32,(i%16)*32+32,(i//16)*32+32))
SRC='/home/claude/pod2/crawl_src.js';s=open(SRC).read();a=s.index('const GEAR_DB=')+len('const GEAR_DB=');b=s.index(';\n',a);DB=json.loads(s[a:b])
# ---------- base art library (cells in the old sheet, picked by eye)
B={'dagger':[2,15,44,45,46,47],'sword':[48,49,50,51,52,53,62,63,54,55],'rapier':[42,43,56,57,58,59],'saber':[64,65,72,73,74,75,76,77],'flamberge':[66,67,68,69,70,71],
 'cleaver':[60,61,96,97],'spear':[144,145,146,147],'trident':[78,79],'axe':[5,80,81,82,83,92,93,94,95],'greataxe':[84,85],'mace':[86,87,88,89,98,99,100,101,7],'hammer':[90,91],
 'bow':[102,103,105,106],'crossbow':[104],'sling':[1],'pistol':[3,107,108,109,153,154,155],'smg':[110,111,112,113,114,115,116,117,121,122],'rifle':[118,119,120,123,124,125,130,131,132,133,134,135,136,137,148,149,150,151,152,156,157],
 'shotgun':[6,128],'launcher':[9,126,138,139,140],'lmg':[129,141,142,127],
 'chest':[16,17,18,19,20,22,23,25,26,27,28,160,164,165,169,171,195,202,203,204],'robe':[21,24,194,196,197,208,209],'helm':[158,170,180,184,185,186,201,205,207],'hood':[159],
 'gloves':[163,167,174,175,176,178,181,183,200],'bracers':[168],'boots':[166,172,173,177,182,199],'pants':[161,198],'shield':[188,189,190,191,192,193],'pauldron':[187],
 'ring':[211,212,213,214,473],'amulet':[215,216,217,218,35],'gem':[478,503,505],'coin':[250,251,468,474,510,461],'chip':[221,222,223],'die':[243,244,245,246,40],'dice':[41],'card':[224],
 'horseshoe':[219],'clover':[220],'book':[39,239,240,241,242],'map':[231],'scroll':[467],'pouch':[37,480],'lockbox':[459,497,509],'key':[229,230],'compass':[227],'watch':[36,252],
 'flashlight':[228],'lighter':[31],'headphones':[226],'mixtape':[225],'walkie':[34],'tags':[38],'medkit':[33],'battery':[32],'cigar':[237],'scales':[477,484,499,506],'chalice':[483],
 'orb':[519,460],'heart':[488],'skull':[502],'boombox':[256],'grenade':[257],'herb':[463,469,476,485,489,492,501,507,511,514],'bottle':[253,254,255]}
# ---------- hand-drawn pixel icons for things the sheet never had
O=(18,10,20,255)
def outline(im):
  px=im.load();W,H=im.size;add=[]
  for y in range(H):
    for x in range(W):
      if px[x,y][3]==0 and any(0<=x+dx<W and 0<=y+dy<H and px[x+dx,y+dy][3]>0 for dx,dy in((1,0),(-1,0),(0,1),(0,-1))):add.append((x,y))
  for x,y in add:px[x,y]=O
  return im
def new():im=Image.new('RGBA',(32,32));return im,ImageDraw.Draw(im)
def shade(c,f):return tuple(max(0,min(255,int(v*f))) for v in c[:3])+(255,)
def D_bell(c=(230,180,50)):
  im,d=new();d.polygon([(16,5),(11,9),(9,20),(6,24),(26,24),(23,20),(21,9)],fill=c);d.polygon([(16,5),(13,9),(12,20),(16,20)],fill=shade(c,1.25));d.rectangle([7,24,25,25],fill=shade(c,.75));d.rectangle([14,3,18,5],fill=shade(c,.8));d.ellipse([14,25,18,29],fill=(120,80,30));return outline(im)
def D_whistle(c=(200,205,215)):
  im,d=new();d.rectangle([6,13,22,20],fill=c);d.ellipse([16,10,28,22],fill=c);d.rectangle([7,13,21,14],fill=shade(c,1.15));d.rectangle([10,16,13,17],fill=(30,30,40));d.line([(4,17),(1,25)],fill=(200,60,60),width=2);return outline(im)
def D_leash(c=(170,60,40)):
  im,d=new();d.arc([4,4,28,28],200,520,fill=c,width=3);d.rectangle([20,20,27,27],fill=(200,200,210));d.rectangle([22,22,25,25],fill=(0,0,0,0));d.ellipse([3,9,9,15],fill=(210,180,60));return outline(im)
def D_collar(c=(150,40,40)):
  im,d=new();d.ellipse([4,8,28,26],outline=c,width=5);d.ellipse([4,8,28,26],outline=shade(c,1.3),width=1);
  for x in (8,16,24):d.rectangle([x-1,9 if x==16 else 12,x+1,11 if x==16 else 14],fill=(220,220,230))
  d.ellipse([13,22,19,29],fill=(230,190,60));return outline(im)
def D_crown(c=(235,190,50)):
  im,d=new();d.polygon([(4,24),(4,10),(10,17),(16,7),(22,17),(28,10),(28,24)],fill=c);d.rectangle([4,22,28,25],fill=shade(c,.75));
  for x,col in((9,(220,40,50)),(16,(60,140,255)),(23,(60,200,90))):d.rectangle([x-1,19,x+1,21],fill=col)
  return outline(im)
def D_candle(c=(235,225,200)):
  im,d=new();d.rectangle([12,12,20,27],fill=c);d.rectangle([12,12,14,27],fill=shade(c,1.1));d.rectangle([9,26,23,28],fill=(150,110,60));d.polygon([(16,3),(13,9),(16,11),(19,9)],fill=(255,170,40));d.point((16,8),fill=(255,250,200));d.line([(16,11),(16,12)],fill=(40,30,30));return outline(im)
def D_palette(c=(200,150,90)):
  im,d=new();d.ellipse([3,6,29,27],fill=c);d.ellipse([7,17,13,23],fill=(0,0,0,0));
  for (x,y),col in zip([(9,10),(15,9),(21,10),(24,16),(20,22)],[(230,50,60),(250,210,50),(70,200,90),(70,150,255),(190,80,230)]):d.ellipse([x-2,y-2,x+2,y+2],fill=col)
  return outline(im)
def D_brush(c=(150,90,50)):
  im,d=new();d.line([(26,5),(11,20)],fill=c,width=3);d.polygon([(11,17),(14,20),(9,26),(5,27),(6,23)],fill=(200,200,210));d.polygon([(5,27),(9,26),(7,24)],fill=(230,60,90));return outline(im)
def D_flute(c=(225,215,190)):
  im,d=new();d.line([(4,26),(27,5)],fill=c,width=4);
  for t in (.35,.5,.65,.8):x=int(4+23*t);y=int(26-21*t);d.point((x,y),fill=(60,40,30))
  return outline(im)
def D_lamp(c=(90,90,100)):
  im,d=new();d.rectangle([10,10,22,25],fill=c);d.rectangle([12,12,20,23],fill=(255,210,90));d.rectangle([14,15,18,21],fill=(255,245,200));d.polygon([(9,10),(16,5),(23,10)],fill=shade(c,1.2));d.arc([12,1,20,9],180,360,fill=c,width=2);d.rectangle([9,25,23,27],fill=shade(c,.8));return outline(im)
def D_chalk(c=(235,235,235)):
  im,d=new();d.polygon([(8,22),(20,8),(24,12),(12,26)],fill=c);d.polygon([(8,22),(12,26),(10,27),(6,24)],fill=(210,210,220));
  for x in range(4,28,4):d.point((x,29),fill=(240,240,240))
  return outline(im)
def D_remote(c=(70,75,85)):
  im,d=new();d.rectangle([11,4,21,28],fill=c);d.rectangle([12,5,13,27],fill=shade(c,1.3));d.ellipse([13,7,19,13],fill=(220,40,50));
  for y in (16,20,24):d.rectangle([13,y,14,y+1],fill=(200,200,210));d.rectangle([18,y,19,y+1],fill=(200,200,210))
  d.line([(16,4),(16,1)],fill=(150,150,160));return outline(im)
def D_frame(c=(200,150,50)):
  im,d=new();d.rectangle([4,6,28,26],fill=c);d.rectangle([8,10,24,22],fill=(130,190,240));d.polygon([(8,22),(14,14),(18,18),(21,15),(24,22)],fill=(80,160,90));d.ellipse([18,11,22,15],fill=(255,230,120));return outline(im)
def D_strings(c=(140,90,50)):
  im,d=new();d.rectangle([5,6,27,8],fill=c);d.rectangle([15,3,17,13],fill=c);
  for x in (7,16,25):d.line([(x,8),(x,24)],fill=(230,230,230))
  d.rectangle([13,22,19,28],fill=(230,170,130));d.rectangle([14,24,15,25],fill=(30,20,20));d.rectangle([17,24,18,25],fill=(30,20,20));return outline(im)
def D_wand(c=(120,80,50),tip=(120,220,255)):
  im,d=new();d.line([(6,27),(21,11)],fill=c,width=3);d.line([(6,27),(9,24)],fill=(200,180,120),width=3);d.ellipse([18,5,27,14],fill=tip);d.ellipse([20,7,23,10],fill=(255,255,255))
  for (x,y) in ((26,4),(28,12),(15,6)):d.point((x,y),fill=tip)
  return outline(im)
def D_staff(c=(110,75,45),tip=(160,120,255)):
  im,d=new();d.line([(5,30),(22,9)],fill=c,width=3);d.arc([16,1,30,15],90,400,fill=shade(c,1.2),width=2);d.ellipse([19,4,27,12],fill=tip);d.ellipse([21,6,23,8],fill=(255,255,255));return outline(im)
def D_whip(c=(120,70,40)):
  im,d=new();d.rectangle([4,22,10,28],fill=(60,40,30));d.line([(9,23),(14,14),(22,10),(27,14),(24,20)],fill=c,width=2);d.point((24,21),fill=(230,60,60));return outline(im)
def D_hat(c=(70,60,150)):
  im,d=new();d.polygon([(17,2),(9,22),(25,22)],fill=c);d.polygon([(17,2),(13,22),(16,22)],fill=shade(c,1.3));d.ellipse([3,19,30,27],fill=shade(c,.85));d.rectangle([10,18,24,20],fill=(230,190,60));d.point((19,12),fill=(255,240,150));d.point((14,16),fill=(255,240,150));return outline(im)
def D_horn(c=(225,205,160)):
  im,d=new();d.polygon([(4,9),(8,6),(22,16),(27,26),(21,24),(12,18)],fill=c);d.polygon([(4,9),(8,6),(10,9),(6,11)],fill=(140,100,60));d.line([(10,10),(22,20)],fill=shade(c,1.1));return outline(im)
def D_bone(c=(230,225,205)):
  im,d=new();d.line([(9,23),(23,9)],fill=c,width=4);
  for (x,y) in ((7,22),(10,25),(22,7),(25,10)):d.ellipse([x-3,y-3,x+3,y+3],fill=c)
  return outline(im)
def D_feather(c=(240,110,40)):
  im,d=new();d.polygon([(25,4),(16,10),(8,22),(12,22),(22,14)],fill=c);d.polygon([(25,4),(20,12),(14,18),(22,10)],fill=(255,210,80));d.line([(25,4),(5,28)],fill=(240,230,210));return outline(im)
def D_lens(c=(160,120,255)):
  im,d=new();d.ellipse([5,5,27,27],fill=shade(c,.6));d.ellipse([8,8,24,24],fill=c);d.ellipse([12,12,20,20],fill=(30,10,40));d.ellipse([12,10,15,13],fill=(255,255,255));return outline(im)
def D_glove(c=(150,100,60)):
  im,d=new();d.rectangle([9,14,23,27],fill=c);
  for x in (9,13,17):d.rectangle([x,6,x+3,15],fill=c)
  d.rectangle([21,12,25,19],fill=c);d.rectangle([9,24,23,27],fill=shade(c,.7));d.line([(10,7),(10,22)],fill=shade(c,1.2));return outline(im)
def D_harness(c=(130,80,45)):
  im,d=new();d.line([(6,6),(26,26)],fill=c,width=4);d.line([(26,6),(6,26)],fill=c,width=4);d.ellipse([12,12,20,20],fill=(220,190,70));d.ellipse([14,14,18,18],fill=(0,0,0,0));return outline(im)
def D_hive(c=(230,170,40)):
  im,d=new();
  for i,(w,y) in enumerate([(10,5),(16,9),(20,13),(20,17),(16,21),(10,25)]):d.rectangle([16-w//2,y,16+w//2,y+3],fill=c if i%2 else shade(c,.8))
  d.ellipse([14,20,18,24],fill=(40,25,10));return outline(im)
def D_totem(c=(120,80,50)):
  im,d=new();d.rectangle([11,4,21,28],fill=c);d.rectangle([11,4,21,6],fill=shade(c,1.3));
  for y,col in((8,(230,60,60)),(16,(60,200,230)),(23,(240,200,60))):d.rectangle([13,y,14,y+1],fill=col);d.rectangle([18,y,19,y+1],fill=col)
  d.polygon([(6,10),(11,8),(11,13)],fill=shade(c,1.2));d.polygon([(26,10),(21,8),(21,13)],fill=shade(c,1.2));return outline(im)
def D_phylactery(c=(90,220,150)):
  im,d=new();d.polygon([(16,3),(24,12),(16,29),(8,12)],fill=shade(c,.55));d.polygon([(16,6),(21,12),(16,25),(11,12)],fill=c);d.point((15,10),fill=(255,255,255));d.rectangle([14,1,18,3],fill=(200,200,210));return outline(im)
def D_servo(c=(160,165,175)):
  im,d=new();d.ellipse([6,6,26,26],fill=c);
  for k in range(8):an=k*math.pi/4;x=16+12*math.cos(an);y=16+12*math.sin(an);d.rectangle([x-2,y-2,x+2,y+2],fill=c)
  d.ellipse([12,12,20,20],fill=(60,60,70));return outline(im)
def D_knife(c=(210,215,225)):
  im,d=new();d.polygon([(6,26),(22,8),(26,6),(24,10),(9,28)],fill=c);d.line([(22,8),(9,26)],fill=(255,255,255));d.rectangle([4,26,9,30],fill=(110,70,40));return outline(im)
CUSTOM={'bell':D_bell,'whistle':D_whistle,'leash':D_leash,'collar':D_collar,'crown':D_crown,'candle':D_candle,'palette':D_palette,'brush':D_brush,'flute':D_flute,'lamp':D_lamp,'chalk':D_chalk,
 'remote':D_remote,'frame':D_frame,'strings':D_strings,'wand':D_wand,'staff':D_staff,'whip':D_whip,'hat':D_hat,'horn':D_horn,'bone':D_bone,'feather':D_feather,'lens':D_lens,'glove2':D_glove,
 'harness':D_harness,'hive':D_hive,'totem':D_totem,'phylactery':D_phylactery,'servo':D_servo,'knife2':D_knife}
# ---------- name -> what it is
KW=[(r'exo',('chest',None)),(r'grenade|bandolier',('grenade',None)),(r'lockpick',('key',None)),(r'hard hat|helm',('helm',None)),(r'elixir|tonic',('bottle',None)),(r'\bdice\b',('dice',None)),(r'\bdie\b',('die',None)),(r'grimoire|spellbook|codex|tome|book|manual|journal',('book',None)),(r'\bwand\b',('wand',None)),(r'staff',('staff',None)),(r'\bwhip\b|\bcrop\b',('whip',None)),
 (r'whistle|bird call',('whistle',None)),(r'leash',('leash',None)),(r'collar',('collar',None)),(r'crown',('crown',None)),(r'candle',('candle',None)),(r'palette',('palette',None)),
 (r'brush',('brush',None)),(r'flute',('flute',None)),(r'lamp|lantern',('lamp',None)),(r'chalk',('chalk',None)),(r'remote',('remote',None)),(r'frame',('frame',None)),(r'strings|puppet',('strings',None)),
 (r'wizard hat|witch hat|\bhat\b',('hat',None)),(r'\bhorn\b|tuning fork',('horn',None)),(r'finger bone|\bbone\b',('bone',None)),(r'feather',('feather',None)),(r'eye of|focus|lens|\borb\b|crystal orb',('lens',None)),
 (r'harness',('harness',None)),(r'hive',('hive',None)),(r'totem|sigil|oath|menagerie|reliquary',('totem',None)),(r'phylactery',('phylactery',None)),(r'servo',('servo',None)),(r'\bbaton\b',('wand',None)),
 (r'\bbell\b',('bell',None)),(r'treat pouch|pouch|\bbag\b|pack\b',('pouch',None)),(r'heart of',('heart',None)),
 (r'gauntlet|gloves?\b',('gloves',None)),(r'bracer',('bracers',None)),(r'boots|shoes|sabatons|greaves',('boots',None)),(r'pants|leggings',('pants',None)),(r'shield|buckler',('shield',None)),
 (r'pauldron|mantle|shoulder',('pauldron',None)),(r'helm|cap\b|coif',('helm',None)),(r'hood',('hood',None)),(r'robe|cloak|cape|coat|mantle|gambeson',('robe',None)),
 (r'ring\b',('ring',None)),(r'amulet|pendant|necklace|tags',('amulet',None)),(r'gem\b|diamond|ruby|sapphire',('gem',None)),(r'coin|penny|doubloon|dollar',('coin',None)),(r'\bchip\b',('chip',None)),
 (r'\bcard|hearts\b',('card',None)),(r'horseshoe',('horseshoe',None)),(r'clover|foot\b',('clover',None)),(r'map\b',('map',None)),(r'scroll',('scroll',None)),
 (r'lockbox',('lockbox',None)),(r'keys?\b',('key',None)),(r'compass',('compass',None)),(r'watch',('watch',None)),(r'flashlight',('flashlight',None)),(r'lighter',('lighter',None)),(r'headphones',('headphones',None)),
 (r'mixtape',('mixtape',None)),(r'walkie',('walkie',None)),(r'cigar',('cigar',None)),(r'scales',('scales',None)),(r'chalice|cup',('chalice',None)),(r'boombox',('boombox',None)),(r'\bcan\b|soda|shake|drink|vial',('bottle',None)),
 (r'knife',('knife2',None)),(r'charm',('herb',None)),(r'relic|sun\b|god\b|saint',('amulet',None)),
 # weapons
 (r'crossbow',('crossbow',None)),(r'slingshot',('sling',None)),(r'longbow|\bbow\b',('bow',None)),(r'revolver|pistol|broomhandle|tokarev|nagant|cylinder',('pistol',None)),(r'smg|tommy',('smg',None)),
 (r'shotgun|double-barrel|sawed-off|blunderbuss',('shotgun',None)),(r'launcher|bazooka|cannon',('launcher',None)),(r'lmg|\bmg\b|gatling',('lmg',None)),(r'rifle|carbine|sniper|musket|garand|lure',('rifle',None)),
 (r'gun\b',('rifle',None)),(r'shiv|dagger',('dagger',None)),(r'rapier',('rapier',None)),(r'scimitar|falchion|saber',('saber',None)),(r'flamberge',('flamberge',None)),(r'cleaver|machete|chainsaw',('cleaver',None)),
 (r'trident|fork',('trident',None)),(r'spear|halberd|pike',('spear',None)),(r'greataxe',('greataxe',None)),(r'\baxe|woods',('axe',None)),(r'warhammer|hammer',('hammer',None)),(r'mace|flail|morningstar|bat\b|crowbar',('mace',None)),
 (r'claymore|broadsword|longsword|sword|blade|shortsword|creation',('sword',None)),(r'plate|vest|shirt|suit|jacket|jerkin|hauberk|breastplate|exo|\bdo\b|pads|rag',('chest',None))]
FALL={'W':{'melee':'sword','gun':'rifle','bow':'bow'},'A':'chest','T':'herb'}
def kind(d):
  n=d['n'].lower()
  for rx,(k,_) in KW:
    if re.search(rx,n):
      if d['s']=='W' and k in ('herb','pouch','amulet','gem','totem','bell','lens','book'):continue   # a weapon is never a trinket picture
      if d['s']=='A' and k in ('sword','rifle','pistol','bow','axe','mace','herb'):continue
      return k
  f=FALL[d['s']];return f[d['k']] if isinstance(f,dict) else f
# ---------- element tint from the name and its procs
EL=[(r'ember|fire|phoenix|hellfire|flame|sun\b|burn|red god|crimson sun|magma',(.04,1.25)),(r'frost|ice|cold|winter|snow|glacier',(.57,1.1)),(r'storm|thunder|lightning|spark|volt|tesla',(.52,1.3)),
 (r'void|shadow|witch|hex|lich|eldritch|night|grave|necro|cursed',(.78,1.15)),(r'holy|saint|blessed|angel|golden|gold\b|church|divine|light',(.13,1.2)),(r'venom|poison|toxic|acid|bile|hive|thorn|bark|whisper',(.3,1.2)),
 (r'blood|vampire|crimson|bloodgold',(.98,1.3)),(r'star|arcane|rune|runed|mage|sigil|spell',(.72,1.25))]
def element(d):
  n=d['n'].lower()
  for rx,h in EL:
    if re.search(rx,n):return h
  return None
def tint(im,hue,sat):
  im=im.copy();px=im.load()
  for y in range(32):
    for x in range(32):
      r,g,b,a=px[x,y]
      if a==0:continue
      h,l,s2=colorsys.rgb_to_hls(r/255,g/255,b/255)
      if s2<.12 and l>.75:continue
      if s2>.12:h=hue;s2=min(1,max(s2,.35)*sat)
      else:continue
      r2,g2,b2=colorsys.hls_to_rgb(h,l,s2);px[x,y]=(int(r2*255),int(g2*255),int(b2*255),a)
  return im
def hueshift(im,dh,sat=1.0):
  im=im.copy();px=im.load()
  for y in range(32):
    for x in range(32):
      r,g,b,a=px[x,y]
      if a==0:continue
      h,l,s2=colorsys.rgb_to_hls(r/255,g/255,b/255)
      if s2>.15:h=(h+dh)%1;s2=min(1,s2*sat)
      r2,g2,b2=colorsys.hls_to_rgb(h,l,s2);px[x,y]=(int(r2*255),int(g2*255),int(b2*255),a)
  return im
def rim(im,cols,every=3):
  im=im.copy();px=im.load()
  for y in range(32):
    for x in range(32):
      if px[x,y][3]>0 and any(not(0<=x+dx<32 and 0<=y+dy<32) or px[x+dx,y+dy][3]==0 for dx,dy in((1,0),(-1,0),(0,1),(0,-1))):px[x,y]=cols[0] if (x+y)%every else cols[1]
  return im
def rarity(im,r,seed):
  rnd=random.Random(seed)
  if r==0:
    im=ImageEnhance.Color(im).enhance(.35);im=ImageEnhance.Brightness(im).enhance(.8);px=im.load()
    for k in range(16):
      x,y=rnd.randint(4,27),rnd.randint(4,27)
      if px[x,y][3]>0:px[x,y]=(90,70,45,255)
    return im
  if r==5:im=ImageEnhance.Color(im).enhance(1.25)
  if r==6:
    im=ImageEnhance.Color(im).enhance(1.3);px=im.load()
    for k in range(5):
      x,y=rnd.randint(2,29),rnd.randint(2,29)
      if px[x,y][3]==0:px[x,y]=(220,150,255,255)
  if r==7:im=rim(ImageEnhance.Color(im).enhance(1.4),[(255,200,60,255),(200,20,30,255)])
  return im
# ---------- potions: real bottles, liquid = what it does
PCOL={'heal':(220,40,50),'regen':(70,200,80),'shield':(200,180,120),'haste':(250,220,40),'rage':(170,10,30),'iron':(150,160,175),'focus':(60,220,230),'swift':(150,240,140),'mana':(60,110,255),
 'cleanse':(200,250,240),'vamp':(110,0,30),'fire':(255,120,20),'acid':(170,230,30),'frost':(150,220,255),'holy':(255,235,140),'boom':(255,90,30),'stunf':(255,255,160),'web':(210,210,220),
 'mist':(170,240,200),'cheer':(240,160,40),'ward':(170,110,255)}
def bottle(shape,col,mode):
  im,d=new();glass=(150,175,200,255);dark=shade(col,.7);hi=shade(col,1.3)
  if shape==0:   # round flask
    d.ellipse([7,11,25,29],fill=glass);d.chord([8,15,24,28],0,180,fill=col);d.rectangle([13,5,19,12],fill=glass);d.rectangle([8,22,24,22],fill=hi)
  elif shape==1:   # tall vial
    d.rectangle([11,7,21,28],fill=glass);d.rectangle([12,13,20,27],fill=col);d.rectangle([12,13,20,13],fill=hi)
  elif shape==2:   # square jar
    d.rectangle([8,11,24,28],fill=glass);d.rectangle([9,16,23,27],fill=col);d.rectangle([9,16,23,16],fill=hi);d.rectangle([11,7,21,11],fill=glass)
  elif shape==3:   # cone flask
    d.polygon([(13,6),(19,6),(19,12),(26,28),(6,28),(13,12)],fill=glass);d.polygon([(10,19),(22,19),(25,27),(7,27)],fill=col);d.line([(10,19),(22,19)],fill=hi)
  else:   # heart bottle
    d.ellipse([6,12,17,23],fill=glass);d.ellipse([15,12,26,23],fill=glass);d.polygon([(7,19),(25,19),(16,29)],fill=glass);d.ellipse([7,15,16,22],fill=col);d.ellipse([16,15,25,22],fill=col);d.polygon([(8,20),(24,20),(16,28)],fill=col);d.rectangle([13,7,19,12],fill=glass)
  d.rectangle([13,3,19,6],fill=(150,100,55));d.rectangle([13,3,19,3],fill=(190,140,80))   # cork
  d.point((10,14) if shape!=1 else (13,9),fill=(255,255,255))
  if mode=='throw':d.line([(19,4),(24,0)],fill=(230,230,200),width=2);d.point((25,0),fill=(255,180,40))   # a rag fuse
  if mode=='team':
    for x,y in ((4,8),(27,10),(25,4)):d.point((x,y),fill=hi)
  im=outline(im)
  d=ImageDraw.Draw(im);d.line([(10,9),(10,12)] if False else [(0,0),(0,0)],fill=(0,0,0,0))
  return im
# ---------- build
used={}
out=Image.new('RGBA',(512,((len(DB)+15)//16)*32))
for dd in DB:
  r=dd['r'];iid=dd['id']
  if dd['s']=='P':
    U=dd.get('u',{});e=U.get('e','heal');col=PCOL.get(e,(200,60,200));shape=(iid*7)%5;ic=bottle(shape,col,U.get('m','drink'))
  else:
    k=kind(dd);n=used.get(k,0);used[k]=n+1
    if k in CUSTOM:
      ic=CUSTOM[k]();ic=hueshift(ic,(n%5)*.06-.12) if n else ic
    else:
      L=B[k];ic=cell(L[n%len(L)])
      if n>=len(L):ic=hueshift(ic,((n//len(L))*.17)%1,1.1)   # a second lap through the pictures: shifted colours so twins don't look the same
    el=element(dd)
    if el and r>=1:ic=tint(ic,*el)
  ic=rarity(ic,r,iid)
  out.paste(ic,((iid%16)*32,(iid//16)*32),ic)
out.save('/home/claude/pod2/crawl_gear.png')
import collections;print('icons',len(DB),collections.Counter(kind(d) for d in DB if d['s']!='P').most_common(12))
