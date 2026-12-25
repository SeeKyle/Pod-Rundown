import json,collections,statistics as S
R=[json.loads(l) for f in('/tmp/fa','/tmp/fb') for l in open(f)]
print('errors',[(r['k'],r['pl'],r['err'][:120]) for r in R if 'err' in r]);R=[r for r in R if 'err' not in r]
B=[r for r in R if r['pl']==0];rate=[r['en']/r['aUp'] for r in B];print('base en rate',[round(x,2) for x in rate]);
en0=S.mean(rate)
def sc(r,h=10):
    return dict(dmg=r['dmg']/50,heal=r['heal']/h,buff=sum(r['buff'])/5,block=r['block']/10,tank=r['tank']/5,ctl=r['ctl']/5+r['slow']/10,mark=r['mark']/50,en=0,rev=r['rev']*3,down=-10*r['downs']+(10 if r['downs']==0 else 0))
G=collections.defaultdict(list)
for r in R: G[(r['k'],r['pl'])].append(r)
rows=[]
for (k,p),v in G.items():
    c=[sc(r) for r in v];m={a:S.mean(x[a] for x in c) for a in c[0]};t=[sum(x.values()) for x in c]
    rows.append((S.mean(t),k,p,v[0].get('name','-'),m,S.pstdev(t),S.mean(r['secs'] for r in v),S.mean(r['en']/r['aUp'] for r in v)-en0,S.mean(r['tdmg'] for r in v),S.mean(r['credited'] for r in v),sum(r['over']=='defeat' for r in v),S.mean(r['spawned']*r['hpEach'] for r in v)))
rows.sort(key=lambda r:-r[0])
for t,k,p,n,m,sd,sec,en,td,cr,df,pool in rows:
    print(f"{t:5.0f} ±{sd:3.0f} {k:10} {n:18}",' '.join(f"{a}:{x:.0f}" for a,x in m.items()),f"| {sec:.0f}s loss {df} en/s {en:+.1f} team {td:.0f}/{pool:.0f} cred {cr/td*100:.0f}%")
