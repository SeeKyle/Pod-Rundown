/* ===================== 0.12.680 (Kyle) TREE 7: the new mastery tree, Warhound first =====================
   A 30-point mastery bar with a talent tier every 5 points (0/5/10/15/20/25), 3 talents a tier (18 in all).
   Modules sit on the bar: +5 stat (5/15/20/30), a new-skill pick at 10 and 25 (each pick has 2 upgrade talents of its own),
   a behavior nudge at 10 and 25 (two near-opposite choices), a perk at 20, and the ultimate pick at 30 (4 upgrade talents of its own).
   Talents follow Kyle's rules: whole-number effects, at most 2-3 things each, and a "full points" bonus instead of fractions. */
const T7_TIERS=[0,5,10,15,20,25],T7_BAR=30,T7_STAT=[5,15,20,30],T7_STATV=5;
const ROBOT_SKILL={
  emp:{id:'emp',name:'EMP_Strike',icon:'⚡',en:40,cd:35,r:100,dice:[3,6],stun:1},
  tesla:{id:'tesla',name:'Tesla_Beacon',icon:'🗼',en:25,cd:10,range:167,dur:7,every:.5,dice:[2,4],w:6},
  smoke:{id:'smoke',name:'Smoke_Screen',icon:'🌫️'},
  hullslam:{id:'hullslam',name:'Hull_Slam',icon:'💥',en:50,cd:25,dist:25,T:.5,vit:.5,kb:25,stun:1,dice2:[2,4]},
  drone:{id:'drone',name:'Battle_Drone',icon:'🛸',passive:1},
  medbay:{id:'medbay',name:'Medical_Bay_Upgrade',icon:'💉',en:35,cd:20,heal:.5,T:10,dr:.2,spd:.2},
  aerial:{id:'aerial',name:'Aerial_Assault',icon:'🛩️',ult:1,cd:65},
  overdrive:{id:'overdrive',name:'Maximum_Overdrive',icon:'🔥',ult:1,cd:50,T:12,stun:5,spd:1,cdr:.5,regen:5}};
const TREE7={robot:{
  start:['missiles','surge','nano'],
  talents:[
    ['w1',0,'Blast_Radius','💥',5,''],['w2',0,'Guided_Payload','🎯',3,''],['w3',0,'Focused_Lens','🔴',5,''],
    ['w4',1,'Primary_Directive','🚀',1,''],['w5',1,'Nano_Overclock','🔧',3,''],['w6',1,'Expanded_Canister','🛢️',5,''],
    ['w7',2,'Directive_Uplink','📡',3,'w4'],['w8',2,'Fuel_Potency','🔥',3,''],['w9',2,'Overcharged_Coils','⚡',5,''],
    ['w10',3,'Burning_Earth','🌋',5,'w7'],['w11',3,'Napalm','🧯',5,''],['w12',3,'Defensive_Protocol','🛡️',5,''],
    ['w13',4,'Bombardier','💣',5,''],['w14',4,'Long_Range_Lens','🔭',3,''],['w15',4,'Deconstruction','🦠',3,'w12'],
    ['w16',5,'Fuel_Efficiency','⛽',5,''],['w17',5,'Pneumatic_Drive','🦿',5,''],['w18',5,'Superior_Hull','🔩',5,'w15']],
  skills:[{at:10,opts:['emp','tesla','smoke']},{at:25,opts:['hullslam','drone','medbay']}],
  ult:{at:30,opts:['aerial','overdrive']},
  ups:{
    emp:[['u_emp1','Capacitor_Bank','🔋',5],['u_emp2','Long_Blackout','🌑',3]],
    tesla:[['u_tes1','Long-Life_Rods','🗼',5],['u_tes2','Quick_Deploy','⏱️',3]],
    smoke:[['u_smk1','Thick_Smoke','🌫️',5],['u_smk2','Choking_Fumes','😷',3]],
    hullslam:[['u_hul1','Ram_Plating','🧱',5],['u_hul2','Afterburner','💨',3]],
    drone:[['u_drn1','Drone_Ammo','🔫',5],['u_drn2','Twin_Barrels','🔁',3]],
    medbay:[['u_med1','Potent_Serum','🧪',5],['u_med2','Adrenaline','💓',3]],
    aerial:[['u_aer1','Extended_Flight','🕐',5],['u_aer2','Strafing_Run','🔴',5],['u_aer3','Air_Superiority','🚀',3],['u_aer4','Rapid_Rearm','♻️',3]],
    overdrive:[['u_ovd1','Redline','📈',5],['u_ovd2','Sustained_Burn','🕐',5],['u_ovd3','Cooling_System','❄️',3],['u_ovd4','Overclock_Cycle','♻️',3]]},
  nudge:[{at:10,opts:[['Front-Line_Protocol','🛡️',{range:3},'more of a Slasher: he wades in close and leans on the flamethrower'],['Artillery_Protocol','🎯',{range:-3},'more of a Shooter: he hangs back and leans on the lazer and missiles']]},
         {at:25,opts:[['Assault_Mode','🐂',{aggr:3},'more Reckless: he pushes forward and keeps the pressure on'],['Sentry_Mode','🧱',{aggr:-3},'more Careful: he holds his ground and waits for good moments']]}],
  perk:20}};
