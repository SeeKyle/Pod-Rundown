from formulas import *
C = 3
META = dict(file='Korvold_Eats_Everything', deck='Korvold Eats Everything', icon='🐉', owner='Cheez', colors=C,
            cmdr=['Korvold, Fae-Cursed King'], secret=[], archetype='Sacrifice Value', board=10, creatures=6)
TAGS = {
 'Korvold, Fae-Cursed King': T('flier; every sacrifice draws a card and grows him',
    draw(3, 5, eng=1), tall(7, 5, 'P'), evasive(7, 'fly')),
 'Blood Crypt': T('B/R shock land', land(1, C, life=1, typed=1)),
 'Rugged Highlands': T('tapped R/G gain land', land(1, C, 'T')),
 'Exotic Orchard': T('colors opponents\' lands make', land(2, C)),
 'Bastion of Remembrance': T('deaths drain each opponent', drain(6, 3)),
 'Gadrak, the Crown-Scourge': T('5/4 flier for 3 (attacks with four artifacts); Treasures for deaths',
    ramp(1, 3, nc=1, color=2, kind='T'), tall(5, 3, cond=0.5), scale(evasive(5, 'fly'), 0.5)),
 'Myriad Landscape': T('tapped; sacrifice for two basics', ramp(1, 0, color=1, land=1, kind='L')),
 'Dreadhorde Invasion': T('a growing Zombie Army every upkeep', wide(1, 2, eng=1)),
 'Command Tower': T('any commander color', land(2, C)),
 'Academy Manufactor': T('Clue, Food and Treasure all at once', ramp(1, 3, nc=1, color=2), draw(0.5, 3, eng=1, nc=0), survive(3, life=3, eng=1)),
 'Pawn of Ulamog': T('nontoken deaths make Spawn', wide(0.5, 3, eng=1)),
 'Caustic Caterpillar': T('sacrifice: destroy an artifact or enchantment', answer(3, 'destroy', hits='2', kinds='ae')),
 'Impulsive Pilferer': T('dies: Treasure; encore for hasty copies', ramp(1, 1, nc=1, color=2, kind='T'), second_life('encore: a hasty attacker per opponent', wide(1, 4))),
 'Juri, Master of the Revue': T('grows on every sacrifice; dies: shoots its power', tall(4, 2, cond=0.6), drain(3, 2)),
 'Lagomos, Hand of Hatred': T('a 2/1 hasty trampler every combat; tutors after five deaths', wide(2, 3, eng=1), scale(tutor('hand', 'a', 3, eng=1, slow=1), 0.3)),
 'Prossh, Skyraider of Kher': T('5/5 flier; cast makes six 0/1 Kobolds to sacrifice', tall(5, 6), evasive(5, 'fly'), wide(0.5, 6)),
 'Pitiless Plunderer': T('your creatures dying make Treasure', ramp(1, 4, nc=1, color=2)),
 'From Beyond': T('a Scion every upkeep', wide(1, 4, eng=1)),
 'Awakening Zone': T('a Spawn every upkeep', wide(0.5, 3, eng=1), ramp(1, 3, nc=1, kind='T')),
 'Putrefy': T('destroy an artifact or creature', answer(3, 'destroy', hits='2', inst=1, kinds='ca')),
 "Brass's Bounty": T('a Treasure per land (about 8)', ramp(8, 7, nc=1, color=2, kind='T')),
 'Plaguecrafter': T('everyone sacrifices a creature or planeswalker', answer(3, 'edict', cond=0.7, kinds='cp')),
 'Carrion Feeder': T('free sacrifice outlet that grows', survive(1, sac=1, sacfree=1)),
 'Swiftfoot Boots': T('hexproof and haste', survive(2, prot1=1, hexp=1, eng=1)),
 'Krenko, Tin Street Kingpin': T('attacks make Goblins equal to his power', wide(3, 3, eng=1)),
 "Chandra's Ignition": T('a creature hits every other creature and each opponent for its power', answer(5, wipe=1, oneside=0.5), drain(7, 5), finish('Burst', 15, 5, cond=0.6, label='Finish: a huge Korvold hits each opponent for his power')),
 'Village Rites': T('sacrifice a creature: draw 2', draw(2, 1, imm=1, nc=0), survive(1, sac=1, inst=1)),
 'Tireless Provisioner': T('landfall: Treasure or Food', ramp(1, 3, nc=1, color=2)),
 'Mossfire Valley': T('R/G filter land', land(1, C)),
 'Sol Ring': T('1 mana for 2', ramp(2, 1, imm=1, nc=1)),
 'Moldervine Reclamation': T('deaths gain 1 and draw', draw(2, 5, eng=1)),
 'Rampant Growth': T('basic onto the battlefield', ramp(1, 2, nc=1, color=2, land=1, kind='L')),
 'Golgari Signet': T('signet', ramp(1, 2, imm=1, color=1)),
 'Sakura-Tribe Elder': T('sacrifice for a basic', ramp(1, 2, nc=1, color=2, land=1, kind='L')),
 'Mahadi, Emporium Master': T('Treasure per creature that died this turn', ramp(1, 3, nc=1, color=2)),
 'Ulvenwald Mysteries': T('nontoken deaths make Clues; Clues make Soldiers', draw(1, 3, eng=1, nc=0), wide(1, 3, eng=1, cost=1)),
 'Dragonskull Summit': T('B/R check land', land(1, C, 0.6)),
 'Roiling Regrowth': T('instant: sacrifice a land for two basics', ramp(1, 3, imm=1, nc=1, color=2, land=1, kind='L')),
 'Jungle Hollow': T('tapped B/G gain land', land(1, C, 'T')),
 'Reassembling Skeleton': T('comes back for 2: endless sacrifice fodder', survive(2, comeback=1, eng=1)),
 'Garruk, Cursed Huntsman': T('planeswalker: two 2/2 Wolves a turn, or kill and draw', wide(4, 6, eng=1), answer(6, 'destroy'), draw(1, 6)),
 'Terramorphic Expanse': T('fetch a basic, tapped', land(2, C, 'T')),
 'Arcane Signet': T('any commander color', ramp(1, 2, imm=1, nc=1, color=2)),
 "Commander's Sphere": T('any commander color; sacrifice to draw', ramp(1, 3, imm=1, nc=1, color=2)),
 'Find // Finality': T('two creatures back to hand, or a one-sided -4/-4 sweep', draw(2, 2, src='S'), answer(6, wipe=1, oneside=0.5)),
 'Woe Strider': T('Goat to sacrifice, free scry outlet, escapes back', survive(3, sac=1, sacfree=1, comeback=1), select(3, scry=1, eng=1)),
 'Evolving Wilds': T('fetch a basic, tapped', land(2, C, 'T')),
 'Rhythm of the Wild': T('creature spells can\'t be countered; riot (haste or a counter)', gives_ev(0, 'fly', 3, eng=1, label='Reach: team haste'), board(1, 5, 3)),
 'Dig Up': T('basic to hand, or cleave: tutor any card', tutor('hand', 'a', 4)),
 'Priest of Forgotten Gods': T('sacrifice two: drain 2, edict, BB and a card', answer(2, 'edict', eng=1, cond=0.6), draw(1, 2, eng=1, restr=1), drain(2, 2)),
 'Golden Egg': T('draws a card; sacrifice for mana or life', draw(1, 2), ramp(1, 2, color=2, kind='T')),
 'Butcher of Malakir': T('5/4 flier; your creatures dying make each opponent sacrifice',
    tall(5, 7), evasive(5, 'fly'), answer(7, 'edict', extra=2, eng=1, cond=0.75)),
 'Mayhem Devil': T('every sacrifice (anyone\'s) pings', drain(4, 3), answer(3, 'damage', eng=1, cond=0.5)),
 'Springbloom Druid': T('sacrifice a land for two basics', ramp(1, 3, nc=1, color=2, land=1, kind='L')),
 'Spawning Pit': T('free sacrifice outlet; every two sacrifices make a 2/2 to sacrifice again (each one a Korvold card)', survive(2, sac=1, sacfree=1), wide(1, 2, eng=1, cost=1)),
 'Primal Growth': T('basic, or two with a sacrificed creature', ramp(1.5, 3, nc=1, color=2, land=1, kind='L')),
 'Taste of Death': T('everyone sacrifices three creatures', answer(6, 'edict', extra=2, cond=0.7)),
 'Zulaport Cutthroat': T('your creatures dying drain 1', drain(4, 2)),
 'Outland Liberator // Frenzied Trapbreaker': T('sacrifice: destroy an artifact or enchantment', answer(2, 'destroy', hits='2', kinds='ae')),
 'Goblin Bombardment': T('sacrifice a creature: 1 damage to any target', finish('Burst', 10, 2, eng=1), survive(2, sac=1, sacfree=1), answer(2, 'damage', eng=1, cond=0.4)),
 'Cultivate': T('two basics', ramp(1.5, 3, nc=1, color=2, mixed=1, land=1, kind='L')),
 'Farseek': T('fetches a typed dual', ramp(1, 2, nc=1, color=2, land=1, kind='L')),
 'Vindictive Vampire': T('your creatures dying ping each opponent', drain(6, 4)),
 'Wood Elves': T('Forest onto the battlefield (typed duals)', ramp(1, 3, nc=1, color=2, land=1, kind='L')),
 'Deadly Dispute': T('instant: sacrifice for two cards and a Treasure', draw(2, 2, imm=1), ramp(1, 2, imm=1, color=2, kind='T')),
 'Falkenrath Noble': T('flier; any creature dying drains 1', evasive(2, 'fly'), drain(5, 4)),
 'Thrashing Brontodon': T('3/4; sacrifice: destroy an artifact or enchantment', answer(3, 'destroy', hits='2', kinds='ae')),
 'Stomping Ground': T('R/G shock land', land(1, C, life=1, typed=1)),
 'Blighted Woodland': T('sacrifice for two basics', land(0, C), ramp(1, 4, color=2, land=1, kind='L')),
 'Deathsprout': T('instant: destroy a creature, ramp a basic', answer(4, 'destroy', inst=1), ramp(1, 4, imm=1, color=2, land=1, kind='L')),
 'Viscera Seer': T('free sacrifice outlet, scry 1', survive(1, sac=1, sacfree=1), scale(select(1, scry=1, eng=1), 0.5)),
 'Judith, the Scourge Diva': T('team +1/+0; nontoken deaths ping', board(1, 8, 3), drain(3, 3), answer(3, 'damage', eng=1, cond=0.3)),
 'Overgrown Tomb': T('B/G shock land', land(1, C, life=1, typed=1)),
 'Poison-Tip Archer': T('reach deathtouch; any creature dying drains 1', drain(5, 4), survive(4, tough=3, bdt=1, bfly=1)),
 'Temple of Malady': T('tapped B/G scry land', land(1, C, 'T'), select(0, scry=1, onland=1)),
 'Victimize': T('sacrifice one: return two creatures', survive(3, ret=2)),
 'Gluttonous Troll': T('trample; Foods; sacrifice permanents to pump', tall(5, 4, cond=0.8), evasive(5, 'trample'), survive(4, life=3)),
 'Gruul Guildgate': T('tapped R/G', land(1, C, 'T')),
 'Jund Panorama': T('fetch a basic, tapped', land(1, C, 'T')),
 'Fleshbag Marauder': T('everyone sacrifices a creature', answer(3, 'edict', cond=0.7)),
 'Kingpin, Wilson Fisk': T('3/6 menace; two Treasures on your first sacrifice each turn', ramp(2, 4, nc=1, color=2), evasive(3, 'menace')),
}

