"""Starting stats from roles + nudge (see CLAUDE.md). Prints what differs from crawl_src.js; edit NEW / N, run, then paste."""
import re,os
S=['VIT','STR','DEX','FOC','WIS','LCK','FTH','END','PRE']
K={'defender':('VIT END','STR FTH',6),'bruiser':('STR VIT','END DEX',4),'berserker':('STR DEX','VIT END',4),'ranger':('DEX FOC','END LCK',2),'arcane':('WIS FOC','FTH LCK',2),'demolition':('STR FOC','DEX END',2),'medic':('FTH WIS','VIT FOC',2),'support':('FTH FOC','WIS LCK',6),'survivor':('END DEX','VIT LCK',2),'handler':('FOC DEX','FTH LCK',4),'builder':('FOC WIS','END LCK',2),'tech':('WIS DEX','FOC LCK',2),'familia':('LCK FTH','VIT STR',4),'exalted':('LCK STR','DEX VIT',6),'duelist':('DEX STR','LCK VIT',6)}
def role(r):
    a,b,p=K[r];return [6 if s in a else 4 if s in b else 2 for s in S[:8]]+[p]
NEW=dict(ryder='survivor demolition',meat='defender survivor',meatgun='ranger survivor',pirate='duelist demolition',seekyle='familia medic',teeg='ranger exalted',archer='ranger exalted',painter='arcane handler',gambler='arcane exalted',falconer='ranger exalted',edward='builder familia',knight='defender bruiser',robot='defender demolition',cheez='duelist familia',soldier='demolition support',chibi='bruiser berserker',odessa='duelist handler',jp='support familia',druid='medic arcane',flannel='survivor handler',alchemist='medic support',cultist='arcane handler',eng='builder tech',shoshi='tech support',lumberjack='bruiser berserker',bub='berserker survivor',broodbot='tech builder')
N=dict(ryder='FOC STR VIT',meat='STR VIT END',meatgun='FOC DEX STR',pirate='STR VIT LCK',seekyle='LCK FTH DEX',teeg='DEX LCK FOC',archer='DEX FOC END',painter='FOC WIS FTH',gambler='WIS LCK DEX',falconer='DEX FOC LCK',edward='STR DEX VIT',knight='VIT STR END',robot='FOC END DEX',cheez='STR DEX LCK',soldier='VIT DEX FOC',chibi='STR DEX END',odessa='STR DEX VIT',jp='DEX FOC STR',druid='WIS FTH FOC',flannel='DEX END STR',alchemist='WIS FTH FOC',cultist='VIT WIS FTH',eng='FOC WIS STR',shoshi='DEX FOC WIS',lumberjack='STR END VIT',bub='VIT STR LCK',broodbot='FOC WIS DEX')
PN=dict(jp=3,odessa=3,seekyle=1,knight=1,teeg=1,pirate=1,ryder=1,meat=1,meatgun=1)
def row(k):
    v=[a+b for a,b in zip(*map(role,NEW[k].split()))]
    for n,x in zip(N[k].split(),(3,3,1)):v[S.index(n)]+=x
    v[8]+=PN.get(k,0);return v
s=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','crawl_src.js')).read();i=s.index('const START_STATS={');OLD={k:list(map(int,v.split(','))) for k,v in re.findall(r'(\w+):\[([\d,]+)\]',s[i:s.index('};',i)])}
if __name__=='__main__':
    print(' '*11,' '.join(f'{x:>5}' for x in S))
    for k in OLD:
        n=row(k);o=OLD[k]
        if n!=o:print(f'{k:11}',' '.join(f'{a:>2}{"":3}' if a==b else f'{a:>2}{a-b:+d} ' for a,b in zip(n,o)),NEW[k],sum(n[:8]))
