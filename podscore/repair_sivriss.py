# Needs Repair for Kyle's Sivriss. Prices are the ones already saved in repair_live.json. Aim: lift Finish (the lowest stat). No infinites.
P={"Exsanguinate":.47,"Deadly Dispute":.39,"Skullclamp":5.67,"Akroma's Memorial":37.08,"Infernal Grasp":.29,"Curiosity":1.23,"Mystic Remora":12.71,"The Meathook Massacre":26.48,"Bident of Thassa":.54}
def S(*xs): return [dict(tier=t, card=c, why=w, usd=P[c]) for t, c, w in xs]
SB, MD, AC = 'Super budget', 'Medium', 'Any cost'
REPAIR_SV = {'sivriss': [
  dict(card="Trailblazer's Boots", read=2, why="Only works if the player you attack has a nonbasic land. Against a deck of basics it does nothing.", swaps=S(
    (SB, 'Exsanguinate', 'pour all your mana into it and everyone loses that much life'), (SB, 'Curiosity', '1 mana: a card every time Sivriss connects'),
    (MD, 'Skullclamp', 'equip 1: your little artifact creatures become two cards each'), (AC, "Akroma's Memorial", 'flying, first strike, trample, haste and protection for the whole team'))),
  dict(card='Nimblewright Schematic', read=2, why='Two 1/1s for 2 mana. Fine to sacrifice, but it never does more than that.', swaps=S(
    (SB, 'Deadly Dispute', 'sacrifice something: two cards and a Treasure at instant speed'), (SB, 'Bident of Thassa', "a card for every creature that connects. Loves Tetsuko"),
    (MD, 'Mystic Remora', 'draws off everyone else casting spells'), (AC, 'The Meathook Massacre', 'a board wipe that sticks around and drains when creatures die'))),
  dict(card='Perilous Myr', read=2, why='2 damage kills very little unless Basilisk Collar is on it.', swaps=S(
    (SB, 'Infernal Grasp', '2 mana, instant: destroy any creature'), (SB, 'Exsanguinate', 'late game it can end the table'),
    (MD, 'Skullclamp', 'a card engine with all your small creatures'), (AC, 'The Meathook Massacre', 'clears the board and drains as it goes'))),
]}
