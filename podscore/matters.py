"""Matters formula (0.12.313, retuned 0.12.315-0.12.320; engine rebuilt 0.12.558 from the live site) (Kyle's Deck_Bump_Formula):
card value x (1 + rate*Y), Y = cards in the deck over the Matters type's flat value.
A card gets every Matters boost it fits, layered from strongest to weakest (0.12.967). Applied on top of every existing formula:
it scales the card's existing tag points, so nothing old is removed.
0.12.647 (Kyle): Snow Matters 2% per card (was 4%). New Lifegain Matters. Typal made much easier but with a low
ceiling: flat 15 (token makers of the type count), the type needs 2+ cards that care about it, members of the type
get the boost too.
0.12.961 (Kyle): every type has a new start and rate (FLAT and RATE below), and Typal has no limit any more.
0.12.962 (Kyle): Typal's rate slides with the card's own mana value, 3% (MV 1 or less) to 1% (MV 6 or more).
0.12.963 (Kyle): that slider is now 4% (MV 0) to 0.5% (MV 6 or more); Lands 7% (was 5%), Noncreature 3.25% (was 2.5%).
0.12.964 (Kyle): Noncreature 2.75%."""
import re, json
CT = json.load(open('/home/claude/podscore2/card_text.json'))
FLAT = dict(typal=12, life=10, exile=10, graveyard=12, tokens=22, noncreature=26, lands=32, spells=35, enchantments=35, artifacts=40, snow=40, death=15, gear=9999, counters=10)   # gear is OFF (9999) until Kyle decides; tested at 12 / 2.5%
# ^ 0.12.961 (Kyle's numbers): cards of the type before it starts
RATE = dict(life=0.02, exile=0.03, graveyard=0.03, tokens=0.025, noncreature=0.0275, lands=0.07, spells=0.03, enchantments=0.03, artifacts=0.025, snow=0.015, death=0.025, gear=0.025, counters=0.025)   # 0.12.961 (Kyle's numbers): boost per card over the start, no limit
TYPAL_RATE = (0.04, 0.035, 0.0275, 0.0225, 0.0175, 0.01, 0.005)   # 0.12.963 (Kyle): 4% a card over the start at MV 0, sliding down to 0.5% at MV 6+ (kept to quarters)
def typal_rate(mv):
    return TYPAL_RATE[min(6, max(0, int(mv)))]
LAYER = (1, 0.5, 0.25)   # 0.12.967 (Kyle): a card can be boosted by several formulas at once, strongest first: full, then half, then a quarter
GEAR_SELF = 0
TYPAL_CARE = 2       # the type is only a theme when 2+ cards in the deck mention it
NAME = dict(life='Lifegain Matters', lands='Lands Matters', typal='Typal', spells='Spellslinger', noncreature='Noncreature Spells Matters',
            graveyard='Graveyard Matters', artifacts='Artifacts Matters', enchantments='Enchantments Matters', tokens='Tokens Matters', snow='Snow Matters', exile='Exile Matters', death='Sacrifice and Death Matters', gear='Gear Matters', counters='+1/+1 Counters Matter')
