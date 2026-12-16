const d=JSON.parse(require('fs').readFileSync('/tmp/pt/out.json','utf8'));let bad=0;
const tags=t=>{const f=t[6]||{};const o=[];if(f.m)for(const k of Object.keys(f.m))o.push('m:'+k);if(f.ab)o.push('ab:'+f.ab);if(f.unlock)o.push('ab:'+f.unlock);return o;};
const keys=f=>{const o=[];if(!f)return o;if(f.m)for(const k of Object.keys(f.m))o.push('m:'+k);if(f.ab){for(const k of Object.keys(f.add||{}))o.push(f.ab+'.'+k);for(const k of Object.keys(f.mul||{}))o.push(f.ab+'.'+k);if(f.face)o.push(f.ab+'.face');}return o;};
for(const [k,V] of Object.entries(d)){if(k==='robot')continue;const D={talents:V.tal};const xo=t=>t[9]&&t[9].xor;
 for(let r=0;r<6;r++){const T=D.talents.filter(t=>t[1]===r);const seen={};for(const t of T)for(const g of tags(t)){if(seen[g]&&xo(t)!==seen[g]){console.log(k,'row'+r,g,seen[g],t[0]);bad++;}seen[g]=t[0];}}
 const T=Object.fromEntries(D.talents.map(t=>[t[0],t]));
 for(const t of D.talents){const own=keys(t[6]),fb=keys(t[8]&&t[8][0]);for(const x of fb)if(own.includes(x)){console.log(k,t[0],'FB repeats own',x);bad++;}
  if(t[5]){const p=T[t[5]];const pk=keys(p[6]).concat(keys(p[8]&&p[8][0]));for(const x of own.concat(fb))if(pk.includes(x)){console.log(k,t[0],'<-',p[0],'chain repeats',x);bad++;}}}
 const fbn=D.talents.filter(t=>t[8]).length;if(fbn<7||fbn>9)console.log(k,'full-point bonuses',fbn);}
console.log('problems',bad);
