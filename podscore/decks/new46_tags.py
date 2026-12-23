# 0.12.857 tags for Kyle's 46-card potentials list (2026-12-17), Chaos and Boros picks.
from formulas import *
C = 4
TAGS = {
 'Dimir Signet': T('signet', ramp(1, 2, imm=1, color=1)),
 'Replicating Ring': T('any-color rock; 8 more rings after 8 upkeeps', ramp(1, 3, imm=1, nc=1, color=2)),
 'Navigation Orb': T('sac: two basics/Gates, one onto battlefield, one to hand', ramp(1, 3, land=1, kind='L'), draw(0.5, 3)),
 'Urban Evolution': T('draw three, extra land drop', draw(3, 5), ramp(1, 5, land=1, kind='L')),
 'Rootweaver Druid': T('ETB: each opponent may fetch lands; you get one from each who does', ramp(1.5, 3, land=1, kind='L'), politics(3, hug=1), body(2, 1)),
 'Mutalith Vortex Beast': T('6/6 trample; ETB coin flip per opponent: draw or 3 damage', draw(1, 6), drain(4.5, 6), tall(6, 6, hard=1)),
 'Keranos, God of Storms': T('indestructible; first draw each turn: land draws, nonland deals 3 anywhere', draw(0.5, 5, eng=1), answer(5, 'damage', eng=1, cond=0.5), drain(1.5, 5)),
 'Temur Ascendancy': T('creatures have haste; 4+ power creature entering draws', draw(1, 3, eng=1), gives_ev(0, 'fly', 3, eng=1, label='Reach: haste for the team')),
 'Command Tower': T('any commander color', land(2, C)),
}
TAGS_B = {
 'Erode': T('1-mana instant: destroy a creature or planeswalker (they get a basic)', answer(1, 'destroy', inst=1, kinds='cp')),
 'Grasp of Fate': T('exile a nonland permanent from each opponent while it stays', answer(3, 'exile', extra=2, kinds='caep'), politics(3)),
 'Repel Calamity': T('instant: destroy a creature with 4+ power or toughness', answer(2, 'destroy', inst=1, cond=0.8)),
 'Swiftfoot Boots': T('hexproof and haste (Jolly can make copies right away)', survive(2, prot1=1, hexp=1, eng=1)),
 'Lightning Greaves': T('shroud and haste, equip 0', survive(2, prot1=1, hexp=1, eng=1)),
 'Worn Powerstone': T('enters tapped; taps for two', ramp(2, 3, nc=1)),
 'Fear of Burning Alive': T('ETB 4 damage to each opponent (copy it with Jolly)', drain(4, 6), body(4, 4)),
 'Rapacious Dragon': T('3/3 flyer; ETB two Treasures (copy it with Jolly)', ramp(2, 5), body(3, 3)),
 'Unstable Molecule Suit': T('+2/+2 indestructible; equip commander 2', survive(3, prot1=1, ind=1, eng=1)),
}
for _n in ('Swiftfoot Boots', 'Lightning Greaves'):
    add_tags(TAGS_B, _n, 'haste for the creature wearing it', gives_ev(0, 'fly', 2, eng=1, cost=1, label='Reach: haste for one creature (equipment)'))
TAGS_B['The Super Hero Civil War'] = T('saga: steal two creatures (total MV 6 or less), team pump, then a fight', answer(5, 'steal', extra=1), politics(5))
