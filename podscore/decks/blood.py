from formulas import *
C = 2
META = dict(file='Blood_Suckers', deck='Blood Suckers', icon='🦇', owner='Cheez', colors=C,
            cmdr=['Zoraline, Cosmos Caller'], secret=[], archetype='Bat Lifedrain', board=10, creatures=7, protect_type='Bat')
TAGS = {
 'Zoraline, Cosmos Caller': T('3/3 flying vigilance; Bats attacking gain life; ETB/attack: pay WB + 2 life to return a 3-drop permanent',
    evasive(3, 'fly'), survive(3, ret=1, eng=1)),
 'Banishing Light': T('exile a nonland permanent', answer(3, 'exile', hits='any', kinds='caep')),
 'Godless Shrine': T('W/B shock land', land(1, C, life=1, typed=1)),
 'Orzhov Guildgate': T('tapped W/B', land(1, C, 'T')),
 'Darkstar Augur': T('flier; extra card every upkeep (offspring makes two)', draw(1, 3, eng=1, src='S'), evasive(2, 'fly')),
 'Wax-Wane Witness': T('2/4 flying vigilance; +1/+0 on life changes', evasive(3, 'fly')),
 'Stargaze': T('look at 2X, keep X, lose X (X about 5)', draw(5, 2, nc=0)),
 'Campaign of Vengeance': T('every attacker drains 1', drain(4, 5)),
 "Hazel's Nocturne": T('instant: two creatures back to hand, drain 2 each', draw(2, 4, src='S', imm=1), drain(2, 4)),
 'Lifecreed Duo': T('flier; gain 1 per creature entering', evasive(1, 'fly'), survive(2, life=1, eng=1)),
 'Star Charter': T('flier; end step digs four for a small creature', evasive(3, 'fly'), draw(1, 4, eng=1, restr=1)),
 'Moonstone Harbinger': T('flying deathtouch; Bats get +1/+0 and deathtouch on life changes', evasive(1, 'fly'), board(1, 6, 3, cond=0.7)),
 'Gurmag Swiftwing': T('flying, first strike, haste 1/2', evasive(1, 'fly')),
 'Aclazotz, Deepest Betrayal // Temple of the Dead': T('4/4 flying lifelink; attacks make everyone discard; comes back as a land',
    tall(4, 5, 'P'), evasive(4, 'fly'), answer(5, denial=1, discard=1, eng=1, kinds=''), survive(5, comeback=1)),
 'Moonrise Cleric': T('2/3 flier; gains 1 on attack', evasive(2, 'fly')),
 'Swords to Plowshares': T('exile a creature', answer(1, 'exile', inst=1), bargain()),
 'Cleric Class': T('+1 life on every gain; later counters and a reanimation', survive(1, life=2, eng=1), board(1, 3, 4), survive(5, ret=1)),
 'Despark': T('exile a 4+ MV permanent', answer(2, 'exile', big=1, hits='any', inst=1, kinds='caep')),
 'Diresight': T('surveil 2, draw 2', draw(2, 3), select(3, scry=2)),
 'Regal Bloodlord': T('flier; a Bat token each end step you gained life', evasive(2, 'fly'), wide(1, 5, eng=1)),
 'Starseer Mentor': T('3/5 flying vigilance; end step: 3 life or a sacrifice/discard', evasive(3, 'fly'), drain(3, 5)),
 'Cast Down': T('destroy a nonlegendary creature', answer(2, 'destroy', inst=1)),
 'Orzhov Signet': T('signet', ramp(1, 2, imm=1, color=1)),
 'Temple of Silence': T('tapped W/B scry land', land(1, C, 'T'), select(0, scry=1, onland=1)),
 'Isolated Chapel': T('W/B check land', land(1, C, 0.6)),
 'Crumb and Get It': T('+2/+2 and indestructible (gift a Food)', survive(1, prot1=1, ind=1, inst=1), politics(1, hug=1)),
 'Momo, Friendly Flier': T('1-drop flier; fliers cost 1 less', evasive(1, 'fly'), ramp(1, 1, boost=True)),
 'Essence Channeler': T('grows on every life gain, passes counters on', tall(4, 2, cond=0.6)),
 'Momo, Rambunctious Rascal': T('flier; 4 damage to a tapped creature', evasive(1, 'fly'), answer(3, 'damage', cond=0.7)),
 'Starfall Invocation': T('wrath; gift returns your best creature', answer(5, wipe=1, oneside=0.5), politics(5, hug=1)),
 'Vito, Thorn of the Dusk Rose': T('every life gain makes an opponent lose that much; lifelink for the team', drain(5, 3), finish('Burst', 10, 5, cond=0.5)),
 'Dark Ritual': T('B -> BBB', ramp(2, 1, imm=1, nc=1, kind='T')),
 'Fracture': T('destroy an artifact, enchantment or planeswalker', answer(2, 'destroy', hits='2', inst=1, kinds='aep')),
 'Momo, Playful Pet': T('flying vigilance 1-drop; leaving: Food, counter or scry 2', evasive(1, 'fly')),
 'Malakir Familiar': T('flying deathtouch, grows on life gain', evasive(2, 'fly'), survive(3, tough=1, bdt=1, bfly=1)),
 'Deep-Cavern Bat': T('flying lifelink; holds an opponent\'s best card', evasive(1, 'fly'), answer(2, denial=1, discard=1, kinds='')),
 'Arcane Signet': T('any commander color', ramp(1, 2, imm=1, nc=1, color=2)),
 'Gray Merchant of Asphodel': T('drains each opponent by your black devotion (about 6)', drain(6, 5)),
 'Sonar Strike': T('4 to an attacking, blocking or tapped creature', answer(2, 'damage', inst=1, cond=0.8)),
 'Anguished Unmaking': T('exile any nonland permanent', answer(3, 'exile', hits='any', inst=1, kinds='caep')),
 'Glidedive Duo': T('flier; ETB drains 2', evasive(3, 'fly'), drain(2, 5)),
 'Sol Ring': T('1 mana for 2', ramp(2, 1, imm=1, nc=1)),
 'Sign in Blood': T('draw 2', draw(2, 2)),
 'Etchings of the Chosen': T('Bats +1/+1; sac a Bat for indestructible', board(1, 10, 3), survive(3, prot1=1, ind=1, sac=1)),
 'Desecrated Tomb': T('a Bat every time creatures leave your graveyard', wide(1, 3, eng=1, cost=1)),
 'Ruin-Lurker Bat': T('1-drop flying lifelink', evasive(1, 'fly')),
 'Path of Ancestry': T('tapped any commander color', land(2, C, 'T')),
 'Path of Bravery': T('team +1/+1 while at starting life; attacks gain life', board(1, 8, 3, cond=0.6), survive(3, life=2, eng=1)),
 'Courier Bat': T('flier; returns a creature card if you gained life', evasive(2, 'fly'), draw(1, 3, src='S')),
 'Blight Keeper': T('1-drop flier; late drain 4', evasive(1, 'fly'), drain(4, 9)),
 'Unbreakable Formation': T('team indestructible (+counters in main phase)', survive(3, protall=1, ind=1, inst=1), board(1, 8, 3, cond=0.5)),
 'Abiding Grace': T('end step: gain 1 or return a 1-drop creature', survive(3, life=1, eng=1), survive(3, ret=1, eng=1)),
 'Starlit Soothsayer': T('flier; surveil 1 each end step', evasive(2, 'fly'), select(3, scry=1, eng=1)),
 'Sanguine Bond': T('every life gain makes an opponent lose that much', drain(5, 5), finish('Burst', 10, 5, cond=0.5)),
 "Commander's Sphere": T('any commander color; sacrifice to draw', ramp(1, 3, imm=1, nc=1, color=2)),
 'Valley Rotcaller': T('menace; attacks drain per Bat/Squirrel/Lizard/Rat', drain(4, 2), evasive(1, 'menace')),
 'Pristine Talisman': T('colorless rock, gains 1', ramp(1, 3, imm=1, nc=1)),
 'Basilica Screecher': T('flier; extort', evasive(1, 'fly'), drain(1, 2)),
 'Mortify': T('destroy a creature or enchantment', answer(3, 'destroy', hits='2', inst=1, kinds='ce')),
 'Revenge of Ravens': T('attackers drain 1 each', politics(4, punish=1, eng=1), drain(1, 4)),
 'Starscape Cleric': T('flier; each life gain pings each opponent', evasive(2, 'fly'), drain(3, 2)),
 'Command Tower': T('any commander color', land(2, C)),
 'Valley Questcaller': T('other Bats +1/+1; scry on Bat ETB', board(1, 10, 2), select(2, scry=1, eng=1)),
 'Beacon of Immortality': T('double your life; with Sanguine Bond or Vito it hits one opponent for that much', survive(6, lifeoneoff=20, inst=1), finish('Burst', 20, 6, inst=1, cond=0.4)),
 'Mirkwood Bats': T('flier; each token made or sacrificed drains 1', evasive(2, 'fly'), drain(1, 4)),
 'Shineshadow Snarl': T('W/B snarl', land(1, C, 0.6)),
 'Lunar Convocation': T('end-step drains and Bats; pay 2 life to draw', drain(1, 2), draw(1, 2, eng=1, restr=1), scale(wide(1, 2, eng=1), 0.5)),
 'Evolving Wilds': T('fetch a basic, tapped', land(2, C, 'T')),
 'Epicure of Blood': T('4/4; every life gain pings each opponent', drain(3, 5), tall(4, 5)),
 'Scoured Barrens': T('tapped W/B gain land', land(1, C, 'T')),
 'Dirge Bat': T('flash flier; mutate destroys a creature or planeswalker',
    evasive(3, 'fly'), answer(6, 'destroy', hits='2', inst=1, kinds='cp'), bargain()),
}

