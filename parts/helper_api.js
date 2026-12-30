/* 0.12.975 (Kyle) A way for an outside player to read and spend talents and gear in plain words. It goes through the same rules as the buttons, so nothing here can cheat. */
const HelpAPI=(()=>{const cl=t=>String(t||'').replace(/<[^>]*>/g,' ').replace(/⟦|⟧/g,'').replace(/_/g,' ').replace(/\s+/g,' ').trim(),H=k=>SLOT().heroes[k],
 skn=(k,id)=>cl((ROBOT_SKILL[id]||SK7[id]||((CHAR[k]||{}).abilities||[]).find(a=>a.id===id)||{name:id}).name),txt=(k,id)=>cl(lifeTok(ABIL_DESC[id],H(k))||'').slice(0,300),skill=(k,v)=>{const a=skn(k,v),b=txt(k,v);return b.startsWith(a)?b:a+': '+b;};
 const own=k=>!H(k).plan7;
 /* what this hero could do next with his points. An open socket comes first, since a pick there is free */
 function next(k){const D=TREE7[k],L=H(k);if(!D||L.plan7)return null;treeInit(L);const m=L.mast||0,fr=talFree(L);
  for(const S of D.skills)if(m>=S.at&&!(L.ab6||{})[S.at])return {q:'A new skill slot is open. Which skill do they learn?',o:S.opts.map(v=>({a:'sk:'+S.at+':'+v,t:skill(k,v)}))};
  if(m>=D.ult.at&&!(L.ab6||{})[D.ult.at])return {q:'The ultimate is open. Pick the big one.',o:D.ult.opts.map(v=>({a:'sk:'+D.ult.at+':'+v,t:skill(k,v)}))};
  for(const N of D.nudge)if(m>=N.at&&(L.nud7||{})[N.at]==null)return {q:'Pick an instinct. It changes how the hero behaves in a fight.',o:N.opts.map((o,i)=>({a:'nud:'+N.at+':'+i,t:cl(o[0])+': '+cl(o[3]+(instinctTxt(o[2],o[4])?'. Also '+instinctTxt(o[2],o[4]):''))}))};
  if(m>=D.perk&&!L.perk7)return {q:'Pick a perk.',o:quirkPool(L).map(p=>({a:'pk:'+p,t:cl(INSP_PASSIVE[p][0])+': '+cl(INSP_PASSIVE[p][1]).slice(0,200)}))};
  for(const at of T7_STAT)if(m>=at&&!D.nudge.some(N=>N.at===at)&&!(L.mod6||{})[at])return {q:'Free stat pick: +'+T7_STATV+' to one of these.',o:STAT_ORD.map(n=>({a:'st:'+at+':'+n,t:cl(STAT_NAME6[n])+': '+cl(STAT6_TIP[n]).slice(0,160)}))};
  if(fr<1)return null;const o=[],tr=L.tree||{},ids=D.talents.map(t=>t[0]).concat(...Object.values(D.ups).map(U=>U.map(u=>u[0])));
  for(const id of ids){const n=t7Node(k,id),r=tr[id]||0;if(!n||r>=n.max||!treeCan(k,L,id))continue;o.push({a:'tal:'+id,r,t:`${cl(n.name)} (${r} of ${n.max} points${n.up?', upgrades '+skn(k,n.up):''}): ${cl(t7Txt(k,id,r))}`.slice(0,330)});}
  o.sort((a,b)=>(b.r>0)-(a.r>0));const marks=[...new Set([...T7_TIERS,...D.skills.map(s=>s.at),D.ult.at,D.perk,...T7_STAT])].filter(x=>x>m).sort((a,b)=>a-b)[0];
  if(m<T7_BAR&&marks){const w=[];if(T7_TIERS.includes(marks))w.push('a new row of talents');if(D.skills.some(s=>s.at===marks))w.push('a new skill');if(D.ult.at===marks)w.push('the ultimate');if(D.perk===marks)w.push('a perk');if(D.nudge.some(n=>n.at===marks))w.push('an instinct');else if(T7_STAT.includes(marks))w.push('+'+T7_STATV+' to a stat');o.unshift({a:'bar:'+marks,t:`The mastery bar (${m} of ${T7_BAR}). ${marks-m} more point${marks-m>1?'s':''} opens ${w.join(' and ')}. Every point there also gives a little life and energy.`});}
  return o.length?{q:`${fr} talent point${fr>1?'s':''} to spend. What do they go into?`,free:fr,o}:null;}
 function pick(k,a){const L=H(k),[w,x,y]=a.split(':');if(L.plan7)return false;let ok=false;
  if(w==='tal')while(talFree(L)>0&&treeAdd(k,L,x))ok=true;else if(w==='bar')while(talFree(L)>0&&(L.mast||0)<+x&&tree6Bar(k,L,1))ok=true;
  else if(w==='sk'){(L.ab6=L.ab6||{})[x]=y;ok=true;}else if(w==='nud'){(L.nud7=L.nud7||{})[x]=+y;ok=true;}else if(w==='pk'){L.perk7=x;ok=true;}else if(w==='st'){(L.mod6=L.mod6||{})[x]=y;ok=true;}
  if(ok)persist();return ok;}
 const word=it=>{const D=gearDef(it);if(!D)return 'nothing';const T=gearTxt(it);return `${cl(gearName(it))}, Item Level ${itemLvl(it)}: ${T.stats.concat(T.procs).map(cl).join('. ')}`.slice(0,300);};
 /* what's in the bag for this slot, best first, and what's on now */
 function gear(k,sl){const s=SLOT(),G=gearSlot(s),E=gearOn(s,k),w=sl[0];const L=G.stash.map((it,i)=>({it,i})).filter(({it})=>(gearDef(it)||{}).s===w).sort((a,b)=>itemLvl(b.it)-itemLvl(a.it));
  return {now:E[sl]?word(E[sl]):'',lvl:E[sl]?itemLvl(E[sl]):0,o:L.slice(0,6).map(({it,i})=>({i,id:it.g+'.'+it.u,lvl:itemLvl(it),t:word(it)}))};}
 return {cl,own,name:k=>cl((heroDef(k)||{name:k}).name),next,pick,gear,free:k=>talFree(H(k)),slots:k=>gearSlotsOf(k).map(s=>[s[0],cl(s[1])]),wear:(k,sl,i)=>{const r=gearEquip(SLOT(),k,i,sl);if(r)persist();return r;},
  plans:k=>(T7_PRESET[k]||[]).map((p,i)=>({v:i+1,t:cl(p.n)+': '+cl(p.d)})),plan:(k,v)=>{t7SetPlan(k,H(k),v);persist();},power:()=>teamPower(SLOT(),SLOT().run.team),
  rivals:()=>rivalAll().filter(r=>!rivalWait(PL(),r.id)).map(r=>({id:r.id,n:r.n,real:!!r.x,rank:r.x?xRank(r):0,power:r.x?teamPower(r.slot,r.team):0,team:r.team.map(k=>cl(heroDef(k).name))})),
  duel:(who,rank,mode)=>beginPvp(mode||(Math.random()<.5?'flags':'loot'),rank||1,who,'any')};})();
