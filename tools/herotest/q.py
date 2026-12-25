from lab import *
async def main():
  async with async_playwright() as p:
    b,pg,errs=await lab_page(p)
    for k,pl in (('broodbot',1),('broodbot',2),('eng',2),('eng',1),('odessa',2)):
      print(k,await pg.evaluate("([k,pl])=>{const R=LAB(k,pl,30,5,300,{});return [k,'taken',R.self|0,'st8',R.taken|0,'soak',R.soak|0,'ctl',R.ctl|0,'maxhp',GG.heroes[0].max|0,'end',R.over].join(' ')}",[k,pl]),flush=True)
    print(errs[:3]);await b.close()
asyncio.run(main())