# 0.12.362 tag audit (Kyle): lands can only add this deck's own colors
for _n, _e in (('Path of Ancestry', 'T'), ('Command Tower', 'U'), ('Evolving Wilds', 'T')):
    fix_land(TAGS, _n, C, _e)

# 0.12.362 tag audit (Kyle): effects the cards do that had no tag yet, and tags that didn't fit
add_tags(TAGS, "Commander's Sphere", 'sacrifice to draw', draw(0.3, 3))
add_tags(TAGS, 'Essence Channeler', 'flies once you have lost life', scale(evasive(4, 'fly'), 0.6))
add_tags(TAGS, 'Pristine Talisman', '1 life a tap', survive(3, life=1, eng=1))
# 0.12.647 (Kyle) tag audit: bottom-10 review, effects the tags had missed
add_tags(TAGS, 'Deep-Cavern Bat', 'lifelink', survive(2, life=1))
add_tags(TAGS, 'Ruin-Lurker Bat', 'lifelink', survive(1, life=1))
add_tags(TAGS, 'Moonrise Cleric', 'gains 1 on attack', survive(3, life=1))
add_tags(TAGS, 'Gray Merchant of Asphodel', 'gains what it drains', survive(5, lifeoneoff=6))
add_tags(TAGS, 'Campaign of Vengeance', 'every attacker gains 1', survive(5, life=3))
add_tags(TAGS, "Hazel's Nocturne", 'gain 4', survive(4, lifeoneoff=4, inst=1))
add_tags(TAGS, 'Glidedive Duo', 'gain 2', survive(5, lifeoneoff=2))
add_tags(TAGS, 'Revenge of Ravens', 'every attacker on you gains 1', survive(4, life=2))
add_tags(TAGS, 'Basilica Screecher', 'extort gains', survive(2, life=1))
add_tags(TAGS, 'Sonar Strike', 'gain 3 with a Bat', survive(2, lifeoneoff=3, inst=1))
