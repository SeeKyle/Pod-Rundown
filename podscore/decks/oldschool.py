from formulas import *
import importlib
C = 1
META = {'file': 'The_Old_Guard', 'deck': 'The Old Guard', 'icon': '🦁', 'owner': 'Kyle', 'colors': 1, 'cmdr': ['Jareth, Leonine Titan'], 'secret': [], 'archetype': 'Old-School Soldiers', 'board': 9, 'creatures': 8}
# 0.12.936 (Kyle): Jareth leads, General Jarkeld moved to the 99, deck renamed from General Oldschool to The Old Guard.
# 0.12.933 (Kyle): mono-white old-border Soldiers. 0.12.935: nine swaps from his own cards; all the banding creatures came out.
# Banding has no formula of its own. It lets you split the other creature's combat damage, so it is scored as partial damage prevention (Survival).
# Provoke picks a blocker and fights it: a small repeatable, conditional answer.
# Soldier "tappers" that only hit attackers or blockers are repeatable instant removal with a condition; the scarier ones also deter attacks (Politics).
def band(mv, k=0.45): return survive(mv, prevent=k, label=f'Survive (Banding): you split the combat damage (MV:{mv})', part='Endure')
def deter(mv, k=0.5): return politics(mv, punish=k, label=f'Politics (Deterrents): attacking you costs a creature (MV:{mv})')
def provoke(mv, k=0.35): return answer(mv, 'damage', eng=1, nc=0, cond=k, label=f'Answer (Provoke): picks a creature and makes it block (MV:{mv})')
TAGS = {
 "General Jarkeld": T('tap: swap the blockers of two of your attackers. Clever, but it needs two blocked attackers', board(1, 2, 4, cond=0.5, label='Threat: Board Power: swapped blocks win the fight (MV:4)'), body(1, 2)),
 "Adaptive Automaton": T('Soldiers +1/+1', board(1, 8, 3), body(2, 2)),
 "Alaborn Zealot": T('blocks a creature: destroy both', answer(1, 'destroy', nc=0, cond=0.5), deter(1), body(1, 1)),
 "Ambitious Farmhand // Seasoned Cathar": T('fetches a Plains to hand; coven: becomes a 3/3 lifelinker', tutor('H', 'narrow', 2, nc=0, label='Fixing: a Plains to hand (MV:2)') if False else ramp(0.3, 2, kind='L', land=1, label='Land drop: a Plains to hand (MV:2)'), survive(2, life=3, label='Survive (Endure): Seasoned Cathar lifelink (MV:2)'), body(3, 3)),
 "Archery Training": T('aura: tap to shoot an attacker or blocker, bigger every upkeep', answer(1, 'damage', big=1, inst=1, eng=1, nc=0, cond=0.5), deter(1, 0.4)),
 "Astral Cornucopia": T('X counters: X mana of any color', ramp(1, 3, imm=1, nc=1)),
 "Burnished Hart": T('sacrifice: two basics onto the battlefield', ramp(2, 6, land=1, kind='L'), body(2, 2)),
 "Catapult Master": T('tap five Soldiers: exile any creature, as many times as you have fives', answer(5, 'exile', inst=1, eng=1, nc=0, cond=0.65), deter(5), body(3, 3)),
 "Catapult Squad": T('tap two Soldiers: 2 damage to an attacker or blocker, repeatable every combat', answer(2, 'damage', inst=1, eng=1, nc=0, cond=0.6), deter(2), body(2, 1)),
 "Cathars' Crusade": T('every creature entering: +1/+1 counter on the whole team', board(2.5, 8, 5)),
 "Charitable Levy": T('noncreature spells cost 1 more (yours are mostly creatures); after three: a card and a Plains', politics(2, tax=1, sym=0), ramp(1, 2, kind='L', land=1), draw(1, 2)),
 "Commander's Sphere": None,
 "Crusader of Odric": T('as big as your creature count', tall(8, 3), body(4, 4)),
 "Daru Stinger": T('amplify; tap: that much damage to an attacker or blocker', answer(4, 'damage', big=1, inst=1, eng=1, nc=0, cond=0.5), deter(4), body(3, 3)),
 "Daru Warchief": T('Soldiers cost 1 less and get +1/+2', ramp(1.5, 4, boost=True), board(1, 8, 4), survive(4, tough=4, label='Survive (Endure): Soldiers +0/+2 (MV:4)'), body(1, 1)),
 "Deftblade Elite": T('provoke; {1}{W}: takes and deals no combat damage (takes a blocker out of the way)', provoke(1), survive(1, prevent=0.3), body(1, 1)),
 "Diversionary Tactics": T('tap two creatures: tap any creature', answer(4, 'bounce', inst=1, eng=1, cond=0.7, label='Answer (Tapper): shuts down a creature every turn (MV:4)'), politics(4, redirect=0.5, label='Politics (Direction): you choose who can attack or block (MV:4)'), feeds('interaction', eng=1, what='sets up Steam Catapult')),
 "Elite Archers": T('tap: 3 damage to an attacker or blocker', answer(6, 'damage', big=1, inst=1, eng=1, nc=0, cond=0.65), deter(6), body(3, 3)),
 "Enlistment Officer": T('first strike; ETB: every Soldier in the top four to hand (about 1.5)', draw(1.5, 4, imm=1, nc=0), body(2, 3)),
 "Gilded Lotus": None,
 "Hand of Justice": T('tap three white creatures: destroy any creature, every turn', answer(6, 'destroy', inst=1, eng=1, nc=0, cond=0.9), deter(6), body(2, 6)),
 "Heavy Ballista": T('tap: 2 damage to an attacker or blocker', answer(4, 'damage', inst=1, eng=1, nc=0, cond=0.55), deter(4), body(2, 3)),
 "Hedron Archive": T('taps for two colorless; cash in for two cards', ramp(2, 4, imm=1, nc=1), draw(1, 6, label="Draw (2) one time, late (MV:4)")),
 "High Ground": T('each creature blocks one more', politics(1, fort=0.6), survive(1, prevent=0.4)),
 "Holy Day": T('fog', survive(1, fog=1, inst=1)),
 "Horn of Greed": T('everyone draws when they play a land', draw(1, 3, eng=1, sym=1), politics(3, hug=1)),
 "Lancers en-Kor": T('trample; {0}: move damage to another creature (spread it around for free)', survive(5, prevent=0.6), tall(3, 5, cond=0.7), body(3, 3)),
 "Lashknife Barrier": T('draws a card; every source does 1 less to your creatures', draw(1, 3), survive(3, prevent=0.8, eng=1)),
 "Lowland Tracker": T('first strike and provoke: picks a fight it wins', provoke(5, 0.5), body(2, 2)),
 "Major Teroh": T('2/3 flier; sacrifice: exile all black creatures', evasive(2, 'fly'), answer(4, 'exile', wipe=1, wexile=1, oneside=1, inst=1, nc=0, cond=0.35), body(2, 3)),
 "Mazemind Tome": T('four uses: scry or draw, then 4 life', draw(2, 2), select(2, scry=1), survive(2, lifeoneoff=4)),
 "Mentor of the Meek": T('{1}: draw for each small creature entering; almost every Soldier counts', draw(1, 3, eng=1, nc=0, src='S'), body(2, 2)),
 "Metallic Mimic": T('each Soldier enters with an extra +1/+1 counter', board(1, 6, 2), body(2, 1)),
 "Mind Stone": None,
 "Mind's Eye": T('{1}: draw whenever an opponent draws', draw(2, 5, eng=1, src='O')),
 "Mine Bearer": T('tap, sacrifice: destroy an attacker', answer(3, 'destroy', inst=1, nc=0, cond=0.75), deter(3), body(1, 1)),
 "Mishra's Bauble": T('free: peek and draw next upkeep', draw(1, 0, free=1)),
 "Mounted Archers": T('2/3 reach; {W}: blocks one more', survive(4, prevent=0.35), body(2, 3)),
 "Oracle's Attendants": T('tap: takes all the damage from one source for a creature', survive(4, prot1=1, eng=1, inst=1), body(1, 5)),
 "Ornithopter of Paradise": None,
 "Out of Time": T('phase out every creature until the counters run out (usually many turns)', answer(3, 'exile', wipe=1, inst=0), swing('M', 3, what='every creature gone for turns')),
 "Palladium Myr": None,
 "Pursuit of Knowledge": T('skip three draws, then draw seven', draw(4, 4)),
 "Reconnaissance": None,
 "Reveille Squad": T('attacked while untapped: untap your whole team (your tappers work on every turn)', politics(4, fort=0.7), feeds('interaction', eng=1, what='untaps every tapper when you are attacked'), survive(4, prevent=0.3), body(3, 3)),
 "Shield Dancer": T('{2}{W}: an attacker hits itself instead', answer(3, 'damage', inst=1, eng=1, nc=0, cond=0.4), deter(3), body(1, 3)),
 "Skullclamp": T('equip 1: X/1 Soldiers become two cards, over and over', draw(2, 1, eng=1, nc=0)),
 "Slate of Ancestry": T('4, tap, discard hand: draw one per creature', draw(5, 4, eng=1, restr=1)),
 "Sol Ring": None,
 "Soltari Visionary": T('shadow; each hit destroys an enchantment', evasive(2, 'shadow'), answer(3, 'destroy', eng=1, nc=0, kinds='e', cond=0.6), body(2, 2)),
 "Springleaf Drum": T('tap a creature for mana', ramp(1, 1, nc=1)),
 "Steam Catapult": T('on your turn, tap: destroy a tapped creature (whoever attacked, or whoever Diversionary Tactics tapped)', answer(5, 'destroy', eng=1, nc=0, cond=0.75), deter(5), body(2, 3)),
 "Swooping Talon": T('2/6 flier that can drop down and provoke', evasive(2, 'fly'), provoke(6, 0.5), body(2, 6)),
 "Trap Runner": T('tap: an unblocked attacker becomes blocked', survive(4, prevent=0.8, eng=1), deter(4, 0.4), body(2, 3)),
 "Vanquisher's Banner": T('Soldiers +1/+1; draw on every Soldier', board(1, 8, 5), draw(1, 5, eng=1)),
 "Weathered Wayfarer": T('behind on lands: any land to hand every turn (Maze of Ith, Emeria, Minas Tirith)', ramp(1, 1, kind='L', land=1, label='Land drops: any land to hand (MV:1)'), body(1, 1)),
 "Well of Knowledge": T('{2}: draw, as many times as you can pay, on your draw step (everyone can)', draw(1.5, 3, eng=1, sym=1), politics(3, hug=1)),
 "Emeria, the Sky Ruin": T('tapped; seven Plains: a creature back every upkeep', land(0, C, 'T'), survive(0, ret=1, eng=1, label='Survive (Recover): seven Plains, a creature back every turn', part='Recover')),
 "Labyrinth of Skophos": T('colorless; 4: removes an attacker or blocker from combat', land(0, C), survive(4, prevent=0.6, inst=1), deter(4, 0.4)),
 "Maze of Ith": T('no mana; tap: one attacker does nothing', survive(0, prevent=1, eng=1, inst=1), politics(0, fort=0.5)),
 "Minas Tirith": T('untapped with Jarkeld or Teroh out; draw a card after attacking with two', land(0, C, 0.3), draw(0.7, 2, eng=1, restr=1)),
 "Myriad Landscape": None,
 "War Room": T('colorless; 3 and 1 life: draw a card', land(0, C), draw(0.7, 3, eng=1)),
 # ---- 0.12.935: the nine cards Kyle swapped in (all from his own collection)
 "Jareth, Leonine Titan": T('4/7 that blocks as an 11/14; {W}: protection from a color', tall(4, 6), scale(evasive(4, 'menace', label='Reach: {W} per color makes it unblockable by that color (4 power)'), 0.6), survive(6, ownkw=1, prevent=0.5), answer(6, 'destroy', eng=1, nc=0, cond=0.6, label='Answer (Blocker): kills almost anything he blocks (MV:6)'), deter(6, 1.0)),
 "Kjeldoran Royal Guard": T('tap: takes all the unblocked combat damage meant for you (a big enough hit kills it)', survive(5, prevent=0.7, eng=1), politics(5, fort=0.4), body(2, 5)),
 "Unquestioned Authority": T('draws a card; creatures can\'t block or hurt whoever wears it (Crusader of Odric)', draw(1, 3), gives_ev(5, 'protc', 3), scale(survive(3, prot1=1), 0.5)),
 "Shelter": T('protection from a color, draw a card', draw(1, 2), survive(2, prot1=1, inst=1)),
 "Crossbow Infantry": T('tap: 1 damage to an attacker or blocker', answer(2, 'damage', inst=1, eng=1, nc=0, cond=0.4), deter(2, 0.4), body(1, 1)),
 "Flickering Ward": T('protection from a color; {W}: back to hand to use again', survive(1, prot1=1), [E('survival', 0.15, 'Comes back to hand: moves to the next creature', kind='survive', part='Endure')], gives_ev(5, 'menace', 1, cond=0.6, label="Reach: that color's creatures can't block it (5 power)")),
 "Frontline Strategist": T('flip: only Soldiers deal combat damage this turn, so your blocks win every fight', survive(4, fog=1, inst=1), answer(4, 'damage', inst=1, nc=0, cond=0.3), body(1, 1)),
 "Aven Cloudchaser": T('2/2 flier; ETB: destroy an enchantment', answer(4, 'destroy', nc=0, kinds='e', cond=0.9), evasive(2, 'fly'), body(2, 2)),
 "Gallantry": T('a blocker gets +4/+4 and usually kills the attacker; draw a card', draw(1, 2), answer(2, 'damage', big=1, inst=1, cond=0.5)),
}
_SRC = {'blood': ["Commander's Sphere"], 'family': ["Ornithopter of Paradise"], 'modular': ["Palladium Myr"], 'eddie_narset': ["Mind Stone"], 'dragons': ["Myriad Landscape"], 'depala': ["Reconnaissance"]}
for _d in ['mech', 'robots2', 'modular', 'blood', 'dragons', 'grim', 'casino', 'zurgo', 'depala']:
    _m = importlib.import_module(_d)
    for _n in [k for k, v in TAGS.items() if v is None]:
        if _n in _m.TAGS and _m.TAGS[_n] and _d not in ('x',): _SRC.setdefault(_d, []).append(_n)
