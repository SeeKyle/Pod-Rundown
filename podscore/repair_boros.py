# 0.12.858: Needs Repair for Kyle's Pennywise (prices: Scryfall, 2026-12-17). Interaction (9) is the top stat after Swords and Path came in,
# so most cuts are the weaker answers; swaps go to Consistency (3), Cards, Finish, Reach and Survival (4).
P={"Sunforger":3.61,"Imperial Recruiter":13.29,"Recruiter of the Guard":6.43,"Enlightened Tutor":38.82,
"Brave the Elements":.39,"Boros Charm":5.17,"Flawless Maneuver":7.88,"Teferi's Protection":49.77,
"Skullclamp":5.67,"Mangara, the Diplomat":.39,"Valakut Awakening":13.63,"The One Ring":118.03,
"Impact Tremors":2.97,"Goblin Bombardment":4.27,"Warleader's Call":6.10,"Purphoros, God of the Forge":25.39}
def S(*xs):
    return [dict(tier=t, card=c, why=w, usd=P[c]) for t, c, w in xs]
SB, MD, AC = 'Super budget', 'Medium', 'Any cost'
REPAIR_BR = {
 'boros': [
  dict(card='Magma Jet', read=3, why='2 damage and a scry: the smallest answer now that Swords and Path are here. Interaction is the top stat (9); Consistency is the lowest (3).', swaps=S(
    (SB, 'Sunforger', 'fetch Swords, Path, Erode or Repel Calamity every turn'), (SB, 'Recruiter of the Guard', 'finds Oreskos Explorer, Swashbuckler or Cartographer\'s Hawk'),
    (MD, 'Imperial Recruiter', 'finds Jolly, Jaxis or Feldon'), (AC, 'Enlightened Tutor', 'finds Panharmonicon, Mirror Box or the Suit'))),
  dict(card="Patrician's Scorn", read=3, why='Destroys every enchantment, yours too (Grasp of Fate, Fear of Burning Alive). Interaction is the top stat; Cards is low (4).', swaps=S(
    (SB, 'Skullclamp', 'every balloon copy is a 1/1 sacrificed at end step: two cards each time'), (SB, 'Mangara, the Diplomat', 'draws when they swing at you with two or more, or cast a second spell'),
    (MD, 'Valakut Awakening', 'refill your hand, or play it as a land'), (AC, 'The One Ring', 'a turn of protection, then a growing card engine'))),
  dict(card='Audacious Swap', read=3, why='Four mana, and the owner gets a free random spell back. Interaction is the top stat; Finish is low (4).', swaps=S(
    (SB, 'Impact Tremors', 'every creature and copy entering pings each opponent'), (SB, 'Goblin Bombardment', 'fling the end-of-turn balloons at a player'),
    (MD, "Warleader's Call", 'pings each opponent per creature entering, and an anthem'), (AC, 'Purphoros, God of the Forge', '2 to each opponent per creature entering'))),
 ],
}
