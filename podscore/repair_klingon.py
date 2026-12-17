# 0.12.850: Needs Repair for Kyle's Klingon Fury (prices: Scryfall, 2026-12-17). Cuts come from Threats (the top stat);
# swaps go to Finish, Survival, Cards and Consistency (the low ones).
P={"Unbreakable Formation":1.56,"Brave the Elements":.39,"Flawless Maneuver":7.88,"Teferi's Protection":49.77,
"Skullclamp":4.49,"Bitter Reunion":.94,"Black Market Connections":15.14,"The One Ring":118.03,
"Goblin Bombardment":4.27,"Mardu Ascendancy":.59,"Moonshaker Cavalry":10.61,"Purphoros, God of the Forge":25.39,
"Sunforger":3.61,"Mentor of the Meek":4.64,"Recruiter of the Guard":6.43,"Enlightened Tutor":38.82}
def S(*xs):
    return [dict(tier=t, card=c, why=w, usd=P[c]) for t, c, w in xs]
SB, MD, AC = 'Super budget', 'Medium', 'Any cost'
REPAIR_KF = {
 'klingon': [
  dict(card='Indelicate Healer', read=3, why='Lifelink only on turns a Warrior enters, on a plain 3/3. Survival is low (4).', swaps=S(
    (SB, 'Unbreakable Formation', 'the team gets indestructible on the big attack turn'), (SB, 'Brave the Elements', 'one mana: protection for every white creature'),
    (MD, 'Flawless Maneuver', 'free when Worf is out: the whole team indestructible'), (AC, "Teferi's Protection", 'the whole board and your life safe for a turn'))),
  dict(card='Thunderwolf Cavalry', read=3, why='5 mana for a 4/4 that only helps once it connects; threats are already the top stat.', swaps=S(
    (SB, 'Skullclamp', 'every 1/1 token becomes two cards: Cards is low (5)'), (SB, 'Bitter Reunion', 'loot now, and team haste on a big turn'),
    (MD, 'Black Market Connections', 'cards, Treasure or a token every turn'), (AC, 'The One Ring', 'a turn of protection, then a growing card engine'))),
  dict(card='Ogre Battledriver', read=3, why='Haste and +2/+0 for new creatures; most of the tokens already have haste. Finish is the lowest stat (1).', swaps=S(
    (SB, 'Goblin Bombardment', 'fling the end-of-turn tokens at a player: a real finisher'), (SB, 'Mardu Ascendancy', 'a hasty Goblin every time a creature attacks'),
    (MD, 'Moonshaker Cavalry', 'team flying and +X/+X: one swing ends the game'), (AC, 'Purphoros, God of the Forge', 'every creature entering deals 2 to each opponent'))),
  dict(card='Martok, Hero of the Empire', read=3, why='A 2/2 that hands out counters; the anthems already cover that. Consistency is low (5).', swaps=S(
    (SB, 'Sunforger', 'fetch Path, Valorous Stance or a Boros instant every turn'), (SB, 'Mentor of the Meek', 'draws for every 2/1 and 1/1 token'),
    (MD, 'Recruiter of the Guard', 'finds Kor, Kurn, Gagh Slinger or Martok-sized Warriors'), (AC, 'Enlightened Tutor', 'finds The Sword of Kahless, Rite of Ascension or Glory to the Empire!'))),
 ],
}
