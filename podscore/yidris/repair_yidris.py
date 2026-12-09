# 0.12.716: Needs Repair for Kyle's Yidris Chaos, rechecked after his tweaks (prices: Scryfall, 2026-12-09)
P={"Snakeskin Veil":.34,"Hit the Mother Lode":.44,"Heroic Intervention":9.24,"Etali, Primal Conqueror":29.16,
"Beast Within":.52,"Decimate":.30,"Crackle with Power":7.75,"Craterhoof Behemoth":25.44,
"Dragonlord Atarka":.46,"Klothys, God of Destiny":2.02,"Inferno Titan":8.31,"Ancient Copper Dragon":129.50,
"Possibility Storm":1.08,"Flamerush Rider":.24,"Apex Altisaur":10.55,"Eldrazi Monument":10.91}
def S(*xs):
    return [dict(tier=t, card=c, why=w, usd=P[c]) for t, c, w in xs]
SB, MD, AC = 'Super budget', 'Medium', 'Any cost'
REPAIR_YD = {
 'yidris': [
  dict(card='Pendant of Prosperity', read=2, why='Slow: 2 mana a turn for a card and a land, and the opponent who holds it gets the same.', swaps=S(
    (SB, 'Snakeskin Veil', 'one mana to save Yidris from removal: Survival is the lowest stat'), (SB, 'Hit the Mother Lode', 'discover 10 plus Treasure: pure chaos'),
    (MD, 'Heroic Intervention', 'saves the whole board from a wipe'), (AC, 'Etali, Primal Conqueror', 'casts the top card of every library for free'))),
  dict(card="Jace's Archivist", read=3, why='A wheel every turn refills the whole table, not just you, and the deck already has plenty of cards.', swaps=S(
    (SB, 'Beast Within', 'instant removal for anything: Interaction is low'), (SB, 'Decimate', 'four answers in one card'),
    (MD, 'Crackle with Power', 'a finisher that hits every opponent'), (AC, 'Craterhoof Behemoth', 'ends the game out of nowhere'))),
  dict(card='Prime Speaker Zegana', read=3, why='Six mana and only good with a big creature already out; cards are the thing this deck has most of.', swaps=S(
    (SB, 'Dragonlord Atarka', 'an 8/8 flier that burns their creatures when it lands'), (SB, 'Klothys, God of Destiny', 'an indestructible drain every turn'),
    (MD, 'Inferno Titan', 'a big threat that clears small creatures'), (AC, 'Ancient Copper Dragon', 'every hit rolls a d20 for Treasure'))),
  dict(card='Belt of Giant Strength', read=3, why='Equip 10 minus power: about 5 mana to make Yidris a 10/10, slow for what it does.', swaps=S(
    (SB, 'Possibility Storm', 'every spell turns into a random one: maximum chaos'), (SB, 'Flamerush Rider', 'copies Yidris or a big boy every attack'),
    (MD, 'Apex Altisaur', 'a 10/10 that fights everything: removal on a body'), (AC, 'Eldrazi Monument', 'flying and indestructible for the whole team'))),
 ],
}