/* talent text: ser(v) gives the per-rank series with the current rank lit */
function t7Txt(k,id,cur){const D=TREE7[k];const n=t7Node(k,id);if(!n)return '';const R={max:n.max,cur};const s=(v,u)=>treeSer(v,x=>String(Math.round(x*100)/100)+(u||''),R);const tot=(b,st,u)=>[...Array(n.max)].map((_,i)=>{const v=String(Math.round((b+st*(i+1))*100)/100)+(u||'');return i+1===cur?'⟦'+v+'⟧':v;}).join('/');const F=t=>n.max>1?` <b>Full (${n.max}/${n.max}):</b> ${t}`:'';
  const T={
  w1:()=>`All missiles (Missile_Barrage and Primary_Directive) blast +${s(10,'%')} wider.`+F('+1 die on every missile\'s damage.'),
  w2:()=>`Missile_Barrage lands tighter: its fall spread shrinks by ${s(20,'%')}.`,
  w3:()=>`Targeted_Laser's burn spot is +${s(5)} px wider.`+F('Targeted_Laser recharges 25% faster.'),
  w4:()=>`Unlocks the active <b>Primary_Directive</b>: Tactical_Retreat (free, under 30% life he jets back out) or Carpet_Bomb (40 energy, he jets forward and drops 9 missiles). One shared cooldown.`,
  w5:()=>`Nano-Tech_Repair_Bots heal ${tot(5,1,'%')} of max life a second (base 5%).`,
  w6:()=>`The fuel canister holds +${s(10)} fuel.`+F('Reloading the canister takes 5s instead of 7s.'),
  w7:()=>`Primary_Directive's cooldown is ${s(10,'%')} shorter.`,
  w8:()=>`<b>Fuel_Potency:</b> the flamethrower ticks ${s(10,'%')} faster (base every 0.6s).`,
  w9:()=>`Arc_Surge lasts +${s(1,'s')} longer.`+F('While Arc_Surge is on, 20% of melee damage done to him arcs back into the attacker.'),
  w10:()=>`Every missile has a ${s(10,'%')} chance to leave <b>Burning Earth</b>: the blast spot burns for 3s, and anything standing in it keeps a burn going (3% of its max life a second, lasting 5s).`,
  w11:()=>`<b>Napalm:</b> every Missile_Barrage also lobs 2 oil puddles 20-250 px out. The oil catches fire and burns anything standing in it for 1d3 +${s(1)} a second. His allies are safe in it (unless Hardcore is on).`,
  w12:()=>`<b>Defensive_Protocol:</b> while Nano-Tech_Repair_Bots run he takes ${tot(20,3,'%')} less damage (base 20%).`,
  w13:()=>`<b>Bombardier:</b> Missile_Barrage's cooldown is ${s(5,'%')} shorter.`+F('+1 die on every missile\'s damage.'),
  w14:()=>`Targeted_Laser sweeps +${s(20)} px further.`+F('The laser beam is two lanes deep, so it burns the lane behind its target too.'),
  w15:()=>`While Nano-Tech_Repair_Bots run, they also tear zombies apart: every zombie within 150 px loses ${s(2,'%')} of its max life a second.`+F('Nano-Tech_Repair_Bots kick in under 55% life (was 40%).'),
  w16:()=>`<b>Fuel_Efficiency:</b> the flamethrower burns ${s(2)} less fuel a second (base 25).`,
  w17:()=>`<b>Pneumatic_Drive:</b> he moves ${s(15,'%')} faster.`,
  w18:()=>`<b>Superior_Hull:</b> each active ability he uses, and each time a passive kicks in, gives a stack of <b>Enhanced_Armor</b> (+2 armor a stack for 10s; a new stack refreshes the timer). Up to ${s(2)} stacks.`+F('Nano-Tech_Repair_Bots give 2 stacks instead of 1.'),
  u_emp1:()=>`EMP_Strike's zaps hit ${s(10,'%')} harder.`+F('EMP_Strike\'s zap reaches 25% further.'),
  u_emp2:()=>`EMP_Strike stuns ${treeSer(.5,x=>'+'+x+'s',R)} longer.`,
  u_tes1:()=>`Tesla rods last +${s(1,'s')} longer (base 7s).`+F('He can keep 2 rods up at once.'),
  u_tes2:()=>`Tesla_Beacon's cooldown is ${s(1,'s')} shorter (base 10s).`,
  u_smk1:()=>`Smoke_Screen is ${s(10,'%')} wider.`+F('The smoke hangs 3s longer.'),
  u_smk2:()=>`Zombies in the smoke choke for ${s(1)} damage a second.`,
  u_hul1:()=>`Hull_Slam hits for +${s(10,'%')} more of his Vitality (base 50%).`+F('Both stuns from Hull_Slam last 2s.'),
  u_hul2:()=>`Hull_Slam dashes +${s(25)} px further and knocks back +${s(25)} px further.`,
  u_drn1:()=>`The Battle_Drone hits ${s(10,'%')} harder.`+F('Drone shots slow zombies by 20% for 2s.'),
  u_drn2:()=>`The Battle_Drone fires ${s(10,'%')} faster.`,
  u_med1:()=>`Medical_Bay's serum heals +${s(10,'%')} more of max life over its 10s (base 50%).`+F('The serum also clears bleeds, burns and poison.'),
  u_med2:()=>`The serum's speed boost is +${s(10,'%')} bigger and its damage cut +${s(5,'%')} bigger.`,
  u_aer1:()=>`Aerial_Assault lasts +${s(1,'s')} longer (base 15s).`+F('He drops a Missile_Barrage the moment he takes off.'),
  u_aer2:()=>`His laser hits ${s(10,'%')} harder while airborne.`+F('Arc_Surge turns on for free when he takes off.'),
  u_aer3:()=>`Missile_Barrage fires +${s(1)} missile while airborne.`,
  u_aer4:()=>`Aerial_Assault's cooldown is ${s(5,'%')} shorter.`,
  u_ovd1:()=>`Maximum_Overdrive's attack and move speed boost is +${s(10,'%')} bigger (base +100%).`+F('Its cooldown boost is +60% (was +50%).'),
  u_ovd2:()=>`Maximum_Overdrive lasts +${s(1,'s')} longer (base 12s).`,
  u_ovd3:()=>`The stun at the end of Maximum_Overdrive is ${s(1,'s')} shorter (base 5s).`,
  u_ovd4:()=>`Maximum_Overdrive's cooldown is ${s(10,'%')} shorter (base 50s).`};
  const f=T[id];return f?f():'';}