SEES = {
 # payoffs for creatures dying or being sacrificed (a card that only cares about its own death doesn't count)
 'death': r"whenever [^.\n]{0,40}\b(another|a|an|one or more|other|creatures?|nontoken) [^.\n]{0,60}(dies|die)\b|whenever (you|a player|an opponent|another player) sacrifices? |creatures? (that )?died this turn|for each creature that died|\bdevour\b|\bmorbid\b",
 # payoffs for Equipment, Vehicles and Auras
 'gear': r"equipment (you control|spells?|cards?|attached)|\ban equipment\b|equipment or vehicle|vehicles? (you control|spells?|cards?|creatures?)|(a|each|target|another) vehicle|equipped creatures|creatures? (you control )?(that('s| is|'re| are) )?(enchanted|equipped)|for each (aura|equipment|vehicle)|auras? (you control|spells?|cards?)|\ban aura\b|attach (any|all|target|up to|an|a) |crews? (a )?vehicles?|modified",
 # payoffs for +1/+1 counters
 'counters': r"with (a|an|one or more|\w+) (\+1/\+1 )?counters? on (it|them)|for each (\+1/\+1 )?counter|(number of|twice that many|double) [^.\n]{0,24}counters?|that many plus one|\bproliferate|whenever (you put|one or more|a) [^.\n]{0,30}\+1/\+1 counters?|remove (a|x|any number of|\w+) \+1/\+1 counters?|move [^.\n]{0,25}\+1/\+1 counters?",
 # 0.12.928 (Kyle) Exile Matters payoffs: cards that care when you cast or play from exile (paradox, "from anywhere other than your hand", "a spell from exile", cards that see cascade)
 'exile': r"from anywhere other than (your|their) hand|spells? (you cast )?from exile|cast [^.()]{0,25}from exile|play [^.()]{0,25}from exile|cast a spell with cascade",
 'lands': r"play an additional land|play (two|three) additional lands|landfall|whenever (a|one or more|another) lands? (you control )?enters?|(number of|for each) lands? (you control|on the battlefield|in your graveyard)|equal to the number of lands|differently named lands|land cards? (in|from) your graveyard",
 'spells': r"\bprowess\b|magecraft|spell mastery|whenever you cast an instant or sorcery|whenever you cast or copy an instant or sorcery|instant (and|or) sorcery spells? (you cast )?costs?|instant or sorcery card",
 'noncreature': r"noncreature spell",
 'graveyard': r"threshold|flashback|unearth|\bescape\b|\bdelve\b|descend|undergrowth|scavenge|embalm|eternalize|disturb|from your graveyard (to|onto) the battlefield|cards? in your graveyard|creature cards? in your graveyard|cast [^.]{0,30}from your graveyard|return target [^.]{0,40}card from your graveyard",
 'artifacts': r"for each artifact|number of artifacts|whenever an artifact|whenever (you cast )?an artifact|artifact spells? (you cast )?costs?|equipment you control|whenever an equipment|artifacts you control (have|are)|\bbargain\b|affinity for artifacts|improvise|metalcraft|artifact cards? (from|in) your graveyard",
 'enchantments': r"constellation|whenever an enchantment|for each enchantment|number of enchantments|enchantment spells? (you cast )?costs?|whenever you cast an aura|aura spells|lore counter|\beerie\b|enchantment cards? (from|in) your graveyard",
 'snow': r"\bsnow\b|\{S\}",
 'life': r"whenever you gain life|if you gained (\w+ or more )?life|gained or lost life|life you gained|whenever you gain or lose life|for each 1 life you gained|you've gained life",   # 0.12.647 Lifegain Matters payoffs
 'tokens': r"populate|tokens? you control|would create (one or more )?tokens?|twice that many|sacrifice (a|another) (creature|permanent|token)|\bbargain\b|casualty|creatures you control get \+\d",
}
EXTRA_LAND = r"play an additional land|play (two|three) additional lands|put (a|up to \w+|that|those|any number of) (basic )?land cards?[^.]{0,40}onto the battlefield|return [^.]{0,30}land cards? from your graveyard"
def extra_land(tx):
    """0.12.315: cards that put extra lands out (land fetching that lands on the battlefield or in hand, extra land drops,
    lands back from the graveyard). Not when an opponent does the fetching (Path to Exile), not exiled lands (Strata Scythe)."""
    for sen in re.split(r'(?<=[.])\s+|\n', tx):
        if re.search(r"its controller|that player may", sen, re.I): continue
        if re.search(r"search(es)? (your|their) library for (a|an|up to [\w ]{1,14}?) (basic |snow )?land cards?", sen, re.I) and re.search(r"onto the battlefield|into (your|their) hand", sen, re.I): return True
        if re.search(EXTRA_LAND, sen, re.I): return True
    return False
