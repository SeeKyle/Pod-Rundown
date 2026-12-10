import json
exec(open('/tmp/nr_lib.py').read())
exec(open('/tmp/nr_new.py').read());exec(open('/tmp/nr_talk.py').read())
R=json.load(open('/home/claude/nr_work/repair_live_before.json'))
T={'S':'Super budget','M':'Medium','A':'Any cost'}
for k,v in NEW.items():
  rep=[]
  for x in v['cuts']:
    ri=RI[k][x['card']]
    sw=[dict(tier=T[s[0]],card=s[1],why=s[2],usd=round(float(s[3] if len(s)>3 else PRICE[s[1]]),2)) for s in x['swaps']]
    rep.append(dict(card=x['card'],value=ri['value'],our_rank=ri['our_rank'],of=ri['of'],inclusion=ri.get('inclusion'),read=ri['read'],blend=ri['blend'],why=x['why'],idea='',swaps=sw,budget='',anycost=''))
  R[k]=dict(repair=rep,repair_note=v['note'])
for k,t in TALK.items(): R.setdefault(k,{})['talk']=t
json.dump(R,open(B+'repair_live.json','w'),indent=0)
print('ok',len(R))
