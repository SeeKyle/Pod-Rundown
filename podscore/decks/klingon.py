from formulas import *
import importlib
C = 3
META = {'file': 'Klingon_Fury', 'deck': 'Klingon Fury', 'icon': '🗡️', 'owner': 'Kyle', 'colors': 3, 'cmdr': ['Worf, Defiant Commander'], 'secret': [], 'archetype': 'Warrior Battlefront Tokens', 'board': 12, 'creatures': 7}
# 0.12.850 Klingon Fury precon upgraded with Thunder's Decree (20 swaps). Kyle leans Warriors-matter, not Klingon:
# every precon payoff reads "Klingon or Warrior". Battlefront X = opponents attacked; the deck swings at all three,
# so X is scored as about 2.5. Zurgo is now in the 99 (not the commander), so 'sacrifice at end step' copies
# mostly leave again: those copy cards keep their attack-turn damage only.
TAGS = {
 "Worf, Defiant Commander": T('ETB hasty 2/1 Warrior; battlefront: exile X off the top each attack and play them through next turn',
    wide(2, 5), draw(2.5, 5, eng=1, src='S'), body(3, 4)),
 "Chancellor Gorkon": T('5/3 vigilance; when it dies, exile up to two creatures', tall(5, 5), answer(5, 'exile', hits='2', cond=0.6)),
 "Curzon Dax, Bound by Blood": T('Klingon/Warrior deaths ping each opponent 1 (end-step tokens count); dies: drop a 3-drop from hand',
    tall(4, 4), drain(3, 4), survive(4, comeback=1)),
 "Gagh Slinger": T('Klingon/Warrior spells cost 1 less; each one entering pings each opponent', ramp(1, 3, boost=True), drain(4, 3)),
 "Galvanizing Tenor": T('menace; battlefront: goad up to X creatures each attack', tall(4, 4), evasive(4, 'menace'), politics(4, goadx=1, eng=1)),
 "Gnarling Targ": T('trample; whenever you attack, Klingons and Warriors +2/+0 and trample', tall(4, 5), board(2, 8, 5), gives_ev(8, 'trample', 5, eng=1)),
 "Imperial Hullbreachers": T('squad fliers with battle cry', wide(4, 5), evasive(2, 'fly'), board(1, 8, 3)),
 "Lovisa Coldeyes": T('Warriors +2/+2 and haste (24 Warriors plus the tokens; helps opponents\' Warriors too)', board(2, 10, 5), gives_ev(0, 'fly', 5, eng=1, label='Reach: team haste'), body(3, 3)),
 "Kang, Suspicious Captain": T('goads an opposing creature (and himself); goaded attacks put counters on your creature',
    tall(4, 4), politics(4, goad1=1), board(1, 3, 4)),
 "Koloth, Tribble Hunter": T('each player gets two goaded 1/1 Tribbles every end step (theirs must attack someone else)',
    wide(2, 4, eng=1), politics(4, goadx=1, eng=1)),
 "Kor, Cause of Vengeance": T('each attack: sacrifice a creature (a token that dies anyway) to draw and give Klingons/Warriors +2/+2',
    draw(1, 4, eng=1), board(2, 8, 4), tall(4, 4)),
 "Korok, Liberated Rage": T('attacks: whole team +X/+X', board(2.5, 8, 4, cond=0.8), body(2, 2)),
 "Kurn, Son of Mogh": T('deathtouch; attacks: draw X, lose X', draw(2, 3, eng=1), body(2, 3)),
 "Martok, Hero of the Empire": T('every attack: +1/+1 counters on up to X creatures (they stay)', board(1, 6, 3), body(2, 2)),
 "Professional Face-Breaker": None,
 "Qo'noS Quartermaster": T('menace; attacks add a mana of any color for the turn', ramp(1, 2, color=2, kind='E'), evasive(2, 'menace')),
 "Herald's Horn": T('Warriors cost 1 less; upkeep: Warrior on top goes to hand', ramp(1, 3, boost=True), draw(0.5, 3, eng=1)),
 "K't'inga-Class Battle Cruiser": T('ETB/attack: two Warriors fly; station 5/5 flier', gives_ev(6, 'fly', 3, eng=1, cond=0.6), tall(5, 3, cond=0.6), evasive(5, 'fly')),
 "The Beacon of Kahless": T('any color; battlefront: X mana of one color after attacking', ramp(1.5, 3, color=2)),
 "The Sword of Kahless": T('+2/+2; each attack: put a Klingon/Warrior from the top five onto the battlefield',
    pump(2, 4, equip=2), cheat(3, 0, 4, eng=1, odds=0.8)),
 "Relic of Legends": T('any color; tap an untapped legend (Worf, Kor, Kurn, Martok, Kang...) for another', ramp(1.5, 3, color=2)),
 "Ruinous Ultimatum": T('destroy every nonland permanent your opponents control', answer(7, wipe=1, oneside=1, kinds='caep'), swing('L', 7, what='one-sided board wipe')),
 "The Promise of Kahless": T('sacrifice a Warrior: every other Klingon/Warrior in the graveyard comes back', survive(5, mass=1, part='Recover')),
 "Rite of Ascension": T('battlefront: a tapped attacking 2/1 Warrior per opponent attacked, every attack', wide(6, 4, eng=1)),
 "Sins of the Father": T('saga: each opponent sacrifices a nontoken creature; a 2/1 Warrior per opponent; exile a graveyard and drain',
    answer(5, 'edict', hits='2'), wide(6, 5), drain(3, 5, cond=0.6)),
 "Warleader's Call": T('team +1/+1; each creature entering pings each opponent', board(1, 10, 3), drain(4, 3)),
 "Valorous Stance": T('instant: indestructible, or destroy a toughness 4+ creature', answer(2, 'destroy', inst=1, cond=0.7), survive(2, prot1=1, inst=1)),
 # 0.12.937: Kyle's six swaps, tagged line by line from the card text. Precedents: Gix = Raiders' Spoils (connect draw, restr); Fervent Charge = Nobilis of War / Skyhunter Strike Force (attack pump = Board + Overrun);
 # Within Range = Campaign of Vengeance (1 per attacker); Zuko's counters double on their own (counters.py). Firebending mana is x0.2: only instants can use it.
 "Within Range": T('two Warriors; every attack drains each opponent 1 per creature attacking them, blocked or not', wide(2, 4), drain(6, 4)),
 "Gix, Yawgmoth Praetor": T('every creature that connects can draw a card for 1 life; 7 mana: play cards off an opponent\'s library free', draw(1, 3, eng=1, restr=1), draw(3, 7, src='O'), body(3, 3)),
 "Fervent Charge": T('every creature you attack with gets +2/+2 (tokens made already attacking miss it)', board(2, 7, 4), finish('Overrun', 14, 4, eng=1, cond=0.6)),
 "Fire Lord Zuko": T('each spell cast or permanent played from exile (Worf) puts a +1/+1 counter on the whole team; attack mana that only lasts through combat', board(1, 8, 3, cond=0.8), scale(ramp(2, 3, kind='E'), 0.2), body(2, 4)),
 "Alesha, Who Laughs at Fate": T('first strike; a counter every attack; raid: returns a creature up to her power every end step', survive(3, ret=1, eng=1), board(1, 1, 3), body(2, 2)),
 "Solemn Doomguide": T('4/5 flier; every dead Warrior gets unearth: back hasty for 2 mana, once', tall(4, 5), evasive(4, 'fly'), survive(5, ret=1, eng=1), second_life('unearth for your dead Warriors')),
 # 0.12.959: Kyle's seven swaps (five he picked, plus Boros Signet and Rograkh), tagged line by line from the card text.
 "Oketra's Monument": T('white creature spells cost 1 less (15 of 33); every creature spell you cast, any color, also makes a 1/1 vigilance Warrior', scale(ramp(1, 3, boost=True), 0.45), wide(2, 3, eng=1)),
 "Sunforger": T('+4/+0; unattach for R/W: find a red or white instant (Path, Valorous Stance, Return to Dust, Deflecting Palm, And They Shall Know No Fear) and cast it free',
    pump(4, 3, equip=3), scale(tutor('bf', 't', 3, inst=1, eng=1), 0.6)),
 "And They Shall Know No Fear": T('instant: name Warrior, the whole team gets +1/+0 and indestructible', survive(2, protall=1, ind=1, inst=1), board(1, 8, 2, oneoff=1, cond=0.5)),
 "Deflecting Palm": T('instant: prevent one source\'s damage to you and throw it back at its controller', survive(2, prevent=0.5, inst=1), finish('Burst', 7, 2, inst=1, cond=0.6), politics(2, punish=1, inst=1)),
 "Indelicate Healer": T("team lifelink whenever a Klingon or Warrior enters, so most turns", survive(3, life=6, eng=1), body(3, 3)),
 "Odric, Lunarch Marshal": T('each combat the team shares flying, first strike, menace, trample, deathtouch and more from whoever has it',
    gives_ev(8, 'fly', 4, eng=1, cond=0.8), finish('Overrun', 10, 4, eng=1, cond=0.4), body(3, 3)),
 "Rograkh, Son of Rohgahh": T('free 0/1 Warrior with first strike, menace and trample: holds the pumps, shares its keywords through Odric, or feeds Kor', evasive(2, 'menace'), body(0, 1)),
 "Canyon Slough": T('tapped B/R typed dual; cycling', land(1, C, 'T', typed=1, flex=1)),
 "Unclaimed Territory": T('colorless, or any color for Warrior creature spells (name Warrior)', land(1, C)),
 "Glittering Massif": T('tapped R/W typed dual; cycling', land(1, C, 'T', typed=1, flex=1)),
 "Eclipsed Steppe": T('W/B typed dual, untapped with two basics', land(1, C, 0.7, typed=1)),
 "Vault of Champions": T('W/B, untapped in multiplayer', land(1, C)),
}