function t7Node(k,id){const D=TREE7[k];if(!D)return null;for(const t of D.talents)if(t[0]===id)return {id,tier:t[1],name:t[2],icon:t[3],max:t[4],req:t[5]||null,t7:1,kind:'tal',parts:[],c6:t[1]+1};
  for(const [sk,L] of Object.entries(D.ups))for(const u of L)if(u[0]===id)return {id,name:u[1],icon:u[2],max:u[3],up:sk,t7:1,kind:'up',parts:[]};return null;}
function t7Pick(k,H,at){const v=(H.ab6||{})[at];return v&&(H.mast||0)>=at?v:null;}
function t7Ult(k,H){const D=TREE7[k];return t7Pick(k,H,D.ult.at);}
function t7UpOpen(k,H,sk){const D=TREE7[k];for(const S of D.skills)if(t7Pick(k,H,S.at)===sk)return true;return t7Ult(k,H)===sk;}
function t7Why(k,H,tr,mast){const D=TREE7[k];let sp=mast;for(const [id,r] of Object.entries(tr)){const n=t7Node(k,id);if(!n||r<0)return 'unknown talent';if(r>n.max)return 'already maxed';sp+=r;}
  if(mast<0||mast>T7_BAR)return 'the mastery bar is full';if(sp>treePts(H))return 'no free points (3 per level)';
  for(const [id,r] of Object.entries(tr)){if(!r)continue;const n=t7Node(k,id);if(n.up){if(!t7UpOpenM(k,H,n.up,mast))return `pick ${ROBOT_SKILL[n.up]?ROBOT_SKILL[n.up].name.replace(/_/g,' '):n.up} first`;continue;}
    if(mast<T7_TIERS[n.tier])return `needs ${T7_TIERS[n.tier]} points in the mastery bar`;if(n.req&&!(tr[n.req]||0))return `needs a point in ${t7Node(k,n.req).name.replace(/_/g,' ')} first`;}
  return '';}
