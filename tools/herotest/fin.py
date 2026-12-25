import json,collections,statistics as S
src=open('/tmp/sc.py').read().split('print(\'errors\'')[0]
A=[json.loads(l) for f in('/tmp/fa','/tmp/fb') for l in open(f)];C=[json.loads(l) for f in('/tmp/fc','/tmp/fd') for l in open(f)]
re={r['k'] for r in C};R=[r for r in A if r['k'] not in re and r['pl']]+C;assert not [r for r in R if 'err' in r]
N=dict(robot='Warhound',teeg='Teeg',eng='Engineer',seekyle='SeeKyle',broodbot='Broodbot',jp='JP',edward='Edward',cheez='Cheez',druid='Druid',ryder='Captain_Ryder',meat='Meat',pirate='Captain_Saltjaw',odessa='Odessa',chibi='chibi',knight='Crimson_Knight',soldier='Soldier',lumberjack='Lumberjack',archer='Archer',falconer='Falconer',gambler='Gambler',painter='The_Painter',flannel='Flannel_Man',alchemist='Alchemist',cultist='Cultist',shoshi='Shoshi',bub='Bub')
import re as rx
s=open('/home/claude/podscore2/data.json').read();
def sc(r,h=10):
    return dict(Damage=r['dmg']/50,Healing=r['heal']/h,Buffs=sum(r['buff'])/5,Blocked=r['block']/10,Tanking=r['tank']/5,Control=r['ctl']/5+r['slow']/10,Marks=r['mark']/50,Helpups=r['rev']*3,Downs=-10*r['downs']+(10 if not r['downs'] else 0))
G=collections.defaultdict(list)
for r in R:G[(r['k'],r['pl'])].append(r)
O=[]
for (k,p),v in G.items():
    m={a:S.mean(sc(r)[a] for r in v) for a in sc(v[0])};O.append(dict(k=k,p=p,b=v[0]['name'],t=sum(m.values()),t25=sum(m.values())-m['Healing']*.6,m=m,loss=sum(r['over']=='defeat' for r in v),n=len(v),self=0))
O.sort(key=lambda o:-o['t']);json.dump(O,open('/tmp/fin.json','w'))
r25={(o['k'],o['p']):i+1 for i,o in enumerate(sorted(O,key=lambda o:-o['t25']))}
for i,o in enumerate(O,1): print(i,r25[(o['k'],o['p'])],round(o['t']),round(o['t25']),o['k'],o['b'],{a:round(x) for a,x in o['m'].items()},'loss',o['loss'])
t=[o['t'] for o in O];print('median',S.median(t),'med25',S.median(o['t25'] for o in O))
H=collections.defaultdict(list)
for o in O:H[o['k']].append(o['t'])
print(sorted([(round(S.mean(v)),k) for k,v in H.items()],reverse=True))
