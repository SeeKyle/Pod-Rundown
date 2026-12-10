exec(open('/tmp/nr_lib.py').read())
import sys
ct=json.load(open(B+'card_text.json'))
MK={'Mana':'mana','Cards':'cards','Consistency':'consistency','Threats':'threats','Finish':'clock','Reach':'reach','Interaction':'answers','Survival':'staying','Politics':'control'}
for w in sys.argv[1:]:
  k=[x for x in RI if w.lower() in x.lower()][0];t=[t for t in D['takeaways'] if t['deck']==k][0]
  tops=[MK[t['shines'][0]],MK[t['shines'][1]]]
  rows=sorted([(v['our_rank'],n,max(P[k][n],key=P[k][n].get),P[k][n].get('answers',0)) for n,v in RI[k].items() if P[k].get(n) and max(P[k][n],key=P[k][n].get) in tops],reverse=True)[:9]
  print('##',k,t['shines'][:2],'low',t['lacks'],DK[k]['cmdr'],''.join(sorted(deckci(k))))
  for r,n,m,i in rows: print(f"   {r} {n} [{m[:5]} I{i:.1f}] :: {ct.get(n,'').split(chr(10),2)[-1][:150].replace(chr(10),' / ')}")
