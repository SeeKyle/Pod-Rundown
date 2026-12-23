# Needs Repair for Kyle's The Old Guard (was General Oldschool) (prices: Scryfall, 2026-12-23, cheapest old-frame printing).
# Kyle (2026-12-23): if a Soldier has to be cut, only look at the banding ones first (all gone since 0.12.935). He wants to keep Mounted Archers, Holy Day and Shield Dancer. The deck should draw more.
# Every swap has an old-frame printing. Kept in repair_live.json so the auto-picker can't re-pair them.
P={"Worn Powerstone":.59,"Marble Diamond":.35,"Arcane Signet":2.41,"Pearl Medallion":13.17,"Glorious Anthem":.46,"Aven Brigadier":2.45,"Soltari Champion":4.71,"Coat of Arms":18.90,
"Palace Jailer":.37,"Intrepid Hero":2.07,"Thran Dynamo":4.14,"Urza's Incubator":22.92,"Wedding Announcement":.36,"Thraben Inspector":.81,"Recruiter of the Guard":7.13,"Esper Sentinel":58.17}
def S(*xs):
    return [dict(tier=t, card=c, why=w, usd=P[c]) for t, c, w in xs]
SB, MD, AC = 'Super budget', 'Medium', 'Any cost'
REPAIR_OS = {
 'oldschool': [
  dict(card='Pursuit of Knowledge', read=2, why='It pays off big, but you skip three draws first. The deck wants cards now, not in three turns.', swaps=S(
    (SB, 'Wedding Announcement', 'three turns of bodies or cards, then the team gets +1/+1'), (SB, 'Thraben Inspector', '1-mana Soldier that brings a card with him'),
    (MD, 'Recruiter of the Guard', 'a Soldier that finds Mentor of the Meek'), (AC, 'Esper Sentinel', 'a 1-mana Soldier that draws off other players'))),
  dict(card='Palladium Myr', read=2, why='Good mana, but it dies to every board wipe and to anything that pings.', swaps=S(
    (SB, 'Palace Jailer', 'exiles a creature and makes you the monarch: a card every turn'), (SB, 'Intrepid Hero', 'tap: destroy a creature with 4 or more power, every turn'),
    (MD, 'Thran Dynamo', 'three extra mana that is harder to kill'), (AC, "Urza's Incubator", 'every Soldier costs 2 less'))),
  dict(card='Burnished Hart', read=2, why='Six mana in total for two lands, and the body does nothing else.', swaps=S(
    (SB, 'Glorious Anthem', '3 mana: the whole army is bigger for good'), (SB, 'Aven Brigadier', 'a 3/5 flier that gives your other Soldiers +1/+1'),
    (MD, 'Soltari Champion', 'almost unblockable, and the team gets +1/+1 when it attacks'), (AC, 'Coat of Arms', 'with a board of Soldiers, every one of them gets huge at once'))),
  dict(card='Astral Cornucopia', read=2, why='3 mana for one mana is the weakest rock here. A Plains is a fine swap too.', swaps=S(
    (SB, 'Worn Powerstone', 'same 3 mana, taps for two'), (SB, 'Marble Diamond', 'white mana for 2'),
    (MD, 'Arcane Signet', 'white mana for 2, ready right away'), (AC, 'Pearl Medallion', 'every white spell costs 1 less'))),
 ],
}
