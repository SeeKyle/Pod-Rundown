from formulas import *
C = 3
META = {'file': 'Casino_and_Resort', 'deck': 'Dice Boys Casino', 'icon': '🎰', 'owner': 'Kyle', 'colors': 3, 'cmdr': ['Mr. House, President and CEO'], 'secret': [], 'archetype': 'Dice and Treasure', 'board': 12, 'creatures': 7}
TAGS = {
 "Mr. House, President and CEO": T('rolls of 4+ make 3/3 Robots (6+ adds a Treasure); 4, tap: roll a die plus one per Treasure mana spent', wide(3, 3, eng=1, cost=1), ramp(0.5, 3, nc=0, color=2), survive(3, tough=4)),
 "Caves of Koilos": T('W/B pain land', land(1, C, life=1)),
 "Shineshadow Snarl": T('W/B snarl', land(1, C, 0.6)),
 "Shadowblood Ridge": T('B/R filter land', land(1, C)),
 "Fetid Heath": T('W/B filter land', land(1, C)),
 "Foreboding Ruins": T('B/R snarl', land(1, C, 0.6)),
 "Castle Embereth": T('R castle; team +1/+0', land(0, C, 0.8), board(1, 8, 3, cond=0.5)),
 "Vault of the Archangel": T('colorless; team deathtouch and lifelink', land(0, C, flex=1), survive(4, life=2, eng=1)),
 "Bojuka Bog": T('tapped B; exiles a graveyard', land(0, C, 'T'), answer(0, denial=1, kinds='g')),
 "Command Tower": T('any commander color', land(2, C)),
 "Temple of Silence": T('tapped W/B scry land', land(1, C, 'T'), select(0, scry=1, onland=1)),
 "Tainted Peak": T('B/R with a Swamp', land(1, C)),
 "Sokenzan, Crucible of Defiance": T('R; channel for two hasty Spirits', land(0, C), scale(wide(2, 0), 0.5)),
 "Exotic Orchard": T('colors opponents\' lands make', land(2, C)),
 "Dragonskull Summit": T('B/R check land', land(1, C, 0.6)),
 "Spire of Industry": T('any color with an artifact out', scale(land(3, C, life=1), 0.75)),
 "Tainted Field": T('W/B with a Swamp', land(1, C)),
 "Arid Mesa": T('R/W fetch', land(1, C, life=1, flex=1)),
 "Unexpected Windfall": T('instant: discard 1, draw 2, two Treasures', draw(1, 4, imm=1), ramp(2, 4, imm=1, nc=1, color=2, kind='T')),
 "Shiny Impetus": T('aura: +2/+2 and goaded; a Treasure each time it attacks', politics(3, goad1=1, eng=1), ramp(1, 3, nc=1, color=2)),
 "Goldspan Dragon": T('hasty flier; Treasure on attack; Treasures make two mana', tall(4, 5, haste=1), evasive(4, 'fly'), ramp(2, 5, nc=1, color=2)),
 "Wyll, Blade of Frontiers": T('roll an extra die and drop the lowest; grows when you roll', feeds('threats', eng=1, what='better dice'), tall(4, 2, cond=0.5)),
 "Losheel, Clockwork Scholar": T('artifact creatures entering draw once a turn; attacking artifact creatures take no combat damage', draw(1, 3, eng=1, restr=1), survive(3, prevent=1)),
 "Pitiless Plunderer": T('your creatures dying make Treasure', ramp(1, 4, nc=1, color=2)),
 "Barbarian Class": T('roll an extra die and drop the lowest; level 2 pumps on rolls; level 3 team haste', feeds('threats', eng=1, what='better dice'), gives_ev(0, 'fly', 4, eng=1, label='Reach: team haste (level 3)')),
 "Hellkite Tyrant": T('flying trample; steals artifacts on hit; 20 artifacts wins', tall(6, 6), evasive(6, 'fly', two=1), answer(6, 'steal', eng=1, cond=0.5, kinds='a'), finish('Alt Win', 0, 6, cond=0.4)),
 "Big Score": T('instant: discard 1, draw 2, two Treasures', draw(1, 4, imm=1), ramp(2, 4, imm=1, nc=1, color=2, kind='T')),
 "Phyrexian Scriptures": T('saga: one creature becomes an artifact, then destroy all nonartifact creatures, then exile opponents\' graveyards', answer(4, wipe=1, oneside=0.5, kinds='cg')),
 "Professional Face-Breaker": T('menace; hits make Treasure; sacrifice Treasure: impulse draw', ramp(1, 3, nc=1, color=2), draw(1, 3, eng=1, src='S', thisturn=1)),
 "Night Shift of the Living Dead": T('nudge die rolls by 1 for 1 life; 6s make Zombies', feeds('threats', eng=1, what='turns 3s into 4s and 5s into 6s'), wide(2, 4, eng=1)),
 "Rain of Riches": T('two Treasures; first Treasure spell each turn cascades', ramp(2, 5, kind='T', color=2), draw(1, 5, eng=1, restr=1, label='Cascade: a free spell each turn (MV:5)')),
 "Inspiring Leader": T('background: your commander gives creature tokens +2/+2', board(2, 8, 3, cond=0.8)),
 "Sol Ring": T('1 mana for 2', ramp(2, 1, imm=1, nc=1)),
 "Xorn": T('every Treasure batch makes one more', ramp(1, 3, nc=0, color=2)),
 "Descent into Avernus": T('everyone gets growing Treasures and damage each upkeep', ramp(2, 3), drain(6, 3, cond=0.6)),
 "Revel in Riches": T('opposing creatures dying make Treasure; ten Treasures wins', ramp(1, 5, nc=1, color=2), finish('Alt Win', 0, 5, cond=0.5)),
 "Alchemist's Talent": T('two Treasures; Treasures make two; level 3: Treasure spells burn each opponent', ramp(2, 4, nc=1, color=2), drain(6, 4, cond=0.6)),
 "Lobelia Sackville-Baggins": T('flash menace; eat a dying opposing creature for Treasures', ramp(2, 3, kind='T', color=2), answer(3, denial=1, inst=1, kinds='g')),
 "Mastermind Plum": T('attack: exile a graveyard card (artifact = Treasure); Treasure spells draw', draw(1, 3, eng=1, restr=1), answer(3, denial=1, eng=1, kinds='g')),
 "Collector's Vault": T('2, tap: loot and a Treasure', select(2, loot=1, eng=1), ramp(0.5, 2, nc=1, color=2)),
 "Grim Hireling": T('combat damage makes two Treasures; sacrifice X Treasures: -X/-X', ramp(2, 4, nc=0, color=2), answer(4, 'destroy', cond=0.6)),
 "Academy Manufactor": T('Clue, Food and Treasure all at once', ramp(1, 3, nc=1, color=2), draw(0.5, 3, eng=1, nc=0), survive(3, life=3, eng=1)),
 "Chromatic Lantern": T('any-color rock; all lands tap for any color', ramp(1, 3, imm=1, nc=1, color=2), fixing(4, C)),
 "Smaug the Magnificent": T('hasty flier; Treasure every upkeep; attack deals damage equal to Treasures', tall(4, 4, haste=1), evasive(4, 'fly'), ramp(1, 4, nc=0, color=2), drain(4, 4)),
 "Smaug, Wicked Worm": T('5/5 flier; Treasures for opposing artifacts; Treasure spells draw', tall(5, 5), evasive(5, 'fly'), ramp(2, 5, kind='T', color=2), draw(1, 5, eng=1, restr=1)),
 "Alibou, Ancient Witness": T('artifact creatures have haste; artifact attacks ping and scry by tapped artifacts', drain(4, 5), select(5, scry=2, eng=1), gives_ev(0, 'fly', 5, eng=1, label='Reach: Robot haste')),
 "Dispatch": T('tap a creature; exile it with three artifacts', answer(1, 'exile', inst=1, cond=0.85)),
 "Chandra's Ignition": T('a creature hits every other creature and each opponent for its power', answer(5, wipe=1, oneside=0.5), drain(7, 5), finish('Burst', 15, 5, cond=0.6, label='Finish: a huge Korvold hits each opponent for his power')),
 "Plargg, Dean of Chaos // Augusta, Dean of Order": T('rummage; 5: cast a free spell off the top (or Augusta: attack untaps and pumps)', select(2, loot=1, eng=1), draw(0.5, 2, eng=1, restr=1)),
 "Fain, the Broker": T('sacrifice for counters, counters for Treasure, artifacts for fliers', ramp(1, 3, nc=0, color=2), survive(3, sac=1)),
 "The Misty Mountains Cold": T('saga: a Treasure each chapter; four Treasures make a 6/6 Dragon', ramp(1, 3, kind='L', color=2), tall(6, 3, cond=0.6), evasive(6, 'fly')),
 "Parker Luck": T('end step: two players lose life and draw', draw(1, 3, eng=1, nc=0), drain(3, 3), bargain()),
 "Gadrak, the Crown-Scourge": T('5/4 flier for 3 (attacks with four artifacts); Treasures for deaths',
    ramp(1, 3, nc=1, color=2, kind='T'), tall(5, 3, cond=0.5), scale(evasive(5, 'fly'), 0.5)),
 "Marionette Master": T('fabricate 3 (counters make it a 7/7); every Treasure or artifact you lose drains an opponent its power', drain(14, 6), tall(7, 6, cond=0.6)),
 "Mangara, the Diplomat": T('lifelink; draws when two creatures attack you or someone casts a second spell', draw(1, 4, eng=1, restr=1), politics(4, fort=1)),
 "Keen Duelist": T('upkeep: you and an opponent each draw and lose life', draw(1, 2, eng=1, nc=0), drain(3, 2)),
 "Ancient Gold Dragon": T('[Mr. House: rolls 4+ make Robots] 7/10 flier; hits roll a d20 for that many 1/1 fliers', tall(7, 7, 'P'), evasive(7, 'fly'), wide(10, 7, eng=1), swing('M', 7, what='d20 flying army'), scale(wide(3, 3, eng=1), 0.85), scale(ramp(1, 3, kind='T', color=2), 0.75)),
 "Ancient Copper Dragon": T('[Mr. House: rolls 4+ make Robots] 6/5 flier; hits roll a d20 for that many Treasures', tall(6, 6, 'P'), evasive(6, 'fly'), ramp(5, 6, nc=0, color=2, kind='T'), scale(wide(3, 3, eng=1), 0.85), scale(ramp(1, 3, kind='T', color=2), 0.75)),
 "Vexing Puzzlebox": T('[Mr. House: rolls 4+ make Robots] any-color rock that rolls a d20 each tap (Mr. House trigger); 100 counters fetch an artifact', ramp(1, 3, nc=1, color=2), feeds('threats', eng=1, what='a die roll every turn')),
 "Component Pouch": T('[Mr. House: rolls 4+ make Robots] rolls d20 for counters, spends them for two colored mana', ramp(1, 3, nc=1, color=2), feeds('threats', eng=1, what='a die roll every turn'), scale(wide(3, 3, eng=1), 0.85), scale(ramp(1, 3, kind='T', color=2), 0.75)),
 "Delina, Wild Mage": T('[Mr. House: rolls 4+ make Robots] attack: roll d20 for a hasty attacking token copy (15+ roll again)', wide(4, 4, eng=1), scale(wide(3, 3, eng=1), 0.85), scale(ramp(1, 3, kind='T', color=2), 0.75)),
 "Hoarding Ogre": T('[Mr. House: rolls 4+ make Robots] attack: roll d20 for one to three Treasures', ramp(1.5, 4, nc=0, color=2), scale(wide(3, 3, eng=1), 0.85), scale(ramp(1, 3, kind='T', color=2), 0.75)),
 "Chaos Dragon": T('[Mr. House: rolls 4+ make Robots] 4/4 flying haste for 3; attacks each turn (a d20 picks who)', tall(4, 3, haste=1), evasive(4, 'fly'), scale(wide(3, 3, eng=1), 0.85), scale(ramp(1, 3, kind='T', color=2), 0.75)),
 "Myrkul's Edict": T('[Mr. House: rolls 4+ make Robots] d20 edict: one opponent, each opponent, or their biggest', answer(2, 'edict', extra=1, cond=0.8), scale(wide(3, 3, eng=0), 0.85), scale(ramp(1, 3, kind='T', color=2), 0.75)),
 "Treasure Chest": T('[Mr. House: rolls 4+ make Robots] 4, sacrifice: d20 for five Treasures, 3 cards, or a tutor', ramp(2, 3, kind='T', color=2), draw(1, 7), scale(wide(3, 3, eng=0), 0.85), scale(ramp(1, 3, kind='T', color=2), 0.75)),
 "Danse Macabre": T('[Mr. House: rolls 4+ make Robots] everyone sacrifices a nontoken creature; roll to steal one or two of them', answer(5, 'edict', extra=2, kinds='c'), survive(5, ret=1), scale(wide(3, 3, eng=0), 0.85), scale(ramp(1, 3, kind='T', color=2), 0.75)),
 "Revivify": T('[Mr. House: rolls 4+ make Robots] roll d20: creatures that died this turn come back to hand (15+: to the battlefield)', survive(3, ret=2, inst=1), scale(wide(3, 3, eng=0), 0.85), scale(ramp(1, 3, kind='T', color=2), 0.75)),
 "Wyll's Reversal": T('[Mr. House: rolls 4+ make Robots] instant: redirect a spell or ability (15+ also copy it)', answer(3, counter='soft', inst=1, kinds='s'), politics(3, redirect=1, inst=1), scale(wide(3, 3, eng=0), 0.85), scale(ramp(1, 3, kind='T', color=2), 0.75)),
 "Attempted Murder": T('[Mr. House: rolls 4+ make Robots] roll X d6: evens shrink a creature, odds make flying Storm Crows', answer(4, 'destroy', cond=0.6), wide(2, 4), scale(wide(3, 3, eng=0), 1.5), scale(ramp(1, 3, kind='T', color=2), 0.6)),
 "Ebony Fly": T('[Mr. House: rolls 4+ make Robots] rock; 4: rolls a d6 to become a flier', ramp(1, 2, nc=1), feeds('threats', eng=1, what='a die roll'), scale(wide(3, 3, eng=1), 0.5), scale(ramp(1, 3, kind='T', color=2), 0.2)),
 "Reckless Endeavor": T('[Mr. House: rolls 4+ make Robots] roll two d12: one result hits every creature, the other makes Treasures', answer(7, wipe=1, cond=0.7), ramp(6, 7, kind='T', color=2), scale(wide(3, 3, eng=0), 1.5), scale(ramp(1, 3, kind='T', color=2), 1.3)),
 "Grave Endeavor": T('[Mr. House: rolls 4+ make Robots] two d10: reanimate with counters, drain the other result', survive(7, ret=1, inst=1), drain(6, 7), scale(wide(3, 3, eng=0), 1.4), scale(ramp(1, 3, kind='T', color=2), 1.2)),
 "Valiant Endeavor": T('[Mr. House: rolls 4+ make Robots] two d6: destroy creatures at or above one, make Knights equal to the other', answer(6, wipe=1, cond=0.7), wide(8, 6), scale(wide(3, 3, eng=0), 1.0), scale(ramp(1, 3, kind='T', color=2), 0.4)),
 "Bucknard's Everfull Purse": T('[Mr. House: rolls 4+ make Robots] roll d4 Treasures, then it passes right', ramp(2.5, 2, nc=1, color=2, kind='T'), politics(2, hug=1), scale(wide(3, 3, eng=1), 0.25), scale(ramp(1, 3, kind='T', color=2), 0.1)),
 "Lightfoot Rogue": T('[Mr. House: rolls 4+ make Robots] rolls a d20 every attack: deathtouch, sometimes more', body(2, 1), survive(2, tough=1, bdt=1), scale(wide(3, 3, eng=1), 0.85), scale(ramp(1, 3, kind='T', color=2), 0.75)),
 "Berserker's Frenzy": T('[Mr. House: rolls 4+ make Robots] two d20: force blocks, or choose how everyone blocks', finish('Burst', 6, 3, inst=1, cond=0.6), scale(wide(3, 3), 1.7), scale(ramp(1, 3, kind='T', color=2), 1.5)),
 "In Garruk's Wake": T('one-sided wipe of creatures and planeswalkers', answer(9, wipe=1, oneside=1, kinds='cp')),
 "Drach'Nyen": T('exile a creature; equipped creature gets its power and menace', answer(6, 'exile'), pump(4, 6, equip=2)),
 "Take the Bait": T('fog an attack, goad them all and give them another combat', survive(4, fog=1, inst=1), politics(4, goadall=1, inst=1)),
 "Arcane Signet": T('any commander color', ramp(1, 2, imm=1, nc=1, color=2)),
 "Read the Bones": T('scry 2, draw 2', draw(2, 3), select(3, scry=2)),
}

