import json,re,collections
B='/home/claude/podscore2/'
R=json.load(open(B+'repair_live.json'));D=json.load(open(B+'data.json'));RI=json.load(open(B+'repair_info.json'))
raw=json.load(open(B+'raw_lists.json'));CI=json.load(open(B+'tools/cmdr_ci.json'))
PRICE={};COL={};TYP={}
for k,v in R.items():
  for x in v.get('repair',[]):
    for s in x['swaps']:
      if s.get('usd'): PRICE.setdefault(s['card'],s['usd'])
for t in D['takeaways']:
  for x in t['repair']:
    for s in x.get('swaps',[]):
      if s.get('usd'): PRICE.setdefault(s['card'],s['usd'])
for l in open(B+'tools/edh_info.txt'):
  p=l.strip().split('|')
  if len(p)>=5:
    try: PRICE.setdefault(p[0],float(p[2]));COL[p[0]]=p[1];TYP[p[0]]=p[4]
    except: pass
for l in open(B+'tools/swapinfo.txt'):
  p=l.strip().split('|')
  if len(p)>=3 and p[2]:
    PRICE.setdefault(p[0],float(p[2]));COL.setdefault(p[0],p[1])
# my own CI notes for cards missing color data
COL.update(json.load(open('/tmp/col_extra.json')) if __import__('os').path.exists('/tmp/col_extra.json') else {})
DK={x['deck']:x for x in D['decks']}
def deckset(k):
  rk=[r for r in raw if re.sub(r'[^A-Za-z0-9]','',r).lower()==re.sub(r'[^A-Za-z0-9]','',k).lower()]
  s={c['name'] for c in raw[rk[0]]} if rk else set(RI[k])
  return s|set(RI[k])
_CT=json.load(open(B+'card_text.json'))
def deckci(k):
  cm=DK[k]['cmdr'];cms=cm.split(' + ') if isinstance(cm,str) else cm
  s=set(''.join(CI.get(c,'') for c in cms))
  if not s:
    for n in RI[k]:
      t=_CT.get(n,'')
      for ch in 'WUBRG':
        if '{'+ch+'}' in t: s.add(ch)
  return s
P=collections.defaultdict(lambda:collections.defaultdict(dict))
for c in D['cards']: P[c['deck']][c['card']][c['stat']]=c['points']
KEEP={'Forgotten Ancient','Steel Overseer','Pinnacle Emissary','Insight Engine','Guidelight Synergist','Digsite Engineer','Dauntless Scrapbot','Gilded Lotus','Thran Dynamo','Reaver Titan','Combustible Gearhulk','Marketback Walker','Dispatch','Memnarch, the Warden','Rhystic Study','Sol Ring','Cramped Vents // Access Maze'}
