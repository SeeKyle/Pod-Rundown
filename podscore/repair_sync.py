"""0.12.965: keeps repair_live.json honest every build. Kyle caught Mind Stone still on Klingon's list after it was cut.
 - stops the build when a Needs Repair card isn't in the deck, or a suggested swap already is
 - refreshes each card's score and rank, and every stat number written like 'Finish (4)' in the notes"""
import json, re
P = '/home/claude/podscore2/repair_live.json'
S = dict(Mana='mana', Cards='cards', Consistency='consistency', Threats='threats', Finish='clock', Reach='reach', Interaction='answers', Survival='staying', Politics='control')
NUM = re.compile(r"\b(" + '|'.join(S) + r")\b((?:(?!\b(?:" + '|'.join(S) + r")\b)[^.()\"]){0,40}?) ?\((\d+)(?:\.0)?(?=[),])")
BARE = re.compile(r"\b(" + '|'.join(S) + r")\b((?:(?!\b(?:" + '|'.join(S) + r")\b)[^.()\"0-9]){0,30}?) (\d{1,2})\b(?! ?(?:mana|cards?|drops?|life|damage|answers|creatures|of|%))")   # 'Threats at 10', 'Finish is only 5' in the Real Talk
def sync(d):
    R = json.load(open(P)); info = json.load(open('/home/claude/podscore2/repair_info.json'))
    B = {x['deck']: x for x in d['decks']}; bad = []
    for k, v in R.items():
        if k not in B: continue
        have = set(info[k])
        fix = lambda t: NUM.sub(lambda m: m[0][:m.start(3) - m.start(0)] + str(B[k][S[m[1]]]), t)
        for x in v['repair']:
            if x['card'] not in have: bad.append(f"{k}: {x['card']} is on Needs Repair but not in the deck"); continue
            x.update({f: info[k][x['card']][f] for f in ('value', 'our_rank', 'of')})
            x['why'] = fix(x['why'])
            for y in x['swaps']:
                if y['card'] in have: bad.append(f"{k}: {y['card']} is suggested but already in the deck")
                y['why'] = fix(y['why'])
        for f in ('repair_note', 'talk'):
            if v.get(f): v[f] = fix(v[f])
        if v.get('talk'): v['talk'] = BARE.sub(lambda m: m[0][:m.start(3) - m.start(0)] + str(B[k][S[m[1]]]), v['talk'])
    def walk(o, k):   # 0.12.971: the takeaways' own 'Finish is low (5)' numbers too
        num = lambda t: NUM.sub(lambda m: m[0][:m.start(3) - m.start(0)] + str(B[k][S[m[1]]]), t)
        if isinstance(o, str): return num(o)
        if isinstance(o, list): return [walk(x, k) for x in o]
        if isinstance(o, dict): return {a: walk(b, k) for a, b in o.items()}
        return o
    for t in d['takeaways']:
        for f in list(t):
            if f in ('fears', 'tips', 'feel', 'tagline', 'phases', 'wins', 'land', 'removal_text'): t[f] = walk(t[f], t['deck'])
    if bad: raise SystemExit('Needs Repair is out of date:\n' + '\n'.join(bad))
    json.dump(R, open(P, 'w'), ensure_ascii=False)
    return R