# 0.12.928 Exile Matters: a card counts when it lets YOU cast or play something from exile (cascade, discover, suspend, hideaway, rebound, foretell, plot,
# warp, adventures, "exile the top card, you may play it"). Casting straight off the library or out of the graveyard doesn't count, and neither does a discover handed to an opponent.
# 0.12.945 (Kyle): "Until the end of your next turn, you may play those cards" (Light Up the Stage, Reckless Impulse) was being missed
EXILE_CAST = re.compile(r"\bcascades?\b|(?<!that player )\bdiscovers? (\d|x)|\bsuspend\b|\bhideaway\b|\brebound\b|\bforetell\b|\bplot\b|\bwarp \{|\bairbend|on an adventure|until the end of your next turn, you may (play|cast) |exile[^()]{0,220}you may (play|cast) [^.]{0,60}(this turn|exiled|without paying|for as long|from among|until|other cards)", re.I | re.S)
def exile_cast(tx):
    low = tx.lower()
    if re.search(r"(that player|its owner|their owner)[^.]{0,30}discovers", low) and not re.search(r"cascade|\bdiscover \d", low): return False
    return bool(EXILE_CAST.search(tx))
def _tl(name):
    t = CT.get(name, '').split('\n')
    return (t[1] if len(t) > 1 else ''), '\n'.join(t[2:])
def _subtypes(tl):
    if 'Creature' not in tl and 'Kindred' not in tl: return []
    return tl.split('—')[1].split() if '—' in tl else []
def _plural(t):
    irr = {'Elf': 'Elves', 'Dwarf': 'Dwarves', 'Wolf': 'Wolves', 'Werewolf': 'Werewolves', 'Fungus': 'Fungi', 'Octopus': 'Octopi', 'Mouse': 'Mice'}
    return irr.get(t, t + ('es' if t.endswith(('s', 'x', 'ch', 'sh')) else 's'))

# 0.12.647 Lifegain Matters: a card that gains you life (lifelink, Food, extort, drains that gain...) counts; lands don't
LIFE = re.compile(r"you gain (\d+|x|that much|life)|gains? \d+ life|lifelink|create (a|an|two|three|x|\w+) food|food tokens?|\bextort\b|gain life equal|gains? that much life|you gain life", re.I)
def names_type(t, tx):
    """the card's rules text names the creature type (not inside a card name like Spider-Gwen)"""
    return bool(re.search(r"(?<![-\w])(" + t + '|' + _plural(t) + r")(?![-\w'])", tx))
