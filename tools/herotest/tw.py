import statistics as S
from lab import *
PAT=json.load(open(sys.argv[1]));N=int(sys.argv[2]);half=sys.argv[3]
def sc(r):
    return dict(Dmg=r['dmg']/50,Heal=r['heal']/30,Buff=sum(r['buff'])/4,Blk=r['block']/10,Tank=r['tank']/5,Tkn=r['self']/20,Sum=r['soak']/20,Ctl=r['ctl']/5+r['slow']/10,Mk=r['mark']/50,Up=r['rev']*3,Dn=-25*r['downs']+(10 if not r['downs'] else 0))
async def main():
  async with async_playwright() as p:
    b,pg,errs=await lab_page(p)
    for i,(nm,k,pl,pt) in enumerate(PAT):
      if i%2!=int(half):continue
      await pg.evaluate("pt=>{window._o=window._o||JSON.parse(JSON.stringify(T.SK7));for(const id in window._o)Object.assign(T.SK7[id],JSON.parse(JSON.stringify(window._o[id])));for(const id in pt)for(const f in pt[id]){const v=pt[id][f];if(f.startsWith('st.'))T.SK7[id].st[f.slice(3)]=v;else T.SK7[id][f]=v;}}",pt)
      R=[await pg.evaluate("([k,pl])=>{const r=LAB(k,pl,30,5,300,{});delete r.keys;delete r.tbs;return r}",[k,pl]) for _ in range(N)]
      m={a:S.mean(sc(r)[a] for r in R) for a in sc(R[0])}
      print(nm,round(sum(m.values())),{a:round(v) for a,v in m.items() if round(v)},'loss',sum(r['over']=='defeat' for r in R),flush=True)
    print(errs[:3]);await b.close()
asyncio.run(main())
