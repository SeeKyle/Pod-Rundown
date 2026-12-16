import json,collections,sys
d=json.load(open('/tmp/pt/out.json'));d={k:(v['tal'] if isinstance(v,dict) else v) for k,v in d.items()}
def sig(e):
  if not isinstance(e,dict): return 'custom'
  if 'unlock' in e: return 'unlock'
  if 'm' in e and 'ab' not in e: return 'm:'+','.join(sorted(e['m']))
  parts=[]
  for k in ('mul','add','set'):
    if k in e: parts.append(k+':'+','.join(sorted(e[k])))
  if 'face' in e: parts.append('face')
  mm=(' +m:'+','.join(sorted(e['m']))) if 'm' in e else ''
  return (('_ranged ' if e.get('ab')=='_ranged' else '_melee ' if e.get('ab')=='_melee' else 'ab ')+' '.join(parts))+mm
slots=collections.defaultdict(list)
for k,ns in d.items():
  pos=collections.Counter()
  for n in ns:
    tier=n[1];i=pos[tier];pos[tier]+=1
    slots[(tier,i)].append((k,n[2],sig(n[6]) if len(n)>6 else 'custom'))
dup=0
for sl in sorted(slots):
  c=collections.Counter(x[2] for x in slots[sl])
  ds={s:[x[0]+':'+x[1] for x in slots[sl] if x[2]==s] for s,v in c.items() if v>1 and s not in('unlock','custom')}
  if ds:
    dup+=sum(len(v)-1 for v in ds.values())
    if '-v' in sys.argv:
      for s,v in ds.items(): print(sl,s,v)
print('dups',dup)
