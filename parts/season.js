/* ===================== 0.12.920 (Kyle) SUMMONER GEAR, ITEM LEVEL, POWER, SEASON 1 ===================== */
/* 43 potions had their bonus stat saved as a whole table instead of one number, so it did nothing. Pick the right number out of it. */
for(const D of GEAR_DB)for(const [x,v] of Object.entries(D.st))if(v&&typeof v==='object')D.st[x]=v[x]||0;
/* Summoner stats: they boost his pets and summons, not him. They only come on their own line of items (SUMGEAR below); the older "Chance on Summon attack" items keep their own stats. */
Object.assign(GEAR_STAT,{sumDmg:['% summon damage',1],sumSpd:['% summon attack speed',1],sumHp:['% summon life',1],sumCrit:['% summon crit',1],sumDur:['% summon duration',1],magDmg:['% magic damage',1],rngDmg:['% physical ranged damage',1]});   /* 0.12.922: magic and physical ranged damage as their own stats (not for summons) */
const SUMV={sumDmg:[5,5,10,10,15,15,20,25],sumSpd:[5,5,5,10,10,10,15,20],sumHp:[10,10,15,20,25,30,40,50],sumCrit:[5,5,5,5,5,10,10,15],sumDur:[10,10,15,15,20,25,30,35]};
for(const D of GEAR_DB)if(D.p.some(p=>p.t==='summon'))D.sumG=1;   /* PvP rivals: only Handlers get these */
Object.assign(POT,{surge:['Drink: his magic hits {p}% harder for 8s','drink'],siren:['Drink: for 8s his pets and summons hit {p}% harder and attack half that much faster','drink']});
Object.assign(Game.prototype,{
  sumM(h){const S=(h&&h.gs6)||{},s=h&&h.sirU>this.t?h.sirB||0:0;const c=h&&h.setN&&h.setN.sum>=3?.05*Math.min(5,this.setCount(h)):0;return {dmg:(S.sumDmg||0)/100+s+c,spd:(S.sumSpd||0)/100+s*.5+c,hp:(S.sumHp||0)/100,crit:(S.sumCrit||0)/100,dur:(S.sumDur||0)/100};}
  ,hasSum(h){return (this.thralls||[]).some(T=>T.owner===h)||(this.sbots||[]).some(b=>b.src===h&&!b.gone)||(this.tentacles||[]).some(T=>T.src===h&&!T.done)||(this.clones||[]).some(c=>c.owner===h||c.painter===h)||(this.pslimes||[]).some(p=>p.owner===h)||(this.sum7||[]).some(U=>U.h===h)||(this.pets||[]).some(p=>p.owner===h&&p.alive)||!!(h.falc&&h.falc.st!=='dead');}
});
/* ---- SEASON 1: Dead Tide. Bought with PvP points; never drops, never sold or scrapped ---- */
const SEASON={n:1,ilv:55,   /* high purple, low orange (Kyle): exactly the same on all twelve, and they all cost the same */
  name:'Dead Tide',win:{1:10,2:20,3:30},cost:Object.fromEntries(['P','T','A','W'].map(x=>[x,{pts:300,gold:1000,parts:50}])),order:['P','T','A','W'],
  sets:{   /* 0.12.921 (Kyle) three named sets: bonuses at 2, 3 and 4 pieces */
    tank:{n:'The Drowned Guard',b:['<b>High_Tide:</b> every 10s a wave bursts out of him: it shoves everything within 120px back and gives him a shield worth 10% of his max life for 5s.',
      '<b>Barnacles:</b> every melee hit he takes grows a barnacle: 2% less damage taken each, up to 10. The 10th one bursts them all: 3d10 to everything within 150px, and they start growing again.',
      '<b>Not_Yet_Davy:</b> once a stage, the hit that should drop him drags him under instead. 2s later he erupts from a geyser with half his life, stunning everything within 200px.']},
    gun:{n:'The Ghost Broadside',b:['<b>Ghost_Gunner:</b> every 8th physical ranged hit calls a ghostly cannonball down on that target: 2d10 to everything within 60px.',
      '<b>Blood_in_the_Water:</b> every crit gives him +5% attack speed for 5s, stacking up to 5 times.',
      '<b>Ghost_Ship:</b> every 25s, with 3 or more enemies around, a ghost ship drifts by in the dark and fires 8 cannonballs into them: 2d12 each.']},
    mag:{n:'The Abyssal Choir',b:['<b>Whirlpool:</b> every 6th magic hit opens a whirlpool under that target for 3s. It drags zombies into the middle and deals 1d8 every half second.',
      '<b>Moonpull:</b> every ability he uses gives back 5 energy and raises the tide: +5% magic damage for 10s, stacking up to 5 times.',
      '<b>Dead_Tide:</b> every 25s, with 3 or more enemies around, a black wave full of the dead rolls down every lane. It deals 3d12, drags zombies along with it and leaves them 30% slower for 3s.']},
    sum:{n:'The Sunken Crew',b:['<b>All_Hands:</b> every 15s a drowned deckhand claws up out of the ground and fights for him for 10s, 2d6 a hit.',
      '<b>Strength_in_Numbers:</b> all of his pets and summons get +5% damage and attack speed for each one he has out, up to +25%.',
      '<b>Release_the_Kraken:</b> every 25s, with 3 or more enemies around, three huge tentacles burst up under the thickest pack and thrash for 8s.']}},
  path:{tank:{n:'Tank',icon:'🛡️',c:'#5ab4ff',d:'Hold the line'},gun:{n:'Ranger',icon:'🏹',c:'#ff8a5a',d:'Guns, bows and other physical shots'},mag:{n:'Caster',icon:'🔮',c:'#c496ff',d:'Magic damage'},sum:{n:'Summoner',icon:'🤝',c:'#3af0b0',d:'Let the crew do it'}},items:[]};
{const L=[   /* every non-potion spends the same budget: about 18 in stats and 30 in chances (measured with ILV_W below) */
  ['tank','P','Blackwater Grog',{hpPct:8},[],{e:'shield',m:'drink',pw:42,cd:16}],
  ['tank','T','Drowned Captain\'s Medal',{hpPct:10,kbRes:15},[['taken','heal',19],['every5','shield',19]]],
  ['tank','A','Hull Plate of the Dead Tide',{armor:7,hpPct:10},[['taken','block',19],['taken','reflect',18]]],
  ['tank','W','Anchor of the Drowned',{armor:4,hpPct:8,kbRes:10},[['basicM','stun',20],['taken','stunBack',18]]],
  ['gun','P','Powder-Black Rum',{crit:6},[],{e:'focus',m:'drink',pw:42,cd:16}],
  ['gun','T','Dead Man\'s Spyglass',{acc:10,crit:8},[['crit','mark',19],['kill','haste',19]]],
  ['gun','A','Stormglass Coat',{armor:5,dodge:5,move:6},[['dodge','haste',19],['basicR','pierce',18]]],
  ['gun','W','Tidebreaker Rifle',{rngDmg:10,acc:8,crit:2},[['basicR','double',19],['crit','blast',18]]],
  ['sum','P','Bottled Siren Song',{sumDmg:10},[],{e:'siren',m:'drink',pw:42,cd:16}],
  ['sum','T','Locket of Lost Souls',{sumDmg:10,sumCrit:5,sumDur:15},[['summon','sumFrenzy',19],['summon','double',19]]],
  ['sum','A','Mantle of the Deep',{armor:4,sumHp:25,sumDur:15},[['summon','sumHeal',19],['summon','slow',19]]],
  ['sum','W','Bell of the Sunken Crew',{sumDmg:15,sumSpd:10},[['summon','chain',19],['summon','thunder',19]]],
  /* always add new sets at the END: saved items point at their place in this list */
  ['mag','P','Bottled Maelstrom',{cdr:5},[],{e:'surge',m:'drink',pw:42,cd:16}],
  ['mag','T','Moonpull Pearl',{magDmg:5,cdr:5,enRegen:.8},[['cast','energy',19],['crit','chain',19]]],
  ['mag','A','Robe of the Undertow',{armor:4,magDmg:5,hpPct:8},[['cast','shield',19],['taken','frostNova',18]]],
  ['mag','W','Staff of the Black Tide',{magDmg:10,crit:6},[['cast','thunder',19],['crit','meteor',18]]]];
 for(const [path,s,n,st,p,u] of L){const D={id:GEAR_DB.length,n,s,r:5,k:s==='W'?(path==='gun'?'gun':'melee'):s==='A'?'armor':s==='T'?'trinket':'potion',st,p:p.map(q=>({t:q[0],e:q[1],lo:q[2],hi:q[2]})),sea:1,path};if(u)D.u=u;if(path==='sum')D.sumG=1;GEAR_DB.push(D);SEASON.items.push(D.id);}}