for _d, _ns in _SRC.items():
    _m = importlib.import_module(_d)
    for _n in _ns:
        if TAGS.get(_n) is None and _m.TAGS.get(_n): TAGS[_n] = _m.TAGS[_n]
assert not [k for k, v in TAGS.items() if v is None], [k for k, v in TAGS.items() if v is None]

# 0.12.935: swapped out by Kyle 2026-12-23 (seven banding Soldiers, Kjeldoran Skyknight and Cleansing Meditation). Tags kept in case one comes back.
CUT = {
 "Kjeldoran Phalanx": T('2/5 first strike bander: a wall nobody wants to swing into', band(6, 0.6), deter(6, 0.4), body(2, 5)),
 "Icatian Phalanx": T('2/4 bander', band(5), body(2, 4)),
 "Kjeldoran Escort": T('2/3 bander', band(4), body(2, 3)),
 "Benalish Infantry": T('1/3 bander', band(3), body(1, 3)),
 "Shield Bearer": T('0/3 bander', band(2), body(0, 3)),
 "Kjeldoran Skyknight": T('1/1 flying first strike bander', evasive(1, 'fly'), band(3), body(1, 1)),
 "Icatian Infantry": T('{1}: first strike; {1}: banding', band(1, 0.35), body(1, 1)),
 "Cleansing Meditation": T('destroy all enchantments, yours too; threshold brings yours back', answer(3, 'destroy', wipe=1, kinds='e', cond=0.7)),
 "Kjeldoran Skycaptain": T('2/2 flying first strike bander', evasive(2, 'fly'), band(5, 0.5), body(2, 2)),
}

# 0.12.939 missed-tag audit: effects in the card text that a rule or a same-effect card already scores
add_tags(TAGS, 'Lancers en-Kor', '', evasive(3, 'trample'))
