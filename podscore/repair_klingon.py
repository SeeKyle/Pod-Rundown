# 0.12.850: Needs Repair for Kyle's Klingon Fury (prices: Scryfall, 2026-12-17). Cuts come from Threats (the top stat);
# swaps go to Finish, Survival, Cards and Consistency (the low ones).
P={"Unbreakable Formation":1.56,"Brave the Elements":.39,"Flawless Maneuver":7.88,"Teferi's Protection":49.77,
"Skullclamp":4.49,"Bitter Reunion":.94,"Black Market Connections":15.14,"The One Ring":118.03,
"Goblin Bombardment":4.27,"Mardu Ascendancy":.59,"Moonshaker Cavalry":10.61,"Purphoros, God of the Forge":25.39,
"Sunforger":3.61,"Mentor of the Meek":4.64,"Recruiter of the Guard":6.43,"Enlightened Tutor":38.82,"Tocasia's Welcome":1.29}
def S(*xs):
    return [dict(tier=t, card=c, why=w, usd=P[c]) for t, c, w in xs]
SB, MD, AC = 'Super budget', 'Medium', 'Any cost'
REPAIR_KF = {
 'klingon': [
  dict(card='Ultramarines Honour Guard', read=3, why='Four mana for a 2/2 and +1/+1, and each extra copy costs 2 more; the deck has cheaper anthems. Cards is on the low side (6).', swaps=S(
    (SB, 'Skullclamp', 'every 1/1 token becomes two cards: Cards is on the low side (6)'), (SB, 'Bitter Reunion', 'loot now, and team haste on a big turn'),
    (MD, 'Black Market Connections', 'cards, Treasure or a token every turn'), (AC, 'The One Ring', 'a turn of protection, then a growing card engine'))),
  dict(card='Curzon Dax, Bound by Blood', read=3, why='Four mana, and his ping only counts Klingons and Warriors that die; Gagh Slinger and Warleader\'s Call ping when they enter. Finish is on the low side (6).', swaps=S(
    (SB, 'Goblin Bombardment', 'fling the end-of-turn tokens at a player: a real finisher'), (SB, 'Mardu Ascendancy', 'a hasty Goblin every time a creature attacks'),
    (MD, 'Moonshaker Cavalry', 'team flying and +X/+X: one swing ends the game'), (AC, 'Purphoros, God of the Forge', 'every creature entering deals 2 to each opponent'))),
  dict(card='Martok, Hero of the Empire', read=3, why='A 2/2 that hands out counters; the anthems already cover that. Cards is on the low side (6).', swaps=S(
    (SB, "Tocasia's Welcome", 'draw a card each turn a small creature or Warrior token enters'), (SB, 'Mentor of the Meek', 'draws for every 2/1 and 1/1 token'),
    (MD, 'Recruiter of the Guard', 'finds Kor, Kurn, Gagh Slinger or Martok-sized Warriors'), (AC, 'Enlightened Tutor', 'finds The Sword of Kahless, Rite of Ascension or Sunforger'))),
 ],
}