/* 0.12.922 (Kyle) SUMGEAR: a new line of items that covers both: summon stats as the base AND a good chance on every summon attack. One weapon, armor and trinket per rarity.
   Added after the season items so every saved item keeps its number. */
{const CH=[[3,6],[5,8],[8,12],[10,14],[13,17],[15,20],[18,24],[21,27]],G=[
  ['Splintered Shepherd\'s Stick',['sumDmg'],['kb']],['Moth-Eaten Kennel Apron',['sumHp'],['sumHeal']],['Rusty Dinner Bell',['sumDur'],['sumHeal']],
  ['Herding Crook',['sumDmg'],['slow']],['Padded Bite Sleeve',['sumHp'],['sumHeal']],['Clicker on a String',['sumSpd'],['sumFrenzy']],
  ['Grave-Caller\'s Rattle',['sumDmg','sumCrit'],['bleed']],['Houndmaster\'s Vest',['sumHp','sumSpd'],['sumFrenzy']],['Jar of Fireflies',['sumSpd','sumDur'],['burn']],
  ['Swarm Censer',['sumSpd','sumDmg'],['poison','sumFrenzy']],['Cloak of Many Paws',['sumDur','sumHp'],['sumHeal','slow']],['Twin-Soul Candle',['sumDmg','sumDur'],['double','burn']],
  ['Scepter of Borrowed Hands',['sumDmg','sumSpd'],['stun','double']],['Hive-Stitched Coat',['sumHp','sumDur'],['sumHeal','poison']],['Whispering Skull',['sumCrit','sumDmg'],['mark','sumFrenzy']],
  ['Warhorn of the Wild Hunt',['sumDmg','sumSpd','sumCrit'],['sumFrenzy','bleed']],['Mantle of the Pack Mother',['sumHp','sumDmg','sumDur'],['sumHeal','sumFrenzy']],['Eye of the Overmind',['sumCrit','sumSpd','sumDur'],['mark','chain']],
  ['Staff of Endless Legions',['sumDmg','sumDur','sumSpd'],['blast','sumFrenzy']],['Carapace of the Brood Queen',['sumHp','sumSpd','sumDur'],['acid','sumHeal']],['Compass of Lost Familiars',['sumDur','sumCrit','sumDmg'],['double','root']],
  ['Crook of the First Shepherd',['sumDmg','sumCrit','sumSpd'],['smite','sumFrenzy','double']],['Shroud of Ten Thousand Souls',['sumHp','sumDur','sumDmg'],['skeleton','sumHeal','slow']],['The World\'s Last Leash',['sumSpd','sumDmg','sumDur'],['thunder','sumFrenzy','mark']]],AR=[1,2,3,4,5,6,8,9];
 G.forEach(([n,S,E],i)=>{const r=Math.floor(i/3),s='WAT'[i%3],st={};if(s==='A')st.armor=AR[r];for(const x of S)st[x]=SUMV[x][r];
   GEAR_DB.push({id:GEAR_DB.length,n,s,r,k:s==='W'?'melee':s==='A'?'armor':'trinket',st,p:E.map((e,q)=>({t:'summon',e,lo:Math.round(CH[r][0]*(q?.75:1)),hi:Math.round(CH[r][1]*(q?.75:1))})),sumG:1});});}
