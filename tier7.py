import json,re
# hero: (prefix, row0 [name,icon,pts,eff,txt], row1, row2)
N={
'teeg':['tg',['Made_Man','💼',3,{'m':{'rangedDmg':3,'luck':2}},'Pistol +{3}% damage and +{2} Luck.'],['Hot_Chop','🔥',3,{'ab':'thechop','add':{'dur':.25}},'Hit \'Em With The Chop fires +{0.25}s longer.'],['Trick_Bounce','🎱',1,{'ab':'noeffort','add':{'passes':1}},'No_Effort bullets pass through +{1} more zombie.']],
'eng':['en',['Union_Rules','📋',3,{'m':{'enMax':5,'cdr':2}},'+{5} max energy and {2}% shorter cooldowns.'],['Extra_Mount','🔩',1,{'ab':'attach','add':{'charges':1}},'Attach_Turret +{1} charge.'],['Big_Charge','💣',3,{'ab':'satchel','add':{'r':3}},'Satchel_Charge blasts +{9}px wider.']],
'seekyle':['ks',['Short_Order','🍳',3,{'m':{'heal':4,'enRegen':.15}},'Heals +{4}% stronger and +{0.15} energy a second.'],['Zoomies','🐺',3,{'ab':'wolfout','add':{'spd':6}},'Wolf Out runs +{6} faster.'],['Bass_Drop','🔊',3,{'ab':'beatbox','add':{'drop':1}},'Drop_the_Beat drops +{1} more beat.']],
'broodbot':['bb',['Hive_Armor','🛡️',3,{'m':{'rangedSpd':3,'kbRes':3}},'Rivets fire +{3}% faster and +{3}% knockback resistance.'],['Big_Clutch','🕷️',1,{'ab':'spiderbot','add':{'cap':1}},'+{1} more Spider_Bot out at once.'],['Short_Fuse','⏱️',3,{'ab':'detonate','mul':{'cd':-.06}},'Chain_Detonation comes back {6}% sooner.']],
'jp':['jp',['Sniper_Nest','🪺',3,{'m':{'rangedDmg':3,'critMul':4}},'Rifle +{3}% damage, and crits hit +{4}% harder.'],['Through_And_Through','🎯',1,{'ab':'noscope','add':{'pierce':1}},'No_Scope pierces +{1} more zombie.'],['Big_Net','🎣',3,{'ab':'trash','add':{'max':1}},'Trawl_Line drags +{1} more zombie.']],
'edward':['ed',['Overtime_Grit','⏰',3,{'m':{'meleeDmg':3,'kbRes':3}},'Toolbox swings +{3}% damage and +{3}% knockback resistance.'],['Dented_Box','🧰',3,{'ab':'toolbox','add':{'stun':.2}},'Toolbox_Toss stuns +{0.2}s longer.'],['Nail_Field','📌',3,{'ab':'nails','add':{'field':1}},'Nail_Strip lays +{1} more nails.']],
'cheez':['cz',['Ronin_Path','🗡️',3,{'m':{'critMul':4,'meleeSpd':3}},'Crits hit +{4}% harder and he swings +{3}% faster.'],['Long_Draw','🌙',3,{'ab':'iai','add':{'range':15}},'Iaijutsu reaches +{45}px further.'],['Round_On_Me','🍶',3,{'ab':'sake','add':{'share':1}},'Sake_Break shares with +{1} more friend.']],
'druid':['dr',['Fey_Grace','🧚',3,{'m':{'heal':4,'dodge':1}},'Heals +{4}% stronger and +{1}% dodge.'],['Mending_Touch','🌿',3,{'ab':'mend','add':{'heal':.01}},'Mend heals +{1}% more.'],['Long_Thorns','🌵',3,{'ab':'thorns','add':{'dur':.2}},'Thorn Wave rolls +{0.2}s longer.']],
'chibi':['tw',['Riptide_Rush','🌊',3,{'m':{'move':2,'lifesteal':1}},'+{2}% move speed and +{1}% lifesteal.'],['Crashing_Dash','💥',3,{'ab':'dash','add':{'kb':6}},'Wave Dash shoves +{6} harder.'],['Cheap_Clone','🎭',3,{'ab':'clone','mul':{'en':-.06}},'Shadow_Clone costs {6}% less energy.']],
'knight':['kn',['Blood_Plate','🩸',3,{'m':{'armor':.5,'lifesteal':1}},'+{0.5} armor and +{1}% lifesteal.'],['Long_Charge','🐎',3,{'ab':'charge','add':{'dist':10}},'Crimson_Charge runs +{30}px further.'],['Bell_Ringer','🔔',3,{'ab':'bash','add':{'stun':.25}},'Shield_Bash stuns +{0.25}s longer.']],
'soldier':['so',['Marksman','🎖️',3,{'m':{'rangedSpd':3,'acc':2}},'Fires +{3}% faster and +{2} accuracy.'],['Big_Frag','💣',3,{'ab':'frag','mul':{'r':.08}},'Frag_Grenade blasts {8}% wider.'],['Long_Burst','🔫',3,{'ab':'suppress','add':{'n':2}},'Covering_Fire shoots +{2} more rounds.']],
'lumberjack':['lj',['Mountain_Man','⛰️',3,{'m':{'meleeDmg':3,'stagRes':3}},'Axe +{3}% damage, and staggers against him are {3}% weaker.'],['Wide_Whirl','🌪️',3,{'ab':'whirl','add':{'depth':1}},'Whirl_Wind reaches +{1} more lane width.'],['Long_Chop','🪓',3,{'ab':'chop','add':{'dist':10}},'Ground_Chop\'s shockwave runs +{30}px further.']],
'archer':['ar',['Hawkeye','🦅',3,{'m':{'crit':1,'acc':2}},'+{1}% crit and +{2} accuracy.'],['Third_Arrow','🏹',1,{'ab':'rapid','add':{'shots':1}},'One Nocked, Two in Hand fires +{1} more arrow.'],['Nailed_Down','📍',3,{'ab':'pin','add':{'root':.25}},'Pinning_Shot holds +{0.25}s longer.']],
'falconer':['fa',['Wind_Rider','🌬️',3,{'m':{'dodge':1,'rangedDmg':3}},'+{1}% dodge and crossbow +{3}% damage.'],['Hunting_Mark','🎯',3,{'ab':'talon','add':{'mark':.03}},'Talon\'s mark makes zombies take +{3}% more damage.'],['Skewer','🗡️',3,{'ab':'pbolt','add':{'pierce':1}},'Piercing_Bolt goes through +{1} more zombie.']],
'gambler':['gb',['All_In','🎰',3,{'m':{'luck':2,'critMul':4}},'+{2} Luck, and crits hit +{4}% harder.'],['Jackpot_Reels','💰',3,{'ab':'slots','face':1},'One-Armed_Bandit dice +{1} side.'],['Double_Down','🪙',3,{'ab':'coinflip','add':{'mul':.1}},'Double_or_Nothing pays +{0.1}x more on heads.']],
'painter':['pa',['Masterwork','🖼️',3,{'m':{'enRegen':.15,'cdr':2}},'+{0.15} energy a second and {2}% shorter cooldowns.'],['True_Likeness','🪞',3,{'ab':'paintally','add':{'mirror':.03}},'Living_Portrait copies +{3}% more.'],['Big_Snappy','🐊',3,{'ab':'snappy','add':{'hp':4}},'Snappy has +{4} more life.']],
'flannel':['fl',['Old_Timer','🎩',3,{'m':{'rangedDmg':3,'kbRes':3}},'Rifle +{3}% damage and +{3}% knockback resistance.'],['Steady_Hands','🎯',3,{'ab':'aimed','add':{'dexPct':.1}},'Aimed Shot adds +{10}% more of his Dexterity.'],['Big_Shove','💣',3,{'ab':'trip','add':{'kb':10}},'Proximity_Bomb shoves +{10} harder.']],
'alchemist':['al',['Philosopher','📜',3,{'m':{'heal':4,'cdr':2}},'Heals +{4}% stronger and {2}% shorter cooldowns.'],['Volatile_Mix','⚗️',3,{'ab':'flask','add':{'pw':.05}},'Volatile_Flask +{5}% stronger.'],['Thick_Mist','🌫️',3,{'ab':'panacea','mul':{'r':.1}},'Panacea_Mist {10}% wider.']],
'cultist':['cu',['Elder_Blood','🩸',3,{'m':{'lifesteal':1,'enMax':5}},'+{1}% lifesteal and +{5} max energy.'],['Deep_Drain','🔗',3,{'ab':'syphon','add':{'pct':.005}},'Life_Tether drains +{0.5}% more.'],['Writhing_Mass','🐙',1,{'ab':'tentacle','add':{'cap':1}},'+{1} more tentacle out at once.']],
'shoshi':['sh',['Fiber_Optic','💡',3,{'m':{'cdr':2,'move':2}},'{2}% shorter cooldowns and +{2}% move speed.'],['Priority_Ticket','🎫',3,{'ab':'trial','add':{'cut':.01}},'Tech_Support cuts cooldowns +{1}% more.'],['Hard_Reset','🔌',3,{'ab':'reboot','add':{'heal':.02}},'Turn_It_Off_And_On_Again heals +{2}% more.']],
'bub':['bu',['Bottomless_Pit','🕳️',3,{'m':{'meleeDmg':3,'lifesteal':1}},'Arm swings +{3}% damage and +{1}% lifesteal.'],['Gorge','🍖',3,{'ab':'gravebite','add':{'ls':.05}},'Grave_Bite heals +{5}% more of the damage.'],['Seventh_Round','🔫',1,{'ab':'fanhammer','add':{'shots':1}},'Fan_The_Hammer fires +{1} more round.']],
}
src='/home/claude/pod2/crawl_src.js';s=open(src).read()
L=s.split('\n');end=next(i for i,l in enumerate(L) if l.startswith('const FB7='))
cnt=0
for h,(px,*rows) in N.items():
  last=(f"[\"{px}18\",",f"['{px}18',")
  idx=[i for i in range(end) if L[i].lstrip().startswith(last)]
  assert len(idx)==1,(h,idx)
  i=idx[0];line=L[i].rstrip()
  # last talent line ends with ]], (closes talents array). Remove one ']' and append new entries.
  assert re.search(r"\]\],?\s*$",line),line[-40:]
  base=re.sub(r"\],?\s*$","",line)  # drop the array-closing bracket
  new=[]
  for r,(nm,ic,pts,eff,txt) in enumerate(rows):
    new.append(json.dumps([f'{px}{19+r}',6,nm,ic,pts,'',eff,txt],ensure_ascii=False,separators=(',',':')))
  ind=re.match(r"\s*",L[i]).group(0)
  L[i]=base+',\n'+',\n'.join(ind+x for x in new)+'],   /* 0.12.799 (Kyle): a 7th tier of talents at 35 mastery */'
  cnt+=1
s='\n'.join(L)
s=s.replace("const T7_TIERS=[0,5,10,15,20,25],T7_BAR=30,T7_STAT=[5,15,20,30],T7_STATV=5;","const T7_TIERS=[0,5,10,15,20,25,35],T7_BAR=35,T7_STAT=[5,15,20,30,35],T7_STATV=5;   /* 0.12.799 (Kyle): mastery bar to 35, a 7th talent tier and one more +5 stat */")
open(src,'w').write(s);print('added',cnt)
