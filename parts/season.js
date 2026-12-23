/* ===================== 0.12.920 (Kyle) SUMMONER GEAR, ITEM LEVEL, POWER, SEASON 1 ===================== */
/* 43 potions had their bonus stat saved as a whole table instead of one number, so it did nothing. Pick the right number out of it. */
for(const D of GEAR_DB)for(const [x,v] of Object.entries(D.st))if(v&&typeof v==='object')D.st[x]=v[x]||0;
/* Summoner stats: they boost his pets and summons, not him. Every item with a "Chance on Summon attack" proc now carries them as its base stats
   (armor pieces keep their armor), so one item can roll a big summon stat AND a big summon proc. */
Object.assign(GEAR_STAT,{sumDmg:['% summon damage',1],sumSpd:['% summon attack speed',1],sumHp:['% summon life',1],sumCrit:['% summon crit',1],sumDur:['% summon duration',1]});
const SUMV={sumDmg:[5,5,10,10,15,15,20,25],sumSpd:[5,5,5,10,10,10,15,20],sumHp:[10,10,15,20,25,30,40,50],sumCrit:[5,5,5,5,5,10,10,15],sumDur:[10,10,15,15,20,25,30,35]};
{const MIX={W:[['sumDmg','sumCrit','sumSpd'],['sumSpd','sumDmg','sumCrit'],['sumCrit','sumDmg','sumSpd']],A:[['sumHp','sumDur','sumDmg'],['sumHp','sumSpd','sumDur'],['sumDur','sumHp','sumCrit']],
    T:[['sumDmg','sumDur','sumSpd'],['sumSpd','sumCrit','sumDmg'],['sumCrit','sumDmg','sumDur'],['sumDur','sumDmg','sumHp']]},c={W:0,A:0,T:0};
  for(const D of GEAR_DB)if(D.p.some(p=>p.t==='summon')){const M=MIX[D.s][c[D.s]++%MIX[D.s].length],n=D.r<2?1:D.r<5?2:3,st={};if(D.st.armor)st.armor=D.st.armor;for(let i=0;i<n;i++)st[M[i]]=SUMV[M[i]][D.r];D.st=st;D.sumG=1;}}
