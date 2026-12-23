# 0.12.933: Needs Repair for Kyle's General Oldschool (prices: Scryfall, 2026-12-23, cheapest old-border printing).
# Kyle (2026-12-23): only consider cutting a Soldier here if it is a banding one first. He likes Mounted Archers.
# Checked on Scryfall: all 66 nonland cards in the 100 have an old-frame printing, so every swap here has one too. Kept in repair_live.json so the auto-picker can't re-pair them.
P={"Glorious Anthem":.46,"Warrior's Honor":.09,"Mirror Entity":6.98,"Coat of Arms":18.90,"Aven Brigadier":2.45,"Commander Eesha":2.66,"Caged Sun":3.75,"Decree of Justice":18.59,
"Worn Powerstone":1.92,"Mobilization":2.00,"Thran Dynamo":5.13,"Akroma, Angel of Wrath":10.77,"Serra's Blessing":1.65,"Battle Cry":.15,"Helm of the Host":9.08}
def S(*xs):
    return [dict(tier=t, card=c, why=w, usd=P[c]) for t, c, w in xs]
SB, MD, AC = 'Super budget', 'Medium', 'Any cost'
REPAIR_OS = {
 'oldschool': [
  dict(card='Icatian Phalanx', read=2, why='5 mana for a plain 2/4 bander, and the deck has cheaper banders. Survival is the highest stat; Finish is the lowest (1).', swaps=S(
    (SB, 'Glorious Anthem', '3 mana: the whole army is bigger for good'), (SB, "Warrior's Honor", 'instant +1/+1 for the team: a trick that closes a game'),
    (MD, 'Mirror Entity', 'every creature becomes X/X: spare mana turns into a win'), (AC, 'Coat of Arms', 'with a board of Soldiers, every one of them gets huge at once'))),
  dict(card='Kjeldoran Phalanx', read=2, why='A strong wall, but it costs 6 and only blocks. Reach is one of the lowest stats (1).', swaps=S(
    (SB, 'Aven Brigadier', 'same mana: a flier that gives other Soldiers +1/+1'), (SB, 'Commander Eesha', 'a 2/4 flier no creature can block or hurt'),
    (MD, 'Caged Sun', 'white creatures +1/+1 and extra mana from every Plains'), (AC, 'Decree of Justice', 'a pile of Soldiers or 4/4 fliers with late-game mana'))),
  dict(card='Kjeldoran Escort', read=2, why='4 mana for a 2/3 bander, and the cheaper banders do the same job. Mana is low too (4).', swaps=S(
    (SB, 'Worn Powerstone', 'two extra mana for the 5 and 6 drops'), (SB, 'Mobilization', 'Soldiers get vigilance, and 3 mana makes another one every turn'),
    (MD, 'Thran Dynamo', 'three extra mana'), (AC, 'Akroma, Angel of Wrath', 'a hasty 6/6 flier that ends games by itself'))),
  dict(card='Benalish Infantry', read=2, why='A 3-mana 1/3 bander with no attack to speak of. Icatian Infantry and Shield Bearer give you banding for less.', swaps=S(
    (SB, "Serra's Blessing", 'vigilance: attack and still have every tapper ready'), (SB, 'Battle Cry', 'untaps every white creature at instant speed: tap the whole team twice'),
    (MD, 'Mirror Entity', 'every creature becomes X/X: spare mana turns into a win'), (AC, 'Helm of the Host', 'a free copy of your best Soldier every turn'))),
 ],
}
