/* 0.12.701 (Kyle) FULL-POINT BONUSES for the tree-7 heroes, like Warhound's: max out the talent and this kicks in too. [fx, text] */
const FB7={
  /* Tee_Grizzle: his bonuses live in his tree now (0.12.711) */
  /* Engineer: his bonuses live in his tree now */
  /* K-Swiss: his bonuses live in his tree now */
  /* Brood_Bot: his bonuses live in his tree now (0.12.712) */
  /* JP: his bonuses live in his tree now (0.12.713) */
  /* Edward: his bonuses live in his tree now (0.12.714) */
  /* Cheez: his bonuses live in his tree now (0.12.715) */
  /* Druid: her bonuses live in her tree now (0.12.716) */
  /* Tide_Warrior: his bonuses live in his tree now (0.12.717) */
  /* Knight: his bonuses live in his tree now (0.12.718) */
  /* Soldier: his bonuses live in his tree now (0.12.732) */
  /* Lumber_Jack: his bonuses live in his tree now */
  /* Yumi_Archer: her bonuses live in her tree now (0.12.733) */
  /* Falconer: his bonuses live in his tree now (0.12.748) */
  /* The_Gambler */ gb1:[{m:{critMul:15}},'Crits +15% harder.'],gb2:[{m:{dodge:5}},'+5% dodge.'],gb5:[{ab:'slots',face:2},'One-Armed_Bandit dice +2 sides.'],gb8:[{m:{crit:3}},'+3% crit.'],gb9:[{ab:'slots',mul:{r:.15}},'One-Armed_Bandit 15% wider.'],gb13:[{ab:'coinflip',face:2},'Double_or_Nothing dice +2 sides.'],gb18:[{m:{crit:5}},'+5% crit.'],
  /* The_Painter */ pa1:[{m:{critMul:15}},'Crits +15% harder.'],pa2:[{ab:'paintally',add:{slow:.1}},'Living_Portrait slows 10% more.'],pa5:[{ab:'snappy',add:{heal:.1}},'Snappy heals 10% more.'],pa8:[{ab:'snappy',add:{every:-.25}},'Snappy bites 0.25s faster.'],pa9:[{ab:'paintally',mul:{cd:-.15}},'Living_Portrait cooldown 15% shorter.'],pa14:[{ab:'snappy',add:{hp:10}},'Snappy +10 life.'],pa18:[{ab:'paintally',add:{dur:2}},'Living_Portrait lasts 2s longer.'],
  /* Flannel_Man: his bonuses live in his tree now (0.12.735) */
  /* Undead_Alchemist */ al1:[{ab:'flask',mul:{cd:-.15}},'Volatile_Flask cooldown 15% shorter.'],al5:[{ab:'panacea',mul:{cd:-.15}},'Panacea_Mist cooldown 15% shorter.'],al8:[{ab:'panacea',mul:{r:.15}},'Panacea_Mist 15% wider.'],al9:[{m:{enRegen:.25}},'+0.25 energy a second.'],al14:[{ab:'flask',mul:{r:.2}},'Volatile_Flask 20% wider.'],al15:[{ab:'brew',mul:{cd:-.15}},'Rapid_Brew cooldown 15% shorter.'],al18:[{ab:'transmute',add:{stun:1}},'Transmute stuns 1s longer.'],
  /* Void_Cultist */ cu1:[{m:{critMul:15}},'Crits +15% harder.'],cu5:[{ab:'syphon',add:{dur:1}},'Life_Tether lasts 1s longer.'],cu8:[{ab:'tentacle',face:2},'Tentacle dice +2 sides.'],cu9:[{ab:'blade',add:{n:1}},'Ritual_Blade cuts 1 more time.'],cu11:[{ab:'syphon',add:{selfHeal:.15}},'Life_Tether heals him 15% more.'],cu14:[{ab:'tentacle',add:{cap:1}},'+1 tentacle at once.'],cu18:[{ab:'cthulhu',add:{fear:1}},'Call_of_Cthulhu scares 1s longer.'],
  /* Shoshi: his bonuses live in his tree now (0.12.734) */
  /* Bub */ bu1:[{m:{critMul:15}},'Crits +15% harder.'],bu5:[{ab:'fanhammer',face:2},'Fan_The_Hammer dice +2 sides.'],bu8:[{ab:'undying',add:{ch:.1}},'Undying_Appetite procs 10% more often.'],bu9:[{ab:'fanhammer',add:{shots:2}},'Fan_The_Hammer 2 more shots.'],bu14:[{ab:'gravebite',face:2},'Grave_Bite dice +2 sides.'],bu18:[{ab:'sugarskull',add:{mark:.1}},'Bucket_Of_Scraps marks for 10% more.'],bu15:[{m:{crit:5}},'+5% crit.']};
for(const D of Object.values(TREE7))for(const t of D.talents||[])if(FB7[t[0]])t[8]=FB7[t[0]];
/* skill upgrades: maxing the first upgrade of each skill gives a little extra that fits the skill */
for(const [k,D] of Object.entries(TREE7)){if(k==='robot')continue;for(const [sk,L] of Object.entries(D.ups||{})){const S=SK7[sk];if(!S||!L[0])continue;const u=L[0];if(u[6])continue;
  const fb=S.ult?[{sk,add:{cdm:-.1}},S.name+' cooldown 10% shorter.']:S.kind==='zone'?[{sk,add:{T:2}},'It lingers 2s longer.']:S.kind==='summon'?[{sk,add:{count:1}},'1 more shows up.']:S.kind==='buff'?[{sk,add:{T:2}},'It lasts 2s longer.']:S.kind==='mark'?[{sk,add:{amp:.1}},'Marked zombies take 10% more.']:S.kind==='line'?[{sk,add:{len:40}},'It reaches 40px further.']:S.kind==='blast'?[{sk,add:{stun:.5}},'It stuns 0.5s longer.']:S.kind==='revive'?[{sk,add:{pct:.1}},'They come back with 10% more life.']:null;
  if(fb)u[6]=fb;}}