# 0.12.89 commander engine: these entries on the commander count x2 (always available from the command zone)
META['cmd_engine'] = {'Mr. House, President and CEO': ['wide', 'ramp']}

# 0.12.362 tag audit (Kyle): lands can only add this deck's own colors
fix_land(TAGS, 'Spire of Industry', C, k=0.75, life=1)

# 0.12.362 tag audit (Kyle): effects the cards do that had no tag yet, and tags that didn't fit
add_tags(TAGS, 'Professional Face-Breaker', 'menace', evasive(2, 'menace'))
add_tags(TAGS, 'Lobelia Sackville-Baggins', 'menace', evasive(2, 'menace'))
# 0.12.647 (Kyle) tag audit: bottom-10 review, effects the tags had missed
add_tags(TAGS, 'Mangara, the Diplomat', 'lifelink', survive(4, life=2))

# 0.12.729 (Kyle) tag audit: things the card text does that the tags missed
add_tags(TAGS, 'Alibou, Ancient Witness', 'artifact attacks shoot X damage at any target', answer(5, 'damage', hits='any', eng=1, cond=0.6))

# 0.12.939 missed-tag audit: effects in the card text that a rule or a same-effect card already scores
add_tags(TAGS, 'Fain, the Broker', '', scale(wide(2, 3, eng=1), 0.5), scale(evasive(2, 'fly'), 0.5))
add_tags(TAGS, 'Mastermind Plum', '', scale(ramp(1, 3, color=2), 0.3))

# 0.12.945 (Kyle) second tag pass
add_tags(TAGS, 'Descent into Avernus', 'everyone gets the Treasures', politics(3, hug=1, sym=1))
