from formulas import *
import zurgo as _Z, purps_tags as _P
C = 2
META = {'file': 'Boros_Rebuild', 'deck': 'Boros Rebuild', 'icon': '🎈', 'owner': 'Kyle', 'colors': 2, 'cmdr': ['The Jolly Balloon Man'], 'secret': [], 'archetype': 'ETB Copies', 'board': 8, 'creatures': 8}
# 0.12.854 DRAFT (not on the site): 33 kept Thunder's Decree cards + 30 from Kyle's upgrade doc + 37 lands. Jolly Balloon Man leads.
KEEP = ["Sunrise Sovereign", "Devastating Onslaught", "Electroduplicate", "Calamity, Galloping Inferno", "Arcane Signet", "Boros Signet", "Patrician's Scorn",
 "Gimli of the Glittering Caves", "Burnished Hart", "Oreskos Explorer", "Swashbuckler Extraordinaire", "Ogre Chitterlord", "Thought Vessel", "Figure of Destiny",
 "Borderland Behemoth", "Curious Colossus", "Jaxis, the Troublemaker", "The Fire Crystal", "Cartographer's Hawk", "Tectonic Giant", "Brion Stoutarm", "Ignition Team",
 "Bre of Clan Stoutarm", "The Jolly Balloon Man", "Orthion, Hero of Lavabrink", "Magus of the Wheel", "Hamletback Goliath", "Boldwyr Aggressor", "Minion Reflector",
 "Sol Ring", "Mirror Box", "Feldon of the Third Path", "Voldaren Thrillseeker"]
ADD = ["Red Dragon", "Molten Primordial", "Grilka, Widowed Warrior", "Panharmonicon", "Kazuul, Tyrant of the Cliffs", "Drakuseth, Maw of Flames",
 "Magma Jet", "Audacious Swap", "Divergent Transformations", "Right of Vengeance", "Bolt Bend", "Erode",
 "Pirate's Pillage", "Big Score", "Humble Defector", "Mask of Memory", "Magmatic Insight", "Alexander, Ship's Fool",
 "Rapacious Dragon", "Repel Calamity", "Swiftfoot Boots", "Unstable Molecule Suit", "The Super Hero Civil War", "Blazing Sunsteel",
 "Glóin the Mighty // Easy Pickings", "Lightning Greaves", "Grasp of Fate", "Boldwyr Intimidator", "Fear of Burning Alive", "Oliphaunt", "Worn Powerstone"]
TAGS = {n: _Z.TAGS[n] for n in KEEP}
from new46_tags import TAGS_B as _NB
TAGS.update({n: (_NB[n] if n in _NB else _P.TAGS[n]) for n in ADD})
import yidris_pool as _Y
TAGS["Path of Ancestry"] = _Z.TAGS["Path of Ancestry"]
for _n in ["Path of Ancestry"]:
    fix_land(TAGS, _n, C, 'T')
TAGS["Wind-Scarred Crag"] = T('tapped R/W gain land', land(1, C, 'T'))
TAGS["Battlefield Forge"] = T('R/W painland', land(1, C, life=1))
# 0.12.857 tag pass (Kyle: deck named "Pennywise", Jolly Balloon Man leads)
META['deck'] = 'Pennywise'
META['cmd_engine'] = {'The Jolly Balloon Man': ['wide']}
TAGS['The Jolly Balloon Man'] = T('haste; 1: a hasty flying 1/1 copy of a creature, sacrificed at end step (replays its enter trigger every turn)',
    wide(1, 3, eng=1, cost=1), feeds('threats', eng=1, what='replays an enter trigger every turn'), body(1, 4))