Object.assign(POT,{siren:['Drink: for 8s his pets and summons hit {p}% harder and attack half that much faster','drink']});
Object.assign(Game.prototype,{
  sumM(h){const S=(h&&h.gs6)||{},s=h&&h.sirU>this.t?h.sirB||0:0;return {dmg:(S.sumDmg||0)/100+s,spd:(S.sumSpd||0)/100+s*.5,hp:(S.sumHp||0)/100,crit:(S.sumCrit||0)/100,dur:(S.sumDur||0)/100};}
  ,hasSum(h){return (this.thralls||[]).some(T=>T.owner===h)||(this.sbots||[]).some(b=>b.src===h&&!b.gone)||(this.tentacles||[]).some(T=>T.src===h&&!T.done)||(this.clones||[]).some(c=>c.owner===h||c.painter===h)||(this.pslimes||[]).some(p=>p.owner===h)||(this.sum7||[]).some(U=>U.h===h)||(this.pets||[]).some(p=>p.owner===h&&p.alive)||!!(h.falc&&h.falc.st!=='dead');}
});
/* ---- SEASON 1: Dead Tide. Bought with PvP points; never drops, never sold or scrapped ---- */
const SEASON={n:1,ilv:55,   /* high purple, low orange (Kyle): exactly the same on all twelve, and they all cost the same */
  name:'Dead Tide',win:{1:10,2:20,3:30},cost:Object.fromEntries(['P','T','A','W'].map(x=>[x,{pts:300,gold:1000,parts:50}])),order:['P','T','A','W'],
  path:{tank:{n:'Tank',icon:'🛡️',c:'#5ab4ff',d:'Hold the line'},gun:{n:'Ranged damage',icon:'🎯',c:'#ff8a5a',d:'Shoot and crit'},sum:{n:'Summoner',icon:'🤝',c:'#3af0b0',d:'Let the crew do it'}},items:[]};
{const L=[   /* every non-potion spends the same budget: about 18 in stats and 30 in chances (measured with ILV_W below) */
  ['tank','P','Blackwater Grog',{hpPct:8},[],{e:'shield',m:'drink',pw:42,cd:16}],
  ['tank','T','Drowned Captain\'s Medal',{hpPct:10,kbRes:15},[['taken','heal',19],['every5','shield',19]]],
  ['tank','A','Hull Plate of the Dead Tide',{armor:7,hpPct:10},[['taken','block',19],['taken','reflect',18]]],
  ['tank','W','Anchor of the Drowned',{armor:4,hpPct:8,kbRes:10},[['basicM','stun',20],['taken','stunBack',18]]],
  ['gun','P','Powder-Black Rum',{crit:6},[],{e:'focus',m:'drink',pw:42,cd:16}],
  ['gun','T','Dead Man\'s Spyglass',{acc:10,crit:8},[['crit','mark',19],['kill','haste',19]]],
  ['gun','A','Stormglass Coat',{armor:5,dodge:5,move:6},[['dodge','haste',19],['basicR','pierce',18]]],
  ['gun','W','Tidebreaker Rifle',{dmgPct:10,acc:8,crit:2},[['basicR','double',19],['crit','thunder',18]]],
  ['sum','P','Bottled Siren Song',{sumDmg:10},[],{e:'siren',m:'drink',pw:42,cd:16}],
  ['sum','T','Locket of Lost Souls',{sumDmg:10,sumCrit:5,sumDur:15},[['summon','sumFrenzy',19],['summon','double',19]]],
  ['sum','A','Mantle of the Deep',{armor:4,sumHp:25,sumDur:15},[['summon','sumHeal',19],['summon','slow',19]]],
  ['sum','W','Bell of the Sunken Crew',{sumDmg:15,sumSpd:10},[['summon','chain',19],['summon','thunder',19]]]];
 for(const [path,s,n,st,p,u] of L){const D={id:GEAR_DB.length,n,s,r:5,k:s==='W'?(path==='gun'?'gun':'melee'):s==='A'?'armor':s==='T'?'trinket':'potion',st,p:p.map(q=>({t:q[0],e:q[1],lo:q[2],hi:q[2]})),sea:1,path};if(u)D.u=u;if(path==='sum')D.sumG=1;GEAR_DB.push(D);SEASON.items.push(D.id);}}
const GEAR_POOL=GEAR_DB.filter(d=>!d.sea);   /* what can drop, be forged, fused or bought */
function seasonOf(p){if(!p.sea||p.sea.n!==SEASON.n)p.sea={n:SEASON.n,pts:0,total:0,wins:0,own:[]};return p.sea;}
function seasonHas(slot,id){const G=gearSlot(slot);return G.stash.some(i=>i&&i.g===id)||Object.values(G.eq).some(E=>E&&Object.values(E).some(i=>i&&i.g===id));}
function seasonBuy(p,slot,id){const D=GEAR_DB[id],S=seasonOf(p);if(!D||!D.sea)return 'none';const G=gearSlot(slot),own=S.own.includes(id);if(seasonHas(slot,id))return 'have';if(G.stash.length>=GEAR_STASH)return 'full';
  if(!own){const C=SEASON.cost[D.s];if(S.pts<C.pts)return 'pts';if((slot.gold||0)<C.gold)return 'gold';if((slot.parts||0)<C.parts)return 'parts';S.pts-=C.pts;slot.gold-=C.gold;slot.parts-=C.parts;S.own.push(id);}
  const it=newGear(id,Math.random,1);it.ch=D.p.map(q=>q.hi);G.stash.push(it);return it;}   /* season gear always comes with its best chances */
