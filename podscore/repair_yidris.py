# 0.12.927: Needs Repair for Kyle's Let Chaos Reign after the Dec 23 update (prices: Scryfall, December 2026). Cuts come from Mana (12, the top stat);
# swaps go to Finish (2) and Survival (3). One budget and one any-cost pick each. No instant tricks: a cascade could flip them at a bad time.
P={"Gratuitous Violence":.42,"Craterhoof Behemoth":26.83,"Garruk's Uprising":.62,"Pathbreaker Ibex":18.98,"Overwhelming Stampede":1.48,"Eldrazi Monument":11.33}
def S(*xs): return [dict(tier=t, card=c, why=w, usd=P[c]) for t, c, w in xs]
SB, AC = 'Super budget', 'Any cost'
REPAIR_YD = {
 'yidris': [
  dict(card='Wild Evocation', read=3, why='Lowest score in the deck. It hands every opponent a free spell each turn too, and your hand is full of cards you would rather cast with Yidris.', swaps=S(
    (SB, 'Gratuitous Violence', 'all your creatures deal double damage, and it stays out'), (AC, 'Craterhoof Behemoth', 'the classic game-ender, even better as a free flip'))),
  dict(card='Greenweaver Druid', read=3, why='The weakest mana maker here: three mana for a 1/1 that only makes green. Mana is the top stat (13), so it can spare one.', swaps=S(
    (SB, 'Overwhelming Stampede', 'the whole team gets trample and +X/+X: one swing ends it'), (AC, 'Eldrazi Monument', 'the team flies and is indestructible, which fixes Survival too'))),
  dict(card='Jhoira of the Ghitu', read=3, why='Fun, but four turns is a long wait, and suspend skips the cascade you would get by casting after Yidris hits.', swaps=S(
    (SB, "Garruk's Uprising", 'trample for the team and a card per big creature'), (AC, 'Pathbreaker Ibex', 'every attack, the team gets +X/+X and trample'))),
 ],
}
