from formulas import *
C = 2
META = {'file': 'Sivriss', 'deck': 'Snnnnnake in the Grass', 'icon': '🐍', 'owner': 'Kyle', 'colors': 2, 'cmdr': ['Sivriss, Nightmare Speaker', 'Clan Crafter'], 'secret': [], 'archetype': 'Equipment Sacrifice', 'board': 6, 'creatures': 4}
# Kyle's Sivriss + Clan Crafter with secret commanders in the 99 (Shirei, Tetsuko, Laboratory Maniac, Doctor Doom). Kyle named it December 24.
# Sivriss's ability is scored as a split: about half the cards come to hand, the other half cost an opponent 3 life each.
# "One more Sivriss" (untappers) = another use of that ability, x0.7 because it only works with a good tap creature out.
def again(mv, k=0.7, n=1.5): return scale(draw(n, mv, eng=1, restr=1, label=f'Draw ({n:g}/turn): one more use of Sivriss, Doom or Donatello (MV:{mv})'), k)
S = 7   # Sivriss's usual power once she is suited up a little
TAGS = {
 # ---- commanders
 "Sivriss, Nightmare Speaker": T('tap, sacrifice: each opponent hands you a card or pays 3 life', draw(1.5, 4, eng=1, restr=1), drain(4.5, 4), body(3, 3)),
 "Clan Crafter": T('2 and an artifact: a counter on Sivriss and a card, at instant speed', draw(1, 2, eng=1, imm=1, restr=1), board(2, 1, 2, label='Threat: Sivriss grows every turn (+1 counter, stacking) (MV:2)')),
 # ---- secret commanders
 "Shirei, Shizo's Caretaker": T('creatures with 1 power or less come back every end step', survive(5, ret=2, eng=1), feeds('cards', eng=1, what='the same creature sacrificed every turn'), body(2, 2)),
 "Tetsuko Umezawa, Fugitive": T("creatures with 1 power or toughness can't be blocked", gives_ev(4, 'unblock', 2, eng=1), body(1, 3)),
 "Laboratory Maniac": T('win by drawing from an empty library', finish('Alt Win', 0, 3, cond=0.3), body(2, 2)),
 "Doctor Doom, Unrivaled": T('4/4 lifelink; tap to draw; wins with an empty library', tall(4, 4), draw(1, 4, eng=1), finish('Alt Win', 0, 4, cond=0.3)),
 # ---- equipment
 "Cranial Plating": T('+1/+0 per artifact (about 7), moves at instant speed for BB', pump(7, 2, equip=1, base=4)),
 "Sting, the Glinting Dagger": T('+1/+1 and haste; untaps Sivriss every combat', pump(1, 2, equip=2, base=4), again(2), gives_ev(0, 'fly', 2, eng=1, cost=1, label='Reach: haste for one creature (equipment)')),
 "Swiftfoot Boots": T('hexproof and haste', survive(2, prot1=1, hexp=1, eng=1), gives_ev(0, 'fly', 2, eng=1, cost=1, label='Reach: haste for one creature (equipment)')),
 "My Precious // Allure of Power": T('sacrifice a creature: draw two; then hexproof and unblockable equipment', gives_ev(S, 'unblock', 3, eng=1), survive(3, prot1=1, hexp=1, eng=1), draw(2, 2, imm=1, restr=1)),
 "Fireshrieker": T('equipment: double strike', pump(0, 3, equip=2, ds=1, base=5)),
 "Empyrial Plate": T('+1/+1 per card in hand (about 4)', pump(4, 2, equip=2, base=4)),
 "Rogue's Gloves": T('equipped hits draw', draw(1, 2, eng=1, restr=1)),
 "Mask of Riddles": T('equipment: fear, hits draw', gives_ev(S, 'shadow', 2, eng=1, cond=0.9), draw(1, 2, eng=1, restr=1)),
 "Basilisk Collar": T('deathtouch and lifelink (Syr Konrad and Perilous Myr use it too)', survive(1, life=3, eng=1)),
 "Trailblazer's Boots": T('equipment: nonbasic landwalk', gives_ev(S, 'walk', 2, eng=1)),
 "Aqueous Form": T("aura: can't be blocked, attacks scry", gives_ev(S, 'unblock', 1, oneoff=1), scale(select(1, scry=1, eng=1), 0.4)),
 "Key to the Side-Door": T("2, tap: a creature can't be blocked", gives_ev(S, 'unblock', 1, eng=1, cost=1)),
 "Ronin, Shadow Stalker": T('2 life: two mana for Equipment; sacrifice Equipment: -4/-4', scale(ramp(2, 3), 0.6), answer(3, 'damage', big=1, eng=1, nc=0, cond=0.5), body(3, 3)),
 "Whiplash, Vengeful Engineer": T('attacks drain the table for each Equipment on him', drain(4.5, 1, cond=0.7), body(2, 2)),
 "Lumengrid Sentinel": T('flier; artifacts entering tap a permanent', answer(3, 'bounce', hits='any', eng=1, nc=0, cond=0.5, kinds='cap'), evasive(1, 'fly')),
 # ---- untappers
 "Freed from the Real": T('U: untap Sivriss, Doom or Donatello again and again', again(3, 0.7, 2.5)),
 "Aura of Dominion": T('1 and tap a creature: untap Sivriss again', again(2, 0.7)),
 "Magewright's Stone": T('1, tap: untap a creature with a tap ability', again(2)),
 "Unwinding Clock": T("artifacts untap on every opponent's turn: Clan Crafter mana, Stone, Lux Cannon", scale(ramp(2, 4, nc=1), 0.6), again(4, 0.6)),
 "Chakram Retriever": T('every spell on your turn untaps a creature', again(5, 0.9), body(2, 4)),
 "Uncle Istvan": T("the perfect wall: creatures can't hurt him", survive(4, prevent=0.6, tough=3), body(1, 3)),
 # ---- counters
 "Donatello, Mutant Mechanic": T('tap: three counters on an artifact; they move when it is sacrificed', board(3, 1, 4), survive(4, rebuild=1, eng=1), body(3, 5)),
 "Iron Spider, Stark Upgrade": T('tap: a counter on every artifact creature; two counters and 2 draw a card', board(1, 3, 3), draw(0.5, 3, eng=1, restr=1), body(2, 3)),
 "Moxite Refinery": T('moves counters: onto Sivriss, or three charges for Lux Cannon', board(2, 1, 2, cond=0.6), answer(2, 'destroy', hits='any', eng=1, cond=0.2, kinds='caepl')),
 "Surge Conductor": T('every nontoken artifact entering proliferates', board(1, 2, 3), feeds('threats', eng=1, what='grows every counter on the team'), body(3, 2)),
 # ---- fodder
 "Baleful Strix": T('1/1 flier, deathtouch, draws', draw(1, 2, nc=0), evasive(1, 'fly')),
 "Perilous Myr": T('2 damage when it dies', answer(2, 'damage', inst=1, nc=0, cond=0.7, kinds='cp'), body(1, 1)),
 "Myr Moonvessel": T('gives its mana back when it dies', ramp(1, 1, kind='T'), body(1, 1)),
 "Servo Schematic": T('a Servo entering and another when sacrificed', wide(2, 2)),
 "Nimblewright Schematic": T('a Construct entering and another when sacrificed', wide(2, 2)),
 "Mephitic Draught": T('a card entering and another when sacrificed', draw(1.8, 2)),
 # ---- draw and digging
 "Alchemist's Apprentice": T('sacrifice: draw (every turn with Shirei)', draw(1, 2, nc=0, imm=1), body(1, 1)),
 "Likeness Looter": T('flier; loots; becomes a creature in your graveyard', select(2, loot=1, eng=1), evasive(1, 'fly'), scale(survive(3, ret=1), 0.5)),
 "Obsessive Stitcher": T('loots; sacrifice to reanimate anything', select(3, loot=1, eng=1), survive(4, ret=1), body(0, 3)),
 "Raul, Trouble Shooter": T('mills a card; cast one milled card each turn', scale(draw(1, 3, eng=1, src='S', restr=1), 0.7), body(1, 4)),
 "Thoughtcast": T('affinity: draw two for about 2', draw(2, 2)),
 # ---- payoffs
 "Syr Konrad, the Grim": T('5/4; deaths and mills hit everyone', tall(5, 5), drain(8, 5)),
 "Vraan, Executioner Thane": T('deaths drain the table once a turn', drain(6, 2), body(2, 2)),
 "Eloise, Nephalia Sleuth": T('your creatures dying make Clues; tokens surveil', tall(4, 5), draw(1, 5, eng=1, restr=1), scale(select(5, scry=1, eng=1), 0.7)),
 # ---- mana
 "Sol Ring": T('1 mana for 2', ramp(2, 1, imm=1, nc=1)),
 "Arcane Signet": T('any commander color', ramp(1, 2, imm=1, nc=1, color=2)),
 "Dimir Signet": T('signet', ramp(1, 2, imm=1, nc=1, color=1)),
 "Mistvein Borderpost": T('tapped rock for U or B; can cost 1 and a basic back to hand', ramp(1, 3, nc=1, color=2)),
 "Leaden Myr": T('B myr', ramp(1, 2, nc=0, color=1), body(1, 1)),
 "H.E.R.B.I.E., Lovable Robot": T('flying dork, any color for 1; surveils on turns you cast a noncreature spell', ramp(1, 2, nc=0, color=2), evasive(1, 'fly'), scale(select(2, scry=1, eng=1), 0.5)),
 "Page, Loose Leaf": T('colorless dork', ramp(1, 2, nc=0), body(0, 2)),
 "Etherium Sculptor": T('artifact spells cost 1 less', ramp(1, 2, imm=1, boost=True), body(1, 2)),
 "Vedalken Engineer": T('two mana for artifacts and equipping', ramp(2, 2, nc=0), body(1, 1)),
 "Walking Atlas": T('tap: an extra land drop (needs the land in hand)', scale(ramp(1, 2, land=1), 0.8), body(1, 1)),
 "Solemn Simulacrum": T('basic onto the battlefield; draws when it dies', ramp(1, 4, nc=1, color=2, land=1, kind='L'), scale(draw(1, 4), 0.6)),
 "Dark Ritual": T('B -> BBB', ramp(2, 1, imm=1, nc=1, kind='T')),
 # ---- answers
 "Lux Cannon": T('charges up: destroy any permanent', answer(4, 'destroy', hits='any', eng=1, cond=0.8, kinds='caepl')),
 "Reality Shift": T('exile a creature; they get a face-down 2/2', answer(2, 'exile', inst=1)),
 "Pongify": T('destroy a creature; they get a 3/3', answer(1, 'destroy', inst=1)),
 "Tithing Blade // Consuming Sepulcher": T('each opponent sacrifices a creature; later drains every upkeep', answer(2, 'edict', extra=2), scale(drain(3, 7), 0.5)),
 "Arcbound Condor": T('3/3 flier; artifacts entering shrink a creature; counters move on', evasive(3, 'fly'), answer(4, 'damage', eng=1, nc=0, cond=0.7), survive(4, rebuild=1)),
 "Mire in Misery": T('each opponent sacrifices a creature or enchantment', answer(2, 'edict', extra=2, kinds='ce')),
 "Vona's Hunger": T('each opponent sacrifices a creature, half their board with ten permanents', answer(3, 'edict', big=1, extra=2, inst=1)),
 "M.O.D.O.K.": T('flier, lifelink; opposing creatures get -1/-1; 3 life: connive', evasive(2, 'fly'), answer(5, wipe=1, oneside=1, nc=0, cond=0.4), select(5, loot=1, eng=1)),
}
META['cmd_engine'] = {'Sivriss, Nightmare Speaker': ['draw', 'drain'], 'Clan Crafter': ['draw']}
