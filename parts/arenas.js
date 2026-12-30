/* ==== 0.12.975 (Kyle) COOLER PVP MAPS, and rivals who bring a real team ====
   Four maps. Each has its own night, its own danger that both teams have to watch out for, and a shrine in the middle ground that lights up now and then:
   whoever walks through it first gets the blessing for the whole team. Dangers hurt, but they never finish anybody off. */
const ARENAS=[
 {id:'moon',n:'Blood Moon Lake',icon:'🩸',biome:0,wx:'bloodmoon',hz:'grave',tint:'rgba(120,8,18,.13)',d:'Grave hands burst out of the ground and hold whoever is standing there.'},
 {id:'storm',n:'Stormy Hollow',icon:'⛈️',biome:1,wx:'rain',hz:'bolt',tint:'rgba(30,60,110,.14)',d:'Lightning strikes where the ground starts to glow.'},
 {id:'rush',n:'Runaway Downtown',icon:'🚗',biome:2,wx:'clear',hz:'car',tint:'rgba(120,60,10,.08)',d:'Now and then a car with nobody driving comes flying down the street. Watch the headlights.'},
 {id:'gas',n:'Quarantine Leak',icon:'☣️',biome:3,wx:'fog',hz:'gas',tint:'rgba(60,110,10,.12)',d:'Green gas leaks out and drifts across the road. It slows you down and burns your lungs.'}];
const arenaOf=id=>ARENAS.find(a=>a.id===id)||ARENAS[0];
const ARN={every:21,first:14,warn:1.7,hit:.12,orbEvery:32,orbFirst:18,orbT:22,buffT:12};
const ORBS={fury:{n:'FURY',c:'#ff6a3a',s:'+25% damage'},swift:{n:'SWIFT',c:'#5ad8ff',s:'+25% speed'},mend:{n:'MEND',c:'#7dff9a',s:'35% life back'}};
/* the two sides of a match, in one list, with where they really stand on the map */
PvpGame.prototype.both=function(f){for(const G of this.M.odd?[this,this.foe]:[this.foe,this])for(const h of G.heroes)if(h.alive&&!h.pet&&!h.dog)f(G,h,G.side?this.W-G.heroX(h):G.heroX(h));};
PvpGame.prototype.arenaInit=function(id){const A=arenaOf(id==='any'||!id?ARENAS[Math.floor(Math.random()*ARENAS.length)].id:id);this.M.map=A.id;this.M.hz=[];this.M.hT2=ARN.first;this.M.orb=null;this.M.oT=ARN.orbFirst;for(const G of [this,this.foe]){G.st=Object.assign({},G.st,{biome:CFG.biomes[A.biome]});G.wxK=A.wx;G.wx=WEATHER[A.wx]||null;G.bgD=A.biome===1?HOOD_START:0;}};
function arenaHurt(M,G,h,x,k,opt){opt=opt||{};if(h.invulnT>0||h.stealthT>0||h.underT>0)return false;if(G.rng()<.12+.45*trait(h,'aware')){G.text(G.heroX(h),(h.gy||G.G)-46,'DODGED','#cfe8ff');return false;}
  h.hp=Math.max(1,h.hp-h.max*k);h.hitFlash=.2;G.text(G.heroX(h),(h.gy||G.G)-46,'-'+Math.round(h.max*k),'#ff9a6a',true);if(opt.stun&&!(h.stunIm>G.t)){h.stun=Math.max(h.stun||0,opt.stun);h.stunIm=G.t+opt.stun+PVP.stunCd;}if(opt.kb&&!(h.kbIm>G.t)){h.kbv=Math.max(h.kbv||0,opt.kb);h.kbDir=opt.dir*(G.side?-1:1);h.kbIm=G.t+PVP.kbCd;}return true;}
