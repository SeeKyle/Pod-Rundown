from formulas import *
C = 3
META = dict(file='Mechanized_Mayhem', deck='Mechanized Mayhem', icon='🥚', owner='Cheez', colors=C,
            cmdr=['Dr. Eggman'], secret=[], archetype='Robots & Vehicles', board=12, creatures=4)
V = 0.75  # crew 3+ vehicle
TAGS = {
 'Dr. Eggman': T('3/6 flier; draws each end step, opponents discard or let you drop a Robot/Vehicle',
    draw(1, 5, eng=1), cheat(4, 0, 5, choose=1, stays=1, odds=0.5, eng=1),
    answer(5, denial=1, discard=1, eng=1, cond=0.5, kinds=''), evasive(3, 'fly')),
 'Walking Skyscraper': T('8/8 trample, hexproof while untapped', tall(8, 7, hard=1), evasive(8, 'trample'), survive(7, hexp=1)),
 'Foreboding Steamboat': T('5/7 vehicle; ETB everyone exiles two creatures until it leaves',
    tall(5, 5), answer(5, 'exile', extra=3, cond=0.75), draw(0.5, 5, eng=1)),
 'Ultron, Machine Overlord': T('4/4 flier; Robots and Constructs +2/+2', board(2, 6, 5), evasive(4, 'fly')),
 'Cyclonus, the Saboteur // Cyclonus, Cybertronian Fighter': T('2/5 flier that connives; converts for extra beginning phases',
    evasive(5, 'fly'), finish('Extra Combat', 12, 4, eng=1, cond=0.5)),
 'Charcoal Diamond': T('tapped B rock', ramp(1, 2, nc=1, color=1)),
 'Darksteel Ingot': T('indestructible any-color rock', ramp(1, 3, imm=1, nc=1, color=2)),
 'The Indomitable': T('6/6 trample vehicle; combat damage draws', scale(tall(6, 4), V), draw(1, 4, eng=1, restr=1)),
 'Noxious Gearhulk': T('5/4 menace; ETB destroy a creature', tall(5, 6), evasive(5, 'menace'), answer(6, 'destroy')),
 'Voltaic Servant': T('untaps an artifact each end step', ramp(1, 2, boost=True)),
 'Dragonskull Summit': T('B/R check land', land(1, C, 0.6)),
 'The Antiquities War': T('saga: dig for artifacts twice, then artifacts become 5/5s',
    draw(2, 4, restr=1), finish('Overrun', 15, 4)),
 'Goliath Truck': T('4/4 vehicle; pumps another attacker', tall(4, 4), board(2, 1, 4)),
 'Scrap Trawler': T('artifacts dying return smaller artifacts', scale(survive(3, ret=1, eng=1), 0.5)),
 'H.E.R.B.I.E. Scout Unit': T('2/1 flier; ETB draw and drop a land', draw(1, 4), ramp(1, 4, color=1, land=1, kind='L'), evasive(2, 'fly')),
 'Hoard Hauler': T('5/5 trample vehicle; Treasures per artifact they control',
    scale(tall(5, 4), V), evasive(5, 'trample'), scale(ramp(2, 4, nc=1, color=2, kind='T'), V)),
 'Temple of Epiphany': T('tapped U/R scry land', land(1, C, 'T'), select(0, scry=1, onland=1)),
 'One with the Machine': T('draw cards equal to your biggest artifact\'s MV', draw(7, 4)),
 'Chaos Defiler': T('5/4 trample; ETB and death destroy a permanent', tall(5, 5), evasive(5, 'trample'),
    answer(5, 'destroy', hits='any', extra=1, kinds='caep')),
 'Exterminator Magmarch': T('5/3 regenerator; copies single-target removal', tall(5, 4), survive(4, prot1=1, eng=1)),
 'Pentavus': T('makes 1/1 flying Pentavites', wide(4, 7, eng=1)),
 'Evolving Wilds': T('fetch a basic, tapped', land(2, C, 'T')),
 'Terramorphic Expanse': T('fetch a basic, tapped', land(2, C, 'T')),
 'Mechtitan Core': T('combine five artifacts into a 10/10 flying trample lifelink haste',
    tall(10, 7, 'B', haste=1, cond=0.5), scale(evasive(10, 'fly', two=1), 0.5)),
 'Careening Mine Cart': T('3/3 vehicle; attacks make Treasure', ramp(0.8, 3, nc=1, color=2)),
 "Cultivator's Caravan": T('any-color rock; 5/5 vehicle', ramp(1, 3, imm=1, nc=1, color=2), scale(tall(5, 3), V)),
 'Cyberdrive Awakener': T('4/4 flier; artifact creatures fly; ETB animates artifacts',
    gives_ev(12, 'fly', 6, eng=1), finish('Overrun', 12, 6)),
 'Gate Colossus': T('8/8, can\'t be blocked by small creatures', tall(8, 7), evasive(8, 'shadow'), survive(7, comeback=1)),
 'Combustible Gearhulk': T('6/6 first strike; opponent picks: you draw 3 or take mill damage',
    tall(6, 6), scale(draw(3, 6), 0.5), finish('Burst', 8, 6, cond=0.5)),
 'Living Brain, Mechanical Marvel': T('animates an artifact into a 3/3 each combat', wide(3, 4, eng=1)),
 "Smuggler's Copter": T('3/3 flying vehicle that loots', select(2, loot=1, eng=1), evasive(3, 'fly')),
 'Marching Duodrone': T('attacks: everyone makes a Treasure', scale(ramp(1, 2, nc=1, color=2), 0.5)),
 'Chief Engineer': T('artifact spells convoke', ramp(1.5, 2, boost=True)),
 'Watchful Automaton': T('2U: scry 1', select(3, scry=1, eng=1, nc=0)),
 'Sky Diamond': T('tapped U rock', ramp(1, 2, nc=1, color=1)),
 'Malevolent Chandelier': T('4/4 flier; tucks graveyard cards', tall(4, 6), evasive(4, 'fly'),
    answer(6, denial=1, eng=1, nc=0, kinds='g')),
 'Scuttling Butler': T('4/1, double strike with two multicolored permanents', tall(8, 3, cond=0.5)),
 'The Belligerent': T('5/5 vehicle; attacks: Treasure and play from the top',
    scale(tall(5, 4), V), scale(ramp(1, 4, nc=1, color=2), V), scale(draw(1, 4, eng=1, src='S', thisturn=1), V)),
 'Steel Overseer': T('counter on each artifact creature every turn', board(1, 5, 2)),
 'Weatherlight': T('4/5 flying vehicle; digs for historic cards', scale(evasive(4, 'fly'), V),
    select(4, dig=5, eng=1, slow=1)),
 'Rolling Hamsphere': T('vehicle that makes Hamsters and shoots on attack',
    scale(wide(3, 7, eng=1), V), drain(4, 7)),
 'Mindlink Mech': T('4/3 flying vehicle copy', evasive(4, 'fly')),
 'Crackdown Construct': T('grows whenever you crew or activate abilities', tall(5, 3, cond=0.75)),
 'Depthshaker Titan': T('animates artifacts; artifact creatures get melee, trample, haste',
    gives_ev(12, 'trample', 7, eng=1), finish('Overrun', 12, 7)),
 'Vision, Spectral Synthezoid': T('2/5 flier; once each turn casts a noncreature or Robot spell from hand for free', evasive(2, 'fly'), cheat(4, 0, 8, eng=1, odds=0.8)),   # 0.12.420 (Kyle): in for Armored Transport
 'Dismal Backwater': T('tapped U/B gain land', land(1, C, 'T')),
 'Golem Artisan': T('2: pump or give flying/trample/haste to an artifact creature',
    gives_ev(6, 'fly', 5, eng=1, cost=1)),
 'Barbed Servitor': T('indestructible suspect; draws on hit; damage to it hits an opponent',
    draw(0.7, 4, eng=1, nc=0), evasive(1, 'menace')),
 'Skysovereign, Consul Flagship': T('6/5 flying vehicle; 3 damage to a creature on ETB and attack',
    scale(tall(6, 5), V), evasive(6, 'fly'), answer(5, 'damage', hits='2', eng=1, kinds='cp')),
 'Mighty Servant of Leuk-o': T('6/6 trample ward vehicle; crewed by two draws 2 on hit',
    tall(6, 3, hard=1, cond=V), evasive(6, 'trample'), scale(draw(1, 3, eng=1, restr=1), V)),
 'Foundry Inspector': T('artifact spells cost 1 less', ramp(1.2, 3, imm=1, boost=True)),
 'Panther Robot': T('8/8 reach trample with affinity (about MV:3 here)', tall(8, 3), evasive(8, 'trample')),
 'Thundersteel Colossus': T('7/7 trample haste vehicle', tall(7, 7, haste=1), evasive(7, 'trample')),
 'Rise and Shine': T('overload: every noncreature artifact becomes a 4/4', wide(12, 6), swing('M', 6, what='every artifact becomes a 4/4')),
 'Futurist Sentinel': T('6/6 vehicle', scale(tall(6, 4), V)),
 "Commander's Sphere": T('any commander color; sacrifice to draw', ramp(1, 3, imm=1, nc=1, color=2)),
 'Surgehacker Mech': T('5/5 menace vehicle; ETB damage to a creature', scale(tall(5, 4), V), evasive(5, 'menace'),
    answer(4, 'damage', big=1, hits='2', kinds='cp')),
 'Toxic Deluge': T('all creatures -X/-X (vehicles dodge it)', answer(3, wipe=1, oneside=1, kinds='c')),
 'Swiftwater Cliffs': T('tapped U/R gain land', land(1, C, 'T')),
 'Mobilizer Mech': T('3/4 flying vehicle; animates another vehicle', evasive(3, 'fly')),
 'Masterful Replication': T('instant: two 3/3 Golems or copy an artifact', wide(6, 6)),
 'Marionette Master': T('fabricate 3; artifacts dying drain', wide(3, 6), drain(4, 6)),
 'Dauntless Scrapbot': T('3/1 Robot; exiles every opponent graveyard; Lander token for a basic later', answer(3, hits='any', kinds='g'), ramp(1, 5, nc=1, land=1, kind='L')),   # 0.12.420 (Kyle): in for Night Market Guard
 'Bloodfell Caves': T('tapped B/R gain land', land(1, C, 'T')),
 'Izzet Guildgate': T('tapped U/R gate', land(1, C, 'T')),
 "Tezzeret's Gatebreaker": T('digs 5; sacrifice: team can\'t be blocked',
    gives_ev(12, 'unblock', 4, oneoff=1, cost=1), select(4, dig=5)),
 'Treasure Keeper': T('dies: free spell MV 3 or less', cheat(2.5, 0, 4, kind='L')),
 'Traxos, Scourge of Kroog': T('7/7 trample that untaps on historic spells', tall(7, 4), evasive(7, 'trample')),
 'Workshop Assistant': T('dies: return an artifact', survive(3, ret=1)),
 'Tezzeret, Master of the Bridge': T('planeswalker: creatures get affinity; +2 drains X per artifact',
    ramp(3, 6, boost=True), drain(24, 6, cond=0.5), survive(6, ret=1)),
 'Davros, Dalek Creator': T('3/4 menace; makes Daleks and draws when opponents lose 3+',
    scale(wide(3, 4, eng=1), 0.5), scale(draw(0.5, 4, eng=1, restr=1), 0.5), evasive(3, 'menace')),
 'Sol Ring': T('1 mana for 2', ramp(2, 1, imm=1, nc=1)),
 'Arcane Signet': T('any commander color', ramp(1, 2, imm=1, nc=1, color=2)),
 'Exotic Orchard': T('colors opponents\' lands make', land(2, C)),
 'Blood Crypt': T('B/R shock land', land(1, C, life=1)),
 'Dimir Aqueduct': T('bounce land, taps for 2', ramp(1, 0, nc=1, color=1, label='Ramp (1) bounce land')),
 'Izzet Boilerworks': T('bounce land, taps for 2', ramp(1, 0, nc=1, color=1, label='Ramp (1) bounce land')),
}

# 0.12.89 commander engine: these entries on the commander count x2 (always available from the command zone)
META['cmd_engine'] = {'Dr. Eggman': ['draw', 'cheat']}

# 0.12.362 tag audit (Kyle): effects the cards do that had no tag yet, and tags that didn't fit
add_tags(TAGS, "Commander's Sphere", 'sacrifice to draw', draw(0.3, 3))

# 0.12.362 tag audit (Kyle): effects the cards do that had no tag yet, and tags that didn't fit
add_tags(TAGS, 'Cyberdrive Awakener', 'its own 4/4 flying body', tall(4, 6), evasive(4, 'fly'))
add_tags(TAGS, 'Pentavus', 'flying Pentavites', evasive(3, 'fly'))

# 0.12.729 (Kyle) tag audit: things the card text does that the tags missed
add_tags(TAGS, 'Depthshaker Titan', '5/5 body', tall(5, 7))
add_tags(TAGS, 'Rolling Hamsphere', 'every attack shoots X damage at any target', answer(7, 'damage', hits='any', eng=1, cond=0.6))

# 0.12.945 (Kyle) second tag pass
add_tags(TAGS, 'Marching Duodrone', '', politics(2, hug=1, sym=1))
