"""0.12.945 (Kyle) SMALL KEYWORDS: vigilance, deathtouch, first strike, haste, flash, reach, lifelink and friends scored nothing in any
deck unless a tag happened to mention them. Now they are read straight off the card text, the same way for every deck.
Small on purpose: a keyword is a nice extra on a body, never the reason a card is good. Nothing is counted twice: a keyword that the
card's own tags already score (haste in Tall, lifelink in Survival, protection...) is skipped."""
import re
OWN = [  # keyword, stat, points, what it does, kinds of entry that already cover it
 ('deathtouch', 'survival', 0.15, 'nobody wants to attack into it'),
 ('first strike', 'survival', 0.10, 'wins most fights'),
 ('vigilance', 'survival', 0.10, 'attacks and still blocks'),
 ('reach', 'survival', 0.05, 'blocks flyers'),
 ('lifelink', 'survival', 0.15, 'gains life when it hits'),
 ('hexproof', 'survival', 0.20, 'cannot be targeted'),
 ('indestructible', 'survival', 0.20, 'hard to kill'),
 ('haste', 'threats', 0.10, 'attacks or taps right away'),
 ('flash', 'consistency', 0.10, 'comes down on their turn'),
]
TEAM = {'deathtouch': 0.30, 'first strike': 0.20, 'vigilance': 0.20, 'lifelink': 0.30, 'indestructible': 0.30, 'hexproof': 0.30}
GEAR = {'deathtouch': 0.10, 'first strike': 0.10, 'vigilance': 0.10, 'lifelink': 0.10}
LINE = re.compile(r"^[A-Za-z' ,{}0-9]+$")

def _text(tx):
    # front face only: a back face or an adventure isn't there when the card lands
    return re.sub(r'\([^)]*\)', '', '\n'.join(tx.split('\n----\n')[0].split('\n')[2:]))

def apply(cards, CT):
    out = []
    for c in cards:
        if c['is_land'] or c['note'] == 'basic land': continue
        full = CT.get(c['name'], ''); body = _text(full); low = body.lower()
        tl = full.split('\n')[1] if '\n' in full else ''
        lines = [l.strip().lower() for l in body.split('\n') if LINE.match(l.strip()) and len(l) < 75]
        words = {w.strip() for l in lines for w in l.split(',')}
        lab = ' '.join(e['label'].lower() for e in c['entries'] if e['pts'] > 0)
        surv = [e for e in c['entries'] if e['stat'] == 'survival' and e['pts'] > 0]
        prot = any(e.get('part') == 'Protect' for e in surv); endure = any(e.get('part') == 'Endure' and 'Vehicle' not in e['label'] and 'Equipment' not in e['label'] for e in surv)
        add = []
        if 'Creature' in tl or 'Vehicle' in tl or 'Spacecraft' in tl:
            for w, st, p, why in OWN:
                if w not in words: continue
                if w in ('hexproof', 'indestructible') and prot: continue
                if w == 'lifelink' and endure: continue
                if w == 'haste' and (any(e.get('haste') for e in c['entries']) or 'haste' in lab): continue
                add.append((st, p, f'Keyword: {w} ({why})'))
            if "can't be blocked by more than one creature" in low: add.append(('reach', 0.10, 'Keyword: only one creature can block it'))
        elif 'flash' in words and 'Instant' not in tl: add.append(('consistency', 0.10, 'Keyword: flash (comes down on their turn)'))
        if "this spell can't be countered" in low: add.append(('consistency', 0.10, "Keyword: can't be countered"))
        for w, p in TEAM.items():
            if w in lab or (w in ('hexproof', 'indestructible') and prot) or (w == 'lifelink' and endure): continue
            m = re.search(r'(?<!nontoken )(creatures you control|other [a-z]+s you control|commander creatures you own)[^.]{0,20} (have|gain)[^.]{0,70}\b' + w, low)
            if m:
                once = 'Instant' in tl or 'Sorcery' in tl
                add.append(('survival', p * (0.5 if once else 1), f"Keyword: your team gets {w}{' for a turn' if once else ''}"))
        if 'Equipment' in tl or 'Aura' in tl:
            for w, p in GEAR.items():
                if w in lab or (w == 'lifelink' and endure): continue
                if re.search(r'(equipped|enchanted) creature[^.]{0,20} (has|have|gets [^.]{0,20}has)[^.]{0,60}\b' + w + r'(?! as long as)', low) or re.search(r'(equipped|enchanted) creature[^.]{0,40}and has[^.]{0,40}\b' + w + r'(?! as long as)', low):
                    add.append(('survival', p, f'Keyword: gives {w}'))
        # a drain that also heals you only ever scored the damage half
        if not endure and any(e.get('kind') == 'drain' and e['pts'] > 0 for e in c['entries']) and re.search(r'you gain (\d+|that much|x) life', low):
            add.append(('survival', 0.15, 'Drain also gains you life'))
        for st, p, l in add:
            c['entries'].append(dict(stat=st, pts=round(p, 3), label=l, kind='keyword'))
            out.append((c['name'], l, p))
    return out
