window.LAB=(key,plan,lvl,st,secs,opt)=>{opt=opt||{};const alt={soldier:'archer',lumberjack:'knight'};const S=[key==='lumberjack'?'knight':'lumberjack',key==='soldier'?'archer':'soldier'];
 const g=mkGame([key,...S],lvl,st,plan);g.run.stage=st;const W=g.W;
 g.obst=[];g.portals=[];g.ptWant=0;g.loot=[];g.pools=[];g.barrels=[];g.founds=[];g.walls=g.walls||[];g.wxK='clear';g.wx=null;g.nemQ=[];g.evm=null;g.st.len=1e9;g.st.boss=null;g.supplyDrop=1;
 const H=g.heroes.find(h=>h.key===key),A=g.heroes.filter(h=>S.includes(h.key));
 const strip=h=>{h.base=Object.assign({},h.base);h.base.char=Object.assign({},h.base.char,{abilities:[]});h.ults=[{name:'x',cd:1e9,en:1e9,o:{custom:'labnone',cd:1e9,en:1e9}}];h.gp=[];h.fx6=null;h.capF=[];h.t7r=null;};
 A.forEach(strip);if(opt.base)strip(H);
 const R={buff:[0,0],en:0,block:0,tank:0,ctl:0,slow:0,mark:0,rev:0,downs:0,hurt:0,keys:{},tbs:{},tdmg:0,up:0};
 const isA=o=>A.includes(o);
 A.forEach(o=>{let v=o.en||0;Object.defineProperty(o,'en',{get:()=>v,set:x=>{if(x>v)R.en+=x-v;v=x;},configurable:true});});
 g.lab={tb:(o,b,B,act)=>{if(isA(o)){b._act=act;const k=JSON.stringify(Object.keys(B).filter(q=>B[q]))+(act?act.key===o.key?'self':act.key:'none');R.tbs[k]=(R.tbs[k]||0)+1;b._k=k;}}};
 let spT=0,q=[];g.labSpawn=function(dt){spT-=dt;if(spT<=0){spT+=15;q.push(0,2,4);}q=q.map(t=>t-dt);while(q.length&&q[0]<=0){q.shift();const e=this.spawnEnemy('zombie',{x:this.W+10+this.rng()*8},true);if(e){e.hp=e.max=e.max*10;R.spawned=(R.spawned||0)+1;R.hpEach=e.max;R.zd=e.dmg;}}};
 R.self=0;R.soak=0;const LS=()=>[...(g.thralls||[]),...(g.snaps||[]),...(g.pslimes||[]).filter(p=>p.max),...(g.tentacles||[]),...(g.sbots||[]),...(g.blds||[]).filter(b=>b.k==='barrier'||b.k==='mgnest')];const own=m=>{let o=m&&(m.owner||m.src),n=0;while(o&&o.owner&&n++<4)o=o.owner;return o;};
 const hm=g.hurtMinion;g.hurtMinion=function(m,amt,from){const h0=m&&m.hp,skip=LS().includes(m);const x=hm.call(this,m,amt,from);if(m&&!skip&&own(m)===H)R.soak+=Math.max(0,Math.max(0,h0)-Math.max(0,m.hp));return x;};
 const h1=g.hurtHero;const hh=function(h,amt,from){const a=h===H,p=!a&&h&&own(h)===H;if(!a&&!p)return h1.call(this,h,amt,from);const h0=h.hp;const x=h1.call(this,h,amt,from);const d=Math.max(0,h0-Math.max(0,h.hp));if(p)R.soak+=d;else if(from&&from!==H)R.self+=d;return x;};g.hurtHero=function(h,amt,from){
   if(h&&h.key&&!h.pet&&!h.dog&&h.hp/h.max<.2)amt*=.85;
   if(isA(h)&&amt>0&&from&&!from.key){const sh0=h.shield||0;const x=this.heroX(h);const wall=this.walls&&this.walls.some(w=>Math.abs(from.x-x)>30&&Math.sign(from.x-w.x)!==Math.sign(x-w.x));if(wall){R.block+=amt;}
     else{let b=0;if(h.iwT>0)b+=amt*Math.min(.75,h.ulDr||.45);if(h.profT>0)b+=(amt-b)*Math.min(.6,h.profDr||.15);if(h.dadT>0)b+=(amt-b)*(h.dadDR||.4);if(h.wallT>0)b+=(amt-b)*(h.wallDR||.6);R.block+=b;
       if(H.key==='edward'&&H.alive&&!opt.base){const LY=(H.base.char.abilities||[]).find(a=>a.id==='loyal');if(LY&&h.hp/h.max<LY.under&&Math.abs(this.heroX(H)-x)<LY.r)R.block+=(amt-b)*LY.share;}}
     const r=hh.call(this,h,amt,from);if((h.shield||0)<sh0)R.block+=sh0-(h.shield||0);return r;}
   return hh.call(this,h,amt,from);};
 const he=g.hitEnemy;g.hitEnemy=function(e,amt,src,o){const h0=e&&e.hp,mk=e&&e.markT>0?(e.markAmp||.25):0,sr=e&&e.shred>0?.2:0,st0=e&&e.stun||0;const r=he.call(this,e,amt,src,o);
   let s=src,n=0;while(s&&s.owner&&n++<4)s=s.owner;const d=Math.max(0,h0-Math.max(0,e.hp));R.tdmg+=d||0;if(isA(s)){if(d>0&&(mk||sr))R.mark+=d*(1-1/((1+mk)*(1+sr)));if((e.stun||0)>st0+.01)e._aStun=g.t+e.stun;}return r;};
 const sr=g.stepRevive;let inR=0;g.stepRevive=function(dt){inR=1;try{return sr.call(this,dt);}finally{inR=0;}};
 const rv=g.revive;g.revive=function(h,m){if(!inR&&h!==H)R.rev++;return rv.call(this,h,m);};
 const hd=g.heroDown;g.heroDown=function(h){const r=hd.call(this,h);if(h===H&&!h.alive)R.downs++;if(isA(h)&&!h.alive)R.aDowns=(R.aDowns||0)+1;return r;};
 const base=window.LABKEYS||{};let i=0;const N=Math.round(secs*30);
 for(;i<N&&!g.over;i++){g.obst.length=0;g.loot.length=0;g.dist=0;const L0=LS().filter(m=>own(m)===H).map(m=>[m,Math.max(0,m.hp)]);g.step(1/30);for(const [m,h0] of L0){const tn=(g.tentacles||[]).includes(m)?m.max*.05/30*1.1:0;const d=h0-Math.max(0,m.hp)-tn;if(d>0&&!(m.life!=null&&m.life<=0))R.soak+=d;}const dt=1/30;
  A.forEach((o,j)=>{const v=50;Object.getOwnPropertyDescriptor(o,'en');const e0=R.en;o.enMax=100;o.en=v;R.en=e0;
    if(!o.alive)return;const now=[];for(const k in o){const x=o[k];if((typeof x==='number'&&x>0&&/(T|N|Hits|DR|In|B|c)$/.test(k))||(x&&typeof x==='object'&&!Array.isArray(x)&&!['base','plan','plan0','lockedPlan'].includes(k)))now.push(k);}
    if(opt.disc)for(const k of now)R.keys[k]=(R.keys[k]||0)+dt;
    R.aUp=(R.aUp||0)+dt;if(opt.base)return;const tbOn=(o.tb||[]).some(b=>b._act&&(b._act===H||b._act.owner===H)&&(H.key==='shoshi'||!/^\["(mv|sp)"\]/.test(b._k)));
    const f=o.strapT>0||o.kitHits>0||o.ammoBuffT>0||o.zoneB>0||o.iwT>0||o.sakeB||o.bnIn||o.shoutT>0||o.crateT>0||(H.key==='soldier'&&o.smokeT>0)||o.cozyT>0||o.olAcc>0||o.pfAlly>0||(H.key==='eng'&&o.perch)||(H.key==='meat'&&!!o.mtBy);
    if(f||tbOn)R.buff[j]+=dt;});
  if(H.alive){R.up+=dt;const hx=g.heroX(H);if(g.enemies.filter(e=>!e.dead&&e.target===H&&Math.abs(e.x-hx)<70).length>=2)R.tank+=dt;}
  for(const e of g.enemies){if(e.dead||e.x>W)continue;if((e.stun>0&&!(e._aStun>g.t))||e.retreatT>0||e.rootT>0||e.frozenT>0||e.distractT>0)R.ctl+=dt;else if(e.slowT>0&&e.slow>0)R.slow+=dt;else if(e.smokeT>0)R.slow+=dt;}
  if(opt.tick)opt.tick(g,H,A,R);
 }
 const Z=g.st8(H);R.dmg=Z.dmg;R.heal=Z.heal;R.rev+=Z.revives;R.secs=i/30;R.over=g.over;R.credited=Object.values(g.stats).reduce((a,z)=>a+(z.dmg||0),0);R.taken=Z.taken;R.killed=g.enemies.filter(e=>!e.dead).length;window.GG=g;return R;};
