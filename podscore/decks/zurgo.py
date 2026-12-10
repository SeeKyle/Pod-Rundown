from formulas import *
C = 3
META = {'file': 'Thunders_Decree', 'deck': "Thunder's Decree", 'icon': '⚡', 'owner': 'Kyle', 'colors': 3, 'cmdr': ["Zurgo, Thunder's Decree"], 'secret': [], 'archetype': 'Warrior Token Copies', 'board': 12, 'creatures': 7}
# Zurgo: during your end step Warrior tokens can't be sacrificed, so mobilize tokens and Warrior copies from
# 'sacrifice at end step' effects stay for good. Those copy effects are tagged as lasting board growth.
TAGS = {
 "Zurgo, Thunder's Decree": T('mobilize 2 (two attacking 1/1 Warriors); Warrior tokens can\'t be sacrificed in your end step, so they stay', wide(2, 3, eng=1), survive(3, protall=0.5, label='Survive (Protect): Warrior tokens dodge end-step sacrifices (MV:3)')),
 "Sunrise Sovereign": T('other Giants +2/+2 and trample', board(2, 5, 6), gives_ev(10, 'trample', 6, eng=1)),
 "Ogre Battledriver": T('creatures entering get +2/+0 and haste', board(2, 4, 4), gives_ev(0, 'fly', 4, eng=1, label='Reach: haste for new creatures')),
 "Bloodfell Caves": T('tapped B/R gain land', land(1, C, 'T')),
 "Devastating Onslaught": T('X hasty copies of a creature; Warrior copies stay with Zurgo', wide(8, 5), swing('M', 5, what='an army of Warrior copies')),
 "Stargaze": T('look at 2X, keep X, lose X (X about 5)', draw(5, 2, nc=0)),
 "Nomad Outpost": T('tapped tri-land', land(2, C, 'T')),
 "Electroduplicate": T('hasty copy of a creature (flashback); Warrior copies stay with Zurgo', wide(4, 3), second_life('flashback', wide(4, 4))),
 "Greven, Predator Captain": T('menace; grows with life lost; attack: sacrifice a creature to draw its power', tall(6, 5, cond=0.8), evasive(6, 'menace'), draw(2, 5, eng=1, restr=1), survive(5, sac=1)),
 "Calamity, Galloping Inferno": T('haste; saddled attacks make two attacking copies of a saddler (Warriors stay)', tall(4, 6, haste=1), wide(4, 6, eng=1)),
 "Seizan, Perverter of Truth": T('6/5; every player loses 2 and draws 2 each upkeep',
    draw(2, 5, eng=1, sym=1, nc=0), drain(6, 5), tall(6, 5, 'P')),
 "Shadowheart, Dark Justiciar": T('sac: draw its power', draw(2, 4, eng=1, restr=1), survive(4, sac=1)),
 "Arcane Signet": T('any commander color', ramp(1, 2, imm=1, nc=1, color=2)),
 "Boros Signet": T('signet', ramp(1, 2, imm=1, color=1)),
 "Harvester of Souls": T('deathtouch; nontoken deaths draw', draw(1, 6, eng=1, restr=1), tall(5, 6)),
 "Patrician's Scorn": T('destroy all enchantments (free after a white spell)', answer(4, wipe=1, inst=1, kinds='e')),
 "Gimli of the Glittering Caves": T('double strike; legendary creatures grow him; hits make Treasure', ramp(0.5, 3, nc=0, color=2), body(1, 1)),
 "Burnished Hart": T('sac: two basics', ramp(2, 3, land=1, kind='L')),
 "Ash Barrens": T('colorless; landcycles for a basic', land(1, C, flex=1)),
 "Corrupted Conviction": T('sacrifice a creature: draw 2', draw(2, 1, imm=1, nc=0)),
 "Fleshbag Marauder": T('everyone sacrifices a creature', answer(3, 'edict', cond=0.7)),
 "Oreskos Explorer": T('Plains to hand per player ahead on lands', ramp(1, 2, nc=0, land=1, kind='L')),
 "Nahiri, Heir of the Ancients": T('+1 Kor Warrior with Equipment; -2 dig for a Warrior or Equipment; -3 removal', wide(1, 4, eng=1), tutor('hand', 't', 4), answer(4, 'damage', cond=0.6)),
 "Swashbuckler Extraordinaire": T('Treasure; sacrifice Treasures for team double strike', ramp(1, 3, kind='T', color=2), finish('Damage Doubler', 8, 3, eng=1, cond=0.5)),
 "Ogre Chitterlord": T('menace; two Rats on ETB and attack', tall(6, 6), evasive(6, 'menace'), wide(2, 6, eng=1)),
 "Thought Vessel": T('rock, no max hand size', ramp(1, 2, imm=1, nc=1)),
 "Marsh Flats": T('W/B fetch', land(1, C, life=1, flex=1)),
 "Base Camp": T('tapped; any color for Warriors', land(2, C, 'T')),
 "Mardu Siegebreaker": T('deathtouch haste; exiles your creature and copies it at each opponent on attack (Warriors stay)', wide(6, 4, eng=1), tall(4, 4, haste=1)),
 "Ultramarines Honour Guard": T('squad copies; other creatures +1/+1', board(1, 10, 4), wide(4, 6)),
 "Duke Ulder Ravengard": T('a creature gets haste and myriad each combat', wide(6, 6, eng=1), tall(5, 6)),
 "Grim Haruspex": T('nontoken deaths draw', draw(1, 3, eng=1)),
 "Figure of Destiny": T('levels up to an 8/8 flying first striker', tall(8, 1, cond=0.6)),
 "Orzhov Signet": T('signet', ramp(1, 2, imm=1, color=1)),
 "Borderland Behemoth": T('trample; +4/+4 per other Giant', tall(12, 7, cond=0.7), evasive(12, 'trample')),
 "Wind-Scarred Crag": T('tapped R/W gain land', land(1, C, 'T')),
 "Bloodstained Mire": T('B/R fetch', land(1, C, life=1, flex=1)),
 "Curious Colossus": T('7/7; one opponent\'s creatures become vanilla 1/1 Cowards', tall(7, 7), answer(7, wipe=1, oneside=1, cond=0.8)),
 "Echoing Assault": T('tokens have menace; attacking makes a 1/1 copy of an attacker', wide(1, 5, eng=1), gives_ev(6, 'menace', 5, eng=1)),
 "Battlefield Forge": T('R/W painland', land(1, C, life=1)),
 "Jaxis, the Troublemaker": T('discard: hasty copy that draws when it dies (Warriors stay)', wide(4, 4, eng=1, cost=1), draw(0.5, 4, eng=1, restr=1)),
 "The Fire Crystal": T('red spells cost 1 less; haste; 6: copy a creature (Warriors stay)', ramp(1, 4, boost=True), gives_ev(0, 'fly', 4, eng=1, label='Reach: team haste'), wide(4, 4, eng=1, cost=1)),
 "Thwart the Grave": T('return a creature and a party creature', survive(5, ret=2)),
 "Cartographer's Hawk": T('flier; fetches a Plains when behind', evasive(2, 'fly'), ramp(1, 2, nc=0, land=1, kind='L')),
 "Tectonic Giant": T('attacks burn each opponent 3 or impulse draw', drain(9, 4), draw(1, 4, eng=1, src='S')),
 "Brion Stoutarm": T('lifelink; fling a creature at a player', drain(4, 4), survive(4, sac=1)),
 "Ignition Team": T('counters per tapped land; turns lands into 4/4s', wide(8, 7)),
 "Raiders' Spoils": T('team +1/+0; Warriors connecting draw', board(1, 10, 4), draw(1, 4, eng=1, restr=1)),
 "Akoum Refuge": T('tapped B/R gain land', land(1, C, 'T')),
 "Cloud Key": T('chosen type costs 1 less', ramp(1, 3, boost=True)),
 "Bre of Clan Stoutarm": T('give flying lifelink; lifegain casts free spells off the top', gives_ev(4, 'fly', 4, eng=1, cost=1), draw(1, 4, eng=1, restr=1)),
 "Crippling Fear": T('non-Warriors get -3/-3', answer(4, wipe=1, oneside=1)),
 "The Jolly Balloon Man": T('haste; 1: a 1/1 flying hasty copy of a creature (Warriors stay)', wide(1, 3, eng=1, cost=1)),
 "Orthion, Hero of Lavabrink": T('2: hasty copy of a creature; 9: five copies (Warriors stay)', wide(4, 4, eng=1, cost=1), swing('M', 9, what='five Warrior copies')),
 "Blood Crypt": T('B/R shock land', land(1, C, life=1, typed=1)),
 "Magus of the Wheel": T('sac: Wheel of Fortune', draw(7, 3, wheel=1, sym=1, sym_ok=1)),
 "Hamletback Goliath": T('grows by the power of every creature entering', tall(12, 7, cond=0.7)),
 "Smoldering Marsh": T('B/R typed dual', land(1, C, 0.5, typed=1)),
 "Primaris Eliminator": T('destroy a creature or -2/-2 a player\'s team', answer(5, 'destroy', hits='c')),
 "Kargan Warleader": T('other Warriors +1/+1', board(1, 10, 3)),
 "Boldwyr Aggressor": T('double strike; other Giants have double strike', finish('Damage Doubler', 12, 5, eng=1, cond=0.6)),
 "Boldwyr Intimidator": T('Cowards can\'t block Warriors; make Cowards and Warriors', gives_ev(12, 'unblock', 7, eng=1, cost=1)),
 "Harper Recruiter": T('flier; attacks dig 4 for party creatures', evasive(3, 'fly'), draw(1, 3, eng=1)),
 "Minion Reflector": T('pay 2: hasty copy of each nontoken creature (Warriors stay)', wide(4, 5, eng=1, cost=1)),
 "Herald of Dromoka": T('Warriors have vigilance', survive(2, tough=2)),
 "Merciless Executioner": T('everyone sacrifices a creature (feed it a token)', answer(3, 'edict', cond=0.8)),
 "Sol Ring": T('1 mana for 2', ramp(2, 1, imm=1, nc=1)),
 "Path of Ancestry": T('tapped any commander color', land(2, C, 'T')),
 "Thunderwolf Cavalry": T('first strike; hits put a counter on each other creature', board(1, 10, 5, cond=0.6)),
 "Mirror Box": T('no legend rule; legends +1/+1; same-name copies pump each other', board(2, 8, 3, cond=0.7)),
 "Feldon of the Third Path": T('3: hasty copy of a graveyard creature (Warriors stay)', wide(4, 3, eng=1, cost=1)),
 "Phlage, Titan of Fire's Fury": T('3 damage and 3 life; escapes as a 6/6 that repeats it on attack', answer(3, 'damage', hits='any'), drain(3, 3), second_life('escape', tall(6, 4), drain(3, 4))),
 "Voldaren Thrillseeker": T('backup 2; fling itself', board(2, 1, 3, oneoff=1), drain(3, 3, cond=0.6)),
 "Infantry Shield": T('menace and mobilize X equal to power (Warriors stay)', gives_ev(5, 'menace', 3, eng=1), wide(4, 3, eng=1)),
 "Redoubled Stormsinger": T('first strike; attacks copy every new token (Warrior copies stay)', wide(3, 3, eng=1)),
}

# 0.12.89 commander engine: these entries on the commander count x2 (always available from the command zone)
META['cmd_engine'] = {"Zurgo, Thunder's Decree": ['wide']}
# 0.12.647 (Kyle) tag audit: bottom-10 review, effects the tags had missed
add_tags(TAGS, 'Boldwyr Aggressor', '2/5 body', body(2, 5))
add_tags(TAGS, 'Bre of Clan Stoutarm', '4/4 body', tall(4, 4))
add_tags(TAGS, "Phlage, Titan of Fire's Fury", 'gains 3 each time', survive(3, lifeoneoff=3))

# 0.12.729 (Kyle) tag audit: things the card text does that the tags missed
add_tags(TAGS, 'Sunrise Sovereign', '5/5 body', tall(5, 6))
add_tags(TAGS, 'Boldwyr Intimidator', '5/5 body', tall(5, 7))
add_tags(TAGS, 'Primaris Eliminator', 'second mode: -2/-2 to a player\'s team; 3/2 body', answer(5, 'damage', wipe=1, oneside=1, cond=0.3, nc=0), body(3, 2))
