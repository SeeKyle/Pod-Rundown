/* ================= 0.12.918 (Kyle) PVP: CONTROL THE POINT =================
   3 frames wide, 3 flags, 3 heroes a side. Two whole games run side by side: yours, and the other team's, seen in a mirror (their own left is your right).
   So the enemy team runs the exact same hero code, abilities, talents, gear and sliders as yours. Each side sees the other's heroes as stand-ins
   ('pvp' enemies): a hit on a stand-in lands on the real hero through his own armor, dodge, blocks and shields.
   Zombies live in the game of whichever team is closest; the other side has a linked copy it can hit too. */
const PVP={stunMax:1,stunCd:3,kbCd:2,abFloor:.35,   /* 0.12.919 (Kyle) fairness: after a stun a hero can't be stunned again for 3s, or shoved again for 2s; no ability comes back in under 35% of its listed cooldown, whatever resets it */
  dblAt:180,dblMul:3,   /* 0.12.924 (Kyle) after 3 minutes the match goes into DOUBLE TIME: every point gained counts triple */
  W:1152,R:200/3,tick:.5,inf:5,need:50,lock:60,every:30,win:50,wipe:3,wipeHp:.5,dmg:.55,gold:25,trickle:15,gap:5,special:27,cap:26,   /* R = 200px around a flag; inf = influence per hero every half second */
  flags:[192,576,960],
  modes:{flags:{n:'Control the Point',icon:'🚩',biome:0,win:50,d:'Stand near a flag to fill it. Every 30s each flag you hold pays 1 point. First team to 50 wins. After 3 minutes it\'s Double Time: triple points.'},
         loot:{n:'Supply Run',icon:'📦',biome:2,win:150,d:'Loot the cars along the street (10 points) or raid the rivals\' crates (25 points) and haul the goods back to your own crates. First team to 150 wins. After 3 minutes it\'s Double Time: triple points.'}},
  cars:[40,320,448,576,704,832,1112],carPts:10,cratePts:25,lootCd:30,lootT:2,bagT:20,haul:.5,   /* a looted car or crate stack is empty for 30s; carrying goods halves your speed; a downed carrier drops them for 20s and anyone can grab them */
  rank:{1:{lvl:7,stage:3,xp:.03,gear:[[1,.6],[2,.4]],q:[[0,.25],[1,.75]],n:'Rank 1',d:'About level 7. Common and Uncommon gear.'},
        2:{lvl:15,stage:8,xp:.04,gear:[[3,.7],[4,.3]],q:[[1,.85],[2,.15]],n:'Rank 2',d:'About level 15. Rare gear, with some Epic.'},
        3:{lvl:22,stage:13,xp:.05,gear:[[4,.7],[5,.3]],q:[[1,.7],[2,.3]],n:'Rank 3',d:'About level 22. Epic gear, with some Legendary.'}},
  specials:['fireman','skarcher','screamer','werewolf','bloater','hazmat','tengu','bat']};
HITBOX.hero={w:20,h:46};
const PVP_E={scale:1,aimScale:1,hp:100,spd:0,atk:1,reach:12,armorPts:0,kbRes:.4,name:'Rival',xp:0,pts:0,score:0,goldChance:0,itemChance:0,poise:1};
function pvpPick(L){let r=Math.random();for(const [v,w] of L){if((r-=w)<0)return v;}return L[L.length-1][0];}
/* random gear that suits the hero: his weapon kind, any armor, trinket and potion */
function pvpGear(slot,k,R){const C=CHAR[k]||{},pj=(C.ranged&&C.ranged.proj)||((STYLE[k]||{}).proj),kind=!C.ranged||(STYLE[k]||{}).atk==='blade'?'melee':/arrow|quarrel/.test(pj||'')?'bow':'gun';const E=gearOn(slot,k),hand=rolesOf(k).includes('handler');   /* only Handlers get summoner gear */
  for(const [sl] of gearSlotsOf(k)){const s=sl[0],r=pvpPick(R.gear);let L=GEAR_POOL.filter(d=>d.s===s&&d.r===r&&(!d.sumG||hand)&&(s!=='W'||d.k===kind));if(!L.length)L=GEAR_POOL.filter(d=>d.s===s&&d.r<=2&&d.r>=1&&(!d.sumG||hand)&&(s!=='W'||d.k===kind));
    if(L.length)E[sl]=newGear(L[Math.floor(Math.random()*L.length)].id,null,pvpPick(R.q));}}
