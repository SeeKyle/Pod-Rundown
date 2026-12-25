import json,collections,statistics as S,sys
fs=sys.argv[1].split(',');R=[json.loads(l) for f in fs for l in open(f)];print('err',[(r['k'],r['err'][:80]) for r in R if 'err' in r]);R=[r for r in R if 'err' not in r]
def sc(r):
    return dict(Damage=r['dmg']/50,Healing=r['heal']/30,Buffs=sum(r['buff'])/5,Blocked=r['block']/10,Tanking=r['tank']/5,Taken=r['self']/20,Summons=r['soak']/20,Control=r['ctl']/5+r['slow']/10,Marks=r['mark']/50,Helpups=r['rev']*3,Downs=-25*r['downs']+(10 if not r['downs'] else 0))
G=collections.defaultdict(list)
for r in R:G[(r['k'],r['pl'])].append(r)
O=[]
for (k,p),v in G.items():
    m={a:S.mean(sc(r)[a] for r in v) for a in sc(v[0])};O.append(dict(k=k,p=p,b=v[0]['name'],t=sum(m.values()),sd=S.pstdev([sum(sc(r).values()) for r in v]),m=m,loss=sum(r['over']=='defeat' for r in v),n=len(v)))
O.sort(key=lambda o:-o['t']);json.dump(O,open(sys.argv[2],'w'))
for i,o in enumerate(O,1): print(i,round(o['t']),'±%d'%o['sd'],o['k'],o['b'],{a:round(x) for a,x in o['m'].items() if round(x)},'loss',o['loss'],'/',o['n'])
print('median',S.median(o['t'] for o in O))
H=collections.defaultdict(list)
for o in O:H[o['k']].append(o['t'])
print(sorted([(round(S.mean(v)),k) for k,v in H.items()],reverse=True))
