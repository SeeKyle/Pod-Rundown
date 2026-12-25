import asyncio,sys,json
from playwright.async_api import async_playwright
SETUP=r"""window.mkGame=(team,lvl,stage,plan,mod)=>{const T=window.T,CC=T.CC;const pk='S';CC.data.players[pk]={slots:[]};CC.player=pk;CC.data.players[pk].slots[0]=T.newSlot(pk);CC.slotIdx=0;const s=T.SLOT();
 for(const q of team){const H=s.heroes[q];H.lvl=lvl;H.tk=q;T.treeInit(H);H.plan7=plan;T.t7PlanApply(q,H);if(mod)mod(q,H);}s.run=T.newRun(team,s);s.run.stage=stage;T.beginStage();CC.paused=true;return window.__CCG;}
window.runG=(g,secs)=>{let i=0;for(;i<30*secs&&!g.over;i++)g.step(1/30);return g;}"""
async def open_page(p,page='t',w=1152,h=700):
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':w,'height':h});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' and 'Failed to load' not in m.text else None)
    await pg.route('**/d3*.js',lambda r:r.fulfill(path='/opt/npm-tools/node_modules/d3/dist/d3.min.js'))
    await pg.goto(f'http://localhost:8765/{page}.html');await pg.wait_for_timeout(1500)
    await pg.evaluate("()=>window.T.openCrawl()");await pg.evaluate(SETUP);return b,pg,errs