TAGS['Devastating Onslaught'] = T('X hasty copies of a creature until end of turn (X enter triggers)', wide(8, 5), swing('M', 5, what='an army of hasty copies'))
TAGS['Orthion, Hero of Lavabrink'] = T('2: hasty copy of a creature; 9: five copies', wide(4, 4, eng=1, cost=1), swing('M', 9, what='five hasty copies'))
TAGS['Grasp of Fate'] = T('exile a nonland permanent from each opponent while it stays', answer(3, 'exile', extra=2, kinds='caep'))
TAGS['The Super Hero Civil War'] = T('saga: steal two creatures (total MV 6 or less), team pump, then a fight', answer(5, 'steal', extra=1), swing('M', 5, what='steal two creatures'))
TAGS['Fear of Burning Alive'] = T('ETB 4 damage to each opponent (Jolly/Panharmonicon copies do it again)', tall(4, 6), finish('Burst', 12, 6))
# 0.12.858 (2026-12-18) Kyle's clear upgrades: Swords, Path, Restoration Angel, Darksteel Splicer
for _o, _n in (('Divergent Transformations', 'Swords to Plowshares'), ('Right of Vengeance', 'Path to Exile'), ('Oliphaunt', 'Restoration Angel'), ('Boldwyr Intimidator', 'Darksteel Splicer')):
    ADD[ADD.index(_o)] = _n; TAGS.pop(_o, None)
TAGS['Swords to Plowshares'] = T('exile a creature', answer(1, 'exile', inst=1))
TAGS['Path to Exile'] = T('exile a creature', answer(1, 'exile', inst=1))
TAGS['Restoration Angel'] = T('flash 3/4 flier; blinks a creature to replay its enter trigger (or save it)', evasive(3, 'fly'), survive(4, prot1=1, inst=1),
    feeds('threats', what='replays an enter trigger'), body(3, 4))
TAGS['Darksteel Splicer'] = T('enters: three indestructible 3/3 Golems; every Jolly copy makes three more', wide(9, 7), feeds('threats', eng=1, what='Jolly copies make three Golems each turn'), body(1, 1))
# 0.12.859 (2026-12-18) Kyle: the 33 aren't locked. Ephemerate and Viashino Pyromancer in for Voldaren Thrillseeker and Figure of Destiny.
for _o, _n in (('Voldaren Thrillseeker', 'Ephemerate'), ('Figure of Destiny', 'Viashino Pyromancer')):
    KEEP[KEEP.index(_o)] = _n; TAGS.pop(_o, None)
TAGS['Ephemerate'] = T('blink a creature twice (rebound): replays its enter trigger, or saves it', survive(1, prot1=1, inst=1), feeds('threats', what='replays an enter trigger twice'))
TAGS['Viashino Pyromancer'] = T('enters: 2 damage to a player (every Jolly copy does it again)', drain(2, 2), body(2, 1))
# 0.12.859 tag passes on the finished list
TAGS["Patrician's Scorn"] = T('destroy all enchantments (yours too: Grasp of Fate, Fear of Burning Alive); free after another white spell',
    answer(4, 'destroy', wipe=1, kinds='e', inst=1, cond=0.7))
TAGS['Brion Stoutarm'] = T('lifelink; fling a creature at a player (fling the balloon copies before they are sacrificed)',
    drain(4, 4), feeds('reach', eng=1, what='flings the end-of-turn copies'), body(4, 4))
TAGS['Mirror Box'] = T('no legend rule (Jolly can copy Grilka, Drakuseth, Calamity); legends +1/+1, nontoken creatures +1/+1 more per same name',
    board(2, 8, 3, cond=0.7), feeds('threats', eng=1, what='lets Jolly copy legends'))
TAGS['Rapacious Dragon'] = T('3/3 flyer; ETB two Treasures (copy it with Jolly)', ramp(2, 5), evasive(3, 'fly'), body(3, 3))
# 0.12.898 (2026-12-18) Kyle: Muster the Departed in for Ignition Team. Populate at end step copies a balloon token before it's sacrificed, so the copy stays.
KEEP[KEEP.index('Ignition Team')] = 'Muster the Departed'; TAGS.pop('Ignition Team', None)
TAGS['Muster the Departed'] = T('enters: 1/1 flying Spirit; end step after a creature died: populate (copy a Jolly balloon token before it is sacrificed, and it stays)',
    wide(2, 3, eng=1), feeds('threats', eng=1, what='keeps a balloon copy every turn'))

# 0.12.939 missed-tag audit: effects in the card text that a rule or a same-effect card already scores
add_tags(TAGS, 'Grilka, Widowed Warrior', '', scale(ramp(4, 6, kind='T', color=2), 0.5))