function pvpTeam(rank,n){const R=PVP.rank[rank],keys=Object.keys(TREE7).filter(k=>CHAR[k]&&T7_PRESET[k]&&DATA.heroes.some(h=>h.key===k)).sort(()=>Math.random()-.5).slice(0,n||3);
  const slot=newSlot('rival');for(const k of keys){const H=slot.heroes[k];H.lvl=Math.max(1,R.lvl+Math.floor(Math.random()*3)-1);H.tk=k;treeInit(H);H.plan7=Math.random()<.5?1:2;t7PlanApply(k,H);pvpGear(slot,k,R);}
  return {slot,keys};}
class PvpGame extends Game{
  constructor(opt){super(Object.assign({},opt,{W:PVP.W}));this.pvp=1;this.sub=!!opt.sub;this.px=new Map();this.homeX=PVP.flags[0];
    this.wxK='clear';this.wx=null;this.wind=null;this.fog=null;this.boltT=null;this.moonHowl=0;this.nemQ=[];this.loot=[];this.obst=[];this.bgD=0;
    this.heroes.forEach((h,i)=>{h.evMv=1;h.fObj=0;h.x=PVP.flags[0]-14+i*14;h.hp=h.max;h.en=h.enMax||100;});}
  static match(run,slot,rank,real,mode){mode=PVP.modes[mode]?mode:'flags';const tm=pvpTeam(rank,run.team.length);const mk=(team,sl,sub)=>{const r=newRun(team,null);r.stage=PVP.rank[rank].stage;r.gore=run.gore;r.kid=run.kid;r.uncensored=run.uncensored;const g=new PvpGame({run:r,slot:sl,sub});g.st=Object.assign({},g.st,{biome:CFG.biomes[PVP.modes[mode].biome]});return g;};
    const A=mk(run.team.slice(),JSON.parse(JSON.stringify(slot)),0),B=mk(tm.keys,tm.slot,1);A.foe=B;B.foe=A;A.real=real||slot;
    const M=A.M=B.M={rank,mode,win:PVP.modes[mode].win,bags:[],spots:mode==='loot'?PVP.cars.map(x=>({k:'car',x,pts:PVP.carPts,cd:0})).concat([{k:'crate',side:0,x:PVP.flags[0],pts:PVP.cratePts,cd:0},{k:'crate',side:1,x:PVP.flags[2],pts:PVP.cratePts,cd:0}]):null,pts:[0,0],kills:[0,0],gold:0,t:0,pay:PVP.every,ft:0,zT:3,sT:PVP.special,q:[],xp:{},flags:mode==='loot'?[]:PVP.flags.map(x=>({x,inf:0,own:0,lock:0,n:[0,0]}))};A.cam=0;A.side=0;B.side=1;A.syncAll();return A;}
  fx0(f){return this.side?this.W-f.x:f.x;}   // a flag's x as this side sees it
  /* nothing drops here, nobody gets promoted, and XP only comes from downing rivals */
  gearDrop(){}bpDrop(){}gainMed(){}supXp(){}gainXp(){}abilXp(h){if(h&&h.setN&&h.alive)this.setCast(h);}nemesis(){}nemOnHit(){}carAlarm(){}
  home(h){if(!this.M)return super.home(h);if(h.pet&&h.owner)return this.home(h.owner)-(h.dog?6:14);const j=Math.max(0,this.heroes.indexOf(h));if(this.M.spots){const o=this.goal(h);return o?o.x-(o.exact?0:j*7-7):PVP.flags[0]-j*7+7;}return this.fx0(this.M.flags[h.fObj||0])-j*7+7;}
  goal(h){const o=h.goal;if(!o)return null;const r=o.ref,x=o.k==='base'?PVP.flags[0]:o.k==='guard'?PVP.flags[0]:o.k==='escort'?this.heroX(r):o.k==='hunt'?r.x:this.fx0(r);return {x,exact:o.k==='spot'||o.k==='bag'||o.k==='base',k:o.k};}
  kill(e,src){if(e&&e.pvp){this.rivalDown(e,src);return;}super.kill(e,src);this.loot=[];this.stageGold=0;}
  /* a hit on a stand-in lands on the real hero over there */
  rivalHit(e,amt,src,opt){const O=e.pvp.O,h=e.pvp.h;if(!h.alive||(this._rd||0)>2)return 0;let o=src,n=0;while(o&&o.owner&&!o.base&&n++<4)o=o.owner;const from=(o&&O.px.get(o))||null;const b=h.hp+(h.shield||0),cg=CURG,ip=O._inProj;
    this._rd=(this._rd||0)+1;O._rd=(O._rd||0)+1;O._inProj=opt&&Object.keys(opt).length?1:0;CURG=O;try{O.hurtHero(h,amt*PVP.dmg/ENEMY_DMG,from);}finally{CURG=cg;O._inProj=ip;this._rd--;O._rd--;}
    const took=Math.max(0,b-(h.alive?h.hp+(h.shield||0):0));e.hp=e.hpS=h.alive?h.hp:0;return took;}
  rivalDown(e,src){const h=e.pvp.h;if(h.alive){const d=e.hpS-e.hp;if(d>.01)this.rivalHit(e,d/PVP.dmg*ENEMY_DMG/1,null,{dot:1});if(h.alive){e.hp=e.hpS=h.hp;return;}}
    e.dead=true;if(h._cred)return;h._cred=1;const M=this.M;M.kills[this.side]++;if(src&&src.key)this.st8(src).kills++;if(this.sub)return;
    M.gold+=PVP.gold;const S=this.real;if(S){S.gold=(S.gold||0)+PVP.gold;const run=S.run;for(const k of this.run.team){const H=S.heroes[k];if(!H)continue;const x=Math.round(needHeroXp(H.lvl)*PVP.rank[M.rank].xp);M.xp[k]=(M.xp[k]||0)+x;H.xp=(H.xp||0)+x;
        while(H.lvl<MAX_LVL&&H.xp>=needHeroXp(H.lvl)){H.xp-=needHeroXp(H.lvl);H.lvl++;this.ev('herolevel',{key:k,lvl:H.lvl});const o=this.heroes.find(q=>q.key===k);if(o)this.text(this.heroX(o),this.G-70,'LV '+H.lvl,'#7dff9a',true);}if(H.lvl>=MAX_LVL)H.xp=0;}}
    this.text(e.x,(e.gy||this.G)-54,'+'+PVP.gold+'G','#ffd23f',true);this.ev('nemdown',{pvp:1,name:((CHAR[h.key]||{}).name||h.key).replace(/_/g,' ')});}
  /* ---- keep the two games in step */
  rivals(){const O=this.foe;for(const h of O.heroes){if(h.pet||h.dog)continue;let P=this.px.get(h);
      if(P&&!P.dead&&h.alive){const d=P.hpS-P.hp;if(d>.01)this.rivalHit(P,d/PVP.dmg*ENEMY_DMG,null,{dot:1});   /* bleeds, burns and poison that ticked on the stand-in */
        if(h.alive){if(P.stun>0){if(!(h.stunIm>O.t)&&!(h.stun>0)){h.stun=Math.min(PVP.stunMax,P.stun*.6);h.stunIm=O.t+h.stun+PVP.stunCd;}P.stun=0;}if(P.slowT>0&&P.slow>0){h.slow=Math.max(h.slow||0,Math.min(.6,P.slow));h.slowT=Math.max(h.slowT||0,Math.min(1.5,P.slowT));P.slow=0;P.slowT=0;}
          if(P.kbv>1){const v=P.kbv*(1-Math.min(.9,h.kbRes||0))*.6;if(v>(h.kbv||0)&&!(h.kbIm>O.t)){h.kbv=v;h.kbDir=-(P.kbDir||1);if(v>25)h.kbIm=O.t+PVP.kbCd;}P.kbv=0;}}
        else if(!P.dead)this.rivalDown(P,P.lastHitBy||null);}
      if(!h.alive||h.stealthT>0){if(P&&!P.dead)P.dead=true;continue;}h._cred=0;
      if(!P||P.dead||!this.enemies.includes(P)){const E=Object.create(PVP_E);E.name=(CHAR[h.key]||{}).name||h.key;P={pvp:{O,h},type:'hero',E,bossForm:1,bfName:E.name,dmg:6,dmgMul:1,armorPts:0,acc:0,slow:0,slowT:0,stun:0,burn:0,burnT:0,shred:0,walkT:0,anim:0,animT:0,hitFlash:0,phase:0,atkT:0,lane:0,fly:false,ranged:false,elite:false,target:null,skin:'hero'};this.px.set(h,P);this.enemies.push(P);}
      P.x=this.W-O.heroX(h);P.gy=h.gy||this.G;P.y=this.G;P.hp=P.hpS=h.hp;P.max=h.max;P.laneI=h.laneI;P.face=-(h.face||1);P.moving=h.moving;P.goods=h.goods||0;const t=h.plan&&h.plan.tgt;P.target=t&&t.pvp?t.pvp.h:null;}
    this.enemies=this.enemies.filter(e=>!(e.pvp&&e.dead));}
  twins(){const O=this.foe;for(const e of this.enemies){if(e.pvp||e.rem||e.dead)continue;
      if(!e.twin){const Q=Object.assign({},e,{rem:e,target:null,plan:null,leapA:null,poison:0,poisonT:0,poisonBy:null,vile:null,bleeds:null,bleedT:0,bleedDps:0,burnT:0,fb:null,dwT:0,stun:0,slow:0,slowT:0,kbv:0});Q.twin=null;e.twin=Q;e.hpS=Q.hpS=e.hp;O.enemies.push(Q);}
      const Q=e.twin;if(Q.dead){e.dead=true;continue;}
      const dE=e.hpS-e.hp,dQ=Q.hpS-Q.hp,hp=Math.min(e.max,e.hpS-dE-dQ);if(hp<=0){const bO=dQ>dE,cg=CURG;CURG=bO?O:this;try{if(bO)O.kill(Q,null);else this.kill(e,null);}finally{CURG=cg;}e.dead=Q.dead=true;continue;}
      e.hp=Q.hp=e.hpS=Q.hpS=hp;
      if(Q.stun>0){e.stun=Math.max(e.stun||0,Q.stun);Q.stun=0;}if(Q.slowT>0){e.slow=Math.max(e.slow||0,Q.slow||0);e.slowT=Math.max(e.slowT||0,Q.slowT);}if(Q.kbv>0){if(Q.kbv>(e.kbv||0)){e.kbv=Q.kbv;e.kbDir=-(Q.kbDir||1);}Q.kbv=0;}
      if(Q.distractT>0){e.distractT=Math.max(e.distractT||0,Q.distractT);e.distractX=this.W-(Q.distractX||0);Q.distractT=0;}if(Q.rootT>0)e.rootT=Math.max(e.rootT||0,Q.rootT);
      Q.x=this.W-e.x;Q.gy=e.gy;Q.y=e.y;Q.laneI=e.laneI;Q.face=-(e.face||1);Q.phase=e.phase;Q.big=e.big;}
    for(const Q of this.enemies)if(Q.rem&&(Q.rem.dead||Q.rem.twin!==Q))Q.dead=true;
    this.enemies=this.enemies.filter(e=>!(e.dead&&(e.rem||e.twin)));}
  /* a zombie belongs to whichever team is nearer */
  handOver(){const O=this.foe,near=(G,x)=>G.aliveHeroes().reduce((m,h)=>Math.min(m,Math.abs(G.heroX(h)-x)),1e9);
    for(const e of this.enemies){const Q=e.twin;if(e.pvp||e.rem||e.dead||!Q||e.leapA||e._sw>this.t)continue;if(near(O,this.W-e.x)+20<near(this,e.x)){Q.rem=null;Q.twin=e;Q.target=null;Q.plan=null;Q.thinkT=0;Q.atkT=e.atkT;Q._sw=O.t+1.5;e.rem=Q;e.twin=null;e.target=null;e.plan=null;}}}
  syncAll(){this.rivals();this.foe.rivals();this.twins();this.foe.twins();}
  /* zombies with nobody near them shamble for the middle frame; archers walk up and shoot whoever is closest */
  roam(e,dt,sp,al){if(e.fly)return false;let T=null,d=1e9;for(const h of al){const q=Math.abs(this.heroX(h)-e.x);if(q<d){d=q;T=h;}}const go=(tx)=>{const dx=tx-e.x;e.moving=Math.abs(dx)>4;if(e.moving){e.face=Math.sign(dx);e.x+=e.face*Math.min(Math.abs(dx),e.E.spd*sp*dt);}if(e.laneI==null){e.laneI=Math.floor(this.rng()*LANES.length);e.gy=LANES[e.laneI];}e.y=e.gy;};
    if(d>150){go(this.W/2);return true;}
    if(!e.ranged)return false;if(d>120)go(this.heroX(T));else e.moving=false;e.face=this.heroX(T)>e.x?1:-1;e.atkT+=dt;
    if(e.atkT>=e.E.atk){e.atkT=0;e.anim=1;e.animT=e.E.animAtk||.3;setTimeoutSafe(this,e.E.shotAt||.3,()=>{if(!e.dead&&!(e.stun>0)&&T.alive){this.enemyShot(e,T);this.ev('bow',{});}});}return true;}
  trickle(type){for(const G of [this,this.foe])if(G.enemies.filter(e=>!e.pvp&&!e.dead).length<PVP.cap){const li=Math.floor(this.rng()*LANES.length);const e=G.spawnEnemy(type,{x:-4,laneI:li,gy:LANES[li],face:1});if(e.E.worm){e.E=Object.create(e.E);e.E.worm=null;}}}
  wipeStep(dt){if(this.aliveHeroes().length){this.wipeT=null;return;}this.wipeT=(this.wipeT==null?PVP.wipe:this.wipeT)-dt;if(this.wipeT>0)return;this.wipeT=null;
    this.heroes.forEach((h,i)=>{h.x=12+i*10;h.laneI=[2,1,3][i%3];h.gy=LANES[h.laneI];h.gone=0;this.revive(h);h.hp=h.max*PVP.wipeHp;h.en=(h.enMax||100)*.5;h.fObj=0;h.flagT=0;h.goal=null;h.dragged=0;});this.text(24,this.G-80,'BACK IN THE FIGHT','#7dff9a',true);}
  flagStep(dt){const M=this.M;M.ft+=dt;while(M.ft>=PVP.tick){M.ft-=PVP.tick;
      for(const f of M.flags){f.n=[this,this.foe].map(G=>G.aliveHeroes().filter(h=>!h.pet&&Math.abs(G.heroX(h)-G.fx0(f))<=PVP.R).length);if(f.lock>0){f.lock=Math.max(0,f.lock-PVP.tick);continue;}
        f.inf=Math.max(-PVP.need,Math.min(PVP.need,f.inf+PVP.inf*(f.n[0]-f.n[1])));const o=f.inf>=PVP.need?1:f.inf<=-PVP.need?-1:0;
        if(o&&o!==f.own){f.own=o;f.lock=PVP.lock;for(const G of [this,this.foe])for(const h of G.heroes)h.flagT=0;this.text(f.x,this.G-96,o>0?'FLAG TAKEN':'FLAG LOST',o>0?'#7dff6a':'#ff5a4a',true);this.ev(o>0?'heal':'clunk',{});
          const G=o>0?this:this.foe,s=G.aliveHeroes().find(h=>Math.abs(G.heroX(h)-G.fx0(f))<=PVP.R);if(s)Comms.bubble(G,s,Comms.pick(['Flag is ours!','Point secured!','That one\'s ours. Next!','Locked it down!']),true);}}}
    if(M.spots)return;M.pay-=dt;if(M.pay<=0){M.pay+=PVP.every;const a=M.flags.filter(f=>f.own>0).length,b=M.flags.filter(f=>f.own<0).length;const m=this.dbl();M.pts[0]+=a*m;M.pts[1]+=b*m;for(const f of M.flags)if(f.own)this.text(f.x,this.G-84,'+'+m,f.own>0?'#7dff6a':'#ff5a4a',true);
      if(Math.max(...M.pts)>=M.win&&a+b>0&&M.pts[0]!==M.pts[1])this.over=M.pts[0]>M.pts[1]?'pvpwin':'pvploss';}}
  /* ---- Supply Run */
  lootStep(dt){const M=this.M;if(!M.spots)return;for(const S of M.spots)if(S.cd>0)S.cd=Math.max(0,S.cd-dt);for(const b of M.bags)b.t-=dt;M.bags=M.bags.filter(b=>b.t>0);
    for(const G of [this,this.foe])for(const h of G.heroes){if(h.pet)continue;const hx=G.heroX(h);
      if(!h.alive){h.looting=null;if(h.goods){M.bags.push({x:G.fx0({x:hx}),gy:h.gy||G.G,pts:h.goods,t:PVP.bagT});h.goods=0;G.text(hx,(h.gy||G.G)-44,'GOODS DROPPED','#ffb347');}continue;}
      if(h.goods){h.looting=null;if(Math.abs(hx-PVP.flags[0])<=16){const pt=h.goods*this.dbl();M.pts[G.side]+=pt;h.goods=0;h.goal=null;h.flagT=0;h.hauls=(h.hauls||0)+1;G.text(hx,(h.gy||G.G)-60,'+'+pt+' DELIVERED','#ffd23f',true);this.ev('camp',{});if(G.rng()<.5)Comms.bubble(G,h,Comms.pick(['Delivered!','Special delivery!','That\'s '+pt+' for us!','Stack it up!']),true);
            if(M.pts[G.side]>=M.win&&!this.over)this.over=G.side?'pvploss':'pvpwin';}continue;}
      const bag=M.bags.find(b=>Math.abs(G.fx0(b)-hx)<=9);if(bag){M.bags=M.bags.filter(b=>b!==bag);this.takeGoods(G,h,bag.pts);continue;}
      const S=h.goal&&h.goal.k==='spot'?h.goal.ref:null;if(!S||S.cd>0||(S.k==='crate'&&S.side===G.side)||Math.abs(G.fx0(S)-hx)>12||h.stun>0||h.dash2||h.leap){h.looting=null;continue;}
      if(!h.looting||h.looting.S!==S)h.looting={S,t:0,T:PVP.lootT};h.looting.t+=dt;h.pauseT=Math.max(h.pauseT||0,.08);h.moving=false;   /* rummaging */
      if(h.looting.t>=PVP.lootT){S.cd=PVP.lootCd;h.looting=null;for(const Q of [this,this.foe])for(const o of Q.heroes)if(o.goal&&o.goal.ref===S)o.flagT=0;this.takeGoods(G,h,S.pts);}}}
  /* 0.12.919 (Kyle) an internal cooldown on every ability in PvP: resets and refunds can't chain the same ability back to back */
  fairStep(){for(const h of this.heroes){if(h.pet||!h.base||!h.base.char)continue;const F=h.icF||(h.icF={});for(const a of h.base.char.abilities||[]){const k=CD_KEY[a.id];if(!k||a.passive||!(a.cd>2)||a.id==='candles'||a.id==='partshot')continue;const c=F[k]||(F[k]={v:0,t:0}),v=h[k]||0;
        if(v>c.v+.6)c.t=this.t+Math.max(1.5,a.cd*PVP.abFloor);if(c.t>this.t&&v<c.t-this.t)h[k]=c.t-this.t;c.v=h[k]||0;}}}
  dbl(){return this.M.t>=PVP.dblAt?PVP.dblMul:1;}
  takeGoods(G,h,pts){h.goods=pts;h.goal={k:'base'};h.flagT=0;h.plan=null;h.thinkT=0;G.text(G.heroX(h),(h.gy||G.G)-58,'GOODS +'+pts*this.dbl(),'#ffd23f',true);G.ev('clunk',{});if(G.rng()<.5)Comms.bubble(G,h,Comms.pick(['Got the goods! Cover me!','This is HEAVY.','Hauling it home!','Bag secured, moving slow!']),true);}
  step(dt){if(this.sub)return super.step(dt);if(this.over)return;const B=this.foe,M=this.M;M.t+=dt;if(!M.dbl&&M.t>=PVP.dblAt){M.dbl=1;this.ev('doubletime',{});this.shake=Math.max(this.shake||0,.4);}
    M.zT-=dt;if(M.zT<=0){M.zT+=PVP.trickle;this.trickle('zombie');M.q.push(PVP.gap);}for(let i=M.q.length-1;i>=0;i--){M.q[i]-=dt;if(M.q[i]<=0){M.q.splice(i,1);this.trickle('zombie');}}
    M.sT-=dt;if(M.sT<=0){M.sT+=PVP.special;this.trickle(PVP.specials[Math.floor(this.rng()*PVP.specials.length)]);}
    const both=(M.odd=!M.odd)?[this,B]:[B,this];for(const G of both){Game.prototype.step.call(G,dt);this.syncAll();}   /* they take turns going first */
    M.hT=(M.hT||0)-dt;if(M.hT<=0){M.hT=.4;this.handOver();B.handOver();}
    this.fairStep();B.fairStep();this.wipeStep(dt);B.wipeStep(dt);if(M.spots)this.lootStep(dt);else this.flagStep(dt);this.syncAll();
    for(const e of B.events)if(!/level|defeat|clear|item|lucky|nem/.test(e.type))this.events.push(e);B.events.length=0;this.shake=Math.max(this.shake||0,(B.shake||0)*.6);B.shake=0;for(const G of [this,B]){G.loot=[];G.stageGold=0;}
    /* camera: follows your team; tapping a flag looks over there for a few seconds */
    const al=this.aliveHeroes();let tx=al.length?al.reduce((a,h)=>a+h.x,0)/al.length:0;if(this.look){this.look.t-=dt;if(this.look.t<=0)this.look=null;else tx=this.look.x;}
    tx=Math.max(0,Math.min(this.W-CFG.W,tx-CFG.W/2));this.cam+=(tx-this.cam)*Math.min(1,dt*(this.look?6:2.2));}
}
/* ---- which flag to go for: every hero decides for himself, from his sliders */
Brain.pickFlag=function(g,h){if(g.M.spots)return Brain.pickHaul(g,h);const M=g.M,W=g.W;if(h.flagT>g.t&&h.fObj!=null)return;const tr=k=>trait(h,k),me=g.side?-1:1,hx=g.heroX(h),pals=g.alive().filter(o=>o!==h&&!o.pet),foes=g.enemies.filter(e=>e.pvp&&!e.dead);
  const aggr=tr('aggr'),lone=tr('pack'),plan=tr('plan'),exec=tr('exec'),hp=h.hp/h.max;let bi=0,bs=-1e9;
  M.flags.forEach((f,i)=>{const x=g.fx0(f),own=f.own*me,inf=f.inf*me,d=Math.abs(x-hx),eta=d/22,nF=foes.filter(e=>Math.abs(e.x-x)<PVP.R*1.4).length,mates=pals.filter(o=>o.fObj===i).length;let s=0;
    if(own>0)s=f.lock>0?-3:nF?9:inf<PVP.need?8:1+5*(1-aggr);   /* ours: Calculated heroes stay on guard, everyone comes back if it's under attack */
    else s=f.lock>eta+4?-1.5-f.lock*.03:own<0?10.5:10;   /* theirs or empty: go take it (unless it's still locked when he'd get there) */
    s+=(aggr-.5)*8*(x/W-.5);                                /* Blind Aggression pushes deep, Calculated stays near home */
    s-=d/W*(11-4*tr('pace'));                               /* quicker heroes mind the walk less */
    s+=mates*3.2*(1-2*lone);                                /* Pack Hunters go together, Lone Wolves split off to another flag */
    if(nF)s+=(1-tr('aware'))*2+aggr*2-Math.max(0,nF-mates-1)*(1.5+3.5*(1-aggr)+2.5*tr('nerve'));   /* outnumbered: careful and panicky heroes think twice */
    const hurt=pals.filter(o=>Math.abs(g.heroX(o)-x)<PVP.R*1.5&&o.hp/o.max<.5).length+g.heroes.filter(o=>!o.alive&&o.downed&&Math.abs(o.x-x)<PVP.R*1.5).length;s+=hurt*4*(1-tr('self'));   /* Selfless heroes go where a friend is in trouble */
    if(inf>0&&own<=0&&!(f.lock>0))s+=3*exec*inf/PVP.need;   /* Optimal heroes finish a capture that's nearly done */
    if(hp<.35)s+=(1-aggr)*4*(1-x/W);                        /* badly hurt and careful: fall back toward home */
    if(i===h.fObj)s+=3.5*(1-plan);                          /* On Track heroes stick with the plan */
    s+=(Math.random()-.5)*5*(1-exec);if(s>bs){bs=s;bi=i;}});
  const ch=bi!==h.fObj;h.fObj=bi;h.flagT=g.t+2.5+5*(1-plan)+Math.random()*2;h.fWhy=['home flag','middle flag','their flag'][bi];
  if(ch&&!h.pet&&Math.random()<.12+.3*tr('talk')){const f=M.flags[bi];Comms.bubble(g,h,Comms.pick(f.own*me>0?['Falling back to the '+h.fWhy+'!','I\'ll hold the '+h.fWhy+'.','They\'re on our flag!']:['On the '+h.fWhy+'!','Taking the '+h.fWhy+'!','Push to the '+h.fWhy+'!']));}};

