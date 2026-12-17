# 0.12.850: Kyle's Klingon Fury (Worf precon upgraded with 20 Thunder's Decree swaps, Warriors-matter lean)
def _hh(*pairs): return [dict(card=c, text=t) for c, t in pairs]
def _w(*pairs): return [dict(name=n, text=t) for n, t in pairs]
T = {}
T['klingon'] = dict(
 tagline="Worf swings at the whole table every turn: each opponent attacked means more cards off the top, more Warrior tokens and bigger pumps.",
 feel="Battlefront cards care about how many opponents you attacked this turn, so this deck attacks all three every time. Worf exiles a card per opponent attacked to play, Rite of Ascension makes an attacking 2/1 Warrior per opponent, Kurn draws per opponent and Korok and Glory to the Empire! pump the whole team. Every payoff reads \"Klingon or Warrior\", so Thunder's Decree's Warriors slot right in: Kargan Warleader, Raiders' Spoils, Ultramarines Honour Guard and Herald of Dromoka on the anthem side, Mardu Siegebreaker, Duke Ulder and Infantry Shield making extra attackers, and Zurgo keeping the temporary Warrior tokens around while he's out.",
 phases=["Ramp: Sol Ring, Arcane Signet, three Talismans, Mind Stone, Relic of Legends (taps your legends for mana too), Qo'noS Quartermaster and The Beacon of Kahless. Gagh Slinger and Herald's Horn make Warriors cheaper.",
         "Warriors and attack triggers: Worf, Kor, Kurn, Martok, Rite of Ascension and The Sword of Kahless. Attack all three opponents every turn so battlefront counts 3.",
         "Swarm: anthems (Kargan Warleader, Warleader's Call, Raiders' Spoils, Gnarling Targ, Korok, Glory to the Empire!) and an extra combat from Combat Celebrant."],
 wins=_w(("Battlefront swarm", "Rite of Ascension and Glory to the Empire! with Korok: three new 2/1s every attack and the whole team pumped by 3."),
         ("Extra combat", "Combat Celebrant exerts to untap everything for a second attack, and battlefront triggers all over again."),
         ("Ping out", "Gagh Slinger, Warleader's Call and Curzon Dax drain each opponent every time a Warrior enters or dies.")),
 fears=["Finish is the lowest stat (1): no single card ends the game, it wins by swinging with a wide, pumped army.",
        "Board wipes reset the tokens. The Promise of Kahless brings the Warriors back, and Worf, Kurn and Greven keep the cards coming.",
        "Little protection: nothing shields Worf, and Survival is low (4)."],
 tips=["Attack every opponent each turn, even with a single token: battlefront counts opponents attacked, not damage.",
       "Sacrifice the mobilize and Siegebreaker tokens to Kor or Greven before they leave at end of turn.",
       "Name Warrior on Path of Ancestry, Unclaimed Territory and Herald's Horn.",
       "Crippling Fear: name Warrior. Most of your board lives and theirs doesn't."],
 land="38 lands, 77% usually enter untapped. 53% of games reach five lands by turn six, helped by nine rocks. Unclaimed Territory (name Warrior) took a Swamp's spot. Blood Crypt, Marsh Flats and Bloodstained Mire came in from Thunder's Decree for Temple of Malice, Terramorphic Expanse and Evolving Wilds. The fetches find the typed duals (Canyon Slough, Glittering Massif, Umbral Expanse, Eclipsed Steppe, Blood Crypt, Smoldering Marsh).",
 removal_text="13 answers: Path to Exile, Vindicate, Valorous Stance, Return to Dust, Rite of Oblivion, Sins of the Father, Chancellor Gorkon, Ruinous Ultimatum (a one-sided wipe), Crippling Fear, Primaris Eliminator, Phlage, Merciless Executioner and Fleshbag Marauder. Good for the pod; the edicts cost you a token, not a real creature.",
 hh=_hh(("Worf, Defiant Commander", "A hasty 2/1 when he lands, and a card off the top per opponent attacked every turn."),
        ("Rite of Ascension", "An attacking 2/1 Warrior for every opponent you attack, every turn."),
        ("Kor, Cause of Vengeance", "Each attack: sacrifice a token, draw, and every Warrior gets +2/+2."),
        ("Mardu Siegebreaker", "Copies a creature at every opponent each attack."),
        ("The Sword of Kahless", "Each attack puts a Warrior from the top five straight onto the battlefield."),
        ("Glory to the Empire!", "Three hasty Warriors and melee for the team: +3/+3 when you attack all three."),
        ("Kurn, Son of Mogh", "Draws a card per opponent attacked."),
        ("Gnarling Targ", "Every attack, Warriors get +2/+0 and trample.")),
 dream=_w(("Full Battlefront", "Turn 5 Worf, turn 6 Rite of Ascension and attack all three: three more 2/1s join, Worf exiles three cards, and Gnarling Targ gives everyone +2/+0 and trample."),
          ("Decree of the Empire", "Zurgo out with Mardu Siegebreaker and Infantry Shield: every attack's copies and mobilize tokens stay, and the army doubles."),
          ("Second swing", "Attack everyone with Combat Celebrant exerted: untap and swing again, and Rite of Ascension makes three more tokens.")),
 xcards=[], weak_why={})
