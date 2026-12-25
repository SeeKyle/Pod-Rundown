# 0.12.858: Needs Repair for Kyle's Pennywise (prices: Scryfall, 2026-12-17). Interaction (9) is the top stat after Swords and Path came in,
# so most cuts are the weaker answers. 0.12.943: redone for Kyle's own list (his Magma Jet and Scorn are gone); swaps go to Mana, Consistency, Finish and Reach (4).
P={"Sunforger":3.61,"Imperial Recruiter":13.29,"Recruiter of the Guard":6.43,"Enlightened Tutor":38.82,
"Brave the Elements":.39,"Boros Charm":5.17,"Flawless Maneuver":7.88,"Teferi's Protection":49.77,
"Skullclamp":5.67,"Mangara, the Diplomat":.39,"Valakut Awakening":13.63,"The One Ring":118.03,
"Fellwar Stone":.88,"Mind Stone":.32,"Smothering Tithe":61.48,"Coldsteel Heart":1.69,"Impact Tremors":2.97,"Goblin Bombardment":4.27,"Warleader's Call":6.10,"Purphoros, God of the Forge":25.39}
def S(*xs):
    return [dict(tier=t, card=c, why=w, usd=P[c]) for t, c, w in xs]
SB, MD, AC = 'Super budget', 'Medium', 'Any cost'
REPAIR_BR = {
 'boros': [
  dict(card='Audacious Swap', read=3, why='Four mana, and the owner gets a random card back, sometimes cast for free. Interaction is one of the top stats (8); Consistency is low (4).', swaps=S(
    (SB, 'Sunforger', 'fetch Swords, Path, Erode or Ephemerate every turn'), (SB, 'Recruiter of the Guard', 'finds Oreskos Explorer, Burnished Hart or Humble Defector, and Jolly can copy it'),
    (MD, 'Imperial Recruiter', 'finds Jaxis, Feldon or Magus of the Wheel, and Jolly can copy it'), (AC, 'Enlightened Tutor', 'finds Panharmonicon or The Fire Crystal'))),
  dict(card='Blazing Sunsteel', read=3, why='Fun with Blasphemous Act, but 4 mana to equip is a lot when nothing is hitting your creature. Finish and Reach are low (4).', swaps=S(
    (SB, 'Goblin Bombardment', 'fling the end-of-turn balloons at a player'), (SB, 'Skullclamp', 'every balloon copy is a 1/1 sacrificed at end step: two cards each time'),
    (MD, "Warleader's Call", 'pings each opponent per creature entering, and an anthem'), (AC, 'Purphoros, God of the Forge', '2 to each opponent per creature entering'))),
  dict(card='Vessel of Volatility', read=3, why='You pay 4 mana in total to get 4 back, once. Mana is low (3), so a rock that keeps working helps more.', swaps=S(
    (SB, 'Fellwar Stone', 'a 2-mana rock that usually makes your colors'), (SB, 'Mind Stone', 'a 2-mana rock you can cash in for a card'),
    (MD, 'Valakut Awakening', 'refill your hand, or play it as a land'), (AC, 'Smothering Tithe', 'every card an opponent draws, they pay 2 or you get a Treasure'))),
 ],
}
