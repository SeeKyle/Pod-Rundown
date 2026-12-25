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

## Talent trees (Warhound template, TREE7) - Kyle's ruling
- 7-9 full-point bonuses per tree, with fewer on 3-point talents than on 5-point ones.
- 3-4 plain-stat talents is fine, especially ones that give two small stats.
- Most talents work on one skill, but some may split into two smaller effects that touch more than one skill (like Warhound's missile talents hitting both Primary_Directive and Missile_Barrage). Only when it makes sense and adds good flavor, never just because.
- No repeated bonuses in a chain or in a tier column (run rowcheck.js and chaincheck.js).
- At least 1-3 talents per tree add a new effect or something fun, even almost changing how a skill works.
- Skill upgrades are written for each skill module choice. A few can be generic, but each skill choice needs its own different aspects, not copy-paste of the same tweaks.

## 0.12.972 notes
- The Vampire_Hunter's code key is still `falconer` (saves depend on it). His engine is parts/hunter.js, art in art_src/hunter/.
- Captain_Saltjaw's flintlock is `CHAR.pirate.ranged` with `own:1`: capStep fires it, the shared gun code skips it. The parrot (Hardtack) is `h.par` in parts/pirate.js.
- Roles: every role stays on 3 or 4 heroes; nobody gets a fifth until all have 4 (Kyle's ruling).

## 0.12.973 notes
- Roles were redone from scratch from measured fights (what each hero really does: melee/shots/blast/magic/pets share, healing, time up front) plus theme. ROLE_OF is the only place to change them.
- START_STATS is a recipe, never hand-tuned: role A + role B (+6 to two stats, +4 to the next two, +2 to the rest) + the hero's nudge (+3/+3/+1). Every row adds up to 63 before Presence. When a hero's roles change, redo his row with tools/stats.py.
- Tune_Up can be used by a robot on itself.
- The Vampire_Hunter's sheet is rendered from a 3D model: art_src/hunter/hunter.cpp + make_hunter.py. `pray` is the pose for Silver_Cross (h.boltP).
