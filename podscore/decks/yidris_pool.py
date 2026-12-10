from formulas import *
C = 4
# DRAFT (2026-12-09): Kyle's 100-card Yidris chaos pool, all tagged so we can cut it down to ~65 nonlands + lands.
META = dict(file='Yidris_Chaos', deck='Let Chaos Reign', icon='🌀', owner='Kyle', colors=C,
            cmdr=['Yidris, Maelstrom Wielder'], secret=[], archetype='Cascade Chaos', board=8, creatures=30)
TAGS = {
 # ---------------- COMMANDER ----------------
 'Yidris, Maelstrom Wielder': T('5/4 trampler; after he connects, every spell from your hand that turn cascades',
    tall(5, 4, 'P'), evasive(5, 'trample'), cheat(3, 0, 4, eng=1, odds=0.6)),

 # ---------------- CHEAT IN FROM THE TOP (Kyle: untouchable) ----------------
 'See the Unwritten': T('top 8: a creature into play (two with a 4-power creature out)', cheat(8, 6, 6, choose=1)),
 'Animal Magnetism': T('top 5: an opponent picks a creature, it goes into play', cheat(5, 5, 5, odds=0.7)),
 'Selective Adaptation': T('top 7: one keyword card into play, others to hand (only ~9 real keyword cards here: about 1 hit a cast)', cheat(7, 6, 6, choose=1, odds=0.6), draw(0.5, 6)),
 'Thunderous Debut': T('top 20: two creatures (into play if bargained, else to hand)', cheat(9, 8, 8, choose=1, odds=0.6), tutor('hand', 'n', 8, count=2)),
 'Tooth and Nail': T('find two creatures, and/or put two from hand into play (entwine 9)', tutor('hand', 'n', 7, count=2), cheat(9, 7, 7, choose=1, odds=0.6)),
 'Web of Life and Destiny': T('convoke; every combat put a creature from the top five into play', cheat(4, 0, 3, eng=1)),
 'Kona, Rescue Beastie': T('4/3; if he attacked, drop any permanent from hand in main 2', cheat(5, 0, 4, eng=1, odds=0.6), body(4, 3)),
 'Chaotic Transformation': T('exile up to one of each type (theirs or yours); each owner flips into a random replacement',
    answer(6, 'exile', hits='any', extra=2, kinds='caepl'), cheat(4, 0, 6, kind='T', odds=0.5)),
 'Prime Speaker Vannifar': T('tap, sac a creature: fetch one that costs 1 more into play', tutor('bf', 'n', 4, eng=1), cheat(4, 0, 4, eng=1, odds=0.5)),

 # ---------------- CASCADE / DISCOVER / FREE CASTS (Kyle: decent ones untouchable) ----------------
 'Maelstrom Wanderer': T('7/5; team haste; cascade twice', tall(7, 8, 'B', haste=1), cheat(5, 0, 8, kind='T'), cheat(4, 0, 8, kind='T'), gives_ev(0, 'fly', 8, eng=1, label='Reach: team haste')),
 'Apex Devastator': T('10/10; cascade four times', tall(10, 10, 'B'), cheat(6, 0, 10, kind='T'), cheat(5, 0, 10, kind='T'), cheat(4, 0, 10, kind='T'), cheat(3, 0, 10, kind='T')),
 'Bloodbraid Challenger': T('4/3 haste cascade; escapes from the graveyard', tall(4, 5, haste=1), cheat(3, 0, 5, kind='T'), second_life('escape', cheat(3, 0, 5, kind='T'))),
 'Into the Time Vortex': T('cascade, then rebound for a second cascade next upkeep', cheat(4, 0, 5, kind='T'), rebound(cheat(4, 0, 5, kind='T'))),
 'Etali\'s Favor': T('aura +1/+1 trample; discover 3', cheat(2, 0, 3, kind='T'), pump(1, 3, aura=1)),
 'Franklin Richards, Ascendant': T('6/6; each combat after a noncreature spell: discover 6', tall(6, 6), cheat(4, 0, 6, eng=1, odds=0.6)),
 'Curator of Sun\'s Creation': T('3/3; your first discover each turn happens twice (only Favor, Franklin, Volcano discover)', body(3, 3), feeds('mana', what='doubles discover')),
 'Hidden Volcano': T('tapped R cave; 5 + sac: discover 4', land(0, C, 'T'), cheat(3, 5, 5, kind='T')),
 'Sunbird\'s Invocation': T('every spell from hand: dig X, cast one free', cheat(3, 0, 6, eng=1)),
 'Rashmi, Eternities Crafter': T('first spell each turn casts a cheaper top card free', cheat(3, 0, 4, eng=1), draw(1, 4, eng=1, free=1)),
 'Vision, Spectral Synthezoid': T('2/5 flier; once each turn casts a noncreature spell from hand for free', evasive(2, 'fly'), cheat(4, 0, 8, eng=1, odds=0.8)),
 'Keldon Flamesage': T('attacks: free instant/sorcery from the top cards (enlist for more)', cheat(3, 0, 3, eng=1, odds=0.4), body(2, 3)),
 'Triple Triad': T('every upkeep everyone flips the top card; you cast yours, and theirs that cost less, free', cheat(4, 0, 6, eng=1), draw(1, 6, eng=1, src='O', free=1, sym=1)),
 'The Ruinous Powers': T('every upkeep: play a random opponent\'s top card (any mana), they lose its MV', draw(1, 4, eng=1, src='O'), drain(3, 4)),
 'Dream Harvest': T('cast their top cards (5+ total MV) free this turn', draw(2, 7, src='O', free=1)),
 'Mind\'s Dilation': T('cast their first spells free', draw(2, 7, eng=1, src='O', free=1)),
 'Spinerock Knoll': T('tapped R hideaway: free card once an opponent took 7', land(0, C, 'T'), cheat(4, 1, 0, kind='T', odds=0.5)),

 # ---------------- COPY / CHAOS ----------------
 'Riku of Two Reflections': T('pay GU: copy each nontoken creature that enters; UR: copy instants and sorceries', wide(4, 5, eng=1, cost=1), draw(0.5, 5, eng=1, restr=1)),
 'The Sixth Doctor': T('first historic spell each turn gets copied (legends, artifacts)', wide(4, 6, eng=1, cost=0)),
 'Shaun, Father of Synths': T('every attack: a token copy of an attacking legend (Yidris copies!)', wide(5, 5, eng=1), feeds('threats', eng=1, what='copies Yidris')),
 'Mirror March': T('every nontoken creature: coin flips for hasty copies', wide(3, 6, eng=1)),
 'Spark Double': T('a non-legend copy of your best creature or permanent (a second Yidris)', tall(5, 4, cond=0.8), feeds('threats', what='second Yidris')),
 'Clever Impersonator': T('copy of any nonland permanent', tall(5, 4, cond=0.8)),
 'Progenitor Mimic': T('copy a creature; makes a token copy every upkeep', wide(5, 6, eng=1)),
 'Hulking Metamorph': T('prototype 3 or 7: copy an artifact or creature as it enters', tall(5, 7, cond=0.7)),
 'Extravagant Replication': T('copies your best permanent every upkeep', wide(5, 6, eng=1)),
 'Volrath, the Shapestealer': T('7/5; -1/-1 counter each combat; becomes a 7/5 copy of anything with a counter', tall(7, 5, 'P'), answer(5, 'damage', eng=1, cond=0.4)),
 'The Mimeoplasm': T('enters as a copy of a graveyard creature plus the other\'s power in counters', tall(8, 5, cond=0.7)),
 'Augmenter Pugilist // Echoing Equation': T('3/3 trample (8/8 with eight lands) // turn your team into copies of one creature',
    tall(8, 3, cond=0.5), finish('Burst', 10, 5, cond=0.5)),
 'Tempt with Mayhem': T('copy an instant/sorcery (more if they take one)', draw(1, 3, restr=1), politics(3, vote=1, inst=1)),
 'Chaos Warp': T('shuffle away any permanent, they flip a random permanent', answer(3, 'exile', hits='any', inst=1, kinds='caepl')),
 'Kaboom!': T('each target: flip your top nonland, deal its MV to them', drain(5, 5)),
 'Ignite Memories': T('storm: random hand card\'s MV as damage per copy', drain(4, 5, cond=0.7)),
 'Whispering Madness': T('everyone wheels; cipher it onto an attacker', draw(5, 4, wheel=1, sym=1, sym_ok=1)),
 'Jon Irenicus, Shattered One': T('end step: gift a creature (+2 counters, goaded); draw when your stolen creatures attack', politics(4, goad1=1, eng=1), draw(1, 4, eng=1)),
 'Aboleth Spawn': T('flash ward; copy their creatures\' ETB triggers', draw(1, 3, eng=1, src='O', restr=1), body(2, 3)),
 'Cormela, Glamour Thief': T('haste; taps for UBR for instants/sorceries; dies: one back', ramp(2, 4, color=1, kind='E'), body(2, 4)),
 'Cecily, Haunted Mage': T('3/5; attacks: draw a card, with eleven in hand cast a spell free', draw(1, 4, eng=1), body(3, 5)),
 'Hidetsugu, Devouring Chaos': T('2R tap: play the top card, burn for its MV', draw(1, 4, eng=1, src='S'), drain(3, 4)),
 'Arcane Bombardment': T('first instant/sorcery each turn: recast every exiled one free', cheat(4, 0, 6, eng=1, odds=0.5)),
 'Rise of the Witch-king': T('everyone sacs a creature; you get a permanent back', answer(4, 'edict', extra=1), survive(4, ret=1)),
 'Coiling Rebirth': T('reanimate a creature (+ a 1/1 copy with the gift)', survive(5, ret=1), cheat(5, 5, 5, kind='T')),
 'Chainer, Nightmare Adept': T('discard: cast a creature from the graveyard; cheated creatures get haste', survive(4, ret=1, eng=1), gives_ev(0, 'fly', 4, eng=1, label='Reach: haste for cheated creatures')),
 'Varolz, the Scar-Striped': T('graveyard creatures scavenge for counters', board(2, 3, 3, cond=0.6), survive(3, rebuild=1)),
 'Young Deathclaws': T('menace 4/2; graveyard creatures scavenge', evasive(4, 'menace'), board(2, 3, 4, cond=0.6)),
 'Deadbridge Chant': T('mill 10; random graveyard card back every upkeep', draw(1, 6, eng=1, src='S'), survive(6, ret=1, eng=1)),

 # ---------------- RAMP / FIXING ----------------
 'Paradise Druid': T('any-color dork', ramp(1, 2, nc=1, color=2)),
 'Llanowar Loamspeaker': T('any-color dork; animates a land', ramp(1, 2, color=2), body(1, 3)),
 'Three Tree Rootweaver': T('any-color dork', ramp(1, 2, color=2)),
 'Three Tree Mascot': T('2/1; 1: any color once a turn (fixer, not ramp)', fixing(1, C), body(2, 1)),
 'Sage of the Maze': T('taps for two mana in any colors', ramp(2, 3, nc=1, color=2, mixed=1)),
 'Somberwald Sage': T('three mana for creatures', ramp(3, 3, color=2)),
 'Spider Manifestation': T('R/G dork that untaps on big spells', ramp(1.3, 2, nc=1, color=1)),
 'Rootweaver Druid': T('3 mana: each opponent gives you a basic (and ramps themselves)', ramp(1, 3, land=1, color=1, kind='L'), politics(3, hug=1, sym=1)),
 'Fellwar Stone': T('rock: colors your opponents\' lands make', ramp(1, 2, imm=1, nc=1, color=1)),
 'Rakdos Signet': T('signet', ramp(1, 2, imm=1, color=1)),
 'Thunderscape Familiar': T('first strike 1/1; black and green spells cost 1 less', ramp(1, 2, nc=1)),
 'Bushwhack': T('basic to hand, or fight', ramp(1, 1, land=1, kind='L'), answer(1, 'damage', cond=0.5)),
 'Zendikar Resurgent': T('lands tap for double; draw on every creature spell', ramp(5, 7), draw(1, 7, eng=1)),
 'The Earth King': T('4/4; big attackers fetch basics', tall(4, 4), ramp(1, 4, land=1)),
 'World Shaper': T('attacks: mill 3; dies: all lands come back', survive(4, ret=3), scale(ramp(3, 4, nc=1, color=1, land=1, kind='L'), 0.5)),

 # ---------------- CARDS ----------------
 'Up the Beanstalk': T('draw now and on every 5+ MV spell (most of this deck)', draw(1, 2, eng=1)),
 'Primordial Sage': T('draw on every creature spell', draw(1, 6, eng=1)),
 'Prime Speaker Zegana': T('enters as big as your biggest creature, draws that many', tall(8, 6), draw(7, 6)),
 'Urban Evolution': T('draw 3, extra land', draw(3, 5)),
 'Nissa\'s Revelation': T('scry 5, draw and gain off a big creature', select(7, scry=5), draw(6, 7)),
 'Jace\'s Archivist': T('tap: everyone wheels', draw(5, 3, eng=1, wheel=1, sym=1)),
 'Mask of the Schemer': T('connive equal to combat damage (Yidris connives 5)', select(3, loot=5, eng=1), pump(2, 3, equip=2)),
 'Cryptic Coat': T('cloak the top card; equipped is unblockable +1/+0', gives_ev(3, 'unblock', 3, eng=1), body(2, 2)),

 # ---------------- THREATS / FINISHERS ----------------
 'Doom Whisperer': T('6/6 flying trampler; surveil 2 for 2 life', tall(6, 5, 'P'), evasive(6, 'fly'), select(5, scry=2, eng=1)),
 'Flaming Tyrannosaurus': T('menace 5/5; every free/cascaded spell: 3 damage and it grows; dies: power to each opponent', tall(5, 7, 'P'), drain(6, 7), answer(7, 'damage', eng=1, cond=0.6)),
 'Massacre Wurm': T('-2/-2 to their team; 2 life per death', answer(6, wipe=1, oneside=1, cond=0.6), tall(6, 6), drain(4, 6)),
 'Thunderfoot Baloth': T('7/7 trample; with Yidris out the team gets +2/+2 trample', tall(7, 6), board(2, 6, 6, cond=0.7)),
 'Xenagos, God of Revels': T('indestructible god; each combat a creature doubles its power with haste', finish('Damage Doubler', 8, 5, eng=1)),
 'Unnatural Growth': T('doubles your creatures\' power every combat', finish('Damage Doubler', 10, 5, eng=1)),
 'Gratuitous Violence': T('your creatures deal double damage', finish('Damage Doubler', 10, 5, eng=1)),
 'Furnace of Rath': T('all damage doubled (theirs too)', finish('Damage Doubler', 8, 4, eng=1, sym=1)),
 'Relentless Assault': T('extra combat', finish('Extra Combat', 12, 4)),
 'World War Hulk': T('saga: a free R/G creature, then +3 counters, then double power and trample', cheat(5, 0, 5, kind='T', odds=0.7), finish('Burst', 8, 5)),
 'Rhythm of the Wild': T('creature spells can\'t be countered; riot (haste or a counter)', gives_ev(0, 'fly', 3, eng=1, label='Reach: team haste'), board(1, 5, 3)),
 'Fires of Yavimaya': T('team haste', gives_ev(0, 'fly', 3, eng=1, label='Reach: team haste')),
 'Bulwark': T('upkeep: damage = your hand minus theirs', drain(3, 5)),
 'Pain Distributor': T('menace 2/3; everyone gets a Treasure off their first spell each turn; pings when their artifacts die', ramp(1, 3, color=2), politics(3, hug=1, sym=1), drain(1, 3)),

 # ---------------- COUNTERS ----------------
 'Growth Curve': T('a counter, then double that creature\'s counters', pump(4, 2)),
 'Court of Garenbrig': T('monarch; two counters every upkeep, doubled while monarch', politics(3, monarch=1), board(2, 3, 3, cond=0.7)),
 'Corpsejack Menace': T('4/4; doubles every +1/+1 counter', tall(4, 4), feeds('threats', eng=1, what='doubles counters')),

 'The Everflowing Well // The Myriad Pools': T('mill 2, draw 2; flips into a U land that copies your next permanent spell onto another permanent', draw(2, 3), land(0, C, 'U', label='Land later (flips at 8 permanents in the graveyard)')),

 # ---------------- PROTECTION ----------------
 'Lightning Greaves': T('haste and shroud, equip 0', survive(2, prot1=1, hexp=1, eng=1)),
 'Swiftfoot Boots': T('hexproof and haste', survive(2, prot1=1, hexp=1, eng=1)),
 'Esior, Wardwing Familiar': T('1/3 flier; spells targeting your commander cost 3 more', survive(2, prot1=1, eng=1), evasive(1, 'fly')),

 # ---------------- LANDS KYLE HAS (plus basics and any tapped common/uncommon duals) ----------------
 'Vivid Grove': T('tapped, any color twice', land(2, C, 'T')),
 'Twilight Mire': T('B/G filter land', land(1, C)),
 'Exotic Orchard': T('colors opponents\' lands make', land(2, C)),
 'Tainted Wood': T('B/G if you control a Swamp', land(1, C, 'U')),
 "Bonders' Enclave": T('colorless; draw with a 4-power creature', land(0, C), scale(draw(1, 0, eng=1, nc=0), 0.75)),
 'Temple of Deceit': T('tapped U/B scry land', land(1, C, 'T'), select(0, scry=1, onland=1)),
 'Temple of Epiphany': T('tapped U/R scry land', land(1, C, 'T'), select(0, scry=1, onland=1)),
 'Temple of Abandon': T('tapped R/G scry land', land(1, C, 'T'), select(0, scry=1, onland=1)),
 'Temple of Malady': T('tapped B/G scry land', land(1, C, 'T'), select(0, scry=1, onland=1)),
}

