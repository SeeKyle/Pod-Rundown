# Crypt Crawl / Pod Rundown: rules for Claude

Kyle (SeeKyle) is not a coder. Claude does all the coding. Don't portray Kyle as a coder.

## Standing rules
- Push Pod Rundown and Crypt Crawl updates yourself to GitHub SeeKyle/Pod-Rundown (main). Don't hand Kyle files to upload.
- Back up the source to this crawl-dev branch: crawl_src.js, crawl_ui.js, art and audio. The Pod Rundown site source goes in podscore/ (template.html, notes.html).
- Every update: add a notes entry (newest first, under "What's new"), bump the version string in crawl_ui.js, and give Kyle the site link https://seekyle.github.io/Pod-Rundown/
- Ask before big revamps.
- The game stays hard and grindy. Never show Lucky Dice odds. Flipped mode must keep working. Big enemies are "Alphas", not bosses.
- Sim every new hero against the full roster before shipping. Balance by sim (early/mid/late), and don't nerf heroes that are already struggling.
- Use plain numbers (quarters / whole numbers), no odd decimals like 1.08%.

## Build
- crawl_src.js + crawl_ui.js -> `python3 build_crawl.py` -> crawl.js (check with `node --check crawl.js`).
- Publish: copy crawl.js (plus any art/audio) to the site repo, bump `crawl.js?v=<timestamp>` in index.html, add notes to notes.html (in both the site repo and the podscore template copy), then commit and push.

## Where things live
- main branch = the live site (index.html, crawl.js, notes.html, art/audio). GitHub Pages serves it.
- crawl-dev branch = the source: crawl_src.js, crawl_ui.js, build_crawl.py (+ battler_data.json, crawl_atlas.json, parts/events.js), art scripts, and podscore/ (the Pod Rundown site template and notes).
- To build: `python3 build_crawl.py` in the crawl-dev checkout makes crawl.js. Copy that to main, bump `crawl.js?v=` in index.html, add notes, and push main.
