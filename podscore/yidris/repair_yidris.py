# 0.12.710: Needs Repair for Kyle's Yidris Chaos (prices: Scryfall, 2026-12-09)
P={"Shardless Agent":.31,"Hit the Mother Lode":.44,"Heroic Intervention":9.24,"Etali, Primal Conqueror":29.16,"Snakeskin Veil":.34,"Flamerush Rider":.24,
"Inferno Titan":8.31,"Craterhoof Behemoth":25.44,"Dragonlord Atarka":.46,"Bloodbraid Marauder":.18,"Apex Altisaur":10.55,"Ancient Copper Dragon":129.50,
"Possibility Storm":1.08,"Klothys, God of Destiny":2.02,"Crackle with Power":7.75,"Eldrazi Monument":10.91}
def S(*xs):
    return [dict(tier=t, card=c, why=w, usd=P[c]) for t, c, w in xs]
SB, MD, AC = 'Super budget', 'Medium', 'Any cost'
REPAIR_YD = {
 'yidris': [
  dict(card='Pendant of Prosperity', read=2, why='Slow: you pay 2 a turn for a card and a land, and an opponent gets the same.', swaps=S(
    (SB, 'Shardless Agent', 'a 3-mana cascade body: Threats is low'), (SB, 'Hit the Mother Lode', 'discover 10 plus Treasure: pure chaos'),
    (MD, 'Heroic Intervention', 'saves the board from a wipe: Survival is the lowest stat'), (AC, 'Etali, Primal Conqueror', 'casts the top card of every library for free'))),
  dict(card='Bushwhack', read=3, why='A basic land or a fight: fine, but the deck has plenty of ramp.', swaps=S(
    (SB, 'Snakeskin Veil', 'one mana to save Yidris from removal'), (SB, 'Flamerush Rider', 'copies Yidris or a big boy every attack'),
    (MD, 'Inferno Titan', 'a threat that kills small creatures'), (AC, 'Craterhoof Behemoth', 'a finisher: Finish is low'))),
  dict(card='Belt of Giant Strength', read=3, why='Equip 10 minus power: about 5 mana to make Yidris a 10/10, slow for what it does.', swaps=S(
    (SB, 'Dragonlord Atarka', 'an 8/8 flier that kills creatures when it lands'), (SB, 'Bloodbraid Marauder', 'a cheap cascade off the graveyard'),
    (MD, 'Apex Altisaur', 'a 10/10 that fights everything'), (AC, 'Ancient Copper Dragon', 'every hit rolls a d20 for Treasure'))),
  dict(card='Audacity', read=3, why='A small trample aura when the deck already has Rancor.', swaps=S(
    (SB, 'Possibility Storm', 'every spell turns into a random one: maximum chaos'), (SB, 'Klothys, God of Destiny', 'an indestructible drain every turn'),
    (MD, 'Crackle with Power', 'a finisher that hits every opponent'), (AC, 'Eldrazi Monument', 'flying and indestructible for the whole team'))),
 ],
}
