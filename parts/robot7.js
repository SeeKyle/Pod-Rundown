  /* ===== 0.12.680 (Kyle) Warhound rebuild: fuel flamethrower, new talents and module skills ===== */
  r7MS(h,MS,air){const r=h.t7r||(()=>0);const o=Object.assign({},MS);o.r=MS.r*(1+.1*r('w1'));o.spread=MS.spread*(1-.2*r('w2'));o.dice=[MS.dice[0]+(r('w1')>=5?1:0)+(r('w13')>=5?1:0),MS.dice[1]];if(air)o.n=(MS.n||3)+r('u_aer3');return o;}
  r7Stack(h,n){if(!h.t7r||!h.t7r('w18'))return;const mx=2*h.t7r('w18');const old=h.eaN||0;h.eaN=Math.min(mx,old+(n||1));h.eaT=10;h.armorPts+=(h.eaN-old)*2;if(h.eaN>old)this.text(this.heroX(h),(h.gy||this.G)-50,'ARMOR x'+h.eaN,'#9ad0ff');}
  r7Land(M){const h=M.src;if(!h||!h.t7r)return;const r=h.t7r;if(r('w10')&&this.rng()<.1*r('w10')){this.pools=this.pools||[];const R=M.A.r;this.pools.push({x0:M.x-R,x1:M.x+R,gy:M.tgy,dz:6,t:3,fire:3,seed:Math.random()*99,safe:1,src:h,be:1});}}
  r7Napalm(h){const r=h.t7r('w11');if(!r)return;this.pools=this.pools||[];const hx=this.heroX(h),dir=h.face||1;
    for(let i=0;i<2;i++){const d=(20+this.rng()*230)/3,x=Math.max(8,Math.min(this.W-8,hx+dir*d)),gy=LANES[Math.floor(this.rng()*LANES.length)],w=6+this.rng()*4;
      setTimeoutSafe(this,.5+i*.2,()=>{this.pools.push({x0:x-w,x1:x+w,gy,dz:4.5,t:6,fire:6,seed:Math.random()*99,safe:1,src:h,nap:r,per:1});this.fx.push({k:'puff',x,y:gy-4,t:0,life:.5,s:1.2,raw:1});});}}
  r7Flame(h,mt,dt,C){const FL=C.melee.flame,F=FL.fuel,r=h.t7r||(()=>0);const max=F.max+10*r('w6');if(h.fuel==null)h.fuel=max;if(h.fuelR>0)return false;
    h.fuelIdle=0;const dir=mt.x>=h.x?1:-1;h.face=dir;h.flaming=.2;h.fuel-=Math.max(5,F.drain-2*r('w16'))*dt;
    const spd=1+((h.meleeSpd||1)-1)/2+(h.odB||0)/2;const tick=F.tick/(spd*(1+.1*r('w8')));h.flT=(h.flT||0)+dt;
    if((h.flFx||0)<=0){h.flFx=.12;this.fx.push({k:'flame',x:h.x+dir*12,gy:h.gy!=null?h.gy:this.G,dir,len:FL.len,w0:FL.w0,w1:FL.w1,t:0,life:.3,raw:1,src:h});if(this.rng()<.3)this.ev('whoosh',{});}h.flFx-=dt;
    while(h.flT>=tick){h.flT-=tick;const gy=h.gy!=null?h.gy:this.G,x0=h.x+dir*12,RL=FL.len*1.2,mul=(h.atk/h.base.atk)*h.rangedDmg*(h.cryDmg||1);
      const inCone=(x,y)=>{const d=(x-x0)*dir;if(d<-2||d>RL)return false;return Math.abs(y-gy)<=FL.w0+(FL.w1-FL.w0)*Math.max(0,d)/RL;};
      if((this.pools&&this.pools.length)||(this.barrels&&this.barrels.length))this.igniteAt(h.x+dir*FL.len/2,gy,FL.len/2+6,FL.w1*.8);
      for(const e of this.enemies){if(e.dead||e.fly)continue;const ey=e.gy!=null?e.gy:this.G;if(!(inCone(e.x,ey)||(e.boss&&Math.abs(e.x-x0)<FL.len+e.w&&Math.sign(e.x-x0)===dir)))continue;this.hitEnemy(e,this.rollDice(F.dice)*mul,h,{sure:1,fire:1,quiet:1});}
      if(this.hardcore)for(const o of this.alive()){if(o===h||o.pet&&o.owner===h)continue;if(inCone(this.heroX(o),o.gy||this.G))this.hurtHero(o,this.rollDice(F.dice),null);}}
    if(h.fuel<=0){h.fuel=0;h.fuelR=r('w6')>=5?5:F.reload;h.fuelRT=h.fuelR;this.text(this.heroX(h),(h.gy||this.G)-50,'RELOADING FUEL','#9aa8b8');}
    return true;}
  r7Step(h,dt,C){const r=h.t7r||(()=>0),FL=C.melee&&C.melee.flame,F=FL&&FL.fuel;
    if(F){const max=F.max+10*r('w6');if(h.fuel==null)h.fuel=max;h.fuelMax=max;if(h.fuelR>0){h.fuelR-=dt;if(h.fuelR<=0){h.fuelR=0;h.fuel=max;}}
      else{h.fuelIdle=(h.fuelIdle||0)+dt;if(h.fuelIdle>2.5&&h.fuel<max*.5){h.fuelR=r('w6')>=5?5:F.reload;h.fuelRT=h.fuelR;}}if(h.flaming>0)h.flaming-=dt;}
    if(h.eaT>0){h.eaT-=dt;if(h.eaT<=0){h.armorPts-=(h.eaN||0)*2;h.eaN=0;}}
    /* Overdrive: a fading buff, then a 5s stun */
    if(h.odT!=null){h.odT+=dt;const T=h.odTT,u=h.odT;let f=u<T*2/3?1-.3*u/(T*2/3):u<T?.7*(1-(u-T*2/3)/(T/3)):0;const B=(h.odPow||1)*f;const old=h.odB||0;
      h.meleeSpd*=(1+B)/(1+old);h.rangedSpd*=(1+B)/(1+old);h.mvMul+=B-old;h.odB=B;h.en=Math.min(h.enMax||100,(h.en||0)+5*f*dt);
      const cd=dt*(h.odCdr||.5)*f;for(const k of ['suT','msT','smT','pdT','r7e'])if(h[k]>0)h[k]-=cd;if(h.ulT)for(const n in h.ulT)if(h.ulT[n]>0&&n!=='Maximum_Overdrive')h.ulT[n]-=cd;
      if(this.rng()<dt*12)this.fx.push({k:'spark',x:this.heroX(h)+(this.rng()-.5)*14,gy:(h.gy||this.G)-this.rng()*24,t:0,life:.3,raw:1});
      if(u>=T){h.meleeSpd/=1+old;h.rangedSpd/=1+old;h.mvMul-=old;h.odB=0;h.odT=null;h.stun=Math.max(h.stun||0,h.odStun);this.text(this.heroX(h),(h.gy||this.G)-56,'OVERHEATED','#ff7a3a');}}
    /* Nano deconstruction: zombies near him lose max life while the bots run */
    if(h.nano&&r('w15')){h.ncT=(h.ncT||0)+dt;if(h.ncT>=.5){h.ncT-=.5;const hx=this.heroX(h);for(const e of this.enemies)if(!e.dead&&Math.abs(e.x-hx)<=50)this.hitEnemy(e,e.max*.01*r('w15'),h,{sure:1,raw:1,quiet:1});}}
    /* Burning Earth burn (3% max life a second for 5s, refreshed while they stand in it) */
    for(const e of this.enemies){if(e.dead||!(e.beT>0)||e.beSrc!==h)continue;e.beT-=dt;e.beK=(e.beK||0)+dt;if(e.beK>=.5){e.beK-=.5;this.hitEnemy(e,e.max*.015,h,{sure:1,raw:1,quiet:1,dot:1,fire:1});}}
    /* Tesla rods */
    if(h.rods&&h.rods.length){const sc=this.scroll||0,TS=ROBOT_SKILL.tesla;for(const R of h.rods){R.t+=dt;R.x-=sc*dt;R.k+=dt;if(R.k>=TS.every){R.k-=TS.every;const hx=this.heroX(h),lo=Math.min(hx,R.x),hi=Math.max(hx,R.x),hy=h.gy||this.G;
        for(const e of this.enemies){if(e.dead)continue;const u=(e.x-hx)/((R.x-hx)||1),ly=hy+(R.gy-hy)*Math.max(0,Math.min(1,u));if(e.x<lo-3||e.x>hi+3||(!e.fly&&Math.abs((e.gy!=null?e.gy:this.G)-ly)>TS.w))continue;this.hitEnemy(e,this.rollDice(TS.dice)*(h.atk/h.base.atk),h,{sure:1,magic:1,quiet:1});}}
        this.fx.push({k:'tesla',x0:this.heroX(h),y0:(h.gy||this.G)-16-(h.leapH||0),x1:R.x,y1:R.gy-14,t:0,life:dt*1.5,raw:1});}
      h.rods=h.rods.filter(R=>R.t<R.T&&R.x>-10);}
    /* Hull_Slam dash and the knocked-back zombie */
    if(h.slam){const S=h.slam;S.t+=dt;const u=Math.min(1,S.t/S.T);const nx=S.x0+(S.x1-S.x0)*u;h.x+=nx-this.heroX(h);h.pauseT=Math.max(h.pauseT||0,.05);h.moving=false;if(this.rng()<dt*30)this.fx.push({k:'gwave',x:this.heroX(h)+S.dir*6,gy:h.gy||this.G,t:0,life:.35,raw:1,dir:S.dir});
      if(!S.hit){const e=this.enemies.find(e=>!e.dead&&!e.fly&&Math.abs(e.x-this.heroX(h))<10&&Math.sign(e.x-this.heroX(h)||S.dir)===S.dir&&Math.abs((e.gy!=null?e.gy:this.G)-(h.gy||this.G))<8);
        if(e){S.hit=1;this.hitEnemy(e,S.dmg,h,{sure:1,kb:2});this.shake=Math.max(this.shake||0,.3);this.ev('boom',{});if(!e.dead&&!e.boss){e.slamV={dir:S.dir,left:S.kb,src:h,stun:S.stun};}S.t=S.T;}}
      if(S.t>=S.T)h.slam=null;}
    for(const e of this.enemies){const V=e.slamV;if(!V||e.dead||V.src!==h)continue;const step=Math.min(V.left,(7/3)/.15*dt);e.x+=V.dir*step;V.left-=step;e.stun=Math.max(e.stun||0,.2);
      const o=this.enemies.find(o=>o!==e&&!o.dead&&!o.fly&&Math.abs(o.x-e.x)<6&&Math.abs((o.gy!=null?o.gy:this.G)-(e.gy!=null?e.gy:this.G))<6)||null,ob=(this.obst||[]).find(q=>q.solid!==false&&Math.abs(q.x-e.x)<5&&(q.lanes||[]).some(l=>Math.abs(LANES[l]-(e.gy!=null?e.gy:this.G))<4));
      if(o||ob){for(const z of [e,o])if(z&&!z.dead){this.hitEnemy(z,this.rollDice([2,4]),h,{sure:1});if(!z.dead&&!z.boss)z.stun=Math.max(z.stun||0,V.stun);}this.fx.push({k:'ring',x:e.x,y:(e.gy!=null?e.gy:this.G)-8,r:12,t:0,c:'#7dff9a'});e.slamV=null;continue;}
      if(V.left<=0)e.slamV=null;}
    /* Battle_Drone: hovers over him (or his downed body) and fires like the Engineer's turrets */
    if(h.drone7){const D=h.drone||(h.drone={sT:1,rl:0,n:0,bob:0});D.bob+=dt;const AT=((CHAR.eng.abilities||[]).find(a=>a.id==='attach')||{}).tow||{range:165,burst:3,gap:.25,reload:4,dmg:[1,3]};
      const fr=1+.1*r('u_drn2');if(D.rl>0)D.rl-=dt*fr;else{D.sT-=dt*fr;if(D.sT<=0){const dx=this.heroX(h)-(h.face||1)*6,dy=(h.gy||this.G)-55/3-(h.leapH||0);const T=this.enemies.filter(e=>!e.dead&&Math.abs(e.x-dx)<AT.range).sort((p,q)=>Math.abs(p.x-dx)-Math.abs(q.x-dx))[0];
        if(T){D.sT=AT.gap;D.n++;this.pfx({s:'proj',p:'tracer',x:dx,y:dy,x0:dx,y0:dy,x1:T.x,y1:(T.gy!=null?T.gy:this.G)-8,arc:0,life:.08,c:'#9affd0'});this.hitEnemy(T,this.rollDice(AT.dmg)*(1+.1*r('u_drn1')),h,{sure:1,quiet:1});if(r('u_drn1')>=5&&!T.dead){T.slow=Math.max(T.slow||0,.2);T.slowT=Math.max(T.slowT||0,2);}
          if(D.n>=AT.burst){D.n=0;D.rl=AT.reload;}}else D.sT=.3;}}}
    /* Medical serum over time */
    for(const o of this.heroes){const M=o.serum;if(!M||M.src!==h)continue;M.t+=dt;if(o.alive)this.healHero(o,o.max*M.heal/M.T*dt,true,h);if(M.t>=M.T){o.serum=null;}}
  }
  r7Cust(h,k,check){const r=h.t7r||(()=>0),hx=this.heroX(h),gy=h.gy||this.G,E=this.enemies.filter(e=>!e.dead&&e.x<this.W+4);
    if(k==='r7_emp'){const S=ROBOT_SKILL.emp,R=S.r*(r('u_emp1')>=5?1.25:1);let best=null,bn=0;for(const o of this.obst||[]){if(!/^car_/.test(o.k)||o.x<10||o.x>this.W-5)continue;const n=E.filter(e=>Math.abs(e.x-o.x)<R).length+(o.alarmT>0?2:0);if(n>bn){bn=n;best=o;}}
      if(check)return best&&bn>=2;const car=best,cg=LANES[Math.max(...(car.lanes||[1]))];(this.missiles=this.missiles||[]).push({x0:h.x,x:h.x,tx:car.x,gy,tgy:cg,t:0,T:1.1,A:{r:0,dice:[0,1]},src:h,mul:0,trail:0,h0:h.leapH||0,emp:1,
        onLand:()=>{car.alarmT=0;car.alarmN=0;car.alarmed=false;this.fx.push({k:'ring',x:car.x,y:cg-10,r:R,t:0,c:'#49c8ff'});this.ev('zap',{});for(const e of this.enemies){if(e.dead||Math.abs(e.x-car.x)>R)continue;this.fx.push({k:'tesla',x0:car.x,y0:cg-12,x1:e.x,y1:(e.gy!=null?e.gy:this.G)-10,t:0,life:.25,raw:1});this.hitEnemy(e,this.rollDice(S.dice)*(1+.1*r('u_emp1'))*(h.atk/h.base.atk),h,{sure:1,magic:1});if(!e.dead&&!e.boss)e.stun=Math.max(e.stun||0,S.stun+.5*r('u_emp2'));}}});
      this.text(hx,gy-56,'EMP STRIKE!','#49c8ff');this.r7Stack(h);return true;}
    if(k==='r7_tesla'){const S=ROBOT_SKILL.tesla,mx=r('u_tes1')>=5?2:1;if((h.rods||[]).length>=mx){return false;}const ahead=E.filter(e=>!e.fly&&Math.abs(e.x-hx)<=S.range&&e.x>8);if(check)return ahead.length>=2;
      const far=ahead.sort((a,b)=>Math.abs(b.x-hx)-Math.abs(a.x-hx))[0];const x=Math.max(8,Math.min(this.W-6,far.x+Math.sign(far.x-hx||1)*8));(h.rods=h.rods||[]).push({x,gy:far.gy!=null?far.gy:this.G,t:0,T:S.dur+r('u_tes1'),k:0});
      this.text(hx,gy-56,'TESLA BEACON','#9ad8ff');this.ev('zap',{});this.r7Stack(h);return true;}
    if(k==='r7_hullslam'){const S=ROBOT_SKILL.hullslam;const dist=S.dist+25/3*r('u_hul2');const dir=h.face||1;const T=E.find(e=>!e.fly&&(e.x-hx)*dir>4&&(e.x-hx)*dir<dist+6&&Math.abs((e.gy!=null?e.gy:this.G)-gy)<8);if(check)return !!T&&!h.slam;
      const vit=(heroStats('robot',this.slot&&this.slot.heroes.robot,null).tot||{}).VIT||12;h.slam={t:0,T:S.T,x0:hx,x1:Math.max(6,Math.min(this.W-6,hx+dir*dist)),dir,dmg:vit*(S.vit+.1*r('u_hul1'))*(h.atk/h.base.atk),kb:S.kb+25/3*r('u_hul2'),stun:r('u_hul1')>=5?2:S.stun};
      this.text(hx,gy-56,'HULL SLAM!','#7dff9a');this.r7Stack(h);return true;}
    if(k==='r7_medbay'){const S=ROBOT_SKILL.medbay;const A=this.alive().filter(o=>!o.pet&&!o.serum&&!['robot','broodbot'].includes(o.key)&&Math.abs(this.heroX(o)-hx)<150).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];if(check)return !!A&&A.hp/A.max<.6;
      const sp=S.spd+.1*r('u_med2'),dr=S.dr+.05*r('u_med2');A.serum={t:0,T:S.T,heal:S.heal+.1*r('u_med1'),src:h};tbuff(A,{sp,mv:sp},S.T);A.iwT=Math.max(A.iwT||0,S.T);A.ulDr=Math.max(A.ulDr||0,dr);
      if(r('u_med1')>=5){A.bleeds=[];A.burnT=0;A.poisonT=0;}this.pfx({s:'aura',st:'heal',src:A,x:this.heroX(A),life:S.T,c:'#7dff9a'});this.text(this.heroX(A),(A.gy||this.G)-56,'SERUM','#7dff9a');this.r7Stack(h);return true;}
    if(k==='r7_overdrive'){const S=ROBOT_SKILL.overdrive;if(check)return h.odT==null&&(E.filter(e=>Math.abs(e.x-hx)<200).length>=4||E.some(e=>e.boss));
      h.odT=0;h.odTT=S.T+r('u_ovd2');h.odPow=S.spd+.1*r('u_ovd1');h.odCdr=r('u_ovd1')>=5?.6:S.cdr;h.odStun=Math.max(1,S.stun-r('u_ovd3'));h.odB=0;this.text(hx,gy-56,'MAXIMUM OVERDRIVE!','#ff7a3a');this.ev('zap',{});this.shake=Math.max(this.shake||0,.3);this.r7Stack(h);return true;}
    return false;}
