# 0.12.933: Kyle's General Oldschool (General Jarkeld, mono-white old-border Soldiers)
def _hh(*pairs): return [dict(card=c, text=t) for c, t in pairs]
def _w(*pairs): return [dict(name=n, text=t) for n, t in pairs]
T = {}
T['oldschool'] = dict(
 tagline="A wall of old-border Soldiers that makes attacking you a terrible idea, then taps the whole army to shoot whatever tries.",
 feel="Every spell is an old card or wears the old frame. The plan is defense: banding lets you decide how combat damage is dealt, and a long list of Soldiers tap to shoot attackers and blockers (Catapult Squad, Heavy Ballista, Elite Archers, Daru Stinger). The scary ones kill anything: Catapult Master exiles a creature for every five Soldiers you tap, and Hand of Justice destroys one every turn. General Jarkeld swaps blockers around, which is a fun trick but rarely needed, so the deck plays the same with or without him.",
 phases=["Setup: Sol Ring, Mind Stone, Commander's Sphere, Springleaf Drum and cheap Soldiers. Daru Warchief makes the rest cost less and hit harder.",
         "Hold the line: banders and tappers up, Reveille Squad ready to untap everything when somebody attacks, Maze of Ith for the one that matters.",
         "Grind and grow: Slate of Ancestry, Mentor of the Meek and Skullclamp refill your hand while Cathars' Crusade and Crusader of Odric turn the wall into an army."],
 wins=_w(("Cathars' Crusade swarm", "With Crusade out, every Soldier you play makes the whole team bigger until the wall can walk forward."),
         ("Crusader of Odric", "As big as your creature count, for 3 mana. With ten creatures it's a 10/10."),
         ("Nobody left standing", "Tap the army every turn: Catapult Master, Hand of Justice and Steam Catapult clear the table's creatures and your 2/3s get there.")),
 fears=["Finish and Reach are the lowest stats (1 and 1). The deck holds on very well but takes a long time to actually win.",
        "Board wipes. The tappers need a board, and only Emeria brings creatures back.",
        "Combo and spell decks that never attack: most of your removal only hits attackers and blockers."],
 tips=["Reconnaissance lets attackers leave combat and untap, so they can still use their tap abilities.",
       "Diversionary Tactics taps a creature at any time. Do it on your turn and Steam Catapult can destroy it.",
       "Name Soldier with Adaptive Automaton, Metallic Mimic and Vanquisher's Banner.",
       "Cleansing Meditation destroys your enchantments too, unless seven cards are in your graveyard."],
 land="34 lands, 28 of them Plains, and 89% usually enter untapped. Being one color makes it very steady, and all those Plains switch on Emeria, the Sky Ruin. 53% of games reach five lands by turn six. The curve is heavy for 34 lands, with a lot of 4, 5 and 6 drops, so one or two more Plains would help.",
 removal_text="Lots against creatures that fight: about 20 answers, most of them reusable. The catch is that most only hit attackers or blockers. Catapult Master, Hand of Justice, Steam Catapult and Out of Time handle the rest. Low against artifacts and enchantments: only Soltari Visionary and Cleansing Meditation touch enchantments, and nothing touches artifacts.",
 hh=_hh(("Catapult Master", "Tap five Soldiers, exile any creature. Ten Soldiers, two creatures."),
        ("Hand of Justice", "Destroys any creature, every single turn."),
        ("Cathars' Crusade", "Every creature you play grows the whole team."),
        ("Slate of Ancestry", "Discard your hand, then draw a card for every creature you control. Best when your hand is already empty."),
        ("Skullclamp", "All those 1-toughness Soldiers are two cards each."),
        ("Reveille Squad", "Attack him and his whole army untaps, ready to shoot."),
        ("Maze of Ith", "One attacker a turn just doesn't happen."),
        ("Out of Time", "Every creature on the table is gone for turns, yours too. Save it for when you're behind.")),
 dream=_w(("Firing squad", "Reveille Squad out with Catapult Master and ten Soldiers: tap them all on your turn, then someone attacks, they untap, and you do it again."),
          ("Tap and drop", "Diversionary Tactics taps their biggest creature and Steam Catapult destroys it, every turn."),
          ("The wall walks", "Cathars' Crusade on an established board, then two Soldiers in one turn: the whole team is +2/+2 bigger and Crusader of Odric is enormous.")),
 xcards=[], weak_why={'Hand of Justice': "docked for costing 6 and not being a Soldier. On a real table it's a lot better than this"})
