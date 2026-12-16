# id: dict(eff=..., txt=..., pts=..., fb=..., req=..., xor=..., name=...)
A=lambda **k:k
S={
# ---- (0,0)
'so1':A(eff={'ab':'_ranged','add':{'clip':3},'m':{'acc':1}},txt='+{3} rounds in every mag and +{1} accuracy.'),
'ar1':A(eff={'m':{'rangedDmg':5,'acc':1}},txt='Bow +{5}% damage and +{1} accuracy.'),
'fa1':A(eff={'m':{'rangedDmg':5,'kb':2}},txt='Crossbow +{5}% damage, and bolts shove +{2} harder.'),
'gb1':A(eff={'m':{'rangedDmg':5,'luck':1}},txt='Thrown coins +{5}% damage and +{1} Luck.'),
'pa1':A(eff={'m':{'rangedDmg':5,'critMul':3}},txt='Paint shots +{5}% damage, and their crits hit +{3}% harder.'),
'fl1':A(eff={'m':{'rangedDmg':5,'crit':1}},txt='Rifle +{5}% damage and +{1}% crit.'),
'cu1':A(eff={'m':{'rangedDmg':5,'lifesteal':1}},txt='Void bolts +{5}% damage and +{1}% lifesteal.'),
'sh1':A(eff={'m':{'rangedDmg':5,'rangedSpd':2}},txt='Pistol +{5}% damage and fires +{2}% faster.'),
'bu1':A(eff={'m':{'rangedDmg':5,'dodge':1}},txt='Pistol +{5}% damage and +{1}% dodge.'),
'cz1':A(eff={'m':{'meleeDmg':5,'meleeSpd':2}},txt='Beam sword +{5}% damage and swings +{2}% faster.'),
'tw1':A(eff={'m':{'meleeDmg':5,'lifesteal':1}},txt='Tide blade +{5}% damage and +{1}% lifesteal.'),
# ---- (0,1)
'bb2':A(eff={'m':{'meleeDmg':3,'kb':2}},txt='Claw +{3}% damage and shoves +{2} harder.'),
'so2':A(eff={'m':{'meleeDmg':4,'crit':1}},txt='Rifle-butt hits +{4}% harder and +{1}% crit.'),
'pa2':A(eff={'ab':'paintally','mul':{'cd':-.05}},txt='Living_Portrait comes back {5}% sooner.'),
'dr2':A(eff={'ab':'thorns','add':{'poisonCh':.05}},txt='Thorn Wave +{5}% poison chance.'),
'kn2':A(name='Tower_Shield',eff={'ab':'oath','add':{'under':.02},'m':{'armor':.5}},txt='Blood_Oath kicks in +{2}% sooner (at more life), and the big shield gives +{0.5} armor.'),
'sh2':A(eff={'ab':'online','add':{'auraR':8},'m':{'armor':.5}},txt='Always_Online\'s aura reaches +{24}px further, and the laptop bag soaks hits: +{0.5} armor.'),
'gb2':A(eff={'ab':'slots','add':{'range':10}},txt='One-Armed_Bandit reaches +{30}px further.'),
'al2':A(name='Cheap_Mist',eff={'ab':'panacea','mul':{'en':-.06}},txt='Panacea_Mist costs {6}% less energy.'),
# ---- (0,2)
'jp3':A(eff={'m':{'acc':1,'critMul':3}},txt='+{1} accuracy, and crits hit +{3}% harder.'),
'cz3':A(eff={'m':{'crit':1,'meleeSpd':2}},txt='+{1}% crit and swings +{2}% faster.'),
'bb3':A(eff={'m':{'rangedDmg':4,'acc':1}},txt='Rivets +{4}% damage and +{1} accuracy.'),
'fa3':A(eff={'ab':'talon','add':{'acc':2},'m':{'armor':.5}},txt='Talon +{2} accuracy, and the bracer gives +{0.5} armor.'),
'pa3':A(eff={'ab':'splash','mul':{'r':.06},'m':{'armor':.5}},txt='Color_Splash {6}% wider, and the smock gives +{0.5} armor.'),
'fl3':A(eff={'ab':'trip','add':{'kb':5},'m':{'armor':.5}},txt='Proximity_Bomb shoves +{5} harder, and the layers give +{0.5} armor.'),
'al3':A(eff={'ab':'flask','add':{'r':2},'m':{'armor':.5}},txt='Volatile_Flask splashes +{6}px wider, and his embalmed hide gives +{0.5} armor.'),
'cu3':A(eff={'ab':'tentacle','add':{'reach':3},'m':{'armor':.5}},txt='Tentacles reach +{9}px further, and the robes give +{0.5} armor.'),
'bu3':A(eff={'ab':'gravebite','add':{'pull':.05},'m':{'armor':.5}},txt='Grave_Bite pulls +{5}% harder, and the grave dirt gives +{0.5} armor.'),
# ---- (1,x)
'al4':A(eff={'ab':'flask','mul':{'en':-.05}},txt='Volatile_Flask costs {5}% less energy.'),
'al5':A(eff={'ab':'panacea','add':{'r':4}},txt='Panacea_Mist reaches +{12}px wider.'),
'sh5':A(eff={'ab':'reboot','add':{'under':.02}},txt='Turn_It_Off_And_On_Again picks up friends under +{2}% more life.'),
'lj5':A(eff={'ab':'chop','add':{'kb':5}},txt='Ground_Chop shoves +{5} harder.'),
'gb5':A(eff={'ab':'slots','mul':{'en':-.05}},txt='One-Armed_Bandit costs {5}% less energy.'),
'bu5':A(eff={'ab':'gravebite','face':1},txt='Grave_Bite dice +{1} side.'),
'tw6':A(eff={'ab':'momentum','add':{'window':.5}},txt='Momentum stays up +{0.5}s longer between hits.'),
'fl6':A(eff={'ab':'trip','mul':{'en':-.06}},txt='Proximity_Bomb costs {6}% less energy.'),
# ---- (2,0)
'fl7':A(eff={'ab':'camp','add':{'cast':-.1}},txt='Set_Camp goes up {0.1}s faster.'),
'cz7':A(eff={'ab':'errfix','add':{'stun':.25}},txt='Error_Code_Fix stuns +{0.25}s longer.'),
'kn7':A(eff={'ab':'wall','mul':{'en':-.06}},txt='Shield_Wall costs {6}% less energy.'),
'so7':A(eff={'ab':'smokegren','add':{'miss':.03}},txt='Zombies in the smoke miss +{3}% more.'),
'lj7':A(eff={'ab':'leap','add':{'stun0':.2}},txt='Hatchet_Leap\'s landing stuns +{0.2}s longer.'),
'bu7':A(eff={'ab':'fanhammer','face':1},txt='Fan_The_Hammer dice +{1} side.'),
# ---- (2,1)
'tw8':A(eff={'ab':'dash','add':{'dmgMul':.05}},txt='Wave Dash hits +{5}% harder.'),
'kn8':A(eff={'ab':'charge','add':{'kb':5}},txt='Crimson_Charge shoves +{5} harder.'),
'fl8':A(eff={'ab':'aimed','mul':{'en':-.04}},txt='Aimed Shot costs {4}% less energy.'),
'sh8':A(eff={'ab':'reboot','add':{'r':5}},txt='Turn_It_Off_And_On_Again reaches +{15}px further.'),
'cu8':A(eff={'m':{'crit':1,'lifesteal':1}},txt='+{1}% crit and +{1}% lifesteal.'),
# ---- (2,2)
'cu9':A(eff={'ab':'profane','add':{'range':5}},txt='Profane_Restoration reaches +{15}px further.'),
'bu9':A(eff={'ab':'ofrenda','add':{'r':5}},txt='Ode_To_Joy reaches +{15}px wider.'),
'pa9':A(eff={'ab':'snappy','add':{'reach':2}},txt='Snappy bites from +{6}px further.'),
'sh9':A(eff={'ab':'trial','add':{'cut':.01}},txt='Tech_Support cuts cooldowns +{1}% more.'),
'kn9':A(eff={'ab':'oath','add':{'regen':.05}},txt='Blood_Oath heals +{5}% more over time.'),
# ---- (3,x)
'cz10':A(eff={'ab':'errfix','add':{'arm':1}},txt='Error_Code_Fix gives friends +{1} more armor.'),
'ar10':A(eff={'ab':'rain','mul':{'en':-.06}},txt='Arrow_Rain costs {6}% less energy.'),
'sh10':A(eff={'ab':'undo','add':{'min':.05}},txt='Ctrl_Z brings friends back with at least +{5}% more life.'),
'ks11':A(eff={'ab':'heartdad','add':{'under':.02}},txt='Heart_Warrior_Dad kicks in +{2}% sooner (at more life).'),
'fa11':A(eff={'ab':'talon','add':{'bleed':1}},txt='Talon\'s bleed +{1}.'),
'cu11':A(eff={'ab':'tentacle','add':{'steal':.02}},txt='Tentacles steal +{2}% more life.'),
'jp12':A(eff={'m':{'move':2,'luck':1}},txt='+{2}% move speed and +{1} Luck.'),
'kn12':A(eff={'m':{'critMul':3,'kbRes':2}},txt='Crits hit +{3}% harder and +{2}% knockback resistance.'),
'al12':A(eff={'ab':'brew','mul':{'cd':-.06}},txt='Rapid_Brew comes back {6}% sooner.'),
'sh12':A(eff={'m':{'acc':1,'cdr':1}},txt='+{1} accuracy and {1}% shorter cooldowns.'),
# ---- (4,x)
'cu13':A(eff={'ab':'cthulhu','add':{'size':.1}},txt='Cthulhu is {10}% bigger.'),
'so13':A(eff={'ab':'ammodrop','add':{'reload':.05}},txt='Ammo_Drop reloads +{5}% faster.'),
'lj13':A(eff={'ab':'rage','add':{'ls':.02}},txt='Timber_Rage lifesteal +{2}%.'),
'pa13':A(eff={'m':{'rangedSpd':4,'acc':1}},txt='Paint shots +{4}% faster and +{1} accuracy.'),
'sh13':A(eff={'m':{'rangedSpd':4,'enRegen':.1}},txt='Fires +{4}% faster and +{0.1} energy a second.'),
'dr14':A(eff={'ab':'cyclone','add':{'pull':2}},txt='Cyclone pulls +{2} harder.'),
'fl14':A(eff={'ab':'grit','add':{'under':.03}},txt='True_Grit kicks in +{3}% sooner (at more life).'),
'ed14':A(eff={'ab':'friend','add':{'spd':.03}},txt='Power_of_Friendship: friends attack +{3}% faster.'),
'ar14':A(eff={'ab':'blowgun','mul':{'en':-.08}},txt='Blow_Gun costs {8}% less energy.'),
'fa15':A(eff={'m':{'rangedSpd':4,'crit':1}},txt='Cranks +{4}% faster and +{1}% crit.'),
'lj15':A(eff={'ab':'leap','mul':{'en':-.06}},txt='Hatchet_Leap costs {6}% less energy.'),
'cu15':A(eff={'m':{'enRegen':.2,'enMax':3}},txt='+{0.2} energy a second and +{3} max energy.'),
# ---- (5,x)
'jp16':A(eff={'ab':'familia','add':{'shieldT':.5}},txt='Protect_the_Familia\'s shield lasts +{0.5}s longer.'),
'so16':A(eff={'ab':'ammodrop','add':{'dur':1}},txt='Ammo_Drop lasts +{1}s longer.'),
'ar16':A(eff={'ab':'pin','add':{'mark':1}},txt='Pinning_Shot\'s mark lasts +{1}s longer.'),
'al16':A(eff={'ab':'transmute','add':{'stun':.2}},txt='Transmute stuns +{0.2}s longer.'),
'cu16':A(eff={'ab':'cthulhu','add':{'fear':.2}},txt='Cthulhu\'s fear lasts +{0.2}s longer.'),
'bu16':A(eff={'ab':'sugarskull','add':{'markT':1}},txt='Bucket_Of_Scraps\' mark lasts +{1}s longer.'),
'kn16':A(eff={'m':{'enRegen':.25,'kbRes':2}},txt='+{0.25} energy a second and +{2}% knockback resistance.'),
'fl16':A(eff={'m':{'enRegen':.2,'rangedSpd':2}},txt='+{0.2} energy a second and +{2}% faster shots.'),
'sh16':A(eff={'m':{'enRegen':.2,'luck':1}},txt='+{0.2} energy a second and +{1} Luck.'),
'ed17':A(eff={'ab':'friend','add':{'ally':.03}},txt='Power_of_Friendship gives friends +{3}% more.'),
'kn17':A(eff={'ab':'kleap','add':{'max':15}},txt='Leap_Strike reaches +{45}px further.'),
'fl17':A(eff={'ab':'grit','mul':{'en':-.06}},txt='True_Grit costs {6}% less energy.'),
'sh17':A(eff={'ab':'dad','add':{'shield':.03}},txt='Dad_Mode\'s shield +{3}% bigger.'),
'lj17':A(eff={'m':{'move':3,'kbRes':2}},txt='+{3}% move speed and +{2}% knockback resistance.'),
'gb18':A(eff={'ab':'coinflip','add':{'range':10}},txt='Double_or_Nothing reaches +{30}px further.'),
'fa18':A(eff={'m':{'acc':2,'dodge':1}},txt='+{2} accuracy and +{1}% dodge.'),
'kn18':A(eff={'ab':'bash','add':{'reach':2}},txt='Shield_Bash reaches +{6}px further.'),
'ar18':A(eff={'m':{'enRegen':.2,'acc':1}},txt='+{0.2} energy a second and +{1} accuracy.'),
'bu18':A(eff={'m':{'enRegen':.2,'meleeSpd':2}},txt='+{0.2} energy a second and swings +{2}% faster.'),
}
# ---- BRANCHES: (parent, C1 existing child, C2 converted) -> C2 spec. Pick one of C1/C2.
B={
'teeg':('tg10','tg13','tg15',A(name='Gunslinger',icon='🤠',pts=5,eff={'ab':'pistolplay','add':{'crit':.02}},txt='Pistol_Play rounds +{2}% crit.',fb=[{'ab':'pistolplay','add':{'acc':12}},'Dead-eye slide: Pistol_Play loses its accuracy penalty.'])),
'eng':('en4','en7','en9',A(name='Shaped_Charge',icon='🧨',pts=3,eff={'ab':'satchel','add':{'kb':15}},txt='Satchel_Charge blasts zombies +{15} further.',fb=[{'ab':'satchel','mul':{'cd':-.2}},'Demolition crew: Satchel_Charge comes back 20% sooner.'])),
'seekyle':('ks10','ks13','ks14',A(name='Group_Hug',icon='🤗',pts=5,eff={'ab':'together','add':{'rx':5}},txt='Everyone, Come Together pulls friends from +{15}px further.',fb=[{'ab':'together','add':{'max':1}},'Plus-one: one more friend counts.'])),
'broodbot':('bb5','bb8','bb7',A(name='Shock_Web',icon='⚡',pts=5,eff={'ab':'wireweb','add':{'slowT':.5}},txt='Wire_Web holds +{0.5}s longer.',fb=[{'ab':'wireweb','mul':{'r':.3}},'Big web: Wire_Web is 30% wider.'])),
'jp':('jp4','jp7','jp8',A(name='Hotbox',icon='💨',pts=5,eff={'ab':'toke','add':{'dur':.5}},txt='Toke_Break lasts +{0.5}s longer.',fb=[{'ab':'toke','add':{'high':10}},'Hotbox: the high lasts 10s longer.'])),
'edward':('ed4','ed7','ed8',A(name='Big_Mouth',icon='📣',pts=5,eff={'ab':'chutz','add':{'r':5}},txt='Chutzpah reaches +{15}px further.',fb=[{'ab':'chutz','add':{'max':2}},'Loud and proud: Chutzpah counts 2 more hits.'])),
'cheez':('cz4','cz7','cz8',A(name='Rollback',icon='⏪',pts=5,eff={'ab':'errfix','add':{'r':10}},txt='Error_Code_Fix reaches +{30}px further.',fb=[{'ab':'errfix','mul':{'cd':-.2}},'Hot patch: Error_Code_Fix comes back 20% sooner.'])),
'druid':('dr4','dr7','dr8',A(name='Wild_Bloom',icon='🌺',pts=5,eff={'ab':'bloom','add':{'under':.03}},txt='Rejuvenating Bloom picks up friends under +{3}% more life.',fb=[{'ab':'bloom','mul':{'cd':-.2}},'Spring fever: Rejuvenating Bloom comes back 20% sooner.'])),
'chibi':('tw4','tw7','tw8',A(name='Quick_Poultice',icon='🩹',pts=5,eff={'ab':'poultice','add':{'under':.03}},txt='Poultice picks up friends under +{3}% more life.',fb=[{'ab':'poultice','mul':{'cd':-.2}},'Field medic: Poultice comes back 20% sooner.'])),
'knight':('kn4','kn7','kn8',A(name='Phalanx',icon='🛡️',pts=5,eff={'ab':'wall','add':{'r':4}},txt='Shield_Wall covers +{12}px wider.',fb=[{'ab':'wall','add':{'dur':1}},'Hold the line: Shield_Wall lasts 1s longer.'])),
'soldier':('so4','so7','so8',A(name='Smoke_Screen',icon='🌫️',pts=3,eff={'ab':'smokegren','add':{'stealth':.05}},txt='Friends in the smoke are +{5}% harder to see.',fb=[{'ab':'smokegren','mul':{'r':.25}},'Big smoke: the cloud is 25% wider.'])),
'lumberjack':('lj4','lj7','lj8',A(name='Crash_Landing',icon='💥',pts=5,eff={'ab':'leap','add':{'r':2}},txt='Hatchet_Leap lands +{6}px wider.',fb=[{'ab':'leap','add':{'stun1':.4}},'Shockwave: everything around the landing is stunned 0.4s longer.'])),
'archer':('ar4','ar7','ar8',A(name='Wide_Rain',icon='🌧️',pts=5,eff={'ab':'rain','add':{'spread':4}},txt='Arrow_Rain spreads +{12}px wider.',fb=[{'ab':'rain','add':{'lanes':4}},'Cloudburst: Arrow_Rain covers more lanes.'])),
'falconer':('fa10','fa13','fa15',A(name='Eagle_Sight',icon='🦅',pts=5,eff={'ab':'keen','add':{'pass':.05}},txt='Keen_Eye passes +{5}% more to the team.',fb=[{'ab':'keen','add':{'amp':.1}},'Sharp eyes: marked zombies take 10% more damage.'])),
'gambler':('gb6','gb9','gb8',A(name='Card_Counter',icon='🃏',pts=5,eff={'ab':'houseedge','add':{'heal':.01}},txt='House_Edge heals +{1}% more.',fb=[{'ab':'houseedge','add':{'en':2}},'Comp the table: House_Edge gives +2 more energy.'])),
'painter':('pa4','pa7','pa9',A(name='Slick_Paint',icon='🖌️',pts=5,eff={'ab':'wetcanvas','add':{'slowT':.5}},txt='Wet_Canvas slows +{0.5}s longer.',fb=[{'ab':'wetcanvas','add':{'drip':1}},'Drip art: Wet_Canvas leaves paint slime behind.'])),
'flannel':('fl4','fl7','fl8',A(name='Campfire_Stories',icon='📖',pts=3,eff={'ab':'camp','add':{'life':1}},txt='Set_Camp takes +{1} more hit before it goes out.',fb=[{'ab':'camp','mul':{'cd':-.2}},'Old hand: Set_Camp comes back 20% sooner.'])),
'alchemist':('al6','al9','al8',A(name='Long_Steep',icon='🫖',pts=3,eff={'ab':'brew','add':{'dur':1}},txt='Rapid_Brew lasts +{1}s longer.',fb=[{'ab':'brew','add':{'boost':.1}},'Double strength: Rapid_Brew boosts 10% more.'])),
'cultist':('cu6','cu9','cu8',A(name='Dark_Rite',icon='🕯️',pts=5,eff={'ab':'profane','add':{'dr':.03}},txt='While Profane_Restoration drains, he takes {3}% less damage.',fb=[{'ab':'profane','add':{'dur':1}},'Long rite: Profane_Restoration lasts 1s longer.'])),
'shoshi':('sh4','sh7','sh8',A(name='Redo',icon='↪️',pts=3,eff={'ab':'undo','add':{'r':10}},txt='Ctrl_Z reaches +{30}px further.',fb=[{'ab':'undo','mul':{'cd':-.2}},'Ctrl+Y: Ctrl_Z comes back 20% sooner.'])),
'bub':('bu6','bu9','bu8',A(name='Feast_Day',icon='🍖',pts=5,eff={'ab':'ofrenda','add':{'heal':.002}},txt='Ode_To_Joy heals +{0.2}% more a tick.',fb=[{'ab':'ofrenda','add':{'en2':2}},'Second helpings: Ode_To_Joy gives 2 more energy a tick.'])),
}

