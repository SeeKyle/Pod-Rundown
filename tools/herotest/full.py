from lab import *
async def main():
  ks=sys.argv[1].split(',');out=open(sys.argv[2],'a');n=int(sys.argv[3])
  async with async_playwright() as p:
    b,pg,errs=await lab_page(p)
    if sys.argv[2].endswith('a'):
      for k in ('archer','knight','soldier','lumberjack','gambler'):
        for _ in range(4):
          r=await pg.evaluate("k=>LAB(k,1,30,5,300,{base:1})",k);r['k']='BASE_'+k;r['pl']=0;r.pop('keys');r.pop('tbs');out.write(json.dumps(r)+'\n');out.flush()
    for i in range(n):
      for k in ks:
        for pl in (1,2):
          try:
            r=await pg.evaluate("([k,pl])=>LAB(k,pl,30,5,300,{})",[k,pl]);r['k']=k;r['pl']=pl;r.pop('keys');r['name']=await pg.evaluate("([k,pl])=>T.T7_PRESET[k][pl-1].n",[k,pl])
          except Exception as e:r={'k':k,'pl':pl,'err':str(e)[:300]}
          out.write(json.dumps(r)+'\n');out.flush()
    print(errs[:4]);await b.close()
asyncio.run(main())
