"""Matters formula (0.12.313, retuned 0.12.315-0.12.320; engine rebuilt 0.12.558 from the live site) (Kyle's Deck_Bump_Formula):
card value x (1 + 0.04*Y), Y = cards in the deck over the Matters type's flat value.
Each card gets only its single best Matters boost (no stacking). Applied on top of every existing formula:
it scales the card's existing tag points, so nothing old is removed.
0.12.647 (Kyle): Snow Matters 2% per card (was 4%). New Lifegain Matters. Typal made much easier but with a low
ceiling: flat 15 (token makers of the type count), the type needs 2+ cards that care about it, members of the type
get the boost too, each card's boost tops out at x1.12, and a deck's whole Typal boost adds at most 3 points."""
import re, json
CT = json.load(open('/home/claude/podscore2/card_text.json'))
FLAT = dict(life=12, lands=35, typal=15, spells=40, noncreature=30, graveyard=15, artifacts=45, enchantments=40, tokens=25, snow=50, exile=12)   # 0.12.316/318/319 (Kyle's numbers)
RATE = dict(lands=0.08, snow=0.02, exile=0.0375)   # 0.12.931 (Kyle): Exile Matters starts at 12 cards, 3.75% a card   # 0.12.320: Lands Matters adds 8% per card over the flat; 0.12.647: Snow 2%; every other type 4%
TYPAL_CAP = 3        # 0.12.647: a Typal boost counts at most 3 cards over the flat (x1.12)
TYPAL_CARE = 2       # the type is only a theme when 2+ cards in the deck mention it
TYPAL_BUDGET = 3.0   # the most points Typal can add to one deck (Thranduil got 2.7 before this change)
NAME = dict(life='Lifegain Matters', lands='Lands Matters', typal='Typal', spells='Spellslinger', noncreature='Noncreature Spells Matters',
            graveyard='Graveyard Matters', artifacts='Artifacts Matters', enchantments='Enchantments Matters', tokens='Tokens Matters', snow='Snow Matters', exile='Exile Matters')
SEES = {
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
    n = dict(life=0, lands=0, spells=0, noncreature=0, graveyard=0, artifacts=0, enchantments=0, tokens=0, snow=0, exile=0)
    typ = {}
    for c in cards:
        tl, tx = _tl(c['name']) if c['note'] != 'basic land' else (('Basic Snow Land' if c['name'].startswith('Snow-Covered') else 'Basic Land'), '')
        low = tx.lower()
        if tx and exile_cast(tx): n['exile'] += 1   # 0.12.928 Exile Matters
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
    ytyp = {t: min(TYPAL_CAP, v - FLAT['typal']) for t, v in typ.items() if v > FLAT['typal']}
    care = {t: sum(1 for c in cards if c['note'] != 'basic land' and names_type(t, _tl(c['name'])[1])) for t in ytyp}
    ytyp = {t: y for t, y in ytyp.items() if care[t] >= TYPAL_CARE}
    info = dict(counts=n, Y=Y, typal={t: typ[t] for t in ytyp}, boosted=[])
    if not any(Y.values()) and not ytyp: return info
    picks = []
    for c in cards:
        if c['note'] == 'basic land': continue
        tl, tx = _tl(c['name'])
        best = (0, None)
        for k, rx in SEES.items():
            if Y.get(k) and re.search(rx, re.sub(r'\([^)]*\)', '', tx) if k == 'exile' else tx, re.I) and Y[k] * RATE.get(k, 0.04) > best[0] * 0.04: best = (Y[k] * RATE.get(k, 0.04) / 0.04, NAME[k])
        for t, y in ytyp.items():
            if y > best[0] and (names_type(t, tx) or t in _subtypes(tl)):   # 0.12.647: cards that care about the type and the type's own members
                best = (y, 'Typal (' + t + ')')
        if best[1]:
            picks.append((c, best[1], 1 + 0.04 * best[0]))
    # 0.12.647: the whole Typal boost of a deck adds at most TYPAL_BUDGET points
    tx_extra = sum(sum(e['pts'] for e in c['entries']) * (m - 1) for c, nm, m in picks if nm.startswith('Typal'))
    k = min(1.0, TYPAL_BUDGET / tx_extra) if tx_extra > 0 else 1.0
    info['typal_points'] = round(min(tx_extra, TYPAL_BUDGET), 2)
    for c, nm, m in picks:
        if nm.startswith('Typal'): m = 1 + (m - 1) * k
        for e in c['entries']: e['pts'] = round(e['pts'] * m, 4)
        c['matters'] = (nm, round(m, 3))
        info['boosted'].append((c['name'], nm, round(m, 3)))
    return info