/* ---- ITEM LEVEL: rarity sets the range, how loaded the item is for its rarity places it inside, then quality and how well its chances rolled ---- */
const ILV_R=[4,12,20,30,42,55,70,85,96],ILV_W={dmgPct:1,hpPct:1,crit:1.3,acc:.7,armor:1.2,dodge:1.5,kbRes:.5,luck:.5,enRegen:8,cdr:1.3,move:.8,xp:.4,sumDmg:.7,sumSpd:.7,sumHp:.3,sumCrit:1,sumDur:.35},ILV_Q=[.85,1,1.08,1.16];
{const potM={};for(const D of GEAR_DB)if(D.u&&!D.sea)potM[D.u.e]=Math.max(potM[D.u.e]||0,D.u.pw/D.u.cd);
 const val=D=>Object.entries(D.st).reduce((a,[x,v])=>a+v*(ILV_W[x]||.5),0)+D.p.reduce((a,p)=>a+(p.lo+p.hi)*.4,0)+(D.u?20*(D.u.pw/D.u.cd)/(potM[D.u.e]||1):0);
 for(let r=0;r<8;r++)for(const pot of [0,1]){const L=GEAR_POOL.filter(D=>D.r===r&&!!D.u===!!pot).map(D=>[D,val(D)]).sort((a,b)=>a[1]-b[1]);L.forEach(([D],i)=>{const f=L.findIndex(q=>q[1]===L[i][1])/Math.max(1,L.length-1);D.ilv=Math.round(ILV_R[r]+(ILV_R[r+1]-ILV_R[r]-1)*.85*f);});}
 for(const id of SEASON.items)GEAR_DB[id].ilv=SEASON.ilv;}
function itemLvl(it){const D=gearDef(it);if(!D)return 0;let f=0,n=0;D.p.forEach((p,i)=>{if(p.hi>p.lo){f+=(((it.ch||[])[i]||p.lo)-p.lo)/(p.hi-p.lo);n++;}});return Math.max(1,Math.round(D.ilv*ILV_Q[it.q!=null?it.q:1]+(D.sea?0:n?3*f/n:1.5)));}
/* ---- POWER (Kyle): a hidden score of 5 per character level + 5 per talent point spent + 3 more for points in an ESSENTIAL talent, then his gear on top.
   Essential = the six talents his path is built on (the preset he's on, or the one his own picks look most like), and anything put into his ultimate. */
function essentials(k,H){const PS=T7_PRESET[k]||[],tr=(H&&H.tree)||{};let P=PS[(H.plan7||0)-1];if(!P&&PS.length){const c=P=>P.f.reduce((q,id)=>q+(tr[id]||0),0);P=PS.slice().sort((a,b)=>c(b)-c(a))[0];}
  return new Set(P?P.f.filter(id=>!/^U/.test(id)).slice(0,6):[]);}
function hiddenLvl(k,H){if(!H)return 0;const D=TREE7[k],lv=5*(H.lvl||1),tr=H.tree||{};if(!D)return lv;const E=essentials(k,H),ult=H.ab6&&H.ab6[35],U=new Set(((ult&&D.ups&&D.ups[ult])||[]).map(u=>u[0]));let s=0;
  for(const [id,p] of Object.entries(tr))if(p>0)s+=p*(5+(E.has(id)||U.has(id)?3:0));return lv+s;}
function heroPower(slot,k){const H=slot&&slot.heroes&&slot.heroes[k];if(!H)return 0;const E=(slot.gear&&slot.gear.eq&&slot.gear.eq[k])||{};let g=0;for(const [sl] of gearSlotsOf(k))if(E[sl])g+=itemLvl(E[sl])*(sl[0]==='P'?.5:1);return Math.round(hiddenLvl(k,H)+g*POW.gear);}
const POW={gear:.75};   /* 0.12.920: a well-talented mid-game hero (about level 14-17) in Uncommon/Rare gear lands at 300-375 (Kyle) */
function teamPower(slot,team){return (team||[]).reduce((a,k)=>a+heroPower(slot,k),0);}
