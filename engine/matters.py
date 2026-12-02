"""Matters formula (0.12.313, retuned 0.12.315-0.12.320; engine rebuilt 0.12.558 from the live site) (Kyle's Deck_Bump_Formula):
card value x (1 + 0.04*Y), Y = cards in the deck over the Matters type's flat value.
Each card gets only its single best Matters boost (no stacking). Applied on top of every existing formula:
it scales the card's existing tag points, so nothing old is removed."""
import re, json
CT = json.load(open('/home/claude/podscore2/card_text.json'))
FLAT = dict(lands=35, typal=35, spells=40, noncreature=30, graveyard=15, artifacts=45, enchantments=40, tokens=25, snow=50)   # 0.12.316/318/319 (Kyle's numbers)
RATE = dict(lands=0.08)   # 0.12.320: Lands Matters adds 8% per card over the flat; every other type 4%
NAME = dict(lands='Lands Matters', typal='Typal', spells='Spellslinger', noncreature='Noncreature Spells Matters',
            graveyard='Graveyard Matters', artifacts='Artifacts Matters', enchantments='Enchantments Matters', tokens='Tokens Matters', snow='Snow Matters')
SEES = {
 'lands': r"play an additional land|play (two|three) additional lands|landfall|whenever (a|one or more|another) lands? (you control )?enters?|(number of|for each) lands? (you control|on the battlefield|in your graveyard)|equal to the number of lands|differently named lands|land cards? (in|from) your graveyard",
 'spells': r"\bprowess\b|magecraft|spell mastery|whenever you cast an instant or sorcery|whenever you cast or copy an instant or sorcery|instant (and|or) sorcery spells? (you cast )?costs?|instant or sorcery card",
 'noncreature': r"noncreature spell",
 'graveyard': r"threshold|flashback|unearth|\bescape\b|\bdelve\b|descend|undergrowth|scavenge|embalm|eternalize|disturb|from your graveyard (to|onto) the battlefield|cards? in your graveyard|creature cards? in your graveyard|cast [^.]{0,30}from your graveyard|return target [^.]{0,40}card from your graveyard",
 'artifacts': r"for each artifact|number of artifacts|whenever an artifact|whenever (you cast )?an artifact|artifact spells? (you cast )?costs?|equipment you control|whenever an equipment|artifacts you control (have|are)|\bbargain\b|affinity for artifacts|improvise|metalcraft|artifact cards? (from|in) your graveyard",
 'enchantments': r"constellation|whenever an enchantment|for each enchantment|number of enchantments|enchantment spells? (you cast )?costs?|whenever you cast an aura|aura spells|lore counter|\beerie\b|enchantment cards? (from|in) your graveyard",
 'snow': r"\bsnow\b|\{S\}",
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
def _tl(name):
    t = CT.get(name, '').split('\n')
    return (t[1] if len(t) > 1 else ''), '\n'.join(t[2:])
def _subtypes(tl):
    if 'Creature' not in tl and 'Kindred' not in tl: return []
    return tl.split('—')[1].split() if '—' in tl else []
def _plural(t):
    irr = {'Elf': 'Elves', 'Dwarf': 'Dwarves', 'Wolf': 'Wolves', 'Werewolf': 'Werewolves', 'Fungus': 'Fungi', 'Octopus': 'Octopi', 'Mouse': 'Mice'}
    return irr.get(t, t + ('es' if t.endswith(('s', 'x', 'ch', 'sh')) else 's'))

def counts(cards):
    n = dict(lands=0, spells=0, noncreature=0, graveyard=0, artifacts=0, enchantments=0, tokens=0, snow=0)
    typ = {}
    for c in cards:
        tl, tx = _tl(c['name']) if c['note'] != 'basic land' else (('Basic Snow Land' if c['name'].startswith('Snow-Covered') else 'Basic Land'), '')
        low = tx.lower()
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
        for s in _subtypes(tl): typ[s] = typ.get(s, 0) + 1
    return n, typ

def apply(cards, M):
    n, typ = counts(cards)
    Y = {k: max(0, n[k] - FLAT[k]) for k in n}
    ytyp = {t: v - FLAT['typal'] for t, v in typ.items() if v > FLAT['typal']}
    info = dict(counts=n, Y=Y, typal={t: typ[t] for t in ytyp}, boosted=[])
    if not any(Y.values()) and not ytyp: return info
    for c in cards:
        if c['note'] == 'basic land': continue
        tl, tx = _tl(c['name'])
        best = (0, None)
        for k, rx in SEES.items():
            if Y.get(k) and re.search(rx, tx, re.I) and Y[k] * RATE.get(k, 0.04) > best[0] * 0.04: best = (Y[k] * RATE.get(k, 0.04) / 0.04, NAME[k])
        for t, y in ytyp.items():
            if y > best[0] and re.search(r"\b(other|another|each|whenever an?|number of|for each|spells? cost|you control|target)\b[^.\n]{0,30}\b(" + t + '|' + _plural(t) + r")\b", tx):
                best = (y, 'Typal (' + t + ')')
        if best[1]:
            m = 1 + 0.04 * best[0]
            for e in c['entries']: e['pts'] = round(e['pts'] * m, 4)
            c['matters'] = (best[1], round(m, 2))
            info['boosted'].append((c['name'], best[1], round(m, 2)))
    return info