PvpGame.prototype.arenaStep=function(dt){const M=this.M,A=arenaOf(M.map),W=this.W;if(!M.hz)return;
  /* the danger. Both ends of the map get the same treatment, mirrored, so nobody can call it unfair */
  M.hT2-=dt;if(M.hT2<=0){M.hT2+=ARN.every*(M.dbl?.7:1);const r=()=>this.rng();
    if(A.hz==='grave'||A.hz==='bolt'){const n=A.hz==='bolt'?3:2;for(let i=0;i<n;i++){const x=90+r()*(W/2-110),li=Math.floor(r()*LANES.length);for(const X of [x,W-x])M.hz.push({k:A.hz,x:X,y:LANES[li],t:-i*.55,T:ARN.warn,r:A.hz==='bolt'?17:24});}}
    else if(A.hz==='car'){const dir=r()<.5?1:-1;M.hz.push({k:'car',dir,x:dir>0?-90:W+90,y:LANES[r()<.5?1:3],t:0,T:ARN.warn,i:Math.floor(r()*5),hit:new Set()});this.ev('caralarm',{});}
    else{const x=W/2;for(const d of [-1,1])M.hz.push({k:'gas',x:x+d*30,dir:d,t:0,T:1.2,L:15,r:46,s:r()*9});}}
  for(const z of M.hz){z.t+=dt;if(z.t<z.T)continue;
    if(z.k==='grave'||z.k==='bolt'){if(!z.done){z.done=1;this.shake=Math.max(this.shake||0,z.k==='bolt'?.35:.12);if(z.k==='bolt')this.ev('thunder',{});this.both((G,h,x)=>{if(Math.abs(x-z.x)<z.r&&Math.abs((h.gy||G.G)-z.y)<15)arenaHurt(M,G,h,x,z.k==='bolt'?ARN.hit*1.3:ARN.hit*.8,{stun:z.k==='bolt'?.4:.9});});for(const G of [this,this.foe])for(const e of G.enemies)if(!e.pvp&&!e.rem&&!e.dead&&Math.abs((G.side?W-e.x:e.x)-z.x)<z.r)e.hp-=e.max*(z.k==='bolt'?.8:.3);}if(z.t>z.T+.9)z.end=1;}
    else if(z.k==='car'){z.x+=z.dir*430*dt;this.both((G,h,x)=>{if(!z.hit.has(h)&&Math.abs(x-z.x)<26&&Math.abs((h.gy||G.G)-z.y)<10){z.hit.add(h);if(arenaHurt(M,G,h,x,ARN.hit*1.25,{kb:90,dir:z.dir}))this.shake=Math.max(this.shake||0,.3);}});for(const G of [this,this.foe])for(const e of G.enemies)if(!e.pvp&&!e.rem&&!e.dead&&Math.abs((G.side?W-e.x:e.x)-z.x)<24&&Math.abs((e.gy||G.G)-z.y)<12)e.hp-=e.max;if(z.x<-120||z.x>W+120)z.end=1;}
    else{z.x+=z.dir*19*dt;z.pt=(z.pt||0)+dt;const tick=z.pt>=.5;if(tick)z.pt-=.5;this.both((G,h,x)=>{if(Math.abs(x-z.x)>z.r)return;h.slow=Math.max(h.slow||0,.25);h.slowT=Math.max(h.slowT||0,.4);if(tick&&h.hp>h.max*.15){h.hp-=h.max*.012;if(G.rng()<.12)G.text(G.heroX(h),(h.gy||G.G)-46,'*cough*','#b8e060');}});if(z.t>z.L)z.end=1;}}
  M.hz=M.hz.filter(z=>!z.end);
  /* the shrine's light */
  if(M.orb){const o=M.orb;o.t+=dt;let who=null;this.both((G,h,x)=>{if(!who&&Math.abs(x-o.x)<13&&!(h.stun>0))who=[G,h];});if(who){const [G,h]=who,O=ORBS[o.k];M.orb=null;M.oT=ARN.orbEvery;for(const u of G.heroes){if(!u.alive)continue;if(o.k==='mend')u.hp=Math.min(u.max,u.hp+u.max*.35);else{if(o.k==='fury'){u.evDmg=(u.evDmg||1)*(u.orbF?1:1.25);u.orbF=G.t+ARN.buffT;}else{u.evMv=(u.evMv||1)*(u.orbS?1:1.25);u.orbS=G.t+ARN.buffT;}}}
        this.text(o.x,this.G-92,(G.side?'RIVALS GOT ':'')+O.n+'!',G.side?'#ff8a7a':O.c,true);this.ev('levelpvp',{});if(G.rng()<.7)PVB(G,h,Comms.pick(o.k==='fury'?['I feel that!','Now we hit harder!','Oh, this is nice.']:o.k==='swift'?['Move move move!','My feet are on fire!','Catch us now!']:['Back on our feet!','That hits the spot.','Patched up!']));}
      else if(o.t>ARN.orbT){M.orb=null;M.oT=ARN.orbEvery*.6;}}
  else if((M.oT-=dt)<=0){M.oT=9;const P=M.spots?[W/2]:[W/2-192,W/2+192,W/2],q=M.orbN=(M.orbN||0)+1;M.orb={x:P[(q+(M.orbR=M.orbR==null?Math.floor(this.rng()*3):M.orbR))%P.length],k:['fury','swift','mend'][Math.floor(this.rng()*3)],t:0};this.text(M.orb.x,this.G-92,'THE SHRINE WAKES','#ffe9a8',true);this.ev('heal',{});}
  for(const G of [this,this.foe])for(const u of G.heroes){if(u.orbF&&G.t>u.orbF){u.evDmg=(u.evDmg||1)/1.25;u.orbF=0;}if(u.orbS&&G.t>u.orbS){u.evMv=(u.evMv||1)/1.25;u.orbS=0;}}};
{const st=PvpGame.prototype.step;PvpGame.prototype.step=function(dt){st.call(this,dt);if(!this.sub&&!this.over&&this.M.hz)this.arenaStep(dt);};
 const mt=PvpGame.match;PvpGame.match=function(run,slot,rank,real,mode,who,map){const A=mt.call(PvpGame,run,slot,rank,real,mode,who);A.arenaInit(map);return A;};
 /* heroes know about both: IF the shrine is lit, close by, and nobody is on me THEN I grab it (the closest one goes). IF I'm standing in trouble and I noticed THEN I get out of it */
 const rc=Brain.rivalCare;Brain.rivalCare=function(g,h){const M=g.M;if(M&&M.hz&&!h.pet&&!h.dog&&!h.goods){const hx=g.heroX(h),X=x=>g.side?g.W-x:x,TW=g.tWin(h),tc=x=>Math.max(TW[0]+6,Math.min(TW[1]-6,x));
   for(const z of M.hz){if(z.k==='car'||z.t>z.T+.2&&z.k!=='gas')continue;const zx=X(z.x),d=hx-zx,r=z.r+8;if(Math.abs(d)<r&&(z.k==='gas'||Math.abs((h.gy||g.G)-z.y)<17)){if(h.hzN!==z){h.hzN=z;h.hzGo=g.rng()<.3+.65*trait(h,'aware');}if(h.hzGo)return {xoff:0,intent:'regroup',runMul:1.6,goTo:{spot:1,x:tc(zx+(d<0?-1:1)*(r+8))},reviveLane:h.laneI};}}
   if(M.orb&&!h.follow){const ox=X(M.orb.x),d=Math.abs(ox-hx);if(d<175&&!g.enemies.some(e=>e.pvp&&!e.dead&&Math.abs(e.x-hx)<55)&&!g.aliveHeroes().some(o=>o!==h&&!o.pet&&Math.abs(g.heroX(o)-ox)<d-4))return {xoff:0,intent:'regroup',runMul:1.5,goTo:{spot:1,x:tc(ox)},reviveLane:h.laneI};}}
  return rc.call(this,g,h);};}
