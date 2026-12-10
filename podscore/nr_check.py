exec(open('/tmp/nr_lib.py').read())
import sys,importlib.util
spec=importlib.util.spec_from_file_location('n','/tmp/nr_new.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);NEW=m.NEW
TN={'S':'Super budget','M':'Medium','A':'Any cost'}
errs=0
for k,v in NEW.items():
  ds=deckset(k);ci=deckci(k);seen=set()
  for x in v['cuts']:
    c=x['card']
    if c not in RI[k]: print(k,'CUT NOT IN DECK',c);errs+=1
    st=P[k].get(c,{})
    topI=[t for t in D['takeaways'] if t['deck']==k][0]['shines'][:2].count('Interaction')>0
    if st.get('answers',0)>=0.1 and not topI: print(k,'CUT IS REMOVAL',c,st.get('answers'));errs+=1
    MK={'Mana':'mana','Cards':'cards','Consistency':'consistency','Threats':'threats','Finish':'clock','Reach':'reach','Interaction':'answers','Survival':'staying','Politics':'control'}
    sh=[t for t in D['takeaways'] if t['deck']==k][0]['shines'];top=[MK[sh[0]],MK[sh[1]]]
    if st and max(st,key=st.get) not in top: print(k,'NOT TOP STAT',c,max(st,key=st.get),'top',top)
    if c in KEEP: print(k,'CUT IS KEEP',c);errs+=1
    if len(x['swaps'])!=4 or [s[0] for s in x['swaps']]!=['S','S','M','A']: print(k,c,'TIER SHAPE');errs+=1
    for s in x['swaps']:
      n=s[1];u=s[3] if len(s)>3 else PRICE.get(n)
      if n in ds: print(k,'SWAP ALREADY IN DECK',n);errs+=1
      if n in seen: print(k,'DUP SWAP',n);errs+=1
      seen.add(n)
      if u is None: print(k,'NO PRICE',n);errs+=1
      else:
        if s[0]=='S' and u>2.5 or s[0]=='M' and not(4.5<=u<=22): print(k,'BAND',s[0],n,u);errs+=1
      col=COL.get(n)
      if col is None: print(k,'NO COLOR',n);errs+=1
      elif not set(col)<=ci: print(k,'OFF COLOR',n,col,ci);errs+=1
print('errors',errs)