# 0.12.89 commander engine: these entries on the commander count x2 (always available from the command zone)
META['cmd_engine'] = {'Korvold, Fae-Cursed King': ['draw']}

# 0.12.362 tag audit (Kyle): effects the cards do that had no tag yet, and tags that didn't fit
add_tags(TAGS, "Commander's Sphere", 'sacrifice to draw', draw(0.3, 3))
add_tags(TAGS, 'Moldervine Reclamation', '1 life per death', survive(5, life=2, eng=1))

# 0.12.729 (Kyle) tag audit: things the card text does that the tags missed
add_tags(TAGS, 'Swiftfoot Boots', 'haste for the creature wearing it', gives_ev(0, 'fly', 2, eng=1, cost=1, label='Reach: haste for one creature (equipment)'))

# 0.12.939 missed-tag audit: effects in the card text that a rule or a same-effect card already scores
add_tags(TAGS, 'Bastion of Remembrance', 'a 1/1 on ETB', wide(1, 3))
add_tags(TAGS, 'Pawn of Ulamog', '', ramp(1, 3, kind='T'))
add_tags(TAGS, 'From Beyond', '', ramp(1, 4, nc=1, kind='T'))
add_tags(TAGS, 'Priest of Forgotten Gods', '', scale(ramp(2, 2, kind='E'), 0.4))