function t7UpOpenM(k,H,sk,mast){const D=TREE7[k];for(const S of D.skills.concat([D.ult]))if((H.ab6||{})[S.at]===sk&&mast>=S.at)return true;return false;}
function t7Kit(k,H){const D=TREE7[k];const ok=new Set(D.start);const tr=H.tree||{};if(k==='robot'&&(tr.w4||0))ok.add('directive');for(const S of D.skills){const v=t7Pick(k,H,S.at);if(v)ok.add(v);}const u=t7Ult(k,H);if(u)ok.add(u);return ok;}
function t7StatAdd(k,H){const o={};const m=H.mast||0;const all=Math.round(m*.2*10)/10;for(const n of STATS6)o[n]=all;for(const [at,st0] of Object.entries(H.mod6||{})){const st=st0==='AGI'?'DEX':st0;if(T7_STAT.includes(+at)&&m>=+at&&STATS6.includes(st))o[st]=(o[st]||0)+T7_STATV;}return o;}
function t7Perk(H){const D=H&&TREE7[H.tk];return D&&H.perk7&&(H.mast||0)>=D.perk&&QUIRK6_POOL.includes(H.perk7)?H.perk7:null;}
/* the hero's numbers at the start of a run (all in one place, read by the fight code as h.t7r(id)) */
function t7Recalc(g,h,H,m){const tr=Object.assign({},H.tree||{});h.t7=tr;h.t7r=id=>tr[id]||0;const D=TREE7[h.key];
  for(const N of D.nudge){const v=(H.nud7||{})[N.at];if(v!=null&&(H.mast||0)>=N.at&&N.opts[v])addMood(h,N.opts[v][2],1e9,'module');}
  if(h.key==='robot'){const r=h.t7r;if(r('w17'))m.move=(m.move||0)+15*r('w17');
    h.ults=(h.ults||[]).filter(u=>!(u.o&&u.o.r7));const kit=t7Kit('robot',H);
    for(const id of ['emp','tesla','hullslam','medbay','aerial','overdrive'])if(kit.has(id)){const S=ROBOT_SKILL[id];let cd=S.cd;if(id==='tesla')cd-=r('u_tes2');if(id==='aerial')cd*=1-.05*r('u_aer4');if(id==='overdrive')cd*=1-.1*r('u_ovd4');
      h.ults.push({name:S.name,cd,en:S.ult?0:S.en,ult:S.ult?1:0,o:{custom:id==='aerial'?'aerial':'r7_'+id,cd,r7:1}});}
    h.drone7=kit.has('drone');}}
