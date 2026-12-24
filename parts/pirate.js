/* ===================== 0.12.919 (Kyle) CAPTAIN SALTJAW, the pirate =====================
   Kyle: melee only basic attack, a low cooldown pistol shot, and Swashbuckling as his passive: after landing a crit or taking one in melee range
   he can hop back 100px, his pistol shot comes off cooldown and he follows up with it for an automatic crit. */
Object.assign(Game.prototype,{
  capPow(h,dice,k){return (this.rollDice(dice)+((h.flatMelee)||0))*(h.atk/h.base.atk)*h.meleeDmg*(h.cryDmg||1)*(1+(k||0));}   /* his shots and bombs carry his cutlass arm: Strength and melee damage count */
  ,capPose(h,k,T){h.capAct={k,t:0,T};h.pauseT=Math.max(h.pauseT||0,T);h.moving=false;h.animM=0;const C=h.base.char;h.mT=Math.min(h.mT||0,Math.max(0,C.melee.every-T));}
  /* Parting_Shot: a real aimed shot. A kill pays gold, gives back half the energy and halves the cooldown. swash = the free Swashbuckling follow-up. */
  ,capShoot(h,T,A,swash){h.face=T.x>=this.heroX(h)?1:-1;this.capPose(h,T.fly?'rangedUp':'ranged',.5);
    const fire=(second)=>{if(!h.alive||h.downed)return;let tg=T;const hx=this.heroX(h);if(tg.dead)tg=this.enemies.filter(e=>!e.dead&&!e.mcPup&&Math.abs(e.x-hx)<=A.range).sort((a,b)=>Math.abs(a.x-hx)-Math.abs(b.x-hx))[0];if(!tg)return;h.face=tg.x>=hx?1:-1;
      const SW=this.odAb(h,'swash'),dmg=this.capPow(h,A.dice,(A.dmg||0)+(swash&&SW?SW.dmg||0:0))*(second?.6:1);
      const p=this.shoot(h,tg,'bullet',dmg,{pierce:A.pierce||0,onHit:(e,d)=>{if(swash&&!second){h.sureCrit=1;h._sober=1;}const r=this.hitEnemy(e,d,h,{ranged:1,kb:1});h._sober=0;if(swash&&!second)h.sureCrit=0;
        if(r>0&&!e.dead){if(A.mark){e.markT=Math.max(e.markT||0,5);e.markAmp=Math.max(e.markAmp||0,A.mark);}if(A.bleed)this.addBleed(e,A.bleed,4);}
        if(r>0&&e.dead)this.capPlunder(h,e,A);return r;}});
      h._accBonus=swash?200:A.acc;this.aim(p,h,tg);h._accBonus=0;this.ev('gun',{});
      this.fx.push({k:'puff',x:hx+h.face*15,y:(h.gy||this.G)-17,t:0,life:.45,s:.8});
      if(!second&&A.dbl&&this.rng()<A.dbl)setTimeoutSafe(this,.18,()=>{this.text(this.heroX(h),(h.gy||this.G)-56,'SECOND PISTOL','#ffd23f');fire(1);});};
    setTimeoutSafe(this,.14,()=>fire(0));}
  ,capPlunder(h,e,A){h.en=Math.min(h.enMax||100,(h.en||0)+A.en*A.refund);if(h.psT>0)h.psT*=.5;const gy=e.gy!=null?e.gy:this.G;this.text(e.x,gy-52,'PLUNDERED','#ffd23f');if(A.dbn&&(h.dbN||0)<A.dbn){h.dbN=Math.min(A.dbn,(h.dbN||0)+(e.boss||e.bossForm||e.nem?3:1));this.text(this.heroX(h),(h.gy||this.G)-60,h.dbN+(h.dbN>1?' DOUBLOONS':' DOUBLOON'),'#ffd23f');}this.pfx({s:'coins',x:e.x,y:gy-10,gy,life:.6,c:'#ffd23a',n:4});
    if(!this.pvp&&!this.demo&&(h.capG||0)<A.goldMax){const n=Math.min(A.gold,A.goldMax-(h.capG||0));h.capG=(h.capG||0)+n;this.loot.push({kind:'gold',x:e.x,gy,amt:n,t:0,big:false});}
    if(this.rng()<.12+.2*trait(h,'talk'))Comms.bubble(this,h,Comms.pick(['I\'ll be takin\' that.','Finders keepers!','Captain\'s cut.','That one\'s mine.','Pay up!']),true);}
  /* ---- Swashbuckling ---- */
  ,capCrit(h,foe,why){if(!h.alive||h.downed||h.capDash||h.stun>0||h.mcT>0||this.exiting||this.demo)return;const S=this.odAb(h,'swash'),A=this.odAb(h,'partshot');if(!S||!A||!foe||h.swT>0)return;
    /* he usually takes it; a hot-headed captain in good health sometimes stands his ground instead */
    const hp=h.hp/h.max,want=1-.45*Math.max(0,trait(h,'aggr')-.5)*(hp>.6?1:0);if(this.rng()>want)return;
    const hx=this.heroX(h),dir=foe.x>=hx?-1:1,W=this.W;let x1=h.x+dir*S.dist;x1=Math.max(8,Math.min(W-8,x1));
    h.swT=this.pvp?S.icdPvp:S.icd;h.capDash={t:0,T:.26,x0:h.x,x1,foe,face:-dir};h.animM=0;h.capAct=null;h.psT=0;
    this.text(hx,(h.gy||this.G)-58,why==='took'?'SWASHBUCKLE!':'SWASHBUCKLING!','#ffd23f');this.fx.push({k:'puff',x:hx,y:(h.gy||this.G)-1,t:0,life:.35,s:.8});this.ev('whoosh',{});
    if(S.heal)this.healHero(h,h.max*S.heal,true,h);if(this.rng()<.1+.15*trait(h,'talk'))Comms.bubble(this,h,Comms.pick(['Not today!','Too slow, ye bilge rat!','Ha! Catch this!','Mind the hat!','And... bang!']),true);}
  /* his cutlass: crits set off Swashbuckling, every hit reloads the pistol a little */
  ,capBlade(h,dealt,e,crit){if(!(dealt>0))return;const A=this.odAb(h,'partshot');if(A&&h.psT>0)h.psT=Math.max(0,h.psT-A.cut);if(crit)this.capCrit(h,e.dead?(this.enemies.filter(o=>!o.dead&&!o.mcPup&&Math.abs(o.x-h.x)<130).sort((a,b)=>Math.abs(a.x-h.x)-Math.abs(b.x-h.x))[0]):e,'hit');}
  ,capHurt(h,amt,from,crit){if(!from||from.dead||!(amt>0))return;const S=this.odAb(h,'swash');if(!S||Math.abs((from.x||0)-this.heroX(h))>40)return;if(crit||amt>=h.max*S.heavy)this.capCrit(h,from,'took');}
  /* ---- Three_Sheets (Kyle): roaring drunk. Crits up, aim down, and he staggers a lane up or down every 1-3s ---- */
  ,capDrunk(h,P){if(h.drunk)h.critMul-=h.drunk.cd;h.drunk={T:P.T,miss:Math.max(0,P.miss),cd:P.cd2,next:1+this.rng()*2};h.critMul=(h.critMul||1.75)+P.cd2;Comms.bubble(this,h,Comms.pick(['*glug glug* AHHH!','Hold me hat!','I\'m not drunk, YOU\'RE drunk!','Which one of ye do I hit?']),true);}
  ,drunkStep(h,dt){if(h.stumbleT>0)h.stumbleT-=dt;const D=h.drunk;if(!D)return;D.T-=dt;D.next-=dt;if(D.T<=0||!h.alive){h.critMul-=D.cd;h.drunk=null;return;}
    if(D.next<=0&&!h.capDash&&!(h.stun>0)){D.next=1+this.rng()*2;   /* a fresh 1-3s roll after every misstep (Kyle) */
      let to=h.laneI+(this.rng()<.5?-1:1);if(to<0||to>=LANES.length)to=h.laneI*2-to;h.laneI=to;h.stumbleT=.9;this.text(this.heroX(h),(h.gy||this.G)-54,'*hic*','#ffb84a');}}
  /* ---- Barrel_Roll (Kyle): a lit barrel rolls slowly down the lane; the wick or a pistol shot sets it off ---- */
  ,kegBoom(K,shot){if(K.done)return;K.done=1;const h=K.owner,A=K.A,dmg=this.capPow(h,A.dice,A.dmg||0)*(shot?1+A.shot:1);
    const near=this.enemies.filter(e=>!e.dead&&!e.fly&&Math.hypot(e.x-K.x,((e.gy!=null?e.gy:this.G)-K.gy)/.45)<=A.r);
    this.fragBoom({x1:K.x,gy1:K.gy,R:A.r,dmg,owner:h,stun:A.stun,shrap:0});for(const e of near)if(!e.dead&&!e.boss){const res=(e.E&&e.E.kbRes)||0;e.kbv=Math.max(e.kbv||0,A.kb*8*(1-res));e.kbDir=e.x>=K.x?1:-1;if(A.burn){e.slow=Math.max(e.slow||0,A.burn);e.slowT=Math.max(e.slowT||0,3);}}
    if(shot)this.text(K.x,K.gy-40,'KABOOM!','#ff9a3c');}
  ,capWorld(dt){const L=this.kegs;if(!L||!L.length)return;const sc=this.scroll||0;for(const K of L){K.t+=dt;K.x-=sc*dt;const st=K.dir*(K.A.roll||0)*Math.min(1,K.t*3)*dt;if(K.x+st>4&&K.x+st<this.W-4){K.x+=st;K.rot=(K.rot||0)+st/6;}if(K.t>=K.fuse||K.x<-20)this.kegBoom(K,false);}this.kegs=L.filter(K=>!K.done);}
  /* ---- his turn ---- */
  ,capStep(h,dt){this.drunkStep(h,dt);if(h.capDash&&h.swT>0)h.swT-=dt;if(h.capAct){h.capAct.t+=dt;if(h.capAct.t>=h.capAct.T||!h.alive)h.capAct=null;}
    if(h.capDash){const D=h.capDash;D.t+=dt;const k=Math.min(1,D.t/D.T);h.pauseT=Math.max(h.pauseT||0,.06);h.moving=false;h.x=D.x0+(D.x1-D.x0)*(1-(1-k)*(1-k));h.face=D.face;h.leapH=Math.sin(k*Math.PI)*9;
      if(k>=1||!h.alive){h.capDash=null;h.leapH=0;const A=this.odAb(h,'partshot');if(h.alive&&A){const hx=this.heroX(h);let T=D.foe;if(!T||T.dead||Math.abs(T.x-hx)>A.range)T=this.enemies.filter(e=>!e.dead&&!e.mcPup&&e.x>2&&e.x<this.W-2&&Math.abs(e.x-hx)<=A.range).sort((a,b)=>Math.abs(a.x-hx)-Math.abs(b.x-hx))[0];
          if(T){h.psT=A.cd*(1-(h.cdr||0));this.capShoot(h,T,A,1);const SW=this.odAb(h,'swash');if(SW.free)h.psT=0;}else h.psT=0;}}
      return;}
    for(const k of ['psT','pkT','sfT','gkT','swT'])if(h[k]>0)h[k]-=dt;
    if(!h.alive||h.downed||h.stun>0||h.mcT>0||h.capAct||this.exiting)return;
    const A=this.odAb(h,'partshot'),K=this.odAb(h,'pkeg'),B=this.odAb(h,'shortfuse'),R=this.odAb(h,'grog'),hx=this.heroX(h),gy=h.gy||this.G,T=k=>trait(h,k),en=(h.en||0),cdr=1-(h.cdr||0);
    const live=this.enemies.filter(e=>!e.dead&&!e.mcPup&&e.x>2&&e.x<this.W-2),d=e=>Math.abs(e.x-hx),egy=e=>e.gy!=null?e.gy:this.G,big=e=>!!(e.boss||e.bossForm||e.nem||e.elite);
    if(!live.length)return;const near=live.filter(e=>!e.fly&&d(e)<34);
    // Grog_Break: IF I'm hurt (careful captains drink sooner) THEN drink and shake off whatever's ailing me
    if(R&&!(h.gkT>0)&&en>=R.en&&h.hp/h.max<.42+.25*(1-T('aggr'))&&near.length<4&&spendEnergy(h,R.en,R)){h.gkT=R.cd*cdr;this.capPose(h,'reload',.7);
      setTimeoutSafe(this,.4,()=>{if(!h.alive)return;this.healHero(h,h.max*R.pct,false,h);h.bleeds=[];h.burnT=0;h.poisonT=0;tbuff(h,{sp:R.sp},R.dur);if(R.team)for(const o of this.alive())if(o!==h&&!o.pet&&Math.abs(this.heroX(o)-this.heroX(h))<50)this.healHero(o,o.max*R.pct*.5,false,h);});
      this.text(hx,gy-56,'GROG BREAK','#ffb84a');return;}
    // Barrel_Roll: IF a crowd is in my lane's path (close, or a good roll away) THEN light a barrel and send it at them
    const kegs=(this.kegs||[]).filter(k=>k.owner===h);
    if(K&&!(h.pkT>0)&&en>=K.en&&!kegs.length){const dir=h.face||1,L=live.filter(e=>!e.fly&&(e.x-hx)*dir>-6&&(e.x-hx)*dir<150&&Math.abs(egy(e)-gy)<16),n=L.length+(L.some(big)?1:0);
      let need=3;if(T('aggr')>.65||en>85)need=2;if(T('exec')>.75&&en<60)need=Math.max(3,need);
      if(n>=need&&spendEnergy(h,K.en,K)){h.pkT=K.cd*cdr;this.capPose(h,'keg',.6);setTimeoutSafe(this,.36,()=>{if(!h.alive)return;(this.kegs=this.kegs||[]).push({x:Math.max(6,Math.min(this.W-6,this.heroX(h)+dir*15)),gy:(h.gy||this.G)+.2,t:0,fuse:K.fuse,A:K,owner:h,dir});});this.text(hx,gy-56,'BARREL ROLL','#ff9a3c');return;}}
    // Short_Fuse: IF there's a pack a throw away THEN lob the bomb off my belt
    if(B&&!(h.sfT>0)&&en>=B.en){let best=null,bs=0;for(const e of live){if(e.fly||d(e)<B.min||d(e)>B.max)continue;const n=live.filter(o=>!o.fly&&Math.hypot(o.x-e.x,(egy(o)-egy(e))/.45)<=B.r).length+(big(e)?1:0);if(n>bs){bs=n;best=e;}}
      if(best&&bs>=(T('aggr')>.6||en>80?2:3)&&spendEnergy(h,B.en,B)){h.sfT=B.cd*cdr;h.face=best.x>=hx?1:-1;this.capPose(h,'throw',.6);const sx=best.x,sg=egy(best);
        setTimeoutSafe(this,.34,()=>{if(!h.alive)return;const x0=this.heroX(h)+(h.face||1)*5,x1=best.dead?sx:best.x;(this.bomblets=this.bomblets||[]).push({x0,gy0:h.gy||this.G,x1,gy1:sg,t:0,H:16+Math.abs(x1-x0)*.12,T:.5,fuse:-1,fz:.15,spin:0,R:B.r,dmg:this.capPow(h,B.dice,B.dmg||0),stun:B.stun,owner:h,frag:1,shrap:0});this.ev('whoosh',{});});
        this.text(hx,gy-56,'SHORT FUSE','#ff9a3c');return;}}
    if(!A)return;
    // a keg with a crowd on it is worth a bullet
    if(!(h.psT>0)&&en>=A.en)for(const k of kegs){const n=live.filter(e=>!e.fly&&Math.hypot(e.x-k.x,(egy(e)-k.gy)/.45)<=k.A.r*.9),q=n.length+(n.some(big)?1:0);if(k.t<.35||Math.abs(k.x-hx)>A.range)continue;
        if(q>=(k.t>k.fuse-1.2?1:T('exec')>.6?3:2)&&spendEnergy(h,A.en,A)){h.psT=k.A.free?0:A.cd*cdr;h.face=k.x>=hx?1:-1;this.capPose(h,'rangedDown',.5);
          setTimeoutSafe(this,.14,()=>{if(!h.alive)return;const x0=this.heroX(h)+(h.face||1)*15,y0=(h.gy||this.G)-14;this.ev('gun',{});this.fx.push({k:'puff',x:x0,y:y0-3,t:0,life:.45,s:.8});const far=Math.abs(k.x-x0)/A.range,hit=this.rng()<Math.min(.98,1.15-.3*far+((h.acc||0)-12)*.004),over=hit?0:(h.face||1)*22;   /* it's a small, rolling target: he can miss. 0.12.952 (Kyle): +25 accuracy when he's shooting his own keg */
            this.pfx({s:'proj',p:'tracer',x:x0,y:y0,x0,y0,x1:k.x+over,y1:k.gy-(hit?6:15),arc:0,life:.08,c:'#fff0a0'});setTimeoutSafe(this,.08,()=>{if(k.done)return;if(hit)this.kegBoom(k,true);else this.text(k.x,k.gy-22,'miss','#9aa');});});return;}}
    // Parting_Shot: IF it will finish something THEN take the kill; big-game hunters aim at the big ones; otherwise shoot at whatever I can't reach yet
    if(!(h.psT>0)&&en>=A.en){const L=live.filter(e=>d(e)<=A.range);if(!L.length)return;const avg=(A.dice[0]*(A.dice[1]+1)/2+(h.flatMelee||0))*(h.atk/h.base.atk)*h.meleeDmg*(1+(A.dmg||0))*.7;let best=null,bs=-1;
      for(const e of L){let s=1-d(e)/A.range*.5;if(e.hp<=avg)s+=2;if(big(e))s+=.4+1.6*T('size');if(e.fly)s+=.6;if(e.E&&(e.E.ranged||e.E.lob))s+=.5;if(d(e)<26)s-=.4;if(s>bs){bs=s;best=e;}}
      const kill=best&&best.hp<=avg,save=T('energy')>.6&&en<50;if(best&&(kill||(!save&&(d(best)>26||en>45)))&&spendEnergy(h,A.en,A)){h.psT=A.cd*cdr;this.capShoot(h,best,A,0);}}}
});
