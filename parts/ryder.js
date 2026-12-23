/* ===================== 0.12.932 (Kyle) CAPTAIN RYDER, the whale hunter =====================
   Two basics that are neither plain melee nor plain ranged:
   HARPOON  - thrown very slowly. A hit reels him and the zombie toward each other; a miss sticks in the ground and he hauls himself to it. The haul leaves the blunderbuss loaded.
   BLUNDERBUSS - one shot, a cone of pellets (Kyle's shoot-box cone), long reload, nastier up close.
   The_Judge / The_Jury / The_Executioner: mark one target, count every team hit on it as a vote, then one shot that hits harder per vote.
   Bombardment: cannonballs from off screen. Come_Back_Stronger: every time he's downed he gains life and damage until the stage ends, no cap. */
Object.assign(Game.prototype,{
  rySay(h,L,p){if(this.rng()<(p||.2)+.2*trait(h,'talk'))Comms.bubble(this,h,Comms.pick(L),true);}
  ,ryPose(h,k,T){h.capAct={k,t:0,T};h.pauseT=Math.max(h.pauseT||0,T);h.moving=false;h.animM=0;h.animR=0;}
  ,ryPow(h,dice,k){return (this.rollDice(dice)+(h.flatRanged||0)+((h.fl6&&h.fl6.ranged)||0))*(h.atk/h.base.atk)*h.rangedDmg*(h.cryDmg||1)*(1+(k||0));}
  /* ---- harpoon ---- */
  ,ryThrow(h,tg,A,away){const hx=this.heroX(h);h.face=(away?away:tg.x-hx)>=0?1:-1;this.ryPose(h,'throw',.6);this.basicEn(h,A.cd,1);if(!away)this.rySay(h,['Thar she blows!','Hold still, ye beauty!','Come HERE!','Fish on!'],.12);
    setTimeoutSafe(this,.34,()=>{if(!h.alive)return;const x0=this.heroX(h),gy=h.gy||this.G;this.ev('whoosh',{});
      if(away){(this.ryH=this.ryH||[]).push({h,A,x:x0+h.face*8,gy,tx:Math.max(8,Math.min(this.W-8,x0+away)),ty:gy,dir:h.face,ph:'fly',miss:1,t:0});return;}
      const t=tg.dead?this.enemies.filter(e=>!e.dead&&!e.fly&&!e.mcPup&&Math.abs(e.x-x0)<=A.range&&(e.x-x0)*h.face>0).sort((a,b)=>Math.abs(a.x-x0)-Math.abs(b.x-x0))[0]:tg;if(!t)return;
      const far=Math.abs(t.x-x0)/A.range,hit=this.rng()<Math.min(.95,.92-.25*far+((h.acc||0)-12)*.005),ty=t.gy!=null?t.gy:this.G;
      (this.ryH=this.ryH||[]).push({h,A,x:x0+h.face*8,gy,tx:hit?t.x:Math.max(8,Math.min(this.W-8,t.x+h.face*22)),ty:hit?ty:ty+(this.rng()<.5?-1:1)*4,dir:h.face,ph:'fly',tg:hit?t:null,miss:!hit,t:0});});}
  ,ryHarp(dt){const L=this.ryH;if(!L||!L.length)return;const sc=(this.scroll||0)*dt;
    for(const K of L){const h=K.h,A=K.A;K.t+=dt;K.x-=sc;K.tx-=sc;if(!h.alive){K.done=1;continue;}
      if(K.ph==='fly'){if(K.tg&&!K.tg.dead){K.tx=K.tg.x;K.ty=K.tg.gy!=null?K.tg.gy:this.G;}const d=K.tx-K.x,st=300*dt;if(Math.abs(d)<=st||K.t>1.4){K.x=K.tx;K.gy=K.ty;const e=K.tg;
          if(e&&!e.dead){h.sureCrit=0;const r=this.hitEnemy(e,this.ryPow(h,A.dice,A.dmg),h,{ranged:1,kb:0});if(r>0&&!e.dead&&A.stun&&!e.boss)e.stun=Math.max(e.stun||0,A.stun);this.text(K.x,K.gy-40,'HARPOONED!','#9fd8ff');this.shake=Math.max(this.shake||0,.12);}
          else this.fx.push({k:'puff',x:K.x,y:K.gy-1,t:0,life:.35,s:.7});
          /* a careful captain cuts the rope instead of hauling himself into a mob */
          const crowd=this.enemies.filter(o=>!o.dead&&!o.fly&&Math.abs(o.x-K.x)<26).length;if(!e&&!K.home&&crowd>=4&&trait(h,'aggr')<.45){K.done=1;continue;}
          K.ph='pull';K.t=0;K.T=.38;const hx=this.heroX(h),gap=K.x-hx,big=e&&(e.boss||e.bossForm||e.pvp||e.nem),stop=e?14:4,room=Math.max(0,Math.abs(gap)-stop),me=e&&!e.dead?(big?.85:A.self):1;
          K.h0=hx;K.h1=hx+Math.sign(gap)*room*Math.min(1,me);K.e0=K.x;K.e1=e&&!e.dead&&!big?K.x-Math.sign(gap)*room*Math.min(1-me,A.pull):K.x;K.g0=h.gy||this.G;if(e&&e.laneI!=null)h.laneI=e.laneI;this.ryPose(h,'haul',.38);h.ryPull=1;this.ev('whoosh',{});}
        else{K.gy+=(K.ty-K.gy)*Math.min(1,st/Math.max(1,Math.abs(d)));K.x+=Math.sign(d)*st;}continue;}
      K.h0-=sc;K.h1-=sc;K.e0-=sc;K.e1-=sc;const u=Math.min(1,K.t/K.T),q=u*u*(3-2*u),e=K.tg;h.pauseT=Math.max(h.pauseT||0,.06);h.moving=false;h.x+=Math.max(6,Math.min(this.W-6,K.h0+(K.h1-K.h0)*q))-this.heroX(h);h.leapH=Math.sin(q*Math.PI)*4;
      if(e&&!e.dead&&!e.boss&&!e.pvp){e.x=K.e0+(K.e1-K.e0)*q;e.stun=Math.max(e.stun||0,.12);K.x=e.x;}
      if(u>=1){K.done=1;h.leapH=0;h.ryPull=0;const R=h.base.char.ranged;if(A.prime&&R){h.ammo=R.clip;h.reloadT=0;h.rT=R.every;}if(A.brace)tbuff(h,{ar:A.brace},4);if(e&&!e.dead)h.face=e.x>=this.heroX(h)?1:-1;}}
    this.ryH=L.filter(K=>{if(K.done&&K.h.ryPull){K.h.ryPull=0;K.h.leapH=0;}return !K.done;});}
  /* up close the blunderbuss is a lot meaner */
  ,ryCone(h,e){return Math.round(110*Math.max(0,1-Math.abs(e.x-this.heroX(h))/70));}   /* the cone: point blank nearly every pellet lands, at the far end it's a gamble */
  ,ryFace(h,e){const A=this.odAb(h,'harpoon');return A&&Math.abs(e.x-this.heroX(h))<=A.near?A.face:0;}
  /* ---- the court case ---- */
  ,ryVote(e,src){const J=e.ryJ;if(!J||src!==J.h&&src.pet&&!src.owner)return;J.by=J.by||new Map();if(this.t-(J.by.get(src)||-9)<.25)return;J.by.set(src,this.t);if(J.n<J.A.max){J.n++;if(J.n===J.A.max)this.text(e.x,(e.gy!=null?e.gy:this.G)-52,'UNANIMOUS!','#ffd23f');}}
  ,ryJudge(h,e,A){e.ryJ={h,A,n:0,t:A.T};this.ryPose(h,'aim',.5);h.face=e.x>=this.heroX(h)?1:-1;this.text(e.x,(e.gy!=null?e.gy:this.G)-46,'THE JUDGE','#ffd23f');this.pfx({s:'status',st:'mark',src:e,x:e.x,life:A.T,c:'#ffd23f'});this.rySay(h,['Court is in session.','You. Front and center.','Let the record show: ye\'re ugly.'],.35);}
  ,ryCourt(dt){for(const e of this.enemies){const J=e.ryJ;if(!J)continue;const h=J.h;if(e.dead||!h.alive){if(e.dead&&h.alive&&!J.x)h.rvT=Math.max(0,(h.rvT||0)*.5);e.ryJ=null;continue;}
      if(J.x)continue;const p=J.t;J.t-=dt;if(p>J.A.T*.6&&J.t<=J.A.T*.6&&J.n)this.text(e.x,(e.gy!=null?e.gy:this.G)-46,'THE JURY: '+J.n,'#ffb84a');
      if((J.t<=0||J.n>=J.A.max)&&!h.ryPull&&!(h.stun>0)&&Math.abs(e.x-this.heroX(h))<=J.A.range*1.5){J.x=1;const hx=this.heroX(h);h.face=e.x>=hx?1:-1;this.ryPose(h,'ranged',.55);this.text(hx,(h.gy||this.G)-60,'THE EXECUTIONER!','#ff5a4a');this.rySay(h,['Guilty.','Case closed.','Sentence carried out.'],.4);
        setTimeoutSafe(this,.16,()=>{if(!h.alive||e.dead)return;const A=J.A,ex=e.x,ey=e.gy!=null?e.gy:this.G;let d=this.ryPow(h,A.dice,A.dmg)+this.ryPow(h,[J.n,A.per],A.dmg)*(J.n>0?1:0);const boss=e.boss||e.bossForm||e.pvp||e.nem;if(!boss&&(e.hp-d)/e.max<=A.exec)d=Math.max(d,e.hp*3+50);this.ev('boom',{big:1});this.shake=Math.max(this.shake||0,.3);
          this.pfx({s:'proj',p:'tracer',x:this.heroX(h)+h.face*18,y:(h.gy||this.G)-16,x0:this.heroX(h)+h.face*18,y0:(h.gy||this.G)-16,x1:ex,y1:ey-14,arc:0,life:.12,c:'#ffd23f'});this.hitEnemy(e,d,h,{sure:1,ranged:1,kb:10});if(A.splash)for(const o of this.enemies.slice())if(o!==e&&!o.dead&&!o.fly&&Math.abs(o.x-ex)<24)this.hitEnemy(o,d*.3,h,{sure:1,blast:1});if(!e.dead)e.ryJ=null;});}
      else if(J.t<-3)e.ryJ=null;}}
  /* ---- Bombardment ---- */
  ,ryRain(dt){const L=this.ryB;if(L&&L.length){for(const B of L){B.x-=(this.scroll||0)*dt;B.t-=dt;if(B.t<=0&&B.n>0){B.n--;B.t=B.A.T/B.A.shots;const near=this.enemies.filter(e=>!e.dead&&!e.fly&&Math.abs(e.x-B.x)<=B.A.area),e=near.length&&this.rng()<.7?near[Math.floor(this.rng()*near.length)]:null;const x=e?e.x+(this.rng()*2-1)*6:B.x+(this.rng()*2-1)*B.A.area,gy=e&&e.gy!=null?e.gy:LANES[Math.floor(this.rng()*LANES.length)];(this.ryBalls=this.ryBalls||[]).push({x:Math.max(4,Math.min(this.W-4,x)),gy,t:0,T:.5,B});}}this.ryB=L.filter(B=>B.n>0&&B.h);}
    const Q=this.ryBalls;if(Q&&Q.length){for(const b of Q){b.t+=dt;b.x-=(this.scroll||0)*dt;if(b.t>=b.T){b.done=1;const A=b.B.A,h=b.B.h;const near=A.burn?this.enemies.filter(e=>!e.dead&&!e.fly&&Math.abs(e.x-b.x)<=A.r):[];this.fragBoom({x1:b.x,gy1:b.gy,R:A.r,dmg:this.ryPow(h,A.dice,A.dmg),owner:h,stun:A.stun,shrap:0});for(const e of near)if(!e.dead)this.addBleed(e,A.burn,3);}}this.ryBalls=Q.filter(b=>!b.done);}}
  /* ---- Come_Back_Stronger ---- */
  ,ryDown(h){const C=this.odAb(h,'comeback');if(!C||h.ryB0==null)return;h.ryN=(h.ryN||0)+1;h.max+=h.ryB0*C.k;h.atk*=(1+C.k*h.ryN)/(1+C.k*(h.ryN-1));}
  ,ryUp(h){const C=this.odAb(h,'comeback');if(!C||!h.ryN)return;if(C.up)h.hp=Math.min(h.max,h.hp+h.max*C.up);this.text(this.heroX(h),(h.gy||this.G)-66,'STRONGER! x'+h.ryN,'#ffd23f');this.rySay(h,['I\'ve broken worse!','Tape it up, I\'m fine!','That bone was old anyway!','Is that all ye\'ve got?'],.6);}
  /* ---- his turn ---- */
  ,ryStep(h,dt){if(h.ryB0==null){h.ryB0=h.max;h.hpT=1;if(!this.pvp&&this.heroes.some(o=>o.key==='pirate')&&this.rng()<.5)setTimeoutSafe(this,2,()=>Comms.bubble(this,h,Comms.pick(['Watch yer hands around my coin, Saltjaw.','A pirate. On MY crew. Wonderful.','I hunt whales, Saltjaw. And ye look a bit like one.']),true));}
    const up=!!h.alive;if(h.ryWas&&!up)this.ryDown(h);if(h.ryWas===false&&up)this.ryUp(h);h.ryWas=up;
    if(h.capAct){h.capAct.t+=dt;if(h.capAct.t>=h.capAct.T||!h.alive)h.capAct=null;}for(const k of ['hpT','rvT','rbmT','rstT','rtpT'])if(h[k]>0)h[k]-=dt*(k==='hpT'?(h.rangedSpd||1):1);
    if(!h.alive||h.downed||h.stun>0||h.mcT>0||h.capAct||h.ryPull||this.exiting||this.demo)return;
    const hx=this.heroX(h),gy=h.gy||this.G,en=h.en||0,T=k=>trait(h,k),cdr=1-(h.cdr||0),d=e=>Math.abs(e.x-hx),big=e=>!!(e.boss||e.bossForm||e.nem||e.elite),lane=e=>Math.abs((e.gy!=null?e.gy:this.G)-gy);
    const live=this.enemies.filter(e=>!e.dead&&!e.mcPup&&!e.mtH&&!e.mtF&&e.x>2&&e.x<this.W-2);if(!live.length)return;const g=live.filter(e=>!e.fly),near=g.filter(e=>d(e)<26),hp=h.hp/h.max;
    /* Tape_It_Up: IF I'm hurting THEN wrap it and carry on */
    const P=this.odAb(h,'tape');if(P&&!(h.rtpT>0)&&en>=P.en&&hp<.42+.25*(1-T('aggr'))&&near.length<4&&spendEnergy(h,P.en,P)){h.rtpT=P.cd*cdr;this.ryPose(h,'use',.9);this.text(hx,gy-58,'TAPE IT UP','#e8dcc0');setTimeoutSafe(this,.5,()=>{if(!h.alive)return;this.healHero(h,h.max*P.pct,false,h);h.bleeds=[];h.bleedT=0;tbuff(h,{ar:P.ar},P.dur);if(P.team)for(const o of this.alive())if(o!==h&&!o.pet&&Math.abs(this.heroX(o)-this.heroX(h))<50)this.healHero(o,o.max*P.pct*.5,false,h);});this.rySay(h,['Taped worse than this to keep playin\'.','Good as new. Ish.'],.35);return;}
    /* The_Judge: IF something's worth a trial (or the team's piling on it) THEN call it to the stand */
    const J=this.odAb(h,'verdict');if(J&&!(h.rvT>0)&&en>=J.en&&!live.some(e=>e.ryJ&&e.ryJ.h===h)){let b=null,bs=0;for(const e of live){if(d(e)>J.range)continue;let s=e.hp/60+(big(e)?1.5+1.5*T('size'):0)+(e.pkT>this.t?.6*(1-T('pack')):0)-d(e)/J.range*.4;if(s>bs){bs=s;b=e;}}
      const pays=b&&(big(b)||b.hp>(J.dice[0]*(J.dice[1]+1)/2)*.8*(h.atk/h.base.atk)||(en>85&&T('energy')<.6));if(pays&&spendEnergy(h,J.en,J)){h.rvT=J.cd*cdr;this.ryJudge(h,b,J);return;}}
    /* Bombardment: IF there's a real crowd THEN call it in */
    const B=this.odAb(h,'bombard');if(B&&!(h.rbmT>0)&&en>=B.en){let b=null,bs=0;for(const e of g){if(d(e)>B.range)continue;const s=g.filter(o=>Math.abs(o.x-e.x)<=B.area).length+(big(e)?1.5:0);if(s>bs){bs=s;b=e;}}
      if(b&&bs>=(T('energy')>.6&&en<75?5:T('aggr')>.65?3:4)&&spendEnergy(h,B.en,B)){h.rbmT=B.cd*cdr;this.ryPose(h,'aim',.7);h.face=b.x>=hx?1:-1;(this.ryB=this.ryB||[]).push({h,A:B,x:b.x,n:Math.round(B.shots),t:.5});this.text(hx,gy-60,'BOMBARDMENT!','#ff9a3c');this.rySay(h,['Fire at will!','Bring the rain!','Heads down, crew!'],.4);return;}}
    /* Big_Stick: IF somebody's running at us THEN stick 'em in the leg */
    const K=this.odAb(h,'stick');if(K&&!(h.rstT>0)&&en>=K.en){const L=g.filter(e=>d(e)<=K.range&&d(e)>14&&!e.boss&&!(e.slowT>0)).sort((a,b)=>b.hp-a.hp);if(L.length&&(L.length>1||L[0].hp>20)&&spendEnergy(h,K.en,K)){const e=L[0];h.rstT=K.cd*cdr;h.face=e.x>=hx?1:-1;this.ryPose(h,'melee',.4);this.text(hx,gy-58,'BIG STICK!','#c8a060');setTimeoutSafe(this,.18,()=>{if(!h.alive)return;const tg=e.dead?null:e;if(!tg)return;const p=this.shoot(h,tg,'quarrel',this.ryPow(h,K.dice,K.dmg),{pierce:K.pierce||0,onHit:(o,dm)=>{const r=this.hitEnemy(o,dm,h,{ranged:1,kb:1});if(r>0&&!o.dead){o.slow=Math.max(o.slow||0,K.slow);o.slowT=Math.max(o.slowT||0,K.T);this.addBleed(o,K.bleed+(h.flatRanged||0),K.T);this.text(o.x,(o.gy!=null?o.gy:this.G)-30,'RIGHT IN THE LEG','#ff9a7a');}return r;}});h._accBonus=40;this.aim(p,h,tg);h._accBonus=0;});return;}}
    /* harpoon: drag something in, or drag himself out of trouble */
    const A=this.odAb(h,'harpoon');if(!A||h.hpT>0)return;
    if(hp<.35&&near.length>=2&&T('aggr')<.75){const l=g.filter(e=>e.x<hx&&hx-e.x<150).length,r=g.filter(e=>e.x>hx&&e.x-hx<150).length,dir=l<r||(l===r&&hx>this.W*.5)?-1:1;const to=Math.max(8,Math.min(this.W-8,hx+dir*110));if(Math.abs(to-hx)>50){h.hpT=A.cd;this.ryThrow(h,null,A,to-hx);this.text(hx,gy-58,'HAULING OUT!','#9fd8ff');return;}}
    const L=g.filter(e=>d(e)>=A.min&&d(e)<=A.range&&lane(e)<=9);if(!L.length||(hp<.35&&T('aggr')<.6))return;
    let b=null,bs=-9;for(const e of L){const mob=g.filter(o=>Math.abs(o.x-e.x)<22).length;let s=(big(e)?.4+1.4*T('size'):e.hp/80)-Math.max(0,mob-2)*.35*(1.3-T('aggr'))+(e.E&&(e.E.ranged||e.E.lob)?.9:0)+(e.ryJ?.8:0);if(s>bs){bs=s;b=e;}}
    if(b&&bs>-.6){h.hpT=A.cd;this.ryThrow(h,b,A,0);}}
});
