import json,re,sys
sys.path.insert(0,'/tmp/tt');from spec import S,B
T=json.load(open('/tmp/pt/trees.json'))
src='/home/claude/pod2/crawl_src.js';s=open(src).read()
lines=s.split('\n')
end=next(i for i,l in enumerate(lines) if l.startswith('const FB7='))
new={}
for k,v in T.items():
  for t in v['tal']: new[t[0]]=list(t)
def upd(id,sp,hero):
  t=new[id]
  while len(t)<9:t.append(None)
  if 'name' in sp:t[2]=sp['name']
  if 'icon' in sp:t[3]=sp['icon']
  if 'pts' in sp:t[4]=sp['pts']
  if 'req' in sp:t[5]=sp['req']
  if 'eff' in sp:t[6]=sp['eff']
  if 'txt' in sp:t[7]=sp['txt']
  if 'fb' in sp:t[8]=sp['fb']
  if 'xor' in sp:
    while len(t)<10:t.append(None)
    t[9]={'xor':sp['xor']}
for id,sp in S.items():upd(id,sp,None)
for h,(p,c1,c2,sp) in B.items():
  sp=dict(sp);sp['req']=p;sp['xor']=c1;upd(c2,sp,h);upd(c1,{'xor':c2},h)
  if 'fb' not in B[h][3]:new[c2][8]=None
n=0
for i in range(end):
  m=re.match(r"^(\s*)\['([a-z]+\d+)',",lines[i])
  if m and m.group(2) in new:
    t=new[m.group(2)]
    while t and t[-1] is None:t.pop()
    js=json.dumps(t,ensure_ascii=False,separators=(',',':'))
    tail=lines[i].rstrip().endswith(']]],') or ']]],' in lines[i]
    # keep the array-closing bracket for the last talent in a list
    close=']' if re.search(r"\]\],\s*(/\*.*)?$",lines[i]) and lines[i].count('[')<lines[i].count(']') else ''
    lines[i]=m.group(1)+js+(']' if close else '')+','
    n+=1
s='\n'.join(lines);open(src,'w').write(s);print('rewrote',n)
