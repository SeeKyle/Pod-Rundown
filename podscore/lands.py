"""0.12.940 (Kyle) UNTAPPED LANDS: lands that fix 2+ colors and can come in untapped get a small bump, bigger when the
restriction is easy. The chance to come in untapped is worked out from the deck's own lands, so the same card gets the same rule
in every deck."""
import re
from math import comb
from formulas import tap_mult

BUMP = {'Easy': 0.35, 'Medium': 0.20, 'Hard': 0.10}
TYPES = ('Plains', 'Island', 'Swamp', 'Mountain', 'Forest')
HAND = (2, 2, 2, 1, 1, 1, 1, 1)    # other lands left in hand on turns 1-8

def _least(N, m, k, need):
    """chance that k random lands out of N hold at least `need` of the m that count"""
    k = min(k, N)
    if need > k: return 0.0
    miss = sum(comb(m, i) * comb(N - m, k - i) for i in range(need) if i <= m and k - i <= N - m)
    return 1 - miss / comb(N, k)

def rate(name, text, entry, deck):
    """deck: list of (name, type line) for every land in the deck, one per copy. Returns (tier or None, chance, why)."""
    t = re.sub(r'\([^)]*\)', '', text).replace('\n', ' ')
    others = list(deck)
    for i, (n, _) in enumerate(others):
        if n == name: others.pop(i); break
    N = len(others)
    has = lambda ws: sum(any(w in ty for w in ws) for _, ty in others)
    basics = sum('Basic' in ty for _, ty in others)
    avg = lambda f: round(sum(f(T) for T in range(1, 9)) / 8, 2)
    if re.search(r'you may pay \d+ life', t): return 'Easy', 1.0, 'just pay life'
    if 'unless you have two or more opponents' in t: return 'Easy', 1.0, 'always on in a pod'
    if 'life' in t and re.search(r'unless (?:a|any) player has \d+ or less life', t): return 'Hard', 0.35, 'someone must be low on life'
    m = re.search(r'unless you control ([^.]*)\.', t)
    if m and 'tapped unless' in t:
        c = m.group(1)
        if 'two or fewer other lands' in c: return 'Hard', 0.5, 'only your first three lands'
        if 'two or more other lands' in c: return 'Medium', avg(lambda T: T >= 3), 'third land or later'
        if 'two or more basic lands' in c: return 'Hard', avg(lambda T: _least(N, basics, T - 1, 2)), 'needs two basics out'
        ws = [w for w in TYPES if w in c]
        if ws and 'three' not in c: return 'Medium', avg(lambda T: _least(N, has(ws), T - 1, 1)), 'needs ' + ('an ' if ws[0] == 'Island' else 'a ') + ' or '.join(ws)
    m = re.search(r'you may reveal an? ([^.]*?) card from your hand', t)
    if m:
        ws = [w for w in TYPES if w in m.group(1)]
        if ws: return 'Medium', avg(lambda T: _least(N, has(ws), HAND[T - 1], 1)), 'needs ' + ('an ' if ws[0] == 'Island' else 'a ') + ' or '.join(ws) + ' in hand'
    if "unless it's your first, second, or third turn" in t: return 'Hard', 0.5, 'first three turns only'
    if 'onto the battlefield tapped' in t:
        if 'untap that land' in t: return 'Medium', entry if isinstance(entry, float) else 0.5, 'untaps if you meet its rule'
        return None, None, ''
    if entry == 'U': return 'Easy', 1.0, 'always untapped'
    if isinstance(entry, float):                      # tagged with a chance: a helper card or a second-color rule
        return ('Hard', entry, 'needs another card out') if 'enters tapped' in t else ('Medium', entry, 'untapped, second color has a rule')
    return None, None, ''

def apply(cards, basics, text):
    deck = []
    for c in cards:
        if c['is_land']:
            tx = text(c['name']); ty = tx.split('\n')[1] if '\n' in tx else ''
            if c['name'] in basics: ty = 'Basic Land ' + c['name'].replace('Snow-Covered ', '')
            deck.append((c['name'], ty))
    for c in cards:
        if not c['is_land'] or c['name'] in basics: continue
        tx = text(c['name']); ty = tx.split('\n')[1] if '\n' in tx else ''
        nt = len(set(TYPES) & set(re.findall(r'[A-Z][a-z]+', ty)))   # 0.12.970 (Kyle): +0.10 for each basic land type
        for e in c['entries']:
            if e.get('kind') != 'land' or 'raw' not in e: continue
            was = min(1.0, max(0.0, e['raw']) * tap_mult(e['entry']))
            k = e['pts'] / was if was > 0 else 1.0        # keeps any scale() on the tag
            tier, ch, why = rate(c['name'], tx, e['entry'], deck) if e.get('fix') else (None, None, '')
            ent = ('U' if ch >= 1 else ch) if tier else e['entry']
            e['pts'] = round(min(1.0, max(0.0, e['raw'] + 0.10 * nt) * tap_mult(ent)) * k + (BUMP[tier] if tier else 0), 3)
            if nt: e['label'] += f' Types +{0.10 * nt:.2f}'
            if not tier: continue
            e['entry'] = ent
            fixs = e['label'].split(')')[0] + ')' if e['label'].startswith('Land (') else 'Land'
            e['label'] = f"{fixs} Untapped" + ('' if ch >= 1 else f' ({ch:.0%})') + f' +{BUMP[tier]:.2f} {tier}: {why}' + (f'; {nt} basic land type{"s" if nt > 1 else ""} +{0.10 * nt:.2f}' if nt else '')
            e['tier'] = tier