/* Supply Run: loot, haul, escort, hunt a rival carrier or guard the crates, scored by the same sliders */
Brain.pickHaul=function(g,h){const M=g.M,W=g.W;if(h.pet)return;if(h.goods){h.goal={k:'base'};h.fWhy='hauling '+h.goods+' points home';return;}
  const G0=h.goal,stale=!G0||(G0.k==='spot'&&G0.ref.cd>0&&!(h.flagT>g.t))||(G0.k==='bag'&&!M.bags.includes(G0.ref))||(G0.k==='escort'&&(!G0.ref.alive||!G0.ref.goods))||(G0.k==='hunt'&&(G0.ref.dead||!G0.ref.goods))||G0.k==='base';
  if(!stale&&h.flagT>g.t)return;if(h.looting)return;
  const tr=k=>trait(h,k),hx=g.heroX(h),aggr=tr('aggr'),lone=tr('pack'),exec=tr('exec'),pace=tr('pace'),self=tr('self'),hp=h.hp/h.max,pals=g.alive().filter(o=>o!==h&&!o.pet),foes=g.enemies.filter(e=>e.pvp&&!e.dead);let best=null,bs=-1e9;
  const add=(k,ref,x,s,why)=>{const d=Math.abs(x-hx);s-=d/W*(12-4*pace);const nF=foes.filter(e=>Math.abs(e.x-x)<70).length;if(k!=='hunt'&&k!=='guard'&&nF)s-=nF*(1+2.5*(1-aggr)+1.5*tr('nerve'));if(hp<.35)s-=(1-aggr)*6*(x/W);
    if(G0&&G0.k===k&&G0.ref===ref)s+=3.5*(1-tr('plan'));s+=(Math.random()-.5)*5*(1-exec);if(s>bs){bs=s;best={k,ref,why};}};
  for(const S of M.spots){if(S.k==='crate'&&S.side===g.side)continue;const x=g.fx0(S),eta=Math.abs(x-hx)/22;if(S.cd>eta+2)continue;const on=pals.filter(o=>o.goal&&o.goal.ref===S&&!o.goods).length;
    add('spot',S,x,(S.k==='crate'?11+6*(aggr-.5)+3*exec:10)-on*7+(lone<.4?pals.filter(o=>Math.abs(g.home(o)-x)<90).length*1.5:-pals.filter(o=>Math.abs(g.home(o)-x)<60).length*1.5*lone),S.k==='crate'?'raiding their crates':'looting a car');}   /* bold heroes raid the crates, Optimal ones know they pay more; nobody doubles up on one car */
  for(const b of M.bags)add('bag',b,g.fx0(b),15,'grabbing dropped goods');
  for(const o of pals)if(o.goods)add('escort',o,g.heroX(o),4+6*(1-self)+3*(1-lone)-pals.filter(q=>q.goal&&q.goal.k==='escort'&&q.goal.ref===o).length*5,'escorting '+Comms.name(o));   /* Selfless and pack heroes walk the carrier home */
  for(const e of foes)if(e.goods)add('hunt',e,e.x,6+7*aggr+e.goods*.12+3*tr('size')-pals.filter(q=>q.goal&&q.goal.k==='hunt'&&q.goal.ref===e).length*2.5*(.3+lone),'chasing their carrier');   /* Aggressive heroes run the rival carrier down */
  const raid=foes.filter(e=>e.x<PVP.flags[0]+130).length;add('guard',null,PVP.flags[0],raid?9+3*(1-aggr):(1-aggr)*4-3,'guarding our crates');
  if(best){const ch=!G0||best.k!==G0.k||best.ref!==G0.ref;h.goal=best;h.fWhy=best.why;h.flagT=g.t+2+4*(1-tr('plan'))+Math.random()*1.5;
    if(ch&&Math.random()<.1+.25*tr('talk')&&best.k!=='guard')Comms.bubble(g,h,Comms.pick({spot:['Checking that one!','Mine!','Let\'s see what\'s in here.'],bag:['Loose goods!','I got it!'],escort:['I\'ll cover you!','Keep moving, I got your back!'],hunt:['Drop it!','They\'re hauling, get them!','Carrier! Take them down!']}[best.k]));}};