# cards already tagged in other decks: copy those tags
_SRC = {'zurgo': ["Mardu Siegebreaker", "Boros Signet", "Kargan Warleader", "Crippling Fear", "Raiders' Spoils", 
                   "Primaris Eliminator", "Harper Recruiter", "Ultramarines Honour Guard", 
                   "Infantry Shield", "Merciless Executioner", "Greven, Predator Captain",
                  "Zurgo, Thunder's Decree",  "Fleshbag Marauder",  "Arcane Signet", "Sol Ring",
                  "Battlefield Forge", "Ash Barrens", "Nomad Outpost", "Path of Ancestry", "Smoldering Marsh", "Blood Crypt", "Marsh Flats", "Bloodstained Mire"],
        'casino': ["Professional Face-Breaker"], 'eddie_narset': ["Combat Celebrant"], 'family': ["Path to Exile"],
        'mathas': ["Talisman of Conviction", "Talisman of Hierarchy", "Talisman of Indulgence", "Night's Whisper", "Foreboding Ruins", "Furycalm Snarl", "Shineshadow Snarl"],
        'eddie_splinter': ["Vindicate"], 'depala': ["Return to Dust", "Clifftop Retreat", "Command Tower", "Rogue's Passage"],
        'mech': ["Dragonskull Summit"], 'thing': ["Exotic Orchard", "Radiant Summit"], 'grim': ["Isolated Chapel"]}
