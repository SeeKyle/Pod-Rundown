"""0.12.558 (Kyle): +1/+1 counters, scored by what kind of counter card it is. Read straight from the card text.
  One-time (ETB, dies, spells):           Board Power x0.75 (unchanged).
  Engine, each target once (procs off ETBs, 'enters with an additional counter'):  Board Power x1 (unchanged).
  Engine, stacking (the same creatures keep growing: each upkeep/end step/combat, every attack, every cast, tap abilities):
                                          the boost counts twice before the 20 cap.
  Doublers: 'twice that many' / 'double the number of counters'  -> Board Power on X = the deck's counter cards (max 20).
  +1 adders: 'that many plus one'                                  -> X = half the deck's counter cards.
  +1/+1-only vs all counters: an all-counters doubler/adder also counts the deck's other counter cards (loyalty, oil, proliferate...)."""
import re
PLUS = re.compile(r'\+1/\+1 counter', re.I)
ANYC = re.compile(r'\+1/\+1 counter|proliferate|loyalty|\b(oil|charge|lore|shield|stun|time|level|quest|experience|energy|-1/-1) counters?|counters? on', re.I)

def _sentences(tx):
    out = []
    for line in tx.split('\n'):
        out += [s.strip() for s in re.split(r'(?<=[.])\s+(?=[A-Z{])', line) if s.strip()]
    return out

def kind(tx):
    """Returns dict(dbl=None|'plus'|'all', add=None|'plus'|'all', stack=bool, once=bool)."""
    r = dict(dbl=None, add=None, stack=False, once=False)
    for s in _sentences(tx):
        low = s.lower()
        if 'counter' not in low: continue
        scope = 'plus' if PLUS.search(s) else 'all'
        if re.search(r'would [^.]{0,90}that many plus one', low):   # +1 adder for every counter effect (Hardened Scales, Doc Samson)
            r['add'] = r['add'] or scope; continue
        if re.search(r'would [^.]{0,90}twice that many', low):   # replacement doubler (Doubling Season); not devour's 'enters with twice that many'
            r['dbl'] = r['dbl'] or scope; continue
        m = re.search(r'double the number of [^.]{0,40}counters? on ([^.]{0,40})', low)
        if m:
            if re.match(r'(it|this creature|him|her|itself)\b', m.group(1)):   # doubles only its own counters: it keeps growing the same body
                r['stack'] = True
            else:                                                            # doubles the team's / any targets' counters (Kalonian Hydra, The Thing)
                r['dbl'] = r['dbl'] or scope
            continue
        if not PLUS.search(s): continue
        if re.search(r'enters with [^.]{0,30}(additional|extra)', low) or re.search(r'whenever (a|an|another|one or more) [^.]{0,50}enters?[^.]{0,80}counters? on (it|that creature|them|those creatures)', low):
            r['once'] = True; continue
        rep = re.search(r'^(at the beginning of|whenever)', low) or re.search(r'(^|\n|\. )(\{[^}]+\}[, ]*)+:', s) or re.search(r'^\{t\}', low) or re.search(r'^[^:]{0,40}\{t\}[^:]{0,20}:', low)
        if rep and re.search(r'counters? on', low):
            r['stack'] = True
    return r

def apply(cards, CT, mvp):
    """Rescore Board Power for counter engines and doublers. Returns a list of (card, what) for the deck notes."""
    txt = {c['name']: '\n'.join(CT.get(c['name'], '').split('\n')[2:]) for c in cards}
    nplus = sum(1 for c in cards if not c.get('is_land') and PLUS.search(txt[c['name']]))
    nany = sum(1 for c in cards if not c.get('is_land') and ANYC.search(txt[c['name']]))
    done = []
    for c in cards:
        if c.get('is_land') or c['note'] == 'basic land': continue
        k = kind(txt[c['name']])
        if k['dbl'] or k['add']:
            scope = k['dbl'] or k['add']
            n = (nany if scope == 'all' else nplus) - 1
            one = bool(re.search(r'double the number of [^.]{0,40}counters? on target (creature|permanent)\b', txt[c['name']], re.I))   # one target at a time (Arcade Cabinet): half
            x = min(20.0, n * (1.0 if k['dbl'] else 0.5) * (0.5 if one else 1.0))
            what = ('Counter doubler' if k['dbl'] else 'Counter +1 adder') + (' (all counters)' if scope == 'all' else ' (+1/+1)')
            bd = [e for e in c['entries'] if e.get('kind') == 'board']
            cond = max([e.get('cond', 1.0) for e in bd] or [1.0])
            s = max(0.0, (0.05 + 0.10 * x - mvp(c['mv'], 0.20, floor=2)) * cond)
            lab = f"Threat: {what} on {n} counter cards (MV:{c['mv']:g})"
            if any(e['label'].startswith('Commander engine') for e in bd):   # a commander's own repeatable engine keeps its x2
                s *= 2; lab = 'Commander engine (x2): ' + lab
            c['entries'] = [e for e in c['entries'] if e.get('kind') != 'board']
            c['entries'].append(dict(stat='threats', pts=round(s, 3), label=lab, kind='board', counter='doubler'))
            done.append((c['name'], what, n))
        elif k['stack']:
            for e in c['entries']:
                if e.get('kind') == 'board' and not e.get('oneoff') and 'boost' in e:
                    b, cr, mv, cond = e['boost'], e['cr'], e['mv'], e.get('cond', 1.0)
                    old = (0.05 + 0.10 * min(20, b * cr) - mvp(mv, 0.20, floor=2)) * cond
                    new = (0.05 + 0.10 * min(20, 2 * b * cr) - mvp(mv, 0.20, floor=2)) * cond
                    if old <= 0 or new <= old: continue
                    e['pts'] = round(e['pts'] * new / old, 3)   # keeps any scale() the tag already had
                    e['label'] += ' (stacking engine x2)'
                    e['counter'] = 'stack'
                    done.append((c['name'], 'stacking engine', b * cr))
    return done


# 0.12.559 (Kyle: "make it so token doublers go up a bit more")
# A token doubler ("would create one or more tokens ... twice that many") gets an extra Threat that grows with the
# deck's other token makers: +0.04 per token-making card, max +1.0 (25 cards). Stacks on top of its Wide/Swing tags.
TOKDBL = re.compile(r'would create one or more tokens[^.]{0,60}twice that many', re.I)
TOKMK = re.compile(r'\bcreates? [^.]{0,80}\btokens?\b', re.I)

def apply_tokens(cards, CT):
    def body(n): return '\n'.join(CT.get(n, '').split('\n')[2:])
    makers = [c['name'] for c in cards if not c.get('is_land') and TOKMK.search(body(c['name']))]
    out = []
    for c in cards:
        if not TOKDBL.search(body(c['name'])): continue
        n = len([m for m in makers if m != c['name']])
        pts = round(min(1.0, 0.04 * n), 3)
        if pts <= 0: continue
        c['entries'].append(dict(stat='threats', pts=pts, label=f'Threat: Token doubler on {n} token makers', kind='tokdbl'))
        out.append((c['name'], n, pts))
    return out
