const ROBOT_SKILL={},TREE7={};const SKX={};eval(['parts/tree7b1.js','parts/tree7b2.js','parts/tree7b3.js','parts/tree7b4.js','parts/tree7b5.js','parts/tree7fb.js'].map(f=>require('fs').readFileSync('/home/claude/pod2/'+f,'utf8')).join('\n'));
const keys=f=>{const o=[];if(!f)return o;if(f.m)for(const k of Object.keys(f.m))o.push('m:'+k);if(f.ab){for(const k of Object.keys(f.add||{}))o.push(f.ab+'.'+k);for(const k of Object.keys(f.mul||{}))o.push(f.ab+'.'+k);if(f.face)o.push(f.ab+'.face');}return o;};
for(const [k,D] of Object.entries(TREE7)){const T=Object.fromEntries(D.talents.map(t=>[t[0],t]));
 for(const t of D.talents){const own=keys(t[6]),fb=keys(t[8]&&t[8][0]);for(const x of fb)if(own.includes(x))console.log(k,t[0],'full bonus repeats its own stat',x);
  if(t[5]){const p=T[t[5]];const pk=keys(p[6]).concat(keys(p[8]&&p[8][0]));for(const x of own.concat(fb))if(pk.includes(x))console.log(k,t[0],'<-',p[0],'chain repeats',x);}}}
