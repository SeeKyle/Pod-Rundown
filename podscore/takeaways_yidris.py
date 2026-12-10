# 0.12.710: Kyle's Yidris Chaos (cascade, discover and cheats off the top, Gates land base)
def _hh(*pairs): return [dict(card=c, text=t) for c, t in pairs]
def _w(*pairs): return [dict(name=n, text=t) for n, t in pairs]
T = {}
T['yidris'] = dict(
 tagline="Yidris connects and every spell from your hand cascades, in a four-color chaos pile that cheats creatures off the top, casts its opponents' cards and can even win off ten different Gates.",
 feel="A four-color chaos deck built around Yidris landing a hit. Greaves, Boots, Cryptic Coat, Falcon's Wing Harness, Rancor, The Black Gate and Rogue's Passage get him through, and Basilisk Gate and Xenagos make the hit hurt. After that it's chaos: Apex Devastator cascades four times, Maelstrom Wanderer twice, See the Unwritten, Tooth and Nail and Web of Life and Destiny cheat creatures in, and Villainous Wealth, Mind's Dilation, The Ruinous Powers, Kotis and Triple Triad cast other people's cards. Aboleth Spawn steals every enter trigger on the table, and Arcane Bombardment replays every instant and sorcery it has eaten each turn (with Stolen Goods in there, that's a free opponent's card every turn).",
 phases=["Ramp and fix: Sol Ring, Paradise Druid, Llanowar Loamspeaker, Sage of the Maze, Somberwald Sage, Fellwar Stone, Tempt with Discovery (it fetches Gates), Uro, Cosmic Crucible and a pile of Gates. Rhystic Study and Uro keep the cards coming.",
         "Suit up Yidris: Greaves or Boots, then Cryptic Coat, Falcon's Wing Harness or Rancor so he connects; Mask of the Schemer connives off the hit.",
         "Cascade turn: everything from your hand cascades. Apex Devastator, Maelstrom Wanderer and Into the Time Vortex chain into more free spells, and Arcane Bombardment and Cosmic Crucible keep copying the noncreature ones."],
 wins=_w(("Yidris cascade turn", "One hit from Yidris and every spell after it cascades into another free spell."),
         ("Big boys", "Apex Devastator, Multani, Prime Speaker Zegana and an escaped Uro, with Xenagos or Unnatural Growth doubling the damage."),
         ("Maze's End", "Ten different Gates wins the game, and the deck has fifteen.")),
 fears=["Yidris has to connect: without a haste, protection or evasion piece he's a 5/4 that eats chump blocks and removal.",
        "Finish (4) is the lowest stat: there's no set combo, it wins through Yidris cascades and big creatures. A wipe still hurts, but See the Unwritten, Thunderous Debut, Tooth and Nail and Web of Life and Destiny rebuild straight off the library.",
        "A lot of tapped lands: the Gates are slow until Gond Gate shows up."],
 tips=["Cast your cheap spells after Yidris connects, not before: they all cascade.",
       "Play Gond Gate early: every Gate after it enters untapped.",
       "Animal Magnetism lets an opponent pick: they'll pick the worst creature, so cast it with a deck full of big ones on top.",
       "Basilisk Gate is a sorcery-speed pump: use it before combat on Yidris.", "With Arcane Bombardment out, cast an instant or sorcery every turn: it eats a random one from your graveyard and replays every one it has eaten."],
 land="36 lands, 17 of them Gates or Gate helpers (Gond Gate, Plaza of Harmony, Maze's End), plus four mana dorks, Sol Ring, Fellwar Stone, Tempt with Discovery, Uro and Cosmic Crucible (4 free mana every turn). 55% reach five lands by turn six, because a lot of them enter tapped. Gond Gate makes every Gate enter untapped.",
 removal_text="Chaos Warp, Maelstrom Pulse, Chainsaw, Avengers Disassembled, Massacre Wurm, Chaotic Transformation, Druid of Purification (up to four artifacts or enchantments, never yours), Pick Your Poison (each opponent sacrifices an artifact, enchantment or flier) and Colossal Skyturtle's bounce. Low for the pod: two small wipes and a handful of spot answers, so pick targets carefully.",
 hh=_hh(("Yidris, Maelstrom Wielder", "One combat hit and every spell from your hand cascades for the rest of the turn."),
        ("Apex Devastator", "A 10/10 that cascades four times."),
        ("Maelstrom Wanderer", "Team haste and two cascades."),
        ("Villainous Wealth", "Cast an opponent's whole top of the library for free. With Yidris it cascades first."),
        ("Aboleth Spawn", "Copies every enter trigger your opponents' creatures make."),
        ("Web of Life and Destiny", "A free creature off the top every combat."),
        ("Kotis, the Fangkeeper", "Every hit casts their cards for free."),
        ("Arcane Bombardment", "Your first instant or sorcery each turn replays every one it has eaten, for free.")),
 dream=_w(("Connect", "Turn 4 Yidris with Lightning Greaves: he swings, connects, and your hand cascades into two or three free spells."),
          ("Bombardment loop", "Arcane Bombardment has eaten Stolen Goods and Pick Your Poison: the first instant or sorcery you cast each turn replays both for free, so everyone loses an artifact again."),
          ("Gate crash", "Gond Gate on turn 3, Maze's End fetching a Gate every turn, and Basilisk Gate turning Yidris into a 15/14.")),
)
