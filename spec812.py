# id: (name, icon, pts, req, eff, text, fbText or None)   tier moves in MOVES
FL=lambda ab,k,**kw: {"fl":dict(ab=ab,k=k,**kw)}
FB=lambda t:[{},t]
S={}
MOVES={'eng':{'en16':4,'en13':5,'en17':6,'en19':5},
 'jp':{'jp17':3,'jp18':4,'jp11':5,'jp14':6,'jp19':5},
 'broodbot':{'bb12':5,'bb15':3,'bb16':4,'bb13':5,'bb18':4},
 'druid':{'dr12':5,'dr13':3,'dr16':4}}
# teeg
S['tg19']=('Lead_Storm','🌪️',3,'tg16',FL('pistolplay','nova',n=1,s=6,r=28,kb=6,stun=.4,c='#ffb040'),'Pistol_Play ends in a storm of ricochets: {1}d6 to every zombie within 85px of him.',FB('Full points: the ricochets stun them 0.4s.'))
S['tg17']=('Slick_Slide','💨',3,'tg15',{"ab":"pistolplay","add":{"slide":5}},'Pistol_Play slides him +{15}px further back.',None)
S['tg20']=('Dead_Eye','🎯',3,'tg17',FL('pistolplay','mark',amp=.05,T=5,r=40,c='#ff4a5a'),'Every zombie within 120px gets marked: it takes +{5}% damage from everyone for 5s.',None)
# eng
S['en15']=('Demo_Rush','🧨',3,'en10',FL('satchel','buff',b={"sp":.04,"mv":.04},T=5,r=50,c='#ffb040'),'Blowing a Satchel_Charge pumps up the crew: friends within 150px get +{4}% attack and move speed for 5s.',None)
S['en12']=('Long_Throw','🎒',5,'en9',{"ab":"satchel","add":{"max":10}},'Satchel_Charge can be thrown +{30}px further.',None)
S['en16']=('Backblast','🌐',3,'en12',FL('satchel','nova',n=1,s=8,r=30,kb=12,stun=.5,c='#ffd23f'),"The blast's shockwave rolls back past him: {1}d8 and a shove to every zombie within 90px.",FB('Full points: the shockwave stuns 0.5s.'))
# seekyle
S['ks16']=('Block_Party','🎉',1,'ks13',{"ab":"together","add":{"max":1}},'Everyone, Come Together counts +{1} more friend.',None)
S['ks19']=('Hype_Train','📣',3,'ks16',FL('together','buff',b={"dm":.04,"sp":.03},T=7,r=55,c='#ff8ad2'),'Calling everyone together fires them up: friends within 165px get +{4}% damage and +{3}% attack speed for 7s.',None)
S['ks17']=('Huddle_Up','🫂',5,'ks14',{"ab":"together","add":{"pull":0.03}},'Everyone, Come Together pulls friends in {3}% harder.',None)
S['ks20']=('Family_Dinner','🍲',3,'ks17',FL('together','heal',pct=.03,r=55,cleanse=1,c='#7dff9a'),'When he calls them over, friends within 165px heal {3}% of their life.',FB('Full points: it also clears bleeds, slows and poison.'))
# broodbot
S['bb11']=('Long_Throw','🎯',5,'bb7',{"ab":"wireweb","add":{"range":10}},'Wire_Web flies +{30}px further.',None)
S['bb16']=('Live_Wires','⚡',3,'bb11',FL('wireweb','chain',n=1,d=[1,8],range=80,slow=.3,c='#7ad8ff'),'Throwing Wire_Web sparks off him: lightning arcs through 1 + {1} zombies within 240px for 1d8 each.',FB('Full points: the arcs slow them 30% for 2s.'))
S['bb15']=('Wide_Spool','🕸️',5,'bb8',{"ab":"wireweb","add":{"r":2}},'Wire_Web is +{6}px wider.',None)
S['bb18']=('Scrap_Plating','🛡️',3,'bb15',FL('wireweb','shield',pct=.03,T=5,team=50,c='#c0ff7a'),'Throwing Wire_Web bolts scrap onto him: a shield worth {3}% of his max life for 5s.',FB('Full points: friends within 150px get the shield too.'))
# jp
S['jp12']=('Pass_It_Around','🤝',5,'jp7',{"ab":"toke","mul":{"cd":-0.05}},'Toke_Break comes back {5}% sooner.',None)
S['jp15']=('Contact_High','🌿',3,'jp12',FL('toke','heal',pct=.025,r=50,c='#8ae03a'),'His smoke drifts over: friends within 150px heal {2.5}% when he lights up.',None)
S['jp17']=('Second_Wind','🫁',5,'jp8',FL('toke','energy',en=4,c='#a6ff2e'),'Toke_Break gives him +{4} energy.',None)
S['jp18']=('Hotbox_Cloud','💨',3,'jp17',FL('toke','fear',T=.4,r=35,slow=.3,c='#a6ff2e'),'The cloud chokes zombies: everything within 105px backs off for {0.4}s.',FB('Full points: then they stumble 30% slower.'))
# edward
S['ed13']=('Come_At_Me','💢',3,'ed10',FL('chutz','shield',pct=.04,T=4,c='#ffd27a'),'Calling them out, he braces: a shield worth {4}% of his max life for 4s.',None)
S['ed12']=('Trash_Talk','🗯️',5,'ed8',{"ab":"chutz","add":{"per":0.02}},'Every Chutzpah stack is worth +{2}% more.',None)
S['ed15']=('Loudmouth','📢',3,'ed12',FL('chutz','slow',slow=.08,T=3,r=40,root=.6,c='#ffd27a'),'His yelling rattles them: zombies within 120px are {8}% slower for 3s.',FB('Full points: and rooted for 0.6s.'))
# cheez
S['cz14']=('Blue_Screen','💻',3,'cz10',FL('errfix','chain',n=1,d=[1,10],range=80,slow=.3,c='#36e2ff'),'Error_Code_Fix crashes nearby zombies too: a glitch arcs through 1 + {1} zombies for 1d10.',FB('Full points: they lag 30% slower for 2s.'))
S['cz11']=('Clean_Install','📡',5,'cz8',{"ab":"errfix","add":{"heal":0.02}},'REBOOT heals friends +{2}% more.',None)
S['cz15']=('System_Restore','💾',3,'cz11',FL('errfix','energy',en=5,team=50,c='#36e2ff'),'Every fix refunds him +{5} energy.',FB('Full points: friends within 150px get it too.'))
# druid
S['dr15']=('Pollen_Burst','🌸',3,'dr10',FL('bloom','heal',pct=.02,r=45,cleanse=1,c='#ff8ad2'),'Each Bloom bursts with pollen: friends within 135px heal {2}%.',FB('Full points: the pollen also clears bleeds, slows and poison.'))
S['dr13']=('Quick_Bloom','🌼',5,'dr8',{"ab":"bloom","mul":{"tick":-0.05}},'Bloom heals {5}% faster.',None)
S['dr16']=('Strangling_Vines','🌿',3,'dr13',FL('bloom','slow',slow=.1,T=3,r=40,root=.8,c='#8ae03a'),'Vines whip out from her: zombies within 120px are {10}% slower for 3s.',FB('Full points: the vines root them for 0.8s.'))
# chibi
S['tw11']=('Long_Wrap','🩹',5,'tw7',{"ab":"poultice","add":{"dur":0.5}},'Poultice lasts +{0.5}s longer.',None)
S['tw14']=('Tidal_Blessing','🌊',3,'tw11',FL('poultice','shield',pct=.03,T=5,team=50,c='#36c8ff'),'Wrapping a friend wraps him in water too: a shield worth {3}% of his max life for 5s.',FB('Full points: friends within 150px get the shield too.'))
S['tw12']=('Quick_Hands','✋',5,'tw8',{"ab":"poultice","mul":{"tick":-0.05}},'Poultice heals {5}% faster.',None)
S['tw15']=('Undertow','🌀',3,'tw12',FL('poultice','nova',n=1,s=6,r=30,kb=10,stun=.4,c='#36c8ff'),'A wave bursts out of him: {1}d6 and a shove to every zombie within 90px.',FB('Full points: the wave stuns 0.4s.'))
# knight
S['kn13']=('Bloodied_Banner','🚩',3,'kn10',FL('wall','buff',b={"ar":1,"dm":.03},T=5,r=50,c='#ff4a5a'),'Planting the wall rallies the line: friends within 150px get +{1} armor and +{3}% damage for 5s.',None)
S['kn12']=('Iron_Discipline','🧱',5,'kn8',{"ab":"wall","mul":{"cd":-0.05}},'Shield_Wall comes back {5}% sooner.',None)
S['kn15']=('Crimson_Rebuke','💥',3,'kn12',FL('wall','nova',n=1,s=8,r=28,kb=15,stun=.5,c='#ff4a5a'),'He slams the shield down: {1}d8 and a big shove to every zombie within 85px.',FB('Full points: the slam stuns 0.5s.'))
# soldier
S['so11']=('Medic_Cover','⛑️',5,'so7',{"ab":"smokegren","add":{"rev":0.05}},'Friends in the smoke help each other up {5}% faster.',None)
S['so14']=('Pop_Smoke','🏃',3,'so11',FL('smokegren','buff',b={"mv":.05,"ac":2},T=5,r=45,c='#c8ccd4'),'Popping smoke gets everyone moving: friends within 135px get +{5}% move speed and +{2} accuracy for 5s.',None)
S['so12']=('Choking_Smoke','😵',5,'so8',{"ab":"smokegren","add":{"slow":0.03}},'Zombies in the smoke are {3}% slower.',None)
S['so15']=('Covering_Smoke','🛡️',3,'so12',FL('smokegren','shield',pct=.03,T=5,team=45,c='#c8ccd4'),'Throwing smoke, he ducks behind cover: a shield worth {3}% of his max life for 5s.',FB('Full points: friends within 135px get the shield too.'))
# lumberjack
S['lj11']=('High_Arc','🪂',5,'lj7',{"ab":"leap","add":{"range":6}},'Hatchet_Leap jumps +{18}px further.',None)
S['lj15']=('Timber','🌲',3,'lj11',FL('leap','nova',n=1,s=10,r=32,kb=10,stun=.4,delay=.6,c='#e0c090'),'TIMBER! The landing splits the ground: {1}d10 more to every zombie within 95px.',FB('Full points: the split stuns them 0.4s.'))
S['lj12']=('Heavy_Landing','🪓',3,'lj8',{"ab":"leap","face":1},'Hatchet_Leap dice +{1} side.',None)
S['lj14']=('Lumberjack_Roar','🗣️',3,'lj12',FL('leap','fear',T=.4,r=40,slow=.3,delay=.6,c='#e0c090'),'He roars on landing: every zombie within 120px backs off for {0.4}s.',FB('Full points: then they stagger 30% slower.'))
# archer
S['ar13']=('Storm_Caller','⛈️',3,'ar10',FL('rain','chain',n=1,d=[1,8],range=100,slow=.3,c='#7ad8ff'),'Arrow_Rain brings lightning: it arcs through 1 + {1} zombies within 300px for 1d8 each.',FB('Full points: the lightning slows them 30% for 2s.'))
S['ar12']=('Broadheads','🏹',5,'ar8',{"ab":"rain","add":{"hitR":1}},'Arrow_Rain arrows hit +{3}px wider.',None)
S['ar15']=('Hunters_Focus','🎯',3,'ar12',FL('rain','buff',b={"cr":.02,"ac":2},T=6,r=50,self=1,c='#8ae03a'),'After calling the rain she locks in: +{2}% crit and +{2} accuracy for 6s.',FB('Full points: friends within 150px get it too.'))
# falconer
S['fa19']=('Death_From_Above','🦅',3,'fa16',FL('keen','nova',n=1,s=8,r=25,kb=6,icd=6,stun=.4,c='#c8a060'),'At most every 6s, his hit on a marked zombie brings Talon screaming down: {1}d8 to every zombie within 75px.',FB('Full points: the dive stuns 0.4s.'))
S['fa17']=('Spotter','🔭',5,'fa15',FL('keen','mark',amp=.04,T=5,r=45,icd=6,c='#c8a060'),'At most every 6s, a hit on a marked zombie spreads the mark: every zombie within 135px is marked for 5s (+{4}% damage taken).',None)
S['fa20']=('Wingbeat','🪶',3,'fa17',FL('keen','buff',b={"mv":.05,"sp":.03},T=5,r=50,icd=8,c='#c8a060'),'At most every 8s, a hit on a marked zombie lifts the team: friends within 150px get +{5}% move and +{3}% attack speed for 5s.',None)
# gambler
S['gb10']=('Lucky_Streak','🍀',5,'gb8',{"ab":"houseedge","add":{"ch":0.03}},'House_Edge pays out +{3}% more often.',None)
S['gb13']=('Jackpot','🎰',3,'gb10',FL('houseedge','nova',n=1,s=6,r=30,kb=4,icd=5,stun=.3,c='#ffd23f'),'When the house pays out, coins burst off her: {1}d6 to every zombie within 90px (at most every 5s).',FB('Full points: the coins stun 0.3s.'))
S['gb14']=('Comp_The_Table','🥂',3,'gb12',FL('houseedge','buff',b={"dm":.03,"cr":.01},T=5,r=50,icd=6,c='#ffd23f'),'When the house pays out, drinks are on her: friends within 150px get +{3}% damage and +{1}% crit for 5s (at most every 6s).',None)
# painter
S['pa13']=('Splatter','🎨',3,'pa10',FL('wetcanvas','mark',amp=.04,T=5,r=30,icd=5,c='#ff8ad2'),'Fresh paint marks them: at most every 5s, zombies within 90px of her take +{4}% damage for 5s.',None)
S['pa12']=('Bold_Colors','🖌️',5,'pa9',{"ab":"wetcanvas","add":{"slow":0.03}},'Wet_Canvas slows {3}% more.',None)
S['pa15']=('Rainbow_Burst','🌈',3,'pa12',FL('wetcanvas','buff',b={"sp":.03,"mv":.03},T=5,r=50,icd=6,c='#ff8ad2'),'At most every 6s, a splash of color lifts the team: friends within 150px get +{3}% attack and move speed for 5s.',None)
# flannel
S['fl13']=('Bonfire','🔥',3,'fl10',FL('camp','burn',dmg=4,T=3,r=45,c='#ffb040'),'Lighting the camp throws embers: zombies within 135px burn for {4} over 3s.',None)
S['fl12']=('Dry_Kindling','🪵',5,'fl8',{"ab":"camp","add":{"cast":-0.1}},'Set_Camp goes up {0.1}s faster.',None)
S['fl15']=('Ghost_Stories','👻',3,'fl12',FL('camp','fear',T=.4,r=45,slow=.3,c='#ffb040'),'His campfire tales spook them: every zombie within 135px backs off for {0.4}s.',FB('Full points: then they creep 30% slower.'))
# alchemist
S['al11']=('Cheap_Reagents','⏳',5,'al8',{"ab":"brew","mul":{"en":-0.06}},'Rapid_Brew costs {6}% less energy.',None)
S['al14']=('Volatile_Fumes','☁️',3,'al11',FL('brew','burn',dmg=4,T=3,r=40,c='#8ae03a'),'The brew boils over: zombies within 120px burn for {4} over 3s.',None)
S['al15']=('Elixir_Of_Life','🧪',3,'al12',FL('brew','heal',pct=.03,r=50,cleanse=1,c='#7dff9a'),'A splash of elixir: friends within 150px heal {3}%.',FB('Full points: it also clears bleeds, slows and poison.'))
# cultist
S['cu11']=('Reaching_Hunger','🩸',5,'cu8',{"ab":"profane","add":{"range":10}},'Profane_Restoration reaches +{30}px further.',None)
S['cu14']=('Void_Howl','👁️',3,'cu11',FL('profane','fear',T=.4,r=40,slow=.3,c='#8a4aff'),'The rite howls from the void: every zombie within 120px backs off for {0.4}s.',FB('Full points: then they crawl 30% slower.'))
S['cu15']=('Eldritch_Bolts','🌀',3,'cu12',FL('profane','chain',n=1,d=[1,10],range=80,slow=.3,c='#8a4aff'),'Void bolts arc out: they jump through 1 + {1} zombies within 240px for 1d10 each.',FB('Full points: the bolts slow them 30% for 2s.'))
# shoshi
S['sh13']=('Patch_Tuesday','🛡️',3,'sh10',FL('undo','shield',pct=.03,T=5,team=50,c='#36e2ff'),'Undoing damage patches him too: a shield worth {3}% of his max life for 5s.',FB('Full points: friends within 150px get the shield too.'))
S['sh12']=('Version_History','📶',5,'sh8',{"ab":"undo","add":{"win":0.5}},'Ctrl_Z reaches back +{0.5}s further.',None)
S['sh15']=('Firewall','🔥',3,'sh12',FL('undo','nova',n=1,s=8,r=30,kb=8,stun=.4,c='#36e2ff'),'A firewall flares around him: {1}d8 to every zombie within 90px.',FB('Full points: it stuns them 0.4s.'))
# bub
S['bu11']=('Turn_It_Up','🎶',5,'bu8',{"ab":"ofrenda","add":{"r":5}},'Ode_To_Joy reaches +{15}px wider.',None)
S['bu14']=('Fiesta_Fireworks','🎆',3,'bu11',FL('ofrenda','nova',n=1,s=6,r=35,kb=6,stun=.3,c='#ffb040'),'Fireworks go off around him: {1}d6 to every zombie within 105px.',FB('Full points: the bangs stun 0.3s.'))
S['bu15']=('Dance_Of_The_Dead','💃',3,'bu12',FL('ofrenda','buff',b={"sp":.04,"mv":.04},T=6,r=55,c='#ffb040'),'Everybody dances: friends within 165px get +{4}% attack and move speed for 6s.',None)
# existing nodes that only need their req changed (A1/B1 already chained): keep
REQONLY={}

S['tw18']=('Tidecaller','🐚',5,'',{"ab":"clone","add":{"decoy":0.03}},'Shadow_Clone is {3}% more convincing as a decoy.',None)
