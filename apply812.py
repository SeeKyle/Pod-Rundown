import json,re,sys
HK={'tg':'teeg','en':'eng','ks':'seekyle','bb':'broodbot','jp':'jp','ed':'edward','cz':'cheez','dr':'druid','tw':'chibi','kn':'knight','so':'soldier','lj':'lumberjack','ar':'archer','fa':'falconer','gb':'gambler','pa':'painter','fl':'flannel','al':'alchemist','cu':'cultist','sh':'shoshi','bu':'bub'}
sys.path.insert(0,'/tmp/tt');from spec812 import S,MOVES
p='/home/claude/pod2/crawl_src.js';s=open(p).read()
L=s.split('\n')
def find(id):
  ix=[i for i,l in enumerate(L) if l.lstrip().startswith('["%s",'%id)]
  assert len(ix)==1,(id,ix);return ix[0]
def parse(i):
  l=L[i];ind=re.match(r'\s*',l).group(0);body=l.strip()
  # split json part and suffix
  dec=json.JSONDecoder();obj,end=dec.raw_decode(body);return ind,obj,body[end:]
for id,(nm,ic,pts,req,eff,txt,fb) in S.items():
  i=find(id);ind,o,suf=parse(i)
  n=[id,o[1],nm,ic,pts,req,eff,txt]+([fb] if fb else [])
  L[i]=ind+json.dumps(n,ensure_ascii=False,separators=(',',':'))+suf
for hero,mv in MOVES.items():
  for id,t in mv.items():
    i=find(id);ind,o,suf=parse(i);o[1]=t;L[i]=ind+json.dumps(o,ensure_ascii=False,separators=(',',':'))+suf
NOREORDER='--noreorder' in sys.argv
# reorder each hero's talent lines: by tier, and within tier follow parent's row
heroes={}
for i,l in enumerate(L):
  m=re.match(r'\s*\["([a-z]+)(\d+)",',l)
  if m and '"' in l[:8]:heroes.setdefault(m.group(1),[]).append(i)
for px,ix in ([] if NOREORDER else heroes.items()):
  if len(ix)!=21:continue
  if ix[-1]-ix[0]!=20:print('noncontig',px);continue
  items=[parse(i) for i in ix];last_suf=items[-1][2]
  objs=[x[1] for x in items];ind=items[0][0]
  by={o[0]:o for o in objs};row={}
  out=[]
  for t in range(7):
    tier=[o for o in objs if o[1]==t]
    slots=[None]*3;rest=[]
    for o in tier:
      pr=row.get(o[5]) if o[5] else None
      if pr is not None and slots[pr] is None:slots[pr]=o
      else:rest.append(o)
    # place fork siblings adjacent: rest fill
    for o in rest:
      j=slots.index(None);slots[j]=o
    for j,o in enumerate(slots):row[o[0]]=j;out.append(o)
  for k,i in enumerate(ix):
    o=out[k];suf=',' if k<20 else last_suf
    L[i]=ind+json.dumps(o,ensure_ascii=False,separators=(',',':'))+suf
open(p,'w').write('\n'.join(L));print('ok')
import os
if os.path.exists('/tmp/tt/perm.json') and '--perm' in sys.argv:
  P=json.load(open('/tmp/tt/perm.json'))
  L=open(p).read().split('\n')
  heroes={}
  for i,l in enumerate(L):
    m=re.match(r'\s*\["([a-z]+)(\d+)",',l)
    if m:heroes.setdefault(m.group(1),[]).append(i)
  pxk={}
  for px,ix in heroes.items():
    if len(ix)!=21:continue
    items=[parse(i) for i in ix];objs=[x[1] for x in items];ind=items[0][0];last=items[-1][2]
    k=[h for h in P if P[h] and h.startswith('_')==False and px==PX.get(h)] if False else None
    hk=HK.get(px)
    if not hk or hk not in P:continue
    pm=P[hk];out=[]
    for t in range(7):
      tier=[o for o in objs if o[1]==t];new=[None]*len(tier)
      for i,o in enumerate(tier):new[pm[i]]=o
      out+=new
    for k2,i in enumerate(ix):
      L[i]=ind+json.dumps(out[k2],ensure_ascii=False,separators=(',',':'))+(',' if k2<20 else last)
  open(p,'w').write('\n'.join(L));print('permuted')