const GEAR_POOL=GEAR_DB.filter(d=>!d.sea);   /* what can drop, be forged, fused or bought */
function seasonOf(p){if(!p.sea||p.sea.n!==SEASON.n)p.sea={n:SEASON.n,pts:0,total:0,wins:0,own:[]};const S=p.sea;S.cp=S.cp||{};for(const id of S.own)if(!S.cp[id])S.cp[id]=1;return S;}   /* cp = how many copies of each are paid for */
function seasonHas(slot,id){const G=gearSlot(slot);return G.stash.filter(i=>i&&i.g===id).length+Object.values(G.eq).reduce((a,E)=>a+(E?Object.values(E).filter(i=>i&&i.g===id).length:0),0);}   /* copies on this save */
function seasonBuy(p,slot,id){const D=GEAR_DB[id],S=seasonOf(p);if(!D||!D.sea)return 'none';const G=gearSlot(slot);if(G.stash.length>=GEAR_STASH)return 'full';
  if(seasonHas(slot,id)>=(S.cp[id]||0)){const C=SEASON.cost[D.s];if(S.pts<C.pts)return 'pts';if((slot.gold||0)<C.gold)return 'gold';if((slot.parts||0)<C.parts)return 'parts';S.pts-=C.pts;slot.gold-=C.gold;slot.parts-=C.parts;S.cp[id]=(S.cp[id]||0)+1;if(!S.own.includes(id))S.own.push(id);}
  const it=newGear(id,Math.random,1);it.ch=D.p.map(q=>q.hi);G.stash.push(it);return it;}   /* season gear always comes with its best chances. Every piece can be bought again: 3 potions + the trinket is a full set on the Alchemist, 2 weapons on Flannel_Man */