S['pa2']=A(eff={'ab':'paintally','add':{'slow':.03}},txt='Living_Portrait slows +{3}% more.')
S['al12']=A(eff={'ab':'brew','mul':{'en':-.06}},txt='Rapid_Brew costs {6}% less energy.')
S['lj15']=A(eff={'ab':'leap','add':{'range':5}},txt='Hatchet_Leap reaches +{15}px further.')
S['so16']=A(eff={'ab':'ammodrop','add':{'r':5}},txt='Ammo_Drop covers +{15}px wider.')
S['bu16']=A(eff={'ab':'sugarskull','add':{'mark':.02}},txt='Bucket_Of_Scraps\' mark makes zombies take +{2}% more damage.')
B['cheez'][3].update(eff={'ab':'errfix','add':{'arm':1}},txt='Error_Code_Fix gives friends +{1} armor.')
B['knight'][3].update(eff={'ab':'wall','add':{'dr':.02}},txt='Shield_Wall blocks +{2}% more.')
B['lumberjack'][3].update(eff={'ab':'leap','add':{'stun1':.1}},txt='Hatchet_Leap stuns everything around the landing +{0.1}s longer.',fb=[{'ab':'leap','add':{'r':4}},'Crash: the landing is 12px wider.'])
B['shoshi'][3].update(eff={'ab':'undo','add':{'min':.05}},txt='Ctrl_Z brings friends back with at least +{5}% more life.')
B['chibi'][3].update(eff={'ab':'poultice','mul':{'en':-.06}},txt='Poultice costs {6}% less energy.')
B['alchemist'][3].update(eff={'ab':'brew','mul':{'cd':-.06}},txt='Rapid_Brew comes back {6}% sooner.')
B['bub'][3].update(eff={'ab':'ofrenda','add':{'en2':1}},txt='Ode_To_Joy gives +{1} more energy a tick.',fb=[{'ab':'ofrenda','add':{'heal':.004}},'Feast: Ode_To_Joy heals 0.4% more a tick.'])
B['cultist'][3].update(eff={'ab':'profane','add':{'drain':.0025}},txt='Profane_Restoration drains +{0.25}% more a tick.')
S['lj15']=A(eff={'ab':'leap','face':1},txt='Hatchet_Leap dice +{1} side.')
S['bu16']=A(eff={'ab':'sugarskull','add':{'r':2}},txt='Bucket_Of_Scraps splashes +{6}px wider.')
S['ed17']=A(eff={'ab':'friend','add':{'r':5}},txt='Power_of_Friendship reaches +{15}px further.')
S['cz3']=A(eff={'m':{'crit':1,'dodge':1}},txt='+{1}% crit and +{1}% dodge.')
S['cz10']=A(eff={'ab':'errfix','add':{'heal':.02}},txt='Error_Code_Fix heals +{2}% more.')
S['dr14']=A(eff={'ab':'cyclone','add':{'inR':2}},txt='Cyclone grabs zombies from +{6}px further.')
S['lj13']=A(eff={'ab':'rage','add':{'reach':2}},txt='Timber_Rage swings reach +{6}px further.')
S['fa3']=A(eff={'ab':'dive','add':{'range':10},'m':{'armor':.5}},txt='Talon_Dive reaches +{30}px further, and the bracer gives +{0.5} armor.')
S['gb1']=A(eff={'m':{'rangedDmg':5,'enRegen':.1}},txt='Thrown coins +{5}% damage and +{0.1} energy a second.')
S['pa2']=A(eff={'ab':'paintally','add':{'mirror':.02}},txt='Living_Portrait copies +{2}% more of the target.')
S['al3']=A(eff={'ab':'catalyst','add':{'pcd':.01},'m':{'armor':.5}},txt='Catalyst comes up +{1}% more often, and his embalmed hide gives +{0.5} armor.')
S['cu3']=A(eff={'ab':'syphon','add':{'range':5},'m':{'armor':.5}},txt='Life_Tether reaches +{15}px further, and the robes give +{0.5} armor.')
S['cu11']=A(eff={'ab':'tentacle','add':{'hp':2}},txt='Tentacles have +{2} more life.')
S['cu9']=A(eff={'ab':'profane','mul':{'en':-.06}},txt='Profane_Restoration costs {6}% less energy.')
S['sh9']=A(eff={'ab':'trial','add':{'energy':1}},txt='Tech_Support gives +{1} more energy.')
S['sh17']=A(eff={'ab':'dad','add':{'dur':.5}},txt='Dad_Mode lasts +{0.5}s longer.')
S['bu3']=A(eff={'ab':'undying','add':{'heal':.005},'m':{'armor':.5}},txt='Undying_Appetite heals +{0.5}% more, and the grave dirt gives +{0.5} armor.')
for h in ['teeg','soldier','falconer','shoshi','archer','flannel']: B[h][3].pop('fb',None)
S['ar10']=dict(S['ar10'],fb=None)
S['fl10']=A(fb=None);S['fl17']=dict(S['fl17'],fb=None)
S['cu3']=A(eff={'ab':'syphon','add':{'dur':.5},'m':{'armor':.5}},txt='Life_Tether lasts +{0.5}s longer, and the robes give +{0.5} armor.')
S['bu16']=A(eff={'ab':'sugarskull','add':{'max':10}},txt='Bucket_Of_Scraps throws +{30}px further.')
S['sh17']=A(eff={'ab':'dad','add':{'under':.03}},txt='Dad_Mode kicks in +{3}% sooner (at more life).')
S['bu16']=A(eff={'ab':'sugarskull','add':{'min':-5}},txt='Bucket_Of_Scraps can be thrown {15}px closer in.')