def counts(cards):
    n = dict(life=0, lands=0, spells=0, noncreature=0, graveyard=0, artifacts=0, enchantments=0, tokens=0, snow=0, exile=0, death=0, gear=0, counters=0)
    typ = {}
    for c in cards:
        tl, tx = _tl(c['name']) if c['note'] != 'basic land' else (('Basic Snow Land' if c['name'].startswith('Snow-Covered') else 'Basic Land'), '')
        low = tx.lower()
        if tx and exile_cast(tx): n['exile'] += 1   # 0.12.928 Exile Matters
        bare = re.sub(r'\([^)]*\)', '', tx)
        if not c.get('is_land') and re.search(r"sacrifices? (a|an|another|two|three|x|any number|one or more|all)\b|\b(dies|died this turn)\b|\b(devour|casualty|exploit|morbid)\b", re.sub(r"sacrifice an? (treasure|clue|food|land)[^.]*", '', bare, flags=re.I), re.I): n['death'] += 1
        if re.search(r'Equipment|Vehicle|Aura\b', tl): n['gear'] += 1
        if re.search(r"\+1/\+1 counter|\bproliferate|\bmodular \d|\bfabricate|\badapt \d|\bevolve\b|\bmentor\b|\bsupport \d|\bbolster", bare, re.I): n['counters'] += 1
        if 'Snow' in tl: n['snow'] += 1   # 0.12.315 Snow Matters: snow cards (snow basics count)
        if not c.get('is_land') and extra_land(tx): n['lands'] += 1   # 0.12.315: cards that put extra lands out count toward Lands Matters
        if c.get('is_land'): n['lands'] += 1
        else:
            if 'Creature' not in tl:
                n['spells'] += 1; n['noncreature'] += 1
        if 'Artifact' in tl: n['artifacts'] += 1
        if 'Enchantment' in tl: n['enchantments'] += 1
        if re.search(r'create[^.]{0,80}token', low): n['tokens'] += 1
        if re.search(r'\bmill|\bsurveil|discard (a|two|three|that|your|x|up to)|put [^.]{0,60}into your graveyard', low) and 'cycling' not in low:
            n['graveyard'] += 1
        if not c.get('is_land') and LIFE.search(tx): n['life'] += 1
        for s in _subtypes(tl): typ[s] = typ.get(s, 0) + 1
    for c in cards:   # 0.12.647: token makers count toward the creature type they make
        if c['note'] == 'basic land': continue
        tl, tx = _tl(c['name']); own = set(_subtypes(tl))
        for t in list(typ):
            if t not in own and re.search(r"create[^.]{0,70}\b" + t + r"\b[^.]{0,40}tokens?", tx): typ[t] += 1
    return n, typ

def apply(cards, M):
    n, typ = counts(cards)
    Y = {k: max(0, n[k] - FLAT[k]) for k in n}
    ytyp = {t: v - FLAT['typal'] for t, v in typ.items() if v > FLAT['typal']}
    care = {t: sum(1 for c in cards if c['note'] != 'basic land' and names_type(t, _tl(c['name'])[1])) for t in ytyp}
    ytyp = {t: y for t, y in ytyp.items() if care[t] >= TYPAL_CARE}
    info = dict(counts=n, Y=Y, typal={t: typ[t] for t in ytyp}, boosted=[])
    if not any(Y.values()) and not ytyp: return info
    picks = []
    for c in cards:
        if c['note'] == 'basic land': continue
        tl, tx = _tl(c['name'])
        fits = []   # every formula this card fits: (boost, name)
        for k, rx in SEES.items():
            if Y.get(k) and re.search(rx, re.sub(r'\([^)]*\)', '', tx) if k in ('exile', 'death', 'gear', 'counters') else tx, re.I): fits.append((Y[k] * RATE[k], NAME[k]))
        if GEAR_SELF and Y.get('gear') and NAME['gear'] not in [f[1] for f in fits] and re.search(r'Equipment|Vehicle|Aura\b', tl): fits.append((Y['gear'] * GEAR_SELF, NAME['gear']))
        tr = typal_rate(c['mv']) if ytyp else 0
        ty = [(y * tr, 'Typal (' + t + ')') for t, y in ytyp.items() if names_type(t, tx) or t in _subtypes(tl)]   # 0.12.647: cards that care about the type and the type's own members
        if ty: fits.append(max(ty))   # Typal is one formula: only the card's best type
        if fits:
            fits.sort(reverse=True)
            picks.append((c, fits, 1 + sum(b * LAYER[min(q, len(LAYER) - 1)] for q, (b, _) in enumerate(fits))))
    info['typal_points'] = round(sum(sum(e['pts'] for e in c['entries']) * b * LAYER[min(q, len(LAYER) - 1)] for c, fits, m in picks for q, (b, nm) in enumerate(fits) if nm.startswith('Typal')), 2)
    for c, fits, m in picks:
        for e in c['entries']: e['pts'] = round(e['pts'] * m, 4)
        c['matters'] = (' + '.join(nm for _, nm in fits), round(m, 3))
        info['boosted'].append((c['name'], c['matters'][0], round(m, 3)))
    return info