function seaSet(slot,k){const E=slot&&slot.gear&&slot.gear.eq&&slot.gear.eq[k];if(!E)return null;const n={tank:0,gun:0,mag:0,sum:0};let any=0;for(const [sl] of gearSlotsOf(k)){const D=gearDef(E[sl]);if(D&&D.sea){n[D.path]++;any=1;}}return any?n:null;}
Object.assign(Game.prototype,{
  setFoes(h,r){const hx=this.heroX(h);return this.enemies.filter(e=>!e.dead&&!e.mcPup&&e.x>-4&&e.x<this.W+4&&Math.abs(e.x-hx)<=r);}
  ,setDmg(h,n,f){return this.rollDice([n,f])*(h.atk/h.base.atk)*1.5;}
  ,setShove(e,x,v){if(e.boss||e.dead||e.fly)return;e.kbv=Math.max(e.kbv||0,v*(1-((e.E&&e.E.kbRes)||0)));e.kbDir=e.x>=x?1:-1;}
  ,setCount(h){return (this.thralls||[]).filter(T=>T.owner===h).length+(this.sbots||[]).filter(b=>b.src===h&&!b.gone).length+(this.tentacles||[]).filter(T=>T.src===h&&!T.done).length+(this.clones||[]).filter(c=>c.owner===h||c.painter===h).length+(this.pslimes||[]).filter(p=>p.owner===h).length+(this.sum7||[]).filter(U=>U.h===h).length+(this.pets||[]).filter(p=>p.owner===h&&p.alive).length+(h.falc&&h.falc.st!=='dead'?1:0);}
  /* The Drowned Guard: a hit is coming in */
  ,setTaken(h,amt,from){const N=h.setN;if(h.underT>0)return 0;if(!(amt>0)||!(N.tank>=3))return amt;amt*=1-.02*(h.barn||0);
    if(from&&from.E&&!from.dead&&!this._inProj&&Math.abs(from.x-this.heroX(h))<45&&!(h.barnT>this.t)){h.barnT=this.t+.35;h.barn=(h.barn||0)+1;if(h.barn>=10){h.barn=0;const hx=this.heroX(h),gy=h.gy||this.G;this.text(hx,gy-58,'BARNACLE BURST!','#3af0d0');this.pfx({s:'wave',x:hx,y:gy,r:50,life:.5,c:'#3af0d0'});this.ev('boom',{});
          setTimeoutSafe(this,.02,()=>{if(h.alive)for(const e of this.setFoes(h,50))this.hitEnemy(e,this.setDmg(h,3,10),h,{blast:1,_set:1});});}}
    return amt;}
  ,setSave(h){if(!(h.setN.tank>=4)||h.setSaved||this.demo||h.pet)return false;h.setSaved=1;h.hp=1;h.alive=true;h.downed=0;h.underT=2;h.stun=0;h.bleeds=[];h.burnT=0;h.poisonT=0;h.stealthT=Math.max(h.stealthT||0,2);const hx=this.heroX(h);this.text(hx,(h.gy||this.G)-58,'DRAGGED UNDER...','#3af0d0');this.pfx({s:'wave',x:hx,y:h.gy||this.G,r:22,life:.6,c:'#1ea89c'});return true;}
  /* The Ghost Broadside: a hit went out */
  ,setHit(h,e,dealt,crit,opt){if(opt._set||opt.dot||opt.tick||this._setG)return;const N=h.setN;
    if(crit&&N.gun>=3){const n=(h.tb||[]).filter(b=>b.bw).length;if(n<5){tbuff(h,{sp:.05},5);h.tb[h.tb.length-1].bw=1;}else{const b=h.tb.filter(b=>b.bw).sort((a,c)=>a.T-c.T)[0];b.T=5;}}
    const mag=this.isMagic(h,opt);if(mag&&N.mag>=2&&!opt.summon&&!(opt.fr&&this.rng()>opt.fr)){h.setM=(h.setM||0)+1;if(h.setM>=6&&!(h.whT>this.t)){h.setM=0;h.whT=this.t+3;(this.whirls=this.whirls||[]).push({h,x:e.x,gy:e.gy!=null?e.gy:this.G,t:0,T:3,k:.25});this.text(e.x,(e.gy||this.G)-40,'WHIRLPOOL','#c496ff');this.ev('whoosh',{});}}
    if(opt.ranged&&!mag&&N.gun>=2&&!(opt.fr&&this.rng()>opt.fr)){h.setS=(h.setS||0)+1;if(h.setS>=8){h.setS=0;this.ghostBall(h,e.x,e.gy!=null?e.gy:this.G,2,10,20);}}}
  /* The Abyssal Choir */
  ,isMagic(h,opt){return !!(opt.magic||(h.abMagic&&!opt.phys));}
  ,setCast(h){if(!h.setN||!(h.setN.mag>=3)||this.demo||h.moonC>this.t)return;h.moonC=this.t+.4;h.moon=h.moonT>this.t?Math.min(5,(h.moon||0)+1):1;h.moonT=this.t+10;h.en=Math.min(h.enMax||100,(h.en||0)+5);this.text(this.heroX(h),(h.gy||this.G)-64,'MOONPULL '+h.moon,'#c496ff');}
  ,magM(h,opt){const S=h.gs6||{},mag=this.isMagic(h,opt);if(opt.dot||opt.raw)return 1;if(!mag)return opt.ranged?1+(S.rngDmg||0)/100:1;return 1+(S.magDmg||0)/100+(h.surU>this.t?h.surB||0:0)+(h.moonT>this.t?.05*(h.moon||0):0);}
  ,choirStep(dt){const sc=this.scroll||0;if(this.whirls&&this.whirls.length){for(const Q of this.whirls){Q.t+=dt;Q.x-=sc*dt;Q.k-=dt;const L=this.enemies.filter(e=>!e.dead&&!e.fly&&Math.hypot(e.x-Q.x,((e.gy!=null?e.gy:this.G)-Q.gy)/.45)<=28);
          for(const e of L)if(!e.boss&&!e.pvp){const s=(e.bossForm?6:20)*dt;e.x+=Math.sign(Q.x-e.x)*Math.min(s,Math.abs(Q.x-e.x));}
          if(Q.k<=0){Q.k+=.5;if(Q.h.alive)for(const e of L)this.hitEnemy(e,this.setDmg(Q.h,1,8),Q.h,{magic:1,_set:1,sure:1,quiet:1});}}this.whirls=this.whirls.filter(Q=>Q.t<Q.T);}
    const V=this.dtide;if(V){V.t+=dt;const st=V.dir*125*dt;V.x+=st-sc*dt;for(const e of this.enemies){if(e.dead||e.fly||e.mcPup)continue;const d=(e.x-V.x)*V.dir;if(d<-8||d>16)continue;
          if(!V.hit.has(e)){V.hit.add(e);if(V.h.alive)this.hitEnemy(e,this.setDmg(V.h,3,12),V.h,{magic:1,_set:1,sure:1});if(!e.dead){e.slow=Math.max(e.slow||0,.3);e.slowT=Math.max(e.slowT||0,3);}V.drag.set(e,e.bossForm||e.elite?14:e.pvp?0:42);}
          const m=V.drag.get(e)||0;if(m>0&&!e.dead&&!e.boss){const q=Math.min(m,Math.abs(st)*.8);e.x=Math.max(4,Math.min(this.W-4,e.x+V.dir*q));V.drag.set(e,m-q);}}
      if(this.rng()<dt*8)this.shake=Math.max(this.shake||0,.08);if(Math.abs(V.x-V.x0)>520||V.x<-70||V.x>this.W+70)this.dtide=null;}}
  ,ghostBall(h,x,gy,n,f,R){this.pfx({s:'proj',p:'tracer',x:x-26,y:gy-120,x0:x-26,y0:gy-120,x1:x,y1:gy-4,arc:0,life:.28,c:'#7dffe8'});
    setTimeoutSafe(this,.28,()=>{this.fx.push({k:'frag',x,gy,t:0,life:.75,raw:1},{k:'ring',x,y:gy-2,t:0,r:R,c:'#3af0d0'});this.ev('boom',{});for(const e of this.enemies)if(!e.dead&&!e.fly&&Math.hypot(e.x-x,((e.gy!=null?e.gy:this.G)-gy)/.45)<=R)this.hitEnemy(e,this.setDmg(h,n,f),h,{blast:1,_set:1,sure:1});});}
  ,setStep(dt){if(this.gship){const S=this.gship;S.t+=dt;while(S.n<8&&S.t>1.2+S.n*.35){S.n++;const L=this.enemies.filter(e=>!e.dead&&!e.fly&&e.x>4&&e.x<this.W-4&&(!this.pvp||Math.abs(e.x-S.cx)<230));if(L.length){const e=L[Math.floor(this.rng()*L.length)];this.shake=Math.max(this.shake||0,.12);this.ghostBall(S.h,e.x,e.gy!=null?e.gy:this.G,2,12,18);}}if(S.t>=S.T)this.gship=null;}
    this.choirStep(dt);if(this.exiting||this.demo)return;
    for(const h of this.heroes){const N=h.setN;if(!N)continue;const hx=this.heroX(h),gy=h.gy||this.G;
      if(h.underT>0){h.underT-=dt;h.pauseT=Math.max(h.pauseT||0,.1);h.moving=false;h.animM=0;if(h.underT<=0){h.underT=0;h.stealthT=0;this.healHero(h,Math.max(0,h.max*.5-h.hp),false,h);this.text(hx,gy-62,'NOT YET!','#3af0d0');this.shake=Math.max(this.shake||0,.4);this.ev('boom',{big:1});this.fx.push({k:'ring',x:hx,y:gy-4,t:0,r:200/3,c:'#3af0d0'});h.geyT=.7;for(const e of this.setFoes(h,200/3)){if(!e.boss)e.stun=Math.max(e.stun||0,e.bossForm?.6:1.5);this.setShove(e,hx,70);}}continue;}
      if(h.geyT>0)h.geyT-=dt;if(!h.alive||h.downed||h.mcT>0)continue;const T=h.setT||(h.setT={w:4,s:6,c:2,k:8,d:8});for(const k in T)if(T[k]>0)T[k]-=dt;
      if(N.tank>=2&&T.w<=0&&this.setFoes(h,40).some(e=>!e.fly)){T.w=10;this.text(hx,gy-56,'HIGH TIDE','#3af0d0');this.pfx({s:'wave',x:hx,y:gy,r:40,life:.55,c:'#3af0d0'});this.pfx({s:'wave',x:hx,y:gy,r:26,life:.4,c:'#aef8ea'});this.ev('whoosh',{});h.shield=Math.max(h.shield||0,h.max*.1);h.shieldT=Math.max(h.shieldT||0,5);for(const e of this.setFoes(h,40))this.setShove(e,hx,110);}
      if(N.gun>=4&&T.s<=0&&!this.gship&&this.setFoes(h,230).length>=3){T.s=25;this.gship={t:0,T:5.5,n:0,h,dir:this.rng()<.5?1:-1,cx:hx};this.text(hx,gy-58,'GHOST SHIP!','#7dffe8');if(this.rng()<.6)Comms.bubble(this,h,Comms.pick(['What is THAT?!','They came when I called.','Everybody get down!','Fire!']),true);}
      if(N.mag>=4&&T.d<=0&&!this.dtide&&this.setFoes(h,190).filter(e=>!e.fly).length>=3){T.d=25;const L=this.setFoes(h,190).filter(e=>!e.fly),dir=L.filter(e=>e.x>=hx).length*2>=L.length?1:-1,x0=hx-dir*170;this.dtide={h,dir,x:x0,x0,t:0,hit:new Set(),drag:new Map()};this.text(hx,gy-62,'DEAD TIDE!','#c496ff');this.shake=Math.max(this.shake||0,.35);this.ev('boom',{big:1});if(this.rng()<.6)Comms.bubble(this,h,Comms.pick(['The tide comes in.','Listen. They\'re singing.','Brace yourselves!','Come up from below!']),true);}
      if(N.sum>=2&&T.c<=0&&this.setFoes(h,170).some(e=>!e.fly)){T.c=15;const SM=this.sumM(h),n=(this.sum7||[]).length%3,x=hx+(h.face||1)*(10+n*6);(this.sum7=this.sum7||[]).push({id:'ca_crew',off:(h.face||1)*(10+n*6),dy:(n-1)*4,P:{T:10*(1+SM.dur),every:.8/(1+SM.spd),dice:[2,6],range:150,c:'#3af0d0'},h,atk:h.base&&h.base.atk?h.atk/h.base.atk:1,t:0,sT:.3,icon:'🧟',mel:true,x,gy:gy+(n-1)*4});this.fx.push({k:'poof',x,gy,t:0,c:'#3af0d0'});this.text(x,gy-40,'ALL HANDS!','#3af0d0');}
      if(N.sum>=4&&T.k<=0){const L=this.setFoes(h,170).filter(e=>!e.fly);if(L.length>=3){T.k=25;let b=L[0],bn=0;for(const e of L){const n=L.filter(o=>Math.abs(o.x-e.x)<30).length;if(n>bn){bn=n;b=e;}}const TN=CHAR.cultist.abilities.find(a=>a.id==='tentacle'),SM=this.sumM(h),A=Object.assign({},TN,{decay:0,life:8,every:1.6,dice:[2,8]});
          for(let i=0;i<3;i++)(this.tentacles=this.tentacles||[]).push({x:Math.max(8,Math.min(this.W-8,b.x+(i-1)*17)),gy:Math.max(LANES[0],Math.min(LANES[LANES.length-1],(b.gy!=null?b.gy:this.G)+(i%2?-5:5))),t:0,life:8*(1+SM.dur),A,src:h,mul:h.base&&h.base.atk?h.atk/h.base.atk:1,atkT:.5+i*.25,anim:'emerge',aT:0,face:i%2?1:-1,hp:60*(1+SM.hp),max:60*(1+SM.hp),swatT:0,spdM:1+SM.spd,flatS:0,kraken:1});
          this.text(b.x,(b.gy||this.G)-62,'RELEASE THE KRAKEN!','#3af0d0');this.shake=Math.max(this.shake||0,.35);this.ev('thorns',{});}}}}
});
/* ---- ITEM LEVEL: rarity sets the range, how loaded the item is for its rarity places it inside, then quality and how well its chances rolled ---- */
const ILV_R=[4,12,20,30,42,55,70,85,96],ILV_W={dmgPct:1,hpPct:1,crit:1.3,acc:.7,armor:1.2,dodge:1.5,kbRes:.5,luck:.5,enRegen:8,cdr:1.3,move:.8,xp:.4,sumDmg:.7,sumSpd:.7,sumHp:.3,sumCrit:1,sumDur:.35,magDmg:1,rngDmg:1},ILV_Q=[.85,1,1.08,1.16];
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
function heroPower(slot,k){const H=slot&&slot.heroes&&slot.heroes[k];if(!H)return 0;const E=(slot.gear&&slot.gear.eq&&slot.gear.eq[k])||{};let g=0;for(const [sl] of gearSlotsOf(k))if(E[sl])g+=itemLvl(E[sl])*(sl[0]==='P'?.5:1);const SN=seaSet(slot,k);if(SN)for(const n of Object.values(SN))g+=[0,0,20,40,70][Math.min(4,n)];return Math.max(0,Math.round(hiddenLvl(k,H)+g*POW.gear)+luckyPower(k,H));}
/* 0.12.925 (Kyle) LUCKY DICE COUNT TOO: every stat roll he's holding is worth Power by its color (a Dark Orange roll, like +22% dodge, is worth about as much as a top item),
   and rolled attack dice are worth 40 Power for every +100% average damage over his normal dice. Bad rolls take a little away. */
const LKPOW=[-4,2,4,7,10,15,21,28,40,60];
function luckyPower(k,H){if(!H)return 0;lkMigrate(H);let p=0;for(const [x,v] of Object.entries(H.ls||{}))if(LK_STAT[x]&&v&&LKPOW[v.t]!=null)p+=LKPOW[v.t];
  if(H.ld){const C=talChar(k,Object.assign({},H,{ld:null}))||CHAR[k]||{},av=(n,d,q)=>n*(d+1)/2+q;for(const w of ['melee','ranged']){const L=H.ld[w],A=C[w];if(!L||!A||!A.dice)continue;const b=av(A.dice[0],A.dice[1],A.flat||0),c=av(L.n||A.dice[0],L.d||A.dice[1],L.f!=null?L.f:A.flat||0);p+=Math.max(-10,Math.min(80,40*(c/Math.max(1,b)-1)));}}return Math.round(p);}
const POW={gear:.75};   /* 0.12.920: a well-talented mid-game hero (about level 14-17) in Uncommon/Rare gear lands at 300-375 (Kyle) */
function teamPower(slot,team){return (team||[]).reduce((a,k)=>a+heroPower(slot,k),0);}