for _d, _names in _SRC.items():
    _m = importlib.import_module(_d)
    for _n in _names:
        TAGS[_n] = _m.TAGS[_n]
for _n in ["Exotic Orchard", "Radiant Summit", "Isolated Chapel", "Clifftop Retreat", "Command Tower", "Dragonskull Summit", "Foreboding Ruins", "Furycalm Snarl", "Shineshadow Snarl"]:
    _e = TAGS[_n][1][0]['entry']
    fix_land(TAGS, _n, C, _e)

# Zurgo is in the 99 here: the copy makers' tokens leave at end of turn unless he is out
for _n, _k in [("Mardu Siegebreaker", 0.8), ("Infantry Shield", 0.8)]:
    _note, _ents = TAGS[_n]
    TAGS[_n] = (_note.replace(' (Warriors stay)', '').replace(' (Warrior copies stay)', '').replace(' (Warriors stay)', '') + ' (temporary unless Zurgo is out)',
                [dict(e, pts=round(e['pts'] * _k, 3)) if e['kind'] == 'wide' else e for e in _ents])
_note, _ents = TAGS["Zurgo, Thunder's Decree"]
TAGS["Zurgo, Thunder's Decree"] = ('mobilize 2; while he is out, Warrior tokens dodge end-step sacrifices (copies and mobilize tokens stay)',
    _ents + wide(3, 3, eng=1, label='Threat: Wide: keeps Siegebreaker/Duke/Shield/Stormsinger copies (MV:3)')[:0])

# commander engine: Worf's battlefront card flow is always there from the command zone
META['cmd_engine'] = {"Worf, Defiant Commander": ['draw']}

# 0.12.939 missed-tag audit: effects in the card text that a rule or a same-effect card already scores
add_tags(TAGS, 'Korok, Liberated Rage', '', finish('Overrun', 16, 4, eng=1, cond=0.6))
add_tags(TAGS, 'Kor, Cause of Vengeance', '', finish('Overrun', 12, 4, eng=1, cond=0.5))
add_tags(TAGS, 'Gnarling Targ', '', finish('Overrun', 14, 5, eng=1, cond=0.6))
add_tags(TAGS, 'Imperial Hullbreachers', '', finish('Overrun', 6, 3, eng=1, cond=0.5))
