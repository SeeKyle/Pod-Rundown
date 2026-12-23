/* ===================== 0.12.930 (Kyle) MEAT =====================
   Kyle: one ability swaps his stance, the second ability changes with it, plus a passive. Only one basic attack works per stance:
   KNIFE ('fists' in the code) = tank/support, a slow and very strong combat knife, Survival_Mode (hoists a zombie and throws it into the rest).
   GATLING = mid-range damage, hip-fired, fast and wildly inaccurate, Full_Send (holds the trigger and sweeps every lane).
   Many_Hats (passive): his roles, his base stats and the team's role bonuses change with the stance (Defender/Survivor <-> Ranger/Survivor); health keeps its percentage.
   Screen_Peek (talent): he's far more accurate against whatever a teammate just hit. */
Object.assign(Game.prototype,{
  mtSay(h,L,p){if(this.rng()<(p||.2)+.2*trait(h,'talk'))Comms.bubble(this,h,Comms.pick(L),true);}
  ,mtPose(h,k,T){h.capAct={k,t:0,T};h.pauseT=Math.max(h.pauseT||0,T);h.moving=false;h.animM=0;}
  ,mtPow(h,dice,k,gun){const f=gun?(h.flatRanged||0)+((h.fl6&&h.fl6.ranged)||0):(h.flatMelee||0)+((h.fl6&&h.fl6.melee)||0);return (this.rollDice(dice)+f)*(h.atk/h.base.atk)*(gun?h.rangedDmg:h.meleeDmg)*(h.cryDmg||1)*(1+(k||0));}
  /* each stance keeps its own basic attack; the other one is taken away completely */
  ,mtSet(h,s,first){const C0=h.base.char;if(!h.mtC){h.mtC=C0;h.mtSt=h.style;}const C=h.mtC,S=this.odAb(h,'stance')||{};h.mtS=s;
    if(s==='fists'){h.base=Object.assign({},h.base,{char:Object.assign({},C,{ranged:null})});h.style=h.mtSt;h.skin=null;h.ammo=0;}
    else{const R=Object.assign({},C.ranged,{clip:C.ranged.clip+(S.clip||0)});h.base=Object.assign({},h.base,{char:Object.assign({},C,{ranged:R})});h.style=Object.assign({},h.mtSt,{atk:'gunner',reach:-99,range:R.range});h.skin='meatgun';h.ammo=R.clip;}
    h.reloadT=0;h.mT=0;h.rT=0;h.plan=null;h.aimHold=0;}
  /* Many_Hats: both versions of the team are worked out when the stage starts; a swap applies just the difference, so running buffs stay put */
  ,mtInit(){const M=this.heroes.find(h=>h.key==='meat'&&!h.pet);this.mtD=null;if(!M||this.demo)return;const F=['max','atk','aspd','crit','acc','dr','armor','cdr','dodge','luck','critMul','armorPts','kbRes','enMaxB','enRegenB','enMax','enRegen','lifesteal','mvMul','meleeDmg','rangedDmg','meleeSpd','rangedSpd','kbAdd','flatRanged','flatMelee'];
    const snap=()=>new Map(this.heroes.map(h=>{const o={};for(const k of Object.keys(h))if((F.includes(k)||/^role/.test(k)||/^(p|m)Crit|^spiRegen$|^dexGain$|^stagRes$|^healBonus$/.test(k)))o[k]=h[k];return [h,{o,st6:Object.assign({},h.st6),fl6:Object.assign({},h.fl6)}];}));
    MT_MODE='gun';this.recalc();const B=snap(),rb=this.roles;MT_MODE='fists';this.recalc();const A=snap(),ra=this.roles;this.mtD={A,B,ra,rb,now:'fists'};}
  ,mtHats(s){const D=this.mtD;if(!D||D.now===s)return;D.now=s;const X=s==='gun'?D.A:D.B,Y=s==='gun'?D.B:D.A;this.roles=s==='gun'?D.rb:D.ra;const MUL=new Set(['atk','aspd','meleeDmg','rangedDmg','meleeSpd','rangedSpd']);
    for(const h of this.heroes){const a=X.get(h),b=Y.get(h);if(!a||!b)continue;const pct=h.max?h.hp/h.max:1;
      for(const k of new Set([...Object.keys(a.o),...Object.keys(b.o)])){const u=a.o[k],v=b.o[k];if(u===v)continue;if(typeof u==='number'&&typeof v==='number'&&!/^role/.test(k)){if(MUL.has(k)&&u)h[k]*=v/u;else h[k]=(h[k]||0)+(v-u);}else h[k]=v;}
      for(const q of ['st6','fl6'])if(h[q])for(const k of new Set([...Object.keys(a[q]),...Object.keys(b[q])])){const u=a[q][k],v=b[q][k];if(u!==v)h[q][k]=typeof u==='number'&&typeof v==='number'?(h[q][k]||0)+(v-u):v;}
      if(h.alive)h.hp=Math.max(1,Math.min(h.max,h.max*pct));if(h.en>h.enMax)h.en=h.enMax;}}
  ,mtSwap(h,s){const S=this.odAb(h,'stance'),hx=this.heroX(h),gy=h.gy||this.G;h.mtT=h.mtGrind>0?1.5:S.cd*(1-(h.cdr||0));this.mtSet(h,s);this.mtHats(s);this.mtPose(h,s==='gun'?'toGun':'toFists',.45);this.ev('reload',{});
    const near=this.enemies.filter(e=>!e.dead&&!e.fly&&!e.pvp&&Math.abs(e.x-hx)<=S.roar);
    if(s==='fists'){for(const e of near)if(!e.boss){e.tauntT=Math.max(e.tauntT||0,S.taunt);e.tauntBy=h;e.target=h;}this.fx.push({k:'ring',x:hx,y:gy-8,r:S.roar,t:0,c:'#ff5a4a'});this.text(hx,gy-58,'KNIFE OUT!','#ff7a6a');if(S.heal)this.healHero(h,h.max*S.heal,false,h);this.mtSay(h,['That\'s not a knife. THIS is a knife!','Everybody look at ME!','The knuckles are metal. Long story.','Come get some!'],.15);}
    else{this.text(hx,gy-58,'GATLING OUT!','#ffd23f');if(S.heal)this.healHero(h,h.max*S.heal,false,h);this.mtSay(h,['Aiming is for quitters!','I had one of these when I was six.','Hold my snacks!','Spray and pray, baby!'],.15);}
    if(S.boom||h.mtGrind>0){for(const e of this.enemies)if(!e.dead&&!e.fly&&Math.abs(e.x-hx)<=S.roar){this.hitEnemy(e,this.mtPow(h,[2,8],0),h,{sure:1,blast:1,kb:4});}this.shake=Math.max(this.shake||0,.25);this.ev('boom',{});}}
  /* which stance do I want? His sliders, who's close, who's hurt and what's left in the belt */
  ,mtWant(h){const hx=this.heroX(h),T=k=>trait(h,k),v=trait(h,'range0'),E=this.enemies.filter(e=>!e.dead&&!e.mcPup&&!e.mtH&&e.x>2&&e.x<this.W-2);if(!E.length)return h.mtS;
    const g=E.filter(e=>!e.fly),near=g.filter(e=>Math.abs(e.x-hx)<38).length,mid=E.filter(e=>{const d=Math.abs(e.x-hx);return d>=38&&d<155;}).length,hp=h.hp/h.max,big=E.some(e=>(e.boss||e.bossForm)&&Math.abs(e.x-hx)<170);
    const pals=this.alive().filter(o=>o!==h&&!o.pet&&!o.dog),mauled=pals.filter(o=>o.hp/o.max<.6&&g.some(e=>e.target===o&&Math.abs(e.x-this.heroX(o))<24)).length,front=pals.some(o=>this.isMeleeHero(o)&&o.hp/o.max>.4);
    let f=(v-.5)*3.4+near*.55+mauled*(1.6*(1-T('self')))+(front?0:.5),s=mid*.22+(big&&!near?1:0)+(E.every(e=>e.fly)?4:0);
    if(hp<.4)s+=2.2*(1-T('aggr'));if(h.mtS==='gun'&&h.ammo<=0)f+=1.2;if(h.mtS==='gun'&&near>=2)f+=.8;if(h.mtS==='fists'&&!near&&mid>=2)s+=.7;
    if(h.mtS==='fists')f+=.8;else s+=.8;return f>s?'fists':'gun';}
  ,mtPeek(h,tg){const P=this.odAb(h,'peek');return P&&tg&&tg.pkT>this.t?P:null;}
  /* a punch landed: it draws the target onto him, and Vampire_Heritage drinks a little */
  ,mtPunch(h,dealt,e){if(!(dealt>0))return;if(!e.dead&&!e.boss&&!e.pvp){e.tauntT=Math.max(e.tauntT||0,1.5);e.tauntBy=h;e.target=h;}
    if(h.meleeLs)h.hp=Math.min(h.max,h.hp+dealt*h.meleeLs/100);const K=this.odAb(h,'survive');if(K&&K.cut&&h.svT>0)h.svT=Math.max(0,h.svT-K.cut);this.shake=Math.max(this.shake||0,.08);}
  ,mtKill(h,e){const P=this.odAb(h,'peek');if(P&&P.steal&&e.pkT>this.t){h.en=Math.min(h.enMax||100,(h.en||0)+P.steal);if(this.rng()<.12)this.text(this.heroX(h),(h.gy||this.G)-58,'KILL STEAL','#8ad8ff');}}
  /* ---- Survival_Mode ---- */
  ,mtGrab(h,e,A){const hx=this.heroX(h);h.face=e.x>=hx?1:-1;this.mtPose(h,'grab',1);this.text(hx,(h.gy||this.G)-60,'SURVIVAL MODE!','#ff7a6a');this.mtSay(h,['SURVIVAL MODE!','Up you go, little guy!','You ever been thrown by a legend?','This is how we did it back then!'],.45);
    if(e.pvp||e.boss){setTimeoutSafe(this,.55,()=>{if(h.alive&&!e.dead)this.hitEnemy(e,this.mtPow(h,A.dice,A.dmg),h,{sure:1,kb:14});});return;}
    e.mtH={h,t:0,A,x0:e.x,gy0:e.gy!=null?e.gy:this.G};e.stun=Math.max(e.stun||0,1.2);e.target=null;e.plan=null;}
  ,mtLand(e,F){const h=F.h,A=F.A,x=e.x,gy=F.gy1;e.mtH=null;e.mtF=null;e.mtLift=0;e.mtRot=0;e.gy=gy;let n=0;const k=(A.dmg||0)+(h.mtFish||0)*(A.fish?.02:0);
    for(const o of this.enemies.slice()){if(o===e||o.dead||o.fly||Math.hypot(o.x-x,((o.gy!=null?o.gy:this.G)-gy)/.45)>A.r)continue;n++;this.hitEnemy(o,this.mtPow(h,A.dice,k),h,{sure:1,blast:1,kb:5});if(!o.dead&&!o.boss)o.stun=Math.max(o.stun||0,A.stun);}
    this.hitEnemy(e,this.mtPow(h,A.dice,k)*1.5,h,{sure:1,blast:1});if(!e.dead)e.stun=Math.max(e.stun||0,A.stun);this.fx.push({k:'ring',x,y:gy-6,r:A.r,t:0,c:'#ff8a5a'});this.fx.push({k:'poof',x,gy,y:gy-4,t:0});this.shake=Math.max(this.shake||0,.3);this.ev('boom',{});
    if(A.heal&&n)this.healHero(h,h.max*A.heal,false,h);if(A.fish&&n){const f0=h.mtFish||0;h.mtFish=Math.min(A.fish*5,f0+1);if(h.mtFish>f0&&h.mtFish%5===0)this.text(this.heroX(h),(h.gy||this.G)-60,'IT WAS THIS BIG!','#ffd23f');}
    if(A.bounce&&!F.b&&!e.dead){const o=this.enemies.filter(q=>q!==e&&!q.dead&&!q.fly&&Math.abs(q.x-x)<60&&Math.abs(q.x-x)>12).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0];if(o)e.mtF={h,A,t:0,T:.35,x0:x,x1:o.x,gy0:gy,gy1:o.gy!=null?o.gy:this.G,H:14,b:1};}}
  ,mtWorld(dt){for(const e of this.enemies){if(e.dead){e.mtH=null;e.mtF=null;continue;}
      const H=e.mtH;if(H){H.t+=dt;const h=H.h;e.stun=Math.max(e.stun||0,.3);if(!h.alive||h.stun>0||h.mtS!=='fists'){e.mtH=null;e.mtLift=0;e.mtRot=0;continue;}
        const hx=this.heroX(h),u=Math.min(1,Math.max(0,(H.t-.12)/.2)),d=h.face||1;e.x=H.x0+(hx+d*1-H.x0)*u;e.gy=H.gy0+((h.gy||this.G)+.05-H.gy0)*u;e.mtLift=23*u;e.mtRot=-d*1.5*u;
        if(H.t>=.66){const A=H.A,E=this.enemies.filter(o=>o!==e&&!o.dead&&!o.fly&&o.x>2&&o.x<this.W-2&&Math.abs(o.x-hx)<=A.range);let best=null,bs=0;for(const o of E){const og=o.gy!=null?o.gy:this.G;let s=E.filter(q=>Math.hypot(q.x-o.x,((q.gy!=null?q.gy:this.G)-og)/.45)<=A.r).length+((o.boss||o.bossForm||o.nem)?1+trait(h,'size'):0)+Math.abs(o.x-hx)/A.range*.3;if(s>bs){bs=s;best=o;}}
          const tx=best?best.x:Math.max(6,Math.min(this.W-6,hx+d*A.range*.6)),tg=best?(best.gy!=null?best.gy:this.G):(h.gy||this.G);h.face=tx>=hx?1:-1;e.mtH=null;e.mtF={h,A,t:0,T:.3+Math.abs(tx-hx)/400,x0:hx,x1:tx,gy0:h.gy||this.G,gy1:tg,H:23};this.ev('whoosh',{});}continue;}
      const F=e.mtF;if(F){F.t+=dt;e.stun=Math.max(e.stun||0,.3);const u=Math.min(1,F.t/F.T);F.x1-=(this.scroll||0)*dt;e.x=F.x0+(F.x1-F.x0)*u;e.gy=F.gy0+(F.gy1-F.gy0)*u;e.mtLift=(F.b?0:F.H*(1-u))+Math.sin(u*Math.PI)*16;e.mtRot=(F.x1>=F.x0?1:-1)*u*9;if(u>=1)this.mtLand(e,F);}}}
  /* ---- Full_Send: every round is a real aimed shot, sweeping from the back lane to the front one ---- */
  ,mtSend(h,A){const n=Math.round(A.shots);h.mtSd={t:0,n:0,N:n,gap:A.T/n,A};this.text(this.heroX(h),(h.gy||this.G)-60,'FULL SEND!','#ffd23f');this.mtSay(h,['FULL SEND!','I don\'t aim. I BELIEVE!','BRRRRRRRRT!','Everybody duck!'],.45);}
  ,mtSendStep(h,dt){const S=h.mtSd,A=S.A;if(!h.alive||h.stun>0||h.mtS!=='gun'){h.mtSd=null;return;}S.t+=dt;h.animR=.2;h.animRT=.2;if(!A.walk){h.pauseT=Math.max(h.pauseT||0,.06);h.moving=false;}
    while(S.n<S.N&&S.t>=S.n*S.gap){const k=(S.n/(S.N-1))*2,q=k<1?k:2-k,L=Math.round(q*(LANES.length-1)),hx=this.heroX(h);S.n++;const E=this.enemies.filter(e=>!e.dead&&!e.mcPup&&!e.mtH&&e.x>0&&e.x<this.W&&Math.abs(e.x-hx)<=A.range&&((e.x-hx)*(h.face||1)>-4));if(!E.length)continue;
      const lg=LANES[L];const tg=E.sort((a,b)=>(Math.abs((a.gy!=null?a.gy:this.G)-lg)+Math.abs(a.x-hx)*.04)-(Math.abs((b.gy!=null?b.gy:this.G)-lg)+Math.abs(b.x-hx)*.04))[Math.min(E.length-1,Math.floor(this.rng()*2))];
      h._accBonus=(h.base.char.ranged?h.base.char.ranged.acc:0)+A.acc;const p=this.shoot(h,tg,'bullet',this.mtPow(h,A.dice,A.dmg,1),{pierce:A.pierce||0,onHit:(e,d)=>{const r=this.hitEnemy(e,d,h,{ranged:1,kb:.6});if(r>0&&A.slow&&!e.dead){e.slow=Math.max(e.slow||0,A.slow);e.slowT=Math.max(e.slowT||0,1.5);}return r;}});this.aim(p,h,tg);h._accBonus=0;if(S.n%2)this.ev('gun',{});
      this.pfx({s:'casing',x:hx,y:(h.gy||this.G)-14,gy:h.gy||this.G,dir:-(h.face||1),life:.6});}
    if(S.n>=S.N)h.mtSd=null;}
  /* ---- his turn ---- */
  ,mtStep(h,dt){if(!h.mtS){this.mtSet(h,'fists',1);h.mtT=2;}
    if(h.capAct){h.capAct.t+=dt;if(h.capAct.t>=h.capAct.T||!h.alive)h.capAct=null;}for(const k of ['mtT','svT','fsT','bbtT','bfdT','mtGrind','mtBeef'])if(h[k]>0)h[k]-=dt;
    const S=this.odAb(h,'stance');if(!S)return;
    /* tank stance: he shrugs off hits, and friends near him are safer */
    {const r=h.t7r?h.t7r('mt1'):0,q=MT_KNUCK[r];h.mtMk=h.mtS==='fists'&&q?q[0]*Math.floor(Math.max(0,h.armorPts||0)/q[1]):0;}   /* Metal_Knuckles: armor into knife damage */
    h.mtGd=0;for(const o of this.heroes)if(o.mtBy===h){o.mtGd=0;o.mtBy=null;}
    if(h.alive&&h.mtS==='fists'){h.mtGd=S.guard;const hx=this.heroX(h);for(const o of this.alive())if(o!==h&&Math.abs(this.heroX(o)-hx)<=S.aura){o.mtGd=S.wall;o.mtBy=h;}}
    if(h.mtSd){this.mtSendStep(h,dt);return;}
    if(!h.alive||h.downed||h.stun>0||h.mcT>0||h.capAct||this.exiting||this.demo)return;
    const hx=this.heroX(h),gy=h.gy||this.G,en=h.en||0,T=k=>trait(h,k),cdr=1-(h.cdr||0),d=e=>Math.abs(e.x-hx),big=e=>!!(e.boss||e.bossForm||e.nem);
    const live=this.enemies.filter(e=>!e.dead&&!e.mcPup&&!e.mtH&&!e.mtF&&e.x>2&&e.x<this.W-2);if(!live.length)return;const g=live.filter(e=>!e.fly),lane=e=>Math.abs((e.gy!=null?e.gy:this.G)-gy)<9;
    /* Beefed_Out: IF I'm hurting (careful types earlier) THEN flex it off */
    const B=this.odAb(h,'beef');if(B&&!(h.bfdT>0)&&en>=B.en&&h.hp/h.max<.5+.2*(1-T('aggr'))&&spendEnergy(h,B.en,B)){h.bfdT=B.cd*cdr;this.mtPose(h,'flex',.7);this.text(hx,gy-60,'BEEFED OUT!','#ff9a7a');this.healHero(h,h.max*B.pct,false,h);tbuff(h,{dm:B.dm},B.dur);h.mtBeef=B.dur;if(B.team)for(const o of this.alive())if(o!==h&&!o.pet&&Math.abs(this.heroX(o)-hx)<50)this.healHero(o,o.max*B.pct*.5,false,h);this.mtSay(h,['Do you even LIFT?','That\'s all natural, by the way!','Sun\'s out, guns out!'],.3);return;}
    /* Big_Boot: IF a crowd's in my face THEN make some room (either stance; wants it more with the gun out) */
    const K=this.odAb(h,'boot');if(K&&!(h.bbtT>0)&&en>=K.en){const L=g.filter(e=>d(e)<=K.range&&lane(e));const need=h.mtS==='gun'?1:3;if(L.length>=need+(T('energy')>.7&&en<60?1:0)&&spendEnergy(h,K.en,K)){h.bbtT=K.cd*cdr;const l=L.filter(e=>e.x<hx).length;h.face=l>L.length-l?-1:1;this.mtPose(h,'melee',.4);this.text(hx,gy-60,'BIG BOOT!','#ffb84a');
        setTimeoutSafe(this,.16,()=>{if(!h.alive)return;const x=this.heroX(h);for(const e of this.enemies)if(!e.dead&&!e.fly&&(e.x-x)*h.face>-5&&(e.x-x)*h.face<=K.range+6&&Math.abs((e.gy!=null?e.gy:this.G)-(h.gy||this.G))<9){this.hitEnemy(e,this.mtPow(h,K.dice,K.dmg),h,{sure:1});if(!e.dead&&!e.boss){const res=(e.E&&e.E.kbRes)||0;e.kbv=Math.max(e.kbv||0,K.kb*4*(1-res));e.kbDir=h.face;if(K.stun)e.stun=Math.max(e.stun||0,K.stun);}}this.shake=Math.max(this.shake||0,.2);this.ev('boom',{});});return;}}
    /* Stance_Swap */
    h.mtDt=(h.mtDt||0)-dt;if(!(h.mtT>0)&&h.mtDt<=0){h.mtDt=.3;const w=this.mtWant(h);if(w!==h.mtS){this.mtSwap(h,w);return;}}
    if(h.mtS==='fists'){const A=this.odAb(h,'survive');if(A&&!(h.svT>0)&&en>=A.en){const L=g.filter(e=>d(e)<=A.reach&&lane(e)&&!big(e)&&!e.elite&&!(e.E&&e.E.scale>1.4));const crowd=g.filter(e=>d(e)<=A.range).length,al=g.find(big);
          if(L.length&&(crowd>=(T('energy')>.6&&en<60?4:2)||al)){const v=L.sort((a,b)=>d(a)-d(b))[0];if(spendEnergy(h,A.en,A)){h.svT=A.cd*cdr;this.mtGrab(h,v,A);}}}}
    else{const A=this.odAb(h,'send');if(A&&!(h.fsT>0)&&en>=A.en){const L=live.filter(e=>d(e)<=A.range),n=L.length+(L.some(big)?2:0);if(n>=(T('energy')>.6&&en<70?5:3)-(T('aggr')>.65?1:0)&&spendEnergy(h,A.en,A)){h.fsT=A.cd*cdr;const l=L.filter(e=>e.x<hx).length;h.face=l>L.length-l?-1:1;this.mtSend(h,A);}}}}
});
