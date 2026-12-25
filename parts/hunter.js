/* ===================== 0.12.972 (Kyle) THE VAMPIRE_HUNTER (was the Falconer) =====================
   The bird went to Captain_Saltjaw. In its place: bolts dipped in silver, and a massive Silver_Cross that drops out of the sky, stands for a while,
   burns the undead in its light (werewolves worst of all) and takes the full moon / blood moon strength out of everything it shines on. */
const wolfish=e=>!!(e&&(e.type==='werewolf'||/wolf/.test(e.type||''))),batish=e=>!!(e&&(e.type==='bat'||/bat/.test(e.type||'')));
const silverMul=(e,w,b)=>wolfish(e)?w:batish(e)?(b||w):1;   /* how much harder silver and holy light bite */
Object.assign(Game.prototype,{
  huAb(h,id){return ((h&&h.base&&h.base.char&&h.base.char.abilities)||[]).find(a=>a.id===id);}
  /* Silvered_Bolts: every bolt that lands marks the target and leaves a wound that won't close */
  ,huSilver(h,e){const S=this.huAb(h,'silver');if(!S)return;e.markT=Math.max(e.markT||0,S.markT);{const KE=this.huAb(h,'keen');e.markAmp=Math.max(e.markAmp||0,S.mark+((KE&&KE.pass)||0));}const am=(h.atk||1)/((h.base&&h.base.atk)||1),w=silverMul(e,S.wolf);if(!e.pvp||!(e.bleedT>1))this.addBleed(e,S.wound*am*w,3);
    this.fx.push({k:'spark',x:e.x,y:(e.gy!=null?e.gy:this.G)-(e.fly?30:15),t:0,c:'#e8f4ff'});if(w>1&&this.rng()<.35)this.text(e.x,(e.y||e.gy||this.G)-34,'SILVER!','#cfe8ff');}
  /* the light: what it does to one zombie for a moment. The moon's extra life, damage and speed only count outside it */
  ,holyOn(e){e.holyU=this.t+.3;if(e.moonB&&e.moonB.s>1){e.slow=Math.max(e.slow||0,1-1/e.moonB.s);e.slowT=Math.max(e.slowT||0,.3);}}
  ,crossDrop(h,A,x,gy){(this.crosses=this.crosses||[]).push({x:Math.max(18,Math.min(this.W-18,x)),gy,t:0,fall:.5,A,h,am:(h.atk||1)/((h.base&&h.base.atk)||1),tick:.4,down:0,seed:Math.floor(this.rng()*99)});}
  ,crossStep(dt){const L=this.crosses;if(!L||!L.length)return;const sc=this.scroll||0,G=e=>e.gy!=null?e.gy:this.G;
    for(const K of L){const A=K.A,h=K.h;K.t+=dt;K.x-=sc*dt;if(K.t<K.fall)continue;
      if(!K.down){K.down=1;this.shake=Math.max(this.shake||0,.45);this.ev('boom',{});this.pfx({s:'wave',x:K.x,y:K.gy,r:A.slamR*1.5,life:.5,c:'#dfeeff'});this.fx.push({k:'ring',x:K.x,y:K.gy-6,r:A.slamR,t:0,c:'#dfeeff'});for(let i=0;i<5;i++)this.fx.push({k:'puff',x:K.x+(i-2)*8,y:K.gy-2,t:0,life:.6,s:1.3,raw:1});
        for(const e of this.enemies){if(e.dead||e.fly||Math.hypot(e.x-K.x,(G(e)-K.gy)/.45)>A.slamR)continue;this.hitEnemy(e,this.rollDice(A.dice)*K.am,h,{sure:1,blast:1});if(!e.dead&&!e.boss)e.stun=Math.max(e.stun||0,e.bossForm?A.stun*.35:A.stun);}}
      K.tick-=dt;const burn=K.tick<=0;if(burn)K.tick+=A.every;let any=0;
      for(const e of this.enemies){if(e.dead||Math.abs(e.x-K.x)>A.r)continue;this.holyOn(e);if(A.slow&&!e.boss){e.slow=Math.max(e.slow||0,A.slow);e.slowT=Math.max(e.slowT||0,.3);}
        if(burn){const w=silverMul(e,A.wolf,A.bat);any=1;this.hitEnemy(e,this.rollDice(A.burn)*K.am*w*(e.pvp?.5:1),h,{sure:1,quiet:1,tick:1});if(this.rng()<(w>1?.9:.3))this.pfx({s:'motes',x:e.x,y:G(e)-4,life:.5,c:w>1?'#ffffff':'#bfe2ff',n:w>1?5:2});}}
      if(A.dr)for(const o of this.alive())if(Math.abs(this.heroX(o)-K.x)<=A.r){o.holyU=this.t+.3;o.holyDR=A.dr;}
      if(any)K.flash=.25;if(K.flash>0)K.flash-=dt;
      if(K.t>=K.fall+A.T||K.x<-40){K.done=1;if(K.x>-10){this.ev('glass',{});for(let i=0;i<8;i++)this.fx.push({k:'puff',x:K.x+(this.rng()*2-1)*22,y:K.gy-10-this.rng()*60,t:0,life:.6,s:1,raw:1});}}}
    this.crosses=L.filter(K=>!K.done);}
  ,huStep(h,dt){const A=id=>this.huAb(h,id),hx=this.heroX(h),gy=h.gy||this.G,am=(h.atk||1)/((h.base&&h.base.atk)||1),G=e=>e.gy!=null?e.gy:this.G,X=k=>trait(h,k);
    const T=h.huT||(h.huT={cross:5,pbolt:3,netbolt:4,twinbolt:3});for(const k in T)if(T[k]>0)T[k]-=dt;if(h.boltT>0){h.boltT-=dt;if(h.boltT<=0)h.boltP=0;}
    if(!h.alive||h.downed)return;const live=this.enemies.filter(e=>!e.dead&&!e.mcPup&&e.x<this.W+4&&e.x>-4);
    // Garlic_Wreath: whatever gets close to me slows down (and loses its appetite)
    const GW=A('garlic');if(GW)for(const e of live)if(!e.fly&&!e.boss&&Math.abs(e.x-hx)<=GW.r&&Math.abs(G(e)-gy)<=GW.r*.6){e.slow=Math.max(e.slow||0,GW.slow);e.slowT=Math.max(e.slowT||0,.3);if(GW.foul){e.hwU=this.t+.3;e.hwD=GW.foul;}}
    if(h.bwork||h.mgMan||h.stun>0||h.mcT>0||this.exiting)return;const cdr=1-(h.cdr||0);
    // Silver_Cross: IF a werewolf is out, a moon is up, or the pack is thick enough THEN call it down on them
    const SC=A('cross');if(SC&&T.cross<=0&&(h.en||0)>=SC.en&&!(this.crosses||[]).some(K=>K.h===h)){const L=live.filter(e=>!e.fly&&e.x>6&&e.x<this.W-6&&Math.abs(e.x-hx)<=SC.range),big=L.some(e=>e.boss||e.bossForm||e.nem),wolf=L.filter(wolfish),moon=this.wxK==='fullmoon'||this.wxK==='bloodmoon';
      let need=4;if(X('aggr')>.6)need--;if(X('energy')>.7)need++;if(moon)need-=2;if(big)need=1;
      if(L.length>=need||wolf.length){let best=null,bs=-1;for(const e of L){const s=L.filter(o=>Math.hypot(o.x-e.x,(G(o)-G(e))/.45)<=SC.slamR).length+(wolfish(e)?1.5:0)+(e.boss||e.bossForm||e.nem?1.5:0);if(s>bs){bs=s;best=e;}}
        if(best){h.en-=SC.en;T.cross=SC.cd*cdr;this.abilXp(h,SC);h.boltT=.9;h.boltP=1;h.face=best.x>hx?1:-1;this.crossDrop(h,SC,best.x,G(best));this.text(hx,gy-56,'SILVER CROSS!','#dfeeff');this.ev('whoosh',{});if(this.rng()<.2+.25*X('talk'))Comms.bubble(this,h,Comms.pick(wolf.length?['Down, dog.','Silver for the wolves.','Heel.']:moon?['No moon tonight.','Turn out the moon.','Not under this sky.']:['Mind your heads.','Something heavy.','Stand in the light.','Rest now.']),true);return;}}}
    const PB=A('pbolt');if(PB&&T.pbolt<=0&&(h.en||0)>=PB.en){const ln=live.filter(e=>!e.fly&&Math.abs(G(e)-gy)<12&&Math.abs(e.x-hx)<PB.range);
      if(ln.length>=2){const tg=ln.sort((a,b)=>Math.abs(a.x-hx)-Math.abs(b.x-hx))[0];h.en-=PB.en;T.pbolt=PB.cd*cdr;this.abilXp(h,PB);h.face=tg.x>hx?1:-1;h.boltT=.5;this.text(hx,gy-56,'PIERCING BOLT!','#e8c890');
        setTimeoutSafe(this,.28,()=>{if(!h.alive||tg.dead)return;this.shoot(h,tg,'yarrow',this.rollDice(PB.dice)*am+((h.flatRanged)||0),{pierce:Math.round(PB.pierce),kb:PB.kb,ram:PB.ram||0});this.ev('gun',{});});}}
    const NB=A('netbolt');if(NB&&T.netbolt<=0&&(h.en||0)>=NB.en){const tg=this.gPack(h,NB.range,NB.r,3);if(tg){h.en-=NB.en;T.netbolt=NB.cd*cdr;this.abilXp(h,NB);h.boltT=.5;h.face=tg.x>hx?1:-1;this.text(hx,gy-56,'NET BOLT!','#c8b890');
        const tx=tg.x,tgy=G(tg);setTimeoutSafe(this,.3,()=>{if(!h.alive)return;for(const e of this.enemies){if(e.dead||e.fly)continue;const dx=(e.x-tx)/NB.r,dz=(G(e)-tgy)/(NB.r*.45);if(dx*dx+dz*dz>1)continue;
          this.hitEnemy(e,this.rollDice(NB.dice)*am,h,{sure:1});if(!e.dead&&!e.boss){const d=e.bossForm?NB.root*.35:NB.root;e.slow=Math.max(e.slow||0,.97);e.slowT=Math.max(e.slowT||0,d);e.rootT=Math.max(e.rootT||0,d);}}
          this.pfx({s:'wave',x:tx,y:tgy,r:NB.r,life:.5,c:'#c8b890'});this.ev('bow',{});});}}
    const TB=A('twinbolt');if(TB&&T.twinbolt<=0&&(h.en||0)>=TB.en){const ts=live.filter(e=>Math.abs(e.x-hx)<TB.range).sort((a,b)=>Math.abs(a.x-hx)-Math.abs(b.x-hx)).slice(0,Math.round(TB.n||2));
      if(ts.length>=2){h.en-=TB.en;T.twinbolt=TB.cd*cdr;this.abilXp(h,TB);h.boltT=.5;h.face=ts[0].x>hx?1:-1;this.text(hx,gy-56,'TWIN BOLTS!','#e8c890');
        ts.forEach((t,i)=>setTimeoutSafe(this,.2+i*.12,()=>{if(!h.alive||t.dead)return;this.shoot(h,t,'yarrow',this.rollDice(TB.dice)*am+((h.flatRanged)||0),{pierce:1});this.ev('gun',{});}));}}}
});
