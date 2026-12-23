from formulas import *
C = 1
META = {'file': 'Modular_Beatdown', 'deck': 'Modular Beatdown', 'icon': '⚔️', 'owner': 'Kyle', 'colors': 1, 'cmdr': ['Gilgamesh, Master-at-Arms'], 'secret': [], 'archetype': 'Mono-Red Equipment Voltron', 'board': 6, 'creatures': 4}
TAGS = {
 "Freya Crescent": T('alt commander: 1/1 that flies on your turn; taps for R for Equipment', ramp(1, 1, nc=0, color=1), evasive(1, 'fly')),
 "Gilgamesh, Master-at-Arms": T('6/6; ETB and every attack put any Equipment from the top six into play and attach one', tall(6, 6, 'P'), cheat(3, 0, 6, eng=1), draw(1.5, 6, eng=1, src='S', label='Card advantage: free Equipment each attack (MV:6)')),
 "Slicer, Hired Muscle // Slicer, High-Speed Antagonist": T('alt commander: double strike haste; lend it to opponents goaded each upkeep or convert to a first strike Vehicle', politics(5, goad1=1, eng=1), body(3, 4), finish('Burst', 6, 3, eng=1, cond=0.5)),
 "Alexios, Deimos of Kosmos": T('alt commander: trample, can\'t be sacrificed; passes to each player and grows, always attacking someone else', politics(4, goad1=1, eng=1), tall(5, 4, cond=0.7), evasive(5, 'trample')),
 "Tempestra, Dame of Games": T('2R, sacrifice an artifact: hasty token copy of a creature', wide(4, 2, eng=1, cost=1)),
 "Ebony Fly": T('rock; 4: rolls a d6 to become a flier', ramp(1, 2, nc=1), feeds('threats', eng=1, what='a die roll')),
 "Maximum Carnage": T('saga: everyone must attack someone else, then RRR, then 5 to each opponent', politics(5, goadall=1), ramp(3, 5, kind='T', color=1), drain(15, 5)),
 "Bloodthirsty Blade": T('goad equipment you move onto opposing creatures', politics(2, goad1=1, eng=1)),
 "Rogue's Gloves": T('equipped hits draw', draw(1, 2, eng=1, restr=1)),
 "Seer's Sundial": T('landfall: pay 2 to draw', draw(1, 4, eng=1, restr=1)),
 "Akki Battle Squad": T('6/6; modified attackers untap for an extra combat each turn', tall(6, 6), finish('Extra Combat', 12, 6, eng=1)),
 "Descent into Avernus": T('everyone gets growing Treasures and damage each upkeep', ramp(2, 3), drain(6, 3, cond=0.6)),
 "Komainu Battle Armor": T('menace dog or +2/+2 menace; hits goad their whole board', pump(2, 3, equip=4, base=6), gives_ev(8, 'menace', 3, eng=1), politics(3, goadx=1, eng=1)),
 "Dragonwing Glider": T('Rebel token wearing +2/+2 flying haste', pump(2, 5, equip=5, base=6), gives_ev(8, 'fly', 5, eng=1)),
 "Goldhound": T('first strike menace Treasure dog', ramp(1, 1, nc=0, color=1, kind='T'), body(1, 1)),
 "Generator Servant": T('sacrifice: two mana and haste', ramp(2, 2, kind='T')),
 "Blackblade Reforged": T('equipment: +1/+1 per land', pump(8, 2, equip=3, base=5)),
 "Jeska's Will": T('R per card in an opponent\'s hand plus impulse draw 3', ramp(4, 3, kind='T', color=1), draw(2, 3, src='S', thisturn=1)),
 "Thran Dynamo": T('three colorless', ramp(3, 4, nc=1)),
 "Plasma Caster": T('+1/+1; energy on attack; flip coins to exile blockers', pump(1, 2, equip=2, base=6), answer(2, 'exile', eng=1, cond=0.4)),
 "Bearded Axe": T('+1/+1 per Equipment you control', pump(8, 3, equip=2, base=6)),
 "Cloak of the Bat": T('flying and haste', gives_ev(8, 'fly', 2, eng=1)),
 "Prismatic Lens": T('colorless rock', ramp(1, 2, nc=1)),
 "Quietus Spike": T('equipment: deathtouch; hits halve their life', finish('Damage Doubler', 20, 3, eng=1), swing('M', 3, eng=1, what='halves a life total each hit')),
 "Ring of Valkas": T('haste; red creature grows every upkeep', pump(2, 2, equip=1, base=6)),
 "Sonic Screwdriver": T('any-color rock; untap an artifact; scry; make a creature unblockable', ramp(1, 3, nc=1), gives_ev(10, 'unblock', 3, eng=1, cost=1), select(3, scry=1, eng=1)),
 "Inquisitorial Rosette": T('attacks make a 2/2 attacker and give attackers menace', wide(2, 2, eng=1), gives_ev(8, 'menace', 2, eng=1)),
 "Sol Ring": T('1 mana for 2', ramp(2, 1, imm=1, nc=1)),
 "Andúril, Flame of the West": T('+3/+1; attacks make two Spirits (attacking with a legend)', pump(3, 3, equip=2, base=6), wide(2, 3, eng=1)),
 "Argentum Armor": T('equipment +6/+6; attacks destroy a permanent',
    pump(6, 6, equip=6, base=5), answer(6, 'destroy', hits='any', eng=1, nc=0, kinds='caepl')),
 "Strength-Testing Hammer": T('attack: roll d6 for +X/+0, biggest creature draws', pump(3.5, 1, equip=3, base=6), draw(1, 1, eng=1, restr=1)),
 "Kediss, Emberclaw Familiar": T('commander damage hits every opponent', finish('Damage Doubler', 20, 2, eng=1, cond=0.7)),
 "Nettlecyst": T('Germ; +1/+1 per artifact and enchantment', pump(10, 3, equip=2, base=6)),
 "Haunted Cloak": T('equipment: vigilance, trample, haste', gives_ev(10, 'trample', 3, eng=1)),
 "Helm of the Host": T('hasty nonlegendary token copy of the equipped creature every combat', wide(6, 4, eng=1), swing('M', 4, eng=1, what='a Gilgamesh copy every turn')),
 "Genji Glove": T('double strike and an extra combat', pump(0, 5, equip=3, ds=1, base=6), finish('Extra Combat', 12, 5, eng=1)),
 "Chariot of Victory": T('first strike, trample, haste', gives_ev(8, 'trample', 3, eng=1)),
 "Desert Were-Worm": T('+2/+0 per Mountain; 12 power attacks untap for an extra combat', tall(30, 6, 'B'), finish('Extra Combat', 20, 6, eng=1)),
 "Flamekin Village": T('R; give haste', land(0, C, 0.5), gives_ev(0, 'fly', 0, eng=1, label='Reach: haste on demand')),
 "Gate Smasher": T('+3/+0 trample for toughness 4+', pump(3, 3, equip=3, base=6)),
 "Bitterthorn, Nissa's Animus": T('Germ; attacks fetch a basic', ramp(1, 3, nc=1, land=1, kind='L'), pump(1, 3, equip=3, base=6)),
 "Arcane Signet": T('any commander color', ramp(1, 2, imm=1, nc=1, color=2)),
 "Strionic Resonator": T('copy a trigger (Gilgamesh dig twice)', feeds('threats', eng=1, what='copy Gilgamesh\'s trigger')),
 "Assault Suit": T('+2/+2 haste, can\'t be sacrificed; lend it to opponents to attack someone else', pump(2, 4, equip=3, base=6), politics(4, goad1=1, eng=1)),
 "Masterwork of Ingenuity": T('copy your best Equipment', pump(4, 1, equip=2, base=6)),
 "Lavaleaper": T('everything has haste; basics make double', ramp(4, 4, nc=0, color=1), gives_ev(0, 'fly', 4, eng=1, label='Reach: team haste')),
 "Palladium Myr": T('two colorless', ramp(2, 3, nc=0)),
 "Strata Scythe": T('+1/+1 per Mountain (31 of them)', pump(10, 3, equip=3, base=6)),
 "Irencrag Feat": T('seven red, one more spell', ramp(7, 4, kind='T', color=1)),
 "Extraplanar Lens": T('imprint a Mountain: every Mountain makes double', ramp(4, 3, nc=1, color=1)),
 "Team Pennant": T('+1/+1 vigilance trample', pump(1, 1, equip=3, base=6)),
 "Mob Rule": T('steal all big or all small creatures, untap, haste', finish('Burst', 15, 6, cond=0.8), swing('L', 6, what='steal a board for a turn')),
 "Worn Powerstone": T('tapped, two colorless', ramp(2, 3, nc=1)),
 "Rogue's Passage": T('colorless; 4: a creature can\'t be blocked',
    land(0, C), scale(gives_ev(10, 'unblock', 0, eng=1, cost=1), 0.75)),
 "Stark Industries Executive": T('2, tap: a Treasure', ramp(0.5, 1, nc=0)),
 "Swiftfoot Boots": T('hexproof and haste', survive(2, prot1=1, hexp=1, eng=1)),
 "Iron Myr": T('R myr', ramp(1, 2, nc=0, color=1)),
 "Barrow-Blade": T('+1/+1; blockers lose all abilities', pump(1, 1, equip=1, base=6)),
 "Mask of Avacyn": T('+1/+2 hexproof', pump(1, 2, equip=3, base=6, protects=1), survive(2, prot1=1, hexp=1, eng=1)),
 "Myriad Landscape": T('tapped; sacrifice for two basics', ramp(1, 0, color=1, land=1, kind='L')),
 "Strider Harness": T('+1/+1 haste', pump(1, 3, equip=1, base=6)),
 "Arc Reactor": T('three colorless a turn; improvise makes it cheap', ramp(3, 3, nc=1)),
 "Two-Handed Axe // Sweeping Cleave": T('doubles power on attack; adventure double strike', pump(0, 3, equip=2, dbl=1, base=4)),
 "Mjölnir, Hammer of Thor": T('4 damage on ETB; doubles all damage the legend deals (worthy equip 1)', answer(4, 'damage'), pump(0, 4, equip=1, dbl=1, base=6)),
 "Sword of Vengeance": T('+2/+0 first strike vigilance trample haste', pump(2, 3, equip=3, base=6), gives_ev(8, 'trample', 3, eng=1)),
 "Brawler's Plate": T('+2/+2 trample', pump(2, 3, equip=4, base=6), gives_ev(8, 'trample', 3, eng=1)),
 "Embercleave": T('flash, cheaper per attacker; +1/+1 double strike trample', pump(1, 4, equip=3, ds=1, base=6), gives_ev(14, 'trample', 4, eng=1)),
 "Forebear's Blade": T('+3/+0 vigilance trample; moves on death', pump(3, 3, equip=3, base=6), gives_ev(9, 'trample', 3, eng=1)),
 "Sword of the Animist": T('equipment +1/+1; attacks fetch a basic', ramp(1, 2, color=2, land=1), pump(1, 2, equip=2, base=6)),
}

# 0.12.89 commander engine: these entries on the commander count x2 (always available from the command zone)
META['cmd_engine'] = {'Gilgamesh, Master-at-Arms': ['cheat', 'draw']}

# 0.12.362 tag audit (Kyle): effects the cards do that had no tag yet, and tags that didn't fit
add_tags(TAGS, 'Team Pennant', 'trample', gives_ev(5, 'trample', 1))

# 0.12.729 (Kyle) tag audit: things the card text does that the tags missed
add_tags(TAGS, 'Ring of Valkas', 'haste for the creature wearing it', gives_ev(0, 'fly', 2, eng=1, cost=1, label='Reach: haste for one creature (equipment)'))
add_tags(TAGS, 'Strider Harness', 'haste for the creature wearing it', gives_ev(0, 'fly', 3, eng=1, cost=1, label='Reach: haste for one creature (equipment)'))
add_tags(TAGS, 'Assault Suit', 'haste for the creature wearing it', gives_ev(0, 'fly', 4, eng=1, cost=1, label='Reach: haste for one creature (equipment)'))

# 0.12.945 (Kyle) second tag pass
add_tags(TAGS, 'Descent into Avernus', 'everyone gets the Treasures', politics(3, hug=1, sym=1))
