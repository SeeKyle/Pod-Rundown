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
  /* The_Gambler: his bonuses live in his tree now (0.12.750) */
  /* The_Painter: her bonuses live in her tree now (0.12.753) */
  /* Flannel_Man: his bonuses live in his tree now (0.12.735) */
  /* Undead_Alchemist: her bonuses live in the tree now (0.12.754) */
  /* Void_Cultist: his bonuses live in the tree now (0.12.754) */
  /* Shoshi: his bonuses live in his tree now (0.12.734) */
  /* Bub: his bonuses live in the tree now (0.12.754) */
};
for(const D of Object.values(TREE7))for(const t of D.talents||[])if(FB7[t[0]])t[8]=FB7[t[0]];
/* skill upgrades: maxing the first upgrade of each skill gives a little extra that fits the skill */
for(const [k,D] of Object.entries(TREE7)){if(k==='robot')continue;for(const [sk,L] of Object.entries(D.ups||{})){const S=SK7[sk];if(!S||!L[0])continue;const u=L[0];if(u[6])continue;
  const fb=S.ult?[{sk,add:{cdm:-.1}},S.name+' cooldown 10% shorter.']:S.kind==='zone'?[{sk,add:{T:2}},'It lingers 2s longer.']:S.kind==='summon'?[{sk,add:{count:1}},'1 more shows up.']:S.kind==='buff'?[{sk,add:{T:2}},'It lasts 2s longer.']:S.kind==='mark'?[{sk,add:{amp:.1}},'Marked zombies take 10% more.']:S.kind==='line'?[{sk,add:{len:40}},'It reaches 40px further.']:S.kind==='blast'?[{sk,add:{stun:.5}},'It stuns 0.5s longer.']:S.kind==='revive'?[{sk,add:{pct:.1}},'They come back with 10% more life.']:null;
  if(fb)u[6]=fb;}}
