"""Assemble crawl.js from crawl_src.js + crawl_ui.js + data/atlas JSON."""
import json, os
D = os.path.dirname(os.path.abspath(__file__))   # works from wherever the source is checked out
src = open(D+'/crawl_src.js').read()
ui = open(D+'/crawl_ui.js').read() if os.path.exists(D+'/crawl_ui.js') else ''
ui = ui.replace('/*__HELPAPI__*/', open(D+'/parts/helper_api.js').read())
ui = ui.replace('/*__CAMPUI__*/', open(D+'/parts/camp_ui.js').read()+open(D+'/parts/rival_ui.js').read())   # 0.12.928 camp refresh, volume bars, color blind, Kid Mode
d = json.load(open(D+'/battler_data.json')); a = json.load(open(D+'/crawl_atlas.json'))
src = src.replace('__CRAWLDATA__', json.dumps(d, ensure_ascii=False, separators=(',', ':'))).replace('__CRAWLATLAS__', json.dumps(a, separators=(',', ':')))
import time
src = src.replace('/*__EVENTS__*/', open(D+'/parts/events.js').read())   # 0.12.325 events
src = src.replace('/*__PVP__*/', open(D+'/parts/voices.js').read()+open(D+'/parts/rivals.js').read()+open(D+'/parts/pvp.js').read()+open(D+'/parts/arenas.js').read())   # 0.12.918 PvP
src = src.replace('/*__SEASON__*/', open(D+'/parts/season.js').read())   # 0.12.920 season gear, item level, power
src = src.replace('/*__RYDER__*/', open(D+'/parts/ryder.js').read())   # 0.12.932 Captain_Ryder
src = src.replace('/*__MEAT__*/', open(D+'/parts/meat.js').read())   # 0.12.930 Meat
src = src.replace('/*__HUNTER__*/', open(D+'/parts/hunter.js').read())   # 0.12.972 Vampire_Hunter
src = src.replace('/*__PIRATE__*/', open(D+'/parts/pirate.js').read())   # 0.12.919 Captain_Saltjaw
src = src.replace('/*__CRAWLUI__*/', ui).replace('__VER__', str(int(time.time())))
open(D+'/crawl.js', 'w').write(src)
print('crawl.js', len(src))