/* ---- rivals from outside: another player can hand over their own save, and that's the team that shows up, with their real levels, talents and gear */
function xRivals(){return (window.CRYPT_RIVALS||[]).map(x=>xRival(x)).filter(Boolean);}
const XRV=new Map();function xRival(x){{const c=XRV.get(x.id);if(c&&c.src===x.save)return c.r;}let r=null;try{const d=typeof x.save==='string'?JSON.parse(x.save):x.save,sl=[].concat(...Object.values(d.players||{}).map(P=>(P&&P.slots)||[])).filter(s=>s&&s.run&&s.run.team&&s.run.team.length).sort((a,b)=>teamPower(b,b.run.team)-teamPower(a,a.run.team))[0];
   if(sl){const team=sl.run.team.filter(k=>CHAR[k]&&sl.heroes[k]);if(team.length)r=Object.assign({s:String(x.n||'RIVAL').toUpperCase(),t:'',c:'#4c6b34',c2:'#141d10',first:'Let\'s see what you\'ve got.',hi:[],won:[],lost:[],talk:[],tip:'I\'m not telling. My whole team is right there, go look at them.',d:['','',''],rest:['Give me a bit.'],go:'Here we go!',win:['Good game.'],lose:['Okay, you got me.'],u:{hi:''}},x,{x:1,team,slot:sl,plan:team.map(()=>0)});}}catch(e){console.log('rival',e);}XRV.set(x.id,{src:x.save,r});return r;}
const rivalAll=()=>xRivals().concat(RIVALS);
const xRank=rv=>{const l=rv.team.reduce((a,k)=>a+rv.slot.heroes[k].lvl,0)/rv.team.length;return l<11?1:l<19?2:3;};
