# 0.12.927: Needs Repair for Kyle's Let Chaos Reign after the Dec 23 update (prices: Scryfall, December 2026). Cuts come from Mana (12, the top stat);
# swaps go to Survival (4) and Finish (4). One budget and one any-cost pick each. No instant tricks: a cascade could flip them at a bad time.
P={"Gratuitous Violence":.42,"Craterhoof Behemoth":26.83,"Garruk's Uprising":.62,"Pathbreaker Ibex":18.98,"Overwhelming Stampede":1.48,"Eldrazi Monument":11.33}
def S(*xs): return [dict(tier=t, card=c, why=w, usd=P[c]) for t, c, w in xs]
SB, AC = 'Super budget', 'Any cost'
REPAIR_YD = {
 'yidris': [
  dict(card='Marvo, Deep Operative', read=3, why='Five mana for a 1/8, and you only win the clash about half the time. The free spell comes from your hand, so it skips the cascades you would rather have.', swaps=S(
    (SB, 'Gratuitous Violence', 'all your creatures deal double damage, and it stays out'), (AC, 'Eldrazi Monument', 'the team flies and is indestructible, which fixes Survival too'))),
  dict(card='Fight Rigging', read=3, why='One counter a turn until you have a 7-power creature. Yidris is a 5/4, so the free card can sit there for a while.', swaps=S(
    (SB, "Garruk's Uprising", 'trample for the team and a card per big creature'), (AC, 'Craterhoof Behemoth', 'the classic game-ender, even better as a free flip'))),
 ],
}
