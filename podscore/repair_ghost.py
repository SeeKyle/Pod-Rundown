# Needs Repair for Kyle's Ghost-Spider. Prices are the ones already saved in repair_live.json. Aim: lift Finish and Survival, keep the exile plan.
P={"Swiftfoot Boots":1.80,"Path to Exile":.63,"Flawless Maneuver":7.71,"Teferi's Protection":47.10,"Chaos Warp":.71,"Swords to Plowshares":1.13,"Boros Charm":4.65,"Akroma's Will":17.55,"Lightning Helix":.32,"Inferno Titan":8.31,"Aggravated Assault":36.45}
def S(*xs): return [dict(tier=t, card=c, why=w, usd=P[c]) for t, c, w in xs]
SB, MD, AC = 'Super budget', 'Medium', 'Any cost'
REPAIR_GH = {'ghost': [
  dict(card='Stalwart Pathlighter', read=2, why='Only protects the team on your own turn, and only with three different powers out. Wipes usually come on somebody else\'s turn.', swaps=S(
    (SB, 'Swiftfoot Boots', 'hexproof and haste for equip 1. Keeps Ghost-Spider on the board'), (SB, 'Path to Exile', '1 mana, instant: exile a creature'),
    (MD, 'Flawless Maneuver', 'free with a commander out: your creatures are indestructible this turn. Stops a wipe'), (AC, "Teferi's Protection", 'your permanents phase out until your next turn. Survives anything'))),
  dict(card='Silver Sable, Mercenary Leader', read=2, why='One counter and a little lifelink. She never puts a card in exile or pays you for playing one.', swaps=S(
    (SB, 'Chaos Warp', 'instant: shuffle away any permanent'), (SB, 'Swords to Plowshares', '1 mana, instant: exile a creature'),
    (MD, 'Boros Charm', 'saves your board from a wipe, or gives Ghost-Spider double strike'), (AC, "Akroma's Will", 'your team gets double strike, lifelink and indestructible for a turn. Ends games'))),
  dict(card='Forensic Researcher', read=2, why='A 1/3 that untaps a land for one extra mana. Mana is already high here.', swaps=S(
    (SB, 'Lightning Helix', 'instant: 3 damage to a creature or player, and you gain 3'), (SB, 'Swiftfoot Boots', 'hexproof and haste for equip 1'),
    (MD, 'Inferno Titan', '3 damage split how you like when it enters and every attack'), (AC, 'Aggravated Assault', 'pay 5 for another attack, as often as you can pay'))),
]}
