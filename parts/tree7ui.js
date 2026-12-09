/* 0.12.680 (Kyle) the tree-7 screen: 6 talent tiers (3 each) every 5 points, module sockets under them, the ultimate stack at 30 */
function showTree7(k,L,ov){tree6Css();const D=TREE7[k];let sel=null;ov.style.background='linear-gradient(180deg,#160b20,#07040b)';
  if(!document.getElementById('cc-tree7-css')){const st=document.createElement('style');st.id='cc-tree7-css';st.textContent=`
    #cc-tree .t7col{position:absolute;top:0;transform:translateX(-50%);width:66px;border-radius:8px;background:linear-gradient(180deg,#00000055,#00000077 85%,transparent);border:1px solid #2a1e14}
    #cc-tree .t7col.lock{background:linear-gradient(180deg,#00000099,#000000aa 85%,transparent)}
    #cc-tree .t7n{position:absolute;transform:translate(-50%,-50%);z-index:3}
    #cc-tree .t7n .tt{position:relative}
    #cc-tree .gd .tt.up{border-radius:5px;border-color:#a0623a;background:linear-gradient(160deg,#3a2216,#120a06)}
    #cc-tree .gd .tt.up.empty{opacity:.35}
    #cc-tree .gd .tt.ult{border-radius:6px;border-width:3px;border-color:#ff9a2a;width:calc(var(--ts,46px)*1.15);height:calc(var(--ts,46px)*1.15);font-size:20px}
    #cc-tree .gd .tt.skl{border-radius:6px;border-width:3px;border-color:#5a8ad8}
    #cc-tree .gd .tt.nud{border-radius:6px;border-color:#7ad8ff}
    #cc-tree .gd .tt.prk{border-radius:6px;border-color:#d89ad8}
    #cc-tree .gd .tt.sta{border-radius:6px;border-color:#a6d82e}
    #cc-tree .gd .tt.mod.lockm{filter:grayscale(.9) brightness(.5)}
    #cc-tree .gd .tt.mod.set{box-shadow:0 0 0 2px #120c08,inset 0 0 10px #000,0 0 12px #ffc04088}
    #cc-tree .t7stem{position:absolute;width:2px;background:#6b5438;transform:translateX(-50%);z-index:1}
    #cc-tree .t7lab{position:absolute;transform:translateX(-50%);font:700 9px Georgia,serif;color:#b89c78;white-space:nowrap;z-index:4;pointer-events:none;text-shadow:0 1px 0 #000}`;document.head.appendChild(st);}
  const onRs=()=>draw();window.addEventListener('resize',onRs);
  const close=()=>{ov.remove();window.removeEventListener('resize',onRs);showCamp();};
  const SKN=id=>ROBOT_SKILL[id]||{name:id,icon:'?'};
  const pickUp=(title,opts,cur,onPick,col)=>{const old=ov.querySelector('.t6pick');if(old)old.remove();const pk=document.createElement('div');pk.className='t6pick';
    pk.style.cssText=`position:fixed;z-index:9100;left:50%;top:12%;transform:translateX(-50%);background:#1a0f24;border:2px solid ${col||'#7ad8ff'};border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:5px;box-shadow:0 0 30px #000;width:min(460px,92vw);max-height:76vh;overflow-y:auto`;
    pk.innerHTML=`<div style="font-weight:800;color:#e8dff5;text-align:center">${title}</div>`+opts.map(o=>`<button class="cc-btn${cur===o.v?' go':''}" data-pk="${o.v}" style="text-align:left;font-size:12px;line-height:1.35"><b>${o.icon} ${esc(String(o.name).replace(/_/g,' '))}</b><br><span style="opacity:.8;font-weight:400">${o.desc}</span></button>`).join('')+`<div class="cc-sub" style="font-size:11px;text-align:center">Swapping or clearing refunds the points in its upgrades.</div><button class="cc-btn" data-pk="__clear">Clear</button><button class="cc-btn" data-pk="__x">Close</button>`;
    pk.querySelectorAll('[data-pk]').forEach(b=>b.onclick=()=>{const v=b.dataset.pk;pk.remove();if(v==='__x')return;onPick(v==='__clear'?null:v);persist();draw();});ov.appendChild(pk);};
  const draw=()=>{const tr=L.tree||{},fr=talFree(L),m=L.mast||0;const nm=(CHAR[k]||{}).name||k;const OW=ov.clientWidth||window.innerWidth;const sm=OW<700;const SS=heroStats(k,L,null);
    const rowH=sm?56:64;ov.style.setProperty('--ts',(sm?40:46)+'px');const X=p=>(p/T7_BAR*100).toFixed(2)+'%';const Y=r=>r*rowH+rowH/2;const NR=7;
    const tile=(id,cls,icon,rk,max,can,extra)=>`<div class="tt ${cls} ${rk?'got':''} ${max&&rk>=max?'full':''} ${can&&fr?'can':''} ${(!rk&&!can)?'off':''} ${sel===id?'sel':''}" data-n="${id}" ${extra||''}>${icon}${max?`<span class="trk">${rk}/${max}</span>`:''}</div>`;
    let h='';
    T7_TIERS.forEach((p,ti)=>{h+=`<div class="t7col${m<p?' lock':''}" style="left:${X(p)};height:${3*rowH}px"></div>`;});
    for(const t of D.talents){const [id,ti,name,icon,max]=t;const rk=tr[id]||0,can=rk<max&&treeCan(k,L,id);const row=D.talents.filter(q=>q[1]===ti).indexOf(t);h+=`<div class="t7n" style="left:${X(T7_TIERS[ti])};top:${Y(row)}px">${tile(id,'',icon,rk,max,can)}</div>`;}
    const mod=(at,row,cls,icon,lbl,attr,set)=>{const on=m>=at;return `<div class="t7n" style="left:${X(at)};top:${Y(row)}px"><div class="tt mod ${cls} ${set?'set':''} ${on?'':'lockm'}" ${attr} title="${esc(lbl)}">${on||set?icon:'🔒'}</div></div><div class="t7lab" style="left:${X(at)};top:${Y(row)+rowH*.42}px">${esc(lbl)}</div>`;};
    const ups=(sk,at,rows)=>{const U=sk&&D.ups[sk];rows.forEach((row,i)=>{const u=U&&U[i];if(u){const rk=tr[u[0]]||0,can=rk<u[3]&&treeCan(k,L,u[0]);h+=`<div class="t7n" style="left:${X(at)};top:${Y(row)}px">${tile(u[0],'up',u[2],rk,u[3],can)}</div>`;}else h+=`<div class="t7n" style="left:${X(at)};top:${Y(row)}px"><div class="tt up empty"></div></div>`;});};
    for(const S of D.skills){const v=(L.ab6||{})[S.at];h+=`<div class="t7stem" style="left:${X(S.at)};top:${Y(3)}px;height:${rowH*3}px"></div>`;ups(v,S.at,[3,4]);h+=mod(S.at,5,'skl',v?SKN(v).icon:'⚔',v?SKN(v).name.replace(/_/g,' '):'new skill',`data-sk="${S.at}"`,!!v);}
    for(const N of D.nudge){const v=(L.nud7||{})[N.at];h+=mod(N.at,6,'nud',v!=null?N.opts[v][1]:'🎚',v!=null?N.opts[v][0].replace(/_/g,' '):'behavior',`data-nud="${N.at}"`,v!=null);}
    {const v=L.perk7&&INSP_PASSIVE[L.perk7];h+=mod(D.perk,5,'prk','✦',v?v[0]:'perk','data-perk="1"',!!v);}
    for(const at of T7_STAT){if(D.nudge.some(N=>N.at===at))continue;const v=(L.mod6||{})[at];h+=mod(at,6,'sta',v||'＋',v?'+'+T7_STATV+' '+v:'+'+T7_STATV+' stat',`data-st="${at}"`,!!v);}
    {const u=(L.ab6||{})[D.ult.at];h+=`<div class="t7stem" style="left:${X(D.ult.at)};top:${Y(0)}px;height:${rowH*4}px"></div>`;ups(u,D.ult.at,[0,1,3,4]);h+=`<div class="t7n" style="left:${X(D.ult.at)};top:${Y(2)}px"><div class="tt mod ult ${u?'set':''} ${m>=D.ult.at?'':'lockm'}" data-ult="1" title="Ultimate">${u?SKN(u).icon:m>=D.ult.at?'ULT':'🔒'}</div></div><div class="t7lab" style="left:${X(D.ult.at)};top:${Y(2)+rowH*.5}px">${u?esc(SKN(u).name.replace(/_/g,' ')):'ultimate'}</div>`;}
    /* chains: a line between linked talents */
    let lines='';for(const t of D.talents){if(!t[5])continue;const a=D.talents.find(q=>q[0]===t[5]);const ra=D.talents.filter(q=>q[1]===a[1]).indexOf(a),rb=D.talents.filter(q=>q[1]===t[1]).indexOf(t);const on=(tr[a[0]]||0)>0;
      lines+=`<line x1="${T7_TIERS[a[1]]/T7_BAR*100}%" y1="${Y(ra)}" x2="${T7_TIERS[t[1]]/T7_BAR*100}%" y2="${Y(rb)}" stroke="${on?'#e8b850':'#6b5438'}" stroke-width="3"/>`;}
    const N=sel&&t7Node(k,sel);let info=`<div class="cc-sub" style="font-size:11.5px;text-align:center;padding:4px">Tap a talent or socket to read it.</div>`;
    if(N){const rk=tr[N.id]||0,why=rk>=N.max?'':treeCanWhy(k,L,N.id),cr=treeCanRemove(k,L,N.id);const req=N.req&&t7Node(k,N.req);
      info=`<div style="display:flex;gap:10px;align-items:flex-start"><div style="font-size:30px;line-height:1">${N.icon}</div><div style="flex:1;min-width:0">
        <div style="font-weight:800;color:#e8dff5">${esc(N.name.replace(/_/g,' '))} <span style="font:700 11px monospace;color:#9d8fb0">Rank ${rk}/${N.max}</span> <span class="cc-sub" style="font-size:10.5px">${N.up?SKN(N.up).name.replace(/_/g,' ')+' upgrade':'Tier '+(N.tier+1)}</span></div>
        <div style="font-size:12.5px;line-height:1.4;margin-top:2px">${treeHL(t7Txt(k,N.id,rk||1))}</div>
        ${req?`<div style="font-size:11px;color:#c9b8e0;margin-top:3px">➜ Needs: ${req.icon} ${esc(req.name.replace(/_/g,' '))} ${(tr[req.id]||0)?'✓':'(1 point)'}</div>`:''}
        ${why?`<div style="font-size:11px;color:#ff9ab8;margin-top:3px">⚠ ${esc(why)}</div>`:''}</div>
        <div style="display:flex;flex-direction:column;gap:4px"><button class="cc-btn go" data-add ${rk<N.max&&!why?'':'disabled'} style="min-width:46px;font-size:16px">+</button><button class="cc-btn" data-rm ${cr?'':'disabled'} style="min-width:46px;font-size:16px">−</button></div></div>`;}
    const sx=(ov.querySelector('.t6sc')||{}).scrollLeft||0;
    const lbl=[0,5,10,15,20,25,30].map(q=>`<span class="gdnum${m>=q?' on':''}" style="left:${X(q)}">${q}</span>`).join('')+[5,10,15,20,25,30].map(q=>`<div class="t6tick" style="left:${X(q)}"></div>`).join('');
    ov.innerHTML=`<div class="tsc gd" style="position:absolute;inset:0;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;color:#e8dff5;display:flex;flex-direction:column">
      <div class="gdhead">
        <div class="gdplate" style="flex:1;min-width:0;text-align:left"><b style="font-size:${sm?14:17}px">${esc(nm)}</b> <span class="gdsub">Mastery ${m}/${T7_BAR} · LV ${L.lvl||1}</span></div>
        <div class="gdplate gdpts">Points Available: <b>${fr}</b></div>
        <button class="cc-btn gdbtn" data-treset ${treeSpent(L)?'':'disabled'}>Undo Points</button>
        <button class="cc-btn go gdx" data-tclose title="Close">✕</button></div>
      <div class="gdframe">
        <div class="gdleft"><div class="gdport"></div>
          <div class="gdstats">${STATS6.map((n,i)=>{const b=SS.base[i],t=SS.tot[n];return `<span title="${esc(STAT6_TIP[n])}">${n}<b style="color:${t>b?'#a6ff2e':'#e8dff5'}">${Math.round(t*10)/10}</b></span>`;}).join('')}</div></div>
        <div class="t6sc" style="flex:1;min-width:0;overflow-x:auto;-webkit-overflow-scrolling:touch;position:relative"><div style="min-width:${sm?760:820}px;position:relative;padding:10px 56px 0">
          <div style="position:relative;height:${NR*rowH}px"><svg style="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:2">${lines}</svg>${h}</div>
          <div class="gdbarrow" style="padding:14px 0 34px"><div class="gdpm l" style="top:4px"><button class="cc-btn go" data-bp ${fr&&m<T7_BAR?'':'disabled'}>+</button><button class="cc-btn" data-bm ${m>0?'':'disabled'}>−</button></div>
            <div class="t6bar"><div class="t6fill" style="width:${m/T7_BAR*100}%"></div>${lbl}</div>
            <div class="gdpm r" style="top:4px"><button class="cc-btn go" data-bp ${fr&&m<T7_BAR?'':'disabled'}>+</button><button class="cc-btn" data-bm ${m>0?'':'disabled'}>−</button></div></div>
        </div></div></div>
      <div style="flex:1"></div><div class="gdinfo">${info}</div></div>`;
    {const pc=ov.querySelector('.gdport');if(pc){try{const B=pc.getBoundingClientRect();pc.appendChild(idlePortrait(k,Math.max(40,Math.round(B.width-8)),Math.max(40,Math.round(B.height-6))));}catch(e){}}}
    {const sv0=ov.querySelector('.tsc'),fr0=ov.querySelector('.gdframe'),inf=ov.querySelector('.gdinfo'),hd=ov.querySelector('.gdhead');if(sv0&&fr0){fr0.style.zoom='';const room=sv0.clientHeight-(hd?hd.offsetHeight:0)-(inf?inf.offsetHeight:0)-6,h0=fr0.offsetHeight;if(h0>room&&room>100)fr0.style.zoom=String(Math.max(.5,room/h0));}}
    const scE=ov.querySelector('.t6sc');if(scE)scE.scrollLeft=sx;
    ov.querySelectorAll('[data-n]').forEach(e=>{e.onclick=()=>{const id=e.dataset.n;if(sel===id){if(treeAdd(k,L,id)){sfx('level');persist();}}sel=id;draw();};e.oncontextmenu=ev=>{ev.preventDefault();sel=e.dataset.n;if(treeRemove(k,L,sel))persist();draw();};});
    const clearUps=sk=>{if(!sk||!D.ups[sk])return;for(const u of D.ups[sk])delete (L.tree||{})[u[0]];};
    ov.querySelectorAll('[data-sk]').forEach(e=>e.onclick=()=>{const at=+e.dataset.sk;if(m<at)return;const S=D.skills.find(q=>q.at===at);
      pickUp(`New skill (at ${at}): pick one of ${S.opts.length}`,S.opts.map(v=>({v,icon:SKN(v).icon,name:SKN(v).name,desc:treeHL(String(ABIL_DESC[v]||''))})),(L.ab6||{})[at],v=>{L.ab6=L.ab6||{};clearUps(L.ab6[at]);if(v)L.ab6[at]=v;else delete L.ab6[at];});});
    {const e=ov.querySelector('[data-ult]');if(e)e.onclick=()=>{if(m<D.ult.at)return;pickUp('Ultimate: pick one',D.ult.opts.map(v=>({v,icon:SKN(v).icon,name:SKN(v).name,desc:treeHL(String(ABIL_DESC[v]||''))})),(L.ab6||{})[D.ult.at],v=>{L.ab6=L.ab6||{};clearUps(L.ab6[D.ult.at]);if(v)L.ab6[D.ult.at]=v;else delete L.ab6[D.ult.at];},'#ff9a2a');};}
    ov.querySelectorAll('[data-nud]').forEach(e=>e.onclick=()=>{const at=+e.dataset.nud;if(m<at)return;const N=D.nudge.find(q=>q.at===at);pickUp('Behavior: pick one',N.opts.map((o,i)=>({v:String(i),icon:o[1],name:o[0],desc:esc(o[3])})),String((L.nud7||{})[at]),v=>{L.nud7=L.nud7||{};if(v!=null)L.nud7[at]=+v;else delete L.nud7[at];},'#7ad8ff');});
    {const e=ov.querySelector('[data-perk]');if(e)e.onclick=()=>{if(m<D.perk)return;pickUp('Perk: pick one',quirkPool(L).map(p=>({v:p,icon:'✦',name:INSP_PASSIVE[p][0],desc:esc(INSP_PASSIVE[p][1]).slice(0,240)})),L.perk7,v=>{L.perk7=v||null;},'#d89ad8');};}
    ov.querySelectorAll('[data-st]').forEach(e=>e.onclick=()=>{const at=+e.dataset.st;if(m<at)return;pickUp(`+${T7_STATV} stat (at ${at})`,STATS6.map(n=>({v:n,icon:'＋',name:n,desc:esc(STAT6_TIP[n]||'')})),(L.mod6||{})[at],v=>{L.mod6=L.mod6||{};if(v)L.mod6[at]=v;else delete L.mod6[at];},'#a6d82e');});
    ov.querySelectorAll('[data-bp]').forEach(bp=>bp.onclick=()=>{if(tree6Bar(k,L,1)){sfx('level');persist();}draw();});
    ov.querySelectorAll('[data-bm]').forEach(bm=>bm.onclick=()=>{if(tree6Bar(k,L,-1))persist();draw();});
    const ad=ov.querySelector('[data-add]');if(ad)ad.onclick=()=>{if(treeAdd(k,L,sel)){sfx('level');persist();}draw();};
    const rm=ov.querySelector('[data-rm]');if(rm)rm.onclick=()=>{if(treeRemove(k,L,sel))persist();draw();};
    ov.querySelector('[data-treset]').onclick=()=>{treeReset(L);persist();draw();};
    ov.querySelector('[data-tclose]').onclick=close;};
  ov.onclick=e=>{if(e.target===ov)close();};ovHost().appendChild(ov);draw();}