# Set 2 pile (2026-12-09)
from yidris_s2 import TAGS2
TAGS.update(TAGS2)

# 0.12.723 (Kyle) pile 3 picks (Kyle chose 7; 0.12.724: Sol Ring, Rhystic Study, Tempt with Discovery, Uro and Druid of Purification made the cut)
TAGS.update({
 'Eldritch Evolution': T('sac a creature: fetch one 2 MV bigger into play', tutor('bf', 'n', 3), cheat(4, 0, 3, odds=0.7)),
 'Rhystic Study': T('draw unless they pay 1', draw(1.5, 3, eng=1), politics(3, tax=1, eng=1)),
 'Tempt with Discovery': T("fetch lands (Gates, Maze's End), more if they accept", ramp(2, 4, land=1, kind='L'), politics(4, hug=1)),
 'Neera, Wild Mage': T('2/7; once a turn swap your spell for a free random one off the top', cheat(4, 0, 6, eng=1, odds=0.5), body(2, 7)),
 'Wild Evocation': T('every upkeep each player casts a random card from hand free', cheat(4, 0, 6, eng=1, odds=0.6), politics(6, sym=1)),
 'Sol Ring': T('1 mana for 2', ramp(2, 1, imm=1, nc=1)),
 "Uro, Titan of Nature's Wrath": T('draw, gain 3, drop a land; escapes as a 6/6', draw(1, 3), ramp(1, 3, land=1), second_life('escape', tall(6, 4))),
 'Druid of Purification': T("each player picks an artifact or enchantment you don't control: all destroyed (up to four, never yours)", answer(4, 'destroy', extra=2, kinds='ae'), politics(4, vote=1)),
})

# 0.12.729 (Kyle) tag audit: things the card text does that the tags missed
add_tags(TAGS, 'Lightning Greaves', 'haste for the creature wearing it', gives_ev(0, 'fly', 2, eng=1, cost=0, label='Reach: haste for one creature (equipment)'))
add_tags(TAGS, 'Swiftfoot Boots', 'haste for the creature wearing it', gives_ev(0, 'fly', 2, eng=1, cost=1, label='Reach: haste for one creature (equipment)'))
add_tags(TAGS, 'Xenagos, God of Revels', 'gives a creature haste every combat', gives_ev(0, 'fly', 5, eng=1, label='Reach: haste for one creature'))
add_tags(TAGS, 'Nikya of the Old Ways', '5/5 body', tall(5, 5))