# 0.12.943 (2026-12-23) Kyle's own Archidekt list replaces the site's list, minus the three cuts he agreed to
# (Unstable Molecule Suit, Magma Jet, Grilka). Shared cards reuse the tags they already have in other decks.
for _n in ['Boldwyr Aggressor', 'Borderland Behemoth', "Cartographer's Hawk", 'Electroduplicate', 'Gimli of the Glittering Caves', 'Grilka, Widowed Warrior', 'Hamletback Goliath', 'Magma Jet', 'Minion Reflector', 'Mirror Box', "Patrician's Scorn", 'Repel Calamity', 'Sunrise Sovereign', 'The Super Hero Civil War', 'Unstable Molecule Suit', 'Viashino Pyromancer']: TAGS.pop(_n, None)
import eddie_narset as _en, dragons as _dr, eddie_kasla as _ek, vile as _vi
for _m, _n in ((_en, 'Scourge of the Throne'), (_dr, 'Skyline Despot'), (_ek, 'Siege-Gang Commander'), (_vi, 'Knollspine Dragon'), (_ek, 'Impact Tremors')):
    TAGS[_n] = _m.TAGS[_n]
add_tags(TAGS, 'Scourge of the Throne', 'a hasty Jolly copy brings an extra combat every turn', feeds('finish', eng=1, what='Jolly copy: an extra combat every turn'))
add_tags(TAGS, 'Skyline Despot', 'Jolly copies take the monarch back', feeds('cards', eng=1, what='Jolly copies take the monarch back'))
add_tags(TAGS, 'Siege-Gang Commander', 'every Jolly copy makes three more Goblins that stay', feeds('threats', eng=1, what='three Goblins every Jolly copy'))
add_tags(TAGS, 'Knollspine Dragon', 'copy it after combat to refill', feeds('cards', eng=1, what='Jolly copy after combat refills your hand'))
TAGS['Inferno Titan'] = T('6/6; 3 damage split up on entering and on every attack (every Jolly copy too)', tall(6, 6),
    answer(6, 'damage', eng=1, cond=0.7, kinds='cp'), feeds('interaction', eng=1, what='3 damage every Jolly copy'))
TAGS['Zealous Conscripts'] = T('haste; steal and untap any permanent for a turn; a copy can untap Jolly (endless copies with Panharmonicon and a mana rock)',
    swing('M', 5, what='steals their best permanent for a turn'), finish('Combo Piece', 0, 5, cond=0.5), feeds('threats', eng=1, what='untaps Jolly for another copy'), body(3, 3))
TAGS['Firbolg Flutist'] = T('steal a creature for a turn with haste and myriad (hits every opponent)', swing('M', 6, what='steals a creature that attacks everyone'),
    feeds('threats', eng=1, what='steals one every Jolly copy'), body(4, 4))
TAGS["Emrakul's Hatcher"] = T('three Eldrazi Spawn (one mana each, or chump blockers); every Jolly copy makes three more', ramp(3, 5, kind='T'),
    feeds('mana', eng=1, what='three more Spawn every Jolly copy'), body(3, 3))
TAGS['Blasphemous Act'] = T('13 to every creature, often 1-3 mana', answer(4, 'damage', wipe=1))
TAGS['Glittering Stockpile'] = T('red rock that saves up; cash it in for a big turn', ramp(1, 3, imm=1, nc=1))
TAGS['Another Round'] = T('blink your whole team, X more times: every enter trigger at once', swing('L', 5, what='every enter trigger at once'),
    feeds('threats', what='replays every enter trigger'))
TAGS["Last Light of Durin's Day"] = T('six Mountains later: any Dragon straight into play; or mountaincycling 2', scale(tutor('bf', 't', 2, slow=1), 0.4),
    select(2, dig=1, label='Mountaincycling (MV:2)'))
TAGS['Vessel of Volatility'] = T('save up a burst of red mana', ramp(2, 2, kind='T'))
TAGS['Pumpkin Bombs'] = T('discard two, draw three (feeds Feldon); then an opponent gets it', draw(1, 2))
# 0.12.945 (Kyle) second tag pass
add_tags(TAGS, 'Brion Stoutarm', 'a sacrifice outlet for a creature that would die anyway', survive(4, sac=1))
add_tags(TAGS, 'Darksteel Splicer', '', [E('survival', 0.2, 'Keyword: your Golems are indestructible', kind='survive', part='Endure')])
