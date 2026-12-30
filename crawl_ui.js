// ======================================================================= UI (browser only)
/* 0.12.556: a sprite sheet that fails to load (seen in the Messenger in-app browser: "drawImage ... broken", Warhound invisible all match)
   gets retried up to 4 times, and a sheet that isn't ready is simply skipped for that frame instead of throwing every frame */
function ccImgRetry(){const im=this,n=(im._rt||0)+1;if(n>4||!im.src)return;im._rt=n;const base=im.src.replace(/([?&])rt=\d+/,'').replace(/[?&]$/,'');
  setTimeout(()=>{try{im.src=base+(base.includes('?')?'&':'?')+'rt='+n;}catch(e){}},[800,2500,6000,12000][n-1]);}
const Image=function(w,h){const im=w!=null?new window.Image(w,h):new window.Image();im.addEventListener('error',ccImgRetry);return im;};
{const P=CanvasRenderingContext2D.prototype;if(!P._ccSafe){P._ccSafe=1;const D=P.drawImage;P.drawImage=function(im){if(im&&im instanceof window.HTMLImageElement&&!(im.complete&&im.naturalWidth))return;return D.apply(this,arguments);};}}
const IMG=new Image();IMG.src='crawl.png?v=__VER__';const BGI=new Image();BGI.src='crawl_bg.png?v=__VER__';
const SP=ATLAS.sprites,BGA=ATLAS.bg,RES=ATLAS.res||1;const UNITS=ATLAS.units||{};const UIMG=new Image();UIMG.src='crawl_units.png?v=__VER__';const RAIN={f:{fw:5,fh:18,n:1,ax:2,ay:17,x:0,y:0,img:'rain'},s:{fw:5,fh:11,n:1,ax:2,ay:10,x:8,y:7,img:'rain'}};
const CAMPF={fw:34,fh:40,ax:17,ay:37,y:0,img:'camp'};
const XIMG={cityob:new Image(),cars:new Image(),cultist:new Image(),tentacle:new Image(),robot:new Image(),obst:new Image(),lumberjack:new Image(),camp:new Image(),druid:new Image(),tornado:new Image(),vine:new Image(),thorn:new Image(),rain:new Image(),flannel:new Image(),alchemist:new Image(),boom:new Image(),pal:new Image(),chibi:new Image(),wave:new Image(),archer:new Image(),falconer:new Image(),parrot:new Image(),silvercross:new Image(),painter:new Image(),gambler:new Image(),snappy:new Image(),pslime:new Image()};XIMG.archer.src='crawl_archer.png?v=__VER__';XIMG.falconer.src='crawl_falconer.png?v=__VER__';XIMG.parrot.src='crawl_parrot.png?v=__VER__';XIMG.silvercross.src='crawl_silvercross.png?v=__VER__';XIMG.painter.src='crawl_painter.png?v=__VER__';XIMG.gambler.src='crawl_gambler.png?v=__VER__';XIMG.snappy.src='crawl_snappy.png?v=__VER__';XIMG.pslime.src='crawl_pslime.png?v=__VER__';XIMG.wave.src='crawl_wave.png?v=__VER__';XIMG.chibi.src='crawl_chibi.png?v=__VER__';XIMG.druidbear=new Image();XIMG.druidbear.src='crawl_druidbear.png?v=__VER__';XIMG.flannel.src='crawl_flannel.png?v=__VER__';XIMG.alchemist.src='crawl_alch.png?v=__VER__';XIMG.jp=new Image();XIMG.jp.src='crawl_jp.png?v=__VER__';XIMG.eng=new Image();XIMG.eng.src='crawl_eng.png?v=__VER__';XIMG.shoshi=new Image();XIMG.shoshi.src='crawl_shoshi.png?v=__VER__';XIMG.teeg=new Image();XIMG.teeg.src='crawl_teeg.png?v=__VER__';XIMG.seekyle=new Image();XIMG.seekyle.src='crawl_seekyle.png?v=__VER__';XIMG.kids=new Image();XIMG.kids.src='crawl_kids.png?v=__VER__';XIMG.gear=new Image();XIMG.gear.src='crawl_gear.png?v=__VER__';XIMG.portals=new Image();XIMG.portals.src='crawl_portals.png?v=__VER__';XIMG.skel=new Image();XIMG.skel.src='crawl_skel.png?v=__VER__';XIMG.knight=new Image();XIMG.knight.src='crawl_knight.png?v=__VER__';XIMG.strike=new Image();XIMG.strike.src='crawl_strike.png?v=__VER__';XIMG.soldier=new Image();XIMG.soldier.src='crawl_soldier.png?v=__VER__';XIMG.bghood=new Image();XIMG.bghood.src='crawl_bg_hood.png?v=__VER__';XIMG.milcars=new Image();XIMG.milcars.src='crawl_milcars.png?v=__VER__';XIMG.bgqz=new Image();XIMG.bgqz.src='crawl_bg_qz.png?v=__VER__';XIMG.qz=new Image();XIMG.qz.src='crawl_qz.png?v=__VER__';XIMG.bloater=new Image();XIMG.hazmat=new Image();XIMG.hazmat.src='crawl_hazmat.png?v=__VER__';XIMG.bloater.src='crawl_bloater.png?v=__VER__';XIMG.screamer=new Image();XIMG.screamer.src='crawl_screamer.png?v=__VER__';XIMG.tengu=new Image();XIMG.tengu.src='crawl_tengu.png?v=__VER__';XIMG.flame=new Image();XIMG.flame.src='crawl_flame.png?v=__VER__';XIMG.rain.src='crawl_rain.png?v=__VER__';XIMG.druid.src='crawl_druid.png?v=__VER__';XIMG.camp.src='crawl_campfire.png?v=__VER__';XIMG.lumberjack.src='crawl_lumberjack.png?v=__VER__';XIMG.tornado.src='crawl_fx_tornado.png?v=__VER__';XIMG.broodbot=new Image();XIMG.broodbot.src='crawl_broodbot.png?v=__VER__';XIMG.bub=new Image();XIMG.bub.src='crawl_bub.png?v=__VER__';XIMG.vine.src='crawl_fx_vine.png?v=__VER__';XIMG.thorn.src='crawl_fx_thorn.png?v=__VER__';
const TORN={fw:96,fh:96,n:16,ax:48,ay:90,x:0,y:0,img:'tornado',art:1},VINE={fw:260,fh:116,n:7,ax:130,ay:110,x:0,y:0,img:'vine',art:1};
const THORNS=[[0,35,53],[37,67,79],[106,36,82],[144,87,74]].map(([x,w,h])=>({fw:w,fh:h,n:1,ax:w/2,ay:81,x,y:82-h,img:'thorn',art:1}));XIMG.pal.src='crawl_pal.png?v=__VER__';XIMG.axe=new Image();XIMG.axe.src='crawl_axe.png?v=__VER__';XIMG.kidbat=new Image();XIMG.kidbat.src='crawl_kidbat.png?v=__VER__';XIMG.fxp=new Image();XIMG.fxp.src='crawl_fxpack.png?v=__VER__';XIMG.nest=new Image();XIMG.nest.src='crawl_mgnest.png?v=__VER__';XIMG.dog=new Image();XIMG.dog.src='crawl_dog.png?v=__VER__';XIMG.bat=new Image();XIMG.bat.src='crawl_bat.png?v=__VER__';XIMG.edward=new Image();XIMG.edward.src='crawl_edward.png?v=__VER__';XIMG.cheez=new Image();XIMG.cheez.src='crawl_cheez.png?v=__VER__';XIMG.chumboom=new Image();XIMG.chumboom.src='crawl_chumboom.png?v=__VER__';XIMG.cheezhorse=new Image();XIMG.cheezhorse.src='crawl_cheezhorse.png?v=__VER__';XIMG.obst.src='crawl_obst.png?v=__VER__';XIMG.cityob.src='crawl_cityob.png?v=__VER__';XIMG.cars.src='crawl_cars.png?v=__VER__';XIMG.robot.src='crawl_robot.png?v=__VER__';XIMG.cultist.src='crawl_cultist.png?v=__VER__';XIMG.tentacle.src='crawl_tentacle.png?v=__VER__';XIMG.deye=new Image();XIMG.deye.src='crawl_deye.png?v=__VER__';XIMG.deadtide=new Image();XIMG.deadtide.src='crawl_deadtide.png?v=__VER__';XIMG.ghostship=new Image();XIMG.ghostship.src='crawl_ghostship.png?v=__VER__';XIMG.ryder=new Image();XIMG.ryder.src='crawl_ryder.png?v=__VER__';XIMG.meat=new Image();XIMG.meat.src='crawl_meat.png?v=__VER__';XIMG.pirate=new Image();XIMG.pirate.src='crawl_pirate.png?v=__VER__';XIMG.odessa=new Image();XIMG.odessa.src='crawl_odessa.png?v=__VER__';XIMG.boom.src='crawl_boom.png?v=__VER__';XIMG.firearrow=new Image();XIMG.firearrow.src='crawl_firearrow.png?v=__VER__';
const WAVE={fw:110,fh:68,n:1,ax:48,ay:63,x:0,y:0,img:'wave'};   // Wave Dash energy wave (3 flickering frames)
const BOOM={fw:128,fh:131,n:15,ax:64,ay:128,x:0,y:0,img:'boom',art:1};   // explosion frames from Kyle's sheet (15 frames, half size)
const ART_SCALE=21/152;   // full-detail character art drawn at the in-game size Kyle liked (his 152px-tall art = 21 world px)
const GQ=2;   // the game canvas renders at 2x its old pixel density so full-detail art stays clean (pixel art still draws crisp)
const $=(s,r)=>(r||document).querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=n=>Math.round(n).toLocaleString('en-US');
// ---------------------------------------------------------------- sound (tiny WebAudio blips)
let AC=null,muted=false;try{muted=localStorage.getItem('podrundown-crawl-mute')==='1';}catch(e){}
// ---- 0.12.35 music: one original track (Night Shift, made for the game) + four dark-synth tracks from OpenGameArt (all CC0 / public domain),
//   streamed from OpenGameArt like the old loop. ⏭ cycles them; a track that won't load is skipped automatically.
const OGA='https://opengameart.org/sites/default/files/';
const TRACKS=[{name:'Night Shift',by:'made for Crypt Crawl',info:'gritty pulse + sax',src:['music/nightshift.ogg','music/nightshift.mp3']},
  {name:'Dark Night',by:'Alex McCulloch (Pro Sensory)',info:'dark synthwave rock',src:[OGA+'dark_night.mp3']},
  {name:'Nova',by:'SpringySpringo',info:'melancholy dark synthwave',src:[OGA+'nova.mp3']},
  {name:'Futility Belt',by:'iamoneabe',info:'long darksynth / synthpop',src:[OGA+'futilitybelt.mp3']},
  {name:'Dark Things',by:'iamoneabe',info:'short dark synth loop',src:[OGA+'dark_things_loop.mp3']},
  {name:'Zombie Main',by:'Augmentality (Brandon Morris), CC0',info:'eerie zombie-game menu music',src:[OGA+'zombie%20main%20music.ogg']},   /* 0.12.219 (Kyle): more creepy tracks, all CC0 from OpenGameArt */
  {name:'Insistent',by:'yd, CC0',info:'dark, quiet horror loop',src:[OGA+'Insistent.ogg']},
  {name:'Dark Cavern',by:'Paul Wortmann, CC0',info:'creepy ambient: moans, wind, creaks',src:[OGA+'dark_cavern_ambient_002.ogg']},
  {name:'Ambient Horror',by:'ShggothSlave, CC0',info:'long ambient horror piece',src:[OGA+'ambient_horror_song.mp3']}];
let BGM=null,musicMuted=false,musicVol=.45,trackI=0,trackFails=0;try{musicMuted=localStorage.getItem('podrundown-crawl-music-mute')==='1';const v=localStorage.getItem('podrundown-crawl-music-vol');if(v!=null)musicVol=+v;
  const ti=+localStorage.getItem('podrundown-crawl-music-track');if(ti>=0&&ti<TRACKS.length)trackI=ti;}catch(e){}
function trackSrc(i){const s=TRACKS[i].src;const a=new Audio();return s.find(x=>!x.endsWith('.ogg')||a.canPlayType('audio/ogg; codecs="vorbis"'))||s[s.length-1];}
function musicStart(){try{if(!BGM){BGM=new Audio();BGM.loop=true;BGM.preload='auto';
      BGM.addEventListener('error',()=>{if(++trackFails<TRACKS.length){const T=musicNext(true);if(typeof flash==='function'&&!root.hidden)flash('♫ couldn\'t load that one, now: '+T.name,1800);}});
      BGM.addEventListener('playing',()=>{trackFails=0;});BGM.src=trackSrc(trackI);}
  BGM.volume=musicVol;if(!musicMuted&&musicVol>0)BGM.play().catch(()=>{});else BGM.pause();}catch(e){}}
function musicNext(auto){trackI=(trackI+1)%TRACKS.length;if(!auto)trackFails=0;try{localStorage.setItem('podrundown-crawl-music-track',trackI);}catch(_){}
  try{if(BGM){BGM.pause();BGM.src=trackSrc(trackI);BGM.load();}}catch(e){}musicStart();try{const tb=document.querySelector('#cc [data-a="track"]');if(tb)tb.title='Next track (now: '+TRACKS[trackI].name+')';}catch(_){}return TRACKS[trackI];}
function musicStop(){try{if(BGM)BGM.pause();}catch(e){}}
/* 0.12.310 recorded clips (Tee_Grizzle): decoded once, played through the same AudioContext as the synth sounds */
const SAMP={teeg1:{src:'crawl_teeg1',off:.34},teeg2:{src:'crawl_teeg2',off:0},teeg3:{src:'crawl_teeg3',off:0},jp1:{src:'crawl_jp1',off:0},kidhowl:{src:'crawl_kidhowl',off:0},leiftag:{src:'crawl_leiftag',off:0},beat1:{src:'crawl_beat1',off:0},beat2:{src:'crawl_beat2',off:0},beat3:{src:'crawl_beat3',off:0},beat4:{src:'crawl_beat4',off:0}};   /* 0.12.660: Kyle's own beatboxing for Drop_the_Beat */   /* 0.12.394: the boys' howl, Leif's "tag!" */   /* 0.12.380: Tee's Pistol_Play line, JP's No_Scope line */
function sampLoad(k){const S=SAMP[k];if(!S||S.buf||S.loading||!AC)return;S.loading=1;const ext=(new Audio()).canPlayType('audio/ogg; codecs="vorbis"')?'.ogg':'.mp3';
  fetch(S.src+ext+'?v=__VER__').then(r=>r.arrayBuffer()).then(b=>AC.decodeAudioData(b,d=>{S.buf=d;},()=>{})).catch(()=>{});}
function sampPlay(k,off,vol,soft){const S=SAMP[k];if(!S)return;if(!S.buf){sampLoad(k);return;}const src=AC.createBufferSource(),g=AC.createGain();src.buffer=S.buf;g.gain.value=vol==null?.55:vol;
  if(soft){const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=soft;lp.Q.value=.5;src.playbackRate.value=.94+Math.random()*.1;src.connect(lp);lp.connect(g);}else src.connect(g);g.connect(SFXO());src.start(0,off==null?S.off:off);return src;}   /* 0.12.329 (Kyle: a bit less annoying): Tee's clips play softer, muffled (low-pass) and with a little pitch wobble */
function sfx(k,o){if(muted)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime;
  if(!sampLoad.pre){sampLoad.pre=1;sampLoad('teeg1');sampLoad('teeg2');sampLoad('teeg3');sampLoad('jp1');sampLoad('kidhowl');sampLoad('leiftag');for(let i=1;i<=4;i++)sampLoad('beat'+i);}
  if(k==='teegshot'){const n=performance.now();if(n-(sfx.tgT||0)<380)return;sfx.tgT=n;sampPlay('teeg1',null,.28,2400);return;}if(k==='teegsweep'){sampPlay('teeg2',o&&o.first?0:.5,.32,2800);return;}if(k==='teegpp'){sampPlay('teeg3',0,.3,2600);return;}if(k==='jpns'){sampPlay('jp1',0,.4);return;}if(k==='beatbox'){try{if(sfx.bb)sfx.bb.stop();}catch(e){}let n;do{n=1+Math.floor(Math.random()*4);}while(n===sfx.bbLast);sfx.bbLast=n;sfx.bb=sampPlay('beat'+n,0,.6)||null;return;}if(k==='beatstop'){try{if(sfx.bb)sfx.bb.stop();}catch(e){}sfx.bb=null;return;}if(k==='kidhowl'){sampPlay('kidhowl',0,.45);return;}if(k==='leiftag'){const n=performance.now();if(n-(sfx.ltT||0)<350)return;sfx.ltT=n;sampPlay('leiftag',0,.42);return;}   /* 0.12.382 (Kyle): his whole line, clear (no muffling or speed wobble) */   /* softened and muffled like Tee's other clips */
  const tone=(f,d,type,v,f2)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
    g.gain.setValueAtTime(v||.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(SFXO());o.start(t);o.stop(t+d);};
  if(k==='fusebeep'){const kk=(o&&o.k)||0;tone(520+500*kk,.07,'square',.03,380+400*kk);tone(90,.08,'sine',.07,60);return;}   /* 0.12.385 swelling Bloater: a wet throb that rises in pitch */
  if(k==='bloatswell'){const o2=AC.createOscillator(),g2=AC.createGain(),lf=AC.createOscillator(),lg=AC.createGain();o2.type='sawtooth';o2.frequency.setValueAtTime(70,t);o2.frequency.linearRampToValueAtTime(110,t+.7);lf.frequency.value=18;lg.gain.value=14;lf.connect(lg);lg.connect(o2.frequency);
    const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=500;g2.gain.setValueAtTime(.0001,t);g2.gain.exponentialRampToValueAtTime(.12,t+.1);g2.gain.exponentialRampToValueAtTime(.0001,t+.8);o2.connect(fl);fl.connect(g2);g2.connect(SFXO());o2.start(t);lf.start(t);o2.stop(t+.82);lf.stop(t+.82);return;}   /* a deep, gurgling groan */
  if(k==='gutpop'){const d=.16,n=Math.floor(AC.sampleRate*d),b=AC.createBuffer(1,n,AC.sampleRate),c=b.getChannelData(0);let v=0;for(let i=0;i<n;i++){v=v*.55+(Math.random()*2-1)*.45;c[i]=v*Math.pow(1-i/n,3);}
    const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=900+Math.random()*500;g.gain.value=.45;s.connect(f);f.connect(g);g.connect(SFXO());s.start(t);tone(260+Math.random()*120,.07,'sine',.06,90);return;}   /* 0.12.384 a gib popping */
  if(k==='gutthrow'||k==='gutsplat'){   /* 0.12.383 Bloater: a wet heave when he throws; a heavy, sloppy SPLAT when it lands */
    const sp=k==='gutsplat',d=sp?.42:.22,n=Math.floor(AC.sampleRate*d),b=AC.createBuffer(1,n,AC.sampleRate),c=b.getChannelData(0);let v=0;for(let i=0;i<n;i++){v=v*.6+(Math.random()*2-1)*.4;c[i]=v*Math.pow(1-i/n,sp?3:2);}
    const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='lowpass';f.frequency.setValueAtTime(sp?1400:900,t);f.frequency.exponentialRampToValueAtTime(sp?260:300,t+d);g.gain.value=sp?.9:.45;s.connect(f);f.connect(g);g.connect(SFXO());s.start(t);
    tone(sp?120:200,sp?.22:.14,'sine',sp?.18:.06,sp?42:90);
    if(sp)for(let i=0;i<4;i++){const t0=t+.04+Math.random()*.22,o=AC.createOscillator(),gg=AC.createGain();o.type='sine';o.frequency.setValueAtTime(380+Math.random()*420,t0);o.frequency.exponentialRampToValueAtTime(120,t0+.05);gg.gain.setValueAtTime(.05,t0);gg.gain.exponentialRampToValueAtTime(.0001,t0+.06);o.connect(gg);gg.connect(SFXO());o.start(t0);o.stop(t0+.07);}
    return;}
  if(k==='hit')tone(180,.06,'square',.025,90);if(k==='crit')tone(520,.1,'square',.04,180);
  if(k==='howl'){[[0,330,660,.9],[.25,300,620,1.1]].forEach(([d,f0,f1,L])=>{const o=AC.createOscillator(),g=AC.createGain(),v=AC.createOscillator(),vg=AC.createGain();o.type='sawtooth';v.frequency.value=6;vg.gain.value=12;v.connect(vg);vg.connect(o.frequency);o.frequency.setValueAtTime(f0,t+d);o.frequency.linearRampToValueAtTime(f1,t+d+L*.35);o.frequency.linearRampToValueAtTime(f0*.9,t+d+L);g.gain.setValueAtTime(.0001,t+d);g.gain.linearRampToValueAtTime(.05,t+d+.08);g.gain.exponentialRampToValueAtTime(.0001,t+d+L);const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1600;o.connect(lp);lp.connect(g);g.connect(SFXO());o.start(t+d);v.start(t+d);o.stop(t+d+L+.05);v.stop(t+d+L+.05);});return;}   /* 0.12.331 placeholder wolf howl (Kyle will send the boys' real howl) */
  if(k==='flare'){const o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.setValueAtTime(220,t);o.frequency.exponentialRampToValueAtTime(1400,t+.5);g.gain.setValueAtTime(.03,t);g.gain.exponentialRampToValueAtTime(.0001,t+.6);o.connect(g);g.connect(SFXO());o.start(t);o.stop(t+.62);return;}
  if(k==='level'){[523,659,784,1046].forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.04,t+i*.07);g.gain.exponentialRampToValueAtTime(.0001,t+i*.07+.12);o.connect(g);g.connect(SFXO());o.start(t+i*.07);o.stop(t+i*.07+.13);});}
  if(k==='glass'){   /* 0.12.228 bottle smash: a sharp crack, bright tinkling shards, then (if it drew any) a few low zombie grunts */
    const n=Math.floor(AC.sampleRate*.3),b=AC.createBuffer(1,n,AC.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*Math.pow(1-i/n,6);
    const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='highpass';f.frequency.value=3000;g.gain.value=.35;s.connect(f);f.connect(g);g.connect(SFXO());s.start(t);
    for(let i=0;i<9;i++){const dt=.02+Math.random()*.35,o=AC.createOscillator(),gg=AC.createGain();o.type='sine';o.frequency.value=3500+Math.random()*4500;gg.gain.setValueAtTime(.03+Math.random()*.03,t+dt);gg.gain.exponentialRampToValueAtTime(.0001,t+dt+.06+Math.random()*.06);o.connect(gg);gg.connect(SFXO());o.start(t+dt);o.stop(t+dt+.15);}
    const z=Math.min(3,(o&&o.n)||0);for(let i=0;i<z;i++){const t0=t+.55+i*(.35+Math.random()*.25),d=.45+Math.random()*.3,os=AC.createOscillator(),fl=AC.createBiquadFilter(),gn=AC.createGain(),lfo=AC.createOscillator(),lg=AC.createGain();
      os.type='sawtooth';const f0=70+Math.random()*40;os.frequency.setValueAtTime(f0,t0);os.frequency.linearRampToValueAtTime(f0*1.25,t0+d*.4);os.frequency.linearRampToValueAtTime(f0*.8,t0+d);lfo.frequency.value=22+Math.random()*10;lg.gain.value=12;lfo.connect(lg);lg.connect(os.frequency);
      fl.type='lowpass';fl.frequency.value=700;gn.gain.setValueAtTime(0,t0);gn.gain.linearRampToValueAtTime(.12,t0+.06);gn.gain.exponentialRampToValueAtTime(.001,t0+d);os.connect(fl);fl.connect(gn);gn.connect(SFXO());os.start(t0);lfo.start(t0);os.stop(t0+d);lfo.stop(t0+d);}
    return;}
  if(k==='clunk'){tone(70,.22,'sine',.5,40);tone(150,.1,'square',.08,90);   /* 0.12.222 (Kyle) Toolbox_Toss: a heavy metal box clunking into something, tools rattling inside */
    const n=Math.floor(AC.sampleRate*.35),b=AC.createBuffer(1,n,AC.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++){const q=i/n;c[i]=(Math.random()*2-1)*Math.pow(1-q,4)*.9+((i%Math.floor(AC.sampleRate/1700))<3?.25*Math.pow(1-q,2):0);}
    const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=2300;f.Q.value=3;g.gain.value=.45;s.connect(f);f.connect(g);g.connect(SFXO());s.start(t);
    for(const [dt,fq] of [[.07,3100],[.13,2600],[.2,3400]]){const o=AC.createOscillator(),gg=AC.createGain();o.type='triangle';o.frequency.value=fq;gg.gain.setValueAtTime(.04,t+dt);gg.gain.exponentialRampToValueAtTime(.0001,t+dt+.05);o.connect(gg);gg.connect(SFXO());o.start(t+dt);o.stop(t+dt+.06);}return;}
  if(k==='riflesoft'){const d=.6,n=Math.floor(AC.sampleRate*d),buf=AC.createBuffer(1,n,AC.sampleRate),ch=buf.getChannelData(0);   /* 0.12.381 (Kyle): No_Scope's crack, muffled and quieter so JP's line stays clear on top */
    for(let i=0;i<n;i++){const q=i/n;ch[i]=(Math.random()*2-1)*(Math.pow(1-q,5)+.18*Math.pow(1-q,1.8)*(q>.12?1:0));}
    const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=buf;f.type='lowpass';f.frequency.value=1300;f.Q.value=.6;g.gain.value=.3;s.connect(f);f.connect(g);g.connect(SFXO());s.start(t);
    tone(95,.25,'sine',.22,36);return;}
  if(k==='rifle'){const d=.7,n=Math.floor(AC.sampleRate*d),buf=AC.createBuffer(1,n,AC.sampleRate),ch=buf.getChannelData(0);   /* 0.12.201 (Kyle) JP's Kar98: a loud sharp crack with a rolling echo */
    for(let i=0;i<n;i++){const q=i/n;ch[i]=(Math.random()*2-1)*(Math.pow(1-q,5)+.22*Math.pow(1-q,1.6)*(q>.12?1:0));}
    const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=buf;f.type='lowpass';f.frequency.value=3200;g.gain.value=.85;s.connect(f);f.connect(g);g.connect(SFXO());s.start(t);
    tone(110,.3,'sine',.45,38);tone(2200,.04,'square',.06,900);return;}
  if(k==='nail'){const d=.09,n=Math.floor(AC.sampleRate*d),buf=AC.createBuffer(1,n,AC.sampleRate),ch=buf.getChannelData(0);   /* 0.12.268 (Kyle): Edward's nail gun: a soft pneumatic thup, not a gunshot */
    for(let i=0;i<n;i++)ch[i]=(Math.random()*2-1)*Math.pow(1-i/n,5);
    const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=buf;f.type='lowpass';f.frequency.value=900;g.gain.value=.07;
    s.connect(f);f.connect(g);g.connect(SFXO());s.start(t);tone(210,.05,'sine',.035,120);}
  if(k==='thunder'){   /* 0.12.523 a crack and a long rolling rumble */
    const d=2.2,n=Math.floor(AC.sampleRate*d),b=AC.createBuffer(1,n,AC.sampleRate),c=b.getChannelData(0);let v=0;for(let i=0;i<n;i++){const q=i/n;v=v*.97+(Math.random()*2-1)*.03;c[i]=(q<.04?(Math.random()*2-1)*.8:v*6)*Math.pow(1-q,1.6)*(1+.4*Math.sin(q*23));}
    const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='lowpass';f.frequency.setValueAtTime(2400,t);f.frequency.exponentialRampToValueAtTime(220,t+.5);g.gain.value=.5;s.connect(f);f.connect(g);g.connect(SFXO());s.start(t);return;}
  if(k==='tengu'){   /* 0.12.522 Karasu-Tengu takes off: two heavy wingbeats and a hoarse caw */
    for(let w=0;w<2;w++){const d=.16,n=Math.floor(AC.sampleRate*d),b=AC.createBuffer(1,n,AC.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++){const q=i/n;c[i]=(Math.random()*2-1)*Math.sin(Math.PI*q);}
      const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=420;f.Q.value=.8;g.gain.value=.22;s.connect(f);f.connect(g);g.connect(SFXO());s.start(t+w*.17);}
    {const o2=AC.createOscillator(),g2=AC.createGain(),f2=AC.createBiquadFilter(),lf=AC.createOscillator(),lg=AC.createGain();o2.type='sawtooth';o2.frequency.setValueAtTime(760,t+.3);o2.frequency.exponentialRampToValueAtTime(470,t+.62);lf.frequency.value=38;lg.gain.value=40;lf.connect(lg);lg.connect(o2.frequency);
      f2.type='bandpass';f2.frequency.value=1300;f2.Q.value=1.4;g2.gain.setValueAtTime(.0001,t+.3);g2.gain.exponentialRampToValueAtTime(.07,t+.34);g2.gain.exponentialRampToValueAtTime(.0001,t+.64);o2.connect(f2);f2.connect(g2);g2.connect(SFXO());o2.start(t+.3);lf.start(t+.3);o2.stop(t+.66);lf.stop(t+.66);}
    return;}
  if(k==='fanshot'){   /* 0.12.608 (Kyle) Fan the Hammer: the palm slapping the hammer, then a brighter, snappier crack than his normal shot, a little higher each round */
    const i=(o&&o.i)||0,up=1+.04*i;
    {const n=Math.floor(AC.sampleRate*.04),b=AC.createBuffer(1,n,AC.sampleRate),c=b.getChannelData(0);for(let j=0;j<n;j++)c[j]=(Math.random()*2-1)*Math.pow(1-j/n,2);const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=900;f.Q.value=1.1;g.gain.value=.12;s.connect(f);f.connect(g);g.connect(SFXO());s.start(t);}
    const d=.2,n=Math.floor(AC.sampleRate*d),buf=AC.createBuffer(1,n,AC.sampleRate),ch=buf.getChannelData(0);for(let j=0;j<n;j++){const q=j/n;ch[j]=(Math.random()*2-1)*(q<.015?1:Math.pow(1-q,5)*.8);}
    const s=AC.createBufferSource(),hp=AC.createBiquadFilter(),lp=AC.createBiquadFilter(),g=AC.createGain();s.buffer=buf;s.playbackRate.value=up;hp.type='highpass';hp.frequency.value=420;lp.type='lowpass';lp.frequency.setValueAtTime(9000,t+.02);lp.frequency.exponentialRampToValueAtTime(1400,t+.18);
    g.gain.value=.17;s.connect(hp);hp.connect(lp);lp.connect(g);g.connect(SFXO());s.start(t+.02);
    tone(170*up,.12,'sine',.12,60);tone(3200*up,.025,'square',.025,1800);
    return;}
  if(k==='revolver'){   /* 0.12.520 (Kyle) Bub's revolver: a sharp crack, a heavy low boom with a short room tail, and the hammer's click */
    const d=.32,n=Math.floor(AC.sampleRate*d),buf=AC.createBuffer(1,n,AC.sampleRate),ch=buf.getChannelData(0);for(let i=0;i<n;i++){const q=i/n;ch[i]=(Math.random()*2-1)*(q<.02?1:Math.pow(1-q,4)*.7);}
    const s=AC.createBufferSource(),hp=AC.createBiquadFilter(),lp=AC.createBiquadFilter(),g=AC.createGain();s.buffer=buf;hp.type='highpass';hp.frequency.value=180;lp.type='lowpass';lp.frequency.setValueAtTime(5200,t);lp.frequency.exponentialRampToValueAtTime(700,t+.25);
    const vol=(o&&o.fan!=null)?.15:.2;g.gain.value=vol;s.connect(hp);hp.connect(lp);lp.connect(g);g.connect(SFXO());s.start(t);
    tone(120,.22,'sine',.22,38);tone(260,.05,'triangle',.06,110);
    {const c=AC.createOscillator(),cg=AC.createGain();c.type='square';c.frequency.value=2600;cg.gain.setValueAtTime(.018,t+.09);cg.gain.exponentialRampToValueAtTime(.0001,t+.11);c.connect(cg);cg.connect(SFXO());c.start(t+.09);c.stop(t+.12);}
    return;}
  if(k==='gun'||k==='biggun'){const big=k==='biggun',d=big?.45:.16,n=Math.floor(AC.sampleRate*d),buf=AC.createBuffer(1,n,AC.sampleRate),ch=buf.getChannelData(0);
    for(let i=0;i<n;i++)ch[i]=(Math.random()*2-1)*Math.pow(1-i/n,big?2.2:3.5);
    const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=buf;f.type='lowpass';f.frequency.value=big?2400:1800;g.gain.value=big?.55:.16;
    s.connect(f);f.connect(g);g.connect(SFXO());s.start(t);tone(big?90:140,big?.35:.12,'sine',big?.35:.09,big?32:60);if(big)tone(1400,.06,'square',.03,500);}
  if(k==='shriek'){const d=1.25,g=AC.createGain(),f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=1400;f.Q.value=1.2;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.265,t+.08);g.gain.setValueAtTime(.265,t+d*.7);   /* 0.12.201 (Kyle): ~17% quieter */g.gain.exponentialRampToValueAtTime(.001,t+d);   /* 0.12.175 the Screamer's shriek: two detuned saws wailing up and cracking, with a raspy noise layer */
    for(const det of [0,23]){const o=AC.createOscillator(),lfo=AC.createOscillator(),lg=AC.createGain();o.type='sawtooth';o.frequency.setValueAtTime(700+det,t);o.frequency.linearRampToValueAtTime(1500+det,t+.25);o.frequency.linearRampToValueAtTime(1250+det,t+.8);o.frequency.linearRampToValueAtTime(820+det,t+d);
      lfo.frequency.value=9+det/10;lg.gain.value=60;lfo.connect(lg);lg.connect(o.frequency);o.connect(f);lfo.start(t);o.start(t);o.stop(t+d);lfo.stop(t+d);}
    {const n=Math.floor(AC.sampleRate*d),b=AC.createBuffer(1,n,AC.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*.35;const s=AC.createBufferSource();s.buffer=b;s.connect(f);s.start(t);}
    f.connect(g);g.connect(SFXO());}
  if(k==='pin'){   /* 0.12.652 (Kyle): a trap tripping: a metallic pin pull (a scrape, then a bright ring) */
    {const d=.09,n=Math.floor(AC.sampleRate*d),b=AC.createBuffer(1,n,AC.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*(i/n);const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='highpass';f.frequency.value=3500;g.gain.value=.12;s.connect(f);f.connect(g);g.connect(SFXO());s.start(t);}
    for(const [fr,v,d] of [[2350,.07,.32],[3720,.04,.22],[5100,.02,.14]]){const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.setValueAtTime(fr,t+.08);o.frequency.exponentialRampToValueAtTime(fr*.97,t+.08+d);g.gain.setValueAtTime(0,t);g.gain.setValueAtTime(v,t+.08);g.gain.exponentialRampToValueAtTime(.0005,t+.08+d);o.connect(g);g.connect(SFXO());o.start(t);o.stop(t+.1+d);}}
  if(k==='blunder'){   /* 0.12.952 (Kyle: louder bang) Captain_Ryder's blunderbuss: the crack, a wide roar of shot, a cannon thump and a rolling tail */
    const nz=(d,p,ty,f0,f1,v,at)=>{const n=Math.floor(AC.sampleRate*d),b=AC.createBuffer(1,n,AC.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*Math.pow(1-i/n,p);const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type=ty;f.frequency.setValueAtTime(f0,t+at);f.frequency.exponentialRampToValueAtTime(f1,t+at+d);g.gain.value=v;s.connect(f);f.connect(g);g.connect(SFXO());s.start(t+at);};
    nz(.07,2,'highpass',1800,900,.28,0);nz(.55,2.6,'lowpass',4200,320,.62,0);nz(.9,2,'lowpass',700,160,.26,.12);tone(85,.4,'sine',.4,30);tone(170,.12,'triangle',.12,60);return;}
  if(k==='shotgun'){const d=.6,n=Math.floor(AC.sampleRate*d),buf=AC.createBuffer(1,n,AC.sampleRate),ch=buf.getChannelData(0);for(let i=0;i<n;i++)ch[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);   /* 0.12.158 one big loud shotgun blast */
    const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=buf;f.type='lowpass';f.frequency.setValueAtTime(5000,t);f.frequency.exponentialRampToValueAtTime(400,t+d);g.gain.value=.9;
    s.connect(f);f.connect(g);g.connect(SFXO());s.start(t);tone(70,.45,'sine',.55,28);tone(2200,.04,'square',.06,600);}
  if(k==='boom'){const d=1.1,n=Math.floor(AC.sampleRate*d),buf=AC.createBuffer(1,n,AC.sampleRate),ch=buf.getChannelData(0);for(let i=0;i<n;i++)ch[i]=(Math.random()*2-1)*Math.pow(1-i/n,1.6);
    const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=buf;f.type='lowpass';f.frequency.setValueAtTime(1600,t);f.frequency.exponentialRampToValueAtTime(220,t+d);g.gain.value=.7;
    s.connect(f);f.connect(g);g.connect(SFXO());s.start(t);tone(60,.8,'sine',.5,24);}
  if(k==='lazer'){const d=(o&&o.d)||1,out=AC.createGain(),lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2200;out.gain.setValueAtTime(.0001,t);out.gain.exponentialRampToValueAtTime(.09,t+.04);out.gain.setValueAtTime(.09,t+d-.08);out.gain.exponentialRampToValueAtTime(.0001,t+d);
    const am=AC.createGain();am.gain.value=.55;const lfo=AC.createOscillator();lfo.frequency.value=48;const lg=AC.createGain();lg.gain.value=.45;lfo.connect(lg);lg.connect(am.gain);   /* the bzzzz: two buzzy tones chopped 48 times a second */
    for(const [f,ty,v] of [[92,'sawtooth',.9],[184,'square',.35],[1240,'sine',.12]]){const os=AC.createOscillator(),g2=AC.createGain();os.type=ty;os.frequency.setValueAtTime(f,t);if(f>1000)os.frequency.exponentialRampToValueAtTime(820,t+d);g2.gain.value=v;os.connect(g2);g2.connect(am);os.start(t);os.stop(t+d);}
    am.connect(lp);lp.connect(out);out.connect(SFXO());lfo.start(t);lfo.stop(t+d);}
  if(k==='flame'){if(t-(sfx.lastFlame||0)<.3)return;sfx.lastFlame=t;const d=.55,n=Math.floor(AC.sampleRate*d),buf=AC.createBuffer(1,n,AC.sampleRate),ch=buf.getChannelData(0);let b=0;
    for(let i=0;i<n;i++){b=b*.82+(Math.random()*2-1)*.18;ch[i]=(b*2.2+(Math.random()*2-1)*.35)*Math.min(1,i/(AC.sampleRate*.04))*Math.pow(1-i/n,.7)*(.8+.2*Math.sin(i/AC.sampleRate*60));}   /* roaring, flickering rumble */
    const src=AC.createBufferSource(),bp=AC.createBiquadFilter(),lp2=AC.createBiquadFilter(),g2=AC.createGain();src.buffer=buf;bp.type='bandpass';bp.frequency.setValueAtTime(700,t);bp.frequency.linearRampToValueAtTime(1100,t+d);bp.Q.value=.6;lp2.type='lowpass';lp2.frequency.value=2600;g2.gain.value=.32;
    src.connect(bp);bp.connect(lp2);lp2.connect(g2);g2.connect(SFXO());src.start(t);tone(70,.45,'sine',.12,45);}
  if(k==='alarm'){const V=(o&&o.vol)||1,v=(o&&o.v)||0,g0=AC.createGain(),f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=2600;g0.gain.value=.075*V;f.connect(g0);g0.connect(SFXO());   /* 0.12.203 alarm variants: wee-woo, whoop, chirp */
    const os=AC.createOscillator();os.type=v===1?'sawtooth':'square';
    if(v===0){os.frequency.setValueAtTime(980,t);os.frequency.setValueAtTime(720,t+.42);}
    else if(v===1){os.frequency.setValueAtTime(520,t);os.frequency.exponentialRampToValueAtTime(1350,t+.85);}
    else{for(let i=0;i<6;i++)os.frequency.setValueAtTime(i%2?1500:1150,t+i*.12);}
    const ga=AC.createGain();ga.gain.setValueAtTime(0,t);ga.gain.linearRampToValueAtTime(1,t+.03);ga.gain.setValueAtTime(1,t+(v===2?.7:.8));ga.gain.linearRampToValueAtTime(0,t+(v===2?.74:.86));
    os.connect(ga);ga.connect(f);os.start(t);os.stop(t+.9);}
  if(k==='bell'){const d=1.1,gn=AC.createGain(),BV=(o&&o.vol)||1;gn.gain.setValueAtTime(0,t);for(let i=0;i<d*28;i++){const tt=t+i/28;gn.gain.setValueAtTime(.05*BV,tt);gn.gain.exponentialRampToValueAtTime(.004,tt+.03);}gn.gain.setValueAtTime(0,t+d);gn.connect(SFXO());
    for(const f of [2330,3110,4480]){const o=AC.createOscillator();o.type=f>4000?'sine':'square';o.frequency.value=f;const g2=AC.createGain();g2.gain.value=f>4000?.6:.35;o.connect(g2);g2.connect(gn);o.start(t);o.stop(t+d);}}
  if(k==='dash'){tone(240,.25,'sawtooth',.05,900);tone(1200,.2,'sine',.04,300);}
  if(k==='shout'){tone(160,.5,'sawtooth',.07,120);tone(240,.45,'square',.04,200);}
  if(k==='bow'){tone(320,.09,'triangle',.06,120);tone(900,.05,'sine',.03,400);}
  if(k==='heal'){[660,880,1320].forEach((f,i)=>{const o=AC.createOscillator(),gn=AC.createGain();o.type='sine';o.frequency.value=f;gn.gain.setValueAtTime(.035,t+i*.06);gn.gain.exponentialRampToValueAtTime(.0001,t+i*.06+.25);o.connect(gn);gn.connect(SFXO());o.start(t+i*.06);o.stop(t+i*.06+.26);});}
  if(k==='thorns'){tone(110,.35,'square',.06,50);tone(70,.4,'sawtooth',.05,40);}
  if(k==='wind'){const d=1.6,n=Math.floor(AC.sampleRate*d),buf=AC.createBuffer(1,n,AC.sampleRate),ch=buf.getChannelData(0);for(let i=0;i<n;i++)ch[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n);
    const s2=AC.createBufferSource(),f2=AC.createBiquadFilter(),g2=AC.createGain();s2.buffer=buf;f2.type='bandpass';f2.frequency.setValueAtTime(500,t);f2.frequency.linearRampToValueAtTime(1400,t+d);g2.gain.value=.25;s2.connect(f2);f2.connect(g2);g2.connect(SFXO());s2.start(t);}
  if(k==='camp'){tone(1800,.04,'square',.03,1200);setTimeout(()=>tone(220,.6,'triangle',.05,120),180);}
  if(k==='whoosh'){tone(300,.18,'sawtooth',.03,90);}
  if(k==='freeze'){const n=performance.now();if(n-(sfx.frzT||0)<150)return;sfx.frzT=n;tone(2400,.12,'sine',.03,1600);setTimeout(()=>tone(1900,.18,'triangle',.025,900),50);}   /* 0.12.818 COLD */
  if(k==='shatter'){const n=performance.now();if(n-(sfx.shT||0)<120)return;sfx.shT=n;for(let i=0;i<4;i++)setTimeout(()=>tone(2600+Math.random()*1800,.09,'square',.018,1400+Math.random()*900),i*35);tone(500,.15,'sawtooth',.03,120);}
  if(k==='boss')tone(70,1.2,'sawtooth',.08,40);if(k==='clear')tone(392,.5,'triangle',.07,784);if(k==='die')tone(220,.6,'sawtooth',.06,55);
}catch(e){}}
// ---------------------------------------------------------------- pixel font (3x5) for numbers + a few letters
const FONT={'0':'111101101101111','1':'010110010010111','2':'111001111100111','3':'111001111001111','4':'101101111001001','5':'111100111001111','6':'111100111101111','7':'111001010010010','8':'111101111101111','9':'111101111001111','+':'000010111010000',
  'm':'000111111101101','i':'010000010010010','s':'011100010001110','d':'001001111101111','o':'000111101101111','g':'111101111001110','e':'111101111100111','L':'100100100100111','V':'101101101101010',' ':'000000000000000','x':'000101010101000'};
let PMIR=0;   /* 0.12.918 PvP: 1 while the rival team (a mirrored game) is being drawn; text flips back so it reads right */
function ptext(ctx,s,x,y,col,sc){if(CBM)col=cbc(col);sc=sc||1;if(PMIR){ctx.save();ctx.translate(2*x,0);ctx.scale(-1,1);PMIR=0;try{ptext(ctx,s,x,y,col,sc);}finally{PMIR=1;ctx.restore();}return;}
  if([...s].some(ch=>!FONT[ch])){ctx.save();ctx.font=`${8*sc}px "Press Start 2P",monospace`;ctx.textAlign='center';ctx.textBaseline='top';ctx.fillStyle='#0c0810';ctx.fillText(s.toUpperCase(),Math.round(x)+1,Math.round(y)+1);ctx.fillStyle=col;ctx.fillText(s.toUpperCase(),Math.round(x),Math.round(y));ctx.restore();return;}const w=s.length*4*sc;let cx=Math.round(x-w/2);y=Math.round(y);
  for(const ch of s){const g=FONT[ch];if(g){ctx.fillStyle='#0c0810';for(let i=0;i<15;i++)if(g[i]==='1')ctx.fillRect(cx+(i%3)*sc+sc,y+Math.floor(i/3)*sc+sc,sc,sc);
    ctx.fillStyle=col;for(let i=0;i<15;i++)if(g[i]==='1')ctx.fillRect(cx+(i%3)*sc,y+Math.floor(i/3)*sc,sc,sc);}cx+=4*sc;}}
// ---------------------------------------------------------------- renderer
function spr(ctx,name,fr,x,y,flip,alpha,flash){const a=SP[name];if(!a)return;const [sx,sy,w,h,n]=a;fr=Math.max(0,Math.min(n-1,fr|0));const dw=w/RES,dh=h/RES;
  const X=Math.round(x*RES)/RES,Y=Math.round(y*RES)/RES;
  ctx.save();if(alpha!=null)ctx.globalAlpha=alpha;
  if(flip){ctx.translate(X+dw,Y);ctx.scale(-1,1);ctx.drawImage(IMG,sx+fr*w,sy,w,h,0,0,dw,dh);}
  else ctx.drawImage(IMG,sx+fr*w,sy,w,h,X,Y,dw,dh);
  if(flash>0){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.min(1,flash*6)*.7;if(flip)ctx.drawImage(IMG,sx+fr*w,sy,w,h,0,0,dw,dh);else ctx.drawImage(IMG,sx+fr*w,sy,w,h,X,Y,dw,dh);}
  ctx.restore();}
const FW=a=>a[2]/RES,FH=a=>a[3]/RES;
// new hand-picked unit sprites: one image per frame strip, drawn with the feet on the ground line
/* 0.12.394 (Kyle): a target 2+ lanes above (or flying, or a hero shooting up) -> the aim-up shot; 2+ lanes below (or down off a tower) -> aim-down */
function rTilt(h,U){const t=h.aimTilt||0;return (t>0&&U.rangedUp)||(t<0&&U.rangedDown)||U.ranged;}
function unitFrame(e,U){const A=e.animT>0&&U.atk?U.atk:U.walk;let fr;
  if(e.scrT>0&&U.scream){const T=e.E.scream.T,k=1-e.scrT/T,n=U.scream.n;return [U.scream,k<.3?Math.floor(k/.3*2):2+Math.floor(k*14)%(n-2)];}   /* 0.12.175 Screamer: rears back, then shrieks (last frames looping) */
  if(e.leapA&&U.jump){const v=e.leapA.t/e.leapA.dur;const J=v<.5?U.jump:U.fall;const arc=((e.E.leap&&e.E.leap.arc)||14)*(U.walk.pre||1);return [Object.assign({},J,{ay:U.walk.ay-Math.round(Math.sin(Math.PI*Math.min(1,v))*arc)}),Math.min(J.n-1,Math.floor((v<.5?v*2:(v-.5)*2)*J.n))];}   // leap arc
  if(A===U.atk){const dur=e.E.animAtk||.3;fr=Math.min(A.n-1,Math.floor((1-e.animT/dur)*A.n));return [A,fr];}
  if(U.idle&&e.moving===false)return [U.idle,Math.floor(e.walkT*6)%U.idle.n];
  return [A,Math.floor(e.walkT*(e.E.fps||7))%A.n];}
let GHOST_A=1;   /* 0.12.107: <1 while drawing the Shadow_Clone */
/* 0.12.301 (Kyle): real fire. Standing flames reuse the burst frames of the flamethrower sheet (crawl_flame.png) turned upright,
   each one on its own flicker phase, with a hot additive glow, rising embers and the pack's smoke drifting off the top. */
function fireTongue(ctx,x,y,h,ph,flip,alpha){const IM=XIMG.flame;if(!IM||!IM.complete||!IM.naturalWidth)return;const fi=5+Math.floor(ph*14)%5,s=h/250;
  ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.rotate(-Math.PI/2);ctx.scale(s,s*(flip?-1:1)*(.85+.15*Math.sin(ph*9)));ctx.globalAlpha=alpha==null?.95:alpha;
  ctx.drawImage(IM,fi*290,0,290,200,-30,-108,290,200);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=(alpha==null?.95:alpha)*.35;ctx.drawImage(IM,fi*290,0,290,200,-30,-108,290,200);ctx.restore();}
function embers(ctx,t,x,y,w,n,seed,rise){for(let k=0;k<n;k++){const q=((t*.7+k*.173+(seed||0)*.31)%1),ex=x+Math.sin(k*12.9898+(seed||0))*w+Math.sin(t*3+k)*2,ey=y-q*(rise||34);ctx.globalAlpha=1-q;ctx.fillStyle=q<.3?'#fff2a0':q<.65?'#ffb030':'#ff4a1a';ctx.fillRect(Math.round(ex),Math.round(ey),1,1);}ctx.globalAlpha=1;}
function fireGlow(ctx,x,y,r,a){ctx.save();ctx.globalCompositeOperation='lighter';const gr=ctx.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(255,150,40,${a})`);gr.addColorStop(1,'rgba(255,80,10,0)');ctx.fillStyle=gr;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore();}
/* 0.12.511 (Kyle) undead glow: heroes with the Undead role (allies only, never enemies) get a soft green aura.
   Each sheet's glow is baked once (a blurred green silhouette) and drawn behind the sprite, pulsing gently. */
let GLOW=0;const GLOWC=new Map();
function glowOf(IM,A,fr,R){R=Math.round(Math.max(2,Math.min(40,R)));const k=(A.img||'U')+':'+(A.x+fr*A.fw)+':'+A.y+':'+A.fw+':'+A.fh+':'+R;let G=GLOWC.get(k);if(G!==undefined)return G;G=null;
  try{const P=Math.ceil(R*1.8),w=A.fw+2*P,h=A.fh+2*P;
    const sil=document.createElement('canvas');sil.width=w;sil.height=h;const s=sil.getContext('2d');s.drawImage(IM,A.x+fr*A.fw,A.y,A.fw,A.fh,P,P,A.fw,A.fh);s.globalCompositeOperation='source-in';s.fillStyle='#5dff7a';s.fillRect(0,0,w,h);
    const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.shadowColor='#5dff7a';g.shadowOffsetX=w+50;g.shadowBlur=R;g.drawImage(sil,-w-50,0);g.shadowBlur=R*.4;g.drawImage(sil,-w-50,0);G={c,P};
  }catch(e){G=null;}if(GLOWC.size>3000)GLOWC.clear();GLOWC.set(k,G);return G;}
/* 0.12.666 (Kyle) KID MODE: the kids' own drawings replace monsters as they draw them. KIDART[type] = sheet in the same layout as the normal one. */
let KID_ON=false;const KIDART={bat:'kidbat'};function kidA(type,A){if(!KID_ON||!A||!KIDART[type])return A;const I=XIMG[KIDART[type]];if(!(I&&I.complete&&I.naturalWidth))return A;const D=KIDATL[type],row=Math.round(A.y/A.fh);return Object.assign({},A,{img:KIDART[type],fw:D.fw,fh:D.fh,ax:D.fw/2,ay:D.fh/2,x:0,y:row*D.fh,hr:D.hr,art:1,n:row===0?(D.n||A.n):A.n});}
const KIDATL={bat:{fw:216,fh:192,hr:3,n:6}};   /* 0.12.672: 6-frame flap (up, flip, flip, down, flip, flip) */   /* 0.12.670: the kid bat has its own bigger frames (wings swing out and down) at 3x detail */   /* 0.12.668: kid sheets are drawn at 3x detail and shrunk back to the normal size */
function drawUnit(ctx,A,fr,x,gy,sc,alpha,flash,rot,flip){if(A.hr)sc/=A.hr;const IM=A.img?XIMG[A.img]:UIMG;if(!IM||!IM.complete)return;if(GLOW&&!(alpha===0)){const Go=glowOf(IM,A,fr,9.6*ART_SCALE/.4191/HS/Math.max(1e-3,sc*(A.sx||1)));   /* same on-screen aura size whatever the sheet's scale */if(Go){const Gc=Go.c,P=Go.P,pul=.62+.28*Math.sin(performance.now()/380+x*.05);ctx.save();ctx.translate(Math.round(x*RES)/RES,Math.round(gy*RES)/RES);if(rot)ctx.rotate(rot);{const sx=sc*(A.sx||1);ctx.scale(flip?-sx:sx,sc);}ctx.globalAlpha=(alpha!=null?alpha:1)*GHOST_A*pul*GLOW;ctx.drawImage(Gc,-A.ax-P,-A.ay-1-P);ctx.restore();}}ctx.save();ctx.translate(Math.round(x*RES)/RES,Math.round(gy*RES)/RES);if(rot)ctx.rotate(rot);{const sx=sc*(A.sx||1);ctx.scale(flip?-sx:sx,sc);}if(alpha!=null)ctx.globalAlpha=alpha*GHOST_A;else if(GHOST_A<1)ctx.globalAlpha*=GHOST_A;
  if(A.art){ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';}const sx=A.x+fr*A.fw;ctx.drawImage(IM,sx,A.y,A.fw,A.fh,-A.ax,-A.ay-1,A.fw,A.fh);
  if(flash>0){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.min(1,flash*6)*.7;ctx.drawImage(IM,sx,A.y,A.fw,A.fh,-A.ax,-A.ay-1,A.fw,A.fh);}ctx.restore();}
/* 0.12.117 (Kyle): downtown street lamps are lit live. Each lamp has a kind and its own timing (seed), so along the
   two-screen loop some hum steadily, some stutter, one sputters on and off, one is dying, one is dead, and one hangs by its wire.
   The faulty ones throw sparks now and then: they fall, most burn out in the air, a few land and flicker out on the pavement. */
const LH=(n)=>{const v=Math.sin(n*12.9898+78.233)*43758.5453;return v-Math.floor(v);};
let LAMP_HALO=null;
function lampHalo(){if(LAMP_HALO)return LAMP_HALO;const c=document.createElement('canvas');c.width=60;c.height=80;const x=c.getContext('2d'),im=x.createImageData(60,80);
  for(let yy=0;yy<80;yy++)for(let xx=0;xx<60;xx++){const dx=xx-30,dy=yy-10,r=Math.hypot(dx,dy*(dy>0?.42:1.6)),a=Math.max(0,62-r*3.1);if(a>0){const i=(yy*60+xx)*4;im.data[i]=255;im.data[i+1]=186;im.data[i+2]=90;im.data[i+3]=a;}}
  x.putImageData(im,0,0);return LAMP_HALO=c;}
function lampLevel(k,t,sd){
  if(k==='dead'||k==='broken')return 0;
  if(k==='ok')return .94+.06*Math.sin(t*47+sd*9);
  if(k==='flicker'){const burst=((t*.21+sd)%1)<.3;if(!burst)return 1;const n=LH(Math.floor(t*17)+sd*977);return n<.4?0:n<.55?.35:1;}
  if(k==='sputter'){const P=7+sd*4,ph=((t+sd*20)%P)/P;if(ph>.42)return 0;const n=LH(Math.floor(t*11)+sd*311);return (ph<.04||n<.12)?(n<.5?0:.5):1;}
  if(k==='dying'){const n=LH(Math.floor(t*6)+sd*53);const surge=((t*.13+sd)%1)<.05;return surge?(LH(Math.floor(t*20))<.5?1:.2):(n<.15?.05:.32+.06*Math.sin(t*30));}
  return 1;}
function drawLamps(ctx,L,x0,y0,W,t){const s=L.w/L.r[2],gy=y0+L.ground*s;const H=lampHalo();
  for(const [ax,ay,k,sd] of L.lamps){const hx=x0+ax*s,hy=y0+ay*s;if(hx<-40||hx>W+40)continue;
    // spark events: a lamp shorts out every few seconds (not every period, so it never feels metronomic)
    let flash=0;const spk=k==='flicker'||k==='broken'||k==='sputter'||k==='dying';
    if(spk){const P=(k==='broken'?2.2:3.5)+sd*4,ofs=sd*7,e=Math.floor((t+ofs)/P),dt=t+ofs-e*P;
      if(LH(e*7.1+sd*13)<(k==='broken'?.75:.5)&&dt<2){if(dt<.1)flash=1-dt/.1;
        const N=4+Math.floor(LH(e+sd)*7),G=150*s/.75;
        for(let i=0;i<N;i++){const h1=LH(e*31+i*7+sd*100),h2=LH(e*17+i*3+sd*50),h3=LH(e*13+i*11+sd*70);
          const vx=(h1-.5)*40*s,vy=(-4-h2*22)*s,life=.12+h3*.9;
          const tl=(-vy+Math.sqrt(vy*vy+2*G*(gy-hy)))/G;   // when it would reach the pavement
          if(dt<Math.min(life,tl)){const px=hx+vx*dt,py=hy+vy*dt+.5*G*dt*dt,age=dt/Math.min(life,tl);
            ctx.globalAlpha=1-age*.5;ctx.fillStyle=age<.25?'#fffbe0':age<.6?'#ffd040':'#ff8a20';ctx.fillRect(px,py,1,1);
            ctx.globalAlpha=.4*(1-age);ctx.fillRect(px-vx*.02,py-(vy+G*dt)*.02,1,1);}
          else if(tl<=life&&dt<tl+.55){const px=hx+vx*tl,q=(dt-tl)/.55;   // landed: sputters on the ground, then goes out
            if(LH(Math.floor(dt*24)+i*5+e)>q*.9){ctx.globalAlpha=1-q;ctx.fillStyle=q<.3?'#ffd040':'#ff6a20';ctx.fillRect(px,gy-1,1,1);}}}
        ctx.globalAlpha=1;}}
    if(k==='broken'){if(flash>0){ctx.globalAlpha=flash*.8;ctx.fillStyle='#d8f0ff';ctx.fillRect(hx-1,hy-2,2,2);ctx.globalAlpha=flash*.35;ctx.drawImage(H,hx-12*s,hy-8*s,24*s,30*s);ctx.globalAlpha=1;}continue;}
    const b=Math.min(1,lampLevel(k,t,sd)+flash);if(b<=.02)continue;
    ctx.globalAlpha=b;ctx.drawImage(H,hx-29.5*s,hy-11*s,60*s,80*s);
    ctx.fillStyle='#ffd682';ctx.fillRect(hx-2.5*s,hy-1*s,6*s,2*s);ctx.fillStyle='#fff0c8';ctx.fillRect(hx-.5*s,hy+.5*s,2*s,1*s);ctx.globalAlpha=1;}}
/* 0.12.525 (Kyle) WEATHER visuals v2: heavier, angled rain with splashes, rolling fog, real snow, gusting wind.
   wxBack draws behind the fighters (ground mist, puddle shine), wxFront over them. Kept to plain rects/lines and a few gradients. */
const WXR=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x);};
function fogPuff(ctx,x,y,r,sy,a,c){ctx.save();ctx.translate(x,y);ctx.scale(1,sy);const gr=ctx.createRadialGradient(0,0,0,0,0,r);gr.addColorStop(0,`rgba(${c},${a.toFixed(3)})`);gr.addColorStop(.55,`rgba(${c},${(a*.5).toFixed(3)})`);gr.addColorStop(1,`rgba(${c},0)`);ctx.fillStyle=gr;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.restore();}
function wxBack(ctx,g,W){const k=g.wxK;if(!k||k==='clear')return;const t=g.t,G=g.G;ctx.save();
  if(k==='fog'){   // a low bed of mist hugging the road, drifting slowly
    const gr=ctx.createLinearGradient(0,G-46,0,G+14);gr.addColorStop(0,'rgba(190,200,210,0)');gr.addColorStop(.55,'rgba(190,200,210,.22)');gr.addColorStop(1,'rgba(190,200,210,.32)');ctx.fillStyle=gr;ctx.fillRect(0,G-46,W,60);
    for(let i=0;i<14;i++){const sp=6+WXR(i,1)*8,x=((WXR(i,2)*(W+200)-t*sp)%(W+200)+W+200)%(W+200)-100,y=G-6-WXR(i,3)*22;fogPuff(ctx,x,y,40+WXR(i,4)*50,.32,.18,'200,208,216');}}
  if(k==='rain'){ctx.fillStyle='rgba(150,170,210,.07)';ctx.fillRect(0,G-30,W,40);   // wet sheen on the road
    for(let i=0;i<10;i++){const x=(WXR(i,5)*W+ (i%2?1:-1)*Math.sin(t*.3+i)*6),y=G-22+WXR(i,6)*26,w=14+WXR(i,7)*26;ctx.fillStyle='rgba(170,190,230,.10)';ctx.beginPath();ctx.ellipse(x,y,w,1.6,0,0,7);ctx.fill();}}
  if(k==='cold'){ctx.fillStyle='rgba(225,235,250,.10)';ctx.fillRect(0,G-28,W,36);for(let i=0;i<40;i++){ctx.fillStyle='rgba(235,242,255,.35)';ctx.fillRect(WXR(i,8)*W,G-26+WXR(i,9)*30,2+WXR(i,10)*4,1);}}
  if(k==='bloodmoon'){for(let i=0;i<10;i++){const x=((WXR(i,11)*(W+200)-t*(5+i%3*3))%(W+200)+W+200)%(W+200)-100;fogPuff(ctx,x,G-4-WXR(i,12)*14,50+WXR(i,13)*40,.3,.14,'150,20,16');}}
  ctx.restore();}
function wxFront(ctx,g,W){const k=g.wxK;if(!k||k==='clear')return;const t=g.t,G=g.G,H=CFG.H;ctx.save();
  if(k==='fog'){ctx.fillStyle='rgba(170,182,196,.10)';ctx.fillRect(0,-200,W,H+400);}   // the whole stage sits in a misty haze (0.12.557 Kyle: ~30% thinner, same effect)
  if(k==='fog'&&g.fog){   // thick clouds rolling right to left: a dense billowing core (hides what's inside) with soft curling edges
    for(const b of g.fog){const ph0=t*.5+b.ph;
      for(let i=0;i<11;i++){const ph=ph0+i*1.7,px=b.x+(i-5)*b.w*.2+Math.sin(ph)*6,py=G-12-((i*5)%4)*8+Math.sin(ph*.7)*3,r=b.w*(.36+.2*WXR(i,b.ph*7|0))*(1+.1*Math.sin(ph*1.3));
        fogPuff(ctx,px,py,r,.62,(.30+.08*Math.sin(ph*.9))*b.d,'204,212,220');}
      fogPuff(ctx,b.x,G-16,b.w*.7,.6,.40*b.d,'214,220,228');   // the heart of the cloud
      for(let i=0;i<5;i++){const ph=ph0*1.3+i*2.3,px=b.x+b.w*(.55+.25*i/5)+Math.sin(ph)*8,py=G-30-i*6+Math.cos(ph)*4;fogPuff(ctx,px,py,b.w*.22,.5,.11*b.d,'214,220,228');}}   // wisps trailing off the back
    for(let i=0;i<6;i++){const x=((WXR(i,20)*(W+300)-t*(10+i*2))%(W+300)+W+300)%(W+300)-150,y=G-70-WXR(i,21)*30;ctx.strokeStyle='rgba(220,226,232,.07)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x+30,y-6,x+60,y+6,x+100,y-2);ctx.stroke();}}   // thin wisps up high
  if(k==='rain'){const SL=.42;   // heavy rain at an angle, two depths: far (thin, dim) and near (long, bright)
    ctx.lineCap='round';
    ctx.strokeStyle='rgba(160,182,226,.28)';ctx.lineWidth=.6;ctx.beginPath();for(let i=0;i<170;i++){const sp=520+WXR(i,1)*120,y=((WXR(i,2)*(H+60)+t*sp)%(H+60))-40,x=((WXR(i,3)*(W+120)-t*sp*SL)%(W+120)+W+120)%(W+120)-20,L=9;ctx.moveTo(x,y);ctx.lineTo(x-SL*L,y+L);}ctx.stroke();
    ctx.strokeStyle='rgba(200,216,245,.5)';ctx.lineWidth=1.1;ctx.beginPath();for(let i=0;i<70;i++){const sp=760+WXR(i,4)*160,y=((WXR(i,5)*(H+80)+t*sp)%(H+80))-60,x=((WXR(i,6)*(W+160)-t*sp*SL)%(W+160)+W+160)%(W+160)-20,L=16+WXR(i,7)*8;ctx.moveTo(x,y);ctx.lineTo(x-SL*L,y+L);}ctx.stroke();
    // splashes all over the road: a little crown that bursts up and a ripple ring
    for(let i=0;i<70;i++){const per=.38+WXR(i,8)*.3,ph=((t+WXR(i,9)*per)%per)/per,cyc=Math.floor((t+WXR(i,9)*per)/per),x=WXR(i,10+cyc%7)*W,y=G-24+WXR(i,17+cyc%5)*30;
      if(ph<.45){const q=ph/.45,a=(1-q)*.75;ctx.fillStyle=`rgba(215,228,250,${a.toFixed(2)})`;const h=3*Math.sin(Math.PI*q),sp=2+q*4;ctx.fillRect(x-sp,y-h,1,1);ctx.fillRect(x+sp,y-h,1,1);ctx.fillRect(x-sp*.4,y-h*1.6,1,1);ctx.fillRect(x+sp*.4,y-h*1.6,1,1);}
      {const a=(1-ph)*.35;ctx.strokeStyle=`rgba(190,208,240,${a.toFixed(2)})`;ctx.lineWidth=.6;ctx.beginPath();ctx.ellipse(x,y+.5,Math.max(0,1+ph*6),Math.max(0,.5+ph*1.6),0,0,7);ctx.stroke();}}
    ctx.fillStyle='rgba(16,24,44,.18)';ctx.fillRect(0,-200,W,H+400);
    if(g.flashT>0){ctx.fillStyle=`rgba(230,240,255,${(.6*g.flashT/.32).toFixed(3)})`;ctx.fillRect(0,-200,W,H+400);}
    if(g.bolt){const B=g.bolt,a=1-B.t/.35;ctx.lineCap='round';const zig=(x,y,yEnd,w,al)=>{ctx.strokeStyle=`rgba(235,245,255,${al.toFixed(2)})`;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);let n=0;
        while(y<yEnd){y+=9+((x*3+y)%8);x+=(((x*13+y*7)%17)-8);ctx.lineTo(x,y);if(w>1&&n++%3===1&&y<yEnd-30){const bx=x,by=y;ctx.stroke();zig(bx,by,by+25+((bx*7)%20),w*.5,al*.7);ctx.strokeStyle=`rgba(235,245,255,${al.toFixed(2)})`;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(bx,by);}}ctx.lineTo(B.x,Math.min(yEnd,B.gy-24));ctx.stroke();};
      zig(B.x+((B.x*7)%30)-15,-60,B.gy-26,2,a);ctx.globalCompositeOperation='lighter';glow(ctx,B.x,B.gy-20,22,'#bcd8ff',.4*a);}}
  if(k==='cold'){   // snow: three sizes, swaying as it falls, drifting with a light breeze
    for(let i=0;i<110;i++){const lay=i%3,sp=14+lay*12+WXR(i,1)*8,y=((WXR(i,2)*(H+40)+t*sp)%(H+40))-20,x=((WXR(i,3)*(W+40)+Math.sin(t*(.6+lay*.3)+i)*(6+lay*4)+t*(4+lay*3))%(W+40)+W+40)%(W+40)-20,sz=lay===2?2:lay===1?1.4:1;
      ctx.fillStyle=lay===2?'rgba(250,252,255,.9)':'rgba(235,242,255,.7)';ctx.fillRect(x,y,sz,sz);}
    ctx.fillStyle='rgba(150,190,240,.08)';ctx.fillRect(0,-200,W,H+400);}
  if(k==='wind'&&g.wind){const D=g.wind.dir,S=g.wind.str,gust=.6+.4*Math.sin(t*.8)+.25*Math.sin(t*2.3);   // gusts of streaks, tumbling leaves and dust
    ctx.lineCap='round';ctx.strokeStyle=`rgba(225,230,236,${(.14+.12*gust).toFixed(2)})`;ctx.lineWidth=.8;ctx.beginPath();
    for(let i=0;i<40;i++){const sp=(220+i%5*60)*S*(.7+.5*gust),x=(((WXR(i,1)*(W+200)+t*sp*D)%(W+200))+(W+200))%(W+200)-100,y=WXR(i,2)*(G+10)-20+Math.sin(t*2+i)*4,l=(14+i%4*10)*(.6+.6*gust);ctx.moveTo(x,y);ctx.quadraticCurveTo(x-D*l*.5,y-2,x-D*l,y+1);}ctx.stroke();
    for(let i=0;i<30;i++){const sp=(150+i%4*40)*S*(.7+.5*gust),x=(((WXR(i,3)*(W+80)+t*sp*D)%(W+80))+(W+80))%(W+80)-40,y=G-70+WXR(i,4)*80+Math.sin(t*3.2+i)*9,c=['#b06a2a','#7a4a1e','#d0962e','#5f7030','#8a3a1a'][i%5],r=t*6+i;
      ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.fillStyle=c;ctx.fillRect(-1.5,-.8,3,1.6);ctx.restore();}
    ctx.fillStyle='rgba(180,160,120,.06)';ctx.fillRect(0,G-40,W,50);}
  if(k==='bloodmoon'){ctx.fillStyle='rgba(120,8,6,.12)';ctx.fillRect(0,-200,W,H+400);for(let i=0;i<20;i++){const y=((WXR(i,1)*(G)-t*(6+i%3*4))%G+G)%G,x=WXR(i,2)*W+Math.sin(t+i)*5;ctx.fillStyle='rgba(255,70,40,.5)';ctx.fillRect(x,y,1,1);}}   // drifting embers
  if(k==='fullmoon'){ctx.fillStyle='rgba(140,160,220,.06)';ctx.fillRect(0,-200,W,H+400);}
  ctx.restore();}
function drawBG(ctx,g,W,oy){
  // layered parallax backdrops (Ansimuz packs): each layer scrolls at its own speed, the walking path at full speed
  const b=BGA[g.st.biome.id]||BGA.grave;const d=(g.pvp?g.cam:g.dist)+(g.bgD||0)+(g.demo?g.t*8:0);   /* 0.12.387: g.bgD = where the street starts this stage */
  // tall night sky above the (smaller) backdrop art: a gradient up to darker, with a few stars
  {const gr=ctx.createLinearGradient(0,-oy,0,(b.artTop||0)-oy+20);gr.addColorStop(0,b.top||b.fill);gr.addColorStop(1,b.fill);ctx.fillStyle=gr;ctx.fillRect(0,0,W,CFG.H);
   ctx.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<40;i++){const sx=((i*97+13)%W),sy=((i*53)%Math.max(8,(b.artTop||60)-6))-oy;if(sy>0&&(i+Math.floor(g.t*1.5))%7)ctx.fillRect(Math.round(sx-((d*.01)%W+W)%W+W)%W,sy,1,1);}}
  /* 0.12.526 (Kyle) Full Moon / Blood Moon: the moon takes the place of the backdrop's own painted moon (that layer is skipped tonight),
     drawn as a shaded sphere with soft craters, a smooth halo and thin clouds sliding across it */
  const moonNight=g.wxK==='fullmoon'||g.wxK==='bloodmoon',isMoonL=L=>L.once&&L.r[0]===872&&L.r[1]===1013;
  const drawMoon=()=>{const blood=g.wxK==='bloodmoon',ML=b.layers.find(isMoonL);const mx=ML?ML.once.x+ML.w/2:W*.7,my=ML?ML.y+ML.h*.5-oy:Math.max(16,(b.artTop||60)*.45)-oy,R=17;
    {const gr=ctx.createRadialGradient(mx,my,R*.9,mx,my,R*4.2);gr.addColorStop(0,blood?'rgba(255,50,24,.34)':'rgba(215,226,255,.26)');gr.addColorStop(.4,blood?'rgba(200,20,10,.12)':'rgba(170,190,240,.08)');gr.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(mx,my,R*4.2,0,7);ctx.fill();}
    {const gr=ctx.createRadialGradient(mx-R*.35,my-R*.35,R*.1,mx,my,R);gr.addColorStop(0,blood?'#ff7a54':'#fffbea');gr.addColorStop(.7,blood?'#c42a18':'#e6dfc4');gr.addColorStop(1,blood?'#6e0e08':'#b8b094');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(mx,my,R,0,7);ctx.fill();}
    ctx.save();ctx.beginPath();ctx.arc(mx,my,R,0,7);ctx.clip();
    for(const [dx,dy,r] of [[-6,-4,4.2],[5,5,3.2],[7,-7,2],[-2,9,2.4],[-10,5,1.8],[2,-1,1.4],[9,1,1.2]]){ctx.fillStyle=blood?'rgba(90,8,4,.45)':'rgba(150,142,112,.42)';ctx.beginPath();ctx.arc(mx+dx,my+dy,r,0,7);ctx.fill();ctx.fillStyle=blood?'rgba(255,140,110,.25)':'rgba(255,252,236,.35)';ctx.beginPath();ctx.arc(mx+dx+.6,my+dy+.6,r*.55,0,7);ctx.fill();}
    for(let i=0;i<2;i++){const cx=mx-30+((g.t*3+i*37)%70),cy=my-4+i*9;ctx.fillStyle=blood?'rgba(30,4,6,.5)':'rgba(10,22,36,.55)';ctx.beginPath();ctx.ellipse(cx,cy,14+i*4,1.6,0,0,7);ctx.fill();}   // thin clouds sliding across the face
    ctx.restore();};
  const hasML=b.layers.some(isMoonL);let li=0;
  for(const L of b.layers){if(moonNight&&(isMoonL(L)||(!hasML&&li===1))){drawMoon();if(isMoonL(L)){li++;continue;}}li++;   /* the moon goes where the painted one was: over the sky band, behind the tree line */const y=L.y-oy;const r=L.r;const BI=L.img?XIMG[L.img]:BGI;   /* 0.12.387: a layer can live in its own image */
    if(g.pvp&&b===BGA.grave&&L.tile===408){const k=L.w/L.r[2],half=L.r[2]/2,hw=half*k,cx=Math.round((506-g.cam)*RES)/RES;   /* 0.12.918 PvP: the cabin stands in the middle frame, plain woods lead up to it on both sides */
      for(let x=cx-Math.ceil((cx+hw)/hw)*hw;x<W;x+=hw){if(x+hw<0)continue;const cab=Math.abs(x-cx)<1;ctx.drawImage(BI,r[0]+(cab?0:half),r[1],half,r[3],Math.round(x*RES)/RES,y,hw+.5,L.h);}continue;}
    if(L.tile){const off=((d*L.sp)%L.tile+L.tile)%L.tile;for(let x=-off;x<W;x+=L.tile){ctx.drawImage(BI,r[0],r[1],r[2],r[3],Math.round(x*RES)/RES,y,L.w,L.h);if(L.lamps)drawLamps(ctx,L,Math.round(x*RES)/RES,y,W,g.t);}}
    else{const o=L.once;let x=o.x-d*L.sp;if(o.period){const P=o.period+L.w;x=((x%P)+P)%P-L.w;}if(x<W&&x+L.w>0)ctx.drawImage(BI,r[0],r[1],r[2],r[3],Math.round(x*RES)/RES,y,L.w,L.h);}}
}
/* 0.12.593 (Kyle) QUARANTINE ZONE street dressing: bodies, guns, shell casings, trash, debris and burning barrels lie on the road
   (they scroll with it; where each thing lies comes from a hash of its spot, so it's the same every time you pass), and a big
   see-through chain-link fence slides by in front of the bottom lanes. */
function qzH(n){const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);}
function qzBack(ctx,g,W){const IM=XIMG.qz,Q=ATLAS.qz;if(!IM||!IM.complete||!IM.naturalWidth||!Q)return;const d=g.dist+(g.bgD||0),C=46,i0=Math.floor(d/C)-1,i1=Math.floor((d+W)/C)+1;
  const kinds=['bodybag','soldier','hazsuit','civ','rifle','pistol','trash','debris','tire','cone','papers','helmet','gasmask','trash','debris','papers'];
  ctx.save();ctx.imageSmoothingEnabled=false;
  for(let i=i0;i<=i1;i++){const n=1+Math.floor(qzH(i)*3);for(let j=0;j<n;j++){const h=qzH(i*7.3+j*13.1),k=kinds[Math.floor(qzH(i*3.1+j*5.7)*kinds.length)],r=Q[k];if(!r)continue;
      const x=i*C+h*C-d,y=186+Math.floor(qzH(i*9.7+j)*28),fl=qzH(i+j*2.2)<.5;ctx.save();ctx.translate(Math.round(x),y);if(fl)ctx.scale(-1,1);ctx.drawImage(IM,r[0],r[1],r[2],r[3],-r[2]*.375,-r[3]*.75,r[2]*.75,r[3]*.75);ctx.restore();
      if(qzH(i*5.5+j)<.45)for(let c=0;c<5;c++){ctx.fillStyle=c%2?'#c8a040':'#e8c860';ctx.fillRect(Math.round(x+(qzH(i*c+j)-.5)*16),y-1+Math.round(qzH(c*3+i)*3),1,1);}}   // shell casings
    if(qzH(i*2.9)<.22){const x=i*C+C*.5-d,y=186+Math.floor(qzH(i*4.4)*6),r=Q.barrel;ctx.drawImage(IM,r[0],r[1],r[2],r[3],Math.round(x-r[2]*.375),y-r[3]*.75,r[2]*.75,r[3]*.75);   // a burning barrel
      fireTongue(ctx,x,y-9,22,g.t*.8+i,i%2,.9);ctx.globalCompositeOperation='lighter';glow(ctx,x,y-12,14,'#ff8a30',.12+.05*Math.sin(g.t*9+i));ctx.globalCompositeOperation='source-over';}}
  ctx.restore();}
function qzFront(ctx,g,W){const F=BGA.qz&&BGA.qz.fg;const IM=XIMG.bgqz;if(!F||!IM||!IM.complete||!IM.naturalWidth)return;const d=(g.dist+(g.bgD||0))*F.sp,P=F.period,y=CFG.H-F.h+4;
  ctx.save();ctx.imageSmoothingEnabled=false;ctx.globalAlpha=.85;let x=-(d%P);for(;x<W;x+=P)ctx.drawImage(IM,F.r[0],F.r[1],F.r[2],F.r[3],Math.round(x),y,F.w,F.h);ctx.restore();}
// projectiles: larger, readable shapes with a soft glow and a short trail
function glow(ctx,x,y,r,c,a){if(!(r>0))return;ctx.globalAlpha=Math.max(0,Math.min(1,a));ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.globalAlpha=1;}
/* 0.12.560 (Kyle) PROC FX renderer: projectiles, explosions, shockwaves, auras, chain lightning and status effects for gear procs. */
function pfxRnd(f,i){const v=Math.sin(f.seed*12.9898+i*78.233)*43758.5453;return v-Math.floor(v);}
/* 0.12.916 Grave_Mist: rolling green fog with a purple underglow, bony hands reaching up out of it and the odd ghost light */
function graveMist(ctx,g,Z,a,front){const P=Z.P,rx=P.r,ry=P.r*.34,t=g.t,H=i=>{const v=Math.sin(i*127.1+(Z.x0s||(Z.x0s=Math.random()*99))*7)*43758.5;return v-Math.floor(v);};ctx.save();
  if(!front){ctx.globalAlpha=a;fogPuff(ctx,Z.x,Z.gy,rx,.34,.5,'70,20,110');ctx.globalAlpha=.55*a;ctx.strokeStyle='#7dff6a';ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(Z.x,Z.gy,rx*(.96+.03*Math.sin(t*4)),ry,0,0,7);ctx.stroke();
    for(let i=0;i<6;i++){const q=(t*.55+H(i))%1,x=Z.x+(H(i+9)*2-1)*rx*.75,y=Z.gy+(H(i+19)*2-1)*ry*.6,h=Math.sin(q*3.14)*9;if(h<1)continue;ctx.globalAlpha=.9*a;ctx.fillStyle='#d8e8c0';ctx.fillRect(Math.round(x),Math.round(y-h),1.6,h);for(let f=0;f<3;f++)ctx.fillRect(Math.round(x)-1+f*1.4,Math.round(y-h-2-(f===1?1:0)+Math.sin(t*9+f+i)*.6),.8,2.4);}}   /* hands */
  else{for(let i=0;i<9;i++){const an=H(i)*6.28+t*(.25+.2*H(i+3))*(i%2?1:-1),d=.25+.6*H(i+5);ctx.globalAlpha=a;fogPuff(ctx,Z.x+Math.cos(an)*rx*d,Z.gy-4-5*H(i+7)+Math.sin(an)*ry*d+Math.sin(t*1.3+i)*1.5,15+10*H(i+2),.5,.62,i%3?'96,190,96':'120,70,170');}
    ctx.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const q=(t*.4+H(i+31))%1;ctx.globalAlpha=a*Math.sin(q*3.14)*.9;ctx.fillStyle=i%2?'#b8ffa0':'#c090ff';ctx.beginPath();ctx.arc(Z.x+(H(i+41)*2-1)*rx*.8+Math.sin(t*2+i)*3,Z.gy-2-q*24,.9,0,7);ctx.fill();}}
  ctx.restore();}
function drawPFX(ctx,g,f,G){const L=f.life||.6,k=Math.min(1,f.t/L),R=(i)=>pfxRnd(f,i);ctx.save();
  const add=()=>{ctx.globalCompositeOperation='lighter';};
  const ease=1-Math.pow(1-k,3);
  if(f.s==='proj'){const u=k,x=f.x0+(f.x1-f.x0)*u,y=f.y0+(f.y1-f.y0)*u-Math.sin(u*Math.PI)*(f.arc||0);
    for(let j=4;j>=1;j--){const v=Math.max(0,u-j*.05),tx=f.x0+(f.x1-f.x0)*v,ty=f.y0+(f.y1-f.y0)*v-Math.sin(v*Math.PI)*(f.arc||0);ctx.globalAlpha=.12*(5-j);
      ctx.fillStyle=f.p==='nade'?'#c8c0a8':f.c;ctx.fillRect(Math.round(tx)-(f.p==='tracer'?1:.5),Math.round(ty)-.5,f.p==='tracer'?2:1,1);}
    ctx.globalAlpha=1;ctx.translate(x,y);
    if(f.p==='nade'){ctx.rotate(g.t*14);ctx.fillStyle='#3a4a2a';ctx.fillRect(-1.5,-1.5,3,3);ctx.fillStyle='#6a7a52';ctx.fillRect(-1.5,-1.5,3,1);ctx.fillStyle='#8a8a8a';ctx.fillRect(-.5,-2.5,1,1);
      add();glow(ctx,0,-3,1.6+Math.random(),'#ffd060',.9);}
    else if(f.p==='axe'){ctx.scale(Math.sign(f.x1-f.x0)||1,1);ctx.rotate(g.t*18);const AX=XIMG.axe;if(AX&&AX.complete&&AX.naturalWidth){ctx.imageSmoothingEnabled=false;ctx.drawImage(AX,-4.5,-8.8,9,17.6);}}   /* 0.12.916 a bound Fireman's axe */
    else if(f.p==='bone'){ctx.rotate(g.t*20+f.seed);ctx.fillStyle='#ece4d0';ctx.fillRect(-2,-.4,4,.8);ctx.fillRect(-2.4,-.9,.8,1.8);ctx.fillRect(1.6,-.9,.8,1.8);}
    else if(f.p==='meteor'){add();for(let j=1;j<7;j++){glow(ctx,-(f.x1-f.x0)*.025*j,-(f.y1-f.y0)*.025*j,4-j*.45,j<3?'#ffd060':'#ff5010',.55-j*.07);}glow(ctx,0,0,4,'#ff7020',.8);ctx.globalCompositeOperation='source-over';ctx.fillStyle='#3a2418';ctx.fillRect(-2,-2,4,4);ctx.fillStyle='#ffb040';ctx.fillRect(-1,-1,2,1);}
    else if(f.p==='soul'){add();const w=Math.sin(g.t*30)*.8;glow(ctx,0,0,4,f.c,.3);ctx.fillStyle='#e8f0ff';ctx.globalAlpha=.9;ctx.fillRect(-2,-2,4,3);ctx.fillRect(-1.5,1,3,1);ctx.fillStyle='#202840';ctx.fillRect(-1.3,-1,1,1);ctx.fillRect(.4,-1,1,1);
      ctx.globalAlpha=.5;ctx.fillStyle=f.c;for(let j=1;j<5;j++)ctx.fillRect(-(f.x1-f.x0)*.03*j-1,-(f.y1-f.y0)*.03*j+w*j*.4,2,1);}
    else if(f.p==='tracer'){ctx.rotate(Math.atan2(f.y1-f.y0,f.x1-f.x0));add();ctx.fillStyle=f.c;ctx.fillRect(-5,-.5,6,1);glow(ctx,0,0,1.5,f.c,.6);}
    else{add();glow(ctx,0,0,3,f.c,.35);glow(ctx,0,0,1.6,'#ffffff',.9);}
    ctx.restore();return;}
  if(f.s==='boom'){const IM=XIMG.boom;const w=f.r*1.75;add();if(k<.25)glow(ctx,f.x,f.y-f.r*.6,f.r*(1.2-k*2),'#fff0b0',.7*(1-k*4));ctx.globalCompositeOperation='source-over';
    if(IM&&IM.complete&&IM.naturalWidth){const fr=Math.min(14,Math.floor(k*15));ctx.imageSmoothingEnabled=false;ctx.drawImage(IM,fr*128,0,128,131,Math.round(f.x-w/2),Math.round(f.y-w*.92),Math.round(w),Math.round(w*1.02));}
    else{glow(ctx,f.x,f.y-f.r*.5,f.r*(.5+k),'#ff8a20',.8*(1-k));}
    for(let i=0;i<10;i++){const a=-Math.PI*R(i),sp=f.r*(.6+R(i+20)*1.2),tt=f.t;const px=f.x+Math.cos(a)*sp*tt*2.2,py=f.y-4+Math.sin(a)*sp*tt*2.2+70*tt*tt;if(py>f.y+1)continue;
      ctx.globalAlpha=Math.max(0,1-k);ctx.fillStyle=f.gore?(typeof goreC==='function'?goreC(i%2?'#a01020':'#d06a70'):'#a01020'):(i%3?'#3a2a20':'#ffb040');ctx.fillRect(Math.round(px),Math.round(py),1,1);}
    ctx.restore();return;}
  if(f.s==='wave'){const r=4+(f.r-4)*ease,rx=r,ry=r*.32,dx=(f.dir||0)*r*.25;add();
    for(const [w,al] of [[3,.18],[1.6,.4],[.7,.95]]){ctx.globalAlpha=al*(1-k);ctx.strokeStyle=w<1?'#ffffff':f.c;ctx.lineWidth=w;ctx.beginPath();ctx.ellipse(f.x+dx,f.y-1,rx,ry,0,f.dir?(f.dir>0?-1.3:1.8):0,f.dir?(f.dir>0?1.3:4.4):7);ctx.stroke();}
    ctx.globalCompositeOperation='source-over';for(let i=0;i<8;i++){const a=R(i)*Math.PI*2;if(f.dir&&Math.cos(a)*f.dir<0)continue;const d=r*(.8+R(i+9)*.3);ctx.globalAlpha=.8*(1-k);ctx.fillStyle=f.c;
      ctx.fillRect(Math.round(f.x+Math.cos(a)*d),Math.round(f.y-1+Math.sin(a)*d*.32-Math.sin(k*3.14)*3*R(i+3)),1,1);}
    ctx.restore();return;}
  if(f.s==='chain'){add();const P=f.pts,n=P.length-1,step=Math.floor(g.t*20);
    for(let i=0;i<n;i++){const t0=i*.06;if(f.t<t0)break;const fade=Math.max(0,1-(f.t-t0)/(L-t0));const [ax,ay]=P[i],[bx,by]=P[i+1];
      const zz=(w,c,al,amp)=>{ctx.globalAlpha=al*fade;ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(ax,ay);const m=7;for(let j=1;j<m;j++){const u=j/m,o=(pfxRnd({seed:f.seed+step},i*10+j)-.5)*amp;ctx.lineTo(ax+(bx-ax)*u+o*.4,ay+(by-ay)*u+o);}ctx.lineTo(bx,by);ctx.stroke();};
      zz(3,'#2a7aff',.45,7);zz(1.4,f.c,.85,6);zz(.6,'#ffffff',1,6);
      {const u=.3+pfxRnd({seed:f.seed+step},i)*.4,sx=ax+(bx-ax)*u,sy=ay+(by-ay)*u;ctx.globalAlpha=.7*fade;ctx.strokeStyle=f.c;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx+6*(pfxRnd(f,i+40)-.5)*2,sy+5+3*pfxRnd(f,i+41));ctx.stroke();}
      glow(ctx,bx,by,3.5*fade+1,f.c,.5*fade);glow(ctx,bx,by,1.5,'#ffffff',fade);}
    ctx.restore();return;}
  if(f.s==='status'||f.s==='aura'||f.s==='motes'){const u=f.src;if(!u||(u.dead)||(u.key&&!u.alive)||(u.hp!=null&&u.hp<=0&&!u.key)){ctx.restore();return;}
    const x=u.key?g.heroX(u):u.x,gy=u.gy!=null?u.gy:G,top=gy-20,fade=Math.min(1,(L-f.t)*4,f.t*8);
    if(f.s==='motes'){add();for(let i=0;i<7;i++){const ph=(R(i)+f.t*1.3)%1,mx=x+(R(i+10)-.5)*12,my=gy-2-ph*22;ctx.globalAlpha=fade*(1-ph);ctx.fillStyle=f.c;
      if(f.plus){ctx.fillRect(Math.round(mx)-1,Math.round(my),3,1);ctx.fillRect(Math.round(mx),Math.round(my)-1,1,3);}else ctx.fillRect(Math.round(mx),Math.round(my),1,1);}
      glow(ctx,x,gy-10,9,f.c,.18*fade);ctx.restore();return;}
    if(f.s==='aura'){const st=f.st,pulse=.75+.25*Math.sin(g.t*10);add();
      ctx.globalAlpha=.35*fade*pulse;ctx.strokeStyle=f.c;ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(x,gy-1,9,2.6,0,0,7);ctx.stroke();glow(ctx,x,gy-1,6,f.c,.12*fade);
      if(st==='shield'||st==='mirror'){ctx.globalAlpha=(st==='mirror'?.8:.3)*fade*pulse;ctx.strokeStyle=f.c;ctx.beginPath();ctx.ellipse(x,gy-11,9,13,0,0,7);ctx.stroke();ctx.globalAlpha=.6*fade;ctx.strokeStyle='#ffffff';ctx.beginPath();ctx.ellipse(x,gy-11,8,12,0,-2.4+Math.sin(g.t*3)*.3,-1.6+Math.sin(g.t*3)*.3);ctx.stroke();glow(ctx,x,gy-11,10,f.c,.07*fade);}
      else if(st==='armor'){for(let i=0;i<4;i++){const a=g.t*3+i*1.57;ctx.globalAlpha=.7*fade*(.5+.5*Math.sin(a));ctx.fillStyle=f.c;ctx.fillRect(Math.round(x+Math.cos(a)*8)-1,Math.round(gy-11+Math.sin(a)*3)-2,2,4);}}
      else if(st==='block'){const fc=(u.face||1);ctx.globalAlpha=.8*fade*pulse;ctx.strokeStyle=f.c;ctx.beginPath();ctx.moveTo(x+fc*9,gy-20);ctx.lineTo(x+fc*12,gy-15);ctx.lineTo(x+fc*12,gy-7);ctx.lineTo(x+fc*9,gy-2);ctx.stroke();glow(ctx,x+fc*11,gy-11,4,f.c,.3*fade);}
      else if(st==='haste'||st==='move'){const fc=(u.face||1);for(let i=0;i<5;i++){const ph=(R(i)+f.t*3)%1,ly=gy-3-R(i+5)*18;ctx.globalAlpha=.7*fade*(1-ph);ctx.fillStyle=f.c;ctx.fillRect(Math.round(x-fc*(5+ph*14)),Math.round(ly),Math.round(3+R(i+7)*4),1);}}
      else{for(let i=0;i<6;i++){const ph=(R(i)+f.t*1.6)%1,mx=x+(R(i+10)-.5)*14,my=gy-ph*24;ctx.globalAlpha=fade*(1-ph)*.9;ctx.fillStyle=i%2?f.c:'#fff0c0';ctx.fillRect(Math.round(mx),Math.round(my),1,i%3?1:2);}}
      ctx.restore();return;}
    const st=f.st;
    if(st==='stun'){add();for(let i=0;i<3;i++){const a=g.t*7+i*2.09,sx=x+Math.cos(a)*6,sy=top-3+Math.sin(a)*1.8;ctx.globalAlpha=fade;ctx.fillStyle=f.c;ctx.fillRect(Math.round(sx)-1,Math.round(sy),3,1);ctx.fillRect(Math.round(sx),Math.round(sy)-1,1,3);glow(ctx,sx,sy,1.8,f.c,.4*fade);}}
    else if(st==='mark'){add();const r=5+Math.sin(g.t*8)*.6;ctx.globalAlpha=.9*fade;ctx.strokeStyle=f.c;ctx.lineWidth=.8;ctx.beginPath();ctx.arc(x,top-5,r,0,7);ctx.stroke();ctx.save();ctx.translate(x,top-5);ctx.rotate(g.t*2);for(let i=0;i<4;i++){ctx.rotate(1.5708);ctx.fillStyle=f.c;ctx.fillRect(r-1,-.5,3,1);}ctx.restore();glow(ctx,x,top-5,1.2,'#ffffff',fade);}
    else if(st==='root'){const gr=Math.min(1,f.t*6);for(let i=0;i<5;i++){const vx=x-6+i*3,h=(5+R(i)*7)*gr;ctx.globalAlpha=fade;ctx.strokeStyle=i%2?'#3a7a2a':f.c;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(vx,gy);ctx.quadraticCurveTo(vx+(i<2?3:-3),gy-h*.6,vx+(R(i+5)-.5)*4,gy-h);ctx.stroke();ctx.fillStyle='#8ad85a';ctx.fillRect(Math.round(vx+(R(i+5)-.5)*4),Math.round(gy-h),1,1);}}
    else if(st==='slow'){add();ctx.globalAlpha=.25*fade;glow(ctx,x,gy-11,9,f.c,.25*fade);for(let i=0;i<5;i++){const a=R(i)*6.28+g.t*.8,sx=x+Math.cos(a)*7,sy=gy-11+Math.sin(a)*9;ctx.globalAlpha=fade*.9;ctx.fillStyle=i%2?f.c:'#ffffff';ctx.fillRect(Math.round(sx),Math.round(sy)-1,1,3);ctx.fillRect(Math.round(sx)-1,Math.round(sy),3,1);}}
    else if(st==='burn'){const FX=XIMG.fxp;if(FX&&FX.complete&&FX.naturalWidth){ctx.imageSmoothingEnabled=false;for(let i=0;i<2;i++){const fr=Math.floor(g.t*12+i*3)%6,s=12-i*3;ctx.globalAlpha=fade*.95;ctx.drawImage(FX,fr*48,0,48,48,Math.round(x-s/2+(i?3:-2)),Math.round(gy-s-4-i*6),s,s);}}add();glow(ctx,x,gy-8,7,f.c,.2*fade);}
    else if(st==='poison'){for(let i=0;i<5;i++){const ph=(R(i)+f.t*.9)%1,bx=x+(R(i+6)-.5)*10,by=gy-6-ph*18;ctx.globalAlpha=fade*(1-ph);ctx.strokeStyle=f.c;ctx.lineWidth=.6;ctx.beginPath();ctx.arc(bx,by,.8+R(i+2),0,7);ctx.stroke();}add();glow(ctx,x,gy-8,7,f.c,.14*fade);}
    else if(st==='bleed'){for(let i=0;i<4;i++){const ph=(R(i)+f.t*1.4)%1,bx=x+(R(i+6)-.5)*8,by=gy-14+ph*14;ctx.globalAlpha=fade*(1-ph*.5);ctx.fillStyle=typeof goreC==='function'?goreC(f.c):f.c;ctx.fillRect(Math.round(bx),Math.round(by),1,ph<.8?2:1);}}
    else if(st==='pin'){const tilt=-.5*(u.kbDir||1);ctx.save();ctx.translate(x-2,gy-6);ctx.rotate(tilt);ctx.fillStyle='#8a6a3a';ctx.fillRect(-.5,-12,1,13);ctx.fillStyle='#e8e0d0';ctx.fillRect(-1.5,-13,3,2);ctx.restore();
      ctx.globalAlpha=.6*fade;ctx.fillStyle='#6a5a44';for(let i=0;i<4;i++)ctx.fillRect(Math.round(x-5+R(i)*10),Math.round(gy-1),1,1);}
    else if(st==='zapped'){add();for(let i=0;i<3;i++){const a=R(i+Math.floor(g.t*25))*6.28,r=4+R(i+3)*5;ctx.globalAlpha=fade;ctx.strokeStyle=f.c;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(x,gy-11);ctx.lineTo(x+Math.cos(a)*r,gy-11+Math.sin(a)*r);ctx.stroke();}glow(ctx,x,gy-11,6,f.c,.3*fade);}
    ctx.restore();return;}
  if(f.s==='burst'){for(let i=0;i<(f.n||8);i++){const a=-Math.PI*(.1+R(i)*.8),sp=18+R(i+30)*26,tt=f.t,px=f.x+Math.cos(a)*sp*tt,py=f.y+Math.sin(a)*sp*tt+60*tt*tt;if(py>f.gy)continue;
      ctx.globalAlpha=1-k;ctx.fillStyle=f.gore&&typeof goreC==='function'?goreC(f.c):f.c;if(f.bone){ctx.save();ctx.translate(px,py);ctx.rotate(tt*15+i);ctx.fillRect(-1.5,-.4,3,.8);ctx.restore();}else ctx.fillRect(Math.round(px),Math.round(py),1,1);}
    add();glow(ctx,f.x,f.y,5*(1-k),f.c,.4*(1-k));ctx.restore();return;}
  if(f.s==='streak'){add();const u=Math.min(1,k*2.5),x=f.x+(f.x1-f.x)*u,y=f.y+(f.y1-f.y)*u;ctx.globalAlpha=1-k;ctx.strokeStyle=f.c;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(f.x+(f.x1-f.x)*Math.max(0,u-.5),f.y+(f.y1-f.y)*Math.max(0,u-.5));ctx.lineTo(x,y);ctx.stroke();glow(ctx,x,y,2.5,f.c,.6*(1-k));ctx.restore();return;}
  if(f.s==='slash2'){add();const d=f.dir||1;for(const [w,c,al] of [[2.2,f.c,.4],[.8,'#ffffff',1]]){ctx.globalAlpha=al*(1-k);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.arc(f.x-d*4,f.y,9,d>0?-1.1+k*.4:Math.PI-.4-k*.4,d>0?.6+k*.4:Math.PI+1.1+k*.4);ctx.stroke();}ctx.restore();return;}
  if(f.s==='fanflash'){add();const d=f.dir||1,a=1-k;glow(ctx,f.x,f.y,3.2*a+1.2,'#ffb030',.65*a);glow(ctx,f.x,f.y,1.6*a+.8,'#fffbe0',a);   /* 0.12.608 Fan the Hammer: a big white-hot star with a flame tongue forward */
    ctx.globalAlpha=a;ctx.fillStyle='#ffffff';ctx.beginPath();ctx.moveTo(f.x,f.y-.7);ctx.lineTo(f.x+d*(4+3*a),f.y);ctx.lineTo(f.x,f.y+.7);ctx.fill();
    ctx.fillStyle='#ffe070';for(const q of [-1,1]){ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x+d*2,f.y+q*2.6*a);ctx.lineTo(f.x+d*.8,f.y);ctx.fill();}ctx.restore();return;}
  if(f.s==='flash'){add();glow(ctx,f.x,f.y,4*(1-k)+1,f.c,.8*(1-k));glow(ctx,f.x,f.y,1.5,'#ffffff',1-k);ctx.restore();return;}
  if(f.s==='bloom'){add();for(let i=0;i<10;i++){const a=i*.628+f.t*2,r=f.r*ease;ctx.globalAlpha=1-k;ctx.fillStyle=i%2?f.c:'#ffffff';ctx.fillRect(Math.round(f.x+Math.cos(a)*r),Math.round(f.y-2+Math.sin(a)*r*.3),2,1);}glow(ctx,f.x,f.y-4,10*(1-k)+2,f.c,.25*(1-k));ctx.restore();return;}
  if(f.s==='coins'){for(let i=0;i<6;i++){const a=-Math.PI*(.2+R(i)*.6),sp=24+R(i+9)*20,tt=f.t,px=f.x+Math.cos(a)*sp*tt,py=Math.min(f.gy-1,f.y+Math.sin(a)*sp*tt+90*tt*tt);ctx.globalAlpha=1-k*.6;ctx.fillStyle=Math.floor(g.t*12+i)%2?'#ffd23f':'#fff0a0';ctx.fillRect(Math.round(px),Math.round(py),Math.floor(g.t*12+i)%3?2:1,2);}ctx.restore();return;}
  if(f.s==='breath'){const u=f.src;if(!u||!u.alive){ctx.restore();return;}const x=g.heroX(u)+f.dir*7,y=(u.gy||G)-13,FX=XIMG.fxp,fade=Math.min(1,(L-f.t)*5);
    for(let i=0;i<16;i++){const ph=(R(i)+f.t*2.4)%1;if(ph>k*2.2)continue;const d=ph*60,sp=(R(i+20)-.5)*d*.45,px=x+f.dir*d,py=y+sp+ph*ph*8,sz=3+ph*10;ctx.globalAlpha=fade*(1-ph*.7);
      if(FX&&FX.complete&&FX.naturalWidth){ctx.imageSmoothingEnabled=false;ctx.drawImage(FX,(Math.floor(g.t*14+i)%6)*48,0,48,48,Math.round(px-sz/2),Math.round(py-sz*.7),Math.round(sz),Math.round(sz));}else{ctx.fillStyle=f.c;ctx.fillRect(px,py,2,2);}}
    add();glow(ctx,x+f.dir*24,y+2,16,f.c,.18*fade);glow(ctx,x,y,3,'#fff0b0',.6*fade);ctx.restore();return;}
  if(f.s==='nova'){const r=f.r*ease;add();ctx.globalAlpha=(1-k);for(const [w,c,al] of [[3,f.c,.3],[1,'#ffffff',.9]]){ctx.globalAlpha=al*(1-k);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.ellipse(f.x,f.y-2,r,r*.35,0,0,7);ctx.stroke();}
    ctx.globalCompositeOperation='source-over';for(let i=0;i<14;i++){const a=i*.449+R(i)*.3,rr=r*(.85+R(i+3)*.25),px=f.x+Math.cos(a)*rr,py=f.y-2+Math.sin(a)*rr*.35;ctx.globalAlpha=1-k;ctx.fillStyle=i%2?'#ffffff':f.c;ctx.fillRect(Math.round(px),Math.round(py)-2,1,3+Math.round(R(i+7)*3));}
    add();glow(ctx,f.x,f.y-6,10*(1-k),f.c,.35*(1-k));ctx.restore();return;}
  if(f.s==='spike'){const up=f.t<.1?f.t/.1:f.t>L-.2?Math.max(0,(L-f.t)/.2):1;for(let i=0;i<3;i++){const sx=f.x-3+i*3+(R(i)-.5)*2,h=(7+R(i+4)*7)*up*(i===1?1.3:1);ctx.fillStyle='#e8e0cc';ctx.beginPath();ctx.moveTo(sx-1.5,f.y);ctx.lineTo(sx+(R(i+8)-.5)*2,f.y-h);ctx.lineTo(sx+1.5,f.y);ctx.fill();
      ctx.fillStyle='#a89c84';ctx.fillRect(Math.round(sx),Math.round(f.y-h*.5),1,Math.round(h*.5));}ctx.globalAlpha=up*.7;ctx.fillStyle='#6a5a44';for(let i=0;i<5;i++)ctx.fillRect(Math.round(f.x-6+R(i+12)*12),Math.round(f.y-1-R(i+15)*3*up),1,1);ctx.restore();return;}
  if(f.s==='cyclone'){const cx=f.x0+f.dir*62*f.t,fade=Math.min(1,f.t*6,(L-f.t)*4);for(let j=0;j<7;j++){const yy=f.y-2-j*3.4,rw=3+j*1.4,ph=g.t*18+j*.9;ctx.globalAlpha=fade*(.35+.08*j);ctx.strokeStyle=j%2?f.c:'#ffffff';ctx.lineWidth=.8;
      ctx.beginPath();ctx.ellipse(cx+Math.sin(ph*.3)*1.5*j*.3,yy,rw,rw*.28,0,ph%6.28,ph%6.28+4.2);ctx.stroke();}
    ctx.fillStyle='#8a7a5a';for(let i=0;i<6;i++){const a=g.t*12+i*1.05,rr=4+i*1.6;ctx.globalAlpha=fade*.8;ctx.fillRect(Math.round(cx+Math.cos(a)*rr),Math.round(f.y-3-i*3+Math.sin(a)*1.2),1,1);}ctx.restore();return;}
  if(f.s==='pillar'){add();const fade=f.t<.08?f.t/.08:Math.max(0,1-(f.t-.08)/(L-.08)),w=4+6*(1-k);ctx.globalAlpha=.35*fade;ctx.fillStyle=f.c;ctx.fillRect(Math.round(f.x-w),0,Math.round(w*2),Math.round(f.y));ctx.globalAlpha=.9*fade;ctx.fillStyle='#ffffff';ctx.fillRect(Math.round(f.x-1),0,2,Math.round(f.y));
    glow(ctx,f.x,f.y-3,10*fade,f.c,.4*fade);for(let i=0;i<8;i++){const ph=(R(i)+f.t*2)%1;ctx.globalAlpha=fade*(1-ph);ctx.fillStyle=f.c;ctx.fillRect(Math.round(f.x+(R(i+3)-.5)*14),Math.round(f.y-ph*30),1,2);}ctx.restore();return;}
  if(f.s==='thunder'){add();const fade=Math.max(0,1-k),fl=Math.floor(f.t*30)%2?1:.6;let px=f.x+(R(1)-.5)*20,py=0;ctx.lineCap='round';
    for(const [w,c,al] of [[3,'#5a8aff',.4],[1.2,f.c,.9],[.5,'#ffffff',1]]){let x0=px,y0=0;ctx.globalAlpha=al*fade*fl;ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x0,y0);for(let i=1;i<=9;i++){const u=i/9,nx=(i<9?f.x+(px-f.x)*(1-u)+(R(i+30)-.5)*9:f.x),ny=f.y*u;ctx.lineTo(nx,ny);}ctx.stroke();}
    glow(ctx,f.x,f.y-2,8*fade,f.c,.5*fade);ctx.restore();return;}
  if(f.s==='acid'||f.s==='sanct'||f.s==='scorch'){const fade=Math.min(1,f.t*5,(L-f.t)*2),r=f.s==='sanct'?30:f.s==='acid'?14:18;
    if(f.s==='scorch'){ctx.globalAlpha=.5*fade;ctx.fillStyle='#1a1410';ctx.beginPath();ctx.ellipse(f.x,f.y-.5,r,r*.25,0,0,7);ctx.fill();ctx.restore();return;}
    ctx.globalAlpha=(f.s==='acid'?.45:.22)*fade;ctx.fillStyle=f.c;ctx.beginPath();ctx.ellipse(f.x,f.y-.5,r,r*.28,0,0,7);ctx.fill();add();ctx.globalAlpha=.6*fade;ctx.strokeStyle=f.c;ctx.lineWidth=.7;ctx.beginPath();ctx.ellipse(f.x,f.y-.5,r,r*.28,0,0,7);ctx.stroke();
    for(let i=0;i<(f.s==='acid'?6:9);i++){const ph=(R(i)+f.t*(f.s==='acid'?1.3:.7))%1,bx=f.x+(R(i+5)-.5)*r*1.6,by=f.y-1-ph*(f.s==='acid'?4:20);ctx.globalAlpha=fade*(1-ph);ctx.fillStyle=f.s==='acid'?'#d8ff9a':(i%2?f.c:'#ffffff');
      if(f.s==='acid'){ctx.strokeStyle='#d8ff9a';ctx.beginPath();ctx.arc(bx,by,.6+ph,0,7);ctx.stroke();}else ctx.fillRect(Math.round(bx),Math.round(by),1,2);}ctx.restore();return;}
  if(f.s==='keg'){const u=Math.min(1,k*1.15),x=f.x0+(f.x1-f.x0)*u,y=f.gy-4,bounce=Math.abs(Math.sin(u*Math.PI*3))*2;ctx.translate(x,y-bounce);ctx.rotate(u*Math.PI*6*Math.sign(f.x1-f.x0||1));
    ctx.fillStyle='#120c0a';ctx.fillRect(-4,-5,8,10);ctx.fillRect(-5,-4,10,8);   /* black outline */
    ctx.fillStyle='#5a3424';ctx.fillRect(-4,-4,8,8);ctx.fillStyle='#7a4a32';ctx.fillRect(-3,-4,2,8);ctx.fillRect(1,-4,1,8);ctx.fillStyle='#9a6444';ctx.fillRect(-4,-1,8,2);   /* staves + bulge highlight */
    ctx.fillStyle='#3a2418';ctx.fillRect(-1,-4,1,8);ctx.fillRect(2,-4,1,8);ctx.fillStyle='#9aa0a8';ctx.fillRect(-4,-3,8,1);ctx.fillRect(-4,2,8,1);ctx.fillStyle='#d0d4da';ctx.fillRect(-3,-3,2,1);ctx.fillRect(-3,2,2,1);ctx.restore();   /* iron bands */
    if(k>.85){ctx.save();ctx.globalCompositeOperation='lighter';glow(ctx,f.x1,f.gy-6,4+Math.random()*2,'#ff9a30',.6);ctx.restore();}return;}   /* 0.12.568 Powder_Keg rolling in */
  if(f.s==='casing'){const tt=f.t,px=f.x+(f.dir||-1)*22*tt,py=Math.min(f.gy-1,f.y-16*tt+80*tt*tt);ctx.translate(px,py);ctx.rotate(tt*25);ctx.fillStyle='#d8a838';ctx.fillRect(-1,-.5,2,1);ctx.restore();return;}
  ctx.restore();}
function drawProj(ctx,p,x,y,c,t){const k=p.kind;
  if(k==='shard'||k==='frost'){glow(ctx,x,y,6,c,.18);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x+5,y);ctx.lineTo(x,y-3);ctx.lineTo(x-6,y);ctx.lineTo(x,y+3);ctx.fill();ctx.fillStyle='#ffffff';ctx.fillRect(x,y-1,3,1);return;}
  if(k==='plasma'){glow(ctx,x,y,6,c,.2);ctx.fillStyle=c;ctx.fillRect(x-6,y-2,9,4);ctx.fillStyle='#e8ffff';ctx.fillRect(x-3,y-1,6,2);return;}
  if(k==='shell'){ctx.fillStyle='#2a2a30';ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();ctx.fillStyle=(Math.floor(t*20)%2)?'#ffd23f':'#ff7a1a';ctx.fillRect(x-4,y-3,2,2);return;}
  if(k==='fire'){for(let i=0;i<3;i++)glow(ctx,x-i*4,y+(i%2),4-i,i?'#ff5a1a':'#ffb040',.7-i*.2);ctx.fillStyle='#fff4b0';ctx.fillRect(x-1,y-1,2,2);return;}
  if(k==='wisp'){glow(ctx,x,y,5,c,.25);ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();ctx.fillRect(x-7,y-1+Math.round(Math.sin(t*12)),5,2);ctx.fillStyle='#0c1a10';ctx.fillRect(x,y-1,1,1);ctx.fillRect(x+2,y-1,1,1);return;}
  if(k==='zap'){glow(ctx,x,y,6,c,.22);ctx.strokeStyle='#e8ffff';ctx.beginPath();ctx.moveTo(x-7,y);ctx.lineTo(x-4,y-2);ctx.lineTo(x-1,y+1);ctx.lineTo(x+3,y-1);ctx.stroke();ctx.fillStyle=c;ctx.fillRect(x+2,y-2,3,3);return;}
  // orbs: bolt, orb, blood, skull, hex and anything else
  glow(ctx,x,y,7,c,.16);glow(ctx,x-4,y,3,c,.35);ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,3.2,0,7);ctx.fill();ctx.fillStyle='#ffffff';ctx.fillRect(x-1,y-1,2,2);
}
function shadow(ctx,x,y,w){ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(Math.round(x),Math.round(y),w,2.5,0,0,7);ctx.fill();}

const HS=UNIT_SCALE;   // units, effects and projectiles are drawn at half size so the world reads bigger
/* 0.12.839 (Kyle) Mind_Worm art: a small, nasty purple gut parasite, ringed like a sand worm, with a round mouth full of teeth.
   Drawn in ruler units (the caller scales). lift = height off the ground; curl>0 = tumbling through the air. */
function drawWorm(ctx,g,e,G,lift,curl){const b=e.big||1,f=e.face||-1,mv=e.moving||e.leapA,t=g.t*(mv?10:4)+(e.phase||0),y0=G-(lift||0),N=9,P=[];
  if(!curl){ctx.save();ctx.globalAlpha=.3;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(e.x,G,9*b,2*b,0,0,7);ctx.fill();ctx.restore();}
  for(let i=0;i<N;i++){const u=i/(N-1);let px,py;
    if(curl){const a=curl*3+u*4.6;px=e.x+Math.cos(a)*(6-3.5*u)*b;py=y0-6*b+Math.sin(a)*(6-3.5*u)*b;}
    else{px=e.x+f*(8-u*18)*b;py=y0-3*b-Math.max(0,Math.sin(t-u*5.5))*3*b*(1-.35*u)-(u<.25?(1-u*4)*1.5*b:0);}
    P.push([px,py,(3.4-1.9*u)*b]);}
  const fl=e.hitFlash>0;ctx.save();ctx.shadowColor='rgba(170,60,255,.55)';ctx.shadowBlur=4;
  for(let i=N-1;i>=0;i--){const [x,y,r]=P[i];ctx.fillStyle='#22081f';ctx.beginPath();ctx.arc(x,y,r+.9,0,7);ctx.fill();}
  ctx.shadowBlur=0;
  for(let i=N-1;i>=0;i--){const [x,y,r]=P[i];ctx.fillStyle=fl?'#f4e4ff':i%2?'#6a2388':'#7d2fa0';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
    ctx.fillStyle=fl?'#fff':'rgba(200,140,235,.55)';ctx.beginPath();ctx.arc(x-.3*r,y-.45*r,r*.38,0,7);ctx.fill();   // wet sheen
    ctx.strokeStyle='#4a1260';ctx.lineWidth=.7;ctx.beginPath();ctx.arc(x,y,r*.92,Math.PI*.55,Math.PI*1.45);ctx.stroke();   // ring folds
    if(i%3===1){ctx.fillStyle='#c25aa0';ctx.beginPath();ctx.arc(x+.2*r,y+.55*r,r*.28,0,7);ctx.fill();}}   // raw pink blisters
  const [hx,hy,hr]=P[0],mx=hx+(curl?0:f*hr*.55),r=hr*1.05;
  ctx.fillStyle='#2a0618';ctx.beginPath();ctx.ellipse(mx,hy,r*.75,r,0,0,7);ctx.fill();   // round sand-worm mouth
  ctx.fillStyle='#b8203e';ctx.beginPath();ctx.ellipse(mx,hy,r*.42,r*.6,0,0,7);ctx.fill();
  ctx.fillStyle='#efe2c4';for(let k=0;k<8;k++){const a=k/8*Math.PI*2+(mv?Math.sin(t*2)*.2:0),cx=mx+Math.cos(a)*r*.62,cy=hy+Math.sin(a)*r*.85;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*r*.25,cy+Math.sin(a)*r*.3);ctx.lineTo(cx-Math.cos(a)*r*.3+Math.sin(a)*.5,cy-Math.sin(a)*r*.35);ctx.lineTo(cx-Math.cos(a)*r*.3-Math.sin(a)*.5,cy-Math.sin(a)*r*.35+.6);ctx.fill();}   // teeth around the rim
  ctx.fillStyle='rgba(150,230,90,.8)';const dr=(g.t*1.7+(e.phase||0))%1;ctx.beginPath();ctx.arc(mx+f*.5,hy+r+dr*3,.6,0,7);ctx.fill();   // a drip of slime
  ctx.restore();}
/* the worm wrapped over a mind-controlled hero's head, a purple haze around him */
function mcOver(ctx,g,h,G){const x=g.heroX?g.heroX(h):h.x,p=.5+.5*Math.sin(g.t*8);ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.22+.18*p;ctx.fillStyle='#9a30ff';ctx.beginPath();ctx.ellipse(x,G-22,15,27,0,0,7);ctx.fill();ctx.restore();
  ctx.save();ctx.translate(x,G-44);ctx.rotate(Math.sin(g.t*6)*.2);ctx.scale(.7,.7);drawWorm(ctx,g,{x:0,face:-(h.face||1),big:1,phase:g.t*3,moving:1},0,0,0);ctx.restore();
  ctx.save();ctx.fillStyle='#d090ff';ctx.globalAlpha=.9;for(const s of [-1,1]){ctx.beginPath();ctx.arc(x+s*2.2+(h.face||1)*2,G-39,1.1,0,7);ctx.fill();}ctx.restore();}   // glowing eyes
function shrinkAt(ctx,x,y,s){ctx.translate(x,y);ctx.scale(s,s);ctx.translate(-x,-y);}
// 0.11 unit status plate: framed health bar (a tick every 10 HP), energy bar under it, and status pips above it
const PIPS=[['kitHits','#c8d0dc','shield'],['hunger','#ff9a40','food'],['thirst','#5ab8ff','drip'],['poulticeT','#9ae08a','drop'],['rageT','#ff3a2a','up'],['cozyT','#ffb040','up'],['poisonT','#6aff4a','rain'],['shoutT','#ff7a1a','up'],['bleedT','#d01830','drop'],['burnT','#ff8a1f','flame'],['slow','#9ae6ff','snow'],['stun','#ffffff','star'],['shield','#7fd8ff','shield'],['buffT','#ffd23f','up']];
function pip(ctx,x,y,c,k){ctx.fillStyle='#120a14';ctx.fillRect(x-1,y-1,5,5);ctx.fillStyle=c;
  if(k==='food'){ctx.fillRect(x,y,3,1);ctx.fillRect(x+1,y+1,1,2);ctx.fillStyle='#ffd8a0';ctx.fillRect(x,y,1,1);}   // 0.12.72 hunger: a little drumstick
  else if(k==='drip'){ctx.fillRect(x+1,y,1,1);ctx.fillRect(x,y+1,3,1);ctx.fillRect(x+1,y+2,1,1);ctx.fillStyle='#ff6a4a';ctx.fillRect(x+2,y+2,1,1);}   // thirst: a drop with a red fleck
  else if(k==='rain'){ctx.fillRect(x+1,y-1,1,2);ctx.fillRect(x,y+1,3,2);ctx.fillStyle='#d8ffd0';ctx.fillRect(x,y+1,1,1);}   // 0.12.70: poison = a little green raindrop
  else if(k==='drop'){ctx.fillRect(x+1,y,1,1);ctx.fillRect(x,y+1,3,2);}else if(k==='flame'){ctx.fillRect(x+1,y,1,1);ctx.fillRect(x,y+1,3,1);ctx.fillRect(x+1,y+2,1,1);}
  else if(k==='snow'){ctx.fillRect(x+1,y,1,3);ctx.fillRect(x,y+1,3,1);}else if(k==='star'){ctx.fillRect(x,y,1,1);ctx.fillRect(x+2,y,1,1);ctx.fillRect(x+1,y+1,1,1);ctx.fillRect(x,y+2,1,1);ctx.fillRect(x+2,y+2,1,1);}
  else if(k==='shield'){ctx.fillRect(x,y,3,2);ctx.fillRect(x+1,y+2,1,1);}else{ctx.fillRect(x+1,y,1,3);ctx.fillRect(x,y+1,3,1);}}
let PLATE_OFF=false;
/* 0.12.71 (Kyle): a cast/reload bar for anything that casts, channels or reloads: [progress 0..1, colour, still filling?]
   gold = casting, violet = channelling, grey = reloading, red = lazer charge/burn, green = smoking/repairs */
function castBar(h){const C=h.base&&h.base.char;if(!C||!h.alive)return null;const R=C.ranged;
  if(h.looting)return [h.looting.t/h.looting.T,'#ffd23f',1];
  if(h.rjump)return [h.rjump.t/h.rjump.T,'#b070ff',1];
  if(h.cast&&h.cast.T)return [h.cast.t/h.cast.T,'#ffd23f',1];
  if(h.building)return [h.building.t/h.building.T,'#ffb040',1];
  if(h.repairing&&h.repairing.tgt){const T=h.repairing.tgt;return [T.hp/T.max,'#7ee081',1];}
  if(h.lz&&R&&R.lazer){const L=R.lazer;return h.lz.t<L.charge?[h.lz.t/L.charge,'#ff4a3a',1]:[1-(h.lz.t-L.charge)/L.fire,'#ff8a6a',0];}
  if(h.lzReload>0&&R&&R.lazer)return [1-h.lzReload/R.lazer.reload,'#a8b0bc',1];
  if(h.syph)return [1-h.syph.t/((C.abilities||[]).find(a=>a.id==='syphon')||{dur:3}).dur,'#b070ff',0];
  if(h.prof)return [1-h.prof.t/((C.abilities||[]).find(a=>a.id==='profane')||{dur:4}).dur,'#b8ff5a',0];
  if(h.nano)return [h.nano.t/((C.abilities||[]).find(a=>a.id==='nano')||{dur:5}).dur,'#5af0d0',1];
  if(h.smoking)return [h.smoking.t/2,'#7ee081',1];
  if(h.camping>0)return [1-h.camping/(h.campT0||1.8),'#ffb040',1];
  if(h.summonT>0)return [1-h.summonT/(h.summonT0||.8),'#b070ff',1];
  if(h.casting>0)return [1-h.casting/(h.castT0||.5),'#7ee081',1];
  if(h.setting&&h.setting.T)return [h.setting.t/h.setting.T,'#ffd23f',1];
  if(h.tossing&&h.tossing.T)return [h.tossing.t/h.tossing.T,'#ffd23f',1];
  if(h.volley>0)return [1-h.volley/(h.volleyT0||.6),'#ffd23f',1];
  if(h.blowing>0)return [1-h.blowing/(h.blowT0||.7),'#ffd23f',1];
  if(h.calling&&h.calling.T)return [h.calling.t/h.calling.T,'#ffd23f',1];
  if(R&&R.clip>0&&h.ammo<=0&&R.reload)return [(h.reloadT||0)/R.reload,'#a8b0bc',1];
  if(h.search&&h.search.T)return [h.search.t/h.search.T,'#9ad0ff',1];
  return null;}   /* the camp scene draws its heroes without health plates */
function plate(ctx,u,x,y,w,hero,col){if(PLATE_OFF)return;x=Math.round(x-w/2);y=Math.round(y);const pct=Math.max(0,Math.min(1,u.hp/u.max));
  ctx.fillStyle='#120a14';ctx.fillRect(x-1,y-1,w+2,hero?6:4);ctx.fillStyle='#3a1a24';ctx.fillRect(x,y,w,2);
  if(PMIR&&hero)col=CBM?PVC[1]:'#ff5040';ctx.fillStyle=col||(pct>.5?'#4fd46a':pct>.25?'#ffb020':'#e8303a');ctx.fillRect(x,y,Math.round(w*pct),2);
  if(u.max>=20){ctx.fillStyle='rgba(18,10,20,.55)';const n=Math.floor(u.max/10);for(let i=1;i<n;i++){const tx=x+Math.round(w*i*10/u.max);if(tx<x+w)ctx.fillRect(tx,y,1,1);}}
  if(hero){const e=u.enMax?Math.max(0,(u.en||0)/u.enMax):1;ctx.fillStyle='#2a2410';ctx.fillRect(x,y+3,w,1);ctx.fillStyle='#ffd23f';ctx.fillRect(x,y+3,Math.round(w*e),1);
    if(u.rageOn){const f=u.rgT>0?1:Math.min(1,(u.rgBar||0)/100);ctx.fillStyle='#120a14';ctx.fillRect(x-1,y+4,w+2,2);ctx.fillStyle='#2a0a10';ctx.fillRect(x,y+4,w,1);ctx.fillStyle=u.rgT>0?(Math.sin(Date.now()/80)>0?'#ff3a4a':'#c0101e'):'#e8183a';ctx.fillRect(x,y+4,Math.round(w*f),1);}   /* 0.12.684 (Kyle): Berserker Rage bar */
    if(u.fuelMax){const f=u.fuelR>0?1-u.fuelR/(u.fuelRT||7):Math.max(0,(u.fuel||0)/u.fuelMax);ctx.fillStyle='#120a14';ctx.fillRect(x-1,y+4,w+2,2);ctx.fillStyle='#1e2228';ctx.fillRect(x,y+4,w,1);ctx.fillStyle=u.fuelR>0?'#5a6470':'#8a9cb0';ctx.fillRect(x,y+4,Math.round(w*f),1);}}   /* 0.12.680 (Kyle): the Warhound's fuel, a blue-grey oil bar under his energy */
  let px=x;for(const [k,c,sh] of PIPS)if(u[k]>0){pip(ctx,px+1,y-6,c,sh);px+=5;}}
/* 0.12.497 (Kyle: everyone went invisible but you could hear the fight): every unit list is built and drawn on its own, so one broken
   piece can't wipe out the whole draw. The last error is kept in localStorage 'cc-drawerr' so it can be tracked down. */
function drawErr(err){CC.drawErrN=(CC.drawErrN||0)+1;if(CC.drawErrN<20)console.error('Crypt Crawl draw error (skipped one piece):',err);try{localStorage.setItem('cc-drawerr',new Date().toISOString()+' '+String(err&&err.stack||err).slice(0,600));}catch(e){}}
function DSAFE(f){try{const r=f();return Array.isArray(r)?r:[];}catch(err){drawErr(err);return [];}}
/* 0.12.918: drawing runs in three parts (ground, units, effects) so PvP can draw both teams' games into one picture, units sorted together */
function drawGame(ctx,g,W,oy){const a=drawGameG(ctx,g,W,oy),ia=a.next().value;if(!g.pvp||!g.foe){a.next(ia);a.next();return;}
  const B=g.foe,mir=f=>{ctx.save();ctx.translate(g.W,0);ctx.scale(-1,1);PMIR=1;try{return f();}finally{PMIR=0;ctx.restore();}};B._sub=1;const b=drawGameG(ctx,B,W,oy),ib=mir(()=>b.next().value);
  a.next(ia.concat((ib||[]).map(it=>[it[0],it[1],g.W-it[2],()=>mir(it[3])]),DSAFE(()=>pvpItems(ctx,g))).sort((p,q)=>p[0]-q[0]||p[1]-q[1]||p[2]-q[2]));
  mir(()=>b.next([]));a.next();}
function* drawGameG(ctx,g,W,oy){const SUB=!!g._sub;GORE_ON=!!(g&&g.run&&g.run.gore&&!g.demo);KID_ON=!!(g&&g.run&&g.run.kid&&!g.demo);
  const RR=ctx.canvas.width/W;if(!SUB){ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx.filter='none';ctx.setTransform(RR,0,0,RR,0,0);}   /* 0.12.476: a broken effect can never leave the screen stuck in a glow mode again */
  ctx.imageSmoothingEnabled=false;if(!SUB)ctx.save();
  if(g.shake>0&&!SUB)ctx.translate(Math.round((Math.random()-.5)*4*g.shake),Math.round((Math.random()-.5)*3*g.shake));
  if(SUB){}else if(g.bgImg){ctx.imageSmoothingEnabled=true;ctx.drawImage(g.bgImg,0,0,W,ctx.canvas.height/RR);ctx.imageSmoothingEnabled=false;}else drawBG(ctx,g,W,oy);if(!SUB)ctx.translate(g.pvp?-Math.round(g.cam*RES)/RES:0,-oy);if(g.pvp&&!SUB){pvpGround(ctx,g);DSAFE(()=>arenaBack(ctx,g));}if(g.pvp){if(!SUB){ctx.save();ctx.translate(Math.round(g.cam*RES)/RES,0);wxBack(ctx,g,W);ctx.restore();}}else wxBack(ctx,g,W);if(g.st&&g.st.biome&&g.st.biome.id==='qz'&&!(g.pvp&&SUB))qzBack(ctx,g,g.pvp?g.W:W);const G=g.G;
  for(const l of g.loot||[]){const x=Math.round(l.x),y=(l.gy||G)-1;ctx.save();shrinkAt(ctx,x,y+1,HS);
    if(l.kind==='gold'){const n=l.big?7:4;ctx.fillStyle='#7a5a10';ctx.fillRect(x-n,y-2,n*2,2);ctx.fillStyle='#d9a836';for(let i=0;i<n;i++)ctx.fillRect(x-n+1+i*2,y-3-(i%2),2,2);ctx.fillStyle='#ffe27a';ctx.fillRect(x-1,y-5,2,2);
      if(Math.floor(g.t*4+l.x)%3===0){ctx.fillStyle='#ffffff';ctx.fillRect(x+2,y-7,1,1);}}
    else if(l.kind==='food'){ctx.fillStyle='#3a2a18';ctx.fillRect(x-3,y-7,6,7);ctx.fillStyle='#b07a3a';ctx.fillRect(x-2,y-6,4,5);ctx.fillStyle='#e8d0a0';ctx.fillRect(x-2,y-5,4,2);ctx.fillStyle='#d8d8d8';ctx.fillRect(x-3,y-8,6,1);}   /* a tin can */
    else if(l.kind==='water'){ctx.fillStyle='#1a2a38';ctx.fillRect(x-2,y-9,4,9);ctx.fillStyle='#7fd0ff';ctx.fillRect(x-1,y-7,2,6);ctx.fillStyle='#e8f6ff';ctx.fillRect(x-1,y-10,2,2);}   /* a bottle */
    else if(l.kind==='lucky'){const gl=.5+.5*Math.sin(l.t*6);ctx.fillStyle=`rgba(125,255,154,${.25+.25*gl})`;ctx.fillRect(x-6,y-11,12,12);ctx.fillStyle='#0c2410';ctx.fillRect(x-4,y-9,8,8);ctx.fillStyle='#7dff9a';ctx.fillRect(x-3,y-8,6,6);ctx.fillStyle='#ffd23f';ctx.fillRect(x-2,y-7,1,1);ctx.fillRect(x+1,y-4,1,1);ctx.fillRect(x-1,y-6+0,1,1);ctx.fillRect(x,y-5,1,1);}   /* 0.12.281 a glowing green-and-gold Lucky Die */
    else if(l.kind==='bp'){const by=Math.round(Math.sin(g.t*4)*1.5);glow(ctx,x,y-7+by,9,'#7fd0ff',.45);ctx.fillStyle='#e8dcb8';ctx.fillRect(x-5,y-11+by,10,8);ctx.fillStyle='#3a6ab0';ctx.fillRect(x-4,y-10+by,8,6);ctx.fillStyle='#bfe0ff';ctx.fillRect(x-3,y-9+by,6,1);ctx.fillRect(x-3,y-7+by,4,1);ctx.fillRect(x-3,y-5+by,5,1);ctx.fillStyle='#c8b890';ctx.fillRect(x-6,y-12+by,2,10);ctx.fillRect(x+4,y-12+by,2,10);}   /* 0.12.689 a rolled blueprint */
    else if(l.kind==='gear'){const D=gearDef(l.gear);if(D&&XIMG.gear.complete){const by=Math.round(Math.sin(g.t*4)*1.5);glow(ctx,x,y-7+by,8,GEAR_RAR[D.r].c,.35);ctx.drawImage(XIMG.gear,(D.id%16)*32,Math.floor(D.id/16)*32,32,32,x-6,y-13+by,12,12);}}
    else if(l.kind==='parts'){ctx.fillStyle='#2a2a2e';ctx.fillRect(x-4,y-4,8,4);ctx.fillStyle='#9aa0a8';ctx.fillRect(x-3,y-3,3,2);ctx.fillRect(x+1,y-4,2,3);ctx.fillStyle='#c87a3a';ctx.fillRect(x-1,y-5,2,2);}   /* a little pile of bolts and gears */
    else{const c=(CFG.rarity.find(r=>r.id===l.item.rar)||CFG.rarity[0]).col;const by=Math.round(Math.sin(g.t*4)*1.5);glow(ctx,x,y-6+by,7,c,.25);
      ctx.fillStyle='#5a3a1a';ctx.fillRect(x-4,y-8+by,8,6);ctx.fillStyle=c;ctx.fillRect(x-4,y-8+by,8,2);ctx.fillRect(x-1,y-6+by,2,2);ctx.fillStyle='#ffffff';ctx.fillRect(x+3,y-11+by,1,1);}ctx.restore();}
  for(const z of g.zones||[]){const k=Math.min(1,z.t/z.T);const pulse=.25+.25*Math.sin(g.t*18);ctx.save();
    ctx.fillStyle=z.c;ctx.globalAlpha=z.t>=z.T?.6*(1-(z.t-z.T)/.25):(.12+.25*k+pulse*.3*k);ctx.beginPath();ctx.ellipse(z.cx,G+2,z.hw,6,0,0,7);ctx.fill();
    ctx.globalAlpha=.9;ctx.strokeStyle=z.c;ctx.beginPath();ctx.ellipse(z.cx,G+2,z.hw*k,6*k,0,0,7);ctx.stroke();ctx.restore();}
  // heroes (back to front)
  const hs=g.heroes.concat((g.pets||[]).filter(p=>p.alive||(p.dog&&p.downed))).sort((a,b)=>a.x-b.x);   // a downed dog lies there until someone helps him up
  for(const h of hs)if(!h.alive&&h.downed){const gy=h.gy||G,k=Math.min(1,(h.revT||0)/(h.revNeed||5)),p=.5+.5*Math.sin(g.t*5);ctx.save();ctx.strokeStyle=`rgba(125,255,154,${.25+.2*p})`;ctx.lineWidth=1;ctx.beginPath();ctx.arc(h.x,gy-20,4,0,7);ctx.stroke();
    if(k>0){ctx.strokeStyle='#7dff9a';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(h.x,gy-20,4,-Math.PI/2,-Math.PI/2+k*6.283);ctx.stroke();}ctx.fillStyle='#7dff9a';ctx.fillRect(h.x-.5,gy-22,1,4);ctx.fillRect(h.x-2,gy-20.5,4,1);ctx.restore();}   // downed: a + to help them up, filling as an ally stands on them
  for(const C of (g.chums||[])){const x=Math.round(C.x),y=Math.round(C.gy),bl=C.T-C.t<.8&&Math.floor(C.t*14)%2;ctx.save();ctx.globalAlpha=.25+.1*Math.sin(g.t*6);ctx.strokeStyle='#9ad870';ctx.beginPath();ctx.ellipse(x,y-1,70,7,0,0,7);ctx.stroke();ctx.globalAlpha=1;   /* the stink: how far the smell reaches */   /* 0.12.454 (Kyle) Chum_Bomb: a bucket full of fish, a fish head poking out, a fuse on top */
    shadow(ctx,x,y,5);ctx.fillStyle='#7d8590';ctx.fillRect(x-4,y-7,8,7);ctx.fillStyle='#5a616b';ctx.fillRect(x-4,y-7,8,1);ctx.fillRect(x-4,y-1,8,1);ctx.fillStyle='#a8b0bb';ctx.fillRect(x-3,y-5,1,3);   // dented metal bucket
    ctx.strokeStyle='#4a5058';ctx.lineWidth=.7;ctx.beginPath();ctx.arc(x,y-7,4,Math.PI,0);ctx.stroke();   // handle
    ctx.fillStyle='#9fb4c8';ctx.fillRect(x-1,y-11,4,4);ctx.fillRect(x-2,y-10,1,2);ctx.fillStyle='#e8eef2';ctx.fillRect(x,y-8,2,1);ctx.fillStyle='#101418';ctx.fillRect(x+1,y-10,1,1);ctx.fillStyle='#d07a80';ctx.fillRect(x-2,y-8,1,1);   // fish head: eye, open mouth
    ctx.fillStyle='#7a9ab0';ctx.fillRect(x-4,y-9,2,2);ctx.fillStyle='#2a2a30';ctx.fillRect(x+3,y-9,2,2);ctx.fillStyle='#c0a070';ctx.fillRect(x+4,y-11,1,2);   // a tail sticking out, the bomb cap and fuse
    if(Math.floor(g.t*20)%2){ctx.fillStyle='#ffd27a';ctx.fillRect(x+4,y-12,1,1);}if(bl){ctx.globalAlpha=.5;ctx.fillStyle='#ff5040';ctx.fillRect(x-5,y-12,11,12);}
    ctx.restore();}
  for(const R of (g.horseFx||[])){const U=UNITS.cheez_horse;if(!U)break;const rear=R.t<1,A=rear?U.horse_rear:U.horse_run,x=rear?R.x:R.x-(R.t-1)*140,fr=rear?Math.min(11,Math.floor(R.t*12)):Math.floor(R.t*14)%6;   /* 0.12.452 thrown: the horse rears, then bolts back the way it came */
    ctx.save();if(R.t<3)shadow(ctx,x+(rear?5:-5),R.gy,rear?16:23);shrinkAt(ctx,x,R.gy,HS);drawUnit(ctx,A,fr,x,R.gy,ART_SCALE/A.pre/HS,R.t>3?Math.max(0,4-R.t):1,0,0,!rear);ctx.restore();}
  for(const h of hs)if(!h.alive){const gy=h.gy||G;ctx.save();shrinkAt(ctx,h.x,gy,HS*(h.sz||1));const U=UNITS[h.skin||h.key];if(U&&U.death)drawUnit(ctx,U.death,U.death.n-1,h.x,gy-(U.death.fall?2:0),U.death.pre?ART_SCALE/U.death.pre/HS:U.death.art?ART_SCALE/HS:1,.9,0,U.death.fall?((h.face||1)>0?1.45:-1.45):0,((h.face||1)>0)!==!!U.death.faceR);else spr(ctx,'h_'+h.key,10,h.x-32,gy-60,false,.85);ctx.restore();}
  /* 0.12.412 new talent abilities */
  for(const w of g.walls||[]){const k=Math.min(1,w.t/.6),top=LANES[0]-34,bot=LANES[LANES.length-1]+4;ctx.save();ctx.globalAlpha=.35*k+.1*Math.sin(g.t*6);const gr=ctx.createLinearGradient(w.x-4,0,w.x+4,0);gr.addColorStop(0,'rgba(80,140,255,0)');gr.addColorStop(.5,'rgba(130,190,255,.9)');gr.addColorStop(1,'rgba(80,140,255,0)');
    ctx.fillStyle=gr;ctx.fillRect(w.x-5,top,10,bot-top);ctx.globalAlpha=.8*k;ctx.strokeStyle='#cfe4ff';ctx.lineWidth=.6;for(let y=top;y<bot;y+=6){ctx.beginPath();ctx.moveTo(w.x-3,y+Math.sin(g.t*4+y)*1);ctx.lineTo(w.x+3,y+3);ctx.stroke();}ctx.restore();}
  for(const sp of g.spears||[]){const k=Math.min(1,sp.t/.35),x=sp.x0+(sp.x1-sp.x0)*k,y=sp.gy-14+(k>=1?8:0);ctx.save();ctx.strokeStyle='#ff3a4a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-10*Math.sign(sp.x1-sp.x0||1),y);ctx.lineTo(x+6*Math.sign(sp.x1-sp.x0||1),y);ctx.stroke();
    ctx.globalCompositeOperation='lighter';for(let i=0;i<3;i++)glow(ctx,x-i*4*Math.sign(sp.x1-sp.x0||1),y+(Math.random()-.5)*4,2.5,'#ff3a4a',.7);ctx.restore();}
  for(const c of g.cars||[]){const k=c.t/c.T,x=-40+(g.W+80)*k,y=LANES[LANES.length-1]+10;ctx.save();ctx.fillStyle='#2a1838';ctx.fillRect(x-22,y-9,44,8);ctx.fillRect(x-13,y-15,24,7);ctx.fillStyle='#9ad0ff';ctx.fillRect(x-11,y-14,9,5);ctx.fillRect(x+0,y-14,9,5);
    ctx.fillStyle='#111';ctx.beginPath();ctx.arc(x-13,y-1,3.5,0,7);ctx.arc(x+13,y-1,3.5,0,7);ctx.fill();if(Math.floor(g.t*20)%2)glow(ctx,x+2,y-18,4,'#ffd25a',.9);ctx.restore();}
  for(const h of g.heroes)if(h.knT>0&&h.alive){const hx=g.heroX(h),hy=(h.gy||G)-12;ctx.save();ctx.strokeStyle='#e8e8f0';ctx.lineWidth=1;for(let i=0;i<4;i++){const a=g.t*7+i*Math.PI/2,x=hx+Math.cos(a)*16,y=hy+Math.sin(a)*6;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a+1.6)*5,y+Math.sin(a+1.6)*2);ctx.stroke();}ctx.restore();}
  for(const p of g.pets||[])if(p.hound&&p.alive){ctx.save();ctx.globalCompositeOperation='lighter';glow(ctx,g.heroX(p),(p.gy||G)-8,12,'#ff2a3a',.35+.2*Math.sin(g.t*12));ctx.restore();}
  for(const f of g.flasks||[]){const FP=q=>[f.x0+(f.x1-f.x0)*q,f.gy0+(f.gy1-f.gy0)*q-16*(1-q)-(f.arc?f.arc*4:40)*q*(1-q)];
    if(f.big){const k=Math.min(1,f.t/f.T),[x,y]=FP(k),e=f.e;ctx.save();   /* 0.12.740 (Kyle): every Volatile_Flask brew has its own bottle and trail */
      for(let i=1;i<=7;i++){const q=k-i*.03;if(q<=0)break;const [tx,ty]=FP(q),a=1-i/8;
        if(e==='fire'){ctx.globalCompositeOperation='lighter';glow(ctx,tx,ty-1,2.4*a+.6,i%2?'#ff6a10':'#ffc030',.6*a);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=.35*a;ctx.fillStyle='#4a4040';ctx.fillRect(tx-1+Math.sin(i*1.9),ty-2-i*.8,1.6,1.6);}
        else if(e==='acid'){ctx.globalAlpha=.85*a;ctx.fillStyle=i%2?'#8aff3a':'#c8ff70';ctx.fillRect(tx-.5+Math.sin(i*2.3)*.8,ty+1+i*.9,1,1.6);}
        else if(e==='frost'){ctx.globalAlpha=.9*a;ctx.fillStyle=i%2?'#ffffff':'#9ad8ff';const sx=tx+Math.sin(i*2.1+g.t*6)*1.8,sy=ty+Math.cos(i*1.7+g.t*6)*1.8;ctx.fillRect(sx-.5,sy-1.2,1,2.4);ctx.fillRect(sx-1.2,sy-.5,2.4,1);}
        else if(e==='stunf'){if(i%2)continue;ctx.globalCompositeOperation='lighter';glow(ctx,tx,ty,1.6*a+.4,'#fff070',.55*a);ctx.globalCompositeOperation='source-over';}
        ctx.globalAlpha=1;}
      ctx.translate(x,y);
      if(e==='stunf'){ctx.strokeStyle='#fff6a0';ctx.lineWidth=.6;const sd=Math.floor(g.t*24);for(let j=0;j<2;j++){const r=(n)=>(((sd+j*7+n)*9301+49297)%233280)/233280;ctx.globalAlpha=.9;ctx.beginPath();let a0=r(1)*6.28;ctx.moveTo(Math.cos(a0)*3,Math.sin(a0)*3);for(let s2=1;s2<4;s2++){const rr=3+s2*1.4;ctx.lineTo(Math.cos(a0+(r(s2+2)-.5)*1.2)*rr,Math.sin(a0+(r(s2+2)-.5)*1.2)*rr);}ctx.stroke();}ctx.globalAlpha=1;}
      if(e==='fire'){ctx.globalCompositeOperation='lighter';glow(ctx,Math.sin(g.t*40)*.4,-5.2,1.8+Math.sin(g.t*31)*.4,'#ffb030',.85);glow(ctx,0,-5.6,.9,'#fff0a0',.9);ctx.globalCompositeOperation='source-over';}
      ctx.rotate(g.t*(e==='acid'?10:e==='frost'?8:12));ctx.scale(1.5,1.5);
      if(e==='fire'){ctx.fillStyle='#5a1a10';ctx.beginPath();ctx.arc(0,.6,2.4,0,7);ctx.fill();ctx.fillStyle='#ff6a1a';ctx.beginPath();ctx.arc(0,.9,1.9,0,7);ctx.fill();ctx.fillStyle='#ffd040';ctx.fillRect(-.6,.4,1.2,1.2);ctx.fillStyle='#d8c8a8';ctx.fillRect(-.5,-2.6,1,1.4);ctx.fillStyle='#f0e8d8';ctx.fillRect(-.3,-3.3,.6,.8);}   // round red bottle with a burning rag
      else if(e==='acid'){ctx.fillStyle='#1e3a18';ctx.fillRect(-1.3,-2.8,2.6,5.2);ctx.beginPath();ctx.arc(0,2.4,1.3,0,7);ctx.fill();ctx.fillStyle='#7aff2a';ctx.fillRect(-.9,-1.4,1.8,3.8);ctx.beginPath();ctx.arc(0,2.4,.9,0,7);ctx.fill();ctx.fillStyle='#e0ffb0';ctx.fillRect(-.6,-1,.5,2.6);ctx.fillStyle='#8a5a2a';ctx.fillRect(-1.1,-3.6,2.2,1);}   // tall test tube, bubbling green
      else if(e==='frost'){ctx.fillStyle='#2a4a6a';ctx.beginPath();ctx.moveTo(0,-3);ctx.lineTo(2.4,.6);ctx.lineTo(0,3.4);ctx.lineTo(-2.4,.6);ctx.closePath();ctx.fill();ctx.fillStyle='#9ad8ff';ctx.beginPath();ctx.moveTo(0,-2.2);ctx.lineTo(1.7,.6);ctx.lineTo(0,2.6);ctx.lineTo(-1.7,.6);ctx.closePath();ctx.fill();ctx.fillStyle='#ffffff';ctx.fillRect(-.9,-.6,.6,1.4);ctx.fillStyle='#c8d0d8';ctx.fillRect(-.8,-3.8,1.6,1);}   // crystal vial with a silver cap
      else{ctx.fillStyle='#3a3410';ctx.fillRect(-2.2,-1.8,4.4,4.6);ctx.fillStyle='#f0e040';ctx.fillRect(-1.7,-1.3,3.4,3.6);ctx.fillStyle='#3a3410';ctx.beginPath();ctx.moveTo(.4,-1);ctx.lineTo(-.8,.6);ctx.lineTo(.2,.6);ctx.lineTo(-.4,2);ctx.lineTo(1,.2);ctx.lineTo(0,.2);ctx.closePath();ctx.fill();ctx.fillStyle='#5a5a60';ctx.fillRect(-2,-2.9,4,1.1);}   // square jar with a lightning bolt on it
      ctx.restore();continue;}
    const k=Math.min(1,f.t/f.T),[x,y]=FP(k);ctx.save();ctx.translate(x,y);ctx.rotate(g.t*14);ctx.fillStyle={fire:'#ff7a20',acid:'#8aff3a',frost:'#8ad0ff',holy:'#fff2b0',boom:'#ffb040',stunf:'#f0f060',web:'#d8d8e8',poisonB:'#5fd858'}[f.e]||'#c080ff';ctx.beginPath();ctx.arc(0,1,2,0,7);ctx.fill();ctx.fillStyle='#e8f0f8';ctx.fillRect(-.6,-2.6,1.2,2);ctx.fillStyle='#8a5a2a';ctx.fillRect(-.7,-3.2,1.4,.8);ctx.restore();}   /* 0.12.427 thrown potions */
  for(const a of g.axes||[]){const k=Math.min(1,a.t/a.T),x=a.x0+(a.x1-a.x0)*k,y=a.gy0+(a.gy1-a.gy0)*k-14-a.H*4*k*(1-k);const dr=Math.sign(a.x1-a.x0||1);ctx.save();ctx.translate(x,y);ctx.scale(dr,1);ctx.rotate(g.t*18);   /* 0.12.413 (Kyle): blade leads the way it's thrown, spins faster */
    const AX=XIMG.axe;if(AX.complete&&AX.naturalWidth){ctx.imageSmoothingEnabled=false;ctx.drawImage(AX,-4.5,-8.8,9,17.6);}else{ctx.fillStyle='#6b4a2a';ctx.fillRect(-.6,-5,1.2,10);ctx.fillStyle='#c8ccd4';ctx.beginPath();ctx.moveTo(.6,-5);ctx.lineTo(5,-6);ctx.lineTo(5,-1);ctx.lineTo(.6,-2);ctx.fill();ctx.fillStyle='#c0302a';ctx.fillRect(-2.6,-5,2,2);}ctx.restore();}   /* 0.12.413 Kyle's fire-axe art (Vecteezy.com) */   /* 0.12.403 the Fireman's spinning axe */
  {const AX=XIMG.axe;if(AX&&AX.complete&&AX.naturalWidth)for(const f of g.fx)if(f.k==='axestuck'){const k=f.t/f.life;let al=1;if(f.t>.75)al=Math.floor(f.t*16)%2?.25:1;if(k>.9)al*=(1-k)*10;
    ctx.save();ctx.globalAlpha=al;ctx.translate(f.x,f.gy+3);ctx.scale(f.dir,1);ctx.rotate(2.45);ctx.imageSmoothingEnabled=false;ctx.drawImage(AX,-4.5,-3,9,17.6);ctx.restore();}}   /* 0.12.421 a missed axe sticks in the dirt, blinks, vanishes */
  for(const f of g.fx)if(f.k==='bile'){const k=f.t/f.life;ctx.save();for(let i=0;i<14;i++){const u=Math.min(1,k*1.6+i*.02),d=u*f.len*(.55+.45*((i*37)%10)/10),ang=-.35+((i*53)%13)/13*.5;
    const x=f.x+f.dir*Math.cos(ang)*d,y=f.y-Math.sin(ang)*d*.5+u*u*14*(1+(i%3)*.3);ctx.globalAlpha=Math.max(0,1-k)*(.9-(i%4)*.12);ctx.fillStyle=i%3?'#8fd43a':'#c8f25a';ctx.beginPath();ctx.ellipse(x,y,2.4-(i%3)*.5,1.6,0,0,7);ctx.fill();}
    ctx.globalAlpha=Math.max(0,.5-k*.6);ctx.fillStyle='#6fae2a';ctx.beginPath();ctx.ellipse(f.x+f.dir*f.len*.55,f.y+12,f.len*.45,3.5,0,0,7);ctx.fill();ctx.restore();}   /* 0.12.413 (Kyle): a real arc of bile with a splash puddle */
  for(const z of g.hz||[]){const k=Math.min(1,z.t/1.2);ctx.save();ctx.globalAlpha=.55*k;
    if(z.k==='gas'){for(let i=0;i<5;i++){const a=g.t*.8+i*1.3;ctx.fillStyle=i%2?'#7dcf3a':'#a6ff5a';ctx.beginPath();ctx.ellipse(z.x+Math.cos(a)*z.r*.45,z.gy-6+Math.sin(a*1.3)*3,z.r*.55,z.r*.22,0,0,7);ctx.fill();}}
    else{ctx.fillStyle='#3a1a0a';ctx.beginPath();ctx.ellipse(z.x,z.gy,z.r,z.r*.35,0,0,7);ctx.fill();ctx.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const fl=Math.sin(g.t*14+i*2)*1.5;glow(ctx,z.x-5+i*5,z.gy-3+fl,3,i===1?'#ffd25a':'#ff7a2a',.8);}}
    ctx.restore();
    {const FX=XIMG.fxp;if(FX&&FX.complete&&FX.naturalWidth){ctx.save();ctx.imageSmoothingEnabled=true;
      if(z.k==='gas'){if(z.t<.9){const fr=Math.min(9,Math.floor(z.t/.9*10)),w=z.r*2.4;ctx.globalAlpha=Math.min(1,(.9-z.t)*4);ctx.drawImage(FX,fr*96,48,96,96,z.x-w/2,z.gy+4-w,w,w);}}
      else{const n=Math.max(2,Math.round(z.r/7));for(let i=0;i<n;i++){const fr=Math.floor(g.t*11+i*2.3)%6,s=19+((i*7)%3)*3,fx=z.x-z.r*.75+(i+.5)*(z.r*1.5/n);ctx.globalAlpha=.9*k;ctx.drawImage(FX,fr*48,0,48,48,fx-s/2,z.gy+1-s,s,s);}}
      ctx.restore();}}}   /* 0.12.418 (Kyle's packs): real flames on burn patches, a gas burst when the Hazmat breaches */
  if(UNITS.bloater)for(const f of g.fx)if(f.k==='gutsplat'){const k=f.t/f.life,gr=Math.min(1,f.t/.3);goreF(ctx,1);drawUnit(ctx,UNITS.bloater.splat,0,f.x,f.gy,HS*f.big*(.45+.55*gr),k>.6?.9*(1-k)/.4:.9,0,0,false);goreF(ctx,0);}   /* 0.12.383 Bloater: the gore splat soaks into the ground */
  {const BU=UNITS.broodbot;if(BU&&BU.bot){   /* 0.12.489 Brood_Bot's spider-bots and wire webs */
    for(const w of g.webs||[]){const k=Math.max(0,Math.min(1,(w.life-w.t)/.5));ctx.save();ctx.globalAlpha=.55*k;ctx.strokeStyle='#c8d0d8';ctx.lineWidth=.6;const r=Math.max(1,w.r*.7);
      for(let i=0;i<6;i++){const a=i*Math.PI/3;ctx.beginPath();ctx.moveTo(w.x,w.gy-4);ctx.lineTo(w.x+Math.cos(a)*r,w.gy-4+Math.sin(a)*r*.25);ctx.stroke();}
      for(const q of [.35,.7,1]){ctx.beginPath();ctx.ellipse(w.x,w.gy-4,Math.max(1,r*q),Math.max(1,r*q*.25),0,0,7);ctx.stroke();}ctx.restore();}
  }}
  for(const O of g.ofr||[]){const gy=O.gy,x=Math.round(O.x),k=Math.min(1,O.t/.3)*Math.min(1,Math.max(0,(O.dur-O.t)/.6));if(k<=0)continue;ctx.save();ctx.globalAlpha=k;   /* 0.12.513 Bub's Ode_To_Joy: his old tape player on the ground blasting Beethoven, notes drifting up */
    ctx.strokeStyle='rgba(255,176,64,.22)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(x,gy-1,Math.max(1,O.r),Math.max(1,O.r*.18),0,0,7);ctx.stroke();
    ctx.fillStyle='#16161c';ctx.fillRect(x-7,gy-7,14,7);ctx.fillStyle='#4a4a56';ctx.fillRect(x-6,gy-6,12,5);ctx.fillStyle='#16161c';ctx.fillRect(x-5,gy-5,3,3);ctx.fillRect(x+2,gy-5,3,3);ctx.fillStyle='#9aa0a8';ctx.fillRect(x-1,gy-5,2,1);ctx.fillStyle='#d8d8e0';ctx.fillRect(x-4,gy-9,8,1);ctx.fillRect(x+3,gy-9,1,2);
    for(let i=0;i<3;i++){const q=((O.t*.6+i/3)%1),nx=x-3+i*3+Math.sin(O.t*3+i)*2,ny=gy-11-q*16;ctx.globalAlpha=k*(1-q);ctx.fillStyle='#ffd27a';ctx.fillRect(nx,ny,1.5,1.5);ctx.fillRect(nx+1,ny-3,.6,3);}ctx.globalAlpha=k;
    for(const cx of [-6,5]){ctx.fillStyle='#f0e6c8';ctx.fillRect(x+cx,gy-11,1,4);const fl=Math.sin(g.t*14+cx)*.5;ctx.fillStyle='#ffd040';ctx.fillRect(x+cx,gy-13+fl,1,2);glow(ctx,x+cx+.5,gy-12,4,'#ffb040',.35);}
    ctx.fillStyle='#ff9a1e';for(const [dx,dy] of [[-8,-8],[-4,-8],[3,-8],[7,-8],[-9,-1],[8,-1]])ctx.fillRect(x+dx,gy+dy,2,2);
    if(Math.random()<.15){const a=Math.random()*6.28,r=Math.random()*O.r;ctx.fillStyle='#ffcf6a';ctx.fillRect(Math.round(x+Math.cos(a)*r),Math.round(gy-2-Math.random()*20),1,1);}ctx.restore();}
  for(const f of g.fx)if(f.k==='corpse'&&UNITS[f.skin||f.type]){ctx.save();shrinkAt(ctx,f.x,f.gy!=null?f.gy:G,HS);ctx.restore();const U=UNITS[f.skin||f.type],k=f.t/f.life;const fall=Math.min(1,k*3.2);
    if(U.die){const fr=Math.min(U.die.n-1,Math.floor(k/.7*U.die.n));const E2=CFG.enemies[f.type]||{};drawUnit(ctx,U.die,fr,f.x,f.gy!=null?f.gy:G,HS*(E2.scale||1)*(f.elite?1.1:1)*(U.die.pre?.88/U.die.pre:1),k>.75?(1-k)*4:1,0,0,!!U.die.faceR);continue;}
    drawUnit(ctx,U.walk,0,f.x+fall*3,f.gy!=null?f.gy:G+(f.lane||0),HS*(f.elite?1.1:1),Math.min(1,2.2*(1-k)),0,-fall*Math.PI/2*.96);}
  for(const f of g.fx)if(f.k==='corpse'&&f.type==='bat'&&ATLAS.bat&&ATLAS.bat.death){const k=f.t/f.life,gy=f.gy!=null?f.gy:G,y0=f.y!=null?f.y:gy-40,fall=Math.min(1,k*2.4),y=y0+(gy-2-y0)*fall*fall;drawUnit(ctx,kidA('bat',ATLAS.bat.death),0,f.x,y,.7,k>.7?(1-k)/.3:1,0,fall*1.2,false);}   /* 0.12.302 (Kyle): a small bat tumbling down, not a giant death sprite */
  for(const f of g.fx)if(f.k==='corpse'){if(f.type==='bat'&&ATLAS.bat&&ATLAS.bat.death)continue;const n='e_'+f.type,a=SP[n];if(!a||UNITS[f.type])continue;const k=f.t/f.life;const big=FH(a)===64;
    const y=f.fly?Math.min(G-44,f.y-FH(a)/2+f.t*160):G-(big?60:44)+(f.lane||0);ctx.save();if(f.elite){ctx.translate(f.x,y+FH(a));ctx.scale(1.22,1.22);spr(ctx,n,10,-FW(a)/2,-FH(a),false,Math.min(1,2.2*(1-k)));}else spr(ctx,n,10,f.x-FW(a)/2,y,false,Math.min(1,2.2*(1-k)));ctx.restore();}
  const laser=()=>{for(const h of g.heroes){const K=h.cast;if(!h.alive||!K||!K.tgt||K.tgt.dead)continue;const T=K.tgt,mz=MUZZLE[h.key]||[10,30];
      const x0=g.heroX(h)+(h.face<0?-1:1)*mz[0],y0=(h.gy||g.G)-mz[1],tx=T.x,ty=(T.gy!=null&&!T.fly?T.gy:g.G)-(T.type==='werewolf'?18:38)*HS*((T.E&&T.E.scale)||1);
      const k=K.t/K.T;ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,40,40,${.35+.45*k})`;ctx.lineWidth=.6+k*.6;ctx.setLineDash(k>.75?[]:[3,2]);
      ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(tx,ty);ctx.stroke();ctx.setLineDash([]);glow(ctx,tx,ty,3+3*k,'#ff2828',.35+.3*Math.sin(g.t*30));ctx.restore();}};
  const traps=()=>{const T0=UNITS.flannel&&UNITS.flannel.tripbomb,BB=UNITS.flannel&&UNITS.flannel.bombball;if(!T0)return;for(const T of g.traps||[]){
      if(T.how&&T.how!=='plant'&&BB){   /* 0.12.58 thrown/tossed Proximity_Bomb: just the ball, spinning through the air, rolling, then blinking once armed */
        const y=T.gy-(T.air||0);ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(Math.round(T.x-3+(T.air||0)*.05),T.gy-1,6,1.5);ctx.save();ctx.translate(T.x,y-3.5);ctx.rotate(T.spin||0);
        drawUnit(ctx,BB,0,0,3.5,.5*HS,1,0,0,false);ctx.restore();
        if(T.live){const p=.5+.5*Math.sin(g.t*6);ctx.save();ctx.globalCompositeOperation='lighter';glow(ctx,T.x,y-3,7+2*p,'#ff2a1a',.35+.25*p);ctx.restore();if(p>.5){ctx.fillStyle='#ff4030';ctx.fillRect(Math.round(T.x)-.5,Math.round(y-7.5),1,1);}}   /* 0.12.59: activated (6d4): the rust-mine red glow */
        continue;}
      if(T.live&&T.t>=T.A.arm){const p=.5+.5*Math.sin(g.t*6);ctx.save();ctx.globalCompositeOperation='lighter';glow(ctx,T.x-2,T.gy-4,8+2*p,'#ff2a1a',.3+.2*p);ctx.restore();}
      ctx.save();shrinkAt(ctx,T.x,T.gy,HS);
      drawUnit(ctx,T0,0,T.x,T.gy,.5,T.t<T.A.arm?.55+.45*Math.sin(g.t*20)**2:1,0,0,false);ctx.restore();}};
  // Wave Dash: a blue crescent of energy (about 1.5x his height) riding his sword, with fading afterimages
  // Wave Dash: Kyle's wave shape (tall front crescent he rides in, jagged tail along the ground), pixel art, with afterimages
  // Wave Dash: Kyle's wave (his pick of the three), riding ahead of the warrior, with afterimages and lightning crackling around it
  const zap=(x0,y0,len,ang)=>{ctx.beginPath();ctx.moveTo(x0,y0);let x=x0,y=y0;const n=4;for(let i=0;i<n;i++){x+=Math.cos(ang)*len/n+(Math.random()-.5)*3;y+=Math.sin(ang)*len/n+(Math.random()-.5)*3;ctx.lineTo(x,y);}ctx.stroke();};
  const waves=()=>{for(const h of g.alive()){const D=h.dash;if(!D)continue;const G0=h.gy||g.G,fl=(h.face||1)<0,s=fl?-1:1;
      D.trail.forEach((x,i)=>drawUnit(ctx,WAVE,0,x,G0,.5,.12+.1*i/D.trail.length,0,0,fl));
      ctx.save();ctx.globalCompositeOperation='lighter';drawUnit(ctx,WAVE,0,h.x,G0,.5,.5,0,0,fl);ctx.restore();drawUnit(ctx,WAVE,0,h.x,G0,.5,.88,0,0,fl);
      ctx.save();ctx.globalCompositeOperation='lighter';
      for(let k=0;k<4;k++){const t=Math.random();const cx=h.x+s*(9+14*Math.sin(t*Math.PI)+Math.random()*4),cy=G0-1-t*32;   // along the front crescent
        ctx.strokeStyle=k%2?'rgba(170,230,255,.9)':'rgba(255,255,255,.95)';ctx.lineWidth=.5;zap(cx,cy,4+Math.random()*6,Math.random()*6.28);}
      for(let k=0;k<2;k++){const tx=h.x-s*(4+Math.random()*24);ctx.strokeStyle='rgba(140,210,255,.8)';ctx.lineWidth=.5;zap(tx,G0-2-Math.random()*6,3+Math.random()*4,-Math.PI/2+(Math.random()-.5));}   // along the tail
      if(Math.random()<.5)glow(ctx,h.x+s*(14+Math.random()*8),G0-6-Math.random()*24,2.5,'#e8fbff',.6);ctx.restore();}};
  // Arrow_Rain: arrows falling out of the sky, and the ones stuck in the ground
  /* 0.12.69 Hatchet_Leap landing: a cracked-earth decal that lingers, dust clouds rolling out, pebbles thrown up, a short burst of energy */
  /* 0.12.70 Syphon_Life: two twisting strands (black and violet) from his chest to the target's middle, motes of life drifting back into him;
     a burrow puff where Call_of_Cthulhu pulls a tentacle under */
  const voidFx=()=>{for(const h of g.alive()){if(h.key!=='cultist')continue;const hx=g.heroX(h),gy=h.gy||G;
      if(h.syph&&h.syph.tg&&!h.syph.tg.dead){const T=h.syph.tg,x0=hx+(h.face||1)*3,y0=gy-12,x1=T.x,y1=(T.gy!=null?T.gy:G)-(T.boss?30:12),L=Math.hypot(x1-x0,y1-y0)||1,nx=-(y1-y0)/L,ny=(x1-x0)/L;
        ctx.save();for(const [w,c,ph,amp] of [[3.2,'rgba(10,0,16,.75)',0,2.2],[1.6,'rgba(150,60,255,.85)',Math.PI,2],[.7,'rgba(230,200,255,.9)',Math.PI*.5,1.2]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();
          for(let i=0;i<=24;i++){const k=i/24,sw=Math.sin(k*12-g.t*14+ph)*amp*Math.sin(k*Math.PI),x=x0+(x1-x0)*k+nx*sw,y=y0+(y1-y0)*k+ny*sw;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();}
        ctx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const k=1-((g.t*1.3+i/5)%1);glow(ctx,x0+(x1-x0)*k,y0+(y1-y0)*k+Math.sin(g.t*9+i)*1.5,1.3,i%2?'#ff5a8a':'#b070ff',.8);}
        glow(ctx,x1,y1,5,'#6a20c0',.35);glow(ctx,x0,y0,3,'#b070ff',.4);ctx.restore();}
      /* 0.12.397 Profane_Restoration: the reverse of Syphon_Life. A braided healing beam (deep green, gold, white core) from his chest into the ally,
         pulsing with each tick, with motes of his blood-light running OUT to them and a soft green halo on whoever he's mending */
      if(h.prof&&h.prof.tg&&h.prof.tg.alive){const T=h.prof.tg,x0=hx+(h.face||1)*3,y0=gy-12,x1=g.heroX(T),y1=(T.gy||G)-14,L=Math.hypot(x1-x0,y1-y0)||1,nx=-(y1-y0)/L,ny=(x1-x0)/L;
        const pulse=.75+.25*Math.sin(g.t*10);ctx.save();
        for(const [w,c,ph,amp] of [[4.2,'rgba(30,90,20,.45)',0,1.6],[2,`rgba(120,255,90,${.85*pulse})`,Math.PI,1.8],[1.4,'rgba(255,215,90,.8)',Math.PI*.5,1.4],[.7,'rgba(255,255,235,.95)',0,.4]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();
          for(let i=0;i<=24;i++){const k=i/24,sw=Math.sin(k*10+g.t*12+ph)*amp*Math.sin(k*Math.PI),x=x0+(x1-x0)*k+nx*sw,y=y0+(y1-y0)*k+ny*sw;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();}
        ctx.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const k=(g.t*1.4+i/6)%1;glow(ctx,x0+(x1-x0)*k,y0+(y1-y0)*k+Math.sin(g.t*8+i)*1.4,1.3,i%3===0?'#ff5a6a':i%2?'#ffe07a':'#9dff6a',.85);}
        glow(ctx,x1,y1,7*pulse,'#7dff5a',.35);glow(ctx,x1,y1-6,4,'#fff2b0',.3);glow(ctx,x0,y0,3,'#c0102a',.45);ctx.restore();}
}
    for(const f of g.fx){if(f.k!=='burrow')continue;const k=f.t/f.life;for(let i=0;i<5;i++)puffAt(f.x+(i-2)*2.5,f.gy-1-k*5-(i%2),1.6+k*2,.6*(1-k),'#4a3a2c');}};
  const slamDraw=()=>{for(const f of g.fx){if(f.k!=='crack')continue;const k=f.t/f.life,a=k>.7?(1-k)/.3:1;let sd=Math.floor(f.x*13+f.gy*7);const R=()=>{sd=(sd*9301+49297)%233280;return sd/233280;};
      ctx.save();ctx.globalAlpha=a;ctx.fillStyle='rgba(20,12,8,.35)';ctx.beginPath();ctx.ellipse(f.x,f.gy,f.r*.55,f.r*.16,0,0,7);ctx.fill();
      for(let i=0;i<8;i++){let ang=i/8*6.283+R()*.5,x=f.x,y=f.gy,L=f.r*(.55+R()*.6);ctx.beginPath();ctx.moveTo(x,y);
        for(let j=1;j<=3;j++){ang+=(R()-.5)*.7;x=f.x+Math.cos(ang)*L*j/3;y=f.gy+Math.sin(ang)*L*j/3*.28;ctx.lineTo(x,y);}
        ctx.strokeStyle='#1a0e08';ctx.lineWidth=1.1-.0*i;ctx.stroke();ctx.strokeStyle='rgba(200,150,100,.35)';ctx.lineWidth=.4;ctx.beginPath();ctx.moveTo(f.x,f.gy+.6);ctx.lineTo(x,y+.6);ctx.stroke();}
      ctx.restore();}
    for(const f of g.fx){if(f.k!=='slam')continue;const k=f.t/f.life;ctx.save();
      if(k<.35){ctx.globalCompositeOperation='lighter';glow(ctx,f.x,f.gy-4,f.r*(.5+k*2),'#ffb040',.45*(1-k/.35));glow(ctx,f.x,f.gy-3,4,'#fff0c0',.7*(1-k/.35));ctx.globalCompositeOperation='source-over';
        ctx.strokeStyle=`rgba(255,200,110,${.8*(1-k/.35)})`;ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(f.x,f.gy-1,f.r*(.4+k*3.4),f.r*(.12+k*.9),0,0,7);ctx.stroke();}
      for(let i=0;i<6;i++){const s=i%2?1:-1,d=f.r*(.3+k*1.4)*(1+i%3*.25),r=(2.2+i%3)*(.6+k*1.2);puffAt(f.x+s*d,f.gy-2-k*4-(i%3),r,.55*(1-k),'#9a8670');}   // dust rolling out both ways
      for(let i=0;i<10;i++){const a=((f.seed+i*2.4)%3.1)+.02,sp=18+(i*7%11)*2,px=f.x+Math.cos(a)*sp*k*1.4*(i%2?1:-1),py=f.gy-2-(Math.sin(a)*40*k-60*k*k)-2;
        if(py<f.gy){ctx.fillStyle=i%3?'#6a5a48':'#a89880';ctx.globalAlpha=1-k*.6;ctx.fillRect(px,py,i%4?1:1.5,i%4?1:1.5);}}   // pebbles
      ctx.restore();}};
  const pinnedDraw=()=>{for(const f of g.fx){if(f.k!=='pinned')continue;const e=f.e;if(e&&!e.dead){f.x=e.x;f.gy=e.gy!=null?e.gy:G;}const k=f.t/f.life,a=k>.85?(1-k)/.15:1;
      const B=UNITS.archer&&UNITS.archer.arrow;const x=f.x-f.dir*1.5,y=f.gy-3.5;ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.rotate(f.dir>0?.62:Math.PI-.62);   /* 0.12.68: the big arrow driven through the legs into the dirt */
      if(B)drawUnit(ctx,B,0,0,0,ART_SCALE/B.pre*2,a,0,0,false);else{ctx.fillStyle='#8a6a4a';ctx.fillRect(-9,-.5,12,1);}ctx.restore();
      ctx.fillStyle=`rgba(60,40,24,${.6*a})`;ctx.fillRect(Math.round(f.x+f.dir*1.5)-2,Math.round(f.gy)-.5,4,1.2);   // dirt kicked up where it bit in
      if(f.t<.25)for(let i=0;i<4;i++){ctx.fillStyle=`rgba(150,120,90,${1-f.t*4})`;ctx.fillRect(f.x+f.dir*2+(i-1.5)*1.6,f.gy-1-f.t*14*(1+i%2),1,1);}}};
  const bottleDraw=()=>{for(const B of g.bottles||[]){const y=B.gy-B.hgt*.5-6;ctx.save();ctx.translate(B.x,y);ctx.rotate(B.rot);   /* 0.12.68 Bottle_Distraction: a green glass bottle tumbling in a big arc */
      ctx.fillStyle='#1e4a2a';ctx.fillRect(-1.5,-3,3,5);ctx.fillRect(-.5,-5,1,2);ctx.fillStyle='#3c8a52';ctx.fillRect(-1,-2.5,1,4);ctx.fillStyle='#bfe8c8';ctx.fillRect(-1,-2.5,.6,2);ctx.fillStyle='#8a5a30';ctx.fillRect(-.5,-5.5,1,.8);ctx.restore();
      ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(B.x-1.5,B.gy-.5,3,1);}
    for(const f of g.fx){if(f.k!=='glass')continue;const k=f.t/f.life;ctx.save();ctx.globalAlpha=1-k;for(let i=0;i<9;i++){const a=i*.7+1,sp=10+((i*37)%7)*2.2,dx=Math.cos(a)*sp*Math.min(1,k*2.4),up=Math.sin(Math.min(1,k*2)*Math.PI)*(4+i%3*2);
        ctx.fillStyle=i%3?'#7fd49a':'#e8fff0';ctx.fillRect(f.x+dx,f.gy-1-up,1,1);}
      ctx.strokeStyle=`rgba(230,255,240,${.7*(1-k)})`;ctx.lineWidth=.6;ctx.beginPath();ctx.ellipse(f.x,f.gy-1,6+k*24,1.5+k*6,0,0,7);ctx.stroke();   // the noise rings out
      if(k<.5){ctx.fillStyle='#ffffff';ctx.font='bold 5px monospace';ctx.textAlign='center';ctx.fillText('CRASH!',f.x,f.gy-12-k*8);}ctx.restore();}};
  /* 0.12.105 Grenade_Launcher rounds: a stubby 40mm grenade. In the air it points the way it's flying (nose down on the way in,
     steeper from the tower); once it hits the ground it tumbles and rolls, and blinks red while the fuse runs. */
  const nadeDraw=()=>{for(const N of g.glNades||[]){const y=N.gy-N.z*.6-2;let ang;
      if(N.st==='fly'){const vy=-N.vz*.6;ang=Math.atan2(vy,N.vx);}else ang=N.rot;
      ctx.fillStyle='rgba(0,0,0,.28)';ctx.fillRect(N.x-1.5,N.gy-.5,3,1);
      ctx.save();ctx.translate(N.x,y);ctx.rotate(ang);ctx.scale(.7,.7);   /* 0.12.161 (Kyle): a little smaller */
      ctx.fillStyle='#3e4a2a';ctx.fillRect(-2.2,-1.2,3.2,2.4);   /* olive body */
      ctx.fillStyle='#c9a24a';ctx.fillRect(-2.6,-1.2,.8,2.4);   /* brass case base */
      ctx.fillStyle=N.st!=='fly'&&N.vx===0&&Math.floor(N.fuseT*12)%2?'#ff3a2a':'#8a9a5a';ctx.beginPath();ctx.moveTo(1,-1.2);ctx.lineTo(2.6,0);ctx.lineTo(1,1.2);ctx.closePath();ctx.fill();   /* ogive nose (blinks while the fuse runs) */
      ctx.fillStyle='#ffd23f';ctx.fillRect(-.6,-1.2,.5,2.4);   /* yellow HE band */
      ctx.restore();}};
  const rainDraw=()=>{for(const f of g.fx)if(f.k==='stuck'){const k=f.t/f.life;drawUnit(ctx,RAIN.s,0,f.x,f.gy+1,.5,k>.7?(1-k)/.3:1,0,0,false);}
    for(const R of g.rain||[]){if(R.t<0)continue;const k=Math.min(1,R.t/R.T);drawUnit(ctx,RAIN.f,0,R.x,R.gy-(1-k)*90,.5,1,0,0,false);}};
  // Druid effects: Mend sparkle, Bloom vine heart on the healed ally, Thorn Eruption spikes, Cyclone tornadoes
  // 0.12.17 Moss_Mech effects: arc blade glow and slashes, chain lightning, missiles and their smoke trails, grenades and smoke clouds
  const zig=(x0,y0,x1,y1,n,amp)=>{ctx.beginPath();ctx.moveTo(x0,y0);for(let i=1;i<n;i++){const k=i/n;ctx.lineTo(x0+(x1-x0)*k+(Math.random()*2-1)*amp*.4,y0+(y1-y0)*k+(Math.random()*2-1)*amp);}ctx.lineTo(x1,y1);ctx.stroke();};
  const puffAt=(x,y,r,a,shade)=>{ctx.globalAlpha=a;ctx.fillStyle=shade||'#c9d2da';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.fillStyle='#eef3f6';ctx.beginPath();ctx.arc(x-r*.3,y-r*.35,r*.55,0,7);ctx.fill();ctx.globalAlpha=1;};
  const robotFx=()=>{
    /* 0.12.67 Warhound: pilot light on the flamethrower; the Targeted Lazer (lens charge, a thick pulsing red beam angled down from his hull to
       a target reticle on the ground, ground fire riding the tip, blue arcs when Arc Surge is on); the blue jetpack flames + shield; nano glow */
    for(const h of g.alive())if(h.key==='robot'){const d=(h.face||1)>0?1:-1,hx=g.heroX(h),gy=h.gy||g.G,lift=(h.leapH||0)*1.2*HS;ctx.save();ctx.globalCompositeOperation='lighter';
      if(!h.jet&&!h.nano){const px=hx+d*(h.animM>0||h.lz?17.7:14.1),py=gy-(h.animM>0||h.lz?22:13)-lift;glow(ctx,px,py,1.6+Math.random()*.4,'#ff9a30',.55);glow(ctx,px,py,.7,'#fff0b0',.9);}
      if(h.lz){const C2=h.base.char.ranged.lazer,L=h.lz,ex=hx+d*8.2,ey=gy-25.5-lift,tx=L.tx,ty=L.gy-1.5,S=h.surgeT>0;
        if(L.t<C2.charge){const k=L.t/C2.charge;glow(ctx,ex,ey,1.2+2.5*k,'#ff2a1a',.35+.4*k);ctx.strokeStyle=`rgba(255,60,40,${.35+.5*k})`;ctx.lineWidth=.6;ctx.beginPath();ctx.ellipse(tx,ty+1,6*(1-k)+2,2*(1-k)+1,0,0,7);ctx.stroke();
          ctx.setLineDash([1.5,2]);ctx.strokeStyle=`rgba(255,80,60,${.25*k})`;ctx.beginPath();ctx.moveTo(ex,ey);ctx.lineTo(tx,ty);ctx.stroke();ctx.setLineDash([]);}
        else{const fl=.75+.25*Math.sin(g.t*40);const deep=L.deep?(LANES[1]-LANES[0])*1.1:0;   /* 0.12.680 (Kyle): Arc_Surge turns the lazer into a thick, dark blood-red beam with black-red crackle; Long_Range_Lens full points burns two lanes deep */
          if(S){ctx.globalCompositeOperation='source-over';ctx.strokeStyle=`rgba(40,0,6,${.55*fl})`;ctx.lineWidth=8;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(ex,ey);ctx.lineTo(tx,ty);ctx.stroke();ctx.globalCompositeOperation='lighter';}
          for(const [w,c] of (S?[[6.2,`rgba(150,0,12,${.5*fl})`],[3.4,`rgba(230,10,30,${.85*fl})`],[1.3,'rgba(255,120,120,.95)'],[.5,'rgba(255,240,240,1)']]:[[3.4,`rgba(255,20,10,${.28*fl})`],[1.7,`rgba(255,70,40,${.7*fl})`],[.7,'rgba(255,235,225,.95)']])){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(ex,ey);ctx.lineTo(tx,ty);ctx.stroke();if(deep){ctx.beginPath();ctx.moveTo(ex,ey);ctx.lineTo(tx,ty+deep);ctx.stroke();}}
          if(S){glow(ctx,ex,ey,6,'#c0001a',.55);glow(ctx,tx,ty,12,'#8a0010',.35);for(let i=0;i<2;i++){ctx.strokeStyle=i?'rgba(255,40,60,.9)':'rgba(90,0,10,.9)';ctx.lineWidth=.7;const m=Math.random();zig(ex+(tx-ex)*m,ey+(ty-ey)*m,ex+(tx-ex)*(m+.2)+(Math.random()-.5)*5,ey+(ty-ey)*(m+.2)+(Math.random()-.5)*6,4,2.4);}}
          glow(ctx,ex,ey,3,'#ff3020',.6);glow(ctx,tx,ty,(S?8.3:6.7)*.9,'#ff4010',.22);glow(ctx,tx,ty,2.2,'#fff0d0',.85);
          if(false){ctx.strokeStyle='rgba(150,220,255,.9)';ctx.lineWidth=.5;const m=Math.random();zig(ex+(tx-ex)*m,ey+(ty-ey)*m,ex+(tx-ex)*(m+.15),ey+(ty-ey)*(m+.15)+(Math.random()-.5)*4,3,1.5);}
          ctx.restore();ctx.save();fireBit(tx-d*1.5,L.gy+1,.3,4+Math.floor(g.t*12)%4,.9);fireBit(tx-d*4.5,L.gy+1,.2,4+Math.floor(g.t*12+2)%4,.7);ctx.globalCompositeOperation='lighter';}}
      if(h.jet){const bx=hx-d*9,by=gy-9-lift;for(const o of[-1.3,1.3])blueFire(bx+o,by,.3+Math.random()*.06,4+Math.floor(g.t*14+(o>0?2:0))%4,.95,1);
        glow(ctx,bx,by+5,4.5,'#3a8cff',.35);ctx.strokeStyle=`rgba(120,200,255,${.5+.2*Math.sin(g.t*20)})`;ctx.lineWidth=.9;ctx.beginPath();ctx.ellipse(hx,gy-16-lift,14,19,0,0,7);ctx.stroke();glow(ctx,hx,gy-16-lift,16,'#4aa8ff',.1);}
      if(h.nano)glow(ctx,hx,gy-15,15,'#5af0d0',.08+.05*Math.sin(g.t*8));
      if(h.surgeT>0&&!h.lz){glow(ctx,hx+d*8.2,gy-25.5-lift,2.5+Math.random(),'#d0001a',.7);if(Math.random()<.6){ctx.strokeStyle='rgba(255,40,50,.85)';ctx.lineWidth=.6;zig(hx+d*8,gy-26-lift,hx+d*(8+Math.random()*5),gy-20-lift,3,1.4);}}   /* 0.12.680: a red glare on his lens while Arc_Surge is up */
      if(h.odT!=null){glow(ctx,hx,gy-16-lift,14,'#ff6a1a',.12+.06*Math.sin(g.t*20));}
      for(const R of h.rods||[]){ctx.fillStyle='#5a6a7a';ctx.fillRect(R.x-.5,R.gy-14,1,14);glow(ctx,R.x,R.gy-14,3+Math.random(),'#7ad8ff',.8);}
      ctx.restore();}
    for(const h of g.heroes)if(h.key==='robot'&&h.drone7&&(h.alive||h.downed)){const d=(h.face||1)>0?1:-1,bx=g.heroX(h)-d*6,by=(h.gy||g.G)-20-(h.alive?(h.leapH||0)*1.2*HS:0)+Math.sin(g.t*3+1)*1.2;   /* 0.12.680 (Kyle) Battle_Drone: bobs over him (or his downed body) */
      ctx.save();ctx.fillStyle='#3a4038';ctx.fillRect(bx-3,by-1,6,2);ctx.fillStyle='#6f8a63';ctx.fillRect(bx-2,by-1,4,1);ctx.fillStyle='#1d2420';ctx.fillRect(bx+d*2,by+1,2,1);ctx.strokeStyle='rgba(200,210,200,.6)';ctx.lineWidth=.4;const sp=Math.sin(g.t*40)*2.5;for(const o of [-3,3]){ctx.beginPath();ctx.moveTo(bx+o-sp,by-1.6);ctx.lineTo(bx+o+sp,by-1.6);ctx.stroke();}ctx.globalCompositeOperation='lighter';glow(ctx,bx-d*2.5,by,1,'#7dff9a',.8);ctx.restore();}
    for(const f of g.fx){const k=f.t/f.life;
      if(f.k==='flare7'){ctx.save();ctx.globalCompositeOperation='lighter';const R=f.r*(.25+.75*Math.sqrt(k)),al=(1-k);   /* 0.12.812 flourish burst */
        ctx.strokeStyle=f.c;ctx.globalAlpha=.85*al;ctx.lineWidth=2.2*(1-k)+.6;ctx.beginPath();ctx.ellipse(f.x,f.gy-4,R,R*.38,0,0,7);ctx.stroke();
        ctx.globalAlpha=.4*al;ctx.lineWidth=5*(1-k);ctx.beginPath();ctx.ellipse(f.x,f.gy-4,R*.8,R*.3,0,0,7);ctx.stroke();
        glow(ctx,f.x,f.gy-16,10+10*(1-k),f.c,.55*al);ctx.globalAlpha=al;ctx.fillStyle=f.c;for(let i=0;i<10;i++){const a=i*.628+f.x,rr=R*(.6+.4*((i*37)%10)/10);ctx.fillRect(f.x+Math.cos(a)*rr-1,f.gy-4+Math.sin(a)*rr*.38-1-k*10*((i%3)+1),2,2);}
        ctx.restore();continue;}
      if(f.k==='dashghost'){const d=f.face||1;ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(154,230,255,${.55*(1-k)})`;ctx.lineWidth=1;for(const [yy,ln] of [[-20,10],[-13,14],[-6,9]]){ctx.beginPath();ctx.moveTo(f.x-d*4,f.gy+yy);ctx.lineTo(f.x-d*(4+ln*(1-k*.5)),f.gy+yy);ctx.stroke();}ctx.restore();continue;}   /* 0.12.808 Dash speed lines */
      if(f.k==='gbpull'){ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';const now=performance.now()/1000,a0=.55+.45*(f.a||0);   /* 0.12.805 (Kyle): Grave_Bite's wicked red life-drain tether */
        for(const [w,c,amp,ph] of [[4,'rgba(140,0,20,'+(.35*a0)+')',5,0],[2,'rgba(255,40,60,'+(.6*a0)+')',3.5,1.7],[.9,'rgba(255,110,110,'+(.8*a0)+')',2,3.1]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();for(let i=0;i<=14;i++){const u=i/14,x=f.x0+(f.x1-f.x0)*u,y=f.y0+(f.y1-f.y0)*u+Math.sin(u*9+now*18+ph)*amp*Math.sin(u*Math.PI);if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);}ctx.stroke();}
        glow(ctx,f.x0,f.y0,6,'#ff2030',.5*a0);glow(ctx,f.x1,f.y1,4,'#ff4050',.45*a0);
        for(let i=0;i<4;i++){const u=((now*2.2+i/4)%1),x=f.x0+(f.x1-f.x0)*u,y=f.y0+(f.y1-f.y0)*u+Math.sin(u*9+now*18)*3*Math.sin(u*Math.PI);ctx.fillStyle='rgba(255,70,80,.9)';ctx.fillRect(x-1,y-1,2,2);}
        ctx.restore();continue;}
      if(f.k==='gborb'){if(f.t<(f.d||0))continue;const u=Math.min(1,(f.t-(f.d||0))/Math.max(.05,f.life-(f.d||0))),e=u*u*(3-2*u),x=f.x0+(f.x1-f.x0)*e,y=f.y0+(f.y1-f.y0)*e-Math.sin(u*Math.PI)*(8+(f.w||0));ctx.save();ctx.globalCompositeOperation='lighter';
        glow(ctx,x,y,3.5*(1-.5*u),'#ff1a2a',.7);ctx.fillStyle='rgba(255,90,90,'+(1-u*.6)+')';ctx.fillRect(x-1,y-1,2,2);ctx.restore();continue;}
      if(f.k==='tesla'){ctx.save();ctx.globalCompositeOperation='lighter';for(const [w,c] of [[2.2,f.c||'rgba(60,160,255,.55)'],[.8,'rgba(220,245,255,1)']]){ctx.strokeStyle=c;ctx.globalAlpha=f.c&&w>1?.6:1;ctx.lineWidth=w;zig(f.x0,f.y0,f.x1,f.y1,Math.max(3,Math.round(Math.abs(f.x1-f.x0)/8)),2.4);}glow(ctx,f.x1,f.y1,3,f.c||'#7ad8ff',.6);if(f.ball0){const pu=.8+.2*Math.sin(performance.now()/60);glow(ctx,f.x0,f.y0,3.2*pu,'#7ad8ff',.75);ctx.fillStyle='rgba(225,248,255,.95)';ctx.beginPath();ctx.arc(f.x0,f.y0,1.6*pu,0,7);ctx.fill();}ctx.restore();continue;}   /* 0.12.805 (Kyle): a small crackling ball where the lightning leaves Warhound */
      if(f.k==='gwave'){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=1-k;const R=8+6*k;for(const [w,c] of [[3,'rgba(40,220,90,.55)'],[1.1,'rgba(200,255,210,.95)']]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.arc(f.x-f.dir*4,f.gy-9,R,f.dir>0?-1.2:Math.PI+1.2,f.dir>0?1.2:Math.PI-1.2,f.dir<0);ctx.stroke();}ctx.restore();continue;}
      if(f.k==='arc'){const d=f.dir,cx=f.x+d*6,cy=f.gy-10,R=f.big?13:10;ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=1-k;ctx.lineCap='round';
        for(const [w,c] of [[3.2,'rgba(30,140,255,.6)'],[1.3,'rgba(200,245,255,.95)']]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();const a0=d>0?-1.25:Math.PI+1.25,a1=d>0?1.1:Math.PI-1.1,s=a0+(a1-a0)*Math.min(1,k*2.2);ctx.arc(cx-d*4,cy,R,Math.min(a0,s),Math.max(a0,s));ctx.stroke();}
        ctx.strokeStyle='rgba(170,230,255,.9)';ctx.lineWidth=.6;zig(cx,cy-8,cx+d*6,cy+6,4,1.6);ctx.restore();continue;}
      if(f.k==='bolt'){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=1-k;for(const [w,c] of (f.c==='y'?[[2.4,'rgba(255,220,60,.7)'],[.8,'rgba(255,255,220,1)']]:f.c==='v'?[[2.4,'rgba(140,50,255,.7)'],[.8,'rgba(230,200,255,1)']]:[[2.4,'rgba(40,150,255,.7)'],[.8,'rgba(230,250,255,1)']])){ctx.strokeStyle=c;ctx.lineWidth=w;for(let i=1;i<f.pts.length;i++){const [a,b]=f.pts[i-1],[x,y]=f.pts[i];zig(a,b,x,y,5,2.2);}}
        for(const [x,y] of f.pts)glow(ctx,x,y,3,'#6fd0ff',.4*(1-k));ctx.restore();continue;}
      if(f.k==='puff'){const r=(1.2+2.6*k)*f.s;puffAt(f.x-1.5*k,f.y-3*k,r,.55*(1-k),k<.15?'#ffb860':'#aab4bd');continue;}}
    for(const M of g.missiles||[]){const u=Math.min(1,M.t/M.T),du=.02;const nx=M.x0+(M.tx-M.x0)*Math.min(1,u+du),nh=(1-Math.min(1,u+du))*23+46*Math.sin(Math.PI*Math.min(1,u+du));
      const y=M.gyNow-M.hgt,ang=Math.atan2(-(nh-M.hgt),nx-M.x);ctx.save();ctx.translate(M.x,y);ctx.rotate(ang);
      ctx.fillStyle=M.emp?'#2a3a5a':'#2f3a33';ctx.fillRect(-3.5,-1,6,2);ctx.fillStyle=M.emp?'#5aa8ff':'#6f8a63';ctx.fillRect(-3,-1,4.5,1);ctx.fillStyle=M.emp?'#bfe8ff':'#c84a2a';ctx.fillRect(2.5,-1,1.5,2);ctx.fillStyle='#1d2420';ctx.fillRect(-4.5,-1.8,1.5,3.6);   // body, stripe, red nose, fins
      ctx.globalCompositeOperation='lighter';if(M.emp){glow(ctx,0,0,5,'#3a8cff',.45);ctx.strokeStyle='rgba(150,220,255,.9)';ctx.lineWidth=.5;zig(-3,-3,3,3,3,1.5);}glow(ctx,-5,0,2.2,M.emp?'#49c8ff':'#ff9a30',.7);glow(ctx,-4.6,0,1,'#fff0b0',1);ctx.restore();}
    for(const N of g.nades||[]){const y=N.gyNow-N.hgt;ctx.save();ctx.translate(N.x,y);ctx.rotate(N.t*14);ctx.fillStyle='#3d4a40';ctx.fillRect(-1.5,-1.5,3,3);ctx.fillStyle='#9aa69a';ctx.fillRect(-1.5,-1.5,1,1);ctx.restore();
      if(Math.random()<.5)puffAt(N.x,y,.9,.5);}
    for(const S of g.clouds||[]){if(S.A&&S.A.sprite&&ATLAS.smoke){const M=ATLAS.smoke,k=S.t/S.life,sc=S.r*2.1/120,sd=S.seed||0;   /* 0.12.199 (Kyle): the pack's smoke: puffs up, then the full-cloud middle frames are reused as slow, drifting, mirrored variations so it hangs there, then it thins out */
        if(S.t<.9){drawUnit(ctx,M,Math.min(13,Math.floor(S.t/.9*14)),S.x,S.gy+3,sc,.9,0,0,false);continue;}
        if(k>=.86){const fr=Math.min(M.n-1,18+Math.floor((k-.86)/.14*4));drawUnit(ctx,M,fr,S.x,S.gy+3,sc,.9,0,0,(sd%2)===1);continue;}
        const L=[[0,0,1,.9,.35],[-.42,1.5,.72,.7,.5],[.4,1,.68,.65,.62]];ctx.save();
        for(let i=0;i<L.length;i++){const [ox,oy,ss,al,sp]=L[i];const ph=g.t*sp+sd*.37+i*1.7,a=Math.floor(ph),u=ph-a;const f1=13+(a+i)%5,f2=13+(a+i+1)%5,fl=((a+i+sd)%2)===1,dx=Math.sin(g.t*.4+i*2)*2;
          drawUnit(ctx,M,f1,S.x+ox*S.r+dx,S.gy+3+oy,sc*ss,al*(1-u),0,0,fl);drawUnit(ctx,M,f2,S.x+ox*S.r+dx,S.gy+3+oy,sc*ss,al*u,0,0,!fl);}
        ctx.restore();continue;}   /* 0.12.199 the Soldier's smoke: the pack's own cloud sprite, puffing up, hanging, then thinning out */
      const k=S.t/S.life,grow=Math.min(1,S.t/.45),fade=k>.8?(1-k)/.2:1;let sd=S.seed;const rnd=()=>{sd=(sd*9301+49297)%233280;return sd/233280;};
      for(let i=0;i<26;i++){const a=rnd()*6.28,rr=Math.sqrt(rnd())*S.r*grow,ox=Math.cos(a)*rr+Math.sin(g.t*.8+i)*2,oy=Math.sin(a)*rr*.32-6-rnd()*10*grow+Math.cos(g.t*.6+i)*1.2;
        const r=(4+rnd()*5)*grow*(k>.8?.7+.3*fade:1);if(k>.8&&rnd()<(1-fade))continue;puffAt(S.x+ox,S.gy+oy,r,.62*fade,i%3?'#b8c2ca':'#9aa6b0');}}};
  const darkFx=()=>{
    for(const f of g.fx){const k=f.t/f.life;
      if(f.k==='dread'){ctx.save();ctx.globalAlpha=(1-k)*.8;ctx.strokeStyle='#8a3cff';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(f.x,f.gy-2,f.r*k,f.r*k*.3,0,0,7);ctx.stroke();
        ctx.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const a=i*1.05+k*2,rr=f.r*k*.8;ctx.fillStyle='rgba(170,90,255,.8)';ctx.fillRect(f.x+Math.cos(a)*rr,f.gy-8-Math.sin(a)*rr*.3-k*10,1.5,1.5);}ctx.restore();continue;}
      if(f.k==='soul'){const e=1-Math.pow(1-k,2),x=f.x+(f.tx-f.x)*e,y=f.y+(f.ty-f.y)*e-Math.sin(Math.PI*k)*10;ctx.save();ctx.globalCompositeOperation='lighter';glow(ctx,x,y,3,'#a060ff',.5*(1-k*.5));glow(ctx,x,y,1.2,'#f0d8ff',.9);ctx.restore();continue;}}
    for(const e of g.enemies){if(e.dead||e.mcPup)continue;const y=(e.gy!=null?e.gy:g.G)-12;
      if(e.hexT>0){ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const a=g.t*4+i*2.1;ctx.fillStyle='rgba(150,60,255,.75)';ctx.fillRect(e.x+Math.cos(a)*5,y-4+Math.sin(a*1.3)*6,1.2,1.2);}glow(ctx,e.x,y,6,'#6a20c0',.12);ctx.restore();}
      if(e.fearT>0){ctx.fillStyle='#c080ff';ctx.fillRect(Math.round(e.x)-.5,Math.round(y-18),1,3);ctx.fillRect(Math.round(e.x)-.5,Math.round(y-14),1,1);}}
    for(const h of g.alive())if(h.key==='cultist'&&!(h.riseT>0)){const d=h.face||1,ey=(h.gy||g.G)-14.6;ctx.save();ctx.globalCompositeOperation='lighter';for(const ox of[-.1,1.7])glow(ctx,g.heroX(h)+d*(1.2+ox),ey,1.3,'#ff2a20',.32+.12*Math.sin(g.t*3+ox));ctx.restore();}   // his eyes glow red in the dark
    for(const h of g.alive())if(h.defib){const x=Math.round(g.heroX(h)+(h.medkit?12:6)),y=Math.round((h.gy||g.G)-31);ctx.fillStyle='#202020';ctx.fillRect(x-1,y-1,5,5);ctx.fillStyle='#f2d23a';ctx.fillRect(x,y,3,3);ctx.fillStyle='#202020';ctx.fillRect(x+1,y,1,2);ctx.fillRect(x,y+1,1,1);ctx.fillRect(x+2,y+1,1,1);}   /* carrying a Defibrillator: a little yellow pad with a bolt */
    for(const h of g.alive())if(h.nestKit&&!h.nestThrow){const x=Math.round(g.heroX(h)-7),y=Math.round((h.gy||g.G)-31);ctx.fillStyle='#3a2c18';ctx.fillRect(x-1,y-1,6,5);ctx.fillStyle='#b89c68';ctx.fillRect(x,y,4,3);ctx.fillStyle='#8a7048';ctx.fillRect(x,y+1,4,.6);}   /* 0.12.104 carrying the Sandbag Wall: a little burlap bag */
    for(const h of g.alive())if(h.medkit){const x=Math.round(g.heroX(h)+6),y=Math.round((h.gy||g.G)-31);ctx.fillStyle='#202020';ctx.fillRect(x-1,y-1,5,5);ctx.fillStyle='#f2f2f2';ctx.fillRect(x,y,3,3);ctx.fillStyle='#e02020';ctx.fillRect(x+1,y,1,3);ctx.fillRect(x,y+1,3,1);}   /* carrying an ambulance Medkit */
    for(const h of g.alive()){if(h.kit&&h.kit.length){const y=(h.gy||g.G)-30;h.kit.forEach((it,i)=>{const x=g.heroX(h)-3+i*3;if(it==='med'){ctx.fillStyle='#f0f0f0';ctx.fillRect(x,y-1,2,2);ctx.fillStyle='#e02020';ctx.fillRect(x+.5,y-.5,1,1);}else{ctx.fillStyle='#ffd23f';ctx.fillRect(x,y-1.5,1.5,2.5);ctx.fillStyle='#404040';ctx.fillRect(x+.2,y-2,1,.6);}});}
      if(h.herbs>0){const y=(h.gy||g.G)-30;for(let i=0;i<h.herbs;i++){const x=g.heroX(h)-3+i*3;ctx.fillStyle='#2e7a2a';ctx.fillRect(x,y,2,1.5);ctx.fillStyle='#8fe36a';ctx.fillRect(x,y-.6,1.2,1);}}   // Scavenger: herbs carried
      if(h.herbT>0&&Math.random()<.4){ctx.fillStyle='rgba(140,230,110,.8)';ctx.fillRect(g.heroX(h)-5+Math.random()*10,(h.gy||g.G)-6-Math.random()*16,1,1);}}
    for(const f of g.fx)if(f.k==='herbget'){const k=f.t/f.life;ctx.save();ctx.globalAlpha=1-k;ctx.fillStyle={med:'#f2f2f2',bat:'#7fe0ff',defib:'#f2d23a'}[f.kit]||'#8fe36a';ctx.fillRect(f.x-1,f.y-k*6,3,2);ctx.fillStyle='#2e7a2a';ctx.fillRect(f.x,f.y-k*6+1,1,2);ctx.restore();}
    for(const h of g.alive()){const A=h.search?[h.search.t,h.search.T||1.5,h.search.trap||h.search.disarm?'#9ad0ff':'#e8ecf2','#8a92a0']:h.setting?[h.setting.t,h.setting.T,'#ffc070','#a06030']:h.planting?[h.planting.t,h.planting.T,'#ffc070','#a06030']:null;if(!A)continue;   /* 0.12.55: one progress bar for every timed action: searching (silver), defusing / alarms (blue), planting (amber) */
      const k=Math.min(1,A[0]/A[1]),x=Math.round(g.heroX(h)+8),y0=Math.round((h.gy||g.G)-14),H=12;ctx.fillStyle='#000b';ctx.fillRect(x-1,y0-H-1,4,H+2);const f=Math.round(H*k);const gr=ctx.createLinearGradient(x,0,x+2,0);gr.addColorStop(0,A[2]);gr.addColorStop(1,A[3]);ctx.fillStyle=gr;ctx.fillRect(x,y0-f,2,f);}   // searching: a silver bar rising beside him
    for(const h of g.alive())if(h.shellT>0){ctx.save();ctx.globalAlpha=.55;ctx.fillStyle='#3e7a3a';ctx.beginPath();ctx.ellipse(g.heroX(h),(h.gy||g.G)-9,10,10,0,Math.PI,0);ctx.fill();ctx.strokeStyle='#9be07a';ctx.lineWidth=1;ctx.stroke();ctx.restore();}   // Shell Up
    for(const e of g.enemies)if(!e.dead&&e.webT>0){e.webT-=1/60;const y=(e.gy!=null?e.gy:g.G)-10;ctx.save();ctx.strokeStyle='rgba(235,240,255,.7)';ctx.lineWidth=.6;for(let i=0;i<4;i++){const a=i*.8;ctx.beginPath();ctx.moveTo(e.x-6*Math.cos(a),y-6*Math.sin(a));ctx.lineTo(e.x+6*Math.cos(a),y+6*Math.sin(a));ctx.stroke();}ctx.restore();}   // webbed
    for(const h of g.alive())if(h.pactT>0){const gy=h.gy||g.G,p=.5+.5*Math.sin(g.t*8);ctx.save();ctx.globalAlpha=Math.min(1,h.pactT)*(.45+.3*p);ctx.strokeStyle='#d0202a';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(g.heroX(h),gy,9,2.4,0,0,7);ctx.stroke();ctx.restore();}};
  if(g.nailFields)for(const F of g.nailFields){const al=Math.min(1,F.t/.6);ctx.save();ctx.globalAlpha=al;let r=F.seed;const n=Math.round((F.x1-F.x0)/3);for(let i=0;i<n;i++){r=(r*9301+49297)%233280;const q=r/233280;const x=F.x0+(F.x1-F.x0)*((i+q)/n),y=F.gy-1+(q-.5)*4;ctx.fillStyle='#9aa0aa';ctx.fillRect(Math.round(x),Math.round(y),2,1);ctx.fillStyle='#e8ecf2';ctx.fillRect(Math.round(x),Math.round(y),1,1);}ctx.restore();}   /* 0.12.211 nails on the ground */
  for(const h of g.alive())if(h.wallT>0){const fw=h.face||1,x=g.heroX(h)+fw*9,gy=h.gy||g.G,p=.6+.4*Math.sin(g.t*6);ctx.save();ctx.globalAlpha=.22*p;ctx.fillStyle='#c0303a';ctx.beginPath();ctx.ellipse(x,gy-16,4,17,0,0,7);ctx.fill();ctx.globalAlpha=.55*p;ctx.strokeStyle='#ff6a6a';ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(x,gy-16,4,17,0,fw>0?-1.4:1.7,fw>0?1.4:4.6);ctx.stroke();   /* 0.12.214 Shield_Wall: a crimson wall of force in front of the shield */
      if(h.wallDrag>0){for(let i=0;i<3;i++){ctx.globalAlpha=.7;ctx.fillStyle=Math.random()<.5?'#ffd27a':'#fff2c0';ctx.fillRect(x-fw*(2+Math.random()*4),gy-1-Math.random()*2,1,1);}ctx.globalAlpha=.35;ctx.fillStyle='#8a7a6a';ctx.beginPath();ctx.ellipse(g.heroX(h)-fw*4,gy-1,5+Math.random()*2,1.5,0,0,7);ctx.fill();}   // shield scraping the ground + dust at his feet while he drags forward
      ctx.restore();}
  for(const K of g.crosses||[])crossLight(ctx,g,K);   /* 0.12.972 */
  for(const Z of g.zones7||[]){const P=Z.P,a=Math.min(1,(P.T-Z.t)/.5,Z.t/.2);if(Z.id==='od_mist'){graveMist(ctx,g,Z,a,0);continue;}if(Z.id==='fa_dawn'){dawnLight(ctx,g,Z,a);continue;}ctx.save();ctx.globalAlpha=.28*a;ctx.fillStyle=Z.c||'#ffd23f';ctx.beginPath();ctx.ellipse(Z.x,Z.gy,P.r,P.r*.32,0,0,7);ctx.fill();ctx.globalAlpha=.7*a;ctx.strokeStyle=Z.c||'#ffd23f';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(Z.x,Z.gy,P.r*(.85+.15*Math.sin(g.t*6)),P.r*.3,0,0,7);ctx.stroke();ctx.restore();}   /* 0.12.694 tree-7 skill zones */
  for(const U of g.sum7||[]){if(U.x==null)continue;ctx.save();const al=Math.min(1,(U.P.T-U.t)/.4,U.t/.25);ctx.globalAlpha=al;const sz=U.big?16:11,hop=U.mel&&U.walk?Math.abs(Math.sin(U.walk*12))*2:Math.sin(g.t*5+U.off)*1.2,lift=U.fly?16+Math.sin(g.t*4+U.off)*2:0,lun=U.hitT>0?(U.face||1)*3:0;   /* tree-7 summons (0.12.809: shadow, a hop while running, a lunge when they hit) */
    ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(U.x,U.gy,sz*.35,sz*.12,0,0,7);ctx.fill();
    if(U.P.c){ctx.globalCompositeOperation='lighter';glow(ctx,U.x+lun,U.gy-sz*.45-lift-hop,sz*.45,U.P.c,.25*al);ctx.globalCompositeOperation='source-over';}
    ctx.font=sz+'px serif';ctx.textAlign='center';ctx.textBaseline='alphabetic';if(U.mel&&(U.face||1)<0){ctx.translate(U.x+lun,0);ctx.scale(-1,1);ctx.fillText(U.icon,0,U.gy-lift-hop-1);}else ctx.fillText(U.icon,U.x+lun,U.gy-lift-hop-1);ctx.restore();}
  for(const P of g.pools||[]){const cx=(P.x0+P.x1)/2,w=(P.x1-P.x0)/2;ctx.save();ctx.globalAlpha=P.fire>0?.9:Math.min(.85,(P.t||1)/2);ctx.fillStyle='#120e10';ctx.beginPath();ctx.ellipse(cx,P.gy,w,P.dz*.7,0,0,7);ctx.fill();ctx.fillStyle='rgba(120,90,160,.35)';ctx.beginPath();ctx.ellipse(cx-w*.3,P.gy-.6,w*.35,P.dz*.25,0,0,7);ctx.fill();   /* 0.12.216 oil pool: black and glossy, with a purple sheen */

      ctx.restore();}
  /* 0.12.644 oil barrels are depth-sorted now */
  /* 0.12.644 the radio is depth-sorted now */
  const iaiWaves=()=>{for(const W of (g.waves||[])){const x=W.x,y=W.gy-14,d=W.dir,fade=Math.min(1,W.left/20+.25);ctx.save();
      if(W.mount){const yy=W.gy-9;for(let k=0;k<3;k++){ctx.globalAlpha=fade*(.2-.05*k);ctx.fillStyle='#8cff46';ctx.beginPath();ctx.ellipse(x-d*k*5,yy,3.5,9-k*1.5,0,d>0?-Math.PI/2:Math.PI/2,d>0?Math.PI/2:Math.PI*1.5);ctx.fill();}   /* 0.12.452 Cheez's mounted chop wave: smaller, beam-katana green */
        ctx.globalAlpha=fade*.9;ctx.strokeStyle='#8cff46';ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(x,yy,3.5,9,0,d>0?-Math.PI/2:Math.PI/2,d>0?Math.PI/2:Math.PI*1.5);ctx.stroke();ctx.strokeStyle='#f0ffe0';ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(x+d*.8,yy,2.8,7.5,0,d>0?-Math.PI/2:Math.PI/2,d>0?Math.PI/2:Math.PI*1.5);ctx.stroke();ctx.restore();continue;}   /* 0.12.236 Cheez: the Iaijutsu wave, a cyan crescent with a trail */
      for(let k=0;k<3;k++){const tx=x-d*k*7;ctx.globalAlpha=fade*(.18-.05*k);ctx.fillStyle='#3af0ff';ctx.beginPath();ctx.ellipse(tx,y,5,15-k*2,0,d>0?-Math.PI/2:Math.PI/2,d>0?Math.PI/2:Math.PI*1.5);ctx.fill();}
      ctx.globalAlpha=fade*.9;ctx.strokeStyle='#3af0ff';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,5,14,0,d>0?-Math.PI/2:Math.PI/2,d>0?Math.PI/2:Math.PI*1.5);ctx.stroke();
      ctx.strokeStyle='#e8ffff';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(x+d,y,4,12,0,d>0?-Math.PI/2:Math.PI/2,d>0?Math.PI/2:Math.PI*1.5);ctx.stroke();ctx.restore();}};
  const banners=()=>{for(const B of (g.banners||[])){const x=Math.round(B.x),y=Math.round(B.gy),fade=Math.min(1,B.t/.6,(B.T-B.t)/.3+.2);ctx.save();ctx.globalAlpha=fade;   /* 0.12.234 Cheez: Host_With_The_Most neon DICE BOYS banner: a still pole, the cloth waves */
      ctx.globalAlpha=fade*.1;ctx.fillStyle='#8cff46';ctx.beginPath();ctx.ellipse(x,y-1,B.r,6,0,0,Math.PI*2);ctx.fill();ctx.globalAlpha=fade;
      ctx.fillStyle='#2a2a36';ctx.fillRect(x,y-44,2,44);ctx.fillStyle='#3af0ff';ctx.fillRect(x,y-45,2,1);ctx.fillRect(x-1,y-46,4,1);
      const W=26,Hh=12;for(let i=0;i<W;i++){const o=Math.round(Math.sin(g.t*5-i*.35)*1.5*(i/W));ctx.fillStyle=i%2?'#0c2410':'#102c14';ctx.fillRect(x+2+i,y-43+o,1,Hh);ctx.fillStyle='#8cff46';ctx.fillRect(x+2+i,y-43+o,1,1);ctx.fillRect(x+2+i,y-44+Hh+o,1,1);}
      ctx.fillStyle='#3af0ff';ctx.font='bold 5px monospace';ctx.textBaseline='middle';const txt=['DICE','BOYS'];txt.forEach((t,j)=>{for(let c=0;c<t.length;c++){const cx=x+5+c*5,o=Math.round(Math.sin(g.t*5-(cx-x)*.35)*1.5*((cx-x)/W));ctx.fillText(t[c],cx,y-40+j*6+o);}});
      ctx.restore();}};
  const druidFx=()=>{for(const f of g.fx){const k=f.t/f.life;
      if(f.k==='smash'){const R=f.r*Math.min(1,k/.35),a=1-k;ctx.save();   /* 0.12.236 Warhound jetpack landing: a dust-and-rock ground smash */
        ctx.globalAlpha=a*.55;ctx.strokeStyle='#d9c7a0';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.gy,R,R*.22,0,0,Math.PI*2);ctx.stroke();
        ctx.globalAlpha=a*.25;ctx.fillStyle='#8a7a5c';ctx.beginPath();ctx.ellipse(f.x,f.gy,R*.85,R*.18,0,0,Math.PI*2);ctx.fill();ctx.restore();
        for(let i=0;i<14;i++){const ang=i/14*Math.PI*2+f.x,d=R*(.35+.6*((i*37%10)/10)),px=f.x+Math.cos(ang)*d,py=f.gy+Math.sin(ang)*d*.22-Math.sin(Math.min(1,k*1.4)*Math.PI)*(4+i%4*2);puffAt(px,py-2,(1.6+2.4*k)*(1+(i%3)*.3),.5*(1-k),i%2?'#b9a27a':'#9c8a68');}
        ctx.globalAlpha=Math.max(0,1-k*1.6);ctx.fillStyle='#5a4a36';for(let i=0;i<10;i++){const dir=i%2?1:-1,px=f.x+dir*R*k*(.4+(i%5)*.15),py=f.gy-6-Math.sin(k*Math.PI)*(8+i%4*3);ctx.fillRect(Math.round(px),Math.round(py),1+(i%2),1+(i%2));}ctx.globalAlpha=1;continue;}
      if(f.k==='iaicut'){const a=1-k;ctx.save();ctx.globalAlpha=a;ctx.fillStyle='#3af0ff';const x0=Math.min(f.x0,f.x1),w=Math.abs(f.x1-f.x0);ctx.fillRect(x0,f.gy,w,1);ctx.globalAlpha=a*.4;ctx.fillRect(x0,f.gy-1,w,3);ctx.globalAlpha=a*.8;ctx.fillStyle='#fff';ctx.fillRect(x0+w*k,f.gy,Math.max(2,w*.2*(1-k)),1);ctx.restore();continue;}   /* 0.12.234 Iaijutsu: a thin cyan cut line through the lane */
      if(f.k==='chopwave'){const d=f.dir,front=Math.min(1,k/.55)*f.len,gy=f.gy;ctx.save();   /* 0.12.222 Ground_Chop: a tall wave of torn earth racing ahead: jagged rock spikes erupt at the front and crumble behind it, dust and chunks fly */
        const N=Math.ceil(f.len/3);for(let i=0;i<N;i++){const px=i*3;if(px>front)break;const age=(front-px)/f.len,life=Math.max(0,1-age*2.2-(k>.7?(k-.7)/.3:0));if(life<=0)continue;
          const hgt=(11+((i*7+f.seed)%5)*3.6)*life*(px>front-6?1.3:1),x=f.x0+d*px;ctx.globalAlpha=Math.min(1,life*1.4);
          ctx.fillStyle='#1a0e08';ctx.beginPath();ctx.moveTo(x-2.8,gy);ctx.lineTo(x+d*.8,gy-hgt);ctx.lineTo(x+2.8,gy);ctx.fill();ctx.fillStyle='#c8925a';ctx.beginPath();ctx.moveTo(x-1.6,gy);ctx.lineTo(x+d*.8,gy-hgt+1.5);ctx.lineTo(x+.6,gy);ctx.fill();ctx.fillStyle='#ffe0b0';ctx.fillRect(Math.round(x+d*.4),Math.round(gy-hgt+1),1,1);}
        const fx=f.x0+d*front;if(k<.6){glow(ctx,fx,gy-10,14,'#ffb060',.35*(1-k/.6));ctx.globalAlpha=.55*(1-k/.6);ctx.fillStyle='#c8a878';ctx.beginPath();ctx.ellipse(fx,gy-3,7,5,0,0,7);ctx.fill();ctx.globalAlpha=.35;ctx.strokeStyle='#ffe0a0';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(fx,gy-8,3,10,0,0,7);ctx.stroke();
          for(let j=0;j<5;j++){const r=((j*53+f.seed*7)%97)/97,q=(k*3+r)%1;ctx.globalAlpha=1-q;ctx.fillStyle=j%2?'#6a4a30':'#b08860';ctx.fillRect(Math.round(fx-d*q*6+(r-.5)*8),Math.round(gy-4-q*16*(.6+r)),2,2);}}
        ctx.restore();continue;}
      if(f.k==='toolbox'){const u=Math.min(1,k),x=f.x0+(f.x1-f.x0)*u,y=(f.gy0+(f.gy1-f.gy0)*u)-16-Math.sin(Math.PI*u)*22;ctx.save();ctx.translate(x,y);ctx.rotate(u*9*(f.x1>=f.x0?1:-1));   /* 0.12.207 Edward's Toolbox_Toss: a red toolbox tumbling end over end */
        ctx.fillStyle='#1a0c0c';ctx.fillRect(-4.5,-3,9,6);ctx.fillStyle='#c0302a';ctx.fillRect(-4,-2.5,8,5);ctx.fillStyle='#e85a4a';ctx.fillRect(-4,-2.5,8,1);ctx.fillStyle='#9aa0a8';ctx.fillRect(-1.5,-4,3,1.2);ctx.fillRect(-.5,-.5,1,1);ctx.restore();continue;}
      if(f.k==='fswipe'){const d=f.dir,e=1-Math.pow(1-Math.min(1,k/.5),3),al=k<.55?1:Math.max(0,1-(k-.55)/.45),cx=f.x,cy=f.gy-13,R=f.r;   /* 0.12.201 Fireman cleave: a big vicious crescent with gore streaks */
        ctx.save();ctx.globalAlpha=al;const a0=-1.25,a1=a0+2.5*e;const A0=d>0?a0:Math.PI-a0,A1=d>0?a1:Math.PI-a1;
        for(const [w,col,rr] of [[6,'rgba(90,10,10,.55)',R],[3.6,'rgba(220,60,30,.8)',R-1],[1.4,'rgba(255,220,180,.95)',R-1.5],[1,'rgba(160,20,20,.8)',R*.72]]){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.ellipse(cx,cy,rr,rr*.62,0,Math.min(A0,A1),Math.max(A0,A1));ctx.stroke();}
        if(k>.25){ctx.fillStyle='rgba(170,10,20,'+(.9*al)+')';for(let i=0;i<7;i++){const q=(i*37%11)/11,aa=a0+2.5*q,ex=cx+d*Math.cos(aa)*R*(1+.25*k),ey=cy+Math.sin(aa)*R*.62+k*6;ctx.fillRect(ex,ey,1.3,1.3);}}
        ctx.restore();continue;}
      if(f.k==='claw'){const d=f.dir,e=1-Math.pow(1-Math.min(1,k/.55),3);const span=Math.max(6,Math.abs(f.tx-f.x));const cx=f.x+d*(span*e),cy=f.gy-11-2*Math.sin(Math.PI*e);
        const s=(.55+.55*e)*(k>.7?1-(k-.7)/.3*.3:1),al=k<.7?1:Math.max(0,1-(k-.7)/.3);ctx.save();ctx.globalAlpha=al;ctx.globalCompositeOperation='lighter';
        glow(ctx,cx,cy,9*s,'#4dff7a',.28);
        ctx.lineCap='round';
        for(const [w,col] of [[2.4*s,'rgba(60,220,110,.55)'],[1.1*s,'rgba(200,255,200,.95)']]){ctx.strokeStyle=col;ctx.lineWidth=w;
          ctx.beginPath();ctx.ellipse(cx-d*2*s,cy,2.6*s,3.2*s,0,0,7);ctx.stroke();   // palm
          for(let i=0;i<4;i++){const oy=(i-1.5)*2.3*s;ctx.beginPath();ctx.moveTo(cx,cy+oy*.7);ctx.quadraticCurveTo(cx+d*4.5*s,cy+oy-1.2*s,cx+d*6.5*s,cy+oy+1.6*s);ctx.stroke();}}   // four hooked talons
        if(k>.45){const q=(k-.45)/.55;ctx.strokeStyle=`rgba(170,255,170,${.9*(1-q)})`;ctx.lineWidth=.9;for(let i=0;i<3;i++){const ox=f.tx+(i-1)*2.2;ctx.beginPath();ctx.moveTo(ox-d*2,f.gy-17+i);ctx.lineTo(ox+d*3,f.gy-6+i);ctx.stroke();}}   // three claw rakes on the target
        ctx.restore();continue;}
      if(f.k==='mend'){ctx.save();ctx.globalCompositeOperation='lighter';const y=f.gy-14-k*10;glow(ctx,f.x,y,8*(1-k)+3,'#5dff6a',.4*(1-k));ctx.fillStyle=`rgba(150,255,140,${1-k})`;ctx.fillRect(f.x-1,y-4,2,8);ctx.fillRect(f.x-4,y-1,8,2);ctx.fillStyle=`rgba(235,255,230,${1-k})`;ctx.fillRect(f.x-.5,y-.5,1,1);
        for(let i=0;i<5;i++){const a=i*1.26+f.t*3;ctx.fillStyle=`rgba(120,230,110,${.8*(1-k)})`;ctx.fillRect(f.x+Math.cos(a)*(6+k*6),f.gy-6-k*16-i*2,1,1);}ctx.restore();}
      if(f.k==='thorn'&&f.t>=0){const T=THORNS[f.v%4];const up=Math.min(1,f.t/.15),dn=k>.75?(1-k)/.25:1;const sc=.17*up;ctx.save();ctx.globalAlpha=dn;drawUnit(ctx,T,0,f.x,f.gy+1+(1-dn)*6,sc,null,0,0,false);ctx.restore();}}
    for(const h of g.alive())if(h.hotT>0){const el=8-h.hotT;const fr=el<1.2?Math.min(6,Math.floor(el/1.2*7)):4+Math.floor(g.t*5)%3;ctx.save();ctx.globalCompositeOperation='lighter';
      drawUnit(ctx,VINE,fr,g.heroX(h),(h.gy||g.G)+2,.11,h.hotT<.6?h.hotT/.6:.9,0,0,false);ctx.restore();}
    for(const T of g.cyclones||[]){const A=T.A,fr=T.t<A.dur?Math.floor(T.t*10)%10:Math.min(15,10+Math.floor((T.t-A.dur)/.35*6));ctx.save();ctx.globalCompositeOperation='lighter';
      const tsc=.36*Math.sqrt((A.inR||12)/12);if(A.chill)ctx.filter='grayscale(1) sepia(1) hue-rotate(170deg) saturate(3) brightness(1.15)';drawUnit(ctx,TORN,fr,T.x,T.gy+2,tsc,1,0,0,false);ctx.filter='none';if(A.chill&&T.t<A.dur){ctx.fillStyle='#e8f8ff';for(let i=0;i<6;i++){const ph=(g.t*1.3+i/6)%1,an=g.t*6+i*1.05;ctx.globalAlpha=1-ph;ctx.fillRect(Math.round(T.x+Math.cos(an)*(4+ph*14)*tsc/.36),Math.round(T.gy-2-ph*34*tsc/.36),1,1);}ctx.globalAlpha=1;}ctx.restore();}};   /* 0.12.818: Howling_Winds makes it bigger, Freezing_Winds makes it icy */
  const poultices=()=>{for(const h of g.alive())if(h.poulticeT>0){ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const ph=((g.t*.8+i*.25)%1);ctx.fillStyle=`rgba(150,235,130,${.8*(1-ph)})`;ctx.fillRect(g.heroX(h)-5+i*3,(h.gy||g.G)-8-ph*16,1.5,1.5);}ctx.restore();}};
  /* 0.12.62 Warhound flamethrower: campfire flames (Kyle's fire art, logs cut off) pouring out in a widening cone, with a hot glow; burning enemies carry small flames */
  const blueFire=(x,gy,s,fr,a,down)=>{const IM=XIMG.camp;if(!IM||!IM.complete)return;if(!XIMG._blueCamp){try{const c=document.createElement('canvas');c.width=IM.width;c.height=IM.height;const cx=c.getContext('2d');cx.drawImage(IM,0,0);const D=cx.getImageData(0,0,c.width,c.height),p=D.data;
      for(let i=0;i<p.length;i+=4){const r=p[i],gg=p[i+1],b=p[i+2];p[i]=b*.6;p[i+1]=gg*.85;p[i+2]=Math.min(255,r*1.1+30);}cx.putImageData(D,0,0);XIMG._blueCamp=c;}catch(e){XIMG._blueCamp=IM;}}   /* 0.12.67: Kyle's campfire flames, recoloured blue for the jetpack */
    ctx.save();ctx.globalAlpha=a;if(down){ctx.translate(x,gy);ctx.scale(1,-1);ctx.translate(-x,-gy);}ctx.drawImage(XIMG._blueCamp,fr*34+3,0,28,27,x-14*s,gy-27*s,28*s,27*s);ctx.restore();};   // down: the flame points down (jet exhaust)
  const fireBit=(x,gy,s,fr,a)=>{const IM=XIMG.camp;if(!IM||!IM.complete)return;ctx.save();ctx.globalAlpha=a;ctx.drawImage(IM,fr*34+3,0,28,27,x-14*s,gy-27*s,28*s,27*s);ctx.restore();};
  /* 0.12.77 (Kyle's flamethrower sheet, crawl_flame.png): 15 frames, 290x200 each, nozzle at (22,156): 5 ignite, 5 full burst, 5 dying off.
     Scaled so the burst reaches the flame's length, anchored on the nozzle (the Warhound's) or in front of the Fireman_Zombie, mirrored when facing left */
  const flames=()=>{const IM=XIMG.flame;for(const f of g.fx){if(f.k!=='flame')continue;const k=Math.min(.999,f.t/f.life),src=f.src;
      let x0,y0;if(src&&src.alive&&src.key==='robot'){x0=g.heroX(src)+f.dir*13;y0=(src.gy||G)-13.5;}else{x0=src&&!src.dead&&src.x!=null?src.x+f.dir*12:f.x;y0=f.gy-12;}f.x=x0;
      const fi=k<.2?Math.floor(k/.2*5):k<.72?5+Math.floor((k-.2)/.52*10)%5:10+Math.min(4,Math.floor((k-.72)/.28*5));
      if(IM&&IM.complete&&IM.naturalWidth){const s=f.len/205;ctx.save();ctx.translate(x0,y0);const dn=Math.max(0,(f.gy-y0));const ang=Math.min(.45,.216*dn/13.5);ctx.rotate(f.dir*ang);ctx.scale(f.dir*s,s*.62);ctx.drawImage(IM,fi*290,0,290,200,-22,-156,290,200);ctx.restore();}}   // 0.12.78: from the barrel, angled so the bottom of the burst just touches the ground of his lane
    for(const e of g.enemies)if(e.fb&&!e.dead){const fr=4+Math.floor(g.t*10+e.phase*3)%4;fireBit(e.x+Math.sin(g.t*7+e.phase)*2,(e.gy!=null?e.gy:G)-14,.32,fr,.85);fireBit(e.x-3,(e.gy!=null?e.gy:G)-4,.22,(fr+2)%4+4,.7);}};
  /* 0.12.66 JP: the doobie (a little white joint at his mouth burning down over the 2s, glowing ember), smoke puffs drifting off him,
     a green haze while he's HIGH, a dust trail while he rushes to family, and his shield glinting during Trash_Talk */
  const jpFx=()=>{for(const h of g.heroes){if(h.key!=='jp'||!h.alive)continue;const gy=h.gy||G,dir=(h.face||1)>0?1:-1,mx=h.x+dir*2.2,my=gy-16.4;
      if(h.smoking){const k=Math.min(1,h.smoking.t/2),L=3.4*(1-k*.6);ctx.fillStyle='#f4efe4';ctx.fillRect(Math.min(mx,mx+dir*L),my,Math.abs(dir*L),.9);
        const fl=.6+.4*Math.sin(g.t*23);ctx.save();ctx.globalCompositeOperation='lighter';glow(ctx,mx+dir*L,my+.4,2.2,'#ff6a20',.5*fl);ctx.restore();ctx.fillStyle=fl>.7?'#ffd060':'#ff4a10';ctx.fillRect(mx+dir*L-.5,my,1,1);
        for(let i=0;i<5;i++){const p=((g.t*.7+i*.2)%1);ctx.globalAlpha=(1-p)*.55;ctx.fillStyle='#c8c8c0';const r=.8+p*2.6;ctx.beginPath();ctx.arc(mx+dir*(L+1)+Math.sin(g.t*2+i)*2+p*4*dir,my-1-p*14,r,0,7);ctx.fill();}ctx.globalAlpha=1;}
      if(h.highT>0){const p=.5+.5*Math.sin(g.t*1.7);ctx.globalAlpha=.18+.1*p;ctx.fillStyle='#9ad06a';for(let i=0;i<3;i++){const q=((g.t*.25+i/3)%1);ctx.beginPath();ctx.arc(h.x-3+i*3+Math.sin(g.t+i)*2,gy-22-q*10,1.4+q*2,0,7);ctx.fill();}ctx.globalAlpha=1;}
      if(h.rush){ctx.fillStyle='rgba(180,150,110,.5)';for(let i=0;i<4;i++)ctx.fillRect(h.x-dir*(4+i*3)+Math.sin(g.t*30+i)*1,gy-1-(i%2),2,1.5);}
      if(h.trashT>0){ctx.save();ctx.globalCompositeOperation='lighter';glow(ctx,h.x+dir*3,gy-14,6,'#ffb040',.25+.15*Math.sin(g.t*8));ctx.restore();}}};
  const logs=()=>{for(const L of g.logs||[]){const x=Math.round(L.x),y=L.gy,a=(L.x-L.x0)/5;ctx.save();ctx.translate(x,y-4);   /* 0.12.58 Log_Roll: a rolling log with dust behind it */
      ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(-7,3,14,2);ctx.fillStyle='#6b4423';ctx.fillRect(-7,-3,14,7);ctx.fillStyle='#8a5a30';ctx.fillRect(-7,-3,14,2);
      ctx.fillStyle='#c8a070';ctx.beginPath();ctx.ellipse(7,0.5,2,3.5,0,0,7);ctx.fill();ctx.strokeStyle='#7a4a20';ctx.lineWidth=.6;ctx.beginPath();ctx.ellipse(7,.5,1,2,0,0,7);ctx.stroke();
      ctx.fillStyle='#4a2c14';for(let i=0;i<3;i++){const px=((i*5-a*3)%14+14)%14-7;ctx.fillRect(px,-3,1,7);}ctx.restore();
      ctx.fillStyle='rgba(170,140,100,.5)';for(let i=0;i<4;i++){const ph=(g.t*3+i*.25)%1;ctx.fillRect(x-9-ph*10,y-2-ph*4,1.5,1.5);}}};
  const quakes=()=>{for(const f of g.fx)if(f.k==='quake'){if(f.chop){const k0=Math.min(1,f.t/(f.life*.7)),n=7;ctx.save();   /* 0.12.58 Ground_Chop: rock spikes burst up along the ground, running outward from the axe */
      for(let i=0;i<n;i++){const p=i/(n-1);if(p>k0)break;const life=1-Math.min(1,(k0-p)*2.2+f.t/f.life*.5);if(life<=0)continue;const sx=f.x-f.chop*f.w/2+f.chop*p*f.w,hh=(3+4*(1-p*.4))*life;ctx.fillStyle='#5a4228';ctx.beginPath();ctx.moveTo(sx-2.5,f.gy);ctx.lineTo(sx-.5,f.gy-hh);ctx.lineTo(sx+.6,f.gy-hh*.7);ctx.lineTo(sx+2.5,f.gy);ctx.fill();ctx.fillStyle='#b89060';ctx.fillRect(sx-.5,f.gy-hh,1,1.2);
        ctx.fillStyle=`rgba(190,160,110,${.6*life})`;ctx.fillRect(sx-3+((i*7)%5),f.gy-hh-2-(1-life)*4,1.5,1.5);ctx.fillRect(sx+1,f.gy-hh-4-(1-life)*6,1,1);}ctx.restore();}const k=f.t/f.life;ctx.save();ctx.globalAlpha=1-k;ctx.fillStyle='#8a6a40';
      for(let i=0;i<8;i++){const x=f.x-f.w/2+(i+.5)*f.w/8;ctx.fillRect(x-1,f.gy-1-Math.sin((k+i*.13)*Math.PI)*4,2,2);}ctx.strokeStyle='#c8a060';ctx.beginPath();ctx.moveTo(f.x-f.w/2,f.gy);ctx.lineTo(f.x+f.w/2,f.gy);ctx.stroke();ctx.restore();}};
  const booms=()=>{for(const f of g.fx){if(f.k==='strike'&&ATLAS.strike){const S=ATLAS.strike,k=f.t/f.life,fr=Math.min(S.n-1,Math.floor(k*S.n));ctx.save();ctx.globalCompositeOperation='lighter';ctx.filter='hue-rotate(180deg) saturate(1.6)';drawUnit(ctx,S,fr,f.x,f.gy+1,.6,k>.8?(1-k)/.2:1,0,0,false);ctx.restore();glow(ctx,f.x,f.gy-4,14,'#fff08a',.5*(1-k));continue;}   /* 0.12.178 Thunderclap: the pack's lightning strike, tinted yellow */
    if(f.k==='frag'&&ATLAS.frag){const F=ATLAS.frag,k=f.t/f.life,fr=Math.min(F.n-1,4+Math.floor(k*(F.n-4)));drawUnit(ctx,F,fr,f.x,f.gy+2,.52,k>.8?(1-k)/.2:1,0,0,false);continue;}   /* 0.12.175 frag blast: the pack's explosion */
    if(f.k!=='boom')continue;const k=f.t/f.life,fr=Math.min(BOOM.n-1,Math.floor(k*BOOM.n));drawUnit(ctx,BOOM,fr,f.x,f.gy+2,f.small?.17:.32,k>.85?(1-k)/.15:1,0,0,false);}};
  /* 0.12.107 Shadow_Clone: a see-through copy of Chibi with a faint purple glow, moving and swinging on its own */
  const drawClone=(c)=>{const h=c.owner;if(!h)return;const fade=Math.min(1,(c.life-c.t)/.4,c.t/.25);
    /* 0.12.521 (Kyle) the straw-hat Tide_Warrior: his clone unfurls out of a straw haystack, and curls back into one when it's done */
    {const U=UNITS[h.key];if(U&&U.disguise){const A=U.disguise,n=A.n,inT=.45,outT=.5,left=c.life-c.t;let f=-1;
      if(c.t<inT)f=Math.max(0,Math.min(n-1,Math.floor(n/2+(c.t/inT)*(n/2))));else if(left<outT)f=Math.max(0,Math.min(n-1,Math.floor((1-left/outT)*(n/2))));
      if(f>=0){GHOST_A=.6*Math.max(.25,fade);try{drawUnit(ctx,A,f,c.x,c.gy,ART_SCALE/A.pre/HS,null,0,0,(c.face>0)!==!!A.faceR);}finally{GHOST_A=1;}return;}}}
    if(c.paint){const hu=(g.t*140+c.x*4)%360;ctx.save();ctx.globalCompositeOperation='lighter';glow(ctx,c.x,c.gy-12,c.buffT>0?11:8,`hsl(${hu},90%,60%)`,(c.buffT>0?.35:.2)*fade);ctx.restore();}   /* 0.12.616 a painted friend: rainbow-tinted */
    else{ctx.save();ctx.globalCompositeOperation='lighter';glow(ctx,c.x,c.gy-12,7,'#b066ff',.13*fade);glow(ctx,c.x,c.gy-12,3.5,'#d9a6ff',.08*fade);ctx.restore();}
    const ghost=Object.assign({},h,{x:c.x,gy:c.gy,face:c.face,ghost:1,moving:c.moving,walkT:c.walkT,animM:c.animM,animT:c.animM>0?.35-c.animM:0,animR:c.animR||0,animRT:.45,firedMoving:false,swingAnim:h.swingAnim||'attack1',leapH:0,bleedT:0,shield:0,shieldT:0,hotT:0,cozyT:0,stealthT:0,cloneT:0,smoking:null,dash:null,whirl:null,perch:null,nestThrow:null,nestKit:0,medkit:0,defib:0,herbs:0,kit:[],hitFlash:0,downed:0,riseT:0,shoutT:0,rageT:0,courage:0});
    if(c.paint){const pk=c.t<.6?c.t/.6:1;GHOST_A=.85*(pk<1?1:fade);const f0=ctx.filter;ctx.save();if(pk<1)portalClip(ctx,c.x,c.gy,pk,46);try{ctx.filter=`hue-rotate(${Math.round((g.t*140+c.x*4)%360)}deg) saturate(1.8)`;drawHero(ghost);}finally{ctx.filter=f0||'none';GHOST_A=1;ctx.restore();}if(pk<1)paintPortal(ctx,c.x,c.gy,pk,g.t,46);return;}
    GHOST_A=.5*fade;try{drawHero(ghost);}finally{GHOST_A=1;}};
  /* 0.12.337 (Kyle: units look jaggy): the sprite only turns around once the unit has wanted the new direction for 0.18s, so split-second
     back-and-forth facing (aim checks, tiny steps around its spot) doesn't strobe the picture. Visual only. */
  const visFace=u=>{const f=(u.face||1)<0?-1:1;if(u.vFace==null)u.vFace=f;if(f!==u.vFace){if(u.vfS==null||u.vfS>g.t)u.vfS=g.t;if(g.t-u.vfS>=.18){u.vFace=f;u.vfS=null;}}else u.vfS=null;return u.vFace;};
  const flowDrops=(h,G0)=>{const C=['#ff4a6a','#ffd23a','#4ad86a','#4aa8ff','#c04aff'];ctx.save();ctx.globalAlpha=Math.min(1,h.flowT*2);for(let i=0;i<10;i++){const a=g.t*4.2+i*.628,x=h.x+Math.cos(a)*15,y=G0-24+Math.sin(a)*4.5+Math.sin(i*2.1+g.t*2)*10,s=i%2?2.4:1.7;ctx.fillStyle='#1a0510';ctx.fillRect(x-s/2-.5,y-s/2-.5,s+1,s+1);ctx.fillStyle=C[i%5];ctx.fillRect(x-s/2,y-s/2,s,s);}ctx.restore();};   /* 0.12.957 Artistic_Flow: paint drops whirl around her */
  const queenCrown=(h,G0)=>{const y=G0-53+Math.sin(g.t*2.2)*1,x=h.x;ctx.save();ctx.translate(x,y);ctx.fillStyle='#3a1a06';ctx.beginPath();ctx.moveTo(-7,4.6);ctx.lineTo(-7.6,-5);ctx.lineTo(-3.4,-1);ctx.lineTo(0,-6.6);ctx.lineTo(3.4,-1);ctx.lineTo(7.6,-5);ctx.lineTo(7,4.6);ctx.fill();   /* 0.12.956 The_Blobby_Queen: a floating crown that drips paint */
    ctx.fillStyle='#ffd23a';ctx.beginPath();ctx.moveTo(-6,3.6);ctx.lineTo(-6.5,-3);ctx.lineTo(-3.2,.4);ctx.lineTo(0,-4.8);ctx.lineTo(3.2,.4);ctx.lineTo(6.5,-3);ctx.lineTo(6,3.6);ctx.fill();ctx.fillStyle='#fff0a0';ctx.fillRect(-5.5,1.6,11,.9);
    ['#ff4a6a','#4ad86a','#4aa8ff','#c04aff'].forEach((c,i)=>{ctx.fillStyle=c;const k=(g.t*.5+i*.27)%1;ctx.fillRect(-5.2+i*2.9,2.6,1.9,1.6+k*3.4);if(k>.8)ctx.fillRect(-4.8+i*2.9,7+(k-.8)*22,1.2,1.2);});ctx.restore();};
  const drawHero=(h)=>{const G0=h.gy||g.G;ctx.save();shrinkAt(ctx,h.x,G0,HS*(h.sz||1));   /* 0.12.431 large dog breeds draw 22% bigger */const F0=h.face;h.face=visFace(h);try{drawHero0(h);if(h.mcT>0&&h.alive)mcOver(ctx,g,h,G0);if(h.paQueen&&h.alive&&!h.downed){queenCrown(h,G0);if(h.flowT>0)flowDrops(h,G0);}}finally{h.face=F0;}ctx.restore();};
  const drawHero0=(h)=>{const G=h.gy||g.G;if(!h.alive){return;}
    if(h.bleedT>0){const p=.5+.5*Math.sin(g.t*10);ctx.save();ctx.globalCompositeOperation='lighter';
      for(let r=0;r<3;r++){const rr=((g.t*1.4+r/3)%1);ctx.strokeStyle=`rgba(220,20,40,${.55*(1-rr)})`;ctx.beginPath();ctx.ellipse(h.x,G-26,8+rr*14,(8+rr*14)*1.25,0,0,7);ctx.stroke();}
      glow(ctx,h.x,G-26,10+2*p,'#c0102a',.18);ctx.restore();
      for(let i=0;i<5;i++){const u2=((g.t*1.6+i*.21)%1);const dx=Math.round(h.x-7+((i*37)%15));const dy=Math.round(G-44+u2*42);ctx.fillStyle=u2<.15?'#ff3a4a':'#c0102a';ctx.fillRect(dx,dy,2,2);if(u2>.92){ctx.fillStyle='#7a0a16';ctx.fillRect(dx-1,G-1,3,1);}}}
    if(h.rageT>0){const p=.5+.5*Math.sin(g.t*9);ctx.save();ctx.globalCompositeOperation='lighter';glow(ctx,h.x,G-24,15+3*p,'#a0541c',.32);glow(ctx,h.x,G-24,8,'#ff8a30',.12+.08*p);   /* 0.12.58 Timber_Rage: a pulsing brown-orange glow and wood chips flying off him */
      for(let i=0;i<5;i++){const u2=((g.t*1.3+i*.2)%1);ctx.fillStyle=u2<.3?'#e0a060':'#8a5a2a';ctx.fillRect(Math.round(h.x-8+((i*29)%17)),Math.round(G-10-u2*40),1.5,1);}ctx.restore();}
    let fr=11;if(h.animT>0)fr=6+Math.min(2,Math.floor((.32-h.animT)/.107));else if(h.hitFlash>0)fr=9;else if(g.scroll)fr=Math.floor(h.walkT*9)%6;
    const ph=h.key.length*1.7;const wob=h.wanderX||0;const ly=Math.round(2+Math.sin(g.t*.7+ph)*2.5);
    const lx=(h.animT>0&&h.lunge?h.lunge*Math.sin(Math.PI*(1-h.animT/.32))*.9:0)+(h.dodgeX||0)+wob;if(h.dodging&&fr===11)fr=Math.floor(g.t*12)%6;
    ctx.save();ctx.translate(0,ly);
    if(SP['h_'+h.key+'_a']){   // partner pair: two fighters, each with its own animation
      const fa=h.animT>0?6+Math.min(2,Math.floor((.32-h.animT)/.107)):h.hitFlash>0?9:g.scroll?Math.floor(h.walkT*9)%6:11;
      const fb=h.animT2>0?6+Math.min(2,Math.floor((.32-h.animT2)/.107)):h.hitFlash>0?9:g.scroll?Math.floor(h.walkT*9+3)%6:11;
      const lb=h.animT2>0&&h.lunge2?h.lunge2*Math.sin(Math.PI*(1-h.animT2/.32))*.9:0;
      if(!h.style.companion){shadow(ctx,h.x-9+lx,G,8);spr(ctx,'h_'+h.key+'_a',fa,h.x-9+lx-32,G-60,false,null,h.hitFlash);}
      shadow(ctx,h.x+9+lb,G,8);spr(ctx,'h_'+h.key+'_b',fb,h.x+9+lb-32,G-60,false,null,h.hitFlash);
      if(h.style.companion){const cx=h.x+(h.compX||-12),cy=h.compY||0;const pf=h.pounce?7:(g.scroll||Math.abs(h.compV||0)>4?Math.floor(g.t*10)%6:fa);
        shadow(ctx,cx,G+4,7);spr(ctx,'h_'+h.key+'_a',h.animT>0?fa:pf,cx-32,G-60+4-cy,(h.compV||0)<-4&&!h.animT,null,0);}
    }else if(UNITS[h.skin||h.key]&&UNITS[h.skin||h.key].idle){if(h.mountOn)shadow(ctx,h.x+lx+(h.face||1)*5,G,23);else shadow(ctx,h.x+lx,G,9);   /* 0.12.453 (Kyle): a long shadow under the horse */const U=UNITS[h.skin||h.key],C=h.base.char;let A=U.idle,f=Math.floor(g.t*(h.key==='druid'?5:6))%A.n;
      const mov=h.moving||g.scroll;
      let riseRot=0,rum=null,runLean=0,runBob=0;
      // 0.12.22 getting back up: his last death frame, then the death frames played backwards (falling ones rotate back upright), then idle
      if(h.riseT>0&&U.death){const D=U.death,k=1-h.riseT/(h.riseT0||1.1);
        if(k>.86){A=U.idle;f=0;}
        else{A=D;const q=Math.max(0,(k-.18)/.68);f=Math.max(0,D.n-1-Math.floor(q*D.n));if(D.fall)riseRot=((h.face||1)>0?1.45:-1.45)*Math.pow(1-Math.min(1,q*1.15),1.4);}}
      else if(h.summonT>0&&U.summon){A=U.summon;f=Math.min(A.n-1,Math.floor((1-h.summonT/(h.summonT0||.8))*A.n));}   // Void_Cultist: arms raised, both hands glowing
      else if((h.building||h.repairing||h.tinkW)&&U.kneel){A=U.kneel;f=Math.min(A.n-1,2+Math.floor(g.t*6)%Math.max(1,A.n-2));}   // 0.12.75 Engineer: kneeling, working
      else if(h.jet&&U.jet){A=U.jet;f=Math.floor(g.t*10)%A.n;}   // 0.12.67 Warhound: Tactical_Retreat (legs tucked, jets lit)
      else if(h.nano&&U.use){A=U.use;f=Math.floor(g.t*6)%A.n;}
      else if(h.useT>0&&h.key==='shoshi'&&U.use){A=U.use;f=Math.floor(g.t*8)%A.n;}   // 0.12.110 Shoshi on his phone   // Nano-Tech Repair Bots: kneeling, bots swirling
      else if(h.lz&&U.ranged){const C2=h.base.char.ranged.lazer;A=U.ranged;f=h.lz.t<C2.charge?(h.lz.t<C2.charge/2?0:1):2+Math.floor(g.t*10)%2;}   // Targeted Lazer: lens charges, then burns
      else if(h.bbBuild>0&&U.throw&&h.key==='broodbot'){A=U.throw;f=Math.min(A.n-1,Math.floor((1-h.bbBuild/.8)*A.n));}   /* 0.12.489 the spider-bot bay pops open */
      else if(h.eating>0&&(U.eat||U.death)&&h.key==='bub'){A=U.eat||U.death;f=U.eat?(h.eating<.2?0:h.eating<.4?1:2+(Math.floor(g.t*5)%2)):h.eating<.25?0:1+(Math.floor(g.t*5)%2);}   /* 0.12.492 Bub's eating anim: drops down to the body (sheet's first 3 death frames), then gnaws */
      else if(h.gCastT>0&&U.cast&&h.key==='gambler'){A=U.cast;f=Math.min(A.n-1,Math.floor((1-h.gCastT/.9)*A.n));}   /* 0.12.628 pulls the slot machine out of his coat */
      else if(h.gFlipT>0&&U.summon&&h.key==='gambler'){A=U.summon;f=Math.min(A.n-1,Math.floor((1-h.gFlipT/.8)*A.n));}   /* flips the big coin */
      else if(h.paintT>0&&U.summon&&h.key==='painter'){A=U.summon;f=Math.min(A.n-1,Math.floor((1-h.paintT/.7)*A.n));}   /* 0.12.616 Paint_a_Friend */
      else if(h.boltT>0&&U.cast&&h.key==='falconer'){A=(h.boltP&&U.pray)||U.cast;f=Math.min(A.n-1,Math.floor((1-h.boltT/(h.boltP?.9:.5))*A.n));}   /* 0.12.973: holds a silver cross up to call the big one down, braces the crossbow for his special bolts */
      else if(h.fanT>0&&U.fan&&h.key==='bub'){A=U.fan;f=Math.max(0,Math.floor(((g.t-(h.fanT0||0))/(h.fanG||.15))*4))%4;f=(f+1)%4;}   /* 0.12.608 (Kyle) Bub fanning the hammer: the off hand slaps the hammer on every shot */
      else if(h.gat&&U.ranged){A=U.ranged;f=Math.floor(g.t*24)%A.n;}   // Moss_Mech's gatling: barrels spinning, muzzle flashing
      else if(h.launchT>0&&U.missile){A=U.missile;f=Math.min(A.n-1,1+Math.floor(g.t*8)%3);}
      else if(h.wallT>0&&U.defend){A=U.defend;f=h.wallDrag>0?A.n-1-(Math.floor(g.t*8)%2):Math.min(A.n-1,2+Math.floor(g.t*4)%Math.max(1,A.n-2));}   /* 0.12.180 Crimson_Knight: Shield_Wall */
      else if(h.charge&&U.runatk){A=U.runatk;f=Math.floor(g.t*14)%A.n;}   /* Crimson_Charge */
      else if(h.kleap&&U.jump){A=U.jump;f=Math.min(A.n-1,Math.floor(h.kleap.t/.6*A.n));}   /* Leap_Strike */
      else if(h.key==='soldier'&&h.cast&&U.reload){A=U.reload;f=Math.min(A.n-1,Math.floor(h.cast.t/h.cast.T*A.n));}   /* 0.12.200 Ammo_Drop: his Recharge animation while he sets the crate down */
      else if(h.nstrip&&U.shot2){A=U.shot2;f=Math.floor(g.t*16)%A.n;}   /* 0.12.211 Edward's Nail_Strip */
      else if(h.supp&&U.shot2){A=U.shot2;f=Math.floor(g.t*16)%A.n;}   /* 0.12.199 Soldier: Suppressing_Fire (sighted-in stance, muzzle flashing) */
      else if(h.cast&&h.cast.anim&&U[h.cast.anim]){A=U[h.cast.anim];f=Math.min(A.n-1,Math.floor(h.cast.t/h.cast.T*A.n));}   /* casting animations */
      else if(h.iaiA&&U.iai){const I=h.iaiA,H=.25;if(I.t<H){A=U.iai;f=Math.min(A.n-1,Math.floor(I.t/H*A.n));}else{A=U.draw||U.melee||U.attack1||U.idle;f=Math.min(A.n-1,3+Math.floor((I.t-H)/.2*2));}}   /* 0.12.234 Cheez: Iaijutsu sheathe-hold then the draw */
      else if(h.sipT>0&&U.sake){A=U.sake;f=Math.floor(g.t*6)%A.n;}   /* Cheez: Sake_Break swig */
      else if(h.throwT>0&&U.throw){A=U.throw;f=Math.min(A.n-1,Math.floor((1-h.throwT/(h.throwT0||.45))*A.n));}
      else if(h.dash&&U.runatk){A=U.runatk;f=Math.min(A.n-1,3+Math.floor(h.dash.t/h.dash.T*2));}
      else if(h.capDash&&U.run){A=U.hurt;f=1;}
      else if(h.capAct&&U[h.capAct.k]){A=U[h.capAct.k];f=Math.min(A.n-1,Math.floor(h.capAct.t/h.capAct.T*A.n));}   /* 0.12.919 Captain_Saltjaw: pistol, keg, bomb and grog poses */
      else if(h.skin==='meatgun'&&(h.animR>0||h.mtSd||(mov&&h.ammo>0&&g.t-(h._gunT||-9)<.25&&g.t>=(h._gunT||0)))){if(h.animR>0)h._gunT=g.t;const go=mov&&!h.mtSd,T=h.aimTilt>0?'Up':h.aimTilt<0?'Down':'';A=go?U[(h.running?'runfire':'walkfire')+T]:rTilt(h,U);f=Math.floor(g.t*(go?(h.running?12:8):18))%A.n;if(go){const vx=g.scroll?1:h.x-(h._mvx==null?h.x:h._mvx);if(vx)h._mvd=Math.sign(vx);if((h._mvd||1)*(h.face||1)<0)f=A.n-1-f;}h._mvx=h.x;}   /* 0.12.953 (Kyle): Meat runs AND guns: real firing frames on running legs, at his real pace, and his legs step backwards when he backs away shooting */   /* 0.12.930 Meat: barrels spinning */
      else if(h.animM>0){A=(h.swingAnim&&U[h.swingAnim])||U.melee||U.attack1||U.idle;   /* 0.12.854 a hero sheet missing a swing pose falls back to its basic attack instead of vanishing */const D=h.swingAnim==='attack2'?.36:.45;f=Math.min(A.n-1,Math.floor((1-h.animM/D)*A.n));}
      else if(h.aimHold>0&&U.ranged){A=rTilt(h,U);f=0;}   /* 0.12.163 holding the aim before the shot */
      else if(h.animR>0&&h.firedMoving&&!U.walkfire&&h.key==='edward'&&mov){A=(h.running&&U.run)||U.walk;f=Math.floor(g.t*(h.running?12:8))%A.n;}   /* 0.12.223 (Kyle): Edward fires on the move (no accuracy loss), so he keeps his walk/run legs going instead of sliding in the firing pose */
      else if(h.animR>0){A=(h.firedMoving&&!h.aimTilt&&U.walkfire)||rTilt(h,U);f=Math.min(A.n-1,Math.floor((1-h.animR/(h.animRT||.5))*A.n));}
      else if((h.casting>0||h.animC>0||(h.animR>0&&mov))&&h.key==='druid'){if(mov&&U.walkfire){A=U.walkfire;f=Math.floor(g.t*8)%A.n;}else if(h.casting>0||h.animC>0){A=U.ranged;f=1;}else{A=rTilt(h,U);f=Math.min(A.n-1,Math.floor((1-h.animR/(h.animRT||.5))*A.n));}}   /* 0.12.609 (Kyle): on the move she walks with the staff held out (walk-and-cast row) instead of sliding in her cast pose */   // staff raised, tip glowing
      else if(h.volley>0&&U.ranged){A=U.ranged;f=Math.min(2,Math.floor((1-h.volley/(h.volleyT0||.6))*3));}   // draws and looses high
      else if(h.blowing>0&&U.blowgun){A=U.blowgun;f=Math.min(A.n-1,Math.floor((1-h.blowing/(h.blowT0||.7))*A.n));}
      else if(h.whirl&&U.spin){A=U.spin;const E=h.whirl.E;f=E?(Math.floor(((h.whirl.t%E)/E)*A.n)+2)%A.n:Math.floor(g.t*16)%A.n;}   /* 0.12.805 (Kyle): one full spin per damage tick */
      else if(h.leap&&U.leap){A=U.leap;const k=h.leap.t/.6;f=Math.min(A.n-1,k<.18?0:k<.82?2:3);}   /* 0.12.302 (Kyle): one clean jump: crouch, fly, slam (the spin-blur frame read like a double jump) */
      else if(h.rolling&&U.roll){A=U.roll;f=Math.min(A.n-1,Math.floor(h.rolling.t/.6*A.n));}
      else if(h.chopping>0&&U.chop){A=U.chop;f=Math.min(A.n-1,Math.floor((1-h.chopping/(h.chopT0||.5))*A.n));}
      else if(h.rageAnim>0&&U.rage){h.rageAnim-=1/60;A=U.rage;f=Math.min(A.n-1,Math.floor((1-h.rageAnim/.7)*A.n));}
      else if(h.camping>0&&U.kneel){A=U.kneel;f=Math.min(A.n-1,Math.floor((1-h.camping/(h.campT0||1.8))/.78*A.n));}   // kneel, flick the lighter
      else if(h.cast){A=U.ranged;f=0;}
      else if(h.tossing&&U[h.tossing.kind]){A=U[h.tossing.kind];f=Math.min(A.n-1,Math.floor(h.tossing.t/h.tossing.T*A.n));}   // 0.12.58 Proximity_Bomb toss / throw
      else if(h.setting){A=U.reload;f=Math.min(A.n-1,Math.floor(h.setting.t/h.setting.T*A.n));}   // kneels to set the Trip Bomb   // holding the aim during Aimed Shot's cast
      else if((h.search||h.planting)&&U.idle&&!(h.setting&&U.reload)){A=U.idle;f=Math.floor(g.t*3)%A.n;rum=h.search||{o:{x:h.planting.x},t:0};}   /* 0.12.37: rummaging (built from his idle frames, bent over and digging) */
      else if(h.hitFlash>0){A=U.hurt;f=Math.min(A.n-1,Math.floor((1-h.hitFlash/.12)*A.n));}
      else if(C&&C.ranged&&U.reload&&h.ammo<=0&&!mov){A=U.reload;f=Math.min(A.n-1,Math.floor((h.reloadT||0)/C.ranged.reload*A.n));}
      else if(mov){A=(h.running&&U.run)||U.walk;f=Math.floor(g.t*(h.running?12:h.key==='lumberjack'?9:8))%A.n;
        if(h.running&&!U.run&&A.n>1){f=Math.floor(g.t*15)%A.n;runLean=((h.face||1)>0?1:-1)*.06;runBob=-Math.abs(Math.sin(g.t*15*Math.PI*2/A.n))*.7;}}   /* 0.12.38: no run row (druid): her walk played fast, leaning into it with a bounce */
      const bob=(mov&&A.n===1?-Math.abs(Math.sin(g.t*11))*1.6:0)+runBob;if(runLean&&!riseRot)riseRot=runLean;if(h.drunk&&!riseRot)riseRot=Math.sin(g.t*3.1)*.11;   /* swaying drunk */   // one-frame walk (companion art has no walk row): a little hop
      if(h.whirl){ctx.save();const sp=h.whirl.E?(h.whirl.t/h.whirl.E)*Math.PI*2:g.t*16,WR=h.whirl.r||26,WD=(h.whirl.depth||7)/7;   /* 0.12.499: the wave is drawn at his real reach (talents included) and the arcs are longer */   // 0.12.26: a wider slashing wave whips round him while he spins, so the reach reads
        ctx.globalCompositeOperation='lighter';
        for(let i=0;i<3;i++){const a0=sp+i*2.09;ctx.lineCap='round';
          ctx.strokeStyle='rgba(200,220,255,.30)';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(h.x+lx,G-11,WR-i*2,(7-i*.5)*WD,0,a0,a0+1.6);ctx.stroke();
          ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(h.x+lx,G-11,WR+1-i*2,(7.5-i*.5)*WD,0,a0+.2,a0+1.45);ctx.stroke();}
        ctx.strokeStyle='rgba(232,240,255,.45)';ctx.lineWidth=1.2;for(let i=0;i<2;i++){ctx.beginPath();ctx.ellipse(h.x+lx,G-10,WR*.62-i*3,(5-i)*WD,0,sp*1.1+i*2,sp*1.1+i*2+2.6);ctx.stroke();}ctx.restore();}   // inner spin trail
      /* 0.12.107: the Shadow_Clone is drawn on its own now (drawClone) */
      if(rum){   /* rummage: dips down and digs (squash + lean toward the wreck), pops up, repeats; bits fly out where he digs */
        const ox=rum.o?rum.o.x+((OBST[rum.o.k]||{}).w||0)*.0:h.x+10;const dir=(rum.o&&rum.o.x<h.x-2)?-1:1;const ph=(g.t*2.3+(h.key.length*.37))%1;
        const dip=ph<.55?Math.sin(ph/.55*Math.PI):0;const jig=Math.sin(g.t*23)*.02*dip;const fx=h.x+lx;
        ctx.save();ctx.translate(fx,G);ctx.rotate(dir*(.1+.2*dip)+jig);ctx.scale(1+.03*dip,1-.13*dip);ctx.translate(-fx,-G);
        GLOW=UNDEAD_KEYS.has(h.key)?1:0;drawUnit(ctx,A,f,fx,G,(A.pre?ART_SCALE/A.pre/HS:A.art?ART_SCALE/HS:(A.sc||1))*rgGrow(h),null,h.hitFlash,0,(dir>0)!==!!A.faceR);GLOW=0;ctx.restore();
        const seed=Math.floor(g.t*2.3+(h.key.length*.37));for(let i=0;i<4;i++){const q=((ph*1.6)+i*.17)%1;if(q>.8)continue;const r=Math.sin(seed*12.9+i*78.2)*43758.5%1;const rr=Math.abs(r);
          const bx=fx+dir*(9+q*10*(.6+rr)),by=G-4-Math.sin(q*Math.PI)*(8+6*rr);ctx.fillStyle=rum.disarm?(i%2?'#9ad0ff':'#e8e8e8'):(i%2?'#8a7a64':'#b8b8b8');ctx.globalAlpha=1-q;ctx.fillRect(Math.round(bx),Math.round(by),1.5,1.5);}ctx.globalAlpha=1;}
      else{GLOW=UNDEAD_KEYS.has(h.key)?1:0;drawUnit(ctx,A,f,h.x+lx,G+bob-(h.leapH||0)*1.2-(A.fall&&riseRot?2*Math.abs(riseRot)/1.45:0),(A.pre?ART_SCALE/A.pre/HS:A.art?ART_SCALE/HS:(A.sc||1))*rgGrow(h),h.stealthT>0?.4+.08*Math.sin(g.t*5):null,h.hitFlash,riseRot,((h.face||1)>0)!==!!A.faceR);GLOW=0;}}   /* 0.12.128: Shoshi's sheet faces right, the others face left */   /* 0.12.67: stealthed = see-through, a faint shimmer */
    else{shadow(ctx,h.x+lx,G,9);spr(ctx,'h_'+h.key,fr,h.x+lx-32,G-60,h.face<0,null,h.hitFlash);}
    ctx.restore();
    if(h.gritT>0){const p=.5+.5*Math.sin(g.t*9),fa=Math.min(1,h.gritT/.5);ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(230,175,90,${(.35+.3*p)*fa})`;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(Math.round(h.x+lx),G-24,13+p,26+p,0,0,7);ctx.stroke();
      ctx.fillStyle=`rgba(255,215,140,${.8*fa})`;for(let i=0;i<4;i++){const an=g.t*3+i*1.57;ctx.fillRect(Math.round(h.x+lx+Math.cos(an)*13),Math.round(G-24+Math.sin(an)*24),1.5,1.5);}ctx.restore();}   // Grit_Teeth: a steady amber brace around him
    if(h.shield>0){ctx.strokeStyle='rgba(154,230,255,.7)';ctx.beginPath();ctx.ellipse(Math.round(h.x+lx),G-24,15,27,0,0,7);ctx.stroke();}
    const bx=h.x+(h.dodgeX||0)+(h.wanderX||0),G0=G;{const G=G0-(h.leapH||0)*1.2;if(!h.ghost)plate(ctx,h,bx,G-(hbOf(h).h+17),22,true);   /* 0.12.75: the plate rides up with a hero on the lookout or a jetpack */
    {const cb=castBar(h);if(cb&&!PLATE_OFF){const w=18,x=Math.round(bx-w/2),y=Math.round(G-(hbOf(h).h+17))+6;const k=Math.max(0,Math.min(1,cb[0]));   /* 0.12.71: cast / channel / reload bar under the plate */
      ctx.fillStyle='#120a14';ctx.fillRect(x-1,y-1,w+2,3);ctx.fillStyle='#2a2430';ctx.fillRect(x,y,w,1);ctx.fillStyle=cb[1];ctx.fillRect(x,y,Math.max(1,Math.round(w*k)),1);
      if(cb[2]){ctx.fillStyle='#ffffff';ctx.globalAlpha=.55+.45*Math.sin(g.t*12);ctx.fillRect(x+Math.round(w*k)-1,y,1,1);ctx.globalAlpha=1;}}}}};
  // enemies
  // depth lanes: each enemy stands a few px nearer/farther; small creatures take the front lanes; back lanes draw first
  for(const e of g.enemies)if(e.lane==null){const a=SP['e_'+e.type];e.lane=e.boss||e.fly?0:UNITS[e.type]?Math.floor(Math.random()*6):(a&&FH(a)<64?5+Math.floor(Math.random()*4):Math.floor(Math.random()*5));}
  const es=g.enemies.filter(e=>!e.dead&&!e.mcPup&&!e.pvp&&!e.rem).sort((a,b)=>a.lane-b.lane||b.x-a.x);
  const drawEnemy=(e)=>{if(e.inside!=null)return;const G0=(e.gy!=null&&!e.fly&&!e.boss)?e.gy:g.G;ctx.save();if(e.mtLift>0){ctx.translate(e.x,G0-12-e.mtLift);ctx.rotate(e.mtRot||0);ctx.translate(-e.x,-G0+12);}   /* 0.12.930 up over Meat's head, or flying */if(g.fog&&!e.boss&&!e.fly){const d=g.fogAt(e.x);if(d>.1){let nr=1e9;for(const h of g.alive())nr=Math.min(nr,Math.abs(g.heroX(h)-e.x));if(nr>24)GHOST_A=Math.max(0,1-Math.min(1,d*1.25)*Math.min(1,(nr-24)/16));}}   /* 0.12.523 Rolling Fog hides zombies until they're close */try{if(e.emergeT>0){const k=1-e.emergeT/.5;ctx.filter=`brightness(${(.12+.88*k).toFixed(2)})`;ctx.globalAlpha=.45+.55*k;}else if(e.frozenT>0)ctx.filter='grayscale(.5) sepia(1) hue-rotate(165deg) saturate(2.8) brightness(.6)';else if(e.cold>0)ctx.filter=`saturate(${(1-.11*Math.min(6,e.cold)).toFixed(2)}) brightness(${(1+.05*Math.min(6,e.cold)).toFixed(2)})`;shrinkAt(ctx,e.x,G0,HS);drawEnemy0(e);ctx.filter='none';if(e.frozenT>0||e.cold>0)iceOver(e,G0);}finally{GHOST_A=1;ctx.restore();}};   /* 0.12.818 COLD: chilled zombies go pale, frozen ones dark icy blue in a block of ice */
  const iceOver=(e,G0)=>{const big=e.boss||e.bossForm,sc=(e.E&&e.E.scale||1)*(big?1.3:1)*(e.boss?2:1),x=Math.round(e.x),gy=e.fly&&e.y!=null?e.y+10:G0;
    if(e.frozenT>0){const w=Math.round(12*sc),h=Math.round(36*sc),k=Math.min(1,(e.frozen0||2)-e.frozenT<.15?((e.frozen0||2)-e.frozenT)/.15:1),end=e.frozenT<.3?e.frozenT/.3:1,a=k*end;ctx.save();ctx.globalAlpha=.32*a;ctx.fillStyle='#8fd0ff';ctx.fillRect(x-w,gy-h,w*2,h);ctx.globalAlpha=.85*a;ctx.strokeStyle='#d8f4ff';ctx.lineWidth=1;ctx.strokeRect(x-w+.5,gy-h+.5,w*2-1,h-1);ctx.fillStyle='#ffffff';ctx.fillRect(x-w+2,gy-h+2,1,Math.round(h*.4));ctx.fillRect(x-w+2,gy-h+2,Math.round(w*.6),1);ctx.globalAlpha=.6*a;ctx.strokeStyle='#ffffff';ctx.beginPath();ctx.moveTo(x+w*.3,gy-h*.8);ctx.lineTo(x-w*.1,gy-h*.55);ctx.lineTo(x+w*.2,gy-h*.3);ctx.stroke();ctx.restore();}
    else if(e.cold>0){ctx.save();const n=Math.min(12,e.cold),cap=big?12:6;for(let i=0;i<n;i++){const px=x-Math.round(n*1.5)+i*3;ctx.fillStyle='#0a1830';ctx.fillRect(px-.5,gy+1.5,3,3);ctx.fillStyle=n>=cap-1?'#ffffff':'#8fd8ff';ctx.fillRect(px,gy+2,2,2);}ctx.globalAlpha=.7;ctx.fillStyle='#e8f8ff';for(let i=0;i<Math.min(4,n);i++){const ph=(performance.now()/900+i*.27+(e.id||0)*.13)%1;ctx.fillRect(x-6+((i*7+(e.id||0))%13),gy-30+ph*26,1,1);}ctx.restore();}};   /* 0.12.130: out of a dark doorway: starts as a shadow, brightens to normal */
  const drawEnemy0=(e)=>{if(e.type==='worm'){drawWorm(ctx,g,e,(e.gy!=null?e.gy:g.G),e.leapA?Math.sin(Math.PI*Math.min(1,e.leapA.t/e.leapA.dur))*28:0,0);return;}const G=(e.gy!=null&&!e.fly&&!e.boss)?e.gy:g.G;let fr=e.animT>0?6+Math.min(2,Math.floor((.3-e.animT)/.1)):e.hitFlash>0&&!e.boss?9:Math.floor(e.walkT*8)%6;
    if(e.type==='bat'&&ATLAS.bat){const B=ATLAS.bat;const a=e.swoop?B.swoop:e.hitFlash>0?B.hurt:B.fly;const ka=kidA('bat',a),f=a===B.fly?Math.floor(g.t*(ka.n>4?15:12)+e.phase)%ka.n:0;shadow(ctx,e.x,e.gy||g.G,6);drawUnit(ctx,ka,f,e.x,e.y,.8,null,e.hitFlash,0,(e.face||-1)>0);if(e.moonEye&&!(e.holyU>g.t)){ctx.save();ctx.globalCompositeOperation='lighter';glow(ctx,e.x,e.y-4,7,'#ff2a1a',.18);glow(ctx,e.x-1.5,e.y-5,1.6,'#ff5030',.9);glow(ctx,e.x+1.5,e.y-5,1.6,'#ff5030',.9);ctx.restore();}   /* 0.12.524 blood-moon bats */if(e.hp<e.max)plate(ctx,e,e.x,e.y-13,12,false,'#e8303a');return;}   /* 0.12.206 Giant_Bat */
    if(e.boss){const bf=e.animT>0?2:Math.floor(g.t*2)%2;const y=e.fly?e.y-90:G-124;shadow(ctx,e.x,G,26);spr(ctx,'b_'+e.type,bf,e.x-64,y,false,null,e.hitFlash);return;}
    if(UNITS[e.skin||e.type]){const U=UNITS[e.skin||e.type];const [A,uf]=unitFrame(e,U);const gy=e.gy!=null?G:G+e.lane;const sc=(e.E.scale||1)*(e.elite?1.1:1)*(e.nem?1+.08*Math.max(0,e.nem.rank-1):1)*(e.swell||1)*(e.big||1);shadow(ctx,e.x,gy,8);if(e.fuseT>0){const k=1-e.fuseT/e.fuse0;glow(ctx,e.x,gy-30*sc/.88,22*sc/.88,'#ff2a1a',.1+.2*k+(e.blinkOnT>0?.25:0));}   /* 0.12.385 a swelling Bloater glows red */if(e.nem){glow(ctx,e.x,gy-10,10+e.nem.rank*2,e.nem.col||'#ff2a1a',.16+.04*Math.sin(g.t*4));}if(e.qMark){glow(ctx,e.x,gy-14,16,e.qMark.col,.22+.06*Math.sin(g.t*5));}   /* 0.12.136 Nemesis: bigger with a red glow */
      if(e.moonEye&&!(e.holyU>g.t)){ctx.save();ctx.globalCompositeOperation='lighter';glow(ctx,e.x,gy-14,13,'#ff2a1a',e.moonEye>1?.2:.12);glow(ctx,e.x+visFace(e)*7,gy-24,2.6,'#ff4030',.8);ctx.restore();}   /* 0.12.523 moon-mad werewolves */const dsc=A.pre?sc/A.pre:sc;drawUnit(ctx,A,uf,e.x,gy,dsc,null,Math.max(e.hitFlash||0,e.blinkOnT>0?.16:0),0,(visFace(e)>0)!==!!A.faceR);GLOW=0;if(e.needleT>0&&Math.floor(g.t*8)%2===0){ctx.save();ctx.globalCompositeOperation='lighter';glow(ctx,e.x,gy-16,14,'#5aff4a',.55);ctx.restore();}const y=gy-U.walk.ay*(U.walk.pre?sc/U.walk.pre:sc);   /* pre-shrunk art (zombies) is drawn 1:1 */
      if(e.slow>0){ctx.fillStyle='rgba(154,230,255,.8)';for(let i=0;i<3;i++)ctx.fillRect(Math.round(e.x-6+i*5),Math.round(y+8+((g.t*20+i*7)%20)),1,1);}
      if(e.burnT>0){const by=gy-2,bh=Math.max(10,(gy-y)*.55),sd=(e.id||e.x)*.13;fireGlow(ctx,e.x,by-bh*.5,bh*.9,.22);fireTongue(ctx,e.x-2,by,bh,g.t*1.4+sd,false,.8);fireTongue(ctx,e.x+3,by-2,bh*.7,g.t*1.7+sd+.4,true,.7);embers(ctx,g.t,e.x,by-bh*.6,4,4,sd,22);}   /* 0.12.301 burning zombies actually burn */
      if(e.bossForm||e.nem||e.hp<e.max||e.bleedT>0||e.burnT>0||e.slow>0||e.stun>0)plate(ctx,e,e.x,y-2,e.bossForm?28:e.nem?24:e.elite?20:14,false,e.bossForm?'#ff8a1f':e.nem?'#ff4a3a':e.elite?'#ffb020':'#e8303a');
      if(e.bossForm){ctx.save();ctx.font='bold 7px monospace';ctx.textAlign='center';const nm='ALPHA '+(e.bfName||'')+(e.alphaTr?' · '+TRAIT_NAME[e.alphaTr]:'');ctx.fillStyle='#000';ctx.fillText(nm,e.x+.8,y-7.2);ctx.fillStyle='#ffb040';ctx.fillText(nm,e.x,y-8);ctx.restore();}   /* 0.12.303 boss form */
      if(e.qMark){ctx.save();ctx.font='bold 7px monospace';ctx.textAlign='center';const nm='☠ '+e.qMark.name;ctx.fillStyle='#000';ctx.fillText(nm,e.x+.8,y-7.2);ctx.fillStyle=e.qMark.col;ctx.fillText(nm,e.x,y-8);ctx.restore();}
      if(e.nem){ctx.save();ctx.font='bold 7px monospace';ctx.textAlign='center';const nm=e.nem.name;ctx.fillStyle='#000';ctx.fillText(nm,e.x+.8,y-7.2);ctx.fillStyle=e.nem.col||'#ff6a4a';ctx.fillText(nm,e.x,y-8);ctx.restore();}
      if(e.distractT>0){ctx.fillStyle='#e8fff0';ctx.font='bold 6px monospace';ctx.textAlign='center';ctx.fillText('?',Math.round(e.x),Math.round(y-12-Math.abs(Math.sin(g.t*6))*1.5));}   // 0.12.68: off to check the noise
      if(e.rootT>0&&!e.boss){const fx0=Math.round(e.x),fy0=Math.round(gy);ctx.strokeStyle='#4a7a2a';ctx.lineWidth=1;for(let i=0;i<4;i++){const sx=fx0-5+i*3.3;ctx.beginPath();ctx.moveTo(sx,fy0+1);ctx.quadraticCurveTo(sx+(i%2?3:-3),fy0-4-i%2*2,sx+(i%2?-1:1),fy0-7);ctx.stroke();}ctx.fillStyle='#8a6a40';ctx.fillRect(fx0-1,fy0-6,2,6);ctx.fillStyle='#e8e0c8';ctx.fillRect(fx0-1,fy0-7,2,1);}   /* 0.12.195 Snare_Arrow: the arrow pinned at his feet, vines tangled round his legs */
      if(e.robN>0){const n=e.robN,bl=e.robT<3&&Math.floor(g.t*6)%2;if(!bl){const x0=Math.round(e.x)-n*1.5,ry=Math.round(y-7);ctx.fillStyle='#000';ctx.fillRect(x0-.5,ry-.5,n*3,3);for(let i=0;i<n;i++){ctx.fillStyle='#ffd27a';ctx.fillRect(x0+i*3,ry,2,2);}}}   /* 0.12.494 Robbery stacks (gold pips; blink in the last 3s) */
      if(e.markT>0){const my=y-9,p=.5+.5*Math.sin(g.t*10);ctx.strokeStyle=`rgba(255,70,60,${.6+.4*p})`;ctx.lineWidth=1;ctx.strokeRect(Math.round(e.x)-3.5,Math.round(my)-3.5,7,7);ctx.fillStyle='#ff4a3a';ctx.fillRect(Math.round(e.x)-.5,Math.round(my)-.5,1,1);}   // Pinning_Shot mark
      return;}
    const n='e_'+e.type,a=SP[n];const big=FH(a)===64;
    const y=e.fly?e.y-FH(a)/2:G-(big?60:44)+e.lane;if(!e.fly)shadow(ctx,e.x,G+e.lane,big?8:7);
    if(e.elite){ctx.save();ctx.translate(e.x,y+FH(a));ctx.scale(1.22,1.22);spr(ctx,n,fr,-FW(a)/2,-FH(a),false,null,e.hitFlash);ctx.restore();}
    else spr(ctx,n,fr,e.x-FW(a)/2,y,false,null,e.hitFlash);
    if(e.slow>0){ctx.fillStyle='rgba(154,230,255,.8)';for(let i=0;i<3;i++)ctx.fillRect(Math.round(e.x-6+i*5),Math.round(y+8+((g.t*20+i*7)%20)),1,1);}
    if(e.burnT>0){const bh=14,by=y+30,sd=(e.id||e.x)*.13;fireGlow(ctx,e.x,by-7,13,.22);fireTongue(ctx,e.x,by,bh,g.t*1.4+sd,false,.8);embers(ctx,g.t,e.x,by-8,4,4,sd,22);}
    if(e.hp<e.max||e.bleedT>0||e.burnT>0||e.slow>0||e.stun>0)plate(ctx,e,e.x,y-2,e.elite?20:14,false,e.elite?'#ffb020':'#e8303a');};
  // draw heroes and enemies back-to-front by lane so units in the far lane sit behind the near ones
  /* 0.12.119 (Kyle) lootable storefronts, drawn over their building's own shop front. Lootable: a gold glint at the door and an alarm
     bell box over it. Looted: the door kicked in, glass and stock spilled on the sidewalk. Ringing: NOT the car's flashing lights but a
     rotating red beacon on the bell throwing a sweeping beam, the window strobing white in double flashes, and the bell shaking. */
  /* 0.12.121 (Kyle) lootable storefronts: a full shop front laid over its building's ground floor (same height as before): a lit sign
     naming the shop, two big display windows with stock on the shelves, a centre door, an alarm bell. Units walk through it; only the two
     pillars out front (their own obstacles, drawn in front of lane-0 units) block. Looted: dark, glass smashed, door kicked in, stock spilled.
     Ringing: a rotating red beacon on the bell sweeping the street, the windows strobing white in double flashes, the bell shaking. */
  const SIGNF={D:'110101101101110',I:'111010010010111',L:'100100100100111',Q:'010101101111011',T:'111010010010010',U:'101101101101111',A:'010101111101101',B:'110101110101110',C:'011100100100011',E:'111100110100111',G:'011100101101011',H:'101101111101101',K:'101101110101101',M:'101111111101101',N:'110101101101101',O:'010101101101010',P:'110101110100100',R:'110101110101101',W:'101101101111101',Y:'101101010010010',' ':'000000000000000'};
  const SHOPS={grocery:{t:'GROCERY',c:'#ffb84a',goods:['#a83c32','#c8a046','#46708c','#7a7a86','#5a9a46']},pharmacy:{t:'PHARMACY',c:'#5ae08a',goods:['#e0e0e0','#c89a46','#5a8cb0','#e0e0e0']},
    pawn:{t:'PAWN',c:'#7fb8ff',goods:['#c8c8d0','#b08a40','#8a5a3a','#5a6a7a']},hardware:{t:'HARDWARE',c:'#ff8a3a',goods:['#c86a2a','#8a8a96','#c8c040','#5a6a7a']},deli:{t:'DELI',c:'#ff7a9a',goods:['#c86a6a','#e8d0a0','#a0c060','#c8a046']},liquor:{t:'LIQUOR',c:'#b88aff',goods:['#5a8a5a','#a87a40','#c8c8d0','#7a4a8a']},bank:{t:'BANK',c:'#ffd23f',goods:['#ffd23f','#c8b060']}};
  const hsh=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v);};
  const drawFront=o=>{const L=(BGA.city&&BGA.city.layers.find(l=>l.shops));if(!L)return;const s=L.w/L.r[2];const fy=L.y+L.front*s,gy=L.y+L.ground*s,x=Math.round(o.x*2)/2;
    const S=SHOPS[o.shop]||SHOPS.grocery,hw=Math.max(14,(o.bw||36)/2-1),top=fy-7,lt=!o.looted,ring=o.alarmT>0,pu=.5+.5*Math.sin(g.t*3.2+o.x*.05);ctx.save();
    // wall + cornice + sign board
    ctx.fillStyle='#1a2332';ctx.fillRect(x-hw,top,hw*2,gy-top);ctx.fillStyle='#34445c';ctx.fillRect(x-hw,top,hw*2,.8);ctx.fillRect(x-hw,top+6.2,hw*2,1);
    ctx.fillStyle='#0b1018';ctx.fillRect(x-hw+2,top+1.2,hw*2-4,4.6);
    const tx=S.t,sc=.8,tw=tx.length*4*sc-sc;let sx=x-tw/2;ctx.fillStyle=lt?S.c:'#3a4656';
    for(const ch of tx){const gl=SIGNF[ch]||SIGNF[' '];for(let k=0;k<15;k++)if(gl[k]==='1'&&!(o.looted&&hsh(o.x+k+ch.charCodeAt(0))<.3))ctx.fillRect(sx+(k%3)*sc,top+1.6+Math.floor(k/3)*sc,sc,sc);sx+=4*sc;}
    if(lt)glow(ctx,x,top+3.5,Math.min(hw,tw/2+4),S.c,.12+.08*pu);
    // two big display windows either side of the door
    const wy0=top+8,wy1=gy-2.5;
    for(const sd of [-1,1]){const x0=sd<0?x-hw+2.5:x+4.5,x1=sd<0?x-4.5:x+hw-2.5,ww=x1-x0;
      ctx.fillStyle='#3e4e66';ctx.fillRect(x0-.6,wy0-.6,ww+1.2,wy1-wy0+1.2);
      if(lt){const gr=ctx.createLinearGradient(0,wy0,0,wy1);gr.addColorStop(0,'#3a2c1c');gr.addColorStop(1,'#7a5a30');ctx.fillStyle=gr;}else ctx.fillStyle='#06090e';ctx.fillRect(x0,wy0,ww,wy1-wy0);
      for(let sh=wy0+3.5;sh<wy1;sh+=3.5){ctx.fillStyle=lt?'#2a2016':'#141a22';ctx.fillRect(x0,sh,ww,.5);   // shelves and stock
        for(let gx=x0+.5;gx<x1-.5;gx+=1.2){const h=hsh(o.x*7+gx*3+sh);if(h<(lt?.75:.25)){ctx.fillStyle=S.goods[Math.floor(h*97)%S.goods.length];ctx.globalAlpha=lt?1:.5;ctx.fillRect(gx,sh-1.4,.8,1.4);ctx.globalAlpha=1;}}}
      if(lt){ctx.globalAlpha=.22;ctx.fillStyle='#e8f4ff';ctx.beginPath();ctx.moveTo(x0+ww*.15,wy0);ctx.lineTo(x0+ww*.35,wy0);ctx.lineTo(x0+ww*.1,wy1);ctx.lineTo(x0-.01,wy1);ctx.fill();ctx.fillRect(x0+ww*.55,wy0,.6,wy1-wy0);ctx.globalAlpha=1;}
      else{ctx.fillStyle='#7aa8d0';for(let k=0;k<6;k++){const h=hsh(o.x+k*5+sd);ctx.fillRect(x0+h*ww,k%2?wy0:wy1-.8,.6,.8);}}
      ctx.fillStyle='#3e4e66';ctx.fillRect(x0+ww/2-.3,wy0,.6,wy1-wy0);}
    // door
    ctx.fillStyle='#3e4e66';ctx.fillRect(x-4,wy0-1,8,gy-wy0+1);
    if(lt){ctx.fillStyle='#ffcf7a';ctx.fillRect(x-3,wy0,6,gy-wy0);ctx.fillStyle='#ffe8b8';ctx.fillRect(x-1.5,wy0+1,3,gy-wy0-2);ctx.fillStyle='#3e4e66';ctx.fillRect(x-.25,wy0,.5,gy-wy0);
      ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.5;const lg=ctx.createRadialGradient(x,gy,1,x,gy,24);lg.addColorStop(0,'rgba(255,200,110,.7)');lg.addColorStop(1,'rgba(255,200,110,0)');ctx.fillStyle=lg;ctx.fillRect(x-26,gy-12,52,20);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;}
    else{ctx.fillStyle='#04070b';ctx.fillRect(x-3,wy0,6,gy-wy0);ctx.fillStyle='#2a3a4c';ctx.beginPath();ctx.moveTo(x-3,wy0);ctx.lineTo(x-7,wy0+2);ctx.lineTo(x-7,gy+1);ctx.lineTo(x-3,gy);ctx.fill();
      for(let i=0;i<12;i++){ctx.fillStyle=S.goods[i%S.goods.length];ctx.fillRect(x-hw+2+hsh(o.x+i)*(hw*2-4),gy+.5+hsh(o.x*3+i)*2,i%3?.6:1,.6);}}
    // 0.12.122 rooftop: a parapet slab across the top, a ladder up the right side, maybe a crate up there
    if(o.roof){const R=o.roof,ry=R.y;ctx.fillStyle='#2c3a50';ctx.fillRect(x-hw-1,ry-1.5,hw*2+2,2.2);ctx.fillStyle='#5e7090';ctx.fillRect(x-hw-1,ry-1.5,hw*2+2,.6);
      // 0.12.127 (Kyle): the roof door: a dark recessed doorway in the middle of the wall above the roof, where zombies step out
      ctx.fillStyle='#3e4e66';ctx.fillRect(x-4,ry-15,8,14);ctx.fillStyle='#26324a';ctx.fillRect(x-3.4,ry-14.4,6.8,13.4);ctx.fillStyle='#020304';ctx.fillRect(x-2.6,ry-13.6,5.2,12.6);
      ctx.fillStyle='#5e7090';ctx.fillRect(x-4.4,ry-15.6,8.8,.8);if(R.doorT>0){ctx.globalAlpha=Math.min(1,R.doorT*2);ctx.fillStyle='#ff4030';ctx.fillRect(x-1.2,ry-10,.6,.6);ctx.fillRect(x+.6,ry-10,.6,.6);ctx.globalAlpha=1;}
      const lx=x+hw+1.5,ly=LANES[0]+1;ctx.fillStyle='#6a5a48';ctx.fillRect(lx-1.6,ry-3,.6,ly-ry+3);ctx.fillRect(lx+1,ry-3,.6,ly-ry+3);for(let y=ry-1;y<ly;y+=2.4)ctx.fillRect(lx-1.6,y,3.2,.5);
      if(R.crate||R.crateDone){const D=OBST.city_crate;drawUnit(ctx,{fw:D.fw,fh:D.fh,n:1,ax:D.fw/2,ay:D.fh-1,x:D.x,y:D.y,img:'cityob'},R.crateDone?1:0,x-hw*.55,ry-1,.45,null,0,0,false);
        if(R.crate&&(g.t*.9+o.x*.02)%2<.2){const f=((g.t*.9+o.x*.02)%2)/.2;ctx.globalAlpha=Math.sin(f*3.14);ctx.fillStyle='#fff6c0';const sx=x-hw*.55+2,sy=ry-9;ctx.fillRect(sx-1.5,sy,3,.5);ctx.fillRect(sx-.25,sy-1.25,.5,3);ctx.globalAlpha=1;}}}
    // loot bag over the door while it's still lootable
    if(lt){const iy=top-6+Math.sin(g.t*3+o.x)*1.2;ctx.fillStyle='#1a1208';ctx.beginPath();ctx.arc(x,iy+1.6,3.2,0,7);ctx.fill();ctx.fillStyle=S.c;ctx.beginPath();ctx.arc(x,iy+1.6,2.5,0,7);ctx.fill();ctx.fillRect(x-1,iy-2.2,2,1.6);
      ctx.fillStyle='#1a1208';ctx.fillRect(x-1.5,iy-.8,3,.6);ctx.fillStyle='#fff6d0';ctx.fillRect(x-1.4,iy+.6,.8,.8);glow(ctx,x,iy+1.6,6,S.c,.18*(.6+.4*pu));}
    // alarm bell on the sign's corner
    const bx=x+hw-3,by=top+1,sh=ring?Math.sin(g.t*70)*.35:0;
    ctx.fillStyle='#1c1c22';ctx.fillRect(bx-2+sh,by-1,4,2.5);ctx.fillStyle=ring?'#ff3a2e':'#8a2420';ctx.beginPath();ctx.arc(bx+sh,by-1,1.6,Math.PI,0);ctx.fill();
    if(ring){const a=g.t*5.5;ctx.globalCompositeOperation='lighter';const dx=Math.cos(a),vis=Math.max(0,Math.sin(a)*.5+.5),len=70;ctx.globalAlpha=.32*vis+.06;
      const gr=ctx.createLinearGradient(bx,by,bx+dx*len,by+18);gr.addColorStop(0,'rgba(255,40,30,.9)');gr.addColorStop(1,'rgba(255,40,30,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(bx,by-1);ctx.lineTo(bx+dx*len,by+6);ctx.lineTo(bx+dx*len,by+26);ctx.closePath();ctx.fill();
      ctx.globalAlpha=.55+.45*vis;glow(ctx,bx,by-1,4.5,'#ff2a1a',.5);glow(ctx,bx,by-1,1.4,'#ffd0c0',.9);
      const ph=(g.t*1.3+o.x*.01)%1;if(ph<.05||(ph>.1&&ph<.15)){ctx.globalAlpha=.5;ctx.fillStyle='#e8f4ff';ctx.fillRect(x-hw+2.5,wy0,hw*2-5,wy1-wy0);ctx.globalAlpha=.25;glow(ctx,x,wy0+6,hw+6,'#d8ecff',.25);}
      ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';}
    ctx.restore();};
  // the storefront's two pillars: stone columns from the sidewalk up to the cornice, in front of lane-0 units
  const drawPillar=o=>{const L=(BGA.city&&BGA.city.layers.find(l=>l.shops));if(!L)return;const s=L.w/L.r[2];const top=L.y+L.front*s-7,gy=LANES[0]+1,x=Math.round(o.x*2)/2;ctx.save();
    /* 0.12.122 (Kyle): a waist-high wall along the front edge of the roof, drawn in front of whoever is up there (low enough that the crate shows over it) */
    if(o.sd>0&&o.F&&o.F.roof){const F=o.F,R=F.roof,fx=Math.round(F.x*2)/2,hw=Math.max(14,(F.bw||36)/2-1),ry=R.y;ctx.fillStyle='#2c3a50';ctx.fillRect(fx-hw-1,ry-6.5,hw*2+2,7.2);
      ctx.fillStyle='#5e7090';ctx.fillRect(fx-hw-1.4,ry-7,hw*2+2.8,1);ctx.fillStyle='#202a3a';for(let yy=ry-4.5;yy<ry;yy+=2.2)ctx.fillRect(fx-hw-1,yy,hw*2+2,.4);
      for(let k=fx-hw;k<fx+hw;k+=4)ctx.fillRect(k+((Math.round(k)%8)?2:0),ry-6,.4,6);ctx.fillStyle='#3a4a62';ctx.fillRect(fx-hw-1,ry-6,.6,6.6);}
    shadow(ctx,x,gy,3);ctx.fillStyle='#2a3444';ctx.fillRect(x-2.6,top-1,5.2,2.2);ctx.fillRect(x-2.6,gy-2.2,5.2,2.2);
    ctx.fillStyle='#4a5a72';ctx.fillRect(x-1.7,top+1,3.4,gy-top-3);ctx.fillStyle='#7a8ca6';ctx.fillRect(x-1.7,top+1,.8,gy-top-3);ctx.fillStyle='#26303f';ctx.fillRect(x+1,top+1,.7,gy-top-3);
    ctx.fillStyle='#5e7090';ctx.fillRect(x-2.6,top-1,5.2,.6);ctx.fillStyle='#1e2632';for(let y=top+5;y<gy-4;y+=5)ctx.fillRect(x-1.7,y,3.4,.4);ctx.restore();};
  /* 0.12.387 (Kyle) Maple Hollow: Kyle's / Cheez's place as a lootable house */
  const drawHoodFront=o=>{const s=o.s,D=o.door,x0=o.x+(D[0]-o.hx)*s,y0=o.ly+D[1]*s,w=D[2]*s,h=D[3]*s,pu=.5+.5*Math.sin(g.t*3.2+o.x*.05);ctx.save();
    if(!o.looted){ctx.globalCompositeOperation='lighter';glow(ctx,x0+w/2,y0+h*.35,11,'#ffb860',.1+.05*pu);ctx.globalCompositeOperation='source-over';
      ctx.fillStyle='#ffcf7a';ctx.fillRect(x0+w*.2,y0+h*.1,w*.6,h*.2);ctx.fillStyle='#ffe8b8';ctx.fillRect(x0+w*.35,y0+h*.13,w*.3,h*.1);
      const c=o.shop==='kyle'?'#b07af0':'#ffd23f',ix=x0+w/2,iy=y0-8+Math.sin(g.t*3+o.x)*1.2;ctx.fillStyle='#1a1208';ctx.beginPath();ctx.arc(ix,iy+1.6,3.2,0,7);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.arc(ix,iy+1.6,2.5,0,7);ctx.fill();ctx.fillRect(ix-1,iy-2.2,2,1.6);
      ctx.fillStyle='#1a1208';ctx.fillRect(ix-1.5,iy-.8,3,.6);ctx.fillStyle='#fff6d0';ctx.fillRect(ix-1.4,iy+.6,.8,.8);glow(ctx,ix,iy+1.6,6,c,.18*(.6+.4*pu));}
    else{ctx.fillStyle='#050308';ctx.fillRect(x0,y0,w,h);ctx.fillStyle='#3a3040';ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x0-2.2,y0+1);ctx.lineTo(x0-2.2,y0+h+.5);ctx.lineTo(x0,y0+h);ctx.fill();}
    ctx.restore();};
  const drawOb=o=>{const D=OBST[o.k];if(D.front)return o.k==='hood_front'?drawHoodFront(o):drawFront(o);if(D.pillar)return drawPillar(o);if(o.gone)return;if(o.max&&o.hp<o.max&&g.t-(o.hitT||0)<4){const gy0=LANES[Math.max(...o.lanes)],w=Math.max(10,D.fw*.25),y0=gy0-(D.blk||20)*.55-6;ctx.fillStyle='#000a';ctx.fillRect(o.x-w/2-.5,y0-.5,w+1,2.5);ctx.fillStyle='#d8b070';ctx.fillRect(o.x-w/2,y0,w*Math.max(0,o.hp/o.max),1.5);}   /* 0.12.348 breakable: a little HP bar for a few seconds after a hit */const gy=LANES[Math.max(...o.lanes)];ctx.save();if(!D.flat)shadow(ctx,o.x,gy,Math.max(5,D.fw*.22));drawUnit(ctx,{fw:D.fw,fh:D.fh,n:1,ax:D.fw/2,ay:D.fh-(D.flat?6:1),x:D.x,y:D.y,img:D.img||'obst'},D.open&&o.looted?1:0,o.x,gy+1,.5,null,0,0,!!o.flip);if(o.k==='city_lootbox'&&!o.looted&&(g.t*.7+o.x*.01)%2<.18){const f=((g.t*.7+o.x*.01)%2)/.18;ctx.globalAlpha=Math.sin(f*3.14);ctx.fillStyle='#fff6c0';const sx=o.x-3+(o.x%5),sy=gy-8;ctx.fillRect(sx-1.5,sy,3,.5);ctx.fillRect(sx-.25,sy-1.25,.5,3);ctx.globalAlpha=1;}
    if(o.alarmT>0&&D.lights){const on=Math.floor(o.alarmT*6)%2===0,fl=o.flip?-1:1;ctx.globalCompositeOperation='lighter';   /* 0.12.74 (Kyle): the car's own head- and taillights flash, throwing light rays */
      const P=([lx,ly])=>[o.x+(lx-D.fw/2)*.5*fl,gy+1+(ly-(D.fh-1))*.5];
      if(D.lights.head){const [x,y]=P(D.lights.head),d=-fl;if(on){glow(ctx,x,y,2.6,'#fff4c0',.85);glow(ctx,x,y,1,'#ffffff',1);
          const gr=ctx.createLinearGradient(x,y,x+d*46,y);gr.addColorStop(0,'rgba(255,240,180,.45)');gr.addColorStop(1,'rgba(255,240,180,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(x,y-.8);ctx.lineTo(x+d*46,y-9);ctx.lineTo(x+d*46,y+5);ctx.lineTo(x,y+.8);ctx.fill();
          for(let i=-2;i<=2;i++){ctx.strokeStyle='rgba(255,250,220,.35)';ctx.lineWidth=.4;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+d*(14+Math.abs(i)*2),y+i*3);ctx.stroke();}}}
      if(D.lights.tail){const [x,y]=P(D.lights.tail),d=fl;const k=on?1:.25;glow(ctx,x,y,3*k+.6,'#ff2a1a',.7*k);glow(ctx,x,y,.9,'#ffb0a0',k);
        if(on)for(let i=-2;i<=2;i++){ctx.strokeStyle='rgba(255,60,40,.4)';ctx.lineWidth=.45;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+d*(10+Math.abs(i)*2),y+i*2.6);ctx.stroke();}}
      ctx.globalCompositeOperation='source-over';}/* car alarm: flashing lights */ctx.restore();};
  /* 0.12.75 Engineer's buildings, drawn from shapes: the watchtower (steel legs, X braces, chain-link panels, plank floors with low walls,
     a ladder up the whole thing and a sign per tier), the concrete barrier, the tesla coil and the car turret */
  /* 0.12.265 (Kyle): a metal guard railing on every tower floor, drawn IN FRONT of whoever is standing up there (like the shop pillars) */
  const drawTowerRail=b=>{const x=Math.round(b.x),gy=b.gy,W=8,TH=35,n=b.floors.length;ctx.save();if(b.hitT>0)ctx.globalAlpha=.75;
    for(let i=0;i<n;i++){const fy=gy-TH*(i+1),L=x-W-3,Rr=x+W+3;
      ctx.fillStyle='#5c6470';for(let px=L;px<=Rr;px+=3.2)ctx.fillRect(Math.round(px*2)/2,fy-8,.8,8);   // balusters
      ctx.fillStyle='#7d8794';ctx.fillRect(L-.5,fy-8.5,Rr-L+1.5,1.4);ctx.fillStyle='#b8c2ce';ctx.fillRect(L-.5,fy-8.5,Rr-L+1.5,.5);   // top rail with a shine
      ctx.fillStyle='#6a7380';ctx.fillRect(L,fy-4.4,Rr-L+.8,.9);   // mid rail
      ctx.fillStyle='#4a515c';ctx.fillRect(L-1,fy-9,1.6,9);ctx.fillRect(Rr-.6,fy-9,1.6,9);}   // corner posts
    for(const q of b.tur||[])if(q.hp>0)drawTurret(q);   /* 0.12.326 tower turrets sit on the floor corners, in front of the rail */
    ctx.restore();};
  /* 0.12.326 (Kyle's drawing, tidied): a round grey dome with a yellow X, on a short post, with a barrel that turns toward its target and an orange muzzle flash */
  /* 0.12.429 (Kyle): find the real roof of the car sprite under the turret (each car has a roof-height profile, 2 sprite px per entry, drawn at half scale) */
  /* 0.12.429 (Kyle marked the tops): the turret sits in the middle of the car's flat roof. Each car has a roof-height profile (2 sprite px per entry, drawn at half scale). */
  const carRoof=q=>{const o=q.car,D=o&&OBST[o.k];if(!D||!D.prof)return {x:q.x,y:q.gy-24};if(o._roof&&o._roofX===o.x)return o._roof;const fl=o.flip?-1:1,gy=LANES[Math.max(...o.lanes)],P=D.prof,step=D.fw/P.length;
    const mx=Math.max(...P);const idx=P.map((v,i)=>v>=mx-1.5?i:-1).filter(i=>i>=0);const c=(idx[0]+idx[idx.length-1])/2;const px=c*step+step/2;
    const r={x:o.x+(px-D.fw/2)*.5*fl,y:gy+1-mx*.5+3};o._roof=r;o._roofX=o.x;return r;};
  /* 0.12.460 (Kyle) turrets redone: a clamp bracket onto the tower's top-rail corner (or the car roof mount), a riveted armored housing,
     a long two-tone barrel with a muzzle brake you can actually see, and a real muzzle burst: star flash, glow, smoke puff and an ejected casing. */
  const drawTurret=q=>{const car=!!q.car,RF=car?carRoof(q):null,x=car?RF.x:q.x,y=q.tower?q.gy-35*(q.fl+1)-11:car?RF.y-5.5:q.mech?q.gy-q.oy-(q.lift||0):q.gy-24,r=car?3.8:q.mech?2.6:3.3,ang=q.ang!=null?q.ang:(q.tower?(q.side>0?.35:Math.PI-.35):(q.face>0?0:Math.PI));
    ctx.save();if(car){const ry=RF.y;
      ctx.fillStyle='#1a1d22';ctx.fillRect(x-7,ry-.6,2,1.6);ctx.fillRect(x+5,ry-.6,2,1.6);ctx.fillStyle='#3a3f46';ctx.fillRect(x-6,ry-1.4,12,1.2);ctx.fillStyle='#565c65';ctx.fillRect(x-6,ry-1.4,12,.4);
      ctx.fillStyle='#c4cad2';for(const bx of [-4.6,4])ctx.fillRect(x+bx,ry-1.2,.7,.7);
      ctx.fillStyle='#2e3238';ctx.beginPath();ctx.moveTo(x-3.4,ry-1.4);ctx.lineTo(x+3.4,ry-1.4);ctx.lineTo(x+1.8,y+1.5);ctx.lineTo(x-1.8,y+1.5);ctx.closePath();ctx.fill();ctx.fillStyle='#4a5058';ctx.fillRect(x-.5,y+1.5,1,ry-y-3);}
    else if(q.tower){const rail=q.gy-35*(q.fl+1)-8.5;   // clamp bracket bolted onto the rail corner
      ctx.fillStyle='#22262c';ctx.fillRect(x-2.4,rail-.6,4.8,2.2);ctx.fillStyle='#3e444c';ctx.fillRect(x-2.4,rail-.6,4.8,.6);ctx.fillStyle='#c4cad2';ctx.fillRect(x-1.8,rail+.4,.7,.7);ctx.fillRect(x+1.1,rail+.4,.7,.7);
      ctx.fillStyle='#2e3238';ctx.fillRect(x-1,y+1,2,rail-y-1);}
    ctx.save();ctx.translate(x,y);ctx.rotate(ang);const BL=r+(car?7:q.mech?5:6.5);   /* 0.12.760: the robot-mounted turret is a smaller one */
      ctx.fillStyle='#0e1014';ctx.fillRect(r-.6,-1.25,BL-r+.6,2.5);   // dark outline so the barrel reads against anything
      ctx.fillStyle='#454c55';ctx.fillRect(r-.6,-.85,BL-r+.6,1.7);ctx.fillStyle='#8a939e';ctx.fillRect(r-.6,-.85,BL-r+.6,.5);   // barrel with a top shine
      ctx.fillStyle='#1c1f24';ctx.fillRect(r+1.6,-1.25,.7,2.5);ctx.fillRect(r+3.6,-1.25,.7,2.5);   // cooling rings
      ctx.fillStyle='#2a2e34';ctx.fillRect(BL-1.4,-1.6,1.6,3.2);ctx.fillStyle='#6a727c';ctx.fillRect(BL-1.4,-1.6,1.6,.5);   // muzzle brake
      if(q.flT>0){const k=q.flT/.07;ctx.globalCompositeOperation='lighter';glow(ctx,BL+2.2,0,4.2*k+1.5,'#ff8a20',.75);
        ctx.fillStyle='#ffb040';ctx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,R=(i%2?1.6:4.6)*(.7+.3*k);ctx.lineTo(BL+2.2+Math.cos(a)*R*1.25,Math.sin(a)*R);}ctx.closePath();ctx.fill();   // star burst, longest along the barrel
        ctx.fillStyle='#fff6c8';ctx.beginPath();ctx.ellipse(BL+1.8,0,2.2,1,0,0,7);ctx.fill();ctx.globalCompositeOperation='source-over';
        ctx.fillStyle='rgba(180,180,170,.45)';ctx.beginPath();ctx.arc(BL+5,-1.2,1.6*(1.4-k),0,7);ctx.fill();   // a puff of smoke
        ctx.fillStyle='#d8b450';ctx.fillRect(-r-.5,-2.5-(1-k)*3,1.1,.6);}   // brass casing kicked out the back
      ctx.restore();
    ctx.fillStyle='#14171b';ctx.beginPath();ctx.arc(x,y,r+.5,0,7);ctx.fill();   // armored housing
    ctx.fillStyle='#5a626c';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.fillStyle='#aab3be';ctx.beginPath();ctx.arc(x-r*.25,y-r*.3,r*.68,0,7);ctx.fill();ctx.fillStyle='#d8dee6';ctx.fillRect(x-r*.55,y-r*.6,r*.5,r*.3);
    ctx.strokeStyle='#e8c020';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(x-r*.45,y-r*.45);ctx.lineTo(x+r*.45,y+r*.45);ctx.moveTo(x+r*.45,y-r*.45);ctx.lineTo(x-r*.45,y+r*.45);ctx.stroke();
    ctx.fillStyle='#2a2e34';for(const a of [0,1.57,3.14,4.71])ctx.fillRect(x+Math.cos(a)*(r-.7)-.3,y+Math.sin(a)*(r-.7)-.3,.6,.6);   // rivets
    if(car&&q.hp<q.max){ctx.fillStyle='#000a';ctx.fillRect(x-6,y-8,12,2.5);ctx.fillStyle='#ffd23f';ctx.fillRect(x-5,y-7.5,10*Math.max(0,q.hp/q.max),1);}ctx.restore();};
  /* 0.12.424 (Kyle) a foundation: a ghost of the finished building, the real thing rising out of the ground in 4 stages, scaffold poles and a progress bar */
  /* 0.12.425 the MG Nest's camo net: an arch from the back of the pile over the gunner, see-through mesh with leaf scraps */
  /* 0.12.425 (Kyle's sketch, detailed): the MG Nest's front layers, drawn in front of the gunner: the gun (level when manned, drooping when not),
     the bag mound covering his legs, then the camo net canopy you can see him through */
  const drawNestFront=(b,noNet)=>{const IM=XIMG.nest;if(!IM||!IM.complete||!IM.naturalWidth)return;const x=Math.round(b.x),gy=b.gy;ctx.save();ctx.imageSmoothingEnabled=false;
    ctx.drawImage(IM,0,0,80,60,x-20,gy-29.5,40,30);
    const man=!!b.man,ang=man?-.05:.5;ctx.save();ctx.translate(x+1,gy-16.5);ctx.rotate(ang);ctx.drawImage(IM,80,0,80,60,-12,-15,40,30);
    if(b.flashT>0&&man){glow(ctx,17.5,-1,1.4,'#ffb02a',.5);ctx.fillStyle='#fff2b0';ctx.beginPath();ctx.moveTo(16.8,-1.7);ctx.lineTo(19.6,-1);ctx.lineTo(16.8,-.3);ctx.fill();}ctx.restore();
    if(!noNet){ctx.globalAlpha=.92;ctx.drawImage(IM,160,0,80,60,x-22,gy-29.5,40,30);ctx.globalAlpha=1;}
    if(b.rl>0){ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(x-8,gy-33,16,2);ctx.fillStyle='#d8c08a';ctx.fillRect(x-8,gy-33,16*(1-b.rl/7),2);}
    ctx.restore();};
  const drawFound=f=>{const b=f.k==='tower'?{k:'tower',x:f.x,gy:f.gy,floors:[f.kind||'med'],hp:1,max:1,occ:[],tur:[]}:f.k==='mgnest'?{k:'mgnest',x:f.x,gy:f.gy,hp:1,max:1,A:{},ammo:0}:f.k==='fema'?{k:'fema',x:f.x,gy:f.gy,hp:1,max:1,A:{r:60}}:{k:'barrier',x:f.x,gy:f.gy,hp:1,max:1,A:{hp:1}};const H=f.k==='tower'?42:f.k==='mgnest'?28:f.k==='fema'?18:14,st=Math.min(4,Math.floor(f.pct/25)+1),fr=st/4*.92;
    const dr=()=>{drawBld(b);if(b.k==='mgnest')drawNestFront(b,f.pct<75);};ctx.save();ctx.globalAlpha=.18;dr();ctx.restore();
    ctx.save();ctx.beginPath();ctx.rect(f.x-24,f.gy-H*fr-1,48,H*fr+4);ctx.clip();dr();ctx.restore();
    ctx.save();ctx.strokeStyle='#c89a4a';ctx.lineWidth=.8;const top=f.gy-H*fr-3;for(const dx of [-10,10]){ctx.beginPath();ctx.moveTo(f.x+dx,f.gy);ctx.lineTo(f.x+dx,top);ctx.stroke();}ctx.beginPath();ctx.moveTo(f.x-11,top+1);ctx.lineTo(f.x+11,top+1);ctx.stroke();
    ctx.fillStyle='#ffb43a';ctx.fillRect(f.x-11,f.gy+1.5,22,1.2);
    const by=f.gy-H-8;ctx.fillStyle='rgba(0,0,0,.7)';ctx.fillRect(f.x-11,by,22,3);ctx.fillStyle='#ffb43a';ctx.fillRect(f.x-10.5,by+.5,21*Math.min(1,f.pct/100),2);
    ctx.font='bold 3.6px monospace';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText(Math.floor(f.pct)+'%',f.x,by-1);ctx.restore();};
  const drawBld=b=>{const x=Math.round(b.x),gy=b.gy;ctx.save();if(b.hitT>0){ctx.globalAlpha=.75;}
    if(b.k==='tower'){const W=8,TH=35,n=b.floors.length;const top=gy-TH*n;
      shadow(ctx,x,gy,11);
      for(let i=0;i<n;i++){const y0=gy-TH*i,y1=y0-TH,kind=b.floors[i];
        ctx.strokeStyle='rgba(170,180,190,.35)';ctx.lineWidth=.4;   // chain-link: diamond lattice on the lower part of each floor
        ctx.save();ctx.beginPath();ctx.rect(x-W,y0-14,2*W,14);ctx.clip();for(let k=-W-12;k<=W+12;k+=2.5){ctx.beginPath();ctx.moveTo(x+k,y0-1);ctx.lineTo(x+k+12,y0-13);ctx.stroke();ctx.beginPath();ctx.moveTo(x+k,y0-1);ctx.lineTo(x+k-12,y0-13);ctx.stroke();}ctx.restore();
        ctx.fillStyle='#4a5058';ctx.fillRect(x-W-1,y0-14,2*W+2,1);
        ctx.strokeStyle='#6a7280';ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x-W+2,y0);ctx.lineTo(x+W-2,y1+2);ctx.moveTo(x+W-2,y0);ctx.lineTo(x-W+2,y1+2);ctx.stroke();   // X brace
        ctx.fillStyle='#6a4a2a';ctx.fillRect(x-W-3,y1,2*W+6,2.5);ctx.fillStyle='#8a6438';ctx.fillRect(x-W-3,y1,2*W+6,1);   // plank floor (units stand right on this)
        ctx.save();ctx.translate(x-4.2,y0-23);ctx.scale(.7,.7);ctx.translate(-(x-6),-(y0-24));const sx=x-6,sy=y0-24;ctx.fillStyle='#1a1410';ctx.fillRect(sx-1,sy-1,14,10);   // the floor's sign shows what it does
        if(kind==='med'){ctx.fillStyle='#f2f2ea';ctx.fillRect(sx,sy,12,8);ctx.fillStyle='#d0202a';ctx.fillRect(sx+5,sy+1,2,6);ctx.fillRect(sx+3,sy+3,6,2);}
        else if(kind==='ammo'){ctx.fillStyle='#4a5a2a';ctx.fillRect(sx,sy,12,8);ctx.fillStyle='#d8b040';for(let q=0;q<3;q++){ctx.fillRect(sx+2+q*3,sy+2,2,5);ctx.fillStyle='#b08020';ctx.fillRect(sx+2+q*3,sy+2,2,1);ctx.fillStyle='#d8b040';}}
        else{ctx.fillStyle='#2a3a5a';ctx.fillRect(sx,sy,12,8);ctx.fillStyle='#9ad0ff';ctx.beginPath();ctx.arc(sx+4,sy+4,2,0,7);ctx.arc(sx+8,sy+4,2,0,7);ctx.fill();ctx.fillStyle='#1a1410';ctx.fillRect(sx+5.5,sy+3,1,2);}ctx.restore();}
      ctx.fillStyle='#5a626e';ctx.fillRect(x-W,top,2.2,gy-top);ctx.fillRect(x+W-2.2,top,2.2,gy-top);ctx.fillStyle='#8a94a2';ctx.fillRect(x-W,top,.8,gy-top);ctx.fillRect(x+W-2.2,top,.8,gy-top);   // steel legs
      ctx.fillStyle='#7a5a34';ctx.fillRect(x+W+3,top-2,1,gy-top+2);ctx.fillRect(x+W+7,top-2,1,gy-top+2);for(let y=gy-2;y>top;y-=3)ctx.fillRect(x+W+3,y,5,.8);   // ladder all the way up (the only way on or off)
      if(n>=3){ctx.fillStyle='#3a3f48';ctx.fillRect(x-W-3,top-14,2,9);ctx.fillRect(x+W+1,top-14,2,9);ctx.fillStyle='#6a4a2a';ctx.fillRect(x-W-4,top-15,2*W+8,2);}   // lookout roof
      {const m=b.max,w=Math.min(26,m*3+2);ctx.fillStyle='#000a';ctx.fillRect(x-w/2-1,top-20,w+2,3);for(let k=0;k<m;k++){ctx.fillStyle=k<b.hp?'#ffd23f':'#4a4030';ctx.fillRect(x-w/2+k*(w/m)+.3,top-19,w/m-.6,1);}
        if(b.life!=null&&b.lifeMax){const f=Math.max(0,b.life/b.lifeMax);ctx.fillStyle='#000a';ctx.fillRect(x-w/2-1,top-16,w+2,2);ctx.fillStyle=f<.25?'#ff6a4a':'#7fd8ff';ctx.fillRect(x-w/2,top-15.5,w*f,1);}}}   /* hits left, one pip per hit; 0.12.399 the blue bar under it is the time it has left */
    else if(b.k==='fema'){shadow(ctx,x,gy,14);   /* 0.12.426 FEMA station: a pallet of supply crates under a blue tarp, water jugs and a first aid case, with a soft green aura */
      if(b.life!=null){const pu=.5+.5*Math.sin((b.t||0)*3);ctx.strokeStyle=`rgba(120,230,140,${.18+.12*pu})`;ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(x,gy,b.A.r,b.A.r*.18,0,0,7);ctx.stroke();}
      ctx.fillStyle='#6a4a28';ctx.fillRect(x-12,gy-2,24,2);ctx.fillStyle='#8a6438';for(let i=-11;i<12;i+=5)ctx.fillRect(x+i,gy-2,3,.8);
      const crate=(cx,cy,w,h)=>{ctx.fillStyle='#9a7444';ctx.fillRect(cx,cy,w,h);ctx.fillStyle='#b88e56';ctx.fillRect(cx,cy,w,.8);ctx.strokeStyle='#5a3e1e';ctx.lineWidth=.4;ctx.strokeRect(cx+.2,cy+.2,w-.4,h-.4);ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+w,cy+h);ctx.stroke();};
      crate(x-11,gy-9,8,7);crate(x-3,gy-9,8,7);crate(x-7,gy-15,8,6);
      ctx.fillStyle='#2a5aa8';ctx.beginPath();ctx.moveTo(x-12,gy-9);ctx.lineTo(x-8,gy-17);ctx.lineTo(x+2,gy-17);ctx.lineTo(x+6,gy-9);ctx.lineTo(x+5,gy-7);ctx.lineTo(x-11,gy-7);ctx.fill();
      ctx.fillStyle='#3a74c8';ctx.fillRect(x-8,gy-17,10,1);ctx.fillStyle='#fff';ctx.font='bold 3.4px monospace';ctx.textAlign='center';ctx.fillText('FEMA',x-3,gy-11.5);
      for(const j of [0,3.2])ctx.fillStyle='#9ad0e8',ctx.fillRect(x+6+j,gy-7,2.6,5),ctx.fillStyle='#d8f0ff',ctx.fillRect(x+6.4+j,gy-6.6,.6,4),ctx.fillStyle='#2a6aa8',ctx.fillRect(x+6.6+j,gy-8,1.4,1);
      ctx.fillStyle='#f0f0e8';ctx.fillRect(x+6,gy-12,6,4.6);ctx.fillStyle='#d0202a';ctx.fillRect(x+8.4,gy-11.6,1.2,3.8);ctx.fillRect(x+7.1,gy-10.3,3.8,1.2);
      if(b.life!=null){ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(x-8,gy-21,16,1.6);ctx.fillStyle='#7ab8ff';ctx.fillRect(x-8,gy-21,16*Math.max(0,b.life/30),1.6);}}
    else if(b.k==='mgnest'){shadow(ctx,x,gy,16);ctx.strokeStyle='#26262a';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(x+1,gy-16);ctx.lineTo(x-3,gy-9);ctx.moveTo(x+1,gy-16);ctx.lineTo(x+5,gy-9);ctx.stroke();}   /* 0.12.425 MG Nest back layer: shadow and tripod (the rest draws in front of the gunner) */
    else if(b.k==='barrier'){const w=7,h=17,L=x-w,R=x+w,T=gy-h;shadow(ctx,x,gy,10);   /* 0.12.76 (Kyle): one HESCO_Barrier cell, like his photos */
      ctx.fillStyle='#a8946c';ctx.fillRect(L,T,2*w,h);ctx.fillStyle='#c2ad84';ctx.fillRect(L+1,T+1,w-1,h-2);ctx.fillStyle='#8e7a56';ctx.fillRect(x+3,T+1,w-3,h-2);   // geotextile, lit from the left
      for(let yy=T+2;yy<gy;yy+=2.6){ctx.fillStyle='rgba(120,100,70,.35)';ctx.fillRect(L,yy,2*w,.5);}   // fabric bulging between the wires
      ctx.strokeStyle='rgba(70,72,74,.85)';ctx.lineWidth=.35;for(let xx=L+1.6;xx<R;xx+=2.4){ctx.beginPath();ctx.moveTo(xx,T);ctx.lineTo(xx,gy);ctx.stroke();}for(let yy=T+1.3;yy<gy;yy+=2.4){ctx.beginPath();ctx.moveTo(L,yy);ctx.lineTo(R,yy);ctx.stroke();}   // welded wire mesh
      ctx.fillStyle='#3e4246';for(const cx of[L,x,R-1])ctx.fillRect(cx,T-1,1,h+1);ctx.fillStyle='#7a8086';for(let yy=T;yy<gy;yy+=1.6)for(const cx of[L,x,R-1])ctx.fillRect(cx,yy,1,.6);   // coil-joint rods
      ctx.fillStyle='#5a4228';ctx.beginPath();ctx.moveTo(L-.5,T+.5);ctx.quadraticCurveTo(x-3,T-4,x,T-2.6);ctx.quadraticCurveTo(x+4,T-4.5,R+.5,T+.5);ctx.closePath();ctx.fill();ctx.fillStyle='#7a5c38';ctx.fillRect(x-4,T-2.6,3,1);   // dirt heaped over the top
      ctx.fillStyle='#c8b48a';ctx.fillRect(L,T,2*w,1);   // the fabric lip folded over the rim
      if(b.hp<b.max*.6){ctx.strokeStyle='#4a3a22';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(x-3,T+4);ctx.lineTo(x-1,T+8);ctx.lineTo(x-3,T+11);ctx.stroke();ctx.fillStyle='#6a5030';ctx.fillRect(x-2,gy-1,4,1);}   // torn, dirt spilling
      if(b.hp<b.max){ctx.fillStyle='#000a';ctx.fillRect(x-8,T-8,16,3);ctx.fillStyle='#ffd23f';ctx.fillRect(x-7,T-7,14*Math.max(0,b.hp/b.max),1);};{const nx=x+1,ny=gy-17;const pu=(Math.sin((g.t||0)*7+b.x)+1)/2;   /* 0.12.429 (Kyle): a little battery noise maker strapped on top. Zombies love noise */
      ctx.fillStyle='#2a2a30';ctx.fillRect(nx-3.2,ny-4.2,6.4,4.4);ctx.fillStyle='#45454e';ctx.fillRect(nx-3.2,ny-4.2,6.4,.8);ctx.fillStyle='#14141a';ctx.beginPath();ctx.arc(nx-.6,ny-2,1.5,0,7);ctx.fill();ctx.fillStyle='#5a5a64';ctx.beginPath();ctx.arc(nx-.6,ny-2,.6,0,7);ctx.fill();
      ctx.fillStyle=pu>.5?'#ff3a2a':'#5a1a14';ctx.fillRect(nx+1.6,ny-3.6,1,1);ctx.strokeStyle='#8a8a92';ctx.lineWidth=.4;ctx.beginPath();ctx.moveTo(nx+2.2,ny-4.2);ctx.lineTo(nx+3,ny-6.4);ctx.stroke();ctx.fillStyle='#c8a040';ctx.fillRect(nx-3.6,ny-1.4,.8,1.4);
      for(let r=0;r<3;r++){const ph=((g.t||0)*1.6+r/3)%1;ctx.strokeStyle=`rgba(255,220,120,${.5*(1-ph)})`;ctx.lineWidth=.5;ctx.beginPath();ctx.arc(nx+1,ny-2,2.5+ph*9,-.9,.9);ctx.stroke();}}}
    else if(b.k==='tesla'){shadow(ctx,x,gy,6);ctx.fillStyle='#3a3f48';ctx.fillRect(x-4,gy-4,8,4);ctx.fillStyle='#22262c';ctx.fillRect(x-1,gy-16,2,12);
      for(let y=gy-15;y<gy-5;y+=2){ctx.fillStyle='#c87a3a';ctx.fillRect(x-2.5,y,5,1);}ctx.save();ctx.globalCompositeOperation='lighter';glow(ctx,x,gy-19,3+Math.sin(g.t*12),'#6ad0ff',.5);glow(ctx,x,gy-19,1.4,'#e8fbff',1);
      if(Math.random()<.5){ctx.strokeStyle='rgba(160,230,255,.8)';ctx.lineWidth=.5;zig(x,gy-19,x+(Math.random()-.5)*12,gy-19+(Math.random()-.5)*10,3,1.5);}ctx.restore();
      ctx.fillStyle='#000a';ctx.fillRect(x-6,gy-25,12,2.5);ctx.fillStyle='#6ad0ff';ctx.fillRect(x-5,gy-24.5,10*Math.max(0,b.hp/b.max),1);}
    else if(b.k==='turret'&&b.tower){}
    else if(b.k==='turret'&&false){const d=b.face||-1,ty=gy-22;ctx.fillStyle='#2a2e34';ctx.fillRect(x-3,ty,6,4);ctx.fillStyle='#4a525c';ctx.fillRect(x-2,ty-3,5,3);ctx.fillStyle='#1a1c20';ctx.fillRect(d>0?x+2:x-9,ty-2,7,1.5);
      ctx.fillStyle='#e8c020';ctx.fillRect(x-3,ty+3,6,.8);if(b.hp<b.max){ctx.fillStyle='#000a';ctx.fillRect(x-6,ty-7,12,2.5);ctx.fillStyle='#ffd23f';ctx.fillRect(x-5,ty-6.5,10*Math.max(0,b.hp/b.max),1);}}
    if(b.k==='turret'&&b.car)drawTurret(b);
    if(b.k==='turret'&&b.mech&&b.hp>0)drawTurret(b);
    ctx.restore();};
  const engFx=()=>{for(const S of g.satchels||[]){const y=S.gy-(S.hgt||0)*.5-2;ctx.fillStyle='#3a2a18';ctx.fillRect(S.x-3,y-3,6,4);ctx.fillStyle='#6a4a28';ctx.fillRect(S.x-3,y-3,6,1);ctx.fillStyle='#2a1c10';ctx.fillRect(S.x-1,y-5,2,2);   /* 0.12.75 satchel: canvas pouch, strap, blinking red light */
      if(Math.floor(g.t*3)%2){ctx.save();ctx.globalCompositeOperation='lighter';glow(ctx,S.x+2,y-2,1.6,'#ff2a1a',.9);ctx.restore();}}
    for(const f of g.fx){const k=f.t/f.life;if(f.k==='spark'){ctx.fillStyle=k<.4?'#fff6c0':'#ffb040';for(let i=0;i<3;i++)ctx.fillRect(f.x+Math.cos(i*2.1+f.x)*k*6,f.gy-4-Math.sin(i*2.1+f.x)*k*5+k*k*6,1,1);}
      else if(f.k==='flare'){const u=Math.min(1,k),px=f.x0+(f.x1-f.x0)*u,py=f.y0+(f.y1-f.y0)*u-Math.sin(u*Math.PI)*70;ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='#7dff7d';ctx.beginPath();ctx.arc(px,py,1.6,0,7);ctx.fill();ctx.fillStyle='rgba(120,255,120,.35)';ctx.beginPath();ctx.arc(px,py,4,0,7);ctx.fill();ctx.restore();}   /* 0.12.331 green flare */
      else if(f.k==='plate'){const u=Math.min(1,k),px=f.x0+(f.x1-f.x0)*u,py=f.y0+(f.y1-f.y0)*u-Math.sin(u*Math.PI)*10;ctx.fillStyle='#f2f2ea';ctx.fillRect(px-2,py,4,1);ctx.fillStyle='#c86a2a';ctx.fillRect(px-1,py-1,2,1);}
      else if(f.k==='pellet'){const u=Math.min(1,k*1.1),px=f.x0+(f.x1-f.x0)*u,py=f.y0+(f.y1-f.y0)*u,L=f.small?1.6:2.4,dx=f.x1-f.x0,dy=f.y1-f.y0,dl=Math.hypot(dx,dy)||1;ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=f.small?'rgba(255,214,140,.9)':'rgba(255,236,170,.95)';ctx.lineWidth=f.small?.45:.6;ctx.beginPath();ctx.moveTo(px-dx/dl*L,py-dy/dl*L);ctx.lineTo(px,py);ctx.stroke();ctx.restore();}   /* 0.12.326 turret rounds: small fast slugs, like the nail gun */
      else if(f.k==='tracer'){ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,220,140,${1-k})`;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(f.x0,f.y0);ctx.lineTo(f.x1,f.y1);ctx.stroke();glow(ctx,f.x0,f.y0,1.6,'#ffd080',.8*(1-k));ctx.restore();}}
    /* 0.12.480 (Kyle): the grey Field_Plating strip across the body is gone; the plate kit still shows as the little grey shield pip over the health bar */};
  /* 0.12.331 SeeKyle: his boys, the meetup circle and the camp stove */
  const drawKid=K=>{const U=UNITS['kid_'+K.who];if(!U)return;const A=U[K.anim]||U.run;const fr=Math.floor(K.at*(K.anim==='howl'?7:K.anim==='run'||K.anim==='naruto'?12:8))%A.n;
    ctx.save();shrinkAt(ctx,K.x,K.gy,HS);drawUnit(ctx,A,fr,K.x,K.gy,ART_SCALE/A.pre/HS*(K.who==='leif'?1.17:1),   /* 0.12.394 (Kyle): Leif is big for 4, Leon small for 7: Leif just a hair shorter than his brother */null,0,0,(K.face||1)<0);ctx.restore();
    if(K.st==='howl'||K.t<1.2){ctx.save();ctx.font='bold 6px monospace';ctx.textAlign='center';ctx.fillStyle='#000a';ctx.fillText('WOLF OUT!!!',K.x+.5,K.gy-30.5);ctx.fillStyle=K.who==='leif'?'#ff6b6b':'#7dff7d';ctx.fillText('WOLF OUT!!!',K.x,K.gy-31);ctx.restore();}};
  const drawZone=Z=>{const A=Z.A,a=Math.min(1,Z.t*3)*(Z.t>A.dur-1?Math.max(0,A.dur-Z.t):1);ctx.save();ctx.globalAlpha=.85*a;
    const rx=A.rx,ry=Math.max(14,rx*.38);ctx.fillStyle='rgba(80,255,120,.10)';ctx.beginPath();ctx.ellipse(Z.x,Z.gy-2,rx,ry,0,0,7);ctx.fill();
    ctx.strokeStyle='rgba(120,255,140,.8)';ctx.lineWidth=1;ctx.setLineDash([3,2]);ctx.lineDashOffset=-g.t*6;ctx.beginPath();ctx.ellipse(Z.x,Z.gy-2,rx,ry,0,0,7);ctx.stroke();ctx.setLineDash([]);
    ctx.font='bold 5px monospace';ctx.textAlign='center';ctx.fillStyle='#bfffc8';ctx.fillText('EVERYONE, COME TOGETHER  +'+Math.round((Z.n||0)*A.per*100)+'%',Math.max(62,Z.x),Z.gy-ry-4);ctx.restore();};
  const drawStove=S=>{const x=S.x,gy=S.gy;ctx.save();ctx.fillStyle='#2a2a30';ctx.fillRect(x-5,gy-6,10,6);ctx.fillStyle='#4a4a52';ctx.fillRect(x-6,gy-7,12,1.5);ctx.fillStyle='#1a1a1e';ctx.fillRect(x-4,gy-1,1,1);ctx.fillRect(x+3,gy-1,1,1);
    const f=Math.sin(g.t*20)*.6;ctx.fillStyle='#ff8a2a';ctx.fillRect(x-3,gy-8.5+f*.4,6,1.5);ctx.fillStyle='#ffd24a';ctx.fillRect(x-2,gy-9+f*.3,4,1);
    ctx.fillStyle='#7a7a82';ctx.fillRect(x-3.5,gy-11,7,2.4);ctx.fillStyle='rgba(230,230,230,.35)';for(let i=0;i<3;i++){const k=(g.t*.8+i/3)%1;ctx.fillRect(x-2+i*2+Math.sin(g.t*3+i)*1.2,gy-13-k*10,1.2,1.2);}ctx.restore();};
  /* 0.12.848 Ritual_Pact's Demonic_Eye: 7-frame wing flap from Kyle's sprite (128x96 frames), up where the bats fly; purple eye-beam when it fires */
  /* 0.12.849 Odessa_Graves: Hexbound thralls (a zombie with green eyes, purple hex marks and a glowing green spirit thread to her),
     her ring of hex candles, the Rhystic_Slash wave and its hex marks */
  const drawThrall=T=>{const h=T.owner;const up=T.rise>0?1-T.rise/.6:1;const fade=Math.min(1,(T.dur-T.t)/.6);
    if(h&&h.alive){const hx=g.heroX(h),hy=(h.gy||g.G)-9,tx=T.x,ty=T.gy-7,mx=(hx+tx)/2,my=Math.max(hy,ty)+5+Math.sin(g.t*3+T.id)*2;   /* 0.12.900 (Kyle): thread meets them at the mid-section, rounded ends */
      ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';ctx.globalAlpha=.35*fade*up;ctx.fillStyle='#5aff6a';for(const [px,py] of [[hx,hy],[tx,ty]]){ctx.beginPath();ctx.arc(px,py,1.5,0,7);ctx.fill();}ctx.strokeStyle='#5aff6a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(hx,hy);ctx.quadraticCurveTo(mx,my,tx,ty);ctx.stroke();
      ctx.globalAlpha=(.75+.25*Math.sin(g.t*9+T.id))*fade*up;ctx.strokeStyle='#c8ffb8';ctx.lineWidth=.7;ctx.stroke();ctx.restore();}   /* 0.12.916 (Kyle): two thirds as thick */
    const fe={type:T.type||'zombie',skin:T.skin,E:{scale:.88},x:T.x,gy:T.gy+(1-up)*6,lane:0,walkT:T.walkT,animT:T.animT,face:T.face,moving:T.moving,hitFlash:0,max:1,hp:1};
    ctx.save();ctx.globalAlpha=fade*Math.max(.2,up);try{drawEnemy(fe);}catch(_){}ctx.restore();
    ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=(.18+.08*Math.sin(g.t*5+T.id))*fade;ctx.fillStyle='#9a40ff';ctx.beginPath();ctx.ellipse(T.x,T.gy-10,7,13,0,0,7);ctx.fill();
    ctx.globalAlpha=fade;ctx.fillStyle='#7dff6a';const ex=T.x+(T.face||1)*2;ctx.fillRect(Math.round(ex),Math.round(T.gy-20),1,1);ctx.fillRect(Math.round(ex+(T.face||1)*2),Math.round(T.gy-20),1,1);ctx.restore();
    if(T.max&&T.hp<T.max){const w=12,x0=Math.round(T.x-w/2),y0=Math.round(T.gy-28);ctx.fillStyle='#000a';ctx.fillRect(x0-1,y0-1,w+2,3);ctx.fillStyle='#7dff6a';ctx.fillRect(x0,y0,Math.round(w*Math.max(0,T.hp/T.max)),1);}};
  const drawCandles=C=>{const fade=Math.min(1,C.t/.3,(C.dur-C.t)/.5),rx=C.r,ry=C.r*.35;ctx.save();ctx.globalAlpha=.16*fade;ctx.fillStyle='#6a2a8a';ctx.beginPath();ctx.ellipse(C.x,C.gy,rx,ry,0,0,7);ctx.fill();
    ctx.globalAlpha=.45*fade;ctx.strokeStyle='#9a40ff';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(C.x,C.gy,rx,ry,0,0,7);ctx.stroke();
    const n=10;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,x=Math.round(C.x+Math.cos(a)*rx),y=Math.round(C.gy+Math.sin(a)*ry);ctx.globalAlpha=fade;ctx.fillStyle='#e8dcc0';ctx.fillRect(x-1,y-4,2,4);ctx.fillStyle='#4a3a2a';ctx.fillRect(x-1,y,2,1);
      const fl=Math.sin(g.t*14+i*1.7)>0;ctx.fillStyle=i%2?'#7dff6a':'#ffb84a';ctx.fillRect(x-(fl?0:1),y-6,1,2);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.25*fade;ctx.fillStyle=i%2?'#7dff6a':'#ffb84a';ctx.beginPath();ctx.arc(x,y-6,3+(C.glow||0),0,7);ctx.fill();if(C.glow>0){ctx.globalAlpha=.5*C.glow;const gr=ctx.createLinearGradient(0,y-6-34*C.glow,0,y-4);gr.addColorStop(0,'rgba(154,64,255,0)');gr.addColorStop(1,i%2?'#7dff6a':'#b070ff');ctx.fillStyle=gr;ctx.fillRect(x-1,y-6-34*C.glow,2,34*C.glow);}ctx.globalCompositeOperation='source-over';}
    if(C.glow>0){ctx.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const q=(C.glow*2+i/3)%1;ctx.globalAlpha=(1-q)*.6;ctx.strokeStyle=i%2?'#7dff6a':'#b070ff';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(C.x,C.gy-q*22,rx*(1-q*.25),ry*(1-q*.25),0,0,7);ctx.stroke();}ctx.globalCompositeOperation='source-over';}   /* 0.12.916 Ritual_Jump: both circles flare while she chants */
    if(C.A&&C.A.heal>0){ctx.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const q=(g.t*.35+i/6)%1;ctx.globalAlpha=.22*fade*Math.sin(q*3.14);ctx.fillStyle='#ffc0e0';ctx.beginPath();ctx.arc(C.x+Math.sin(i*2.4+g.t*.6)*rx*.7,C.gy-q*20,1.6+q*2,0,7);ctx.fill();}}   /* Soothing_Incense: a little pink smoke */
    ctx.restore();};
  const drawRWave=W=>{const k=Math.abs(W.x-W.x0)/W.A.len,a=Math.max(0,1-k*.8);ctx.save();ctx.globalCompositeOperation='lighter';ctx.translate(W.x,W.gy-14);ctx.scale(W.dir,1);
    for(const [c,lw,off] of [['rgba(154,64,255,'+(.7*a)+')',4,0],['rgba(125,255,106,'+(.9*a)+')',1.5,1]]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();ctx.arc(-6+off,0,14,-1.15,1.15);ctx.stroke();}ctx.restore();};
  const drawDEye=D=>{const I=XIMG.deye;ctx.save();shrinkAt(ctx,D.x,g.G,HS);const rise=Math.min(1,D.t/.6),fade=Math.min(1,(D.dur-D.t)/.5);ctx.globalAlpha=Math.max(0,fade)*(.4+.6*rise);
    if(D.beamT>0){ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(200,60,255,.9)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(D.x,D.y+4);ctx.lineTo(D.bx,D.by);ctx.stroke();ctx.strokeStyle='rgba(255,210,255,.9)';ctx.lineWidth=1;ctx.stroke();ctx.restore();}
    if(I&&I.complete&&I.naturalWidth){const fr=Math.floor(g.t*10+(D.orb||0))%7,s=.5;ctx.save();ctx.translate(D.x,D.y);if(D.face<0)ctx.scale(-1,1);ctx.imageSmoothingEnabled=false;ctx.drawImage(I,fr*128,0,128,96,-64*s,-56*s,128*s,96*s);ctx.restore();}
    else{ctx.fillStyle='#e8d070';ctx.beginPath();ctx.arc(D.x,D.y,5,0,7);ctx.fill();}
    ctx.restore();};
  const drawTent=T=>{const U=UNITS.tentacle;if(!U)return;const A=U[T.anim]||U.idle;let fr;const n=A.n;
    if(T.anim==='idle')fr=Math.floor(g.t*9+T.x)%n;else if(T.anim==='emerge')fr=Math.min(n-1,Math.floor(T.aT/.5*n));else if(T.anim==='attack')fr=Math.min(n-1,Math.floor(T.aT/.6*n));else if(T.anim==='hit')fr=Math.min(n-1,Math.floor(T.aT/.25*n));else fr=Math.min(n-1,Math.floor(T.aT/.8*n));
    ctx.save();shrinkAt(ctx,T.x,T.gy,HS);shadow(ctx,T.x,T.gy,9);drawUnit(ctx,A,fr,T.x,T.gy+1,T.big||1,null,T.hitT>0?(T.hitT-=1/60):0,0,T.face>0);ctx.restore();   // 0.12.70: Call_of_Cthulhu makes them 25% bigger
    if(T.hp<T.max&&T.anim!=='death'){const w=12,y=T.gy-36;ctx.fillStyle='#000a';ctx.fillRect(Math.round(T.x-w/2)-1,y-1,w+2,3);ctx.fillStyle='#9a50e8';ctx.fillRect(Math.round(T.x-w/2),y,Math.max(0,w*T.hp/T.max),1);}};
  /* 0.12.357 Ominous Trails / doors & windows: drawn right over the backdrop, BEHIND every unit and object, sitting 5px up the back edge */
  /* 0.12.387 (Kyle) Maple Hollow openings, drawn right on the building: Kyle's garage door rolled most of the way up (shut it to stop them),
     Cheez's doorway hanging open on a black hall (check it or board it up). Faint until someone notices, like the others. */
  const drawHoodPortal=p=>{const s=p.s,R=p.rect,w=R[2]*s,h=R[3]*s,x0=p.x-w/2,y0=p.ly+R[1]*s,st=p.state;ctx.save();ctx.globalAlpha=(p.seen||st!=='unk')?1:.4;
    if(p.art==='garage'){const shut=st==='blocked'||st==='safe',dh=h*(shut?1:.38);ctx.fillStyle='#040207';ctx.fillRect(x0,y0,w,h);
      ctx.fillStyle='#82829a';ctx.fillRect(x0,y0,w,dh);ctx.fillStyle='#5e5e72';for(let yy=y0+3*s;yy<y0+dh-.3;yy+=3*s)ctx.fillRect(x0,yy,w,.6);ctx.fillRect(x0,y0+dh-.7,w,.7);
      if(!shut){ctx.fillStyle='#14101c';ctx.fillRect(x0,y0+dh,w,1.2);}
      if(st==='blocked'){ctx.fillStyle='#2a2a34';ctx.fillRect(x0+w/2-1.6,y0+h-3.2,3.2,1.2);ctx.fillStyle='#d8c070';ctx.fillRect(x0+w/2-.9,y0+h-2.6,1.8,1.8);ctx.fillStyle='#6a5a28';ctx.fillRect(x0+w/2-.3,y0+h-1.9,.6,.6);}}
    else if(st!=='safe'){ctx.fillStyle='#020104';ctx.fillRect(x0,y0,w,h);ctx.fillStyle='#3a2a30';ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x0-2.4,y0+1);ctx.lineTo(x0-2.4,y0+h+.5);ctx.lineTo(x0,y0+h);ctx.fill();
      if(st==='blocked'){for(let i=0;i<3;i++){ctx.save();ctx.translate(x0+w/2,y0+h*(.22+.28*i));ctx.rotate((i%2?-1:1)*.22);ctx.fillStyle='#6b4a2c';ctx.fillRect(-w/2-1.5,-1.2,w+3,2.4);ctx.fillStyle='#8a6440';ctx.fillRect(-w/2-1.5,-1.2,w+3,.8);ctx.fillStyle='#c8c8c8';ctx.fillRect(-w/2-.8,-.4,.7,.7);ctx.fillRect(w/2+.1,-.4,.7,.7);ctx.restore();}}}
    ctx.globalAlpha=1;const my=y0+h*(p.art==='garage'?.72:.38);
    if(st==='spawn'&&(p.eyesT>0||(g.t*1.3+p.x*.07)%3<.9)){if(p.eyesT>0)p.eyesT-=1/60;ctx.fillStyle='#ff3c28';ctx.globalAlpha=.85;ctx.fillRect(p.x-2,my,1,1);ctx.fillRect(p.x+1,my,1,1);if(p.art==='garage'){ctx.fillRect(p.x+5,my+1,1,1);ctx.fillRect(p.x+8,my+1,1,1);}ctx.globalAlpha=1;}
    if(p.seen&&st==='unk'){const b=Math.round(Math.sin(g.t*5+p.x)*1);ptext(ctx,'!',p.x,y0-6+b,'#ff5a3a',1);}
    const wk=g.alive().find(h2=>h2.ptWork&&h2.ptWork.portal===p);if(wk){const k=Math.min(1,wk.ptWork.t/wk.ptWork.T);ctx.fillStyle='#000a';ctx.fillRect(p.x-8,y0-4,16,2.5);ctx.fillStyle=wk.ptWork.job==='check'?'#9ad8ff':'#d8b070';ctx.fillRect(p.x-8,y0-4,16*k,2.5);}
    ctx.restore();};
  for(const p of g.portals||[]){if(p.kind==='hood'){drawHoodPortal(p);continue;}const A=PORTAL_ART[p.art||p.kind];if(!XIMG.portals.complete)break;const bx=Math.round(p.x-A.mx),by=Math.round(LANES[0]-5-A.lift-A.h);
    ctx.globalAlpha=(p.seen||p.state!=='unk')?1:.4;ctx.drawImage(XIMG.portals,A.sx,A.sy,A.w,A.h,bx,by,A.w,A.h);ctx.globalAlpha=1;   /* 0.12.366: faint until someone notices it, like hidden traps */
    if(p.seen&&p.state==='unk'){const b=Math.round(Math.sin(g.t*5+p.x)*1);ptext(ctx,'!',p.x,(p.kind==='trail'?by+48:p.kind==='hoodgrass'?by-3:by-7)+b,'#ff5a3a',1);}   /* 0.12.368 (Kyle): once noticed, a red ! sits in the trail's dark mouth or right above the door/window */const mx=p.x,my=LANES[0]-5-A.lift-(A.eye||9);
    if(p.state==='spawn'&&(p.eyesT>0||(g.t*1.3+p.x*.07)%3<.9)){if(p.eyesT>0)p.eyesT-=1/60;ctx.fillStyle='#ff3c28';ctx.globalAlpha=.85;ctx.fillRect(mx-2,my,1,1);ctx.fillRect(mx+1,my,1,1);ctx.globalAlpha=1;}
    if(p.state==='blocked'&&p.kind==='hoodgrass'){ctx.save();ctx.translate(bx+A.w/2,by+A.h-5);ctx.rotate(-.12);const w=A.w-10;   /* 0.12.393: a busted section of picket fence dragged across the path */
      ctx.fillStyle='#3a3646';ctx.fillRect(-w/2,-5,w,1);ctx.fillRect(-w/2,-2,w,1);for(let i=0;i<w;i+=2.4){if(((i*13)%7)<1)continue;const hh=6+((i*7)%3);ctx.fillStyle=(Math.floor(i/2.4)%3)?'#686474':'#55515f';ctx.fillRect(-w/2+i,1-hh,1.5,hh);ctx.fillStyle='#8e8a9c';ctx.fillRect(-w/2+i,1-hh,1.5,.6);}ctx.restore();}
    else if(p.state==='blocked'){if(p.kind==='trail'){const D=OBST.log_big;ctx.save();drawUnit(ctx,{fw:D.fw,fh:D.fh,n:1,ax:D.fw/2,ay:D.fh-1,x:D.x,y:D.y,img:D.img||'obst'},0,mx,LANES[0]-4,.36,null,0,0,false);ctx.restore();}
      else{const w=A.w-6,h=A.h-6,x0=bx+3,y0=by+3;ctx.fillStyle='#6b4a2c';for(let i=0;i<3;i++){ctx.save();ctx.translate(x0+w/2,y0+h*(.25+.25*i));ctx.rotate((i%2?-1:1)*.18);ctx.fillRect(-w/2-1,-1.5,w+2,3);ctx.fillStyle='#8a6440';ctx.fillRect(-w/2-1,-1.5,w+2,1);ctx.fillStyle='#6b4a2c';ctx.restore();}
        ctx.fillStyle='#c8c8c8';for(let i=0;i<3;i++){ctx.fillRect(x0,y0+h*(.25+.25*i)-.5,1,1);ctx.fillRect(x0+w-1,y0+h*(.25+.25*i)-.5,1,1);}}}
    const wk=g.alive().find(h=>h.ptWork&&h.ptWork.portal===p);if(wk){const k=Math.min(1,wk.ptWork.t/wk.ptWork.T);ctx.fillStyle='#000a';ctx.fillRect(mx-8,by-4,16,2.5);ctx.fillStyle=wk.ptWork.job==='check'?'#9ad8ff':'#d8b070';ctx.fillRect(mx-8,by-4,16*k,2.5);}}
  const drawSbot=b=>{const BU=UNITS.broodbot;if(!BU||!BU.bot)return;const lit=b.det||(b.life<2&&Math.floor(g.t*8)%2===0);const A=lit?BU.botlit:b.lunge>0?BU.botlunge:BU.bot;const f=A.n>1?Math.floor(g.t*(b.moving||b.det?14:3)+b.id*7)%A.n:0;
      const hop=Math.sin(Math.max(0,b.hop)*Math.PI)*10;shadow(ctx,b.x,b.gy,3);drawUnit(ctx,A,f,b.x,b.gy-hop,ART_SCALE/A.pre*2.4,null,b.hitT>0?.1:0,0,(b.face||1)<0);
      if(b.hp<b.max&&!b.det){const w=8,x=Math.round(b.x-w/2),y=Math.round(b.gy-9);ctx.fillStyle='#120a14';ctx.fillRect(x-1,y-1,w+2,3);ctx.fillStyle='#ffc83a';ctx.fillRect(x,y,Math.max(1,Math.round(w*Math.max(0,b.hp)/b.max)),1);}};   /* 0.12.489 spider-bots, depth-sorted with everyone else */
  const drawBarrelB=(B)=>{const x=Math.round(B.x+(B.wob>0?Math.sin(g.t*60)*.7:0)),y=Math.round(B.gy);ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y,5,1.5,0,0,7);ctx.fill();   /* 0.12.216 a rusty red oil drum with a hazard band, dented as it takes hits */
      ctx.fillStyle='#1a0c0a';ctx.fillRect(x-5,y-14,10,14);ctx.fillStyle='#8a2a1e';ctx.fillRect(x-4,y-13,8,12);ctx.fillStyle='#b8402a';ctx.fillRect(x-4,y-13,2,12);ctx.fillStyle='#5a1a12';ctx.fillRect(x+2,y-13,2,12);
      ctx.fillStyle='#e8c030';ctx.fillRect(x-4,y-9,8,2);ctx.fillStyle='#1a0c0a';for(let i=0;i<4;i++)ctx.fillRect(x-4+i*2+(i%2),y-9,1,2);ctx.fillStyle='#3a1410';ctx.fillRect(x-5,y-14,10,1);ctx.fillRect(x-5,y-5,10,1);ctx.fillStyle='#c8c0b0';ctx.fillRect(x+1,y-14,2,1);
      if(B.dmg>0&&!B.gone){const fr=Math.min(1,B.dmg/B.hp);ctx.fillStyle='#120e10';const sx=x+(B.side||1)*5;for(let i=0;i<1+Math.round(fr*3);i++){const q=(g.t*(2+fr*6)+i*.37)%1;ctx.fillRect(Math.round(sx+(B.side||1)*q*(3+fr*6)),Math.round(y-10+q*q*9),1,1+(fr>.6?1:0));}}   /* oil streaming out, a gush when it's about to go */
      if(B.dmg>0){ctx.fillStyle='#120e10';ctx.fillRect(x-1,y-11,1,1);if(B.dmg>12)ctx.fillRect(x+1,y-6,1,1);if(B.dmg>20){ctx.fillStyle='#ff9a40';ctx.fillRect(x-2,y-12,1,1);}}ctx.restore();};
  const drawRadioR=()=>{const R=g.radio;const x=Math.round(R.x),y=Math.round(R.gy),live=R.state==='idle'||R.state==='playing';ctx.save();   /* 0.12.217 the hidden radio: a small dented boombox, antenna up; it glows while it talks, then sparks and goes dark */
      ctx.globalAlpha=R.state==='dead'?.7:R.state==='idle'?.72:.95;ctx.fillStyle='#1a1614';ctx.fillRect(x-5,y-6,10,6);   /* 0.12.394: a little dimmer */ctx.fillStyle=R.state==='dead'?'#3a3430':'#4a4038';ctx.fillRect(x-4,y-5,8,4);ctx.fillStyle='#22201c';ctx.fillRect(x-3,y-4,2,2);ctx.fillRect(x+1,y-4,2,2);
      ctx.fillStyle='#8a8070';ctx.fillRect(x-4,y-9,1,3);ctx.fillRect(x-5,y-11,1,2);
      if(R.state==='playing'){const p=.5+.5*Math.sin(g.t*20);ctx.fillStyle=`rgba(120,255,140,${.6+.4*p})`;ctx.fillRect(x-1,y-5,2,1);ctx.globalAlpha=.25*p;ctx.fillStyle='#9affb0';ctx.beginPath();ctx.arc(x,y-3,7,0,7);ctx.fill();}
      else if(R.state==='idle'&&Math.floor(g.t*1.3)%5===0){ctx.fillStyle='#7aff9a';ctx.fillRect(x-1,y-5,1,1);}   // a faint blink now and then: the clue
      if(R.state!=='dead'){ctx.globalAlpha=1;const gc=cityLike(g)?['#2a3442','#3a4656']:['#2c4a2a','#3e5e34','#55703c'];for(let i=0;i<9;i++){const bx=x-6+i*1.5,h=2+((i*7)%4);ctx.fillStyle=gc[i%gc.length];ctx.fillRect(bx,y-h,1,h);}}   /* 0.12.394 (Kyle): tucked behind a weed tuft (a rubble/trash pile downtown) */
      else if(R.state==='dying'&&Math.random()<.5){ctx.fillStyle=Math.random()<.5?'#ffe08a':'#fff';ctx.fillRect(x-4+Math.random()*8,y-8+Math.random()*6,1,1);}
      ctx.restore();};
  const drawPoolFire=(P)=>{const cx=(P.x0+P.x1)/2,w=(P.x1-P.x0)/2;ctx.save();ctx.globalAlpha=1;fireGlow(ctx,cx,P.gy-6,w+18,.35);
        if(ATLAS.smoke){const M=ATLAS.smoke,sk=(g.t*.25+P.seed)%1;drawUnit(ctx,M,14+Math.floor(sk*4),cx+Math.sin(g.t*.5+P.seed)*4,P.gy-18-sk*14,(w+10)/90,.28*(1-sk*.6),0,0,(Math.floor(P.seed)%2)===1);}
        const n=Math.max(2,Math.round(w*2/8));for(let i=0;i<n;i++){const x=P.x0+(P.x1-P.x0)*((i+.5)/n)+Math.sin(i*7.3+P.seed)*2,ph=g.t*1.25+i*.37+P.seed,hh=13+7*Math.abs(Math.sin(i*2.1+P.seed))+3*Math.sin(g.t*6+i);fireTongue(ctx,x,P.gy+1,hh,ph,(i+Math.floor(P.seed))%2===1);}
        for(let i=0;i<n-1;i++){const x=P.x0+(P.x1-P.x0)*((i+1)/n),ph=g.t*1.6+i*.51+P.seed*2;fireTongue(ctx,x,P.gy+2,8+3*Math.sin(g.t*7+i*3),ph,i%2===0,.85);}
        embers(ctx,g.t,cx,P.gy-10,w,Math.round(4+w/3),P.seed,40);;ctx.restore();};   /* 0.12.644 (Kyle): burning oil's flames and smoke stand at the pool's depth */
  const drawCrateK=(K)=>{const x=Math.round(K.x),y=Math.round(K.gy),k=K.t/K.A.dur,bl=k>.8&&Math.floor(g.t*6)%2;if(bl)return;   /* 0.12.200 Ammo_Drop crate: olive box, yellow stencil band, a faint gold ring for its reach */
    ctx.save();ctx.globalAlpha=.25;ctx.strokeStyle='#ffd27a';ctx.lineWidth=.6;ctx.beginPath();ctx.ellipse(x,y,K.A.r,K.A.r*.25,0,0,7);ctx.stroke();ctx.restore();shadow(ctx,x,y,5);
    ctx.fillStyle='#1c2016';ctx.fillRect(x-5,y-5,10,5);ctx.fillStyle='#4a5a32';ctx.fillRect(x-4.5,y-4.5,9,4);ctx.fillStyle='#5f7240';ctx.fillRect(x-4.5,y-4.5,9,1);ctx.fillStyle='#d8b030';ctx.fillRect(x-4.5,y-3,9,1);ctx.fillStyle='#1c2016';ctx.fillRect(x-.5,y-4.5,1,4);
    for(const o of g.alive())if(!K.taken.has(o)&&o.plan&&o.plan.intent==='crate'){ctx.fillStyle='#ffd27a';ctx.fillRect(x-.5,y-9-Math.abs(Math.sin(g.t*5))*1.5,1,2);break;}};
  const drawSnapQ=(q)=>{const U=UNITS.snappy;let A=U.idle,fr=Math.floor(q.animT*7)%U.idle.n;
    if(q.anim==='walk'){A=U.walk;fr=Math.floor(q.animT*9)%A.n;}else if(q.anim==='atk'){A=U[q.atkRow||'attack1'];fr=Math.min(A.n-1,Math.floor(q.animT/.6*A.n));}
    else if(q.anim==='hurt'){A=U.hurt;fr=Math.min(A.n-1,Math.floor(q.animT/.4*A.n));}else if(q.anim==='death'){A=U.death;fr=Math.min(A.n-1,Math.floor(q.animT/1.0*A.n));}
    const fade=q.anim==='death'?Math.max(0,1-Math.max(0,q.animT-.7)/.4):Math.min(1,q.t/.3);
    ctx.save();ctx.globalAlpha=.22*fade;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(Math.round(q.x),q.gy,7,1.6,0,0,7);ctx.fill();ctx.restore();
    if(q.anim!=='death'){ctx.save();ctx.globalCompositeOperation='lighter';glow(ctx,q.x,q.gy-8,q.buffT>0?12:9,`hsl(${(g.t*90+q.x*3)%360},90%,60%)`,q.buffT>0?.28:.12);ctx.restore();}
    const pk=q.t<.6?q.t/.6:1;ctx.save();if(pk<1)portalClip(ctx,q.x,q.gy,pk,26);shrinkAt(ctx,q.x,q.gy,HS);drawUnit(ctx,A,fr,q.x,q.gy,ART_SCALE/A.pre/HS*(1+(q.buffT>0?q.buff||0:0)),fade<1?fade:null,0,0,((q.face||1)>0)!==!!A.faceR);ctx.restore();if(pk<1)paintPortal(ctx,q.x,q.gy,pk,g.t,26);
    if(q.anim!=='death'&&q.hp<q.max){const w=14,x0=Math.round(q.x-w/2),y0=Math.round(q.gy-26);ctx.fillStyle='#000a';ctx.fillRect(x0-1,y0-1,w+2,3);ctx.fillStyle='#4ad86a';ctx.fillRect(x0,y0,Math.round(w*Math.max(0,q.hp/q.max)),1);}};
  const drawPslimeP=(p)=>{const A=UNITS.pslime['c'+p.col];if(!A)return;let fr=p.ph==='fly'?2:p.moving?Math.floor(p.t*12)%A.n:0;let al=1;
    if(p.st==='charge')fr=(Math.floor(p.t2*(10+p.t2*30))%2)?5:6;else if(p.st==='dash')fr=4;else if(p.st==='rest')fr=0;   /* squash and wiggle faster, then lunge */
    if(p.ph==='merge'){fr=6;al=Math.max(0,1-p.t/.3);}else if(p.ph==='crawl'&&p.pw!=null&&p.pw<8)al=Math.max(.25,p.pw/8);const QN=!!p.max;if(QN)al=1;const psc=QN?1.9:p.pw==null?1:.6+.4*Math.min(1.5,Math.max(0,p.pw)/100);   /* 0.12.862: a slime shrinks as it loses paint */
    const y=p.gy-p.h*HS;if(p.ph!=='fly'){ctx.save();ctx.globalAlpha=.2*al;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(Math.round(p.x),p.gy,QN?6:3,QN?1.6:.9,0,0,7);ctx.fill();ctx.restore();}
    ctx.save();shrinkAt(ctx,p.x,y,HS);drawUnit(ctx,A,fr,p.x,y,ART_SCALE/A.pre/HS*psc,al<1?al:null,0,0,((p.face||1)>0)!==!!A.faceR);ctx.restore();if(QN)queenFace(p,y);};
  const queenFace=(p,y)=>{const f=p.face||1,D=p.st==='dash',C=p.st==='charge';ctx.save();ctx.translate(p.x,y);ctx.scale(f,1);   /* 0.12.956 The_Blobby_Queen: glowing eyes and a mouthful of teeth, wide open on the dash */
    if(D){ctx.globalAlpha=.35;ctx.fillStyle=['#ff4a6a','#ffd23a','#4ad86a','#4aa8ff','#c04aff'][p.col];for(let i=1;i<4;i++)ctx.fillRect(-6-i*6,-5+i,7-i,5-i);ctx.globalAlpha=1;}
    const ex=D?5:4,ey=D?-6.5:C?-5:-7;ctx.fillStyle='#1a0510';ctx.fillRect(ex-3,ey-.8,5.5,2.6);ctx.fillStyle=C||D?'#ff2a2a':'#ffe04a';ctx.fillRect(ex-2.5,ey,1.6,1.3);ctx.fillRect(ex+.4,ey,1.6,1.3);
    ctx.strokeStyle='#1a0510';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(ex-3.4,ey-1.8);ctx.lineTo(ex-.8,ey-.5);ctx.moveTo(ex+2.8,ey-1.8);ctx.lineTo(ex+.2,ey-.5);ctx.stroke();
    const mh=D?4:C?2.6:1.4,mw=D?7:5.5,mx=ex-3.2,my=ey+2.4;ctx.fillStyle='#2a0414';ctx.fillRect(mx,my,mw,mh);ctx.fillStyle='#fff6e0';for(let i=0;i<mw-1;i+=1.6){ctx.beginPath();ctx.moveTo(mx+i,my);ctx.lineTo(mx+i+1.3,my);ctx.lineTo(mx+i+.65,my+Math.min(1.7,mh*.6));ctx.fill();if(mh>2){ctx.beginPath();ctx.moveTo(mx+i,my+mh);ctx.lineTo(mx+i+1.3,my+mh);ctx.lineTo(mx+i+.65,my+mh-1.4);ctx.fill();}}
    ctx.restore();if(p.hp<p.max){const w=12,x0=Math.round(p.x-w/2),y0=Math.round(p.gy-16);ctx.fillStyle='#000a';ctx.fillRect(x0-1,y0-1,w+2,3);ctx.fillStyle=p.hitF>0?'#fff':'#ff7ad8';ctx.fillRect(x0,y0,Math.round(w*Math.max(0,p.hp/p.max)),1);}};   /* 0.12.643 (Kyle): obstacles in front of summons now cover them */
  const items=[...DSAFE(()=>(g.ryH||[]).map(K=>[K.gy+.15,2,K.x,()=>drawHarpoon(ctx,g,K)])),...DSAFE(()=>(g.ryBalls||[]).map(b=>[b.gy+.1,1,b.x,()=>drawCannonball(ctx,b)])),...DSAFE(()=>(g.enemies||[]).filter(e=>e.ryJ&&!e.dead).map(e=>[(e.gy!=null?e.gy:g.G)+.2,2,e.x,()=>drawTrial(ctx,g,e)])),...DSAFE(()=>(g.whirls||[]).map(Q=>[Q.gy-30,-4,Q.x,()=>drawWhirl(ctx,g,Q)])),...DSAFE(()=>g.dtide?[[LANES[2]+.5,3,g.dtide.x,()=>drawDeadTide(ctx,g)]]:[]),...DSAFE(()=>g.gship?[[-50,-9,0,()=>drawGhostShip(ctx,g,W)]]:[]),...DSAFE(()=>g.heroes.filter(h=>h.setN&&(h.barn>0||h.underT>0||h.geyT>0)&&h.alive).map(h=>[(h.gy||G)+.3,1,h.x,()=>drawSetFx(ctx,g,h)])),...DSAFE(()=>(g.kegs||[]).map(K=>[K.gy+.1,-1,K.x,()=>drawKeg(ctx,g,K)])),...DSAFE(()=>g.heroes.filter(h=>h.par&&h.par.land).map(h=>[(h.gy||G)+.05,1,h.x,()=>drawParrot(ctx,g,h)])),...DSAFE(()=>(g.crosses||[]).map(K=>[K.gy-.4,-1,K.x,()=>drawCross(ctx,g,K)])),...DSAFE(()=>(g.blds||[]).map(b=>[b.k==='turret'&&b.car?LANES[Math.max(...b.car.lanes)]+.25:b.k==='turret'&&b.mech?b.gy+.3:b.gy-.3,-1,b.x,()=>drawBld(b)])),...DSAFE(()=>(g.blds||[]).filter(b=>b.k==='mgnest'&&b.hp>0).map(b=>[b.gy+.08,1,b.x,()=>drawNestFront(b)])),...DSAFE(()=>(g.founds||[]).map(f=>[f.gy-.3,-1,f.x,()=>drawFound(f)])),...DSAFE(()=>(g.blds||[]).filter(b=>b.k==='tower'&&b.hp>0&&b.floors).map(b=>[Math.max(b.gy,...(b.occ||[]).filter(Boolean).map(o=>o.gy||G))+.05,1,b.x,()=>drawTowerRail(b)])),...DSAFE(()=>(g.tentacles||[]).map(T=>[T.gy+.1,0,T.x,()=>drawTent(T)])),...DSAFE(()=>(g.dEyes||[]).map(D=>[D.gy-40,0,D.x,()=>drawDEye(D)])),...DSAFE(()=>(g.candles||[]).map(C=>[C.gy-60,0,C.x,()=>drawCandles(C)])),...DSAFE(()=>(g.thralls||[]).map(T=>[T.gy,0,T.x,()=>drawThrall(T)])),...DSAFE(()=>(g.rwaves||[]).map(W=>[W.gy+.3,0,W.x,()=>drawRWave(W)])),...DSAFE(()=>(g.zones7||[]).filter(Z=>Z.id==='od_mist').map(Z=>[Z.gy+4,1,Z.x,()=>graveMist(ctx,g,Z,Math.min(1,(Z.P.T-Z.t)/.5,Z.t/.3),1)])),...DSAFE(()=>hs.filter(h=>h.alive&&h.bcN>0).map(h=>[(h.gy||G)+.2,0,h.x,()=>{const x=Math.round(g.heroX(h))+9,y=Math.round((h.gy||G)-25);ctx.save();ctx.fillStyle='#e8dcc0';ctx.fillRect(x,y,3,1);ctx.fillRect(x-1,y-1,1,1);ctx.fillRect(x-1,y+1,1,1);ctx.fillRect(x+3,y-1,1,1);ctx.fillRect(x+3,y+1,1,1);ctx.restore();ptext(ctx,String(h.bcN),x+8,y+2,h.bcN>=30?'#ffd23f':h.bcN>=15?'#7dff6a':'#e8dcc0',.6);}])),...DSAFE(()=>(g.kids||[]).map(K=>[K.gy+.05,0,K.x,()=>drawKid(K)])),...DSAFE(()=>(g.sbots||[]).filter(b=>!b.gone).map(b=>[b.gy+.15,1,b.x,()=>drawSbot(b)])),...DSAFE(()=>(g.stoves||[]).map(S=>[S.gy-.2,-1,S.x,()=>drawStove(S)])),...DSAFE(()=>(g.meet?[[-998,-1,0,()=>drawZone(g.meet)]]:[])),...DSAFE(()=>(g.obst||[]).map(o=>[OBST[o.k].flat?-999:LANES[Math.max(...o.lanes)]+.2,-1,o.x,()=>drawOb(o)])),...DSAFE(()=>hs.filter(h=>h.alive).map(h=>[h.gy||G,0,h.x,()=>drawHero(h)])),...DSAFE(()=>(g.clones||[]).map(c=>[c.gy,0,c.x,()=>drawClone(c)])),...DSAFE(()=>(UNITS.snappy?(g.snaps||[]):[]).map(q=>[q.gy+.05,0,q.x,()=>drawSnapQ(q)])),...DSAFE(()=>(g.crates||[]).map(K=>[K.gy-.1,0,K.x,()=>drawCrateK(K)])),...DSAFE(()=>(g.barrels||[]).map(B=>[B.gy-.05,0,B.x,()=>drawBarrelB(B)])),...DSAFE(()=>(g.radio&&g.radio.x>-12)?[[g.radio.gy-.05,0,g.radio.x,()=>drawRadioR()]]:[]),...DSAFE(()=>(g.pools||[]).filter(P=>P.fire>0).map(P=>[P.gy+.1,0,(P.x0+P.x1)/2,()=>drawPoolFire(P)])),...DSAFE(()=>(g.slotm||[]).filter(S=>S.st!=='fly').map(S=>[S.gy+.03,0,S.x,()=>drawSlotM(ctx,g,S)])),...DSAFE(()=>(g.gdice||[]).filter(d=>d.land).map(d=>[d.gy1+.03,0,d.x1,()=>drawGDie(ctx,g,d)])),...DSAFE(()=>(UNITS.pslime?(g.pslimes||[]):[]).map(p=>[p.ph==='fly'?(p.gy||G)+40:p.gy+.02,0,p.x,()=>drawPslimeP(p)])),...DSAFE(()=>es.map(e=>[e.boss?G-.5:(e.gy!=null&&!e.fly?e.gy:G+e.lane-5),1,-e.x,()=>drawEnemy(e)]))]
    .sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]);
  // campfire (drawn behind the units) with sparks drifting up while it burns
  if(g.camp){const F=g.camp;let fr=0;if(F.state==='start')fr=1+Math.min(2,Math.floor(F.t/.3));else if(F.state==='burn')fr=4+Math.floor(g.t*8)%4;else if(F.state==='dying')fr=8+Math.min(2,Math.floor((F.dT||0)/.4));else fr=11;
    const A=Object.assign({},CAMPF,{x:fr*34,n:1});const fade=F.state==='dead'&&F.deadT>4?(5-F.deadT):1;drawUnit(ctx,A,0,F.x,F.gy+1,.5,fade,0,0,false);
    if(F.state==='burn'){ctx.save();ctx.globalCompositeOperation='lighter';glow(ctx,F.x,F.gy-6,14,'#ff9a30',.12+.04*Math.sin(g.t*9));
      for(let i=0;i<7;i++){const ph=((g.t*.7+i*.143)%1);const sx=F.x+Math.sin(i*2.3+g.t*2)*3+Math.sin(ph*9+i)*2,sy=F.gy-10-ph*28;ctx.fillStyle=ph<.6?'rgba(255,200,90,.95)':'rgba(255,120,40,'+(1-ph)*1.6+')';ctx.fillRect(sx,sy,ph<.3?1:.6,ph<.3?1:.6);}
      ctx.restore();}
    if(F.state==='dying'||F.state==='dead'){ctx.fillStyle='rgba(150,150,160,.25)';for(let i=0;i<3;i++){const ph=((g.t*.4+i*.33)%1);ctx.beginPath();ctx.arc(F.x+Math.sin(ph*6+i)*2,F.gy-6-ph*20,1.5+ph*3,0,7);ctx.fill();}}}
  traps();rainDraw();
  /* 0.12.51 enemy scrap mines: a rusted Trip Bomb cousin, dark red casing, spikes, a blinking red light and a taut wire. Unspotted ones are faint. */
  for(const M of g.mines||[]){if(!M.armed)continue;const x=Math.round(M.x),y=M.gy;ctx.save();
    if(M.fuse!=null&&Math.floor(g.t*16)%2===0)glow(ctx,x,y-3,7,'#ff3a2a',.55);   /* 0.12.652: tripped, flashing before it goes */
    if(M.shotgun&&!M.owner){const city=cityLike(g);   /* 0.12.158 tripwire shotgun: a bush (trash bags downtown), a barrel peeking out pointing left, a wire across the lane */
      ctx.globalAlpha=M.spotted?1:.55;ctx.strokeStyle='rgba(210,210,200,.6)';ctx.lineWidth=.4;ctx.beginPath();ctx.moveTo(x-10,y-5);ctx.lineTo(x-10,y+1.5);ctx.moveTo(x-10,y-4.5);ctx.lineTo(x-2,y-3.2);ctx.stroke();ctx.fillStyle='#3a2a24';ctx.fillRect(x-10.5,y-5.5,1,1);
      ctx.globalAlpha=1;if(M.gl){ctx.save();ctx.translate(x-1,y-4);ctx.rotate(.45);ctx.fillStyle='#3a4232';ctx.fillRect(-6,-1,6,2);ctx.fillStyle='#5a6a48';ctx.fillRect(-6,-1,6,.6);ctx.fillStyle='#000';ctx.fillRect(-6.4,-.8,.6,1.6);ctx.restore();}   /* 0.12.652 grenade launcher: one fat olive tube tilted up the lane */
      else{ctx.fillStyle='#2a2a2e';ctx.fillRect(x-6,y-4,5,1);ctx.fillStyle='#55555c';ctx.fillRect(x-6,y-4,5,.4);ctx.fillStyle='#000';ctx.fillRect(x-6.4,y-4,.5,1);}   /* twin barrels */
      if(city){ctx.fillStyle='#1c1f26';ctx.beginPath();ctx.ellipse(x+1.5,y-2.6,4.2,3,0,0,7);ctx.fill();ctx.fillStyle='#262a33';ctx.beginPath();ctx.ellipse(x+4.5,y-2,3.2,2.4,0,0,7);ctx.fill();ctx.fillStyle='#3a404c';ctx.fillRect(x+.5,y-5,1.4,.6);}
      else{for(const [bx,by,r,c] of [[x+1,y-3,3.6,'#1e3a1a'],[x+3.6,y-2.4,3,'#244a20'],[x-.6,y-1.6,2.6,'#2c5a26'],[x+2.4,y-4.6,2.4,'#30642a']]){ctx.fillStyle=c;ctx.beginPath();ctx.arc(bx,by,r,0,7);ctx.fill();}}
      if(M.spotted){const b=Math.round(Math.sin(g.t*5)*1);ptext(ctx,'!',x-4,y-12+b,'#ff5a3a',1);}ctx.restore();continue;}
    ctx.globalAlpha=M.spotted?1:.38;
    ctx.strokeStyle='rgba(200,200,190,.55)';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(x-7,y-1.5);ctx.lineTo(x+7,y-1.5);ctx.stroke();ctx.fillStyle='#3a2a24';ctx.fillRect(x-7.5,y-2.5,1,2);ctx.fillRect(x+6.5,y-2.5,1,2);   /* wire + stakes */
    ctx.fillStyle='#1c1412';ctx.fillRect(x-3,y-3,6,3);ctx.fillStyle='#6a2a1e';ctx.fillRect(x-2.5,y-2.5,5,2);ctx.fillStyle='#8a4a2a';ctx.fillRect(x-2,y-2.5,2,1);   /* rusted casing */
    if(M.cluster){ctx.fillStyle='#4a3a30';for(const sx of [-2.5,-.5,1.5]){ctx.beginPath();ctx.arc(x+sx+.5,y-3.6,.9,0,7);ctx.fill();}ctx.fillStyle='#c8a030';ctx.fillRect(x-2.5,y-1.2,5,.5);}   /* 0.12.157 cluster mine: little bomblets packed on top and a faded yellow band */
    else{ctx.fillStyle='#9a9a90';for(const sx of [-2.5,-.5,1.5])ctx.fillRect(x+sx,y-4,1,1);}   /* nail spikes */
    if(Math.floor(g.t*3)%2===0){const lc=M.owner?'#5aff6a':'#ff3a2a';ctx.fillStyle=lc;ctx.fillRect(x-.5,y-3.5,1,1);glow(ctx,x,y-3,1.6,lc,M.spotted?.3:.12);}   /* ours blink green */
    ctx.globalAlpha=1;if(M.spotted&&!M.owner){const b=Math.round(Math.sin(g.t*5)*1);ptext(ctx,'!',x,y-12+b,'#ff5a3a',1);}ctx.restore();}
  /* 0.12.643 crates are drawn in the depth-sorted list now */
  for(const b of g.bomblets||[]){let x,y;if(b.fuse<0){const u=Math.min(1,b.t/b.T);x=b.x0+(b.x1-b.x0)*u;y=b.gy0+(b.gy1-b.gy0)*u-Math.sin(u*Math.PI)*(b.H||14)-2;}else{x=b.x1;y=b.gy1-1.5;}   /* bomblets: arc, land, blink, pop */
    if(b.sk){shadow(ctx,b.fuse<0?b.x0+(b.x1-b.x0)*Math.min(1,b.t/b.T):b.x1,b.fuse<0?b.gy0+(b.gy1-b.gy0)*Math.min(1,b.t/b.T):b.gy1,1.6);const px=Math.round(x),py=Math.round(y);   /* 0.12.513 Bub's Bucket_Of_Scraps: a dented steel bucket slopping meat */
      ctx.fillStyle='#141418';ctx.fillRect(px-2.5,py-2,6,5);ctx.fillStyle='#8a909a';ctx.fillRect(px-2,py-1.5,5,4);ctx.fillStyle='#b8bec8';ctx.fillRect(px-2,py-1.5,5,.8);ctx.fillStyle='#8a1a22';ctx.fillRect(px-1.5,py-2.5,4,1.2);ctx.fillStyle='#c83030';ctx.fillRect(px-.5,py-3,1.5,.8);continue;}
    if(b.frag&&ATLAS.frag){const F=ATLAS.frag;shadow(ctx,b.fuse<0?b.x0+(b.x1-b.x0)*Math.min(1,b.t/b.T):b.x1,b.fuse<0?b.gy0+(b.gy1-b.gy0)*Math.min(1,b.t/b.T):b.gy1,1.4);drawUnit(ctx,F,b.fuse<0?0:2+Math.floor(g.t*10)%2,x,y+1.5,.42,null,0,b.fuse<0?b.t*14:0,false);continue;}   /* 0.12.175 the Soldier's frag: the pack's grenade, spinning in the air, then ticking on the ground */
    shadow(ctx,b.fuse<0?b.x0+(b.x1-b.x0)*Math.min(1,b.t/b.T):b.x1,b.fuse<0?b.gy0+(b.gy1-b.gy0)*Math.min(1,b.t/b.T):b.gy1,1.6);ctx.fillStyle='#2a201a';ctx.beginPath();ctx.arc(x,y,1.4,0,7);ctx.fill();ctx.fillStyle='#6a4a30';ctx.fillRect(x-.5+Math.cos(b.spin)*.6,y-.9,.8,.6);
    const blink=b.fuse<0?Math.floor(g.t*8)%2===0:Math.floor(g.t*24)%2===0;if(blink){ctx.fillStyle='#ff3a2a';ctx.fillRect(x-.4,y-1.6,.8,.8);glow(ctx,x,y-1.2,2,'#ff3a2a',.35);}}
  for(const h of g.alive())if(h.mine>0){const x=Math.round(g.heroX(h)-8),y=Math.round((h.gy||g.G)-31);ctx.fillStyle='#1c1412';ctx.fillRect(x-1,y,5,3);ctx.fillStyle='#6a2a1e';ctx.fillRect(x,y+1,3,1);ctx.fillStyle='#ff3a2a';ctx.fillRect(x+1,y,1,1);}   /* carrying a defused mine */
  /* 0.12.821 (Kyle) Tranquility: a huge glowing circle of the wild on the ground, under everyone */
  const groveDraw=()=>{for(const G of g.groves||[]){const a=Math.min(1,G.t/.4)*(G.t>G.T?Math.max(0,1-(G.t-G.T)/.6):1);if(a<=0)continue;const rx=G.r,ry=Math.max(10,G.r*.2),x=G.x,gy=G.gy,pulse=.5+.5*Math.sin(g.t*2.2);let sd=G.seed||1;const RN=()=>{sd=(sd*9301+49297)%233280;return sd/233280;};
    ctx.save();ctx.globalCompositeOperation='lighter';
    const gr=ctx.createRadialGradient(x,gy,2,x,gy,rx);gr.addColorStop(0,`rgba(140,255,170,${.22*a})`);gr.addColorStop(.7,`rgba(70,220,120,${.12*a})`);gr.addColorStop(1,'rgba(40,160,90,0)');
    ctx.save();ctx.translate(x,gy);ctx.scale(1,ry/rx);ctx.fillStyle=gr;ctx.beginPath();ctx.arc(0,0,rx,0,7);ctx.fill();ctx.restore();
    ctx.lineWidth=1;ctx.strokeStyle=`rgba(150,255,180,${(.45+.25*pulse)*a})`;ctx.beginPath();ctx.ellipse(x,gy,rx,ry,0,0,7);ctx.stroke();
    ctx.setLineDash([3,4]);ctx.lineDashOffset=-g.t*6;ctx.strokeStyle=`rgba(220,255,160,${.35*a})`;ctx.beginPath();ctx.ellipse(x,gy,rx*.82,ry*.82,0,0,7);ctx.stroke();ctx.setLineDash([]);
    ctx.restore();ctx.save();ctx.globalAlpha=a;
    for(let i=0;i<22;i++){const an=i/22*6.283+RN()*.2,px=x+Math.cos(an)*rx,py=gy+Math.sin(an)*ry,dir=RN()<.5?-1:1,len=6+RN()*7,sw=Math.sin(g.t*1.5+i)*1.2;
      ctx.strokeStyle=i%3?'#2f8a3a':'#4fb84a';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(px,py);ctx.quadraticCurveTo(px+dir*len*.6+sw,py-len*.9,px+dir*len*.2+sw,py-len*1.4);ctx.stroke();
      ctx.fillStyle='#6fe06a';ctx.fillRect(Math.round(px+dir*len*.45+sw),Math.round(py-len*.8),2,1);if(i%4===0){ctx.fillStyle='#bfffb0';ctx.fillRect(Math.round(px+dir*len*.2+sw),Math.round(py-len*1.4),1,1);}}
    for(let i=0;i<26;i++){const an=RN()*6.283,rr=Math.sqrt(RN())*.9,px=Math.round(x+Math.cos(an)*rx*rr),py=Math.round(gy+Math.sin(an)*ry*rr),k=RN(),grow=Math.min(1,(G.t-RN()*.6)*2);if(grow<=0)continue;
      if(k<.45){ctx.fillStyle='#3e9a3a';ctx.fillRect(px,py-2,1,2);ctx.fillRect(px+1,py-3,1,3);ctx.fillRect(px+2,py-1,1,1);}
      else{const c=k<.65?'#ff8ad2':k<.82?'#ffe36a':k<.92?'#ffffff':'#9ad8ff';ctx.fillStyle='#3e9a3a';ctx.fillRect(px,py-2,1,2);ctx.fillStyle=c;ctx.fillRect(px-1,py-3,3,1);ctx.fillRect(px,py-4,1,3);ctx.fillStyle='#fff6a0';ctx.fillRect(px,py-3,1,1);}}
    ctx.restore();ctx.save();ctx.globalCompositeOperation='lighter';
    for(let i=0;i<14;i++){const ph=(g.t*.35+i/14+RN()*.3)%1,an=RN()*6.283,rr=Math.sqrt(RN())*.85,px=x+Math.cos(an)*rx*rr+Math.sin(g.t*2+i)*3,py=gy+Math.sin(an)*ry*rr-ph*34;
      glow(ctx,px,py,3,i%3?'#b0ff7a':'#7dffd0',.5*a*(1-ph));ctx.fillStyle=`rgba(240,255,200,${a*(1-ph)})`;ctx.fillRect(Math.round(px),Math.round(py),1,1);}
    ctx.restore();}};
  groveDraw();
  const LST=(yield items)||items;for(const it of LST){ctx.save();try{it[3]();}catch(err){drawErr(err);}ctx.restore();}   /* 0.12.497 invisible-units fix: one unit that can't draw no longer blanks every unit */;
  engFx();voidFx();slamDraw();pinnedDraw();bottleDraw();nadeDraw();laser();waves();banners();iaiWaves();druidFx();robotFx();darkFx();quakes();logs();flames();jpFx();poultices();booms();if(g.st&&g.st.biome&&g.st.biome.id==='qz'&&!(g.pvp&&SUB))qzFront(ctx,g,g.pvp?g.W:W);if(g.pvp){if(!SUB){ctx.save();ctx.translate(Math.round(g.cam*RES)/RES,0);wxFront(ctx,g,W);ctx.restore();}}else wxFront(ctx,g,W);if(g.pvp&&!SUB)DSAFE(()=>arenaFront(ctx,g));
  // projectiles
  /* 0.12.617 (Kyle) the Painter casting: a swirl of rainbow paint whirls around the tip of her raised brush, then flings drops */
  for(const h of g.heroes){if(h.key!=='painter'||!(h.paintT>0)||!h.alive)continue;const gy=h.gy||G,d=h.face||1,k=1-h.paintT/.7,cx=h.x-d*8,cy=gy-27*HS/(.5);
    const H=['#ff4a6a','#ffd23a','#4ad86a','#4aa8ff','#c04aff'];ctx.save();ctx.globalCompositeOperation='lighter';glow(ctx,cx,cy,6,'#ffffff',.18*(1-k*.5));ctx.restore();ctx.save();
    for(let i=0;i<16;i++){const a=g.t*11+i*.55,r=(1.5+i*.42)*(.6+k*.7);ctx.globalAlpha=Math.max(0,1-i/17)*(k<.85?1:(1-k)/.15);ctx.fillStyle=H[i%5];ctx.fillRect(Math.round(cx+Math.cos(a)*r)-1,Math.round(cy+Math.sin(a)*r*.75)-1,i<5?2:1.5,i<5?2:1.5);}
    if(k>.7)for(let i=0;i<5;i++){const a=i*1.26+g.t*2,r=(k-.7)*40;ctx.globalAlpha=Math.max(0,1-(k-.7)/.3);ctx.fillStyle=H[i];ctx.fillRect(Math.round(cx+Math.cos(a)*r),Math.round(cy+Math.sin(a)*r*.7),2,2);}
    ctx.restore();}
  /* 0.12.619 (Kyle) Muse paint slimes: a droplet arcs off, lands as a tiny slime and inches toward her summon */
  /* 0.12.620 Paint_Artillery: a big tumbling block of paint on a high arc, with its landing spot marked */
  for(const w of g.gwheels||[]){const h=w.h;if(!h||!h.alive)continue;const x=Math.round(g.heroX(h)),y=Math.round((h.gy||g.G)-62*HS*.55-14);const k=Math.min(1,w.t/w.T);const a0=k<1?g.t*(22*(1-k)+2):0;
    ctx.save();ctx.translate(x,y);ctx.globalAlpha=w.t>w.T?Math.max(0,1-(w.t-w.T)*2):1;const N=12;for(let i=0;i<N;i++){ctx.fillStyle=i===0?'#2aa84a':i%2?'#e0202c':'#1a1a22';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,9,a0+i*2*Math.PI/N,a0+(i+1)*2*Math.PI/N);ctx.fill();}
    ctx.strokeStyle='#c49a2a';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,0,9,0,7);ctx.stroke();ctx.fillStyle='#c49a2a';ctx.fillRect(-1.5,-1.5,3,3);ctx.fillStyle='#ffffff';ctx.beginPath();ctx.moveTo(0,-8);ctx.lineTo(-2,-12);ctx.lineTo(2,-12);ctx.fill();
    if(k>=1){ctx.font='bold 7px monospace';ctx.textAlign='center';ctx.lineWidth=2;ctx.strokeStyle='#120a14';const t=w.res.toUpperCase();ctx.strokeText(t,0,-14);ctx.fillStyle=w.res==='green'?'#5aff7a':w.res==='red'?'#ff5a6a':'#c8c8d0';ctx.fillText(t,0,-14);}ctx.restore();}   /* 0.12.630 Wheel_of_Fortune */
  for(const f of g.pframes||[]){const k=f.t/f.T,x=f.x,gy=f.gy,w=f.r*1.1,hh=34;ctx.save();ctx.globalAlpha=k<.15?k/.15:k>.75?(1-k)/.25:1;
    ctx.strokeStyle='#c49a2a';ctx.lineWidth=3;ctx.strokeRect(x-w/2,gy-hh,w,hh);ctx.strokeStyle='#7a5a10';ctx.lineWidth=1;ctx.strokeRect(x-w/2-2,gy-hh-2,w+4,hh+4);
    ctx.globalAlpha*=.18;ctx.fillStyle=PAINT_H[Math.floor(g.t*4)%5];ctx.fillRect(x-w/2,gy-hh,w,hh);ctx.restore();}   /* 0.12.630 Still_Life */
  for(const c of g.gcoins||[])drawGCoin(ctx,g,c);for(const S of g.slotm||[])if(S.st==='fly')drawSlotM(ctx,g,S);for(const d of g.gdice||[])if(!d.land)drawGDie(ctx,g,d);   /* 0.12.628 Gambler (things in the air; landed ones are depth-sorted) */   /* 0.12.628 Gambler */
  for(const L of g.plobs||[]){const k=L.t/L.T,x=L.x0+(L.x1-L.x0)*k,gy=L.gy0+(L.gy1-L.gy0)*k,y=gy-4*L.arc*k*(1-k)*HS-6;
    ctx.save();ctx.globalAlpha=.25+.35*k;ctx.strokeStyle='#ffd23a';ctx.setLineDash([2,2]);ctx.beginPath();ctx.ellipse(L.x1,L.gy1,L.A.r*.5,L.A.r*.15,0,0,7);ctx.stroke();ctx.restore();
    ctx.save();ctx.translate(x,y);ctx.rotate(g.t*7);const H=PAINT_H;for(let i=0;i<4;i++){ctx.fillStyle=H[(i+Math.floor(g.t*6))%5];ctx.fillRect(i%2?0:-4,i<2?-4:0,4,4);}ctx.strokeStyle='#120a14';ctx.lineWidth=1;ctx.strokeRect(-4,-4,8,8);ctx.restore();
    ctx.save();ctx.globalAlpha=.2;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(x,gy,3+2*k,1,0,0,7);ctx.fill();ctx.restore();}
  /* 0.12.643 paint slimes are drawn in the depth-sorted list now */
  /* 0.12.617 (Kyle) Snappy, the Painter's three-headed snapping plant (with a faint rainbow sheen, it's painted) */
  /* 0.12.643 Snappy! is drawn in the depth-sorted list now */
  for(const h of g.heroes)if(h.par&&!h.par.land)drawParrot(ctx,g,h);   /* 0.12.972 Captain_Saltjaw's parrot in the air (on his shoulder he's in the depth-sorted list) */
  for(const p of g.proj){const x=Math.round(p.x),y=p.aimed?Math.round(p.y):Math.round(G+(p.y-G)*HS);const c=PCOL[p.kind]||'#ff3a3a';ctx.save();shrinkAt(ctx,x,y,HS);
    /* 0.12.94 (Kyle): projectiles turn to match the way they're flying (arrows from the tower point down at the target) */
    {const fx=p.x,fy=p.aimed?p.y:G+(p.y-G)*HS;if(p._sx!=null){const dx=fx-p._sx,dy=fy-p._sy;if(dx*dx+dy*dy>.01)p._ang=Math.atan2(dy,dx);}p._sx=fx;p._sy=fy;
      if(p._ang!=null&&p.kind!=='buck'){const d=(p.kind==='arrow'||p.kind==='quarrel')?(p.enemy?-1:1):(p.dir||1);let r=d<0?p._ang-Math.PI:p._ang;while(r>Math.PI)r-=2*Math.PI;while(r<-Math.PI)r+=2*Math.PI;if(Math.abs(r)>.02){ctx.translate(x,y);ctx.rotate(r);ctx.translate(-x,-y);}}}
    if(p.kind==='void'){const d=(p.dir||1);ctx.save();ctx.globalCompositeOperation='lighter';for(let i=1;i<=5;i++){ctx.fillStyle=`rgba(150,60,255,${.4-.07*i})`;ctx.fillRect(x-d*i*2.8-1,y-1+Math.sin(g.t*25+i)*.8,2,2);}glow(ctx,x,y,6,'#7a30e0',.35);ctx.restore();ctx.fillStyle='#12061e';ctx.beginPath();ctx.arc(x,y,2.4,0,7);ctx.fill();ctx.strokeStyle='#c090ff';ctx.lineWidth=.8;ctx.stroke();}   // void bolt: a black core in a violet halo
    else if(p.kind==='buck'){const d=(p.dir||1);ctx.save();ctx.globalCompositeOperation='lighter';   /* one buckshot pellet: a hot slug with a short streak */
      ctx.strokeStyle='rgba(255,200,120,.55)';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(x-d*6,y);ctx.lineTo(x,y);ctx.stroke();ctx.fillStyle='#fff0c0';ctx.fillRect(x-.75,y-.75,1.5,1.5);ctx.restore();}
    else if(p.kind==='gat'){const d=(p.dir||1);ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(255,210,120,.85)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-d*8,y);ctx.lineTo(x,y);ctx.stroke();ctx.fillStyle='#fff4c8';ctx.fillRect(x-1,y-.5,2,1);ctx.restore();}   // gatling tracer
    else if(p.kind==='flask'){ctx.save();ctx.translate(p.x,p.y);ctx.rotate((g.t*16)%6.283);ctx.fillStyle='#7dd87a';ctx.beginPath();ctx.arc(0,.8,1.6,0,7);ctx.fill();ctx.fillStyle='#e8f4f0';ctx.fillRect(-.5,-2,1,1.6);ctx.fillStyle='#8a5a2a';ctx.fillRect(-.6,-2.6,1.2,.7);ctx.restore();}   /* 0.12.437 the Alchemist's little flasks */
    else if(p.kind==='card'){ctx.save();ctx.translate(x,y);ctx.rotate(g.t*18+p.x*.1);ctx.fillStyle='#120a14';ctx.fillRect(-2.5,-3.5,5,7);ctx.fillStyle='#f4f0e6';ctx.fillRect(-2,-3,4,6);ctx.fillStyle=(Math.floor(p.x)%2)?'#e0202c':'#120a14';ctx.fillRect(-.75,-.75,1.5,1.5);ctx.restore();}   /* 0.12.630 Fifty-Two_Pickup */
    else if(p.kind==='coin'){const w=Math.abs(Math.sin(g.t*28+p.x*.13))*2.2+.4;ctx.save();ctx.fillStyle='#ffd23a';ctx.strokeStyle='#8a5a10';ctx.lineWidth=.6;ctx.beginPath();ctx.ellipse(x,y,w,2.4,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#fff6c0';ctx.fillRect(x-.5,y-1.4,1,1);ctx.globalAlpha=.35;ctx.fillStyle='#c46aff';ctx.fillRect(x-(p.dir||1)*4,y-.5,3,1);ctx.restore();}   /* 0.12.628 the Gambler's lucky coin */
    else if(p.kind==='paint'){const d=(p.dir||1);ctx.save();const H=['#ff4a6a','#ffd23a','#4ad86a','#4aa8ff','#c04aff'];for(let i=1;i<=5;i++){ctx.globalAlpha=.8-.12*i;ctx.fillStyle=H[(i+Math.floor(g.t*12))%5];const r=1.7-.18*i;ctx.beginPath();ctx.arc(x-d*i*3,y+Math.sin(g.t*20+i)*1.1,r,0,7);ctx.fill();}ctx.globalAlpha=1;const C=H[Math.floor(g.t*10)%5],w=Math.sin(g.t*30)*.35;ctx.fillStyle=C;ctx.beginPath();ctx.ellipse(x,y,3.4+w,3-w,0,0,7);ctx.fill();ctx.beginPath();ctx.arc(x-d*2.2,y+1.4,1.7,0,7);ctx.arc(x+d*1.6,y-1.9,1.3,0,7);ctx.fill();ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.arc(x+.6,y+1,2,0,7);ctx.fill();ctx.fillStyle=C;ctx.beginPath();ctx.arc(x-.2,y-.2,2.4,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(x-1.2,y-1.8,1.3,1.1);ctx.restore();}   /* 0.12.616 the Painter's paint glob */
    else if(p.kind==='leaf'){const d=(p.dir||1);ctx.save();ctx.globalCompositeOperation='lighter';   // 0.12.15 nature bolt: a glowing seed with leaves spinning round it and a fading green trail
      for(let i=1;i<=5;i++){ctx.fillStyle=`rgba(90,255,120,${.38-.065*i})`;const s=1.6-.22*i;ctx.fillRect(x-d*i*2.6-s/2,y-s/2+Math.sin(g.t*20+i)*.5,s,s);}
      glow(ctx,x,y,6,'#5dff6a',.32);glow(ctx,x,y,2.6,'#c8ffb0',.55);ctx.restore();
      ctx.fillStyle='#e8ffd8';ctx.fillRect(x-.75,y-.75,1.5,1.5);
      for(let i=0;i<3;i++){const an=g.t*14*d+i*2.09,lx=x+Math.cos(an)*2.6,ly=y+Math.sin(an)*1.6;ctx.fillStyle=i%2?'#3cc84a':'#7ee081';ctx.fillRect(lx-.6,ly-.4,1.2,.8);}}
    else if(p.kind==='dart'){const d=(p.dir||1),X=k=>d>0?x+k:x-k-1;   /* 0.12.68: a nicer tiny dart: steel needle, dark shaft, red and cream tuft, a drop of green poison */
      ctx.fillStyle='rgba(200,255,190,.18)';ctx.fillRect(d>0?x-11:x+2,y,9,1);ctx.fillStyle='#d8dde8';ctx.fillRect(X(1),y,2,1);ctx.fillStyle='#5fe04a';ctx.fillRect(X(0),y,1,1);ctx.fillStyle='#2a1e14';ctx.fillRect(d>0?x-4:x+1,y,4,1);
      ctx.fillStyle='#c8302a';ctx.fillRect(X(-5),y-1,1,3);ctx.fillStyle='#f0e6d0';ctx.fillRect(X(-6),y-1,1,1);ctx.fillRect(X(-6),y+1,1,1);ctx.fillStyle='#e04838';ctx.fillRect(X(-6),y,1,1);}   // poison dart: shaft, green-tipped point, little fletch
    else if(p.kind==='kunai'){const d=(p.dir||1);ctx.fillStyle='#2e3040';ctx.fillRect(x-d*6-(d<0?1:0),y,6,1);ctx.fillStyle='#5c3424';for(let i=1;i<5;i+=2)ctx.fillRect(x-d*(1+i),y,1,1);ctx.fillStyle='#a8aec4';ctx.fillRect(d>0?x:x-4,y-1,4,3);ctx.fillStyle='#e0e6f2';ctx.fillRect(d>0?x+3:x-4,y,2,1);ctx.fillStyle='#b0965a';ctx.fillRect(x-d*7,y-1,1,3);}   // spinning-free kunai, pixel drawn
    else if(p.kind==='yarrow'&&UNITS.archer&&UNITS.archer.arrow){const B=UNITS.archer.arrow,d=(p.dir||1);ctx.save();ctx.globalCompositeOperation='lighter';if(p.blaze){for(let i=2;i<7;i++){ctx.strokeStyle=`rgba(255,${180-i*22},${60-i*8},${.7-i*.09})`;ctx.lineWidth=4-i*.5;ctx.beginPath();ctx.moveTo(x-d*(10+i*8),y+Math.sin(i+performance.now()/40)*.6);ctx.lineTo(x-d*(3+i*8),y);ctx.stroke();}glow(ctx,x,y,7,'#ff7020',.45);glow(ctx,x,y,3,'#fff0b0',.7);}
      else if(p.pin){for(let i=0;i<5;i++){ctx.strokeStyle=`rgba(255,${200-i*25},${120-i*20},${.5-i*.09})`;ctx.lineWidth=3-i*.45;ctx.beginPath();ctx.moveTo(x-d*(10+i*9),y+i*.15);ctx.lineTo(x-d*(4+i*9),y);ctx.stroke();}glow(ctx,x,y,4,'#ffb050',.3);}   /* 0.12.68 Pinning_Shot: a hot motion trail */
      else{ctx.strokeStyle='rgba(255,240,200,.35)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x-d*26,y);ctx.lineTo(x-d*4,y);ctx.stroke();}ctx.restore();   // faint streak behind it
      const FA=XIMG.firearrow;if(p.blaze&&FA&&FA.complete&&FA.naturalWidth){const w=26,h=w*FA.naturalHeight/FA.naturalWidth;ctx.save();ctx.translate(Math.round(x),Math.round(y));if(d<0)ctx.scale(-1,1);ctx.imageSmoothingEnabled=false;ctx.drawImage(FA,-w+3,-h/2,w,h);ctx.restore();}   /* 0.12.563 (Kyle's art) the Blazing Arrow */
      else drawUnit(ctx,B,0,x,y,ART_SCALE/B.pre/HS*(p.blaze?2.8:p.pin?2.4:1.7),null,0,0,d<0);}   // his own arrow, cut from his Ranged frames
    else if(p.kind==='bullet'&&UNITS.flannel&&UNITS.flannel.bullet){const B=UNITS.flannel.bullet;drawUnit(ctx,B,0,x,y+B.ay*ART_SCALE/HS,ART_SCALE/HS,null,0,0,(p.dir||1)<0);}   // sprite bullet from the character's own sheet
    else if(p.kind==='zap'){const d=(p.dir||1);ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(255,230,90,.75)';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x-d*9,y+Math.sin(g.t*40)*1.2);ctx.lineTo(x-d*6,y-1.2);ctx.lineTo(x-d*3,y+1.2);ctx.lineTo(x,y);ctx.stroke();glow(ctx,x,y,4,'#ffe04a',.5);ctx.fillStyle='#fffbe0';ctx.fillRect(x-1,y-1,2,2);ctx.restore();}   /* 0.12.178 the Sorcerer's spark */
    else if(p.kind==='arrow'||p.kind==='quarrel'){const d=p.enemy?-1:1;ctx.fillStyle='#8a6a4a';ctx.fillRect(d>0?x-8:x-1,y,9,1);
      ctx.fillStyle='#d8d0c0';ctx.fillRect(x-d*9,y-1,2,1);ctx.fillRect(x-d*9,y+1,2,1);ctx.fillStyle='#c8ccd6';ctx.fillRect(x+(d>0?1:-3),y-1,2,3);ctx.fillRect(x+(d>0?3:-4),y,1,1);}
    else if(p.kind==='brick'){ctx.save();ctx.translate(x,y);ctx.rotate(p.rot||0);ctx.scale(1.2,1.2);   /* 0.12.906 (Kyle): 1.2x size */if(p.glass){ctx.fillStyle='#1f5a2a';ctx.fillRect(-4,-2,6,4);ctx.fillStyle='#3fae55';ctx.fillRect(-3.5,-1.5,5,3);ctx.fillStyle='#bff5c8';ctx.fillRect(-3,-1.5,4,1);ctx.fillStyle='#1f5a2a';ctx.fillRect(2,-1,3,2);ctx.fillStyle='#d8c8a0';ctx.fillRect(5,-1,1,2);ctx.restore();}else{   /* 0.12.68: a real-looking brick (long and flat), tumbling */
      ctx.fillStyle='#4a1a10';ctx.fillRect(-4.5,-2,9,4);ctx.fillStyle='#a8442a';ctx.fillRect(-4,-1.5,8,3);ctx.fillStyle='#c9663e';ctx.fillRect(-4,-1.5,8,1);ctx.fillStyle='#8a3220';ctx.fillRect(-4,.5,8,1);
      ctx.fillStyle='#d8c8b0';ctx.globalAlpha=.55;ctx.fillRect(-4,-1.5,1,3);ctx.fillRect(3,-1.5,1,1);ctx.globalAlpha=1;ctx.fillStyle='#5a2214';ctx.fillRect(-2,-.5,1,1);ctx.fillRect(1,-.5,1,1);ctx.restore();}}
    else if(p.kind==='beam'){ctx.fillStyle='#ff2a3a';ctx.fillRect(x,y,8,1);}
    else if(p.kind==='batswarm'){ctx.fillStyle='#1a0a14';ctx.fillRect(x-3,y,7,2);ctx.fillRect(x-1,y-1,3,1);ctx.fillStyle='#ff2a2a';ctx.fillRect(x,y,1,1);}
    else drawProj(ctx,p,x,y,c,g.t);ctx.restore();}
  /* 0.12.383 Bloater: the gut ball (spinning, a shadow on the ground under it that darkens as it drops), the burst, the chunks */
  if(UNITS.bloater){const BU=UNITS.bloater;
    for(const B of (g.lobs||[])){const k=Math.min(1,B.t/B.T);ctx.save();ctx.globalAlpha=.18+.4*k;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(Math.round(B.x),Math.round(B.gy),(2+4*k)*B.big,(.8+1.2*k)*B.big,0,0,7);ctx.fill();ctx.restore();
      if(B.worm){ctx.save();shrinkAt(ctx,B.x,B.gy,HS);drawWorm(ctx,g,{x:B.x,face:B.x1>B.x0?1:-1,big:B.big,phase:B.spin},B.gy,B.h,B.spin);ctx.restore();}else   /* 0.12.839 a Mind_Worm flying through the air, curled and thrashing */
      drawUnit(ctx,BU.ball,Math.floor(B.spin)%4,B.x,B.gy-B.h*UNIT_SCALE,HS*B.big,null,0,0,false);}
    for(const b of (g.gutGibs||[])){const u=Math.min(1,b.t/b.T),x=b.x0+(b.x1-b.x0)*u,gy=b.gy0+(b.gy1-b.gy0)*u;ctx.save();ctx.globalAlpha=.3;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(Math.round(x),Math.round(gy),1.5+u,.8,0,0,7);ctx.fill();ctx.restore();   /* 0.12.384 the gibs flying out */
      drawUnit(ctx,BU.ball,Math.floor(b.spin)%4,x,gy-Math.sin(u*Math.PI)*b.H-2,HS*.55*b.big,null,0,0,false);}
    for(const f of g.fx)if(f.k==='gutboom'){const k=f.t/f.life;goreF(ctx,1);drawUnit(ctx,BU.burst,Math.min(5,Math.floor(k*6)),f.x,f.gy,HS*f.big,k>.8?(1-k)*5:1,0,0,false);goreF(ctx,0);}
    for(const f of g.fx)if(f.k==='gutgibs'){const tt=f.t,a=tt>1.8?Math.max(0,1-(tt-1.8)/.8):1;ctx.save();ctx.globalAlpha=a;
      for(const q of f.P){const T=Math.min(tt,2.2),tl=(q.vh+Math.sqrt(q.vh*q.vh+560*q.h))/280;let hh=q.h+q.vh*T-140*T*T;if(hh<0)hh=0;const x=f.x+q.dx+q.vx*Math.min(T,tl);
        ctx.fillStyle=goreC(q.c);const s2=q.s;ctx.fillRect(Math.round(x*2)/2-s2/2,Math.round((f.gy-hh)*2)/2-s2/2,s2,s2*(hh>0?1:.6));}ctx.restore();}}
  // fx
  for(const f of g.fx){const k=f.t/.6;ctx.save();if(f.x!=null&&!f.raw)shrinkAt(ctx,f.x,G,HS);
    if(f.k==='pfx'){drawPFX(ctx,g,f,G);ctx.restore();continue;}
    if(f.k==='plus'){const k2=f.t/f.life;ctx.restore();ctx.save();ctx.globalAlpha=1-k2;ctx.fillStyle='#062a0a';const px=Math.round(f.x),py=Math.round(f.y-k2*12);ctx.fillRect(px-2,py-.5,5,2);ctx.fillRect(px-.5,py-2,2,5);ctx.fillStyle='#7dff7d';ctx.fillRect(px-1.5,py,4,1);ctx.fillRect(px,py-1.5,1,4);}   /* 0.12.394 (Kyle): little green + floating up off whoever Leon heals */
    if(f.k==='gibs'){const tt=f.t,a=tt>1.8?Math.max(0,1-(tt-1.8)/.8):1;ctx.save();ctx.globalAlpha=a;   /* 0.12.40 zombie gibs: chunks fly, bounce once, settle, fade */
      for(const q of f.P){const T=Math.min(tt,2.2);let hh=q.h+q.vh*T-140*T*T,x=q.x+q.vx*Math.min(T,(q.vh+Math.sqrt(q.vh*q.vh+560*q.h))/280);if(hh<0)hh=0;
        ctx.fillStyle=goreC(q.c);const s=q.s;ctx.fillRect(Math.round(x*2)/2-s/2,Math.round((f.gy-hh)*2)/2-s/2,s,s*(hh>0?1:.6));}ctx.restore();}
    if(f.k==='blood'){const L=f.life,tt=f.t;let sd=f.seed;const rnd=()=>{sd=(sd*9301+49297)%233280;return sd/233280;};
      for(let i=0;i<f.n;i++){const a=(rnd()-.5)*1.6-(.35);const sp=(f.big?34:24)*(.4+rnd());const vx=Math.cos(a)*sp*f.dir,vy=Math.sin(a)*sp-10*rnd();
        const gy=f.gy+(rnd()*4-2);let x=f.x+vx*tt,y=f.y+vy*tt+60*tt*tt;
        if(y>=gy){const tl=(-vy+Math.sqrt(Math.max(0,vy*vy+240*(gy-f.y))))/120;x=f.x+vx*tl;y=gy;   // landed: a spot on the ground
          ctx.globalAlpha=Math.max(0,1-tt/L);ctx.fillStyle=goreC(i%3?'#5a0a12':'#7a1018');ctx.fillRect(Math.round(x),Math.round(y),i%4?1:2,1);}
        else{ctx.globalAlpha=1;ctx.fillStyle=goreC(tt<.08?'#ff5050':i%2?'#c0141e':'#8a0c16');const s2=i%3===0?2:1;ctx.fillRect(Math.round(x),Math.round(y),s2,s2);}}
      if(tt<.1){ctx.globalAlpha=1-tt*10;ctx.fillStyle=goreC('#ff3a3a');ctx.fillRect(Math.round(f.x)-1,Math.round(f.y)-1,f.big?3:2,f.big?3:2);}   // impact burst
      ctx.globalAlpha=1;}
    if(f.k==='pellets'){const k2=f.t/f.life;glow(ctx,f.x,f.gy-3.5,6*(1-k2),'#ffd080',.8*(1-k2));   /* 0.12.158 shotgun pellets: 7 streaks along their real paths */
      ctx.strokeStyle=`rgba(255,220,150,${(1-k2).toFixed(2)})`;ctx.lineWidth=.6;for(const o of f.offs||[]){const d0=k2*f.R,a=o/f.R;ctx.beginPath();ctx.moveTo(f.x-d0,f.gy-3.5+a*d0);ctx.lineTo(f.x-d0-7,f.gy-3.5+a*(d0+7));ctx.stroke();}continue;}
    if(f.k==='poof'){ctx.fillStyle=`rgba(180,170,190,${1-k})`;for(let i=0;i<(f.big?10:6);i++){const a=i*1.1;const r=4+k*(f.big?22:12);ctx.fillRect(Math.round(f.x+Math.cos(a)*r),Math.round(f.y+Math.sin(a)*r*.6),2,2);}}
    if(f.k==='trawl'){const h=f.src,W=h&&h.trawl;if(!W||!h.alive)continue;const d=W.f,hx=g.heroX(h),gy=h.gy||G,haul=W.t>.35;   /* 0.12.458 (Kyle) Trawl_Line: rod, reel, line and a weighted trawl net */
      const hand=[hx+d*4,gy-13],tip=haul?[hx+d*11,gy-31]:[hx+d*17,gy-27];ctx.save();ctx.lineCap='round';
      ctx.strokeStyle='#8a5a30';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(hand[0]-d*3,hand[1]+3);ctx.lineTo(hand[0],hand[1]);ctx.stroke();   // cork grip
      ctx.strokeStyle='#3a5a9a';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(hand[0],hand[1]);ctx.lineTo(tip[0],tip[1]);ctx.stroke();   // blue rod
      ctx.fillStyle='#c8ccd4';ctx.fillRect(hand[0]-1,hand[1]+.5,2,2);ctx.fillStyle='#202430';ctx.fillRect(hand[0]-.4,hand[1]+1,.8,.8);   // the reel
      const nx=W.net,ny=haul?gy:gy-10-Math.sin(Math.PI*Math.min(1,W.t/.35))*22;   // the net flies out in an arc, then drags along the ground
      ctx.strokeStyle='rgba(235,240,245,.9)';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(tip[0],tip[1]);ctx.quadraticCurveTo((tip[0]+nx)/2,Math.max(tip[1],ny-15)+(haul?6:-2),nx,ny-12);ctx.stroke();   // the line
      if(!haul){ctx.fillStyle='#6a7a68';ctx.beginPath();ctx.ellipse(nx,ny,4,3,0,0,7);ctx.fill();ctx.strokeStyle='#a8b4a0';ctx.lineWidth=.4;for(let i=-3;i<=3;i+=1.5){ctx.beginPath();ctx.moveTo(nx+i,ny-3);ctx.lineTo(nx-i,ny+3);ctx.stroke();}}   // a balled-up net in the air
      else{const m=-d,L=22,H=15,mx=nx,top=ny-H,bot=ny;   // mouth faces JP, the net body trails away behind it like a trawl
        const P=(u,v)=>[mx+m*-L*u*-1,0];ctx.strokeStyle='rgba(200,210,190,.85)';ctx.lineWidth=.45;
        const pt=(u,v)=>{const w=H*(1-.75*u);return [mx-m*L*u,bot-H*.5-w*.5+w*v];};   // u along the net (0 = mouth), v top..bottom
        for(let i=0;i<=6;i++){const v=i/6;ctx.beginPath();for(let k=0;k<=10;k++){const [x,y]=pt(k/10,v+Math.sin(k*1.3+g.t*9)*.03);k?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();}
        for(let k=0;k<=8;k++){const u=k/8;ctx.beginPath();for(let i=0;i<=6;i++){const [x,y]=pt(u+(i%2)*.04,i/6);i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();}   // diamond mesh
        ctx.strokeStyle='#5a4a3a';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(mx,top);ctx.lineTo(mx,bot);ctx.stroke();   // the mouth rope
        ctx.fillStyle='#2a2a30';for(let i=0;i<4;i++)ctx.fillRect(mx-.8,bot-1-i*.2-(i===0?0:0)+0,1.6,1.6);for(let i=0;i<3;i++){ctx.fillStyle='#2a2a30';ctx.fillRect(mx-m*(5+i*5)-.8,bot-1.2,1.6,1.6);}   // lead weights along the bottom
        ctx.fillStyle='#d03030';ctx.beginPath();ctx.arc(mx,top,1.3,0,7);ctx.fill();ctx.fillStyle='#f0f0f0';ctx.fillRect(mx-1.3,top,2.6,.8);   // a float on top
        ctx.globalAlpha=.35;ctx.fillStyle='#b8a888';for(let i=0;i<4;i++)ctx.fillRect(mx-m*(2+i*3)+Math.sin(g.t*30+i)*1.5,bot-.5,1.2,.8);ctx.globalAlpha=1;}   // dirt kicked up
      ctx.restore();continue;}
    if(f.k==='goldflash'){const k=Math.min(1,f.t/(f.life||.8));ctx.save();ctx.globalCompositeOperation='lighter';glow(ctx,f.x,f.gy-12,14*(1-k)+4,'#ffd23f',.8*(1-k));ctx.fillStyle='#fff6c0';for(let i=0;i<8;i++){const a=i*.785+g.t,r=6+k*16;ctx.fillRect(f.x+Math.cos(a)*r,f.gy-12+Math.sin(a)*r*.6,1,1);}ctx.restore();continue;}   /* 0.12.464 Transmute */
    if(f.k==='healcloud'){const kk=Math.min(1,f.t/(f.life||1.6)),fade=kk<.65?Math.min(1,kk*8):(1-kk)/.35,R=f.r*(.35+.65*Math.min(1,kk*2.4));ctx.save();   /* 0.12.740 (Kyle): Panacea_Mist is a soft healing cloud */
      for(let i=0;i<16;i++){const a=i*.393+(i%2?f.t*.5:-f.t*.4),rr=R*(.25+.75*((i*37)%10)/10),px=f.x+Math.cos(a)*rr,py=f.gy-5-Math.abs(Math.sin(a))*rr*.22-(i%3)*3-kk*5,pr=4+((i*13)%4)+kk*3;
        ctx.globalAlpha=.2*fade;ctx.fillStyle=i%3?'#a8f8c0':'#effff4';ctx.beginPath();ctx.arc(px,py,pr,0,7);ctx.fill();}
      ctx.globalCompositeOperation='lighter';for(const dx of [-.45,0,.45])glow(ctx,f.x+dx*R,f.gy-8,R*.22,'#6aff98',.16*fade);glow(ctx,f.x,f.gy-9,R*.12,'#e0fff0',.22*fade);
      for(let i=0;i<10;i++){const ph=(i*.137+f.t*.75)%1,px=f.x+(((i*53)%19)/19-.5)*R*1.6+Math.sin(f.t*3+i)*1.5,py=f.gy-3-ph*30;ctx.globalAlpha=fade*(1-ph);ctx.fillStyle=i%2?'#d8ffe0':'#9affb0';ctx.fillRect(px-1.5,py-.5,3,1);ctx.fillRect(px-.5,py-1.5,1,3);}
      ctx.restore();continue;}
    if(f.k==='vapor'){const kk=Math.min(1,Math.max(0,f.t/(f.life||.9)));const FX=XIMG.fxp;
      if(f.big){ctx.save();const R=Math.max(1,f.r*(.6+kk*1.1));ctx.globalAlpha=Math.max(0,.55*(1-kk));ctx.fillStyle='#5fd85a';ctx.beginPath();ctx.ellipse(f.x,f.gy,R,Math.max(1,R*.32),0,0,7);ctx.fill();
        ctx.globalAlpha=Math.max(0,1-kk);ctx.fillStyle='#b8ff7a';for(let i=0;i<10;i++){const a=i*.628+f.x*.37,sp=f.r*(.5+.9*kk)*(1+(i%3)*.25);ctx.fillRect(Math.round(f.x+Math.cos(a)*sp),Math.round(f.gy-6-Math.abs(Math.sin(a))*sp*.9+kk*kk*18),2,2);}ctx.restore();}
      if(FX&&FX.complete&&FX.naturalWidth){const fr=Math.min(9,Math.floor(kk*10)),w=f.r*(f.big?4.4:2.6);ctx.save();ctx.globalAlpha=Math.min(1,(1-kk)*2.5);ctx.imageSmoothingEnabled=true;const dy=f.big?7:0;ctx.drawImage(FX,fr*96,48,96,96,f.x-w/2,f.gy+3+dy-w,w,w);if(f.big){const w2=w*.7;ctx.globalAlpha=Math.min(.8,(1-kk)*2);ctx.drawImage(FX,Math.min(9,fr+2)*96,48,96,96,f.x-w2/2-f.r*.6,f.gy+3+dy-w2,w2,w2);ctx.drawImage(FX,Math.min(9,fr+1)*96,48,96,96,f.x-w2/2+f.r*.6,f.gy+3+dy-w2,w2,w2);}ctx.restore();}continue;}   /* 0.12.478 (Kyle): her basic flask bursts bigger: a wider cloud, a ground splash and flying droplets */   /* 0.12.463 the Alchemist's green vapor */
    if(f.k==='tideslash'){const h=f.src;if(!h||!h.alive)continue;const x=g.heroX(h),gy=h.gy||G,d=f.dir,cy=gy-10,R=19,kk=Math.min(1,f.t/.22),fade=f.t<.22?1:Math.max(0,1-(f.t-.22)/.2);   /* 0.12.457 Tide_Warrior's big slash: a crescent of water that sweeps from high behind his head down to the ground in front */
      const a0=f.alt?-2.3:-2.6,a1=f.alt?.9:1.15,aE=a0+(a1-a0)*kk;ctx.save();ctx.translate(x+d*3,cy);ctx.scale(d,1);
      for(let L=0;L<3;L++){ctx.globalAlpha=fade*[.28,.55,.95][L];ctx.strokeStyle=['#2a7ad8','#5ac8ff','#e8fbff'][L];ctx.lineWidth=[5,3,1.2][L];ctx.beginPath();ctx.arc(0,0,R-L*1.2,Math.max(a0,aE-1.6),aE);ctx.stroke();}
      ctx.globalAlpha=fade;ctx.fillStyle='#e8fbff';for(let i=0;i<5;i++){const a=aE-i*.22,r=R+1.5+Math.sin(g.t*40+i)*1.2;ctx.fillRect(Math.cos(a)*r,Math.sin(a)*r,1,1);}   // spray flying off the edge
      ctx.restore();continue;}
    if(f.k==='chumboom'){const IM=XIMG.chumboom;if(IM&&IM.complete){const fr=Math.min(9,Math.floor(k*10)),S=110;ctx.drawImage(IM,fr*S,0,S,S,Math.round(f.x-S/2),Math.round(f.gy-S*.86),S,S);}continue;}   /* 0.12.454 Chum_Bomb ground blast */
    if(f.k==='fishgib'){for(const P of f.P){const tt=f.t,px=f.x+P.vx*tt,py=Math.min(f.y+6,f.y+P.vy*tt+120*tt*tt);ctx.save();ctx.globalAlpha=Math.max(0,1-k*.85);ctx.translate(px,py);ctx.rotate(py>=f.y+6?0:P.r+tt*9);ctx.scale(1.7,1.7);   /* 0.12.454 (Kyle) fish gibs: heads, tails, bloody chunks, bones */
        if(P.ty==='head'){ctx.fillStyle='#9fb4c8';ctx.fillRect(-2,-1.5,3,3);ctx.fillStyle=goreC('#c03040');ctx.fillRect(1,-1.5,1,3);ctx.fillStyle='#101418';ctx.fillRect(-1,-1,.8,.8);}
        else if(P.ty==='tail'){ctx.fillStyle='#8aa0b8';ctx.fillRect(-1,-.5,2,1);ctx.fillRect(1,-1.5,1,3);ctx.fillStyle=goreC('#c03040');ctx.fillRect(-1.6,-.5,.7,1);}
        else if(P.ty==='blood'){ctx.fillStyle=goreC('#a01020');ctx.fillRect(-.6,-.6,1.2,1.2);}
        else if(P.ty==='bone'){ctx.fillStyle='#e8e0d0';ctx.fillRect(-1.5,-.3,3,.6);ctx.fillRect(-.8,-1,.4,2);ctx.fillRect(.4,-1,.4,2);}
        else{ctx.fillStyle=goreC('#d06a70');ctx.fillRect(-1.2,-1,2.4,2);ctx.fillStyle=goreC('#8a2030');ctx.fillRect(-1.2,.4,2.4,.6);ctx.fillStyle='#b8c8d8';ctx.fillRect(-1.2,-1,1,.5);}
        ctx.restore();}continue;}
    if(f.k==='shards'){for(let i=0;i<f.n;i++){ctx.save();const an=(i/f.n)*6.283+Math.sin(f.seed+i*12.9)*.5,sp=55+40*Math.abs(Math.sin(f.seed*3+i*7.7)),tt=f.t,px=f.x+Math.cos(an)*sp*tt,py=Math.min(f.gy,f.y+Math.sin(an)*sp*.6*tt+90*tt*tt);ctx.globalAlpha=Math.max(0,1-k);ctx.translate(px,py);ctx.rotate(an+tt*10);ctx.fillStyle=i%3?'#bfe8ff':'#ffffff';ctx.beginPath();ctx.moveTo(-3,0);ctx.lineTo(0,-1.2);ctx.lineTo(3,0);ctx.lineTo(0,1.2);ctx.closePath();ctx.fill();ctx.restore();}ctx.save();ctx.globalCompositeOperation='lighter';glow(ctx,f.x,f.y,22*(1-k*.5),'#9ad8ff',.35*(1-k));ctx.restore();continue;}   /* 0.12.818 SHATTER: ice shards fly out */
    if(f.k==='ring'){ctx.strokeStyle=f.c;ctx.globalAlpha=1-k;ctx.beginPath();ctx.ellipse(Math.round(f.x),Math.round(f.y),Math.max(0,f.r*(.3+k)),Math.max(0,f.r*(.3+k)*(f.round?.9:.45)),0,0,7);ctx.stroke();ctx.globalAlpha=1;}
    if(f.k==='slash'){const al=Math.max(0,1-k*1.6);for(let i=0;i<14;i++){const a2=-1.2+i*.18;const r=13+k*3;ctx.fillStyle=`rgba(240,232,214,${al*(i<3||i>11?.5:1)})`;ctx.fillRect(Math.round(f.x-6+Math.cos(a2)*r),Math.round(f.y+Math.sin(a2)*r*.9),2,i>3&&i<10?2:1);}}
    if(f.k==='spark'){ctx.fillStyle=f.c;for(let i=0;i<4;i++){const a=i*1.57+.7;ctx.fillRect(Math.round(f.x+Math.cos(a)*k*8),Math.round(f.y+Math.sin(a)*k*8),1,1);}}
    if(f.k==='beam'){ctx.fillStyle=f.c;ctx.globalAlpha=1-k;ctx.fillRect(Math.round(f.x)-2,0,5,Math.round(f.y));ctx.fillStyle='#fff';ctx.fillRect(Math.round(f.x),0,1,Math.round(f.y));ctx.globalAlpha=1;}
    if(f.k==='drain'){ctx.fillStyle=f.c;for(let i=0;i<8;i++){const u=(i/8+k)%1;ctx.fillRect(Math.round(f.x+(f.tx-f.x)*u),Math.round(f.y+(G-30-f.y)*u-Math.sin(u*3.14)*10),2,2);}}
    if(f.k==='frost'){ctx.fillStyle=`rgba(200,240,255,${1-k})`;for(let i=0;i<40;i++)ctx.fillRect((i*37+Math.round(k*30))%W,(i*53+Math.round(k*80))%G,1,1);}
    if(f.k==='tentacle'){ctx.fillStyle='#4a2a52';const h=Math.sin(k*3.14)*60;ctx.fillRect(Math.round(f.x)-3,Math.round(G-h),6,Math.round(h));ctx.fillStyle='#c050a0';ctx.fillRect(Math.round(f.x)-1,Math.round(G-h),2,2);}
    if(f.k==='zap'){ctx.strokeStyle=`rgba(190,240,255,${1-k})`;ctx.beginPath();ctx.moveTo(f.x,f.y);for(let i=1;i<=5;i++){const u2=i/5;ctx.lineTo(f.x+(f.tx-f.x)*u2+(i<5?(Math.random()-.5)*6:0),f.y+(f.ty-f.y)*u2+(i<5?(Math.random()-.5)*6:0));}ctx.stroke();}
    if(f.k==='nstrace'){const y2=f.y2!=null?f.y2:f.y,dx=f.x2-f.x1,ex=f.x2+Math.sign(dx||1)*8,ey=y2+(y2-f.y)*8/Math.max(4,Math.abs(dx));ctx.globalAlpha=Math.max(0,.9*(1-k));ctx.lineCap='round';ctx.strokeStyle=f.c;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(f.x1,f.y);ctx.lineTo(ex,ey);ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(f.x1,f.y);ctx.lineTo(ex,ey);ctx.stroke();glow(ctx,f.x1,f.y,3,'#ffe08a',.6*(1-k));ctx.globalAlpha=1;}   /* 0.12.155 No_Scope tracer: hip to target, angled across lanes */   /* 0.12.93 No_Scope tracer */
    if(f.k==='beamline'){ctx.fillStyle=f.c;ctx.globalAlpha=.8*(1-k);ctx.fillRect(Math.round(f.x),Math.round(f.y)-2,W,5);ctx.fillStyle='#fff';ctx.fillRect(Math.round(f.x),Math.round(f.y),W,1);ctx.globalAlpha=1;}
    if(f.k==='beamall'){ctx.fillStyle=`rgba(255,40,60,${.8*(1-k)})`;ctx.fillRect(0,G-34,f.x,6);ctx.fillStyle=`rgba(255,220,220,${1-k})`;ctx.fillRect(0,G-32,f.x,2);}
    if(f.k==='drainall'){ctx.strokeStyle=`rgba(255,40,60,${1-k})`;for(const h of g.alive()){ctx.beginPath();ctx.moveTo(h.x,G-30);ctx.lineTo(f.x-30,f.y);ctx.stroke();}}ctx.restore();}
  g.showCone=!!(CC.brain&&!g.demo);if(g.showCone&&g.cones&&g.cones.length){g.cones=g.cones.filter(c=>g.t-c.t0<.35);ctx.save();   /* 0.12.917 (Kyle) brain view only: every shot shows its aim cone: red = miss, green and yellow = the body */
    for(const c of g.cones){const a=1-(g.t-c.t0)/.35,O=c.wide?CONE.wideOver[1]:CONE.over[1],N=c.wide?CONE.wideUnder[0]:CONE.under[0];
      for(const [lo,hi,col] of [[1,O,'#c81020'],[.5,1,'#2fc85a'],[0,.5,'#c8f03a'],[N,0,'#c81020']]){ctx.globalAlpha=.3*a;ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(c.x,c.y);ctx.lineTo(c.x1,c.gy-hi*c.H);ctx.lineTo(c.x1,c.gy-lo*c.H);ctx.closePath();ctx.fill();}
      ctx.globalAlpha=.8*a;ctx.strokeStyle='#fff';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(c.x,c.y);ctx.lineTo(c.hx,c.hy);ctx.stroke();}ctx.restore();}
  if(CC.brain&&!g.demo){ctx.save();ctx.font='5px monospace';ctx.textAlign='center';
    const tag=(u,x,y,lines,c)=>{if(PMIR){ctx.save();ctx.translate(2*x,0);ctx.scale(-1,1);PMIR=0;try{tag(u,x,y,lines,c);}finally{PMIR=1;ctx.restore();}return;}lines=lines.filter(Boolean);const w=Math.max(...lines.map(l=>ctx.measureText(l).width))+4;ctx.fillStyle='rgba(0,0,0,.65)';ctx.fillRect(Math.round(x-w/2),Math.round(y-6*lines.length-1),Math.round(w),6*lines.length+2);
      ctx.fillStyle=c;lines.forEach((l,i)=>ctx.fillText(l,Math.round(x),Math.round(y-6*(lines.length-1-i))));};
    const nm=t=>!t?'nobody':t.key?(heroDef(t.key)||{name:t.key}).name.split(' ').slice(-1)[0]:(t.type||'foe');
    for(const h of g.alive()){const P=h.plan;if(!P)continue;tag(h,g.heroX(h),(h.gy||G)-Math.max(60,hbOf(h).h*UNIT_SCALE+14),[`${(heroDef(h.key)||{name:h.key}).name} · ${personaTitle(h)}`,`${P.intent.toUpperCase()} → ${nm(P.tgt)}`,P.why,...(h.dangerT>g.t?[h.dangerWhy]:[]),...(h.abWhyT>g.t?[h.abWhy]:[]),h.pauseT>0?'(thinking...)':h.burst>0?'BURST!':''],'#b6ff00');}
    for(const e of g.enemies){if(e.dead||!e.plan||e.rem||e.pvp)continue;tag(e,e.x,(e.gy||G)-(e.type==='werewolf'?40:52),[`${e.retreatT>0?'BACK OFF':'HUNT'} → ${nm(e.plan.tgt)}`,e.plan.why,e.pauseT>0?'(shambling...)':''],'#ff9a9a');}
    ctx.restore();}
  // 0.12.13 callouts: short shouts above the speaker's head, in that hero's colour
  if(g.calls&&g.calls.length){ctx.save();const cfs=ctx.canvas.clientWidth&&ctx.canvas.clientWidth<700?4:3.4;ctx.font='bold '+cfs+'px monospace';   /* 0.12.201 (Kyle): chatter 15% smaller on desktop, unchanged on phones */ctx.textAlign='center';ctx.textBaseline='bottom';const seen=new Set();
    for(let i=g.calls.length-1;i>=0;i--){const c=g.calls[i];if(seen.has(c.u))continue;seen.add(c.u);const u=c.u;if(!u.alive)continue;
      const x=Math.max(30,Math.min(g.W-30,g.heroX(u))),y=(u.gy||G)-Math.max(56,hbOf(u).h*UNIT_SCALE+10)-(CC.brain?32:0)-Math.min(3,c.t*8);
      const k=c.t<.12?c.t/.12:c.t>c.life-.35?Math.max(0,(c.life-c.t)/.35):1;ctx.globalAlpha=k;const w=ctx.measureText(c.s).width+4;ctx.save();if(PMIR){ctx.translate(2*x,0);ctx.scale(-1,1);}
      ctx.fillStyle='rgba(8,6,14,.78)';ctx.fillRect(Math.round(x-w/2),Math.round(y-cfs-1.5),Math.round(w),cfs+2);ctx.fillStyle=c.c;ctx.fillRect(Math.round(x-w/2),Math.round(y),Math.round(w),1);
      ctx.beginPath();ctx.moveTo(x-2,y+1);ctx.lineTo(x+2,y+1);ctx.lineTo(x,y+3);ctx.fill();ctx.fillText(c.s,Math.round(x),Math.round(y));ctx.restore();}
    ctx.restore();ctx.globalAlpha=1;}
  {const small=ctx.canvas.clientWidth&&ctx.canvas.clientWidth<700,wm=small?.65:.5;   /* 0.12.201 (Kyle): pop-up words half size (a bit bigger on phones so they stay readable); numbers unchanged */
  for(const t of g.texts){const a=1-t.t/.9;ctx.globalAlpha=Math.max(0,a);const sc=t.sc||(t.big?2:1),word=/[A-Za-z]{2}/.test(t.s);ptext(ctx,t.s,t.x,Math.round(G+(t.y-G)*HS),t.c,word?Math.max(.5,Math.round(sc*wm*RES)/RES):sc);ctx.globalAlpha=1;}}
  yield 0;if(SUB)return;ctx.restore();
  // boss bar / stage progress
  if(!g.demo&&!g.pvp){ctx.setTransform(RR,0,0,RR,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.filter='none';   /* 0.12.783 fix (Kyle's screenshot): the stage-progress bar always sits at the top of the screen, even if an effect left the canvas zoomed or moved */
    const p=g.boss&&!g.boss.dead?null:Math.min(1,g.dist/g.st.len);
    if(p!=null){ctx.fillStyle='#120a14';ctx.fillRect(6,4,W-12,4);ctx.fillStyle='#a6ff2e';ctx.fillRect(7,5,Math.round((W-14)*p),2);if(g.st.boss){ctx.fillStyle='#ff3a3a';ctx.fillRect(W-10,3,4,6);}}
    else{ctx.fillStyle='#120a14';ctx.fillRect(40,4,W-80,6);ctx.fillStyle='#c8102e';ctx.fillRect(41,5,Math.round((W-82)*Math.max(0,g.boss.hp/g.boss.max)),4);}}
}
// ---------------------------------------------------------------- portraits
// 0.12.13 one floating tooltip for the whole game: follows what you hover, always fits on screen.
//   Any element with data-tiph (html) gets a rich tip; any plain title="" is taken over so it looks the same.
/* 0.12.213 (Kyle: cleaner ability tooltips) one layout for every ability: a small cost/cooldown line, then one short line per sentence */
/* 0.12.741 (Kyle): role keywords show in their tag's color, and an ability shows what the hero's roles do to it */
const ROLE_KW=[['Defenders?','defender'],['Bruisers?','bruiser'],['Berserkers?','berserker'],['Rage','berserker'],['Rangers?','ranger'],['Supports?','support'],['Tinkers?','builder'],['Tune_Up','builder'],['Medics?','medic'],['Techs?','tech'],['Arcanes?','arcane'],['Handlers?','handler'],['Familia','familia'],['Survivors?','survivor'],['Exalted','exalted'],['Lone Wolf','exalted'],['Duelists?','duelist'],['LONE WOLF','exalted'],['Demolition','demolition']];
const ROLE_KW_RE=new RegExp('\\b('+ROLE_KW.map(x=>x[0]).join('|')+')\\b','g');
function roleKw(html){return String(html).split(/(<[^>]*>)/).map(seg=>seg.startsWith('<')?seg:seg.replace(ROLE_KW_RE,w=>{const E=ROLE_KW.find(([re])=>new RegExp('^(?:'+re+')$').test(w));const Rr=E&&ROLES[E[1]];return Rr?`<b style="color:${Rr.c}">${w}</b>`:w;})).join('');}
function roleTier(k,r){const s=typeof SLOT==='function'?SLOT():null,run=s&&s.run;const team=run&&run.team&&run.team.includes(k)?run.team:[k];const T=teamRoles(team);return T[r]?T[r].t:ROLES[r].tiers[0];}
function roleFx(k,A,txt){if(!A)return '';const my=rolesOf(k),out=[],q=x=>Math.round(x*4)/4,t=String(txt||'');const line=(r,s2)=>{const Rr=ROLES[r];out.push(`<div class="tt-l" style="color:${Rr.c}">${Rr.icon} <b>${Rr.name}</b>: ${s2}</div>`);};
  if(my.includes('support')&&!A.passive&&A.cd>0){const T=roleTier(k,'support');line('support',`cooldown ${q(A.cd)}s → ${q(A.cd*(1-T.cdr/100))}s, and its buffs last ${T.buff}% longer`);}
  if(my.includes('medic')&&(A.heal||A.hot||/\bheal/i.test(t))){const T=roleTier(k,'medic');line('medic',`heals ${T.mh}% more`);}
  if(my.includes('handler')&&(A.kind==='summon'||/summon|companion|\bpet\b|minion/i.test(t))){const T=roleTier(k,'handler');line('handler',`summons last ${T.dur}% longer, pets +${T.crit}% crit`);}
  if(my.includes('demolition')&&/blast|explo|bomb|grenade|missile|boom/i.test(t)){const T=roleTier(k,'demolition');line('demolition',`blasts ${T.r}% bigger`);}
  if(my.includes('arcane')&&/magic/i.test(t)){const T=roleTier(k,'arcane');line('arcane',`+${T.cr}% magic crit chance, magic crits +${T.cm}% harder`);}
  return out.join('');}
function fmtAbil(txt){txt=String(txt||'');let meta=[],body=txt;const P=txt.split(' · ');
  if(P.length>1){P.shift();const m=[];while(P.length){const p=P[0];const dot=p.search(/\.\s/);const head=dot>=0?p.slice(0,dot):p;
      if(/energy|^\d|life|passive|basic attack|\(passive\)|^Passive/i.test(head)&&head.length<48){m.push(head.replace(/^\(|\)$/g,''));if(dot>=0){P[0]=p.slice(dot+2);break;}P.shift();}else break;}
    meta=m;body=P.join(' · ');}
  const S=body.split(/(?<=[.!?])\s+(?=[A-Z(])/).filter(Boolean);
  return roleKw((meta.length?`<div class="tt-m">${meta.map(esc).join(' · ')}</div>`:'')+S.map(s=>`<div class="tt-l">${dmgRng(esc(s))}</div>`).join(''));}
/* 0.12.797 (Kyle): damage shows as a range ("6-12 damage"); the dice behind it show on hover or tap. "Xd every Ns" reads "per tick", and the tick tells you how often. */
function dmgRng(t){const dot=/\b(burn|burns|burning|tick|ticks|poison|bleed|bleeds|flame|flames|flamethrower|beam|stream|aura|drain|drains|mist|cloud|pool|fumes|smoke)\b/i.test(String(t));   /* 0.12.892 (Kyle): attacks read "per attack (every Ns)"; only damage over time reads "per tick" */
  return String(t).replace(/(\d+)d(\d+)(?:\+(\d+))?(\s+every\s+(\d*\.?\d+)s)?/g,(m,a,b,f,ev,sec)=>{a=+a;b=+b;f=+(f||0);const lo=a+f,hi=a*b+f,fm=a+'d'+b+(f?'+'+f:'');
  const n=`<span class="dmg-n" title="${fm}" data-ico="${fm}">${lo===hi?lo:lo+'-'+hi}</span>`;return ev?(dot?`${n} per <span class="dmg-n" title="every ${sec}s" data-ico="every ${sec}s">tick</span>`:`${n} per attack (every ${sec}s)`):n;});}
function howTip(k){const D=heroDef(k)||{name:k},C=CHAR[k]||{};const p=personaOf({key:k});
  return `<div class="tt-h">${esc(D.name)}</div><div class="tt-r">${esc(C.role||'')} · ${esc(personaTitle({key:k}))}</div><div class="tt-b">${esc(BEHAVIOR[k]||D.blurb||'')}</div>`+
    `<div class="tt-s">${SLIDERS.map(([sk,l,r])=>{const v=p[sk]??5,s=Math.abs(v-5)/5;   // 0.12.24: the harder it leans, the brighter and bolder that side's word
      const mix=(a,b)=>Math.round(a+(b-a)*s),col=`rgb(${mix(150,190)},${mix(160,255)},${mix(150,40)})`,st=s>0?`style="opacity:${(.6+.4*s).toFixed(2)};color:${col};font-weight:${s>=.6?800:s>=.3?700:500}${s>=.8?';text-shadow:0 0 6px rgba(166,255,46,.55)':''}"`:'';
      return `<span class="l" ${v<5?st:''}>${esc(l)}</span><i><b style="left:${v*10}%;background:${s>0?col:'#ffd23f'}"></b></i><span class="r" ${v>5?st:''}>${esc(r)}</span>`;}).join('')}</div>`+
    `<div style="margin-top:5px;font-size:9px;opacity:.75">Key: <span style="color:rgb(158,179,128);opacity:.7">slight lean</span> · <span style="color:rgb(174,217,84);font-weight:700">strong</span> · <span style="color:rgb(190,255,40);font-weight:800;text-shadow:0 0 6px rgba(166,255,46,.55)">extreme</span></div>`+
    '';}
/* 0.12.550 (Kyle): GORE MODE. Off by default: every red blood / gore colour turns into green zombie goo. Gore Mode on: the red stuff. */
let GORE_ON=false;const GORE_MAP=new Map(),CANF=typeof CanvasRenderingContext2D!=='undefined'&&'filter' in CanvasRenderingContext2D.prototype;
function goreC(c){if(GORE_ON||typeof c!=='string'||c[0]!=='#')return c;let o=GORE_MAP.get(c);if(o)return o;
  let h=c.slice(1);if(h.length===3)h=[...h].map(x=>x+x).join('');const R=parseInt(h.slice(0,2),16)/255,G=parseInt(h.slice(2,4),16)/255,B=parseInt(h.slice(4,6),16)/255;
  const mx=Math.max(R,G,B),mn=Math.min(R,G,B),l=(mx+mn)/2,d=mx-mn;o=c;
  if(d>0){const s=d/(1-Math.abs(2*l-1));let hu=mx===R?((G-B)/d)%6:mx===G?(B-R)/d+2:(R-G)/d+4;hu*=60;if(hu<0)hu+=360;
    if(s>.18&&(hu<35||hu>315)){const nh=(100+(hu>180?hu-360:hu)*.4+360)%360,ns=Math.min(1,s*.9),C=(1-Math.abs(2*l-1))*ns,X=C*(1-Math.abs((nh/60)%2-1)),m=l-C/2;   // same brightness, goo green
      const [r1,g1,b1]=nh<60?[C,X,0]:nh<120?[X,C,0]:nh<180?[0,C,X]:nh<240?[0,X,C]:nh<300?[X,0,C]:[C,0,X];o='#'+[r1,g1,b1].map(v=>Math.round((v+m)*255).toString(16).padStart(2,'0')).join('');}}
  GORE_MAP.set(c,o);return o;}
function goreF(ctx,on){if(GORE_ON||!CANF)return;ctx.filter=on?'hue-rotate(105deg) saturate(.85)':'none';}   // painted gore sprites (the Bloater's burst and splat)
let FTIP=null;function installTips(){if(FTIP)return;FTIP=document.createElement('div');FTIP.id='cc-ftip';document.body.appendChild(FTIP);let cur=null;
  const place=el=>{const r=el.getBoundingClientRect(),W=innerWidth,H=innerHeight;const tw=FTIP.offsetWidth,th=FTIP.offsetHeight;
    let x=r.left+r.width/2-tw/2;x=Math.max(8,Math.min(W-tw-8,x));let y=r.top-th-8;if(y<8)y=r.bottom+8;if(y+th>H-8)y=Math.max(8,H-th-8);FTIP.style.left=x+'px';FTIP.style.top=y+'px';};
  const show=el=>{if(el.title){el.dataset.tipt=el.title;el.removeAttribute('title');}const h=el.dataset.tiph;FTIP.innerHTML=h!=null?h:esc(el.dataset.tipt||'').replace(/\n/g,'<br>');
    if(!FTIP.innerHTML){hide();return;}FTIP.style.display='block';cur=el;const rr=el.closest('.rot-side');if(rr){if(FTIP.parentNode!==rr)rr.appendChild(FTIP);FTIP.classList.add('inrot');FTIP.style.left='';FTIP.style.top='';}else{if(FTIP.parentNode!==document.body)document.body.appendChild(FTIP);FTIP.classList.remove('inrot');place(el);}};
  const hide=()=>{FTIP.style.display='none';FTIP.style.pointerEvents='';cur=null;};
  document.addEventListener('mouseover',e=>{if(Date.now()-lastT<800)return;const el=e.target.closest&&e.target.closest('[data-tiph],[title],[data-tipt]');if(el===cur)return;if(!el){hide();return;}show(el);},true);
  document.addEventListener('focusin',e=>{if(Date.now()-lastT<800||(e.target.matches&&e.target.matches(':focus-visible')===false))return;const el=e.target.closest&&e.target.closest('[data-tiph],[title],[data-tipt]');if(el)show(el);});
  document.addEventListener('scroll',()=>{if(cur&&cur.isConnected){if(!FTIP.classList.contains('inrot'))place(cur);}else hide();},true);document.addEventListener('mousedown',()=>{if(Date.now()-lastT>800)hide();},true);
  // 0.12.81 phones: tap (or long-press) anything with a tip to view it; tap again or tap elsewhere to close. No text selection.
  let lastT=0;const TSEL='[data-tiph],[title],[data-tipt]';document.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')lastT=Date.now();},true);
  document.addEventListener('pointerup',e=>{if(e.pointerType!=='touch')return;lastT=Date.now();const el=e.target.closest&&e.target.closest(TSEL);
    if(e.target.closest&&e.target.closest('#cc-ftip')){hide();return;}if(!el){hide();return;}if(el.closest('button,a,input,select,label')){hide();return;}if(cur===el){hide();return;}show(el);if(FTIP.style.display==='block'){FTIP.insertAdjacentHTML('afterbegin','<span class="ftip-x">✕</span>');FTIP.style.pointerEvents='auto';}},true);   /* 0.12.803 (Kyle): on phones a tapped tip has an ✕ to close it (tap the ✕, the tip, or anywhere else) */   // buttons act on tap; long-press them to read the tip
  document.addEventListener('contextmenu',e=>{const el=e.target.closest&&e.target.closest(TSEL);if(el&&el.closest('#cc')){e.preventDefault();show(el);}},true);
  }
/* 0.12.400 (Kyle): Timber_Rage makes the Lumber_Jack 25% bigger, growing in over 2s */
function rgGrow(h){if(h&&h.hound)return 1.35;return h&&h.rageT>0&&h.key==='lumberjack'?1+.25*Math.min(1,((h.rage0||8)-h.rageT)/2,h.rageT/.4):1;}
/* 0.12.972 (Kyle): Hardtack sits on Captain_Saltjaw's shoulder in his portrait and looks around */
function pParrot(x,f){const F=XIMG.parrot,U=UNITS.parrot&&UNITS.parrot.perch;if(!U||!F||!F.complete)return;const q=(f||0)%14,fi=q===6||q===9?1:q===12?2:0,k=PAR_POR[2];x.save();x.imageSmoothingEnabled=false;x.drawImage(F,U.x+fi*U.fw,U.y,U.fw,U.fh,PAR_POR[0]-U.ax*k,PAR_POR[1]-U.ay*k,U.fw*k,U.fh*k);x.restore();}
const PAR_POR=[29,62,1];
function portrait(key,size){const U=UNITS[key];if(U&&U.idle&&!SP['h_'+key]){const c=document.createElement('canvas');const A=U.idle;c.width=A.fw;c.height=A.fh;c.className='cc-por';
    const go=()=>{const x=c.getContext('2d');x.imageSmoothingEnabled=false;const k=A.pk||(A.art?3.4:A.pre?3.4*A.pre:1),w=30*k,hh=(A.ph||46)*k,z=A.art?1:2,sx=A.x+A.ax-w/2+(A.pox||0),sy=A.y+A.ay-hh;   /* 0.12.518: per-hero crop shape (ph) and centre (pox) */c.width=w*z;c.height=hh*z;x.imageSmoothingEnabled=!!A.art;if(key==='jp')x.scale(z,z);else{x.translate(c.width,0);x.scale(-z,z);}   /* 0.12.143 (Kyle): JP faces the other way in character select */x.drawImage(A.img?XIMG[A.img]:UIMG,sx,sy,w,hh,0,0,w,hh);if(key==='pirate')pParrot(x,0);};
    const IM0=A.img?XIMG[A.img]:UIMG;if(IM0.complete)go();else IM0.addEventListener('load',go,{once:true});if(size)c.style.width=size+'px';
    if(A.n>1){let f=0;const tick=()=>{if(!c.isConnected&&f>2)return;f++;const x=c.getContext('2d'),k=A.pk||(A.art?3.4:A.pre?3.4*A.pre:1),w=30*k,hh=(A.ph||46)*k,z=A.art?1:2,fi=f%A.n,sx=A.x+fi*A.fw+A.ax-w/2+(A.pox||0),sy=A.y+A.ay-hh;
      if(IM0.complete){x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.imageSmoothingEnabled=!!A.art;if(key==='jp')x.scale(z,z);else{x.translate(c.width,0);x.scale(-z,z);}x.drawImage(IM0,sx,sy,w,hh,0,0,w,hh);if(key==='pirate')pParrot(x,f);}
      setTimeout(tick,key==='edward'?(fi>=5&&fi<12?150:220):260);};setTimeout(tick,300+Math.random()*400);}   /* 0.12.217 (Kyle): every hero card breathes with its idle; Edward's idle is his own (he tinkers with the nail gun and pushes his glasses up) */
    return c;}
  const c=document.createElement('canvas');const a=SP['h_'+key];c.width=a[2];c.height=a[3];c.className='cc-por';
  const go=()=>{const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,c.width,c.height);x.drawImage(IMG,a[0],a[1],a[2],a[3],0,0,a[2],a[3]);};
  if(IMG.complete)go();else IMG.addEventListener('load',go,{once:true});if(size)c.style.width=size+'px';return c;}

/* 0.12.598 (Kyle) talent-screen portrait: the hero's idle animation, cropped tight to the body so he fills the frame */
function idlePortrait(key,W,H){const U=UNITS[key],A=U&&U.idle;if(!A)return portrait(key,W);const IM=A.img?XIMG[A.img]:UIMG;const c=document.createElement('canvas');c.width=W*2;c.height=H*2;c.style.cssText=`width:${W}px;height:${H}px;image-rendering:pixelated`;
  let box=null,f=0;const flip=key!=='jp';
  const measure=()=>{const o=document.createElement('canvas');o.width=A.fw;o.height=A.fh;const x=o.getContext('2d',{willReadFrequently:true});let x0=1e9,y0=1e9,x1=-1,y1=-1;
    for(let i=0;i<(A.n||1);i++){x.clearRect(0,0,A.fw,A.fh);x.drawImage(IM,A.x+i*A.fw,A.y,A.fw,A.fh,0,0,A.fw,A.fh);let d;try{d=x.getImageData(0,0,A.fw,A.fh).data;}catch(e){return null;}
      for(let y=0;y<A.fh;y++)for(let xx=0;xx<A.fw;xx++)if(d[(y*A.fw+xx)*4+3]>20){if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(y<y0)y0=y;if(y>y1)y1=y;}}
    return x1<0?null:{x0,y0,w:x1-x0+1,h:y1-y0+1};};
  const draw=()=>{if(!box)box=measure()||{x0:0,y0:0,w:A.fw,h:A.fh};const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.imageSmoothingEnabled=!!A.art;
    const sc=Math.min((c.width*.96)/box.w,(c.height*.97)/box.h),dw=box.w*sc,dh=box.h*sc,dx=(c.width-dw)/2,dy=c.height-dh;const fi=f%(A.n||1);
    if(flip){x.translate(c.width,0);x.scale(-1,1);}x.drawImage(IM,A.x+fi*A.fw+box.x0,A.y+box.y0,box.w,box.h,flip?c.width-dx-dw:dx,dy,dw,dh);};
  const tick=()=>{if(!c.isConnected&&f>2)return;f++;if(IM.complete)draw();setTimeout(tick,key==='edward'?(f%(A.n||1)>=5&&f%(A.n||1)<12?150:220):230);};
  if(IM.complete)draw();else IM.addEventListener('load',draw,{once:true});setTimeout(tick,200);return c;}
/* 0.12.617 (Kyle) the Painter's summon portal: a spinning ring of rainbow paint opens on the ground and rises; whatever she painted appears underneath it as it lifts */
const PAINT_H=['#ff4a6a','#ffd23a','#4ad86a','#4aa8ff','#c04aff'];
/* 0.12.628 (Kyle) the Gambler's slot machine, drawn here (my own design). Symbols: 7, cherry, bell, bar, skull, as 3x5 pixel glyphs. */
const SLOT_G=[['RRR','..R','.R.','.R.','.R.'],['..G','.G.','G.G','R.R','R.R'],['.Y.','YYY','YYY','YYY','.y.'],['...','YYY','YKY','YYY','...'],['.D.','DDD','WDW','DDD','D.D']];
const SLOT_C={R:'#e0202c',G:'#3aa84a',Y:'#ffc21a',y:'#a87010',K:'#5a3a10',D:'#4a3a5a',W:'#ffffff'};
function drawSlotM(ctx,g,S){const x=Math.round(S.x),gy=Math.round(S.gy-(S.lift||0)*HS);ctx.save();
  ctx.globalAlpha=.25;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(x,S.gy,15,2.5,0,0,7);ctx.fill();ctx.globalAlpha=1;
  ctx.translate(x,gy);if(S.st==='fly')ctx.rotate(Math.sin(S.t*14)*.22);
  const R=(c,a,b,w,h)=>{ctx.fillStyle=c;ctx.fillRect(a,b,w,h);};const pull=S.st==='spin'&&S.t<.35;
  R('#120a14',-14,-30,28,30);   // outline
  R('#8a5a10',-13,-6,26,6);R('#c49a2a',-13,-6,26,1);R('#5a3a08',-13,-1,26,1);   // gold base
  R('#b8202c',-13,-24,26,18);R('#e0404a',-13,-24,26,1);R('#e0404a',-13,-24,1,18);R('#7a1018',-13,-7,26,1);R('#7a1018',12,-24,1,18);   // red cabinet
  R('#c49a2a',-12,-29,24,5);R('#fff0a0',-12,-29,24,1);   // marquee
  for(let i=0;i<5;i++){const on=(Math.floor(g.t*(S.st==='pay'?10:4))+i)%2;R(on?'#fff6a0':'#8a6a20',-10+i*5,-27,2,2);}
  R('#120a14',-12,-22,24,14);R('#f4f0e6',-11,-21,22,12);R('#120a14',-4,-21,1,12);R('#120a14',3,-21,1,12);R('#d8d2c4',-11,-10,22,1);   // reel window
  for(let i=0;i<3;i++){const cx=-10+i*7;let sym,off=0;
    if(S.st==='fly')sym=(i*2+1)%5;else if(S.st==='spin'&&!S.stop[i]){sym=Math.floor(g.t*22+i*7+S.seed)%5;off=(Math.floor(g.t*60)%3-1)*2;}else sym=S.R[i];
    if(S.st==='pay'&&S.res!=null&&S.res>=0&&sym===S.res&&Math.floor(g.t*8)%2)R('#fff6a0',cx,-21,6,12);
    ctx.save();ctx.beginPath();ctx.rect(cx,-21,6,12);ctx.clip();const G=SLOT_G[sym];for(let r=0;r<5;r++)for(let c=0;c<3;c++){const ch=G[r][c];if(ch==='.')continue;R(SLOT_C[ch],cx+c*2,-20+r*2+off,2,2);}ctx.restore();}
  R('#120a14',-5,-6,10,2);   // coin tray
  R('#9aa4b0',14,pull?-14:-22,2,pull?8:16);R('#120a14',13,pull?-17:-26,4,4);R('#e0202c',14,pull?-16:-25,2,2);   // lever
  ctx.restore();
  if(S.st==='pay'&&S.say){ctx.save();ctx.globalAlpha=Math.max(0,Math.min(1,(.9-S.t)*3));ctx.font='bold 8px monospace';ctx.textAlign='center';ctx.lineWidth=2;ctx.strokeStyle='#120a14';ctx.strokeText(S.say,x,gy-36);ctx.fillStyle=S.sayC||'#ffd23a';ctx.fillText(S.say,x,gy-36);ctx.restore();}}
function drawGCoin(ctx,g,c){const k=Math.min(1,c.t/c.T);ctx.save();
  if(k<.45){const q=k/.45;const x=c.x0,y=c.gy0-50-q*30;const w=Math.abs(Math.sin(g.t*20))*5+.6;ctx.fillStyle='#ffd23a';ctx.strokeStyle='#8a5a10';ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(x,y,w,5.5,0,0,7);ctx.fill();ctx.stroke();}
  else if(k<1){const q=(k-.45)/.55;const x=c.x0+(c.x1-c.x0)*q,gy=c.gy0+(c.gy1-c.gy0)*q,y=gy-80*(1-q)-4*30*q*(1-q);const w=Math.abs(Math.sin(g.t*20))*5+.6;ctx.fillStyle='#ffd23a';ctx.strokeStyle='#8a5a10';ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(x,y,w,5.5,0,0,7);ctx.fill();ctx.stroke();
    ctx.globalAlpha=.25;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(c.x1,c.gy1,4+5*q,1.5,0,0,7);ctx.fill();}
  else{const a=Math.max(0,1-(c.t-c.T)*2);ctx.globalAlpha=a;ctx.fillStyle=c.heads?'#ffd23a':'#9a9aa8';ctx.strokeStyle='#5a3a10';ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(c.x1,c.gy1-2,6,2.2,0,0,7);ctx.fill();ctx.stroke();
    ctx.fillStyle='#5a3a10';ctx.font='bold 5px monospace';ctx.textAlign='center';ctx.fillText(c.heads?'H':'T',c.x1,c.gy1);}
  ctx.restore();}
const DIE_P={1:[[1,1]],2:[[0,0],[2,2]],3:[[0,0],[1,1],[2,2]],4:[[0,0],[2,0],[0,2],[2,2]],5:[[0,0],[2,0],[1,1],[0,2],[2,2]],6:[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2]]};
function drawGDie(ctx,g,d){const k=Math.min(1,d.t/d.T);const x=d.x0+(d.x1-d.x0)*k,gy=d.gy0+(d.gy1-d.gy0)*k,y=gy-4*34*k*(1-k)-5;ctx.save();
  ctx.globalAlpha=.25;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(x,gy,4,1.2,0,0,7);ctx.fill();ctx.globalAlpha=d.done?Math.max(0,d.goneT*5):1;
  ctx.translate(x,y);if(!d.land)ctx.rotate(g.t*14);const p=d.land?d.p:1+Math.floor(g.t*18+d.x0)%6;
  if(d.land&&Math.floor(g.t*10)%2){ctx.fillStyle='rgba(255,240,160,.5)';ctx.fillRect(-6,-6,12,12);}
  ctx.fillStyle='#120a14';ctx.fillRect(-5,-5,10,10);ctx.fillStyle='#f4f0e6';ctx.fillRect(-4,-4,8,8);ctx.fillStyle='#d0ccc0';ctx.fillRect(-4,3,8,1);
  ctx.fillStyle=p===1?'#e0202c':'#120a14';for(const [a,b] of DIE_P[p])ctx.fillRect(-3+a*2.5,-3+b*2.5,1.6,1.6);ctx.restore();}
function paintPortal(ctx,x,gy,k,t,H){const lift=k*H,y=gy-lift,rw=11+4*Math.sin(k*3.14),al=k<.85?1:(1-k)/.15;ctx.save();
  ctx.globalCompositeOperation='lighter';glow(ctx,x,y,rw+2,'#ffffff',.06*al);ctx.restore();ctx.save();
  for(let i=0;i<26;i++){const a=t*14+i*.48,r=rw*(.45+.55*((i%9)/8));ctx.globalAlpha=al*(i<13?1:.7);ctx.fillStyle=PAINT_H[i%5];ctx.fillRect(Math.round(x+Math.cos(a)*r)-1,Math.round(y+Math.sin(a)*r*.32),2,2);}
  ctx.globalAlpha=al*.6;for(let i=0;i<4;i++){const dx=(i-1.5)*rw*.5;ctx.fillStyle=PAINT_H[(i+Math.floor(t*6))%5];ctx.fillRect(Math.round(x+dx),Math.round(y+2),1,Math.round(lift*.6*(.4+.15*i)));}   /* drips running down */
  ctx.restore();}
function portalClip(ctx,x,gy,k,H){const lift=k*H;ctx.beginPath();ctx.rect(x-60,gy-lift,120,lift+6);ctx.clip();}
// ---------------------------------------------------------------- styles
const CSS=`
.evr-ban{margin:10px 0 4px;text-align:center;font:900 22px/1.2 Georgia,serif;letter-spacing:3px;border:2px solid;border-radius:6px;padding:4px;animation:evrPop .45s ease-out}
@keyframes evrPop{0%{transform:scale(.6);opacity:0}70%{transform:scale(1.08);opacity:1}100%{transform:scale(1)}}
.evr-rolls{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:4px 0}.evr-die{font:700 12px monospace;padding:3px 8px;border-radius:5px;border:1px solid}.evr-die.ok{color:#7dff9a;border-color:#3a8a4a;background:#0c2a14}.evr-die.bad{color:#ff8a8a;border-color:#8a3a3a;background:#2a0c0c}
.evr-sec{margin:10px 0 4px;font:700 11px monospace;letter-spacing:1px;color:#c8a0ff;text-transform:uppercase;border-bottom:1px solid #3a2a4a;padding-bottom:2px}
.evr-row{display:flex;justify-content:space-between;gap:10px;font-size:13px;padding:2px 0;flex-wrap:wrap}
#cc{position:fixed;inset:0;z-index:9000;container-type:size;   /* 0.12.502: sizes inside the game follow the game box (cqw/cqh), so they stay right when it is turned sideways */overscroll-behavior:contain;overflow-anchor:none;background:#07040a;color:#e9e3f2;display:flex;flex-direction:column;font-size:14px;-webkit-tap-highlight-color:transparent;user-select:none}
#cc[hidden]{display:none}
#cc .px{font-family:var(--px,'Press Start 2P',monospace);letter-spacing:.5px}
#cc button{font:inherit;color:inherit;cursor:pointer}
.cc-top{display:flex;align-items:center;gap:6px;padding:6px 8px;background:#120a18;border-bottom:2px solid #2a1838;flex:0 0 auto}
.cc-top .t{font-family:var(--px,monospace);font-size:11px;color:#a6ff2e;margin-right:auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cc-ib{background:#1e1228;border:2px solid #3a2450;border-radius:6px;min-width:34px;height:32px;padding:0 8px;font-size:13px}
.cc-vol{width:80px;accent-color:#a6ff2e;vertical-align:middle;margin:0 4px}
.cc-opts{position:absolute;z-index:60;right:8px;top:52px;width:min(380px,calc(100% - 16px));max-height:calc(100% - 64px);overflow:auto;background:#0d0712;border:2px solid #a6ff2e;border-radius:12px;padding:12px 14px;box-shadow:0 10px 30px #000c;box-sizing:border-box}
.cc-tbbar{display:flex;align-items:center;gap:10px;width:100%;margin:-2px 0 8px;padding:8px 12px;min-height:40px;background:#120a18;border:1px solid #3a2450;border-radius:10px;color:#e8dff5;font-size:13px;font-weight:700;text-align:left}.cc-tbbar .ic{flex:1;font-weight:400;opacity:.9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cc-tbbar .ic small{font-size:10px;opacity:.8}.cc-tbbar .ar{color:#a6ff2e}.cc-tbbar[aria-expanded=true]{border-color:#a6ff2e66}
.cc-or{display:flex;align-items:center;gap:8px;justify-content:space-between;margin:0 0 10px;font-size:13px}
.cc-tg{min-width:64px;min-height:40px;padding:6px 12px}.cc-tg.on{border-color:#a6ff2e;color:#a6ff2e;background:#1f3a12}
.cc-ib[aria-pressed=true]{border-color:#a6ff2e;color:#a6ff2e}
.cc-main{position:relative;flex:1;display:flex;flex-direction:column;min-height:0;align-items:center}
.cc-info{display:flex;gap:10px;align-items:center;width:100%;padding:4px 10px;font-size:12px;flex-wrap:nowrap;overflow:hidden;box-sizing:border-box;font-variant-numeric:tabular-nums}.cc-info>span{white-space:nowrap;flex:0 0 auto}.cc-info>span.cc-shrink{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis}   /* 0.12.783 fix (Kyle): the top line never wraps, so gold changing can't bump the screen */
.cc-info b{color:#ffd23f;font-weight:600}.cc-xp{flex:1;min-width:90px;height:6px;background:#1e1228;border:1px solid #3a2450;border-radius:3px;overflow:hidden}.cc-xp i{display:block;height:100%;background:#a6ff2e}
@keyframes ccTentPulse{0%,100%{box-shadow:0 0 0 #a6ff2e00}50%{box-shadow:0 0 10px #a6ff2e88}}
@keyframes ccBenchPulse{0%,100%{box-shadow:0 0 0 transparent}50%{box-shadow:0 0 12px var(--gc)}}
.cc-help{background:#140c1c;border:1px solid #a6ff2e66;border-radius:10px;padding:8px 12px;margin:6px 0 10px;font-size:12px;line-height:1.45;color:#e8dff5}
.cc-help b{color:#a6ff2e}
canvas.cc-fire{display:block;width:100%;image-rendering:pixelated;image-rendering:crisp-edges;border-radius:10px;border:1px solid #3a2a1a;box-shadow:0 0 30px rgba(255,120,40,.18);margin:6px 0 10px}
#cc-cv{image-rendering:pixelated;image-rendering:crisp-edges;background:#000;display:block;flex:0 0 auto}
.cc-cvw{position:relative;overflow:hidden;flex:0 0 auto;max-width:100%}
.cc-cvw.cam #cc-cv{position:absolute;left:0;top:0}
.cc-boss{position:absolute;left:0;right:0;text-align:center;font-family:var(--px,monospace);font-size:10px;color:#ff6a6a;text-shadow:0 1px 0 #000;pointer-events:none}
.cc-hud{display:grid;gap:6px;width:100%;padding:6px 8px;box-sizing:border-box;flex:0 0 auto}
.cc-hc{display:flex;gap:6px;align-items:center;background:#120a18;border:2px solid #2a1838;border-radius:8px;padding:3px 6px;min-width:0}
.cc-hc .cc-por{width:30px;height:30px;object-fit:cover;object-position:center top}
.cc-hc .n{font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cc-hc .bar{height:6px;background:#2a1018;border-radius:3px;overflow:hidden;margin-top:2px}.cc-hc .bar i{display:block;height:100%;background:#4fd46a}
.cc-hc.dead{opacity:.4}
.cc-panel{position:absolute;inset:0;overflow:auto;overscroll-behavior:contain;overflow-anchor:none;background:rgba(7,4,10,.96);padding:14px 12px 40px;box-sizing:border-box;-webkit-overflow-scrolling:touch}
.cc-panel[hidden]{display:none}
.cc-wrap{max-width:760px;margin:0 auto}
.cc-role{display:inline-block;border:1px solid var(--rc);color:var(--rc);background:color-mix(in srgb,var(--rc) 14%,transparent);border-radius:9px;padding:0 6px;font-size:10.5px;font-weight:700;margin:1px 2px;white-space:nowrap}
.cc-rchips{margin:1px 0 2px}
.cc-hero .nm{display:flex;align-items:center;gap:4px;flex-wrap:nowrap;min-width:0}.cc-hero .nm .ic{flex:0 0 auto;line-height:1}.cc-hero .nm .tx{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}   /* 0.12.429 (Kyle): icon and name always side by side */
.cc-rbar{display:flex;flex-wrap:wrap;gap:5px;margin:4px 0 8px}
.cc-rb{border:1px solid #3a2e4a;border-radius:9px;padding:3px 7px;font-size:11px;opacity:.45;background:#140c1c;max-width:250px}
.cc-rgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:1fr;gap:5px}.cc-rgrid .cc-rb{max-width:none;margin:0;box-sizing:border-box}
.cc-rb.on{opacity:1;border-color:var(--rc);box-shadow:0 0 8px color-mix(in srgb,var(--rc) 45%,transparent)}
.cc-rb b{color:var(--rc)}.cc-rb .rt{display:block;font-size:10.5px;color:#e8dff5}
.cc-rb .pips i{display:inline-block;width:6px;height:6px;border-radius:50%;border:1px solid var(--rc);margin-left:2px}.cc-rb .pips i.f{background:var(--rc)}
.cc-hudroles{display:flex;flex-direction:column;gap:2px;justify-content:center;margin-right:2px}.cc-hudroles .cc-role{font-size:10px;padding:0 3px;margin:0}
.cc-h{font-family:var(--px,monospace);color:#a6ff2e;font-size:16px;margin:6px 0 4px;line-height:1.5}
.cc-h2{font-family:var(--gothic,serif);font-size:24px;color:#ff8a1f;margin:4px 0 8px}
.cc-sub{color:#b8aecb;font-size:13px;margin:0 0 12px}
.cc-row{display:flex;gap:8px;flex-wrap:wrap}
.cc-card{background:#120a18;border:2px solid #2a1838;border-radius:10px;padding:10px;box-sizing:border-box}
.cc-btn{background:#2a1430;border:2px solid #6a2a8a;border-radius:8px;padding:10px 14px;font-weight:600}
.cc-btn.go{background:#1f3a12;border-color:#a6ff2e;color:#d8ffb0;font-family:var(--px,monospace);font-size:12px;padding:14px 18px}
.cc-btn.warn{border-color:#c8102e;background:#2a0a10}
.cc-btn:disabled{opacity:.4}
.cc-who{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}
.cc-who button{background:#120a18;border:2px solid #3a2450;border-radius:12px;padding:14px;text-align:left}
.cc-who .e{font-size:28px}.cc-who .nm{font-family:var(--px,monospace);font-size:12px;margin:6px 0}
.cc-pin{display:grid;grid-template-columns:repeat(3,74px);gap:10px;justify-content:center;margin:12px 0}
.cc-pin button{height:58px;font-size:22px;background:#1e1228;border:2px solid #3a2450;border-radius:10px}
.cc-dots{display:flex;gap:12px;justify-content:center;margin:10px 0}.cc-dots i{width:16px;height:16px;border-radius:50%;border:2px solid #a6ff2e}.cc-dots i.on{background:#a6ff2e}
.cc-dots.bad{animation:ccshake .3s}@keyframes ccshake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.cc-heroes{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px;align-items:start}
.cc-hero{background:#120a18;border:2px solid #2a1838;border-radius:10px;padding:8px;text-align:left;position:relative}
[data-tiph],[data-tipt]{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
#cc-ftip.inrot{position:absolute!important;left:50%!important;top:50%!important;transform:translate(-50%,-50%);max-height:85%;overflow:auto;pointer-events:auto}
#cc .cc-radiosub{position:absolute;left:50%;bottom:6%;transform:translateX(-50%);max-width:80%;padding:5px 10px;background:rgba(8,10,8,.82);border:1px solid #6aff8a66;border-radius:6px;color:#b8ffc8;font:600 clamp(10px,1.3cqw,14px)/1.3 system-ui,sans-serif;text-align:center;opacity:0;transition:opacity .3s;pointer-events:none;z-index:4;text-shadow:0 0 6px #3aff6a55}
#cc-ftip .tt-m{color:#ffd23f;font-size:10px;margin:1px 0 3px;opacity:.9}#cc-ftip .tt-l{margin:0 0 2px;padding-left:8px;text-indent:-8px}#cc-ftip .tt-l:before{content:'· ';color:#a6ff2e}
#cc .cc-hbrow{display:flex;gap:6px;margin:6px 0 0;max-width:480px}#cc .cc-hbtn{flex:1 1 0;min-width:0;padding:6px 6px;font-size:13px;min-height:38px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:0}
#cc .cc-aboxes{display:flex;gap:6px;margin:6px 0 0;max-width:480px}#cc .cc-abox{flex:1 1 0;min-width:0;background:#1e1430;border:1px solid #4a3470;border-radius:7px;padding:5px 8px;font-size:12px;color:#cdbfe0;cursor:help;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#cc .cc-abox b{color:#ffe08a}#cc .cc-abox.na{opacity:.6}#cc .cc-abox.na b{color:#b9a8d0}
#cc-ftip .ftip-x{float:right;margin:-4px -4px 4px 8px;background:#2a1c40;color:#fff;border:1px solid #7a4ab0;border-radius:6px;font-size:13px;padding:0 7px;line-height:20px}
#cc-ftip{position:fixed;z-index:9999;display:none;pointer-events:none;max-width:min(340px,calc(100cqw - 16px));background:#0d0712;border:1px solid #a6ff2e;border-radius:8px;padding:8px 10px;color:#e8dff5;font:11px/1.4 system-ui,sans-serif;box-shadow:0 8px 22px #000c;text-align:left;white-space:normal}#cc-ftip .tt-h{font-weight:700;color:#ffd23f;font-size:12px}#cc-ftip .tt-r{opacity:.7;font-size:10px;margin-bottom:5px}#cc-ftip .tt-b{margin-bottom:6px}#cc-ftip .tt-s{display:grid;grid-template-columns:1fr 64px 1fr;gap:2px 6px;align-items:center;font-size:9.5px}#cc-ftip .tt-s .l{text-align:right;opacity:.55}#cc-ftip .tt-s .r{opacity:.55}#cc-ftip .tt-s .on{opacity:1;color:#a6ff2e;font-weight:700}#cc-ftip .tt-s i{position:relative;height:5px;background:#2a1838;border-radius:3px}#cc-ftip .tt-s i b{position:absolute;top:-2px;width:5px;height:9px;margin-left:-2.5px;background:#ffd23f;border-radius:2px}.cc-ab .cc-tip{display:none!important}.cc-ab.pas{color:#9ad8ff;border-color:#2a4a60;background:#121c28}.cc-hw{display:flex;flex-direction:column;align-self:start}.cc-abl{display:flex;flex-direction:column;align-items:flex-start;gap:4px;margin-top:6px}.cc-ab{position:relative;font-size:10.5px;background:#1e1228;border:1px solid #3a2850;border-radius:6px;padding:2px 6px;color:#ffd23f;cursor:help}.cc-ab .cc-tip{display:none;position:absolute;left:0;bottom:calc(100% + 6px);z-index:20;width:220px;background:#0d0712;border:1px solid #a6ff2e;border-radius:8px;padding:7px 9px;color:#e8dff5;font-size:11px;line-height:1.4;box-shadow:0 6px 18px #000a;white-space:normal}.cc-ab:hover .cc-tip,.cc-ab:focus .cc-tip{display:block}.cc-hw .cc-hero{height:auto}.cc-insp{background:#0d0712;border:1px solid #2a1838;border-top:0;border-radius:0 0 10px 10px;padding:4px 8px 8px}.cc-insp select{width:100%;margin-top:3px;background:#120a18;color:#e8dff5;border:1px solid #3a2850;border-radius:6px;font-size:11px;padding:3px}.cc-insp select:disabled{opacity:.45}.cc-ibx{font-size:10.5px;color:#b8aecb;margin-top:4px;line-height:1.35}
.cc-hero[aria-pressed=true]{border-color:#a6ff2e;box-shadow:0 0 0 2px #a6ff2e44}
.cc-hero .cc-por{width:64px;height:64px;float:left;margin-right:6px}
.cc-hero .cc-mach{float:left;clear:left;margin:2px 6px 2px 0;width:64px;box-sizing:border-box;text-align:center;font-size:9px;font-weight:700;color:#d6dde6;background:rgba(40,46,56,.88);border:1px solid #9aa4b0;border-radius:6px;padding:0 2px;line-height:13px;pointer-events:auto;z-index:2}
.cc-hero .nm{font-weight:700;font-size:13px}.cc-hero .dk{font-size:11px;color:#b8aecb}.cc-hero .lv{font-family:var(--px,monospace);font-size:9px;color:#ffd23f;margin-top:4px}
.cc-hero .ord{position:absolute;top:6px;right:8px;font-family:var(--px,monospace);font-size:12px;color:#a6ff2e}
.cc-st6{clear:both;display:grid;grid-template-columns:repeat(3,1fr);gap:2px;font-size:10px;padding-top:6px;color:#d8cce8}.cc-st6 span{background:#2a1a3a;border-radius:3px;padding:1px 5px;display:flex;justify-content:space-between;align-items:baseline;white-space:nowrap;font-variant-numeric:tabular-nums}   /* 0.12.603 (Kyle): 3 columns x 2 rows so every stat (even 100+) sits next to its label */.cc-st6 b{color:#c890ff;font-weight:600}.cc-grd{font-size:9px;color:#a89cbb;padding-top:3px;line-height:1.35}
.cc-stat{clear:both;display:grid;grid-template-columns:28px 1fr;gap:2px 6px;font-size:10px;padding-top:6px;color:#b8aecb}.cc-stat i{display:block;height:5px;margin-top:3px;background:#3a2450;border-radius:3px}.cc-stat i b{display:block;height:100%;border-radius:3px;background:#ff8a1f}.cc-stat3{grid-template-columns:44px 1fr 14px;align-items:center;gap:3px 6px}.cc-stat3 span{font-size:9px;white-space:nowrap;cursor:help}.cc-stat3 em{font-style:normal;font-size:10px;font-weight:700;color:#f2ecff;text-align:right}.cc-stat .cc-pips{display:grid;grid-template-columns:repeat(10,1fr);gap:2px;height:7px;margin:0;background:none}.cc-stat .cc-pips b{height:7px;border-radius:1px;background:#2a1c3a}
.cc-load{display:grid;gap:8px}
.cc-lh{display:flex;gap:8px;align-items:flex-start}
#cc .cc-pow{font-size:12px;font-weight:800;color:#ffd23f;white-space:nowrap}#cc .cc-tpow{margin:4px 0 8px;font-size:14px;color:#e8dff5}#cc .cc-tpow b{color:#ffd23f;font-size:19px;margin-left:4px}
.sea{max-width:980px;margin:0 auto;color:#dff6f2}.sea-top{position:sticky;top:0;z-index:6;padding:10px 12px;background:linear-gradient(180deg,#07202a 70%,#07202ae6);border-bottom:2px solid #1ea89c}.sea-top h2{margin:0;font:400 22px 'Press Start 2P','Courier New',monospace;color:#3af0d0;letter-spacing:1px}
.sea-pts{font-size:15px}.sea-pts b{font-size:24px;color:#ffd23f}.sea-lane{margin:14px 10px 0;padding:8px 8px 12px;border-radius:12px;background:rgba(10,34,44,.75);border:1px solid #1b4a54}.sea-lane h3{margin:0 0 8px;font-size:15px}
.sea-row{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;position:relative}.sea-row:before{content:'';position:absolute;left:6%;right:6%;top:44px;height:4px;background:repeating-linear-gradient(90deg,#1b5a62 0 10px,transparent 10px 16px)}
.sea-it{position:relative;min-width:0;padding:8px 5px 7px;border-radius:11px;border:2px solid #24505a;background:linear-gradient(170deg,#12333f,#0a1a24);color:#dff6f2;text-align:center;cursor:pointer;font:600 11.5px/1.25 inherit}.sea-it.on{outline:3px solid #fff}.sea-it.can{border-color:#ffd23f;box-shadow:0 0 14px #ffd23f66}.sea-it.own{border-color:#3af0d0;background:linear-gradient(170deg,#125a58,#0a2c34)}
.sea-it .nm{display:block;min-height:2.5em;margin-top:4px}.sea-bar{height:7px;border-radius:4px;background:#061016;overflow:hidden;margin:5px 2px 3px}.sea-bar i{display:block;height:100%;background:linear-gradient(90deg,#1ea89c,#3af0d0)}.sea-det{position:sticky;bottom:0;z-index:6;margin-top:14px;padding:10px 12px;background:#07161ef5;border-top:2px solid #1ea89c}
@media(max-width:560px){.sea-row{gap:6px}.sea-it{font-size:10px;padding:6px 2px}.sea-top h2{font-size:15px}.sea-lane{margin:10px 6px 0;padding:6px 5px 8px}}
.cc-chips{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}
.cc-chip{font-size:11px;padding:3px 6px;border-radius:6px;background:#1e1228;border:1px solid #3a2450}
.cc-chip.it{border-style:dashed}
.cc-chipw{display:inline-flex;gap:2px;align-items:center}.cc-mini{font-size:11px;padding:3px 7px;border-radius:6px;background:linear-gradient(#3a1c44,#24102c);border:1px solid #6a2a8a;border-bottom-width:3px;cursor:pointer;transition:transform .06s,filter .1s,border-width .06s}.cc-mini:not(:disabled):hover{filter:brightness(1.25);border-color:#a66ad0}.cc-mini:not(:disabled):active{transform:translateY(2px);border-bottom-width:1px;filter:brightness(1.5)}.cc-btn:not(:disabled):active{transform:translateY(2px) scale(.98);filter:brightness(1.3)}
#cc-toast{position:fixed;left:50%;bottom:16%;transform:translateX(-50%);z-index:9999;background:#1a0f22;border:2px solid #a6ff2e;color:#eaffd0;padding:8px 16px;border-radius:10px;font-weight:700;box-shadow:0 0 18px #a6ff2e66;pointer-events:none;animation:ccToast 1.3s ease forwards}@keyframes ccToast{0%{opacity:0;transform:translate(-50%,10px) scale(.9)}12%{opacity:1;transform:translate(-50%,0) scale(1.05)}25%{transform:translate(-50%,0) scale(1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-14px)}}.cc-mini:disabled{opacity:.35;filter:grayscale(1);cursor:not-allowed}.cc-slotrow{margin-top:5px}.cc-chip b{font-weight:600}
.cc-offers{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}
.cc-offer{background:#120a18;border:2px solid var(--rc);border-radius:12px;padding:10px;text-align:left;display:flex;flex-direction:column;gap:4px}
.cc-offer .rar{font-family:var(--px,monospace);font-size:9px;color:var(--rc)}
.cc-offer .kind{font-size:11px;color:#b8aecb;text-transform:uppercase;letter-spacing:.6px}
.cc-offer .cn{font-weight:700;font-size:14px}.cc-offer .tx{font-size:12px;color:#d8d0e6}
.cc-offer .who{display:flex;gap:6px;align-items:center;font-size:11px;color:#b8aecb}.cc-offer .who .cc-por{width:28px;height:28px;object-fit:cover;object-position:center top}
.cc-stars{color:#ffd23f;font-size:11px;letter-spacing:1px}
.cc-asc{color:#ffb020;font-family:var(--gothic,serif);font-size:16px}
.cc-lb{width:100%;border-collapse:collapse;font-size:12px}.cc-lb td,.cc-lb th{padding:5px 6px;border-bottom:1px solid #2a1838;text-align:left}.cc-lb th{color:#b8aecb;font-weight:500}
.cc-banner{position:absolute;left:0;right:0;top:38%;text-align:center;font-family:var(--px,monospace);font-size:18px;color:#ffd23f;text-shadow:0 2px 0 #000,0 0 12px #000;pointer-events:none;transition:opacity .4s}
.cc-hud.tall{grid-template-columns:1fr!important}.cc-hud.tall .cc-hc .cc-por{width:44px;height:44px}.cc-hud.tall .n{font-size:13px}
#cc .cc-hud{display:none!important}
#cc .cc-campbar .cc-tent{background:linear-gradient(160deg,#5e4a8e,#3e2e66);box-shadow:inset 0 0 0 1px #b8a0ff33;flex:1 1 0;min-width:0;justify-content:center}   /* 0.12.745: lavender, and they share the row so none get cut off */
#cc .cc-campwrap{background:#1a1024;border:1px solid #3a2a52;border-radius:12px;padding:6px 8px 2px;margin:2px 0 6px}   /* 0.12.744 (Kyle): a little purple backdrop behind the camp buttons */
#cc .cc-main:has(> .cc-panel:not([hidden])) .cc-uf{display:none}   /* 0.12.747 (Kyle): the life bars only show during a stage, never over camp or menus */
#cc .cc-uf{display:flex;flex-direction:column;gap:4px;position:absolute;left:1.6%;top:9%;z-index:3;pointer-events:auto}   /* 0.12.204 (Kyle): life bars top-left over the sky, for every screen */
#cc.land .cc-uf{top:calc(9% + 20px)}
#cc .cc-pvp{position:absolute;right:2%;top:2px;z-index:4;width:min(66%,440px);background:rgba(10,6,16,.72);border:1px solid #5a4a6a;border-radius:8px;padding:3px 7px 4px;font:700 12px 'Courier New',monospace;color:#e8dff5;text-align:center}
#cc .cc-pvp .rw{display:flex;align-items:center;justify-content:space-between;gap:6px;white-space:nowrap}#cc .cc-pvp .a{color:#7dff6a;font-size:17px}#cc .cc-pvp .b{color:#ff6a5a;font-size:17px}#cc .cc-pvp .m{font-size:10.5px;opacity:.9;overflow:hidden;text-overflow:ellipsis}
#cc .cc-pvp .t{display:inline-block;margin:3px 10px 0 0;font-size:11.5px;color:#ffe9a8;vertical-align:middle}#cc .cc-pvp .t.soon{color:#ff8a3a}#cc .cc-pvp .t.on{color:#1a0a04;background:linear-gradient(90deg,#ffd23f,#ff8a3a);padding:2px 8px;border-radius:6px;animation:ccTentPulse 1.6s ease-in-out infinite}
#cc .cc-pvp canvas{width:100%;height:26px;display:block}#cc .cc-pvp button{padding:2px 7px;font-size:10px;min-height:0;border-color:#6a5a7a}
#cc .cc-main:has(> .cc-panel:not([hidden])) .cc-pvp{display:none}
#cc .pv2{max-width:640px;margin:0 auto;color:#e6e1ee;font:400 14px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif}#cc .pv2-top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:12px;border-bottom:1px solid #2b2435}
#cc .pv2 h2{margin:0;font:600 22px/1.2 inherit;font-family:inherit;font-size:22px;font-weight:600;color:#f3f0f8}#cc .pv2 h3{display:flex;justify-content:space-between;margin:18px 0 8px;font-family:inherit;font-size:13px;font-weight:600;color:#a79fb6}#cc .pv2 h3 u{text-decoration:none;font-weight:500}
#cc .pv2 button{font-family:inherit;cursor:pointer;touch-action:manipulation}#cc .pv2 button:focus-visible{outline:2px solid #a78bda;outline-offset:2px}
#cc .pv2-sea{display:flex;align-items:center;gap:8px;min-height:40px;padding:0 4px;background:none;border:0;color:#a9d8d0;font-size:13px}#cc .pv2-sea b{color:#f3f0f8;font-weight:600}#cc .pv2-sea i{font-style:normal;color:#7d748c;font-size:18px}
#cc .pv2-g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}#cc .pv2-g3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
#cc .pv2-c{display:flex;flex-direction:column;gap:2px;text-align:left;padding:11px 13px;min-height:62px;background:#120d18;border:1px solid #2b2435;border-radius:6px;color:#a79fb6;font-size:13px;line-height:1.35}#cc .pv2-c b{font-size:15px;font-weight:600;color:#d8d2e2}#cc .pv2-c em{font-style:normal;color:#8fc4bb}
#cc .pv2-c:hover{border-color:#453a55}#cc .pv2-c[aria-pressed=true]{background:#1f1730;border-color:#8f73c4}#cc .pv2-c[aria-pressed=true] b{color:#fff}
#cc .pv2-d{margin-top:12px;color:#a79fb6;font-size:13px}#cc .pv2-d p{margin:0 0 5px}
#cc .pv2-t{border-top:1px solid #2b2435}#cc .pv2-t div{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #2b2435}#cc .pv2-t b{font-weight:500}#cc .pv2-t span{color:#a79fb6;font-size:13px;white-space:nowrap}
#cc .pv2-b{display:flex;gap:8px;margin-top:18px}#cc .pv2-go{min-height:44px;padding:0 34px;border:0;border-radius:6px;background:#7f5fc0;color:#fff;font-size:15px;font-weight:600}#cc .pv2-go:hover{background:#8d6dcd}#cc .pv2-x{min-height:44px;padding:0 16px;border:1px solid #2b2435;border-radius:6px;background:none;color:#c9c2d6;font-size:14px}
@media (max-width:460px){#cc .pv2-go{flex:1}#cc .pv2-c{padding:10px}}
#cc .pv-card{display:block;width:100%;text-align:left;margin:6px 0;padding:10px 12px;font-size:13px;line-height:1.4}#cc .pv-card.go{outline:2px solid #a6ff2e}
#cc .uf{display:block;width:clamp(104px,19cqw,170px);cursor:help;text-shadow:0 1px 0 #000,1px 0 0 #000,-1px 0 0 #000,0 -1px 0 #000}
#cc .uf .cc-por{display:none}
#cc .uf .ufn{font:700 clamp(9px,1.25cqw,12px)/1.15 system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#cc .uf .ufn span.lv{color:#ffd23f;font-weight:600}
#cc .uf .ufs{font-weight:600;font-size:.9em;margin-left:4px}
#cc .uf .ufh{height:clamp(4px,.55cqw,7px);background:rgba(30,10,20,.8);border:1px solid rgba(0,0,0,.7);border-radius:2px;margin-top:2px;overflow:hidden}
#cc .uf .ufe{height:2px;background:rgba(16,26,42,.8);margin-top:1px;overflow:hidden;border-radius:1px}
#cc .uf .ufh i,#cc .uf .ufe i{display:block;height:100%;width:100%}#cc .uf .ufe i{background:#3fb6ff}
#cc .uf.dead{opacity:.5;filter:grayscale(1)}
#cc.land .cc-info{position:absolute;top:0;left:0;z-index:2;background:rgba(7,4,10,.6);padding:3px 8px}
#cc.land .cc-hud{position:absolute;bottom:0;left:0;z-index:2;background:rgba(7,4,10,.55);grid-auto-flow:column;padding:3px 6px}
#cc.land .cc-hc{padding:1px 4px;border-width:1px}
#crawl-strip{position:relative;margin:10px 0 0;border:2px solid #2a1838;border-radius:10px;overflow:hidden;height:clamp(70px,11cqw,118px);background:#07040a;cursor:pointer}
#crawl-strip canvas{width:100%;height:100%;display:block;image-rendering:pixelated;image-rendering:crisp-edges}
#crawl-strip .cs-play{position:absolute;left:10px;top:8px;font-family:var(--px,monospace);font-size:11px;color:#a6ff2e;background:rgba(7,4,10,.78);border:2px solid #a6ff2e;border-radius:8px;padding:7px 10px;cursor:pointer}
#crawl-strip .cs-top{position:absolute;right:10px;top:10px;font-size:11px;color:#e9e3f2;background:rgba(7,4,10,.7);padding:3px 7px;border-radius:6px;max-width:55%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media (max-width:520px){#crawl-strip .cs-play{font-size:9px;padding:5px 7px}#crawl-strip .cs-top{font-size:10px;top:auto;bottom:6px}}
`;

// ---------------------------------------------------------------- state
const CC={data:Save.load(),player:null,unlocked:{},slotIdx:-1,game:null,speed:1,paused:false,raf:0};
const PL=()=>{const p=CC.data.players[CC.player]=CC.data.players[CC.player]||{pin:null,slots:[null,null,null,null,null]};while(p.slots.length<5)p.slots.push(null);return p;};   /* 0.12.86 (Kyle): 5 save files, no PIN */
const SLOT=()=>PL().slots[CC.slotIdx];
function persist(){Save.write(CC.data);updateStripTop();}
function migrate(slot,player){migrateSlot(slot,player);}
function bestOf(player){const p=CC.data.players[player];let b={score:0,stage:0,prestige:0};if(!p)return b;
  for(const s of p.slots)if(s&&(s.best.prestige*100+s.best.stage>b.prestige*100+b.stage||(s.best.score>b.score&&s.best.stage>=b.stage)))b=Object.assign({},s.best);
  for(const s of p.slots)if(s)b.score=Math.max(b.score,s.best.score);return b;}

// ---------------------------------------------------------------- overlay shell
let root,cv,ctx,panel,hud,info,bossEl,banner;
function build(){
  if(root)return;if(!document.getElementById('cc-style')){const st=document.createElement('style');st.id='cc-style';st.textContent=CSS;document.head.appendChild(st);}
  root=document.createElement('div');root.id='cc';root.hidden=true;root.setAttribute('role','dialog');root.setAttribute('aria-label','Crypt Crawl');
  root.innerHTML=`<div class="cc-top"><span class="t">⚰️ CRYPT CRAWL <span style="color:#6a5a7a;font-size:8px">v0.12.975</span></span>${VOLHTML}
    <button class="cc-ib" data-a="restart" title="Restart this stage from its save point" hidden>↺</button><button class="cc-ib" data-a="pause" title="Pause">⏸</button><button class="cc-ib" data-a="speed" title="Game speed">1×</button><button class="cc-ib" data-a="con" title="Construction" hidden>🪚</button>
    <button class="cc-ib" data-a="brain" title="Show what every unit is thinking">🧠</button><button class="cc-ib" data-a="zoom" title="Zoom (Auto: closer camera on phones)">🔍</button><button class="cc-ib" data-a="side" title="Turn sideways (phones held upright)">⟳</button><button class="cc-ib" data-a="fs" title="Full screen">⛶</button><button class="cc-ib" data-a="close" title="Close">✕</button></div>
    <div class="cc-main"><div class="cc-info"></div><div class="cc-cvw"><div class="cc-uf"></div><canvas id="cc-cv" width="${384*RES*GQ}" height="${216*RES*GQ}"></canvas></div><div class="cc-boss"></div><div class="cc-banner"></div><div class="cc-hud"></div><div class="cc-panel"></div></div>`;
  document.body.appendChild(root);{const st=document.createElement('style');st.textContent=CAMPCSS+RIVALCSS;document.head.appendChild(st);}setCB(CBM);volInit();
  cv=$('#cc-cv',root);ctx=cv.getContext('2d');cv.addEventListener('pointerdown',radioClick);panel=$('.cc-panel',root);hud=$('.cc-hud',root);info=$('.cc-info',root);bossEl=$('.cc-boss',root);banner=$('.cc-banner',root);
  root.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
    if(a==='close')closeCrawl();
    if(a==='restart'&&CC.game){if(!confirmInline(b,'↺?'))return;CC.game=null;cancelAnimationFrame(CC.raf);persist();beginStage();}
    if(a==='pause'){CC.paused=!CC.paused;b.textContent=CC.paused?'▶':'⏸';}
    if(a==='speed'){CC.speed=CC.speed%4+1;   /* 0.12.739 (Kyle): 1×, 2×, 3× and now 4× */b.textContent=CC.speed+'×';}
    if(a==='brain'){CC.brain=!CC.brain;b.classList.toggle('on',CC.brain);b.style.outline=CC.brain?'2px solid #b6ff00':'';}
    if(a==='music'){musicMuted=!musicMuted;b.textContent=musicMuted?'🎵̸':'🎵';b.style.opacity=musicMuted?.5:1;try{localStorage.setItem('podrundown-crawl-music-mute',musicMuted?'1':'0');}catch(_){}musicStart();}
    if(a==='track'){const T=musicNext();b.title=`Next track (now: ${T.name})`;flash('♫ '+T.name+' · '+T.info+' · '+T.by,2400);}
    if(a==='opts'){showOptions();return;}
    if(a==='con'){const S0=SLOT();if(S0&&S0.run&&!CC.game){campBench=campBench==='con'?null:'con';showCamp();}return;}   /* 0.12.742 (Kyle): the saw opens Construction from the top bar too */
    if(a==='mute'){muted=!muted;b.textContent=muted?'🔇':'🔊';try{localStorage.setItem('podrundown-crawl-mute',muted?'1':'0');}catch(_){}}
    if(a==='fs'){if(window.PodSideways)PodSideways.goBig(root);setTimeout(layout,120);}
    if(a==='zoom'){const L=[0,1,1.5,2];CAMZ=L[(L.indexOf(CAMZ)+1)%L.length];try{localStorage.setItem('cc-zoom',String(CAMZ));}catch(e){}b.title='Zoom: '+(CAMZ?CAMZ+'×':'Auto');b.textContent=CAMZ?CAMZ+'×':'🔍';layout();}
    if(a==='side'){flipPref(root.classList.contains('rot-side')?'0':'1');flipFit();setTimeout(layout,60);}});
  {const vs=null;if(vs)vs.oninput=()=>{musicVol=vs.value/100;try{localStorage.setItem('podrundown-crawl-music-vol',musicVol);}catch(_){}if(BGM)BGM.volume=musicVol;if(musicVol>0&&!musicMuted)musicStart();else if(BGM)BGM.pause();};}
  document.addEventListener('keydown',e=>{if(root.hidden)return;if(e.key==='Escape'&&!document.fullscreenElement)closeCrawl();if(e.key===' '&&CC.game){e.preventDefault();CC.paused=!CC.paused;}});
  window.addEventListener('resize',()=>{if(root&&!root.hidden)flipFit();layout();});root.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-flip]');if(!b)return;flipPref(root.classList.contains('rot-side')?'0':'1');flipFit();setTimeout(layout,60);if(SLOT()&&SLOT().run)showCamp();});window.addEventListener('scroll',()=>{if(root&&!root.hidden&&CC.lockY!=null&&(window.scrollY||window.scrollX))window.scrollTo(0,0);},{passive:true});document.addEventListener('fullscreenchange',()=>setTimeout(layout,60));
}
/* 0.12.56 (Kyle): phones get a closer camera. The fight happens in the bottom fifth of the picture, so on a phone we
   blow the picture up and crop: sideways phones fill the width and lose some sky; upright phones zoom 2x and the camera follows the party.
   Desktop is unchanged (Auto = whole field). The 🔍 button cycles Auto / 1x / 1.5x / 2x. */
let CAMZ=(()=>{try{return +(localStorage.getItem('cc-zoom')||0)||0;}catch(e){return 0;}})(),CAM={sc:1,vw:0,vh:0,cw:0,ch:0,on:false,x:null};
const handset=()=>!!(window.PodSideways&&PodSideways.isPhone())||!!(root&&root.classList.contains('rot-side'));
/* 0.12.417 (Kyle): a Flip switch that works on any phone. '1' = always sideways, '0' = never, unset = the old automatic check */
const flipPref=v=>{try{if(v!=null)localStorage.setItem('cc-flip',v);return localStorage.getItem('cc-flip');}catch(e){return null;}};
function flipFit(){if(!root)return;const f=flipPref();if(f==='1')root.classList.add('rot-side');else if(f==='0')root.classList.remove('rot-side');else if(window.PodSideways)PodSideways.fitSideways(root);}
const ovHost=()=>root&&root.classList.contains('rot-side')?root:document.body;   /* pop-up screens go inside the turned game */
function layout(){if(!root||root.hidden)return;root.classList.toggle('phone',handset());const main=$('.cc-main',root);const W=main.clientWidth,H=main.clientHeight;const wrap=$('.cc-cvw',root);
  const land=W>H*1.25&&H<620;root.classList.toggle('land',land);
  hud.classList.toggle('tall',!land&&H>W*1.2);
  const reserved=land?0:(info.offsetHeight+hud.offsetHeight+4);const avH=Math.max(120,H-reserved);let w=Math.min(W,avH*16/9);
  const k=Math.floor(w/384);if(k>=2&&k*384>=w*.82)w=k*384;
  let z=CAMZ||(handset()?(land?'fill':2):1);
  let cw=w,ch=w*9/16,vw=w,vh=ch;
  if(z==='fill'){cw=W;ch=W*9/16;vw=W;vh=Math.min(ch,avH);}
  else if(z>1){cw=w*z;ch=cw*9/16;vw=Math.min(W,cw);vh=Math.min(avH,ch);}
  cw=Math.floor(cw);ch=Math.floor(ch);vw=Math.floor(vw);vh=Math.floor(vh);
  CAM.on=cw>vw+1||ch>vh+1;CAM.sc=cw/384;CAM.vw=vw;CAM.vh=vh;CAM.cw=cw;CAM.ch=ch;if(!CAM.on)CAM.x=null;
  wrap.classList.toggle('cam',CAM.on);wrap.style.width=vw+'px';wrap.style.height=vh+'px';
  cv.style.width=cw+'px';cv.style.height=ch+'px';panCam();
  bossEl.style.top=(wrap.offsetTop+vh*.06)+'px';banner.style.top=(wrap.offsetTop+vh*.38)+'px';}
/* keep the party (and a bit of what's ahead of them) in view; always keep the ground at the bottom */
function panCam(){if(!CAM.on){cv.style.left='0px';cv.style.top='0px';return;}const g=CC.game;const sc=CAM.sc;
  let fx=192;if(g&&g.heroes){const al=g.heroes.filter(h=>h.alive);if(al.length){const xs=al.map(h=>h.x);fx=g.pvp?192:(Math.min(...xs)+Math.max(...xs))/2+55;}}
  CAM.x=CAM.x==null?fx:CAM.x+(fx-CAM.x)*.08;
  const L=Math.max(CAM.vw-CAM.cw,Math.min(0,CAM.vw/2-CAM.x*sc)),T=CAM.vh-CAM.ch;
  cv.style.left=Math.round(L)+'px';cv.style.top=Math.round(T)+'px';}
/* 0.12.376 (Kyle): while the game is open the site page underneath is pinned in place, so taps, buttons and re-drawn screens can never
   scroll it; closing the game puts the page back exactly where it was. Only the person scrolls the site. */
function lockPage(){if(CC.lockY!=null)return;CC.lockY=window.scrollY;CC.lockX=window.scrollX;const b=document.body.style;CC.lockSt={position:b.position,top:b.top,left:b.left,right:b.right,width:b.width,overflow:b.overflow};
  Object.assign(b,{position:'fixed',top:-CC.lockY+'px',left:-CC.lockX+'px',right:'0',width:'100%',overflow:'hidden'});document.documentElement.style.overscrollBehavior='none';}
function unlockPage(){if(CC.lockY==null)return;Object.assign(document.body.style,CC.lockSt||{});document.documentElement.style.overscrollBehavior='';const y=CC.lockY,x=CC.lockX;CC.lockY=null;window.scrollTo(x,y);}
function openCrawl(){build();root.hidden=false;musicStart();lockPage();stopStrip();flipFit();CC.data=Save.load();for(const p in CC.data.players)for(const s of CC.data.players[p].slots||[])if(s)migrateSlot(s,p);Save.write(CC.data);showWho();layout();}
function closeCrawl(){musicStop();if(CC.game&&!CC.game.over)quitToCamp(true);CC.game=null;cancelAnimationFrame(CC.raf);root.hidden=true;unlockPage();try{if(document.fullscreenElement)document.exitFullscreen();}catch(e){}startStrip();}
function showPanel(html){html=cbHtml(html);if(root)root.classList.toggle('kid',!!(kidOn()));CC.kidPick=false;installTips();{const w=document.getElementById('cc-benchwin');if(w)w.remove();}const wy=window.scrollY,wx=window.scrollX,key=html.replace(/\d+(\.\d+)?/g,'#').slice(0,200),same=!panel.hidden&&panel._k===key,pt=panel.scrollTop,pl=panel.scrollLeft;panel._k=key;
  /* 0.12.376 (Kyle): pressing a button that redraws the same screen keeps every scroll where you left it (the panel AND any scrolling box
     inside it, like the talent trees); changing numbers no longer count as a new screen. Only a different screen starts at the top. */
  const inner=same?[...panel.querySelectorAll('div')].map((d,i)=>[i,d.scrollTop,d.scrollLeft]).filter(r=>r[1]||r[2]):[];
  panel.hidden=false;const rb=root.querySelector('[data-a=restart]');if(rb)rb.hidden=true;{const cb=root.querySelector('[data-a=con]');if(cb){const S0=SLOT();cb.hidden=!(S0&&S0.run&&!CC.game);}}panel.innerHTML=`<div class="cc-wrap">${html}</div>`;panel.scrollTop=same?pt:0;panel.scrollLeft=same?pl:0;{const T=same?pt:0,Lf=same?pl:0,keep=()=>{if(Math.abs(panel.scrollTop-T)>1)panel.scrollTop=T;if(Math.abs(panel.scrollLeft-Lf)>1)panel.scrollLeft=Lf;};requestAnimationFrame(()=>{keep();requestAnimationFrame(keep);});}   /* 0.12.378: the browser's own scroll-anchoring can't shove it afterwards either */
  if(inner.length){const D=panel.querySelectorAll('div');for(const [i,t,l] of inner)if(D[i]){D[i].scrollTop=t;D[i].scrollLeft=l;}}if(CC.lockY==null){window.scrollTo(wx,wy);requestAnimationFrame(()=>{if(Math.abs(window.scrollY-wy)>2)window.scrollTo(wx,wy);});}   // 0.12.80: re-rendering a screen (feeding, buttons) no longer jumps the page scroll
  hud.innerHTML='';info.innerHTML='';bossEl.textContent='';drawIdle();return panel;}
function drawIdle(){const g=CC.idle||(CC.idle=demoGame(384));ctx.imageSmoothingEnabled=false;if(IMG.complete&&BGI.complete)drawGame(ctx,g,384,0);}
// ---------------------------------------------------------------- screens
/* 0.12.330 (Kyle): no player names on the first screen (people who aren't in the pod got confused). One profile per device: a New game button
   that goes straight to the 5 save files, plus this device's best runs. Older saves made under a name are kept: the profile is whichever
   name on this device has the most progress (Kyle's own saves stay where they are). */
function devProfile(){const ps=Object.keys(OWNERS);let best=ps[0],bs=-1;for(const p of ps){const b=bestOf(p),v=(b.prestige||0)*1000+(b.stage||0)*10+((CC.data.players[p]&&CC.data.players[p].slots||[]).some(Boolean)?1:0);if(v>bs){bs=v;best=p;}}return best;}
function showWho(){const p=devProfile();CC.player=p;CC.unlocked[p]=1;const slots=((CC.data.players[p]||{}).slots||[]).map((s,i)=>s&&{i,s}).filter(Boolean);
  const P=showPanel(`<div class="cc-h">⚰️ CRYPT CRAWL</div><p class="cc-sub">Your heroes march through the dead lands on their own. You pick the team, the upgrades and when to push on. Fall and you keep your heroes and gear, so you can always grind your way past a tough stage.</p>
  <div class="cc-row" style="margin:14px 0"><button class="cc-btn go" data-go style="font-size:16px;padding:12px 26px">▶ NEW GAME / CONTINUE</button></div>
  <div class="cc-h" style="margin-top:18px;font-size:12px">🏆 YOUR RUNS</div>
  ${slots.length?`<table class="cc-lb"><tr><th>Save</th><th>Furthest</th><th>Best score</th><th>Now</th></tr>${slots.map(({i,s})=>`<tr><td>Save ${i+1}</td><td>${s.best&&s.best.stage?`Stage ${Math.min(s.best.stage,CFG.maxStage)}${s.best.prestige?' · ★'+s.best.prestige:''}`:'—'}</td><td>${s.best&&s.best.score?fmt(s.best.score):'—'}</td><td>${s.run?`Stage ${s.run.stage} · ${fmt(s.run.score||0)}`:'—'}</td></tr>`).join('')}</table>`:'<p class="cc-sub">No runs yet.</p>'}
  <details style="margin-top:14px"><summary class="cc-sub" style="cursor:pointer">How it works</summary><p class="cc-sub">There are 5 save files on this device. Hero levels, gold and items stay with the save, and nothing is lost when the party falls. Lower-level heroes earn catch-up XP. Between stages you camp: spend level-ups, then press Begin. Beat stage ${CFG.maxStage} to Prestige and loop with tougher monsters.</p></details>`);
  P.querySelector('[data-go]').onclick=()=>showSlots();
}
function showPin(){
  const p=PL();const setting=!p.pin;let entry='',first=null;
  const draw=()=>{const P=showPanel(`<div class="cc-h">${OWNERS[CC.player]} ${CC.player.toUpperCase()}</div><p class="cc-sub">${setting?(first?'Type it again to confirm.':'Pick a 4-digit PIN. It keeps your saves yours.'):'Enter your PIN.'}</p>
    <div class="cc-dots">${[0,1,2,3].map(i=>`<i class="${i<entry.length?'on':''}"></i>`).join('')}</div>
    <div class="cc-pin">${[1,2,3,4,5,6,7,8,9,'⌫',0,'↩'].map(k=>`<button data-k="${k}">${k}</button>`).join('')}</div>
    <p class="cc-sub" style="text-align:center">PINs are saved on this device only. Forgot yours? Kyle can reset it from his saves screen.</p>`);
    P.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>key(b.dataset.k));};
  const bad=()=>{const d=$('.cc-dots',panel);d.classList.remove('bad');void d.offsetWidth;d.classList.add('bad');};
  const key=k=>{if(k==='↩')return showWho();if(k==='⌫'){entry=entry.slice(0,-1);return draw();}if(entry.length<4)entry+=k;draw();
    if(entry.length===4)setTimeout(()=>{if(setting){if(!first){first=entry;entry='';draw();}else if(first===entry){p.pin=Save.pinHash(CC.player,entry);persist();CC.unlocked[CC.player]=1;showSlots();}else{first=null;entry='';draw();bad();}}
      else if(Save.pinHash(CC.player,entry)===p.pin){CC.unlocked[CC.player]=1;showSlots();}else{entry='';draw();bad();}},120);};
  draw();
}
function showSlots(){
  const p=PL();
  const P=showPanel(`<div class="cc-h">💾 SAVES</div><p class="cc-sub">Five separate games. Try different hero combos in each.</p>
  <div class="cc-load">${p.slots.map((s,i)=>{if(!s)return `<div class="cc-card"><b>Save ${i+1}</b> · empty<div class="cc-row" style="margin-top:8px"><button class="cc-btn go" data-new="${i}">NEW SAVE</button></div></div>`;
    migrate(s,CC.player);if(!s.team&&s.run)s.team=s.run.team.slice();const top=Object.entries(s.heroes).sort((a,b)=>b[1].lvl-a[1].lvl).slice(0,4).map(([k,v])=>`${heroDef(k).icon} ${esc(heroDef(k).name)} <b>Lv ${v.lvl}</b>`).join(' · ');
    return `<div class="cc-card"><b>Save ${i+1}</b> · 💰 ${fmt(s.gold||0)} · best stage ${s.best.stage||0}${s.best.prestige?' ★'+s.best.prestige:''} · best score ${fmt(s.best.score)} · ${s.runs} runs
      ${s.run?`<div class="cc-sub" style="margin:0 0 6px">Run in progress: stage ${s.run.stage}${s.run.prestige?' ★'+s.run.prestige:''} with ${s.run.team.map(k=>esc(heroDef(k).name)).join(', ')}</div>`:''}
      <div class="cc-row">${s.run||(s.team&&s.team.length)?`<button class="cc-btn go" data-cont="${i}">CONTINUE</button>`:`<button class="cc-btn go" data-team="${i}">BEGIN</button>`}${s.run||(s.team&&s.team.length)||s.runs?`<button class="cc-btn warn" data-del="${i}">Delete</button>`:''}</div></div>`;}).join('')}</div>
  <div class="cc-row" style="margin-top:12px"><button class="cc-btn" data-back>← Players</button></div>`);
  P.querySelector('[data-back]').onclick=showWho;
  P.querySelectorAll('[data-reset]').forEach(b=>b.onclick=()=>{const who=b.dataset.reset;if(!confirmInline(b,`Reset ${who}'s PIN?`))return;CC.data.players[who].pin=null;delete CC.unlocked[who];persist();
    if(who==='Kyle'){CC.unlocked.Kyle=0;return showPin();}showSlots();});
  P.querySelectorAll('[data-new]').forEach(b=>b.onclick=()=>{p.slots[+b.dataset.new]=newSlot(CC.player);persist();CC.slotIdx=+b.dataset.new;showTeam();});
  P.querySelectorAll('[data-cont]').forEach(b=>b.onclick=()=>{const i=+b.dataset.cont,S=p.slots[i];CC.slotIdx=i;if(S.run)showCamp();else restartSameTeam(S,S.team);});   /* 0.12.171: Continue picks the run back up, or starts the next run with the save's team */
  P.querySelectorAll('[data-team]').forEach(b=>b.onclick=()=>{const i=+b.dataset.team,S=p.slots[i];CC.slotIdx=i;if(S.run)return;if(S.team&&S.team.length)restartSameTeam(S,S.team);else showTeam();});
  P.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{if(!confirmInline(b,'Delete forever?'))return;p.slots[+b.dataset.del]=null;persist();showSlots();});
}
function confirmInline(b,msg){if(b.dataset.armed)return true;b.dataset.armed=1;const t=b.textContent;b.textContent=msg+' Tap again';setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.textContent=t;}},2600);return false;}
/* 0.12.57 (Kyle): PWR and SPD used the old flat atk/aspd numbers, which are the same for every hero now that damage comes from dice.
   PWR is now his best basic attack's damage per second (dice, flat bonus, pellets, crit), SPD how many basic attacks he gets off per second.
   Both are scaled against the best in the roster so the bars spread out. */
function atkProfile(k){const C=CHAR[k]||{};let best={dps:0,rate:0};
  for(const [nm,A] of Object.entries(C)){if(!A||typeof A!=='object'||!Array.isArray(A.dice)||!(A.every>0))continue;
    const avg=(A.dice[0]*(A.dice[1]+1)/2+(A.flat||0))*(1+((A.pellets||1)-1)*.5);/* pellets spread wide: count about half of the extras as landing */const clip=A.clip||1,cyc=clip>1?((clip-1)*A.every+(A.reload||A.every))/clip:A.every;
    const dps=avg/cyc*(1+(C.crit||0)*((C.critMul||1.75)-1));const r=best.rate;if(dps>best.dps)best={dps,rate:r,nm,avg};best.rate=Math.max(best.rate,1/cyc);}
  return best;}
/* 0.12.293 (Kyle): hero card bars are now OFFENSE / DEFENSE / UTILITY, each rated 1-10 against the roster.
   How they were worked out: OFFENSE comes from simulated stages (average damage dealt per second, 16 heroes, mixed teams, stages 3 and 6),
   nudged by kit; DEFENSE from HP, armor, damage reduction, shields, self-heals and escapes; UTILITY from what the hero does for the team
   (heals and shields measured in the same sims, plus buffs, crowd control, summons and builds). Re-run the sim and update this table after big rebalances. */
const HERO_RATING={ryder:[8,6,4],meat:[6,8,5],pirate:[8,5,4],   /* 0.12.833 (Kyle): EARLY bars after the no-hidden-multiplier rebalance (level 10, stage 6, starting kit, 30 sims each). OFFENSE = early damage a second + a little per buff; DEFENSE = half kit, half sim + a little per taunt; UTILITY = 70% kit, 30% sim healing + a little per buff and per crowd control */
  gambler:[9,3,5],cheez:[5,4,5],chibi:[10,5,4],odessa:[8,4,6],jp:[5,4,5],edward:[3,5,5],soldier:[3,4,6],cultist:[6,4,3],archer:[10,6,5],falconer:[8,4,7],painter:[8,3,7],shoshi:[2,3,8],teeg:[9,4,3],seekyle:[4,4,6],flannel:[6,6,3],alchemist:[6,3,6],robot:[7,6,4],knight:[4,8,4],lumberjack:[8,5,3],bub:[7,5,4],broodbot:[4,5,4],eng:[3,4,6],druid:[6,3,10]};   /* 0.12.499 (Kyle) re-rated after the bottom-8 buff / top-4 nerf: OFFENSE from solo sims, DEFENSE from HP and armor, UTILITY from cooldowns (0.12.496 numbers before that) */
const HERO_RATING_LATE={ryder:[8,6,5],meat:[7,8,5],pirate:[8,5,4],gambler:[10,4,6],cheez:[9,5,5],chibi:[9,5,5],odessa:[9,4,7],jp:[8,3,5],edward:[7,5,6],soldier:[7,5,7],cultist:[4,5,4],archer:[10,6,5],falconer:[9,5,7],painter:[8,3,8],shoshi:[5,4,8],teeg:[7,4,4],seekyle:[6,5,6],flannel:[6,6,4],alchemist:[8,3,6],robot:[4,5,4],knight:[3,9,4],lumberjack:[9,4,3],bub:[9,6,4],broodbot:[5,5,5],eng:[5,4,7],druid:[4,4,10]};   /* 0.12.831 (Kyle): END-GAME ratings, the average of 10 sims each at level 40 / stage 24, every sim a different random build (about 2/3 of the tree, random modules) and different random mid-tier gear themed to the hero; same scoring as the early bars, with module taunts/buffs/CC counted */
function heroRatings(k){const r=HERO_RATING[k]||[5,5,5],l=HERO_RATING_LATE[k]||r;return {o:r[0],d:r[1],u:r[2],lo:l[0],ld:l[1],lu:l[2]};}
function pipBar(n,col,late){let h='';const L=late==null?n:late;for(let i=0;i<10;i++){const st=i<n?`background:${col};box-shadow:0 0 4px ${col}${i>=L?',inset 0 -2px 0 rgba(0,0,0,.55)':''}`:i<L?`background:${col}44;outline:1px solid ${col}66;outline-offset:-1px`:'';h+=`<b style="${st}"></b>`;}return `<i class="cc-pips" title="${late!=null?`Early ${n}/10 · end game about ${late}/10 (dim boxes)`:''}">${h}</i>`;}   /* 0.12.830 (Kyle): dim boxes = where the hero ends up by end game; a dark notch = early pips he grows out of */
function statBars(k,lvl){const R=heroRatings(k),b=heroBase(k,lvl,3),P=atkProfile(k);
  return `<div class="cc-stat cc-stat3">
    <span title="Offense ${R.o}/10: how much damage he puts out (basic attack about ${P.dps.toFixed(1)} a second with ${P.nm||'basic'}, plus his damaging abilities).">⚔️ OFF</span>${pipBar(R.o,'#ff5a3a',R.lo)}<em>${R.o}</em>
    <span title="Defense ${R.d}/10: ${b.hp} HP${b.armorPts?`, ${b.armorPts} armor`:''}, plus damage reduction, shields, self-heals and escapes.">🛡️ DEF</span>${pipBar(R.d,'#4cb8ff',R.ld)}<em>${R.d}</em>
    <span title="Utility ${R.u}/10: what he does for the team: heals, shields, buffs, crowd control (stuns, roots, slows, fear), summons and builds.">✨ UTL</span>${pipBar(R.u,'#7dff5a',R.lu)}<em>${R.u}</em></div>`+stat6Row(k);}
/* 0.12.564 (Kyle) the six stats and how his attacks scale with them */
const STAT6_TIP={PRE:'Presence: +1% parry chance per 3 points; each point: zombies within 160px are a little more drawn to you, healing you give to others is 0.5% stronger, and melee heroes time their swing at a diving bat better: +1% chance (40% base, 80% max) to hit it instead of swinging too soon or too late',VIT:'Vitality, each point: +10 max HP, +0.25 HP a second, +0.75% healing received',END:'Endurance, each point: knockbacks, staggers and slows on you are 0.5% weaker and shorter. Every 3 points: armor works 1% better',STR:'Strength, each point: your staggers last 0.5% longer and your knockbacks push 0.5% harder. Every 3 points: +1 melee physical damage, +3% melee physical crit damage',DEX:'Dexterity, each point: +0.5% move and attack speed. Every 3 points: +1 ranged physical damage, +1% physical crit chance, +3% ranged physical crit damage, +1% parry chance. Every 5 points: +1 armor',FOC:'Focus, each point: +0.035 energy a second, 0.5% shorter cooldowns. Every 3 points: +0.5% chance to land, +2 accuracy',INT:'Wisdom, each point: +3 max energy. Every 3 points, magic only: +1 damage, +1% crit chance, +3% crit damage',SPI:'Faith, each point: +0.05 energy a second, +1.5% healing you give, +1.5% faster at helping a friend back up. Every 3 points: +3% chance to shrug off an ailment completely. Mind resist: 5% base, +0.25% a point (max 40%), the chance to shake off a Mind_Worm before it takes control',LCK:'Luck: Lucky Dice, more and better gear, extra gold and supplies, better search finds and herbs, safer trails and doors, fewer alarms, spotting traps and defusing them'};
const STAT_ORD=['VIT','STR','END','DEX','FOC','INT','SPI','LCK','PRE'];const SL=n=>STAT_LBL[n]||n;
/* 0.12.570 card helpers for v6 heroes */
function tree6Unlocks(k,L){if(TREE7[k]){const out=[];const q=quirkOf(L);if(q)out.push(['✦',INSP_PASSIVE[q][0]+' (perk)',INSP_PASSIVE[q][1]]);const kit=t7Kit(k,L);for(const id of kit){if(TREE7[k].start.includes(id))continue;const S=ROBOT_SKILL[id]||(((CHAR[k]||{}).abilities||[]).find(a=>a.id===id))||{name:id==='directive'?'Primary_Directive':id,icon:'🚀'};out.push([S.ult?'👑':S.passive?'✦':'⚔',S.name,String(lifeTok(ABIL_DESC[id],L)||'')]);}return out;}const out=[];{const q=quirkOf(L);if(q)out.push(['✦',INSP_PASSIVE[q][0]+' (quirk)',INSP_PASSIVE[q][1]]);}for(const v of ab6Picks(L))if(v.startsWith('n:')){const n=treeNode(k,v.slice(2));if(n)out.push([n.kind6==='act'?'⚔':'✦',n.name,treeTxt(k,n,1)]);}for(const [id,r] of Object.entries(L.tree||{})){if(!r)continue;const n=treeNode(k,id);if(!n)continue;const P=n.parts||[];
    if(P.some(p=>p.ult))out.push([n.kind6==='big'?'👑':'⭐',n.name,treeTxt(k,n,r)]);else if(P.some(p=>p.abil))out.push(['⚔',n.name,treeTxt(k,n,r)]);else if(n.kind6==='add'||n.kind6==='pas'||n.kind6==='cap')out.push(['✦',n.name,treeTxt(k,n,r)]);}
  return out;}
const STAT_HINT={VIT:[['+10 max HP','Added to his starting life: 5 for ranged and support heroes, 10 for melee, 15 for tanks']],END:[['knockbacks, staggers and slows on you are 0.5% weaker and shorter','Up to 75%']],DEX:[['+1% physical crit chance','Melee and ranged']],FOC:[['0.5% shorter cooldowns','Up to 50%, counting cooldown cuts from everything else'],['+0.5% chance to land','Less chance to miss']],INT:[['magic only','Melee or ranged magic']],SPI:[['+3% chance to shrug off an ailment completely','Up to 40%']]};
function statTipH(n){let t=esc(STAT6_TIP[n]);for(const [ph,h] of (STAT_HINT[n]||[])){const e=esc(ph);t=t.replace(e,`<span class="cs-hint" title="${esc(h)}">${e}</span>`);}return t;}
function stat6Chips(k,L){const SS=heroStats(k,L,null),B=SS.base,T6=SS.tot,C=CHAR[k]||{},D=heroDmgG(k);const r1=x=>Math.round(x*10)/10,r2=x=>Math.round(x*100)/100,pc=x=>r1(x*100)+'%';
  const BI={};STATS6.forEach((n,i)=>BI[n]=B[i]);const dl=n=>(T6[n]||0)-BI[n],d3=n=>Math.floor((T6[n]||0)/3)-Math.floor(BI[n]/3);   /* 0.12.777: his starting numbers already make room for his starting stats; every point from there adds what it says */
  const cr=C.crit||.05,cm=C.critMul||1.75;
  const T=n=>Math.max(0,T6[n]||0),T3=n=>Math.floor(T(n)/3);   /* 0.12.786 (Kyle): shows what his whole stat gives him, point for point */
  const W={VIT:`${LIFE_BASE[k]?`${LIFE_BASE[k]} starting life + ${10*T('VIT')} = ${LIFE_BASE[k]+10*T('VIT')} max HP`:`${10*T('VIT')} max HP`}, ${r2(.25*T('VIT'))} HP/s, +${r2(.75*T('VIT'))}% healing received`,
    END:`knockbacks, staggers and slows on you ${r2(Math.min(75,.5*T('END')))}% weaker, armor +${T3('END')}% better`,
    STR:`staggers and knockbacks +${r2(.5*T('STR'))}%, +${T3('STR')} melee physical damage, +${3*T3('STR')}% melee crit damage`,
    DEX:`+${r2(.5*T('DEX'))}% move and attack speed, +${T3('DEX')} ranged physical damage, +${T3('DEX')}% physical crit chance, +${3*T3('DEX')}% ranged crit damage, +${Math.max(0,Math.floor(T('DEX')/5)-Math.floor((BI.DEX||0)/5))} armor`,
    FOC:`+${r2(.035*T('FOC'))} energy/s, ${r2(.5*T('FOC'))}% shorter cooldowns, +${r2(.5*T3('FOC'))}% chance to land, +${2*T3('FOC')} accuracy`,
    INT:`+${3*T('INT')} max energy, +${T3('INT')} magic damage, +${T3('INT')}% magic crit chance, +${3*T3('INT')}% magic crit damage`,
    SPI:`+${r2(.05*T('SPI'))} energy/s, +${r2(1.5*T('SPI'))}% healing given, +${r2(1.5*T('SPI'))}% faster help-ups, ${r2(Math.min(40,3*T3('SPI')))}% ailment resist, ${r2(Math.min(40,5+.25*T('SPI')))}% mind resist`,
    LCK:`${r1((C.luck||0)+2.5*(T6.LCK-BI.LCK))} Luck`};
  if(L&&L._sheet){const r1b=x=>Math.round(x*10)/10;return STAT_ORD.map(n=>{const up=r1b((T6[n]||0)-BI[n]);return `<div class="cs-row"><div class="cs-st"><b>${esc(STAT_NAME6[n])}</b><span class="cs-v">${BI[n]}${up?` <span class="cs-up">(+${up})</span>`:''}</span></div><div class="cs-tip">${statTipH(n)}</div><div class="cs-now"><b>Gives him:</b> ${esc(W[n])}</div></div>`;}).join('');}   /* 0.12.783 Character sheet */
  return `<div class="cc-chips" style="margin-top:4px">${STAT_ORD.map(n=>`<span class="cc-chip" style="cursor:help;border-color:#c890ff" data-tiph="${esc('<div class="tt-h">'+STAT_NAME6[n]+' '+r1(T6[n])+' (started at '+BI[n]+', +'+r1(T6[n]-BI[n])+' from mastery, modules and gear)</div><div class="tt-b">'+esc(STAT6_TIP[n])+'</div><div class="tt-b"><b>Right now:</b> '+esc(W[n])+'</div>')}"><b>${SL(n)}</b> ${r1(T6[n])}</span>`).join('')}</div>`;}
function stat6Row(k){if(!STAT_BASE[k])return '';const B=heroStats(k,null,null).base;const D=heroDmgG(k);const C=CHAR[k]||{};const S={};STATS6.forEach((n,i)=>S[n]=B[i]);const f3=n=>Math.floor(S[n]/3);
  const g=[];if(C.melee)g.push(`🗡️ swing +${f3('STR')}`);if(C.ranged)g.push(`🏹 shot +${D.rM?f3('INT'):f3('DEX')}`);
  return `<div class="cc-st6">${STAT_ORD.map(n=>`<span title="${esc(STAT6_TIP[n])}"><b>${SL(n)}</b> ${S[n]}</span>`).join('')}</div><div class="cc-grd" title="Each attack rolls its dice, then adds +1 for every 3 points of its stat: Strength for swings, Dexterity for shots (Wisdom for magic).">${g.join(' · ')}</div>`;}
const ROLE={melee:'Melee',ranged:'Ranged',caster:'Caster',duo:'Duo',gunner:'Rifle + Melee',blade:'Sword'};
/* 0.12.170 (Kyle): a save keeps one team for good. The party is picked once, when the save is made; later runs restart with that same team. */
function restartSameTeam(s,team){for(const k of team){const H=s.heroes[k];if(H){H.lvl=1;H.xp=0;H.pts={};H.tal=[];H.offer=null;H.tree={};H.treeV=5;H.tk=k;}}const wasU=!!(s.run&&s.run.uncensored);s.run=newRun(team,s);const M=s.lastModes||{};s.run.hardcore=!!M.hardcore;s.run.dnd=!!M.dnd;s.run.kid=!!M.kid;s.run.uncensored=wasU&&!M.kid;if(s.run.dnd)s.run.rolls=rollPersonas(team);s.runs++;persist();showCamp();}
/* 0.12.424 (Kyle) role chips and the team-role bar */
function roleChips(k,sm){return (ROLE_OF[k]||[]).map(r=>{const R=ROLES[r];return `<span class="cc-role" style="--rc:${R.c};${sm?'font-size:9px;padding:0 4px':''};cursor:help" data-tiph="${esc('<div class="tt-h" style="color:'+R.c+'">'+R.icon+' '+esc(R.name)+' (1/2/3 on the team)</div><div class="tt-l">'+roleKw(esc(roleSum(r)))+'</div>')}">${R.icon} ${R.name}</span>`;}).join('');}
function roleBar(keys,full){const T=teamRoles(keys);const L=Object.keys(ROLES).filter(r=>full||T[r]);const pos=i=>!full?'':`grid-column:${Math.floor(i/5)+1};grid-row:${i%5+1};`;   /* 0.12.606: 15 roles = 3 even columns of 5 */   /* 0.12.556 (Kyle): character select shows every role in 3 even columns (5, 4, 4), all boxes the same size */
  return `<div class="${full?'cc-rbar cc-rgrid':'cc-rbar'}">${L.map((r,i)=>{const R=ROLES[r],on=T[r],n=on?on.n:0;
  return `<div class="cc-rb${on?' on':''}" style="--rc:${R.c};${pos(i)}" data-tiph="${esc('<div class="tt-h" style="color:'+R.c+'">'+R.icon+' '+esc(R.name)+' (1/2/3 heroes)</div><div class="tt-l">'+roleKw(esc(roleSum(r)))+'</div>')}"><b>${R.icon} ${R.name}</b> <span class="pips">${[0,1,2].map(i=>`<i class="${i<n?'f':''}"></i>`).join('')}</span><span class="rt">${on?esc(roleSum(r,Math.min(3,n))):esc(roleSum(r))}</span></div>`;}).join('')||'<span class="cc-sub" style="font-size:11px">No team roles yet.</span>'}</div>`;}
/* 0.12.464 (Kyle) role filter over a hero grid: All starts selected; pick one or more roles to show only heroes with any of them */
function roleFilter(P){P.querySelectorAll('.cc-heroes').forEach(G=>{if(G.previousElementSibling&&G.previousElementSibling.classList.contains('cc-rfilt'))return;
  const bar=document.createElement('div');bar.className='cc-rfilt';bar.innerHTML=`<button data-rf="all" class="on">All</button>`+Object.keys(ROLES).map(r=>`<button data-rf="${r}" style="--rc:${ROLES[r].c}">${ROLES[r].icon} ${ROLES[r].name}</button>`).join('');
  G.parentNode.insertBefore(bar,G);const sel=new Set();
  const apply=()=>{bar.querySelector('[data-rf=all]').classList.toggle('on',!sel.size);bar.querySelectorAll('[data-rf]:not([data-rf=all])').forEach(b=>b.classList.toggle('on',sel.has(b.dataset.rf)));
    [...G.children].forEach(c=>{const b=c.matches('.cc-hero')?c:c.querySelector('.cc-hero');const k=b&&b.dataset.k;const show=!sel.size||(k&&(ROLE_OF[k]||[]).some(r=>sel.has(r)));c.style.display=show?'':'none';});};
  bar.querySelectorAll('[data-rf]').forEach(b=>b.onclick=()=>{const r=b.dataset.rf;if(r==='all')sel.clear();else{sel.has(r)?sel.delete(r):sel.add(r);}apply();});apply();});
  if(!document.getElementById('cc-rfilt-css')){const st=document.createElement('style');st.id='cc-rfilt-css';st.textContent=`.cc-rfilt{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 8px}.cc-rfilt button{background:#1a1024;color:#cfc4dc;border:1px solid #3a2850;border-radius:14px;padding:4px 12px;font-size:12px;cursor:pointer}.cc-rfilt button.on{background:#2a1a38;color:#fff;border-color:var(--rc,#a6ff2e);box-shadow:0 0 6px var(--rc,#a6ff2e)}`;document.head.appendChild(st);}}
function campToast(txt){let el=document.getElementById('cc-toast');if(el)el.remove();el=document.createElement('div');el.id='cc-toast';el.textContent=txt;ovHost().appendChild(el);setTimeout(()=>{if(el.isConnected)el.remove();},1400);}   /* 0.12.468 (Kyle): a click you can feel */
function showTeam(){
  setRunModes(null);  const s=SLOT();migrate(s,CC.player);s.partySize=3;const pick=[];   /* 0.12.33: back to a 3-hero party */
  const mine=DATA.heroes.slice();   /* 0.12.92: every player uses the shared roster */
  const P=showPanel(`<div class="cc-h">PICK YOUR PARTY</div><p class="cc-sub">Up to 3 heroes from your decks. Fewer heroes = each one is stronger. Lower-level heroes earn catch-up XP.</p><details class="cs-roles"><summary>👥 Team roles <span style="opacity:.65;font-weight:400">(tap to see what each role gives)</span></summary><div class="cc-sub" style="font-size:11px;margin:4px 0 2px">Every hero brings a role; the whole team gets its bonus, a little more for each hero who shares it.</div><div data-roles>${roleBar([],true)}</div></details>
    <div class="cc-heroes">${mine.map(h=>{const st=STYLE[h.key];const H=s.heroes[h.key],L=H.lvl;const tip=[h.name,'',BEHAVIOR[h.key]||h.blurb||'','',...personaLines({key:h.key})].join('\n');
      return `<div class="cc-hw"><button class="cc-hero" data-k="${h.key}" aria-pressed="false" data-tiph="${esc(howTip(h.key))}"><span class="ord"></span><span class="por" data-por="${h.key}"></span>${MECH_KEYS.has(h.key)?'<span class="cc-mach" title="A machine: healing, potions and healing magic do nothing for it. It gets repaired instead: its own repair tools and a Tinker (Engineer, Edward, Brood_Bot). It wears down between stages and spare parts fix it.">⚙ Machine</span>':''}<div class="nm"><span class="ic">${h.icon}</span><span class="tx" style="${h.name.length>12?'font-size:.86em':''}">${esc(h.name)}</span></div><div class="cc-rchips">${roleChips(h.key)}</div>${h.deck?`<div class="dk">Built from deck: <b>${esc(h.deck)}</b></div>`:''}<div class="dk">${(CHAR[h.key]&&CHAR[h.key].role)||ROLE[st.atk]}${st.tank?' · Tank':''}${st.companion?' · with companion':''}</div>
      <div class="lv">LV ${L}</div><div class="dk">🧠 Personality: <b>${esc(personaTitle({key:h.key}))}</b> <span style="opacity:.7">(hover the card for how it fights)</span></div>${statBars(h.key,L)}<div class="cc-abl">${abOrder((abFilter6(h.key,H,CHAR[h.key]||{})||{}).abilities).map(a=>`<span class="cc-ab${a.passive?' pas':''}" tabindex="0" data-tiph="${esc('<div class=tt-h>'+(a.passive?'✦ ':'⚡ ')+esc(a.name.replace(/_/g,' '))+(a.passive?' <span style=opacity:.7>(passive)</span>':'')+'</div>'+fmtAbil(abilDesc(h.key,H,a.id)||a.name))}">${a.passive?'✦':'⚡'} ${esc(a.name)}</span>`).join('')||'<span class="dk" style="opacity:.6">No abilities yet</span>'}</div></button>
      ${''/* 0.12.804 (Kyle): Player Inspirations are gone */}</div>`;}).join('')}</div>
    ${startOpts(s)}<div class="cc-row"><button class="cc-btn go" data-go disabled>START RUN</button><button class="cc-btn" data-back>← Saves</button></div>`);
  roleFilter(P);startOptsInit(P);   /* 0.12.464 */
  P.querySelectorAll('[data-por]').forEach(e=>{try{e.replaceWith(portrait(e.dataset.por));}catch(err){console.warn('portrait',e.dataset.por,err);}});   /* 0.12.428: one bad portrait can't break the pick screen */
  // Inspiration: player first, then that player's decks (each option shows its bonus). Saved per hero on this save slot.
  /* 0.12.899 (Kyle): fighting-game style character select. Face boxes for the whole roster, one big hero sheet with arrows, 3 party slots with Random, and Random team. */
  let view=mine[0]&&mine[0].key;const G0=P.querySelector('.cc-heroes');P.classList.add('cc-selmode');
  const CS=document.createElement('div');CS.className='cc-csel';
  CS.innerHTML=`<div class="cs-slots">${[0,1,2].map(i=>`<div class="cs-slot" data-slot="${i}"><button class="cs-sf" data-sv="${i}"></button><button class="cs-x" data-sx="${i}" title="Remove">✕</button><button class="cs-r" data-rnd="${i}" title="Random hero for this slot">🎲</button></div>`).join('')}<button class="cs-rall" data-rall title="Random team">🎲 Random team</button></div>
    <div class="cs-view"><button class="cs-ar" data-ar="-1" aria-label="Previous hero">◀</button><div class="cs-card"></div><button class="cs-ar" data-ar="1" aria-label="Next hero">▶</button></div>
    <div class="cs-tog-row"><button class="cs-tog" data-tog></button></div>
    <div class="cs-faces">${mine.map(h=>`<button class="cs-face" data-f="${h.key}" title="${esc(h.name)}"><span data-fpor="${h.key}"></span><i></i></button>`).join('')}</div>`;
  G0.parentNode.insertBefore(CS,G0.previousElementSibling&&G0.previousElementSibling.classList.contains('cc-rfilt')?G0.previousElementSibling:G0);
  CS.querySelectorAll('[data-fpor]').forEach(e=>{try{e.replaceWith(portrait(e.dataset.fpor));}catch(err){}});
  {const rf0=P.querySelector('.cc-rfilt');if(rf0)CS.appendChild(rf0);/* 0.12.928 (Kyle): the roles sit under the roster */}
  const hwOf=k=>{const b=G0.querySelector(`.cc-hero[data-k="${k}"]`);return b&&b.closest('.cc-hw');};
  const shown=()=>mine.map(h=>h.key).filter(k=>{const w=hwOf(k);return !w||w.style.display!=='none';});
  const setView=k=>{const SA=[];for(let e=CS;e;e=e.parentElement)SA.push([e,e.scrollTop]);const ws=window.scrollY;view=k;const cardBox=CS.querySelector('.cs-card');const w=hwOf(k);if(w&&w.parentNode!==cardBox){[...cardBox.children].forEach(c=>G0.appendChild(c));cardBox.appendChild(w);}selSync();for(const [e,t] of SA)if(e.scrollTop!==t)e.scrollTop=t;if(window.scrollY!==ws)window.scrollTo(window.scrollX,ws);};   /* 0.12.902 (Kyle): never scroll the screen on a click here */
  function selSync(){CS.querySelectorAll('[data-f]').forEach(f=>{const k=f.dataset.f,i=pick.indexOf(k);f.classList.toggle('in',i>=0);f.classList.toggle('on',k===view);f.querySelector('i').textContent=i>=0?i+1:'';
      const w=hwOf(k);f.style.display=(w&&w.style.display==='none'&&k!==view)?'none':'';});
    [0,1,2].forEach(i=>{const k=pick[i],sv=CS.querySelector(`[data-sv="${i}"]`);sv.innerHTML='';if(k){const c=portrait(k);sv.appendChild(c);sv.title=heroDef(k).name;}else{sv.textContent='＋';sv.title='Empty slot';}CS.querySelector(`[data-sx="${i}"]`).style.visibility=k?'':'hidden';});
    const t=CS.querySelector('[data-tog]');const i=pick.indexOf(view);t.textContent=i>=0?'✕ REMOVE FROM PARTY':(pick.length>=3?'PARTY FULL (remove someone first)':'＋ ADD TO PARTY');t.disabled=i<0&&pick.length>=3;t.classList.toggle('in',i>=0);}
  const pool=()=>mine.map(h=>h.key).filter(k=>!pick.includes(k));const rnd=a=>a[Math.floor(Math.random()*a.length)];
  CS.querySelectorAll('[data-f]').forEach(f=>f.onclick=()=>setView(f.dataset.f));
  CS.querySelectorAll('[data-ar]').forEach(b=>b.onclick=()=>{const L=shown();if(!L.length)return;let i=L.indexOf(view);i=(i<0?0:i+ +b.dataset.ar+L.length)%L.length;setView(L[i]);});
  CS.querySelector('[data-tog]').onclick=()=>{const i=pick.indexOf(view);if(i>=0)pick.splice(i,1);else if(pick.length<3)pick.push(view);upd();};
  CS.querySelectorAll('[data-sv]').forEach(b=>b.onclick=()=>{const k=pick[+b.dataset.sv];if(k)setView(k);});
  CS.querySelectorAll('[data-sx]').forEach(b=>b.onclick=()=>{const i=+b.dataset.sx;if(pick[i]){pick.splice(i,1);upd();}});
  CS.querySelectorAll('[data-rnd]').forEach(b=>b.onclick=()=>{const i=+b.dataset.rnd,p=pool();if(!p.length)return;const k=rnd(p);if(i<pick.length)pick[i]=k;else pick.push(k);upd();setView(k);});
  CS.querySelector('[data-rall]').onclick=()=>{pick.length=0;const p=mine.map(h=>h.key);for(let n=0;n<3&&p.length;n++){const k=p.splice(Math.floor(Math.random()*p.length),1)[0];pick.push(k);}upd();setView(pick[0]);};
  {const rf=P.querySelector('.cc-rfilt');if(rf)rf.addEventListener('click',()=>setTimeout(()=>{const L=shown();if(L.length&&!L.includes(view))setView(L[0]);else selSync();},0));}
  if(!document.getElementById('cc-csel-css')){const st=document.createElement('style');st.id='cc-csel-css';st.textContent=`
.cc-selmode .cc-heroes{display:none}
.cs-roles{margin:4px 0 8px;border:1px solid #3a2850;border-radius:10px;background:#120a18;padding:6px 10px}
.cs-roles summary{cursor:pointer;font-weight:700;font-size:13px;color:#e8dcff}
.cc-csel{margin:4px 0 8px}
.cs-slots{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px}
.cs-slot{position:relative;width:62px;height:62px}
.cs-sf{width:62px;height:62px;border:2px dashed #3a2850;border-radius:10px;background:#120a18;color:#6b5a80;font-size:22px;display:flex;align-items:center;justify-content:center;overflow:hidden;padding:0;cursor:pointer}
.cs-sf canvas,.cs-sf img{width:56px!important;height:56px!important;object-fit:contain;image-rendering:pixelated}
.cs-slot .cs-x{position:absolute;top:-6px;right:-6px;width:20px;height:20px;border-radius:50%;border:1px solid #ff5c7a;background:#2a0f18;color:#ff8aa0;font-size:11px;line-height:16px;padding:0;cursor:pointer}
.cs-slot .cs-r{position:absolute;bottom:-6px;right:-6px;width:22px;height:22px;border-radius:50%;border:1px solid #a6ff2e;background:#16220a;font-size:12px;line-height:18px;padding:0;cursor:pointer}
.cs-rall{margin-left:auto;background:#16220a;border:1px solid #a6ff2e;color:#d8ffb0;border-radius:14px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer}
.cs-view{display:flex;align-items:center;gap:6px}
.cs-card{flex:1;min-width:0}
.cs-card .cc-hw,.cs-card .cc-hero{width:100%;box-sizing:border-box;display:block}
.cs-card .cc-hero{max-width:460px;margin:0 auto}
.cs-card .cc-hero .cc-por{width:120px!important;height:120px!important;object-fit:contain;image-rendering:pixelated;margin-right:10px}
.cs-card .cc-hero .cc-mach{width:120px}
.cs-card .cc-hero .nm{font-size:17px}
.cs-card .cc-hero .nm .tx{white-space:normal;overflow:visible;font-size:inherit!important}
.cs-ar{flex:0 0 auto;width:34px;height:64px;border-radius:10px;border:1px solid #3a2850;background:#1a1024;color:#e8dcff;font-size:18px;cursor:pointer}
.cs-tog-row{text-align:center;margin:8px 0}
.cs-tog{background:#16220a;border:2px solid #a6ff2e;color:#d8ffb0;border-radius:10px;padding:8px 18px;font-weight:700;font-size:13px;cursor:pointer}
.cs-tog.in{background:#2a0f18;border-color:#ff5c7a;color:#ffb0c0}.cs-tog:disabled{opacity:.5;cursor:default}
.cs-faces{display:grid;grid-template-columns:repeat(auto-fill,minmax(46px,1fr));gap:6px;margin:4px 0 10px}
.cs-face{position:relative;aspect-ratio:1;border:2px solid #2a1838;border-radius:8px;background:#120a18;padding:2px;overflow:hidden;cursor:pointer;transition:transform .12s,box-shadow .12s}
.cs-face canvas,.cs-face img{width:100%!important;height:100%!important;object-fit:contain;image-rendering:pixelated}
.cs-face.on{border-color:#ffd23f;transform:scale(1.12);z-index:2;box-shadow:0 0 10px #ffd23f88}
.cs-face.in{border-color:#a6ff2e;box-shadow:0 0 10px #a6ff2e99}
.cs-face.in.on{border-color:#a6ff2e}
.cs-face i{position:absolute;top:1px;left:4px;font-style:normal;font-family:var(--px,monospace);font-size:11px;color:#a6ff2e;text-shadow:0 0 3px #000}
`;document.head.appendChild(st);}
  const upd=()=>{selSync();P.querySelectorAll('.cc-hero').forEach(b=>{const i=pick.indexOf(b.dataset.k);b.setAttribute('aria-pressed',i>=0);b.querySelector('.ord').textContent=i>=0?i+1:'';});
    {const rb=P.querySelector('[data-roles]');if(rb)rb.innerHTML=roleBar(pick,true);}
    const g=P.querySelector('[data-go]');g.disabled=!pick.length;delete g.dataset.sure;g.textContent=`START RUN (${pick.length}/${s.partySize||2})`;};
  P.querySelectorAll('.cc-hero').forEach(b=>b.onclick=()=>{const k=b.dataset.k,i=pick.indexOf(k);if(i>=0)pick.splice(i,1);else if(pick.length<(s.partySize||3))pick.push(k);upd();});
  setView(view);
  P.querySelector('[data-back]').onclick=showSlots;
  P.querySelector('[data-go]').onclick=()=>{const g0=P.querySelector('[data-go]');const noI=[];   /* 0.12.804: no Inspirations any more */   /* 0.12.342 (Kyle): are-you-sure if a hero has no Inspiration */
    if(noI.length&&!g0.dataset.sure){g0.dataset.sure=1;g0.textContent='No Inspiration for '+noI.map(k=>heroDef(k).name).join(', ')+'. Start anyway? ▶';return;}
    s.team=pick.slice();s.run=newRun(pick,s);s.lastModes={hardcore:!!P.querySelector('[data-hc]').checked,dnd:!!P.querySelector('[data-dnd]').checked,kid:!!P.querySelector('[data-kid]').checked};s.run.kid=s.lastModes.kid;s.run.hardcore=s.lastModes.hardcore;s.run.dnd=s.lastModes.dnd;s.run.uncensored=!!P.querySelector('[data-unf]').checked;s.run.gore=!!P.querySelector('[data-gore]').checked;if(s.run.dnd)s.run.rolls=rollPersonas(pick);s.runs++;persist();showCamp();};upd();
}
function campTentAll(run){return '<b>⛺ Every camp upgrade</b><br>'+Object.keys(CAMP_UPG).map(id=>{const U=CAMP_UPG[id],t=upgT(run,id);const mx=U.needs?(Object.keys(U.needs).every(k=>upgT(run,U.needs[k])>0)?U.tiers.length:U.tiers.length-1):U.tiers.length;return `${U.icon} ${U.name}: <b style="color:${t?'#a6ff2e':'#9a90a8'}">${t}/${mx}</b> <span style="color:#7fd0ff">📜 ${bpLvl(run,id)}</span> <span style="opacity:.6">(${U.tiers.map(g=>Math.max(25,Math.round(g*(1-(run.haggle||0))*.75/25)*25)+'g').join(' / ')})</span>`;}).join('<br>')+(run.haggle?`<br><br>🤝 Haggler: upgrades ${Math.round(run.haggle*100)}% off`:'')+(run.resource?`<br>🧰 Resourceful: you can pay in spare parts`:'');   /* 0.12.549 (Kyle): every camp upgrade, now in the tent drawer instead of a hover tip */}
/* 0.12.688 (Kyle): the camp button bar (tent, hideout, forge, apothecary, kennel ... options on the far right); shown above the campfire and in the Camp card */
function campBar(s,run){
  upgT(run,'mgnest');const owned=Object.keys(run.upg||{}).filter(id=>run.upg[id]&&CAMP_UPG[id]);
  const tentAll=campTentAll(run);
  const tent=`<span class="cc-tent" style="cursor:pointer;font-size:clamp(14px,5.2cqw,36px);margin-left:clamp(2px,1cqw,8px);display:inline-flex;align-items:center;gap:4px;padding:2px clamp(2px,1.2cqw,12px);vertical-align:middle;border:1px dashed #a6ff2e88;border-radius:10px;animation:ccTentPulse 2.2s ease-in-out infinite" data-tent role="button" tabindex="0" aria-label="Camp upgrades" title="Camp Upgrades">⛺<span style="font-size:10px;color:#a6ff2e">ⓘ</span></span>`;
  const denB=`<span class="cc-tent" style="cursor:pointer;font-size:clamp(14px,5.2cqw,36px);margin-left:clamp(2px,1cqw,8px);display:inline-flex;align-items:center;gap:4px;padding:2px clamp(2px,1.2cqw,12px);vertical-align:middle;border:1px dashed #a6ff2e88;border-radius:10px;animation:ccTentPulse 2.2s ease-in-out infinite" data-hideout role="button" tabindex="0" aria-label="Hideout" title="Hideout">🏚️<span style="font-size:10px;color:#a6ff2e">ⓘ</span></span>`;
  const optB=`<span class="cc-tent" style="cursor:pointer;font-size:clamp(14px,5.2cqw,36px);margin-left:clamp(2px,1cqw,8px);display:inline-flex;align-items:center;gap:4px;padding:2px clamp(2px,1.2cqw,12px);vertical-align:middle;border:1px dashed #a6ff2e88;border-radius:10px;animation:ccTentPulse 2.2s ease-in-out infinite" data-a="opts" role="button" tabindex="0" aria-label="Options" title="Options">⚙️<span style="font-size:10px;color:#a6ff2e">ⓘ</span></span>`;   /* 0.12.551 (Kyle): Options is the third glowing camp button (the only way in) */   /* 0.12.550 (Kyle): a glowing Hideout button beside the tent */
  const benchB=(id,ic,nm,col)=>{const on=id==='fair'||id==='con'||upgT(run,id)>0,open=campBench===id;return `<span class="cc-tent${on?'':' cc-off'}" style="cursor:${on?'pointer':'not-allowed'};font-size:clamp(14px,5.2cqw,36px);margin-left:clamp(2px,1cqw,8px);display:inline-flex;align-items:center;gap:4px;padding:2px clamp(2px,1.2cqw,12px);vertical-align:middle;border:1px ${open?'solid':'dashed'} ${on?col+'88':'#55506088'};border-radius:10px;${on?`--gc:${col};animation:ccBenchPulse 2.2s ease-in-out infinite;${open?'background:'+col+'22;':''}`:'filter:grayscale(1);opacity:.35;'}" ${on?`data-bench="${id}" role="button" tabindex="0"`:''} aria-label="${nm}" title="${on?nm:'Build the '+nm+' first'}">${ic}<span style="font-size:10px;color:${on?col:'#777'}">ⓘ</span></span>`;};   /* 0.12.688 (Kyle): Forge, Apothecary and Kennel buttons in the camp bar, greyed out until built */
  const benches=benchB('con','🪚','Construction','#ffb020')+benchB('fair','🎪','Trade Fair','#ffb020')+benchB('forge','⚒️','Forge','#ff8a3a')+benchB('apoth','⚗️','Apothecary','#c06cff')+benchB('kennel','🐕','Kennel','#ffd23f');
  return `<div style="margin:2px 0 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"><b style="font-size:clamp(11px,3.2cqw,15px)">Camp</b> <span class="cc-sub" style="font-size:clamp(9px,2.6cqw,12px);margin:0">(upgrades, your hideout, building, trading and crafting)</span></div><div class="cc-campbar" style="display:flex;align-items:center;flex-wrap:nowrap;gap:2px 0;margin:0 0 4px;overflow-x:auto;scrollbar-width:none">${tent}${denB}${benches}<span style="flex:0 0 clamp(2px,1cqw,8px)"></span>${optB}</div>`;}
/* 0.12.692 (Kyle): the Trade Fair, Forge, Apothecary and the tent drawer open in their own window over the camp, not stacked into the page */
function campModal(P,run){let ov=document.getElementById('cc-benchwin');const sc=ov?(ov.querySelector('.cbw-box')||{}).scrollTop||0:0;if(ov)ov.remove();const cards=[...P.querySelectorAll('.cc-benchcard')];if(!cards.length)return;
  ov=document.createElement('div');ov.id='cc-benchwin';ov.style.cssText='position:fixed;inset:0;z-index:8999;background:rgba(4,2,8,.86);display:flex;align-items:center;justify-content:center;padding:8px;box-sizing:border-box';
  const box=document.createElement('div');box.className='cbw-box';box.style.cssText='position:relative;width:min(920px,100%);max-height:100%;overflow:auto;background:#120a1a;border:1px solid #6a4a8a;border-radius:14px;padding:0 10px 10px;box-shadow:0 12px 48px #000;container-type:inline-size';
  const x=document.createElement('button');x.className='cc-btn';x.textContent='✕ Close';x.style.cssText='padding:6px 12px;min-height:36px';const bar=document.createElement('div');bar.style.cssText='position:sticky;top:0;z-index:6;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px 6px 10px;margin:0 -10px 4px;background:#120a1a';{const S0=SLOT()||{};const rs=document.createElement('div');rs.className='cbw-res';rs.style.cssText='font-size:13px;color:#e8dff5;display:flex;flex-wrap:wrap;gap:4px 12px';rs.innerHTML=`<span title="Gold">💰 <b style="color:#ffd23f">${fmt(S0.gold||0)}</b></span><span title="Food">🥫 <b>${fmt(run.food||0)}</b></span><span title="Water">💧 <b>${fmt(run.water||0)}</b></span><span title="Spare parts">⚙️ <b>${fmt(S0.parts||0)}</b></span>`;bar.appendChild(rs);}bar.appendChild(x);   /* 0.12.803 (Kyle): gold, food, water and parts up in the corner while you shop */   /* 0.12.786 fix: the Close button stays at the top while you scroll, and the window fits the game even when it's turned sideways on a phone */
  const close=()=>{window.removeEventListener('keydown',esc,true);campBench=null;run.tentOpen=false;try{persist();}catch(e){}showCamp();};const esc=e=>{if(e.key!=='Escape')return;if(document.getElementById('cc-benchwin')!==ov){window.removeEventListener('keydown',esc,true);return;}e.preventDefault();e.stopImmediatePropagation();close();};window.addEventListener('keydown',esc,true);   /* Esc closes just this window, not the game */
  x.onclick=close;ov.onclick=e=>{if(e.target===ov)close();};box.appendChild(bar);for(const c of cards){c.style.margin='0 0 8px';box.appendChild(c);}ov.appendChild(box);root.appendChild(ov);box.scrollTop=sc;}
let campBench=null;let missSel={};let fairInfo=-1;let campScroll=0;   /* 0.12.688 which camp bench card is open (forge / apoth) */
/* camp panel: supplies, what the camp did on arrival, upgrades (pick 1 of the offers per camp), Triage builds */
function campPanel(s,run,btn){const gold=s.gold||0,parts=s.parts||0;const food=run.food||0;run.haggle=haggleOf(s,run);run.resource=resourcefulOf(s,run);
  const bar=campBar(s,run);const owned=Object.keys(run.upg||{}).filter(id=>run.upg[id]&&CAMP_UPG[id]);const tentAll=campTentAll(run);   /* 0.12.692 fix: the tent drawer lost these when the bar moved (it crashed the whole camp screen) */
  const sup=`<div class="cc-card kidhide"><span class="cc-sub" style="font-size:12px"><span title="Days pass as you play: a cleared stage is 1 Day, a failed or retried one is ¼ Day. The Trade Fair, missions and scavenging move on each new Day." style="cursor:help">📅 Day <b>${Math.floor(run.day||0)}${['','¼','½','¾'][Math.round(((run.day||0)%1)*4)%4]}</b></span>${Object.keys(MEDS).some(m=>(run.med||{})[m])?' · '+Object.keys(MEDS).filter(m=>(run.med||{})[m]).map(m=>`<span title="${esc(MEDS[m].name+': '+MEDS[m].txt)}" style="cursor:help">${MEDS[m].icon} <b>${run.med[m]}</b></span>`).join(' '):''} · <span title="Reroll dice (max 3): swap the camp upgrade offers or a hero's ⬆ Upgrade picks. Every stage you finish, won or lost, charges 25% of a die." style="cursor:help">${diceStr(run)}</span>${(s.lucky||0)?` · <span title="Lucky Dice: very rare loot. Spend one on a hero (button on their card) to gamble a basic attack's die size." style="cursor:help">${luckyStr(s)}</span>`:''}</span>${run.team.some(k=>missingOf(run,k)&&run.heroes[k]&&!run.heroes[k].dead)?` <button class="cc-btn" data-feedall style="padding:6px 16px;font-size:24px;vertical-align:middle" title="Feed and water everyone who needs it: most-needy and lowest HP first, never wastes supplies"><svg width="32" height="28" viewBox="0 0 16 14" style="vertical-align:-2px;image-rendering:pixelated"><rect x="1" y="5" width="7" height="8" fill="#b8642a"/><rect x="1" y="5" width="7" height="2" fill="#e8d0a0"/><rect x="2" y="8" width="5" height="3" fill="#e8302a"/><rect x="1" y="12" width="7" height="1" fill="#6a3a18"/><path d="M12 2 L14.5 7 A2.6 2.6 0 1 1 9.5 7 Z" fill="#4ab8ff"/><rect x="10.5" y="7" width="1" height="2" fill="#d8f4ff"/></svg> Feed all</button>`:''}
    ${(run.campLog||[]).length?`<div class="cc-sub" style="font-size:11px;margin:4px 0 0">${run.campLog.map(esc).join(' · ')}</div>`:''}
    ${run.eventLog?`<div class="cc-sub" style="font-size:12px;margin:6px 0 0;color:#ffd27a">${run.eventLog}</div>`:''}${run.campLog2?`<div class="cc-sub" style="font-size:12px;margin:6px 0 0;color:#c8a0ff">${esc(run.campLog2)}</div>`:''}${run.evNext&&run.evNext.why&&run.evNext.why.length?`<div class="cc-sub" style="font-size:11px;margin:4px 0 0;color:#9ad0ff">⏭ Next stage: ${run.evNext.why.map(esc).join(' · ')}</div>`:''}${run.evPerm&&run.evPerm.why&&run.evPerm.why.length?`<div class="cc-sub" style="font-size:11px;margin:4px 0 0;color:#c8a0ff">♾ This run: ${run.evPerm.why.map(esc).join(' · ')}</div>`:''}
    ${run.tentOpen?`<div class="cc-card cc-benchcard" style="margin-top:8px;border-color:#a6ff2e66"><b>🤝 Team bonuses</b>${roleBar(run.team,false)}<b>⛺ Built this run</b>${owned.length?owned.map(id=>{const U=CAMP_UPG[id],t=run.upg[id];return `<div class="cc-sub" style="font-size:12px;margin:4px 0 0">${U.icon} <b>${esc(U.name)} ${['','I','II','III','IV'][t]}</b> · ${esc(U.txt(t))}</div>`;}).join(''):'<div class="cc-sub" style="font-size:12px">Nothing yet.</div>'}
      <div class="cc-sub" style="font-size:12px;margin-top:10px;line-height:1.6">${tentAll}</div><button class="cc-btn" data-tent style="margin-top:8px;padding:8px 12px;min-height:40px">▲ Close</button></div>`:''}</div>`;
  const picked=run.picked||[];const offers=(run.offers||[]).filter(id=>picked.includes(id)||upgT(run,id)<CAMP_UPG[id].tiers.length);   /* 0.12.190 (Kyle): buy any or all of the 3 picks you can afford (each once per camp) */
  const away=missAwaySet(run),freeR=missFree(run);   /* 0.12.689 (Kyle): camp missions replace the 3 camp picks */
  const up=`<div class="cc-card" style="border-color:#7fd0ff"><b>🗺️ Missions</b> <span class="cc-sub" style="font-size:11px">Send 1-2 heroes out, from the team or the reserves. Whoever stays runs the stages (even just 1 or 2). Their stats set the odds. Success pays out and trains them; a failure brings them back hurt. New missions every Day (a cleared stage is 1 Day, a failed one is ¼ Day).</span>
    ${(run.away||[]).length?`<div class="cc-sub" style="font-size:11px;margin:6px 0 0;color:#7fd0ff">${run.away.map(a=>{const M=missDef(a);return `${M.i} <b>${a.ks.map(k=>esc(heroDef(k).name)).join(' & ')}</b> on ${esc(M.n)} · back in ${a.back-Math.floor(run.day||0)} day${a.back-Math.floor(run.day||0)===1?'':'s'} · ${a.ch}%`;}).join('<br>')}</div>`:''}
    <div class="cc-offers" style="margin-top:8px">${(run.mOff||[]).map((o,i)=>{const M=missDef(o),sel=(missSel[i]||[]).filter(k=>freeR.includes(k)),ch=missChance(s,run,o,sel);return `<div class="cc-offer" style="--rc:${['','#a6ff2e','#ffd23f','#ff7a4a'][o.d]}"><span class="rar">${['','SHORT','MEDIUM','LONG'][o.d]} · ⏳ ${o.d} day${o.d>1?'s':''}</span><span class="cn">${M.i} ${esc(M.n)}</span><span class="tx">Uses <b>${STAT_NAME6[M.st[0]]}</b> (most) and <b>${STAT_NAME6[M.st[1]]}</b> · Reward: ${MISS_RW[M.rw]}${((M.rw==='gear'||M.rw==='bp')?o.d>=3:M.rw==='potion'?o.d>=2:false)?' (×2)':M.rw==='xp'?'':o.d>1?' (×'+o.d+' amount)':''} + XP</span>
      <span style="display:flex;flex-wrap:wrap;gap:4px;margin:4px 0">${freeR.map(k=>`<button class="cc-btn" data-msel="${i}|${k}" style="padding:2px 8px;font-size:11px;${sel.includes(k)?'border-color:#7fd0ff;color:#7fd0ff;background:#7fd0ff22':''}" title="${M.st.map(n=>SL(n)+' '+missStat(s,k,n)).join(' · ')}">${sel.includes(k)?'✓ ':''}${heroDef(k).icon} ${esc(heroDef(k).name.split(/[ _]/)[0])}</button>`).join('')||'<span class="cc-sub" style="font-size:11px;margin:0">nobody free</span>'}</span>
      <button class="cc-btn" data-msend="${i}" ${sel.length?'':'disabled'}>${sel.length?`Send · ${ch}% success`:'Pick 1-2 heroes'}</button></div>`;}).join('')||'<span class="cc-sub">No missions this camp.</span>'}</div></div>`;
  const cl=conList(run);const con=campBench!=='con'?'':`<div class="cc-card cc-benchcard" style="border-color:#ffb020;box-shadow:0 0 0 1px #ffb02055,0 0 14px #ffb02033"><b>🪚 Construction</b> <span class="cc-sub" style="font-size:11px">Build anything you have the <b>📜 blueprint</b> for, as much as you like. Find blueprints in crates, supply boxes and on Alphas, on missions, or at the 🎪 Trade Fair. A blueprint you already have unlocks the next tier.</span>
    ${true?`<div class="cc-offers" style="margin-top:8px">${cl.map(id=>{const U=CAMP_UPG[id],t=upgT(run,id)+1,pr=conPrice(run,id);return `<div class="cc-offer" style="--rc:#ffb020"><span class="rar">${t>1?'TIER '+t:'NEW'}</span><span class="cn">${U.icon} ${esc(U.name)}${U.tiers.length>1?' '+['','I','II','III','IV'][t]:''}</span><span class="tx">${esc(U.txt(t))}</span>
      <button class="cc-btn" data-conb="${id}" ${gold<pr?'disabled':''}>Build · ${fmt(pr)}g</button>${run.resource?`<button class="cc-btn" data-conp="${id}" style="margin-top:4px" ${parts<conParts(run,id)?'disabled':''}>Build · ⚙️ ${conParts(run,id)} parts</button>`:''}</div>`;}).join('')||'<span class="cc-sub">Nothing to build: find more blueprints!</span>'}</div>`:''}</div>`;
  const tt=upgT(run,'triage');const tri=tt?`<div class="cc-card"><b>🩺 Triage Station ${['','I','II','III','IV'][tt]}</b> <span class="cc-sub" style="font-size:11px">${(run.triageN||0)}/${TRIAGE.max[tt-1]} built this camp · whoever you pick carries it into the next stage</span>
    ${[['med','Medkit','heals an ally under 50% for 35%'],['defib','Defibrillator','instantly revives a downed ally']].concat(run.team.includes('robot')?[['bat','Battery','+30 energy for the Warhound when he runs low']]:[]).map(([w,n,d])=>`<div class="cc-chips" style="align-items:center;margin-top:4px"><span class="cc-sub" style="font-size:11px;margin:0;min-width:180px"><b>${n}</b> · ⚙️ ${TRIAGE[w][tt-1]} · ${d}</span>${run.team.map(k=>btn(`data-tri="${w}|${k}" ${parts<TRIAGE[w][tt-1]||(run.triageN||0)>=TRIAGE.max[tt-1]?'disabled':''}`,'→ '+esc(heroDef(k).name.split(/[ _]/)[0]),'Build it for '+heroDef(k).name)).join(' ')}</div>`).join('')}
    <div class="cc-chips" style="align-items:center;margin-top:6px"><span class="cc-sub" style="font-size:11px;margin:0;min-width:180px"><b>Medical supplies</b> · go in the stash, no build limit</span>${Object.entries(MEDS).filter(([m])=>m!=='pills'||upgT(run,'medcab')).map(([m,M])=>m==='pills'?btn(`data-medb="pills" ${(s.meds||0)<1?'disabled':''}`,`${M.icon} ${M.name} · 💊 1`,M.name+': '+M.txt+' (Medicine Cabinet)'):btn(`data-medb="${m}" ${parts<M.parts?'disabled':''}`,`${M.icon} ${M.name} · ⚙️ ${M.parts}`,M.name+': '+M.txt)).join(' ')}</div></div>`:'';
  const tw=upgT(run,'tower');if(tw&&!run.scoutOffers)run.scoutOffers=scoutRoll(run);
  const tower=tw?`<div class="cc-card"><b>🗼 Watchtower ${['','I','II','III','IV'][tw]}</b> <span class="cc-sub" style="font-size:11px">Scouts report on the road ahead. ${tw>=4?'MAP TABLE: pick up to TWO roads for the next stage.':'Pick one for the next stage.'}</span>
    <div class="cc-offers" style="margin-top:8px">${(run.scoutOffers||[]).map(id=>{const S=SCOUT[id],on=[].concat(run.scoutPick||[]).includes(id);return `<div class="cc-offer" style="--rc:${on?'#a6ff2e':'#7fd0ff'}"><span class="cn">${S.icon} ${esc(S.name)}</span><span class="tx">${esc(S.txt(tw>=3?1.5:1))}</span><button class="cc-btn" data-scout="${id}" ${on&&tw<4?'disabled':''}>${on?(tw>=4?'Chosen ✓ (tap to drop)':'Chosen ✓'):'Take this road'}</button></div>`;}).join('')}</div></div>`:'';
  const rd=upgT(run,'radio');const radio=rd?(()=>{const F=radioForecast(run);return `<div class="cc-card"><b>📻 Radio Shack ${['','I','II'][rd]}</b> <span class="cc-sub" style="font-size:11px">Chatter about stage ${run.stage}: about <b>${F.foes}</b> undead in <b>${F.waves}</b> waves${F.wolves?' · 🐺 werewolves':''}${F.firemen?' · 🧑‍🚒 firemen':''}<br>🔋 Everyone starts the stage at full energy · first wave: ALERT (+10 accuracy)${rd>=2?' · ALERT on every wave · 📦 a supply drop halfway (food, water, 2 parts)':''}</span></div>`;})():'';   /* 0.12.105 */
  const stl=upgT(run,'still');const sF=STILL_FOOD[stl-1];const still=stl?`<div class="cc-card"><b>🫙 Moonshine Still ${['','I','II','III','IV'][stl]}</b> <span class="cc-sub" style="font-size:11px">A jar costs 🥫 ${sF} food + 💧 ${sF} water, one for anyone you can afford · a drunken brawler: +25% melee damage, +15% melee speed, ${stl>=4?'25%':'20%'} less damage taken, hard to knock down, +3 toward Slasher, ${stl>=4?'-15':'-20'} accuracy until ${stl>=4?'the stage ends (going down no longer clears it)':stl===3?'they go down (50% chance it survives that) or the stage ends':'they go down or the stage ends'} (then pour another)</span>
    <div class="cc-chips" style="align-items:center;margin-top:4px">${run.team.filter(k=>!MECH_KEYS.has(k)).map(k=>(run.heroes[k].carry&&run.heroes[k].carry.courage)?`<span class="cc-chip" style="color:#ffd27a">🫙 ${esc(heroDef(k).name.split(/[ _]/)[0])} ✓ jar packed</span>`:btn(`data-brew="${k}" ${(run.food||0)<sF-1e-9||(run.water||0)<sF-1e-9?'disabled':''}`,'🫙 → '+esc(heroDef(k).name.split(/[ _]/)[0]),'Pour '+heroDef(k).name+' a jar: +25% melee damage, +15% melee speed, 20% less damage taken, -20 accuracy for the next stage')).join(' ')}</div></div>`:'';
  const mc=upgT(run,'medcab');const cab=mc?`<div class="cc-card"><b>💊 Medicine Cabinet ${['','I','II','III'][mc]}</b> <span class="cc-sub" style="font-size:11px">You have 💊 ${s.meds||0} medicine. Focus Pills: 1 💊 a dose · +12 accuracy, +12% ranged attack speed, +5% crit, leans toward Shooter; tunnel-visioned, jittery up close (-25% melee damage, takes 15% more with a zombie on him) and forgetful${mc>=3?'':' · crashes the stage after (-6 accuracy, -1 energy a second)'}</span>
    <div class="cc-chips" style="align-items:center;margin-top:4px">${run.team.filter(k=>!MECH_KEYS.has(k)).map(k=>(run.heroes[k].carry&&run.heroes[k].carry.focus)?`<span class="cc-chip" style="color:#ff9ad0">💊 ${esc(heroDef(k).name.split(/[ _]/)[0])} ✓ dosed</span>`:btn(`data-focus="${k}" ${(s.meds||0)<1?'disabled':''}`,'💊 → '+esc(heroDef(k).name.split(/[ _]/)[0]),'Give '+heroDef(k).name+' a Focus Pill for the next stage')).join(' ')}</div></div>`:'';
  if(campBench&&campBench!=='fair'&&campBench!=='con'&&!upgT(run,campBench))campBench=null;const ft=campBench==='forge'?upgT(run,'forge'):0;const forge=ft?`<div class="cc-card cc-benchcard"><b>⚒️ Forge ${['','I','II','III'][ft]}</b> <span class="cc-sub" style="font-size:11px">crafted gear goes to the stash · scrapping gives +1 part</span>
    <div class="cc-chips" style="align-items:center;margin-top:4px"><span class="cc-sub" style="font-size:11px;margin:0;min-width:180px"><b>Craft</b> · ⚙️ ${FORGE.p[ft-1]} + 💰 ${FORGE.g[ft-1]} · at least ${GEAR_RAR[FORGE.min[ft-1]].n}${ft>=3?', Fine or better':''}</span>${[['W','🗡️ Weapon'],['A','🛡️ Armor'],['T','💍 Trinket']].map(([k,n])=>btn(`data-forge="${k}" ${parts<FORGE.p[ft-1]||gold<FORGE.g[ft-1]?'disabled':''}`,n,'Craft a '+n.split(' ')[1])).join(' ')}</div>
    ${ft>=2?`<div class="cc-chips" style="align-items:center;margin-top:4px"><span class="cc-sub" style="font-size:11px;margin:0;min-width:180px"><b>Fuse</b> · 3 of a rarity → 1 of the next</span>${[0,1,2,3,4].map(r=>{const n=forgeFuseN(s,r);return btn(`data-fuse="${r}" ${n<3?'disabled':''}`,`<span style="color:${GEAR_RAR[r].c}">${GEAR_RAR[r].n}</span> (${n}) → <span style="color:${GEAR_RAR[r+1].c}">${GEAR_RAR[r+1].n}</span>`,'Fuse the 3 lowest-quality '+GEAR_RAR[r].n+' items into one '+GEAR_RAR[r+1].n);}).join(' ')}</div>`:''}</div>`:'';
  const at=campBench==='apoth'?upgT(run,'apoth'):0,AC=at?apothCost(run,at):null;const apoth=at?`<div class="cc-card cc-benchcard"><b>⚗️ Apothecary ${['','I','II','III'][at]}</b> <span class="cc-sub" style="font-size:11px">brewed potions go to the stash${run.team.includes('alchemist')?' · Alchemist: 25% off':''}</span>
    <div class="cc-chips" style="align-items:center;margin-top:4px"><span class="cc-sub" style="font-size:11px;margin:0;min-width:180px"><b>Brew</b> · ⚙️ ${AC.p} + 💰 ${AC.g} · at least ${GEAR_RAR[APOTH.min[at-1]].n}${at>=3?', Fine or better':''}</span>${btn(`data-brewp="1" ${parts<AC.p||gold<AC.g?'disabled':''}`,'🧪 Brew a potion','Brew a random potion')}</div>
    ${at>=2?`<div class="cc-chips" style="align-items:center;margin-top:4px"><span class="cc-sub" style="font-size:11px;margin:0;min-width:180px"><b>Distill</b> · 3 potions of a rarity → 1 of the next</span>${[0,1,2,3,4].map(r=>{const n=forgeFuseN(s,r,1);return btn(`data-distill="${r}" ${n<3?'disabled':''}`,`<span style="color:${GEAR_RAR[r].c}">${GEAR_RAR[r].n}</span> (${n}) → <span style="color:${GEAR_RAR[r+1].c}">${GEAR_RAR[r+1].n}</span>`,'Distill the 3 lowest-quality '+GEAR_RAR[r].n+' potions into one '+GEAR_RAR[r+1].n);}).join(' ')}</div>`:''}</div>`:'';
  if(campBench==='fair'&&!(run.fair&&run.fair.length))fairRefresh(s,run);const fair=campBench==='fair'?`<div class="cc-card cc-benchcard" style="border-color:#ffb020"><b>🎪 Trade Fair</b> <span class="cc-sub" style="font-size:11px">a strange caravan of traders · 3 stalls change every Day</span>
    <div class="cc-offers" style="margin-top:8px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">${run.fair.map((f,i)=>{const nm=f.t==='gear'?`<span style="color:${GEAR_RAR[gearDef(f.it).r].c}">${gearDef(f.it).u?'🧪':'⚔'} ${esc(gearName(f.it))}</span>`:f.t==='bp'?`📜 Blueprint: ${esc(bpName(f.id,f.tier))}`:`${f.i} ${f.q} ${f.nm}`;
      const tx=f.t==='gear'?`${GEAR_RAR[gearDef(f.it).r].n} ${gearDef(f.it).u?'potion':({W:'weapon',A:'armor',T:'trinket'})[gearDef(f.it).s]||''}`:f.t==='bp'?`Unlocks tier ${['','I','II','III','IV','V','VI'][f.tier]}`:'supplies';
      const info=fairInfo===i?(f.t==='bp'?esc(CAMP_UPG[f.id].txt(f.tier)):f.t==='gear'?(()=>{const G=gearTxt(f.it);return (G.stats||[]).concat(G.procs||[]).map(x=>esc(String(x).replace(/<[^>]*>/g,''))).join('<br>')||'no extra stats';})():`Adds ${f.q} ${f.nm} to your camp.`):'';
      return `<div class="cc-offer" data-finfo="${i}" title="Tap for details" style="cursor:pointer;--rc:${f.t==='bp'?'#7fd0ff':f.t==='gear'?GEAR_RAR[gearDef(f.it).r].c:'#c8b090'};${f.sold?'opacity:.4':''}"><span class="rar">${f.t==='bp'?'BLUEPRINT':f.t==='gear'?'GEAR':'SUPPLIES'}</span><span class="cn">${nm}</span><span class="tx">${tx} <span style="opacity:.6">ⓘ</span></span>${info?`<span class="tx" style="margin-top:4px;padding:6px;border-radius:6px;background:#0008;font-size:11px;line-height:1.4">${info}</span>`:''}${f.sold?'<button class="cc-btn" disabled>✓ Sold</button>':`<button class="cc-btn" data-fair="${i}" ${gold<f.p?'disabled':''}>Buy · ${fmt(f.p)}g</button>`}</div>`;}).join('')}</div></div>`:'';
  const trT=run.troph||{};const trophy=upgT(run,'trophy')?`<div class="cc-card"><b>🏆 Trophy Wall</b> <span class="cc-sub" style="font-size:11px">${Object.keys(trT).length?Object.entries(trT).map(([k,n])=>`${(CFG.enemies[k]&&CFG.enemies[k].name||k).replace(/_/g,' ')} ×${n} (+${3*n}%)`).join(' · '):'no trophies yet: beat an Alpha'}</span></div>`:'';
  return radio+sup+fair+forge+apoth+con+up+tri+trophy+tower+still+cab;}
/* 0.12.57 (Kyle): the camp screen opens on the party resting around a roaring fire at night (Diablo-style),
   idling with their normal animations, the fire flickering light over them. Everything else on the camp screen stays below it. */
const CAMPBG=new Image();CAMPBG.src='crawl_campbg.png';   /* 0.12.63 (Kyle): his cabin-at-night painting is the camp backdrop */
/* 0.12.446 (Kyle) the camp kennel: a little red-roofed doghouse beside the fire. Tap it for the breed book. */
function drawDoghouse(x,cx,gy,T,built){x.save();x.imageSmoothingEnabled=false;const P=(c,X,Y,w=1,h=1)=>{x.fillStyle=c;x.fillRect(X,Y,w,h);};   /* 0.12.447 (Kyle): weathered and grimy to fit the night camp */
  const L=cx-11,R=cx+11,top=gy-13;
  P('rgba(0,0,0,.45)',L-2,gy,27,2);
  for(let yy=top;yy<gy;yy++){const row=(yy-top)%3;P(row===0?'#1a120d':(row===1?'#3a2a20':'#30231b'),L,yy,22,1);}   // dark warped planks
  P('#1a120d',L+7,top,1,13);P('#1a120d',L+15,top+3,1,10);P('#4a3424',L+3,top+4,2,1);P('#4a3424',L+17,top+8,3,1);   // seams, knots
  P('#2a3a1e',L,gy-3,4,3);P('#33461f',L+1,gy-2,2,2);P('#2a3a1e',R-3,gy-2,3,2);   // moss creeping up the corners
  P('#070405',cx-4,gy-9,8,9);P('#070405',cx-3,gy-10,6,1);P('#2a1d16',cx-5,gy-10,1,10);P('#2a1d16',cx+4,gy-10,1,10);   // dark doorway
  P('#c8a050',cx-2,gy-6,1,1);P('#c8a050',cx+1,gy-6,1,1);   // two eyes glinting in the dark
  for(let k=0;k<8;k++){P(k%2?'#2b2628':'#36302f',L-3+k,top-k,28-2*k,1);}   // sagging slate roof
  P('#1a1618',L-3,top,28,1);P('#0d0a0b',L+4,top-3,2,1);P('#0d0a0b',R-6,top-5,2,1);P('#3d4a2a',R-4,top-1,3,1);   // missing shingles, moss
  P('#4a3c2c',cx-3,top-4,6,3);P('#2a2018',cx-2,top-3,1,1);P('#2a2018',cx+1,top-3,1,1);P('#5a2a1a',cx-1,top-2,2,1);   // scratched old plate, rusty nail
  P('#5a3a22',cx+4,gy-4,1,1);for(let k=0;k<5;k++)P(k%2?'#6a4a30':'#4a3020',cx+5+k,gy-3+(k>2?1:0),1,1);P('#3a2a20',R+4,gy-2,1,2);   // rusty chain to a stake
  P('#3a3a40',R+6,gy-2,5,2);P('#55555c',R+6,gy-2,5,1);P('#2a1f18',R+7,gy-2,3,1);   // dented food bowl
  P('#b8ac94',L-6,gy-1,4,1);P('#b8ac94',L-7,gy-2,1,1);P('#b8ac94',L-2,gy-2,1,1);   // an old bone
  const fl=.25+.08*Math.sin(T*11);x.globalAlpha=fl;P('#ff9a40',L,top,1,13);P('#ff9a40',L-3,top,6,1);x.globalAlpha=1;   // firelight on the side facing the fire
  if(!built){x.globalAlpha=.55;P('#000',L-3,top-8,28,22);x.globalAlpha=1;}
  const a=.35+.35*Math.sin(T*3);x.globalAlpha=a;const px=R+1,py=top-9;P('#ffd9a0',px,py+2,3,2);P('#ffd9a0',px-1,py,1,1);P('#ffd9a0',px+1,py-1,1,1);P('#ffd9a0',px+3,py,1,1);x.globalAlpha=1;x.restore();}
function heroAbilHTML(k,L,C){const DG=heroDmgG(k);const abTag=A=>A.passive?'':` · ${DG.dt==='m'?'magic':'physical'}`;const C6=abFilter6(k,L,C)||C;const ab=abOrder(C6.abilities).map(A=>[A.passive?'✦':'⚔',A.name||A.id,(abilDesc(k,L,A.id)||'')+abTag(A),A]);
  const chip=([ic,n,d,A0],col)=>`<span class="cc-chip" style="cursor:help;border-color:${col}" data-tiph="${esc('<div class="tt-h">'+esc(n.replace(/_/g,' '))+'</div>'+fmtAbil(d)+roleFx(k,A0,d))}">${ic} ${esc(n.replace(/_/g,' '))}</span>`;
  const seen=new Set(ab.map(x=>x[1]));const v6=(TREE6[k]?tree6Unlocks(k,L):[]).filter(x=>!seen.has(x[1])&&seen.add(x[1]));
  const HX=hiddenAbils(k);   /* 0.12.810 (Kyle): his role moves, then the moves every hero has, always at the bottom */
  if(L&&L._list){const row=([ic,n,d,A0],col)=>`<div class="cs-ab" style="border-color:${col}"><b>${ic} ${esc(n.replace(/_/g,' '))}</b>${fmtAbil(d)}</div>`;return ab.map(x=>row(x,'#7fd0ff')).join('')+v6.map(x=>row(x,x[0]==='👑'?'#ffd23f':x[0]==='⭐'?'#7ad8ff':'#a6ff2e')).join('')+(HX.role.length?'<div class="cs-sub2">Role moves</div>'+HX.role.map(x=>row(x,x[4])).join(''):'')+'<div class="cs-sub2">Every hero can</div>'+HX.all.map(x=>row(x,'#9ae6ff')).join('');}
  return `<div class="cc-chips">${ab.map(x=>chip(x,'#7fd0ff')).join('')}${v6.map(x=>chip(x,x[0]==='👑'?'#ffd23f':x[0]==='⭐'?'#7ad8ff':'#a6ff2e')).join('')}${HX.role.map(x=>chip(x,x[4])).join('')}${HX.all.map(x=>chip(x,'#9ae6ff')).join('')}</div>`;}
function hiddenAbils(k){const R=ROLE_OF[k]||[],role=[],all=[];const t1=id=>ROLES[id]&&ROLES[id].tiers[0],t3=id=>ROLES[id]&&ROLES[id].tiers[2];
  if(R.includes('builder')){const a=t1('builder'),c=t3('builder');role.push(['🔧','Tinker_Repair',`Fixes machines in the fight: Warhound, Broodbot, turrets and buildings (healing doesn't work on them). As a Tinker he repairs ${a.rep}x as fast (${c.rep}x with 3 Tinkers on the team).`,{passive:1},'#b8804a']);
    role.push(['⚙️','Tune_Up',`Tune_Up · ${a.en} energy · 20s. A machine, turret or building within 200px gets +${a.boost}% attack speed, reload speed and range for 7s (better with more Tinkers on the team).`,{},'#b8804a']);}
  if(R.includes('tech')){const a=t1('tech');role.push(['🔌','Remote_Shutoff',`Shuts car and store alarms off from up to ${a.rng}px away, ${a.sp}% faster than anyone else.`,{passive:1},'#36e2ff']);}
  all.push(['💨','Dash',`Dash · ${DASH.en} energy · ${DASH.cd}s. Dashes 200px in 0.75s. While dashing it's the only thing he does, and nothing can hurt him. Used to escape when he's under 35% life and swarmed, or to push through a pack to reach a downed friend.`,{}]);
  all.push(['🫱','Help_Up','Stands over a downed friend to get them back on their feet: 5s (4s when the Herald is the one helping; Medics are faster).',{passive:1}]);
  all.push(['🐕','Pet_The_Dog','With no zombies close, he spends 1.75s petting a hurt dog: it heals 10% at once and 15% more over 5s (12s cooldown).',{passive:1}]);
  all.push(['🚨','Shut_Off_Alarms','Goes over and switches off a blaring car or store alarm before it pulls in more zombies.',{passive:1}]);
  return {role,all};}
function sheetHero(k,mode){let h=null;try{const s0=SLOT();let s=s0;if(mode){s=JSON.parse(JSON.stringify(s0));const H=s.heroes&&s.heroes[k];if(H){H.tree={};}if((mode==='bare'||mode==='norole')&&s.gear&&s.gear.eq)s.gear.eq[k]={};}
  const run=JSON.parse(JSON.stringify(s.run||newRun([k],s)));const tm=(s0.run&&s0.run.team||[]).filter(x=>x);run.team=tm.includes(k)?tm.slice():[k];if(!run.heroes||!run.heroes[k]){const r2=newRun([k],s);run.heroes=Object.assign({},run.heroes,r2.heroes);}SHEET_NOROLE=mode==='norole'?1:0;let g;try{g=new Game({run,slot:s,demo:false});}finally{SHEET_NOROLE=0;}h=g.heroes.find(x=>x.key===k)||g.heroes[0];}catch(e){}return h;}   /* 0.12.790 fix (Kyle): build the sheet with his real team, so team role bonuses (Defender armor etc.) count */
/* 0.12.789 (Kyle): every bonus is split into the stat, Talents, Gear and Other, even when one is 0.
   Talents = what changes when his talent points are taken out, Gear = what changes when his gear is taken off, Other = roles, inspiration, moods and the rest. */
/* 0.12.803 (Kyle): the camp card's two basic attack boxes. Hover (or tap on a phone) for the details. */
function basicBoxes(k,L){const h=sheetHero(k);const C=(h&&h.base&&h.base.char)||talChar(k,L)||CHAR[k]||{};const lu=L.ld||{};const r2=x=>Math.round(x*100)/100;
  const box=w=>{const ic=w==='melee'?'⚔️':'🏹',nm=w==='melee'?'Melee':'Ranged';const A=C[w];const LZ=w==='ranged'&&A&&A.lazer;const D=LZ?LZ.dice:A&&A.dice;
    if(!A||!D||(w==='ranged'&&!LZ&&!A.every&&!A.reload&&!A.clip&&!(A.range>0)))return `<span class="cc-abox na" data-tiph="${esc('<div class="tt-h">'+ic+' '+nm+'</div><div class="tt-b">No '+nm.toLowerCase()+' basic attack.</div>')}">${ic} ${nm} <b>N/A</b></span>`;
    const mg=w==='ranged'&&h&&h.abMagic&&heroDmgG(k).rM;const b=(LZ?(LZ.flat||0):(A.flat||0))+((h&&h.fl6&&(w==='melee'?h.fl6.melee:(mg?h.fl6.magic:h.fl6.ranged)))||0);
    const lo=D[0]+b,hi=D[0]*D[1]+b,pel=A.pellets>1?A.pellets:0,spd=h?(w==='melee'?h.meleeSpd:h.rangedSpd)||1:1;
    const x=lu[w],col=x?LK_TIER[x.t].c:null;const L2=[];
    L2.push('Dice: <b>'+D[0]+'d'+D[1]+(b?'+'+b:'')+'</b>'+(b?' (+'+b+' from '+(w==='melee'?'Strength':mg?'Wisdom':'Dexterity')+')':''));
    L2.push('Damage: <b>'+lo+'-'+hi+'</b>'+(pel?' ×'+pel+' pellets':'')+(LZ?' every '+LZ.tick+'s while the beam burns':A.flame?' per flame hit, plus burning':''));
    if(LZ)L2.push('Beam: '+LZ.fire+'s long, recharges in '+r2(LZ.reload/spd)+'s');
    if(A.flame)L2.push('Flamethrower: '+A.flame.fuel.max+' fuel, reloads in '+A.flame.fuel.reload+'s');
    else if(A.every)L2.push((w==='melee'?'Swings':'Shoots')+' every <b>'+r2(A.every/spd)+'s</b>');
    if(A.clip)L2.push('Magazine: '+A.clip+' shots');if(A.reload&&!LZ)L2.push('Reload: '+r2(A.reload/spd)+'s');
    if(w==='melee'&&A.reach)L2.push('Reach: '+Math.round(A.reach));if(w==='ranged'&&A.range)L2.push('Range: '+Math.round(A.range*((h&&h.roleRange)||1)));
    for(const T of A.tips||[])L2.push(T.replace(/\{(\w+)\}/g,(m,f)=>r2(A[f])));if(A.dmg)L2.push('Talents: +'+Math.round(A.dmg*100)+'% damage');   /* 0.12.972: a basic attack with extras of its own (Captain_Saltjaw's flintlock) */
    if(x)L2.push('<span style="color:'+col+'">Changed by a Lucky Die ('+LK_TIER[x.t].n+')</span>');
    const tip='<div class="tt-h">'+ic+' '+nm+' basic attack</div>'+L2.map(t=>'<div class="tt-b">'+t+'</div>').join('');
    return `<span class="cc-abox" data-tiph="${esc(tip)}"${x?` style="border-color:${col}"`:''}>${ic} ${nm} <b${x?` style="color:${col}"`:''}>${lo}-${hi}</b>${pel?' ×'+pel:''}</span>`;};
  return `<div class="cc-aboxes">${box('melee')}${box('ranged')}</div>`;}
/* 0.12.804: if the game keeps hitting the same error (everyone stands frozen), show it on screen so Kyle can screenshot it for Claude */
function errBanner(err){try{let b=document.getElementById('cc-errb');if(!b){b=document.createElement('div');b.id='cc-errb';b.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;z-index:10001;background:#2a0a10;border:1px solid #ff4a5a;border-radius:8px;color:#ffd0d6;font:12px/1.4 system-ui,sans-serif;padding:8px 10px;white-space:pre-wrap;word-break:break-word';document.body.appendChild(b);b.onclick=()=>b.remove();}
  b.textContent='⚠️ The game hit an error and got stuck. Screenshot this for Claude (tap to close):\n'+String(err&&err.message||err)+'\n'+String(err&&err.stack||'').split('\n').slice(1,4).join('\n');}catch(e){}}
function sheetCombat(k,L,h){
  if(!h)return '';const hT=sheetHero(k,'notal')||h,hG=sheetHero(k,'bare')||hT,hR=sheetHero(k,'norole')||hG;
  const C=(h.base&&h.base.char)||CHAR[k]||{},C0=CHAR[k]||{};const r1=x=>Math.round(x*10)/10,r2=x=>Math.round(x*100)/100,pc=x=>r1(x*100)+'%';const dc=D=>D?D[0]+'d'+D[1]:'';
  const SS=heroStats(k,L,null),BI={};STATS6.forEach((n,i)=>BI[n]=SS.base[i]);const Tb=n=>Math.max(0,BI[n]||0),T3b=n=>Math.floor(Tb(n)/3);
  const TT=(q,n)=>Math.max(0,((q.st6||SS.tot)[n])||0),TT3=(q,n)=>Math.floor(TT(q,n)/3);
  const DG=heroDmgG(k),BO={};STATS6.forEach(n=>BO[n]=BI[n]);const na='<span style="opacity:.55">N/A</span>';
  const rows=[];
  /* fv(q) = the number for hero q; sv(q) = [[stat name, its share]]; base = his own starting number */
  const line=(ic,nm,fv,base,sv,f)=>{f=f||(x=>r1(x));const sg=x=>(Math.abs(x)<1e-6?'+':x>0?'+':'−')+String(f(Math.abs(x))).replace(/^x/,'');
    const fin=fv(h),sum=q=>(sv?sv(q):[]).reduce((t,x)=>t+x[1],0);
    const tal=(fin-sum(h))-(fv(hT)-sum(hT)),gear=(fv(hT)-sum(hT))-(fv(hG)-sum(hG)),role=(fv(hG)-sum(hG))-(fv(hR)-sum(hR)),oth=(fv(hR)-sum(hR))-base;
    const parts=(sv?sv(h):[]).map(x=>[x[0],x[1]]).concat([['Talents',tal],['Gear',gear],['Roles',role],['Other',oth]]);
    const plainNm=nm.replace(/<span class="cs-ico" data-ico="([^"]*)">[^<]*<\/span>/g,'$1 ').replace(/<[^>]*>/g,'').replace('Melee Ranged ','Physical ').replace(/\s+/g,' ').trim();
    const tip='<div class="tt-h">'+esc(plainNm)+'</div><div class="tt-b">Base: <b>'+esc(String(f(base)))+'</b></div>'+parts.map(x=>'<div class="tt-b">'+esc(x[0])+': <b>'+esc(sg(x[1]))+'</b></div>').join('')+'<div class="tt-b">Total: <b>'+esc(String(f(fin)))+'</b></div>';
    const bon=fin-base;let big=null;for(const x of parts){const c=CS_SRC[x[0]]||CS_SRC.Stat;if(Math.abs(x[1])>1e-6&&(!big||Math.abs(x[1])>Math.abs(big[1])))big=[c,x[1]];}   /* 0.12.803 (Kyle): the total takes the color of its biggest source */
    const v=`<span style="opacity:.8">${f(base)}</span> <span class="cs-bon" data-tiph="${esc(tip)}">[${sg(bon)}]</span> <b${big&&Math.abs(bon)>1e-6?` style="color:${big[0]}"`:''}>(${f(fin)})</b>`;
    rows.push(`<div class="cs-c"><span>${ic} ${nm}</span><span class="cs-cv">${v}</span></div>`);};
  const plain=(ic,nm,v)=>rows.push(`<div class="cs-c"><span>${ic} ${nm}</span><span class="cs-cv"><b>${v}</b></span></div>`);
  const SN=(q,n)=>STAT_NAME6[n]+' '+r1(TT(q,n));
  const life=LIFE_BASE[k]!=null?LIFE_BASE[k]:Math.round(h.max-10*TT(h,'VIT'));
  line('❤️','Max HP',q=>q.max,life,q=>[[SN(q,'VIT'),10*TT(q,'VIT')]],x=>Math.round(x));
  line('💗','HP a second',q=>BASE_REGEN+(q.spiRegen||0),BASE_REGEN,q=>[[SN(q,'VIT'),.25*TT(q,'VIT')]],r2);
  line('🛡️','Armor',q=>q.armorPts||0,C0.armorPts||0,null,x=>r1(x)+' pts');
  plain('🛡️','Armor blocks',pc(Math.min(.9,armorReduction(h.armorPts||0)*(h.armEff||1)))+' of physical damage');
  line('💨','Dodge',q=>q.dodge||0,C0.dodge||0,null,pc);
  line('🪨','Knockback resist',q=>q.kbRes||0,0,q=>[[SN(q,'END'),q.endRes||0]],pc);
  line('🧱','Knockback, stagger and slows on you',q=>1-(q.endRes||0),1,q=>[[SN(q,'END'),-(q.endRes||0)]],pc);
  const MC=q=>(q.base&&q.base.char)||C;const rows0=rows.splice(0);   /* 0.12.803 (Kyle): basic attacks get their own section */
  if(C.melee&&!C.melee.flame){const M0=C0.melee||C.melee;
    line('🗡️','Swing '+dc(C.melee.dice),q=>(MC(q).melee.flat||0)+((q.fl6&&q.fl6.melee)||0),(M0.flat||0),q=>[[SN(q,'STR'),TT3(q,'STR')]],x=>Math.round(x));
    {const D=C.melee.dice,b=(C.melee.flat||0)+((h.fl6&&h.fl6.melee)||0);plain('🎲','Swing damage',`${D[0]+b}-${D[0]*D[1]+b}`);}
    line('⏱️','Swings every',q=>MC(q).melee.every/(q.meleeSpd||1),M0.every||C.melee.every,q=>[],x=>r2(x)+'s');
    line('📏','Swing reach',q=>MC(q).melee.reach||0,M0.reach||0,null,x=>Math.round(x));}
  else{plain('🗡️','Swing',C.melee&&C.melee.flame?'flamethrower':na);plain('⏱️','Swings every',na);plain('📏','Swing reach',na);}
  if(C.ranged&&C.ranged.dice){const R0=C0.ranged||C.ranged,mg=h.abMagic&&DG.rM;
    line('🏹','Shot '+(C.ranged.pellets>1?C.ranged.pellets+'× ':'')+dc(C.ranged.dice),q=>(MC(q).ranged.flat||0)+((q.fl6&&(mg?q.fl6.magic:q.fl6.ranged))||0),(R0.flat||0),q=>[[mg?SN(q,'INT'):SN(q,'DEX'),mg?TT3(q,'INT'):TT3(q,'DEX')*((MC(q).ranged&&MC(q).ranged.dex2)?2:1)]],x=>Math.round(x));
    {const D=C.ranged.dice,b=(C.ranged.flat||0)+((h.fl6&&(mg?h.fl6.magic:h.fl6.ranged))||0);plain('🎲','Shot damage',`${D[0]+b}-${D[0]*D[1]+b}`+(C.ranged.pellets>1?` ×${C.ranged.pellets}`:''));}
    if(C.ranged.every)line('⏱️','Shoots every',q=>MC(q).ranged.every/(q.rangedSpd||1),R0.every||C.ranged.every,q=>[],x=>r2(x)+'s');else plain('⏱️','Shoots every',C.ranged.reload?'see reload':na);
    if(C.ranged.clip)line('🔋','Magazine',q=>MC(q).ranged.clip||0,R0.clip||0,null,x=>Math.round(x)+' shots');
    if(C.ranged.reload)line('🔄','Reload',q=>MC(q).ranged.reload/(q.rangedSpd||1),R0.reload||C.ranged.reload,q=>[],x=>r2(x)+'s');else plain('🔄','Reload',na);
    line('📏','Range',q=>(MC(q).ranged.range||0)*(q.roleRange||1),R0.range||0,null,x=>Math.round(x));}
  else{plain('🏹','Shot',na);plain('⏱️','Shoots every',na);plain('🔄','Reload',na);plain('📏','Range',na);}
  const batk=rows.splice(0);rows.push(...rows0);
  line('🎯','Accuracy',q=>q.acc||0,(C0.acc||0)-2*T3b('FOC'),q=>[[SN(q,'FOC'),2*TT3(q,'FOC')]],r1);
  line('💥','<span class="cs-ico" data-ico="Melee">⚔️</span><span class="cs-ico" data-ico="Ranged">🏹</span> crit chance',q=>(q.crit||0)+(q.pCrit||0),C0.crit||0,q=>[[SN(q,'DEX'),.01*TT3(q,'DEX')]],pc);
  line('💥','<span class="cs-ico" data-ico="Magic">✨</span> crit chance',q=>(q.crit||0)+(q.mCrit||0),C0.crit||0,q=>[[SN(q,'INT'),.01*TT3(q,'INT')]],pc);
  const cm0=C0.critMul||1.75;
  if(C.melee)line('💥','<span class="cs-ico" data-ico="Melee">⚔️</span> crit damage',q=>(q.critMul||1.75)+(q.pCritMulM||0),cm0,q=>[[SN(q,'STR'),q.pCritMulM||0]],x=>'x'+r2(x));else plain('💥','<span class="cs-ico" data-ico="Melee">⚔️</span> crit damage',na);
  if(C.ranged&&C.ranged.dice)line('💥','<span class="cs-ico" data-ico="Ranged">🏹</span> crit damage',q=>(q.critMul||1.75)+(q.pCritMulR||0),cm0,q=>[[SN(q,'DEX'),q.pCritMulR||0]],x=>'x'+r2(x));else plain('💥','<span class="cs-ico" data-ico="Ranged">🏹</span> crit damage',na);
  line('💥','<span class="cs-ico" data-ico="Magic">✨</span> crit damage',q=>(q.critMul||1.75)+(q.mCritMul||0),cm0,q=>[[SN(q,'INT'),q.mCritMul||0]],x=>'x'+r2(x));
  line('🏃','Move speed',q=>q.mvMul||1,1-.005*Tb('DEX'),q=>[[SN(q,'DEX'),.005*TT(q,'DEX')]],pc);
  line('⚡','Max energy',q=>q.enMaxB||100,100-3*Tb('INT'),q=>[[SN(q,'INT'),3*TT(q,'INT')]],x=>Math.round(x));
  line('🔋','Energy a second',q=>q.enRegenB||2.5,2.5-.035*Tb('FOC')-.05*Tb('SPI'),q=>[[SN(q,'FOC'),.035*TT(q,'FOC')],[SN(q,'SPI'),.05*TT(q,'SPI')]],r2);
  line('⏳','Cooldowns shorter',q=>q.cdr||0,0,q=>[[SN(q,'FOC'),.005*TT(q,'FOC')]],pc);
  line('💚','Healing received',q=>q.healIn||1,1,q=>[[SN(q,'VIT'),.0075*TT(q,'VIT')]],pc);
  line('🤝','Healing given',q=>q.healOut||1,1,q=>[[SN(q,'SPI'),.015*TT(q,'SPI')]],pc);
  line('🧪','Ailment resist',q=>q.ailRes||0,0,q=>[[SN(q,'SPI'),Math.min(.4,.03*TT3(q,'SPI'))]],pc);
  line('🍀','Luck',q=>q.luck||0,C0.luck||0,q=>[['Luck '+r1(TT(q,'LCK')),2.5*(TT(q,'LCK')-Tb('LCK'))]],r1);
  const lg=`<div class="cs-lg">Totals are colored by where most of the bonus comes from: ${Object.entries(CS_SRC).map(([n,c])=>`<span style="color:${c}">${n==='Stat'?'Stats':n}</span>`).join(' · ')}</div>`;
  return lg+`<div class="cs-sec">Basic attacks</div><div class="cs-grid">${batk.join('')}</div><div class="cs-sec">Combat</div><div class="cs-grid">${rows.join('')}</div>`;}
const CS_SRC={Stat:'#7fd0ff',Talents:'#a6ff2e',Gear:'#ffb04a',Roles:'#c890ff',Other:'#ff8ad0'};
function showSheet(k){const s=SLOT(),L=s&&s.heroes[k];if(!L)return;const C=heroDef(k)||CHAR[k]||{};let ov=document.getElementById('cc-sheet');if(ov)ov.remove();
  ov=document.createElement('div');ov.id='cc-sheet';ov.style.cssText='position:fixed;inset:0;z-index:9000;background:rgba(4,2,8,.88);display:flex;align-items:center;justify-content:center;padding:8px;box-sizing:border-box';
  const H0=sheetHero(k);const rows=stat6Chips(k,Object.assign(Object.create(L),{_sheet:1,_h:H0}));
  ov.innerHTML=`<div class="cs-box"><style>
    .cs-box{background:#140c1e;border:2px solid #7a4ab0;border-radius:12px;max-width:640px;width:100%;max-height:100%;box-sizing:border-box;overflow:auto;padding:14px;color:#e8dff5;box-shadow:0 0 40px rgba(170,100,255,.25);-webkit-overflow-scrolling:touch}
    .cs-h{font-size:20px;font-weight:800;margin:0 0 2px}.cs-sub{font-size:12px;color:#b9a8d0;margin:0 0 10px}.cs-sec{font-weight:800;color:#c890ff;margin:12px 0 6px;font-size:14px}
    .cs-row{background:#1e1430;border:1px solid #3e2a5a;border-radius:8px;padding:7px 9px;margin:0 0 6px}.cs-st{display:flex;justify-content:space-between;align-items:baseline;font-size:15px}
    .cs-v{font-weight:800;font-size:16px}.cs-up{color:#a6ff2e;font-size:14px}.cs-tip{font-size:12px;color:#cdbfe0;margin-top:3px;line-height:1.35}.cs-now{font-size:12px;color:#ffe08a;margin-top:3px;line-height:1.35}
    .cs-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:4px}.cs-c{display:flex;justify-content:space-between;gap:8px;background:#1e1430;border:1px solid #3e2a5a;border-radius:7px;padding:5px 8px;font-size:13px}.cs-c b{color:#fff}.cs-cv{text-align:right;white-space:nowrap}.cs-ico{cursor:help;display:inline-block;margin-right:1px;position:relative}.cs-pop{position:absolute;bottom:115%;left:-4px;white-space:nowrap;z-index:9999;background:#1e1430;border:1px solid #a6ff2e;color:#fff;border-radius:7px;padding:3px 8px;font-size:12px;pointer-events:none;transition:opacity .3s}
    .cs-ab{background:#1e1430;border:1px solid #3e2a5a;border-left-width:3px;border-radius:7px;padding:6px 9px;margin:0 0 6px;font-size:12.5px;line-height:1.4}.cs-ab .tt-m{color:#b9a8d0;font-size:11.5px}.dmg-n{color:#ffe08a;font-weight:700;cursor:help;text-decoration:underline dotted;text-underline-offset:3px;position:relative}
    .cs-bon{color:#a6ff2e;cursor:help;text-decoration:underline dotted;text-underline-offset:3px}
    .cs-sub2{font-size:11px;color:#b9a8d0;margin:8px 0 2px;text-transform:uppercase;letter-spacing:.06em}.cs-lg{font-size:11.5px;color:#b9a8d0;margin:4px 0 0}.cs-hint{text-decoration:underline dotted #9a80c0;text-underline-offset:3px;cursor:help}
    .cs-x{position:sticky;top:0;z-index:5;float:right;background:#2a1c40;color:#fff;border:1px solid #7a4ab0;border-radius:8px;font-size:16px;padding:2px 10px;cursor:pointer}
  </style><button class="cs-x" data-csx>✕</button><p class="cs-h">📋 ${esc((C.name||k).replace(/_/g,' '))}</p><p class="cs-sub">LV ${L.lvl||1}. Each stat shows what he started with, and <span style="color:#a6ff2e">(+gained)</span> from mastery, modules and gear.</p>
  ${sheetCombat(k,L,H0)}<div class="cs-sec">Stats</div>${rows}<div class="cs-sec">Abilities</div>${heroAbilHTML(k,Object.assign(Object.create(L),{_list:1}),CHAR[k]||C)}</div>`;
  ovHost().appendChild(ov);ov.onclick=e=>{const ic=e.target.closest('[data-ico]');if(ic){if(ic.querySelector('.cs-pop'))return;const pp=document.createElement('span');pp.className='cs-pop';pp.textContent=ic.dataset.ico;ic.appendChild(pp);setTimeout(()=>{pp.style.opacity='0';setTimeout(()=>pp.remove(),350);},1400);return;}if(e.target===ov||e.target.closest('[data-csx]'))ov.remove();};
  ov.querySelectorAll('[data-ico]').forEach(x=>x.title=x.dataset.ico);}   /* 0.12.789 (Kyle): ⚔️ melee, 🏹 ranged, ✨ magic; hover for the name, or tap for a quick label */
function showKennelBook(run){let ov=document.getElementById('cc-kbook');if(ov)ov.remove();const kt=upgT(run,'kennel');
  ov=document.createElement('div');ov.id='cc-kbook';ov.style.cssText='position:fixed;inset:0;z-index:9000;background:rgba(4,2,8,.88);display:flex;align-items:center;justify-content:center;padding:8px;box-sizing:border-box';
  const pc=v=>(v>0?'+':'')+Math.round(v*1000)/10+'%';
  const tq=Math.max(1,kt||1);const card=(B,big)=>{const st=[];const bite=100*(1+(B.bite||0));st.push('🦷 Bite '+Math.round(bite)+'%');   /* 0.12.655 (Kyle): the book shows real life, dodge and self-heal at your kennel tier (it still said hits) */
    st.push('❤️ '+([60,75,90,100,115,130][tq-1]+(big?20+10*(B.hitsX||0):0))+' life');st.push('💨 Dodge '+(Math.round((10+2.5*(tq-1)+100*(B.dodge||0))*10)/10)+'%');if(B.spd)st.push('⚡ Bites '+Math.round(B.spd*100)+'% faster');st.push('🔁 Heals '+(Math.round(5*(1+(B.regen||0))*100)/100)+'% every 5s');if(B.crit)st.push('🎯 '+Math.round(B.crit*100)+'% crit at '+B.critMul+'x');if(B.nudge)st.push('🛡️ Shrugs off '+Math.round(B.nudge*100)+'% of hits');if(B.medic)st.push('🍶 Heals an ally 8% every 6s');if(B.taunt)st.push('📣 Booming bark every 8s: zombies within 70 attack it for 3s');if(big)st.push('📏 '+Math.round(((B.sz||1.22)-1)*100)+'% bigger · bite range 20');else st.push('📏 Bite range 15');
    const mood=Object.entries(B.mood||{}).map(([k,v])=>{const w=TRAIT_WORDS[k];return w?`<span class="kb-tr ${v>0?'up':'dn'}">${w[v>0?1:0]} ${v>0?'+':''}${v}</span>`:'';}).join('');
    return `<div class="kb-card${big?' big':''}"><canvas data-dogskin="${B.skin}" width="124" height="68"></canvas><div class="kb-tx"><div class="kb-nm">${esc(B.name.replace(/_/g,' '))}${big?' <span class="kb-lg">LARGE BREED</span>':''}</div><div class="kb-ab">${esc(B.about||'')}</div><div class="kb-st">${st.join(' · ')}</div><div class="kb-mood">${mood||'<span class="kb-tr">Even temperament</span>'}</div>${pickBtn(B,big)}</div></div>`;};
  const DPs=dogPrefs(run),PRc=Math.round((DOG_PREF+(run.dogPrefB||0))*100);const pickBtn=(B,big)=>{if(!kt)return '';if(big&&kt<5)return '<div class="kb-pk off">Unlocks at Kennel V</div>';const slots=kt>=4?[0,1]:[0];return '<div class="kb-pks">'+slots.map(i=>{const on=DPs[i][big?'big':'reg']===B.name;return `<button class="kb-pk${on?' on':''}" data-kpick="${i}|${big?'big':'reg'}|${B.name}">${on?'★ Dog '+(i+1)+' preferred':'Prefer for Dog '+(i+1)}</button>`;}).join('')+'</div>';};
  const tierTxt=kt?`<b>Your Kennel: tier ${['I','II','III','IV','V','VI'][kt-1]}</b> · ${esc(CAMP_UPG.kennel.txt(kt))}`:'You haven\'t built the Kennel yet. Build it in the camp upgrades and a random breed joins you every stage.';
  ov.innerHTML=`<div class="kb-box"><style>
    .kb-box{background:#1a1210;border:2px solid #6a4426;border-radius:12px;max-width:680px;width:100%;max-height:100%;box-sizing:border-box;overflow:auto;padding:14px;color:#f2e6d0;box-shadow:0 0 40px rgba(255,140,60,.2);-webkit-overflow-scrolling:touch}
    .kb-h{font-size:20px;font-weight:800;margin:0 0 4px}.kb-sub{font-size:13px;color:#d8c4a0;margin:0 0 10px;line-height:1.35}
    .kb-sec{font-weight:800;color:#ffb45a;margin:12px 0 6px;font-size:14px}
    .kb-card{display:flex;gap:10px;align-items:center;background:#241914;border:1px solid #4a3020;border-radius:9px;padding:8px;margin:0 0 8px}.kb-card.big{border-color:#a0662a;background:#2c1c12}
    .kb-card canvas{width:124px;height:68px;image-rendering:pixelated;flex:none;background:#2a3040;border-radius:6px}
    .kb-tx{min-width:0}.kb-nm{font-weight:800;font-size:15px}.kb-lg{font-size:10px;background:#a0662a;color:#fff;border-radius:4px;padding:1px 5px;margin-left:4px;vertical-align:middle}
    .kb-ab{font-size:12.5px;color:#e0d0b4;margin:3px 0;line-height:1.3}.kb-st{font-size:12px;color:#ffe0a0;line-height:1.4}
    .kb-mood{margin-top:4px;display:flex;flex-wrap:wrap;gap:4px}.kb-tr{font-size:11px;border-radius:10px;padding:1px 7px;background:#3a2c24;color:#e8d8c0}.kb-tr.up{background:#4a2a1a;color:#ffb08a}.kb-tr.dn{background:#1e3040;color:#9ad0ff}
    .kb-pks{display:flex;gap:6px;flex-wrap:wrap}.kb-pk{margin-top:6px;background:#3a2418;color:#ffd9a0;border:1px solid #6a4426;border-radius:8px;font-size:12px;padding:3px 10px;cursor:pointer}.kb-pk.on{background:#a0662a;color:#fff;border-color:#ffb45a}.kb-pk.off{display:inline-block;opacity:.6;cursor:default}
    .kb-x{position:sticky;top:0;z-index:5;float:right;background:#3a2418;color:#fff;border:1px solid #6a4426;border-radius:8px;font-size:16px;padding:2px 10px;cursor:pointer}
    @media(max-width:480px){.kb-card canvas{width:93px;height:51px}}
  </style><button class="kb-x" data-kbx>✕</button><p class="kb-h">🐕 The Kennel · Breed Book</p><p class="kb-sub">${tierTxt}</p>
  <p class="kb-sub">Every dog's stats come from your Kennel tier (the life, dodge and healing on each card are shown at ${kt?'your tier':'tier I'}; Dog 2 bites at 70%). Each breed then changes them and has its own temperament (sliders), which changes how it behaves in a fight. New dogs are a random breed, but you can set a <b>preferred breed</b> for each kennel slot (Dog 1, and Dog 2 from Kennel IV): one regular and one large breed. A new dog in that slot is your preferred breed ${PRc}% of the time, otherwise any breed. Large breeds still only show up at their 30%/50% chance.</p>
  <div class="kb-sec">Regular breeds</div>${DOG_BREEDS.map(B=>card(B,0)).join('')}
  <div class="kb-sec">Large breeds (Kennel V: 30% of new dogs · Kennel VI: 50%)</div>${DOG_LARGE.map(B=>card(B,1)).join('')}</div>`;
  ovHost().appendChild(ov);ov.onclick=e=>{if(e.target===ov||e.target.closest('[data-kbx]'))ov.remove();};
  ov.querySelectorAll('[data-kpick]').forEach(b=>b.onclick=()=>{const [i,c,n]=b.dataset.kpick.split('|');const D=dogPrefs(run)[+i];D[c]=D[c]===n?null:n;try{persist();}catch(e){}const sc=ov.querySelector('.kb-box').scrollTop;showKennelBook(run);const nb=document.querySelector('#cc-kbook .kb-box');if(nb)nb.scrollTop=sc;});
  ov.querySelectorAll('[data-dogskin]').forEach(cv=>{const A=(UNITS[cv.dataset.dogskin]||{}).idle;if(!A)return;const draw=()=>{const x=cv.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,124,68);x.drawImage(XIMG.dog,A.x,A.y,A.fw,A.fh,0,0,124,68);};if(XIMG.dog.complete)draw();else XIMG.dog.addEventListener('load',draw,{once:true});});}
const DEN_BLANK=document.createElement('canvas');DEN_BLANK.width=DEN_BLANK.height=1;const DEN_BAR_Y=77;   /* 0.12.648: feet lower than this (in the den picture) stand in front of the bar */
const DENBG=new Image();DENBG.src='crawl_denbg.png?v=__VER__';const DENFG=new Image();DENFG.src='crawl_denfg.png?v=__VER__';   /* 0.12.546 (Kyle): the Hideout den */
function denScene(host,run,picks,givers,onPick){const keys=picks.map(p=>p[0]);const W=171,H=96,top=CFG.H-H;host.style.position='relative';const c=document.createElement('canvas');c.className='cc-fire';c.style.display='block';c.width=W*RES;c.height=H*RES;host.appendChild(c);
  const x=c.getContext('2d');let g;try{const r2=newRun(keys.slice(),null);r2.stage=run.stage;r2.prestige=run.prestige||0;g=new Game({run:r2,slot:null,demo:true,W});}catch(e){c.remove();return;}
  g.enemies=[];g.obst=[];g.mines=[];g.bomblets=[];g.crates=[];g.loot=[];g.proj=[];g.fx=[];g.texts=[];g.pets=[];g.bgImg=DENBG;
  const pos={};for(const [k,si] of picks){const S=DEN_SPOTS[si];if(S)pos[k]=[S[0],S[1],S[0]>85?-1:1];}
  g.heroes.forEach(h=>{const s=pos[h.key]||FL[0];h.x=s[0];h.gy=top+s[1];h.face=s[2];h.alive=true;h.moving=false;h.hp=h.max;h.en=h.enMax||100;h.wanderX=0;h.dodgeX=0;h.plan=null;h.turnT=2+Math.random()*6;});
  for(const h of g.heroes){const s=pos[h.key];if(!s)continue;const b=document.createElement('button');b.className='cc-denhit';b.setAttribute('aria-label',heroDef(h.key).name);
    b.style.cssText=`position:absolute;left:${(s[0]-8)/W*100}%;top:${(s[1]-28)/H*100}%;width:${16/W*100}%;height:${30/H*100}%;background:transparent;border:0;padding:0;margin:0;cursor:pointer;min-height:0`;b.onclick=()=>onPick(h.key);host.appendChild(b);}
  let last=performance.now(),nf=0;
  const frame=now=>{if(!c.isConnected)return;if(document.documentElement.classList.contains('lt-open')){setTimeout(()=>requestAnimationFrame(frame),700);return;}requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);if(dt<1/31)return;last=now;g.t+=dt;
    for(const h of g.heroes){h.animT=0;h.hitFlash=0;h.turnT-=dt;if(h.turnT<0){h.turnT=3+Math.random()*7;if(Math.random()<.5)h.face=-h.face;}}
    if(!(IMG.complete&&DENBG.complete&&DENFG.complete))return;
    /* 0.12.648 (Kyle): the bar counter only covers people standing behind it. Draw the room with everyone behind the bar, then the counter,
       then the people in front of it (on the floor by the stools) on top, with nothing else drawn again. */
    const front=g.heroes.filter(h=>h.alive&&h.gy-top>DEN_BAR_Y);const RR=c.width/W;
    const all=g.heroes;PLATE_OFF=true;try{g.heroes=all.filter(h=>!front.includes(h));drawGame(x,g,W,top);}catch(e){g.heroes=all;PLATE_OFF=false;return;}g.heroes=all;   /* 0.12.652 fix: leave them out of the pass (marking them not-alive drew them as bodies on the floor) */
    x.setTransform(RR,0,0,RR,0,0);x.imageSmoothingEnabled=false;x.drawImage(DENFG,0,0,W,H);   // the bar counter, in front of whoever is behind it
    if(front.length){const back=g.heroes.filter(h=>h.alive&&!front.includes(h)),bg=g.bgImg;try{g.heroes=front;g.bgImg=DEN_BLANK;drawGame(x,g,W,top);}catch(e){}finally{g.heroes=all;g.bgImg=bg;}
      x.setTransform(RR,0,0,RR,0,0);x.imageSmoothingEnabled=false;}
    PLATE_OFF=false;
    x.fillStyle='rgba(6,4,14,.16)';x.fillRect(0,0,W,H);
    x.globalCompositeOperation='lighter';const fl=1+.06*Math.sin(g.t*9)+.04*Math.sin(g.t*23.1);
    let gr=x.createRadialGradient(55,21,1,55,40,60*fl);gr.addColorStop(0,'rgba(255,200,110,.22)');gr.addColorStop(1,'rgba(255,160,60,0)');x.fillStyle=gr;x.fillRect(0,0,W,H);
    nf-=dt;const off=nf<0&&Math.random()<.004;if(off)nf=.12;   // the neon sputters now and then
    if(nf<=0){gr=x.createRadialGradient(132,21,1,132,21,32);gr.addColorStop(0,'rgba(255,70,170,.18)');gr.addColorStop(1,'rgba(255,70,170,0)');x.fillStyle=gr;x.fillRect(90,0,81,50);}
    x.globalCompositeOperation='source-over';if(nf>0){x.fillStyle='rgba(8,4,12,.55)';x.fillRect(110,15,43,10);}
    for(const h of g.heroes){if(!givers.includes(h.key))continue;const s=pos[h.key];if(!s)continue;const q=(run.qOffers||[]).find(o=>o.giver===h.key);const col=q?QDIFF[q.d].c:'#ffd23f';
      const by=s[1]-22+Math.sin(g.t*4+s[0])*1.2;x.font='bold 9px monospace';x.textAlign='center';x.fillStyle='#000';x.fillText('!',s[0]+.6,by+.6);x.fillStyle=col;x.fillText('!',s[0],by);}
    x.setTransform(1,0,0,1,0,0);};
  requestAnimationFrame(frame);}
function showOptions(){   /* 0.12.550 (Kyle): one Options tab for sound, music, Uncensored and Gore (the old top sound bar is gone) */
  let O=root.querySelector('.cc-opts');if(O){O.remove();return;}O=document.createElement('div');O.className='cc-opts';root.appendChild(O);
  const draw=()=>{const s=SLOT(),run=s&&s.run;
    O.innerHTML=`<div class="cc-h" style="margin:0 0 8px">⚙️ OPTIONS</div>
      <div class="cc-or"><span>🎶 Song</span><select data-o="song" style="flex:1;max-width:220px;background:#1e1228;color:#e9e3f2;border:2px solid #3a2450;border-radius:8px;padding:8px">${TRACKS.map((T,i)=>`<option value="${i}" ${i===trackI?'selected':''}>${esc(T.name)} · ${esc(T.info)}</option>`).join('')}</select><button class="cc-btn" data-o="next" title="Next song">⏭</button></div>
      <div class="cc-sub" style="font-size:11px;margin:0 0 10px">Now playing: <b>${esc(TRACKS[trackI].name)}</b> · ${esc(TRACKS[trackI].by)}</div>
      <div class="cc-or"><span>🤬 Uncensored <span class="cc-sub" style="font-size:11px;display:block;margin:0">swearing, trash talk, salty radio</span></span><button class="cc-btn cc-tg ${run&&run.uncensored?'on':''}" data-o="unc" ${run?'':'disabled'}>${run&&run.uncensored?'On':'Off'}</button></div>
      <div class="cc-or"><span>🩸 Gore <span class="cc-sub" style="font-size:11px;display:block;margin:0">red blood and guts (off: green goo)</span></span><button class="cc-btn cc-tg ${run&&run.gore?'on':''}" data-o="gore" ${run?'':'disabled'}>${run&&run.gore?'On':'Off'}</button></div>
      <div class="cc-or"><span>🖍️ Kid Mode <span class="cc-sub" style="font-size:11px;display:block;margin:0">bigger pictures, and the kids' own drawings replace the monsters they've drawn (so far: the bat). Turns off Uncensored and Gore.</span></span><button class="cc-btn cc-tg ${run&&run.kid?'on':''}" data-o="kid" ${run?'':'disabled'}>${run&&run.kid?'On':'Off'}</button></div>
      <div class="cc-or"><span>🗣️ Spoken buttons <span class="cc-sub" style="font-size:11px;display:block;margin:0">in Kid Mode, buttons say their name out loud</span></span><button class="cc-btn cc-tg ${KIDSAY?'on':''}" data-o="say">${KIDSAY?'On':'Off'}</button></div>
      <div class="cc-or"><span>👁️ Color blind colors <span class="cc-sub" style="font-size:11px;display:block;margin:0">swaps the colors that are hard to tell apart</span></span><button class="cc-btn cc-tg ${CBM?'on':''}" data-o="cb">${CBN[CBM]}</button></div>
      ${run?'':'<div class="cc-sub" style="font-size:11px">Start a run to set Uncensored, Gore and Kid Mode (they are saved with each run).</div>'}
      <div class="cc-or" style="flex-wrap:wrap"><span>💾 Move my saves <span class="cc-sub" style="font-size:11px;display:block;margin:0">copy them here, then paste them where you play next (another browser, your phone)</span></span><button class="cc-btn" data-o="copy">📤 Copy</button><button class="cc-btn" data-o="paste" ${CC.game?'disabled title="Finish the stage first"':''}>📥 Paste</button><textarea data-o="box" hidden rows="3" spellcheck="false" placeholder="Paste the save code here" style="flex:1 1 100%;margin-top:6px;background:#120a18;color:#e9e3f2;border:2px solid #3a2450;border-radius:8px;padding:8px;font:11px monospace"></textarea><button class="cc-btn go" data-o="use" hidden>Use these saves</button><small class="cc-sub" data-o="msg" style="flex:1 1 100%;margin:4px 0 0;min-height:14px"></small></div>
      <div class="cc-row" style="margin-top:10px"><button class="cc-btn" data-o="close">✓ Done</button></div>`;
    const q=x=>O.querySelector(`[data-o="${x}"]`);
    q('song').onchange=e=>{trackI=(+e.target.value-1+TRACKS.length)%TRACKS.length;const T=musicNext();flash('♫ '+T.name+' · '+T.info+' · '+T.by,2400);draw();};
    q('next').onclick=()=>{const T=musicNext();flash('♫ '+T.name+' · '+T.info+' · '+T.by,2400);draw();};
    q('unc').onclick=()=>{if(!run)return;run.uncensored=!run.uncensored;if(run.uncensored)run.kid=false;persist();draw();};
    q('kid').onclick=()=>{if(!run)return;run.kid=!run.kid;if(run.kid){run.uncensored=false;run.gore=false;}persist();draw();root.classList.toggle('kid',!!run.kid);};   /* 0.12.666 Kid Mode only runs with swearing and blood off */
    q('gore').onclick=()=>{if(!run)return;run.gore=!run.gore;if(run.gore)run.kid=false;persist();draw();};
    q('say').onclick=()=>{KIDSAY=!KIDSAY;try{localStorage.setItem('cc-kidsay',KIDSAY?'1':'0');}catch(_){}draw();};q('cb').onclick=()=>{setCB((CBM+1)%3);draw();if(run&&!CC.game&&!panel.hidden&&panel.querySelector('.ct-g'))showCamp();};
    /* 0.12.974: every save on this device as one line of text, and back again */
    const tell=t=>q('msg').textContent=t;q('copy').onclick=async()=>{try{persist();}catch(e){}try{const c=await saveOut();let ok=false;try{await navigator.clipboard.writeText(c);ok=true;}catch(e){}if(ok)tell('Copied. Paste it where you want to play.');else{const b=q('box');b.hidden=false;b.value=c;b.focus();b.select();tell('Copy the text in the box.');}}catch(e){tell('That didn\'t work in this browser.');}};
    q('paste').onclick=async()=>{const b=q('box');b.hidden=false;q('use').hidden=false;b.value='';try{const t=await navigator.clipboard.readText();if(/^CC1:/.test(t.trim()))b.value=t.trim();}catch(e){}b.focus();tell(b.value?'Found a save code. These saves will replace the ones on this device.':'Paste the code in the box. Those saves will replace the ones on this device.');};
    q('use').onclick=async e=>{const b=e.currentTarget;let d;try{d=await saveIn(q('box').value);}catch(x){return tell('That isn\'t a whole save code. Copy it again.');}if(!confirmInline(b,'Replace the saves here?'))return;try{localStorage.setItem('cc-save-before',JSON.stringify(Save.load()));}catch(x){}Save.write(d);CC.data=Save.load();CC.game=null;CC.slotIdx=null;O.remove();showWho();campToast('💾 Your saves are here');};
    q('close').onclick=()=>O.remove();};
  draw();}
const b64_=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s);};
async function saveOut(){const r=new Response(new Blob([JSON.stringify(Save.load())]).stream().pipeThrough(new CompressionStream('gzip')));return 'CC1:'+b64_(new Uint8Array(await r.arrayBuffer()));}
async function saveIn(t){t=String(t).replace(/\s+/g,'');if(!t.startsWith('CC1:'))throw 0;const u=Uint8Array.from(atob(t.slice(4)),c=>c.charCodeAt(0));const d=JSON.parse(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text());if(!d||typeof d.players!=='object'||!Object.values(d.players).some(p=>p&&Array.isArray(p.slots)))throw 0;return d;}
function campScene(host,run){const W=171,H=96;const c=document.createElement('canvas');c.className='cc-fire';c.width=W*RES;c.height=H*RES;host.appendChild(c);
  const x=c.getContext('2d');let g;try{const r2=newRun(run.team.slice(),null);r2.stage=run.stage;r2.prestige=run.prestige||0;g=new Game({run:r2,slot:null,demo:true,W});}catch(e){c.remove();return;}
  g.enemies=[];g.obst=[];g.mines=[];g.bomblets=[];g.crates=[];g.loot=[];g.proj=[];g.fx=[];g.texts=[];
  const fx=90,fgy=CFG.H-H+80;g.camp={x:fx,gy:fgy,t:1,life:99,state:'burn',A:{}};g.bgImg=CAMPBG;   // the painting's fire pit
  const spots=[[fx-30,fgy+7,1],[fx+30,fgy+7,-1],[fx-14,fgy-6,1]];
  g.heroes.forEach((h,i)=>{const s=spots[i]||spots[0];h.x=s[0];h.gy=s[1];h.face=s[2];h.alive=true;h.moving=false;h.hp=h.max;h.en=h.enMax||100;h.wanderX=0;h.dodgeX=0;h.plan=null;if(h.key==='pirate')h.par={x:h.x-2*h.face,y:h.gy-26.5,land:1,face:h.face,st:'fly'};});   /* 0.12.972: Hardtack naps on his shoulder by the fire */
  {const kt=upgT(run,'kennel');if(kt){try{g.pets=[];const n=kt>=4?2:1;const ds=[[fx+16,fgy+10,-1],[fx-46,fgy+10,1]];for(let i=0;i<n;i++){const d=g.spawnDog(kt,i,1);if(d){d.x=ds[i][0];d.gy=ds[i][1];d.face=ds[i][2];d.moving=false;d.plan=null;d.alive=true;}}}catch(e){}}}   /* 0.12.308 (Kyle): the doggos hang out at the campfire once the Kennel is built */
  const KX=150,KY=fgy-(CFG.H-H)+7;c.style.cursor='default';
  const inK=e=>{const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*W,py=(e.clientY-r.top)/r.height*H;return px>KX-15&&px<KX+15&&py>KY-22&&py<KY+4;};
  c.addEventListener('mousemove',e=>{c.style.cursor=upgT(run,'kennel')&&inK(e)?'pointer':'default';});c.addEventListener('click',e=>{if(upgT(run,'kennel')&&inK(e))showKennelBook(run);});
  const stars=[...Array(34)].map(()=>[60+Math.random()*60,30+Math.random()*50,Math.random()]);   // embers drifting up from the fire
  let last=performance.now();
  const frame=now=>{if(!c.isConnected)return;if(document.documentElement.classList.contains('lt-open')){setTimeout(()=>requestAnimationFrame(frame),700);return;}requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);if(dt<1/31)return;last=now;
    g.t+=dt;g.camp.t+=dt;for(const h of g.heroes){h.walkT=(h.walkT||0);h.animT=0;h.hitFlash=0;}
    if(!(IMG.complete&&CAMPBG.complete))return;PLATE_OFF=true;try{drawGame(x,g,W,CFG.H-H);}catch(e){PLATE_OFF=false;return;}PLATE_OFF=false;
    const RR=c.width/W;x.setTransform(RR,0,0,RR,0,0);
    if(upgT(run,'kennel')){const RR0=c.width/W;x.setTransform(RR0,0,0,RR0,0,0);drawDoghouse(x,KX,KY,g.t,true);}   /* 0.12.456 (Kyle): only once the Kennel is built */   /* 0.12.446 (Kyle): the kennel beside the fire, under the night shade */
    x.globalCompositeOperation='source-over';x.fillStyle='rgba(4,2,14,.18)';x.fillRect(0,0,W,H);   // the painting is already night: only a light shade
    for(const s of stars){const life=(g.t*.35+s[2])%1;const ex=fx+(s[0]-90)*.35*life+Math.sin(g.t*3+s[2]*20)*2,ey=(fgy-(CFG.H-H))-6-life*55;x.globalAlpha=(1-life)*(.5+.5*Math.sin(g.t*14+s[2]*30));x.fillStyle=life<.3?'#fff2b0':'#ff9a40';x.fillRect(ex,ey,.8,.8);}x.globalAlpha=1;   // sparkling embers
    const fy=fgy-(CFG.H-H)-6,fl=1+.07*Math.sin(g.t*11)+.05*Math.sin(g.t*17.3);
    x.globalCompositeOperation='lighter';
    let gr=x.createRadialGradient(fx,fy,1,fx,fy,78*fl);gr.addColorStop(0,'rgba(255,160,60,.6)');gr.addColorStop(.35,'rgba(255,110,30,.22)');gr.addColorStop(1,'rgba(255,80,20,0)');x.fillStyle=gr;x.fillRect(0,0,W,H);
    gr=x.createRadialGradient(fx,fy+2,0,fx,fy+2,14*fl);gr.addColorStop(0,'rgba(255,230,150,.7)');gr.addColorStop(1,'rgba(255,140,40,0)');x.fillStyle=gr;x.fillRect(fx-20,fy-20,40,40);
    x.globalCompositeOperation='source-over';
    gr=x.createLinearGradient(0,0,W,0);gr.addColorStop(0,'rgba(4,2,10,.75)');gr.addColorStop(.25,'rgba(4,2,10,0)');gr.addColorStop(.75,'rgba(4,2,10,0)');gr.addColorStop(1,'rgba(4,2,10,.75)');x.fillStyle=gr;x.fillRect(0,0,W,H);   // vignette
  };requestAnimationFrame(frame);}
/* 0.12.335 talent tree v2 overlay. Tap a talent to see everything about it (per-rank numbers, your current rank lit up, why it's locked);
   tap it again or hit + to put a point in. Lines show how the tiers link: capstones pull from the two talents above them, and a red dashed line
   shows the far-side T4 talent a T3 capstone locks. On narrow screens the 3 branches become tabs. Spending, taking back and resetting is free. */
function treeHL(t){return roleKw(esc(t).replace(/⟦([^⟧]*)⟧/g,'<b class="tq-on">$1</b>'));}
/* 0.12.395 (Kyle) TALENTS v3: laid out like the old WoW talent calculator. Three trees side by side, each on its own painted backdrop,
   7 tiers x 4 columns of square talent buttons with a rank badge (0/5). Gold arrows show which talent unlocks which. */
/* 0.12.565 (Kyle) the v6 sideways tree: mastery bar with module slots on top, 8 columns that scroll sideways, chains drawn as lines */
function tree6Css(){if(!document.getElementById('cc-tree6-css')){const st=document.createElement('style');st.id='cc-tree6-css';st.textContent=`
    #cc-tree .t6cols{position:relative;margin:0 34px 0 34px}
    #cc-tree .t6col{display:flex;flex-direction:column;gap:12px;align-items:center;min-width:64px;padding:6px 4px 10px;border-radius:10px;border:1px solid #2e2240;background:#0c0812aa;position:relative;z-index:1}
    #cc-tree .t6col.lock{opacity:.45}#cc-tree .t6gap{width:var(--ts,46px);height:var(--ts,46px)}
    #cc-tree .t6col h5{margin:0;font:700 10px monospace;color:#c9b8e0;text-align:center;white-space:nowrap}
    #cc-tree .t6bar{position:relative;height:16px;border-radius:8px;background:#1a1024;border:1px solid #4a3e58;overflow:visible;flex:1}
    #cc-tree .t6fill{position:absolute;left:0;top:0;bottom:0;border-radius:8px;background:linear-gradient(90deg,#7a2bd8,#c890ff)}
    #cc-tree .t6tick{position:absolute;top:-3px;bottom:-3px;width:2px;background:#ffd23f}
    #cc-tree .t6mod{position:absolute;top:20px;transform:translateX(-50%);font:700 10px monospace;padding:2px 5px;border-radius:6px;border:1px solid #4a3e58;background:#120a18;color:#9d8fb0;cursor:pointer;white-space:nowrap}
    #cc-tree .t6mod.open{border-color:#a6ff2e;color:#a6ff2e}#cc-tree .t6mod.set{border-color:#ffd23f;color:#ffd23f}
    #cc-tree .tt.k-mild{border-radius:50%;border-color:#7ad8ff}#cc-tree .tt.k-big{border-radius:50%;width:calc(var(--ts,46px)*1.15);height:calc(var(--ts,46px)*1.15)}
    #cc-tree .tt.k-add{border-style:dashed}#cc-tree .tt.k-act{border-color:#ff9a3a}
    #cc-tree .gd{background:radial-gradient(ellipse at 50% 35%,#2a1a30 0%,#120b16 55%,#07040a 100%)}
    #cc-tree .gd:before{content:'';position:fixed;inset:0;pointer-events:none;background:repeating-linear-gradient(35deg,rgba(255,255,255,.014) 0 2px,transparent 2px 6px),repeating-linear-gradient(-55deg,rgba(0,0,0,.18) 0 1px,transparent 1px 7px);z-index:0}
    #cc-tree .gdhead{flex:none;position:sticky;top:0;z-index:6;display:flex;align-items:center;gap:8px;padding:8px 10px;background:linear-gradient(180deg,#2a1d14,#150e0a);border-bottom:2px solid #6b5438;box-shadow:0 2px 0 #1a120c,0 6px 16px #000a}
    #cc-tree .gdplate{padding:5px 12px;border:2px solid #6b5438;border-radius:4px;background:linear-gradient(180deg,#3a2a1c,#1c130d);box-shadow:inset 0 0 0 1px #2a1c12,inset 0 1px 0 #8a6c48;color:#f0d8a8;font:700 13px Georgia,serif;text-shadow:0 1px 0 #000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    #cc-tree .gdpts b{color:#a6ff2e;font-size:15px}#cc-tree .gdsub{font:400 11px Georgia,serif;color:#b89c78}
    #cc-tree .gdbtn{font:700 12px Georgia,serif;border:2px solid #6b5438;background:linear-gradient(180deg,#3a2a1c,#1c130d);color:#f0d8a8}#cc-tree .gdx{min-width:40px;font-size:18px;line-height:1}
    #cc-tree .gdframe{position:relative;z-index:1;display:flex;gap:10px;margin:10px;padding:10px;border:3px solid #5a4630;border-radius:6px;background:linear-gradient(180deg,rgba(20,12,18,.92),rgba(10,6,10,.95));box-shadow:inset 0 0 0 1px #c8a06055,inset 0 0 0 4px #1a120c,inset 0 0 60px #000,0 10px 30px #000c}
    #cc-tree .gdleft{flex:0 0 auto;display:flex;flex-direction:column;gap:8px;width:118px}
    #cc-tree .gdport{height:150px;border:3px solid #6b5438;border-radius:4px;background:radial-gradient(ellipse at 50% 70%,#5a2a18 0%,#2a1410 45%,#0c0608 100%);box-shadow:inset 0 0 0 1px #c8a06066,inset 0 0 30px #000,0 4px 10px #000;display:flex;align-items:flex-end;justify-content:center;overflow:hidden}
    #cc-tree .gdport canvas{image-rendering:pixelated;filter:drop-shadow(0 0 8px #ff8a3a55)}
    #cc-tree .gdstats{display:grid;grid-template-columns:1fr 1fr;gap:4px}
    #cc-tree .gdstats span{display:flex;justify-content:space-between;gap:4px;padding:4px 5px;border:1px solid #5a4630;border-radius:3px;background:#1a110c;font:700 11px monospace;color:#c8b090}
    #cc-tree .gd .t6cols{margin:0}
    #cc-tree .gdnode{position:absolute;transform:translate(-50%,-50%);z-index:3}
    #cc-tree .gdguide{position:absolute;top:0;bottom:0;width:60px;border-radius:8px;background:linear-gradient(180deg,transparent,#00000044 10%,#00000044 90%,transparent);transform:translateX(-50%)}   /* 0.12.680 (Kyle): every tier gets the same dark column, open or locked */
    #cc-tree .gdguide.lock{background:linear-gradient(180deg,transparent,#00000077 10%,#00000077 90%,transparent)}
    #cc-tree .gd .tt{border-radius:50%;border:2px solid #6b5438;background:radial-gradient(circle at 50% 38%,#3a2c26,#120c0c 75%);box-shadow:0 0 0 2px #120c08,inset 0 0 0 2px #2a2018,inset 0 0 12px #000,0 4px 8px #000c}
    #cc-tree .gd .tt.k-big,#cc-tree .gd .tt.k-mild,#cc-tree .gd .tt.k-cap,#cc-tree .gd .tt.k-act{border-radius:5px;border-width:3px;border-color:#8a6c48;background:linear-gradient(160deg,#4a3424,#140c08)}
    #cc-tree .gd .tt.k-big{width:calc(var(--ts,46px)*1.18);height:calc(var(--ts,46px)*1.18)}
    #cc-tree .gd .tt.k-mild{border-color:#7ab8d8}
    #cc-tree .gd .tt.k-add{border-style:solid;border-color:#a080c8}
    #cc-tree .gd .tt.off{filter:grayscale(.9) brightness(.5)}
    #cc-tree .gd .tt.can{border-color:#a6ff2e;box-shadow:0 0 0 2px #120c08,inset 0 0 12px #000,0 0 10px #a6ff2e66}
    #cc-tree .gd .tt.got{border-color:#e8b850;background:radial-gradient(circle at 50% 38%,#6a4a1c,#1c1206 75%);box-shadow:0 0 0 2px #120c08,inset 0 0 10px #000,0 0 12px #ffc04088}
    #cc-tree .gd .tt.full{border-color:#ffd870;box-shadow:0 0 0 2px #120c08,inset 0 0 10px #ffd23f44,0 0 16px #ffd23faa}
    #cc-tree .gd .trk{right:50%;bottom:-11px;transform:translateX(50%);border-color:#5a4630;background:#0c0806;color:#b89c78}
    #cc-tree .gdbarrow{position:relative;display:flex;align-items:center;padding:192px 0 34px;margin-top:4px}#cc-tree .gdpm{position:absolute;top:166px;display:flex;flex-direction:column;gap:5px;z-index:5}#cc-tree .gdmod{position:absolute;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;cursor:pointer;z-index:2}
    #cc-tree .gdmod.r1{top:-60px;z-index:4}#cc-tree .gdmod.r2{top:-116px}#cc-tree .gdmod.r3{top:-176px}#cc-tree .gdmod.r3:before{height:30px;top:30px}#cc-tree .gdmod.lk .gdms{border-color:#5a8aa0;font-size:13px}#cc-tree .gdmod.lk.got .gdms{border-color:#7ad8ff;color:#7ad8ff}#cc-tree .gdmod.lk.sel .gdms{outline:2px solid #fff}
    #cc-tree .gdmod:before{content:'';position:absolute;left:50%;top:30px;width:2px;transform:translateX(-50%);background:#6b5438;z-index:-1}#cc-tree .gdmod.r1:before{height:30px}#cc-tree .gdmod.r2:before{height:86px}
    #cc-tree .gdms{width:30px;height:30px;box-sizing:border-box;border-radius:50%;border:2px solid #6b5438;background:radial-gradient(circle at 50% 38%,#3a2c26,#120c0c 75%);box-shadow:0 0 0 2px #120c08,inset 0 0 8px #000,0 3px 6px #000c;display:flex;align-items:center;justify-content:center;font:700 10px Georgia,serif;color:#b89c78}
    #cc-tree .gdmod.ab .gdms{border-radius:5px;border-width:3px;border-color:#8a6c48;background:linear-gradient(160deg,#4a3424,#140c08);font-size:15px}
    #cc-tree .gdmod.qk .gdms{border-color:#9a5a80;font-size:14px}
    #cc-tree .gdmod.open .gdms{border-color:#a6ff2e;color:#a6ff2e;box-shadow:0 0 0 2px #120c08,inset 0 0 8px #000,0 0 10px #a6ff2e77}
    #cc-tree .gdmod.set .gdms{border-color:#e8b850;color:#ffd870;background:radial-gradient(circle at 50% 38%,#6a4a1c,#1c1206 75%);box-shadow:0 0 0 2px #120c08,inset 0 0 8px #000,0 0 12px #ffc04088}
    #cc-tree .gdmod.ab.set .gdms{border-color:#7ad8ff;box-shadow:0 0 0 2px #120c08,inset 0 0 8px #000,0 0 12px #7ad8ff88}
    #cc-tree .gdmod.qk.set .gdms{border-color:#ff9ad8;color:#ff9ad8;box-shadow:0 0 0 2px #120c08,inset 0 0 8px #000,0 0 12px #ff9ad888}
    #cc-tree .gdmod.lock .gdms{filter:grayscale(.9) brightness(.55);font-size:11px}
    #cc-tree .gdmod:hover .gdms{transform:scale(1.08)}
    #cc-tree .gdml{margin-top:3px;font:700 9px Georgia,serif;color:#b89c78;background:#0c0806;border:1px solid #5a4630;border-radius:3px;padding:0 4px;white-space:nowrap;max-width:84px;overflow:hidden;text-overflow:ellipsis}
    #cc-tree .gdmod.set .gdml{color:#ffd870}#cc-tree .gdmod.ab.set .gdml{color:#7ad8ff}#cc-tree .gdmod.qk.set .gdml{color:#ff9ad8}#cc-tree .gdmod.open .gdml{color:#a6ff2e}
    #cc-tree .gdrow{position:absolute;height:2px;background:#3a2c1e;z-index:1;pointer-events:none}#cc-tree .gdrow.r1{top:-46px}#cc-tree .gdrow.r2{top:-102px}
    #cc-tree .gdrow.lit{background:linear-gradient(90deg,#c88a2a,#ffd870);box-shadow:0 0 6px #ffc04088}
    #cc-tree .gdpm .cc-btn{min-width:36px;height:32px;padding:0 6px;font-size:18px;font-weight:800;line-height:1}#cc-tree .gdpm.l{left:-50px}#cc-tree .gdpm.r{right:-50px}   /* 0.12.610 (Kyle): + over − on both ends of the bar */
    #cc-tree .gd .t6bar{height:14px;border-radius:3px;background:linear-gradient(180deg,#0a0604,#1e140e);border:2px solid #6b5438;box-shadow:inset 0 2px 4px #000,0 0 0 1px #1a120c}
    #cc-tree .gd .t6fill{border-radius:2px;background:linear-gradient(180deg,#ffe08a,#c88a2a 55%,#8a5a18);box-shadow:0 0 10px #ffc04088}
    #cc-tree .gd .t6tick{background:#c8a060;width:2px}
    #cc-tree .gdnum{position:absolute;top:20px;transform:translateX(-50%);font:700 11px Georgia,serif;color:#8a7050;padding:1px 5px;border:1px solid #4a3828;border-radius:3px;background:#140c08}
    #cc-tree .gdnum.on{color:#a6ff2e;border-color:#6b5438}
    #cc-tree .gd .t6mod{top:-26px;border-color:#5a4630;background:#1a110c;color:#b89c78;font:700 10px Georgia,serif}
    #cc-tree .gd .t6mod.open{border-color:#a6ff2e;color:#a6ff2e}#cc-tree .gd .t6mod.set{border-color:#e8b850;color:#ffd870}
    #cc-tree .gdinfo{flex:none;position:sticky;bottom:0;z-index:6;border-top:2px solid #6b5438;background:linear-gradient(180deg,#1c130d,#0c0806);padding:8px 12px;min-height:56px;box-shadow:0 -6px 16px #000a}
    @media (max-width:700px){#cc-tree .gdleft{width:84px}#cc-tree .gdport{height:96px}#cc-tree .gdstats{grid-template-columns:1fr}}
    @media (max-height:520px){#cc-tree .gdhead{padding:4px 8px}#cc-tree .gdplate{padding:3px 8px;font-size:12px}#cc-tree .gdframe{margin:6px;padding:6px}#cc-tree .gdleft{width:80px;gap:4px}#cc-tree .gdport{height:74px}#cc-tree .gdstats{grid-template-columns:1fr;gap:2px}#cc-tree .gdstats span{padding:2px 4px;font-size:10px}#cc-tree .gdinfo{max-height:70px;overflow-y:auto;padding:4px 10px;min-height:0}#cc-tree .gdinfo .cc-sub{font-size:10.5px!important;padding:2px!important}}`;document.head.appendChild(st);}}
function showTree6(k,L,ov){const T=TREES[k][0],D=TREE6[k];let sel=null;ov.style.background='linear-gradient(180deg,#160b20,#07040b)';
  tree6Css();
  const onRs=()=>draw();window.addEventListener('resize',onRs);
  const close=()=>{ov.remove();window.removeEventListener('resize',onRs);showCamp();};
  const draw=()=>{LINK_H=L;const tr=L.tree||{},fr=talFree(L),tot=treePts(L),m=L.mast||0,open=tree6Open(L);const nm=(CHAR[k]||{}).name||k;const OW=ov.clientWidth||window.innerWidth;const sm=OW<700;
    ov.style.setProperty('--ts',(sm?40:46)+'px');
    const SS=heroStats(k,L,null);
    const tile=n=>{const rk=tr[n.id]||0,can=rk<n.max&&treeCan(k,L,n.id);const lock=n.c6>open;
      const cls=['tt','k-'+n.kind6,rk?'got':'',rk>=n.max?'full':'',can&&fr?'can':'',(!rk&&!can)?'off':'',sel===n.id?'sel':''].filter(Boolean).join(' ');
      return `<div class="${cls}" data-n="${n.id}" title="${esc(n.name)}">${n.icon}<span class="trk">${rk}/${n.max}</span></div>`;};
    /* 0.12.598 (Kyle) Grim Dawn look: no column boxes, compact rows (empty rows dropped), nodes as framed sockets on a dark panel */
    const vis=T.nodes.filter(n=>n.c6>0);   /* 0.12.667 (Kyle): pack each tier's talents into the top rows (no empty gaps); a talent that needs one in an earlier tier keeps that one's row if it's free */
    const RW={};{const used={};for(let c=1;c<=8;c++){const col=vis.filter(n=>n.c6===c).sort((a,b)=>a.r6-b.r6);used[c]=new Set();
        for(const n of col){const q=(n.req6||[]).map(id=>RW[id]).find(r=>r!=null&&!used[c].has(r));if(q!=null){RW[n.id]=q;used[c].add(q);}}
        for(const n of col){if(RW[n.id]!=null)continue;let r=0;while(used[c].has(r))r++;RW[n.id]=r;used[c].add(r);}}}
    const R=Math.max(1,...vis.map(n=>RW[n.id]+1));
    const OH=ov.clientHeight||window.innerHeight,rowH=Math.max(sm?44:50,Math.min(sm?60:74,Math.floor((OH-(sm?300:340))/Math.max(1,R))));ov.style.setProperty('--ts',(sm?38:Math.min(48,rowH-12))+'px');
    const cols=[];for(let c=1;c<=8;c++){const x=(TREE6_COL[c-1]/TREE6_BAR*100).toFixed(2);cols.push(`<div class="gdguide${c>open?' lock':''}" style="left:${x}%"></div>`);
      for(const n of vis.filter(n=>n.c6===c))cols.push(`<div class="gdnode" style="left:${x}%;top:${RW[n.id]*rowH+rowH/2}px">${tile(n)}</div>`);}
    const short=s=>{s=String(s).replace(/_/g,' ');return s.length>11?s.slice(0,10)+'…':s;};   /* 0.12.611 (Kyle): modules are real sockets like the talent nodes, with a stem to their tick and a link line per row */
    const abTicks=AB6_SLOTS.map((q,i)=>{const x=q/TREE6_BAR*100,v=(L.ab6||{})[i+1],on=m>=q,P=(POOL6[k]||[]).find(o=>o.key===v);return `<div class="t6tick" style="left:${x}%;background:#7ad8ff;width:3px"></div><div class="gdmod r2 ab ${v?'set':on?'open':'lock'}" data-ab6="${i+1}" style="left:${x}%" title="Ability slot ${i+1}: pick an ability or passive"><div class="gdms">${v&&P?P.icon:on?'⚔':'🔒'}</div><span class="gdml">${v&&P?esc(short(P.name)):on?'ability':q}</span></div>`;}).join('')+`${(()=>{let o='';AB6_SLOTS.forEach((q,si)=>{const v=(L.ab6||{})[si+1];if(!v||m<q)return;const P=linkPlan(k,v);const x0=q/TREE6_BAR*100,nP=P.length;P.forEach((Lk,j)=>{const x=x0,tp=-176-j*58;   /* 0.12.679: links stack straight up above their slot, so 6 slots fit */const id='lk'+(si+1)+'_'+j,rk=tr[id]||0,can=rk<Lk.max&&treeCan(k,L,id);o+=`<div class="gdmod r3 lk ${rk>=Lk.max?'set':rk?'got':can&&fr?'open':'lock'}${sel===id?' sel':''}" data-n="${id}" style="left:${x}%;top:${tp}px" title="${esc(Lk.nm)}"><div class="gdms">${Lk.ic}</div><span class="gdml">${rk}/${Lk.max}</span></div>`;});});return o;})()}<div class="gdrow r2" style="left:${AB6_SLOTS[0]/TREE6_BAR*100}%;width:${(AB6_SLOTS[AB6_SLOTS.length-1]-AB6_SLOTS[0])/TREE6_BAR*100}%"></div><div class="gdrow r2 lit" style="left:${AB6_SLOTS[0]/TREE6_BAR*100}%;width:${Math.max(0,Math.min(m,AB6_SLOTS[AB6_SLOTS.length-1])-AB6_SLOTS[0])/TREE6_BAR*100}%"></div>`;
    const qx=QUIRK6_AT/TREE6_BAR*100,qOn=m>=QUIRK6_AT,qv=L.quirk&&INSP_PASSIVE[L.quirk];
    const quirkTick=`<div class="t6tick" style="left:${qx}%;background:#ff9ad8;width:3px"></div><div class="gdmod r2 qk ${qv?'set':qOn?'open':'lock'}" data-quirk="1" style="left:${qx}%" title="Quirk module: 1 point for a survival passive"><div class="gdms">${qOn||qv?'✦':'🔒'}</div><span class="gdml">${qv?esc(short(qv[0])):qOn?'quirk 1pt':QUIRK6_AT}</span></div>`;
    const MC=TREE6_COL.slice(1);const ticks=MC.map((q,i)=>{const c=i+2,x=q/TREE6_BAR*100,st=(L.mod6||{})[c],on=m>=q;return `<div class="t6tick" style="left:${x}%"></div><div class="gdmod r1 ${st?'set':on?'open':'lock'}" data-mod="${c}" style="left:${x}%" title="Module: tap to pick a stat for +${TREE6_MOD}"><div class="gdms">${st?st:on?'＋':'🔒'}</div><span class="gdml">${st?'+'+TREE6_MOD:on?'stat':q}</span></div>`;}).join('')+`<div class="gdrow r1" style="left:${MC[0]/TREE6_BAR*100}%;width:${(MC[MC.length-1]-MC[0])/TREE6_BAR*100}%"></div><div class="gdrow r1 lit" style="left:${MC[0]/TREE6_BAR*100}%;width:${Math.max(0,Math.min(m,MC[MC.length-1])-MC[0])/TREE6_BAR*100}%"></div>`;
    const N=sel&&treeNode(k,sel);let info=`<div class="cc-sub" style="font-size:11.5px;text-align:center;padding:4px">Tap a talent or slot to read it.</div>`;   /* 0.12.679 (Kyle): the long how-to paragraph is gone, it ate a third of the phone screen */
    const NL=N&&N.link6?linkOf(k,L,N):null;const NV=N&&NL?Object.assign({},N,{name:NL.nm,icon:NL.ic,max:NL.max,kind6:'link',c6:'module '+N.link6.s}):N;
    if(N){const N0=N;{const N=NV;const rk=tr[N.id]||0,why=rk>=N.max?'':treeCanWhy(k,L,N.id),cr=treeCanRemove(k,L,N.id);const kind={act:'New active',pas:'Passive',tal:'Talent',add:`${(CHAR[k]||{}).name||k}-only add-on`,cap:'Capstone',link:'Module link',mild:'New active',big:'Ultimate'}[N.kind6]||'Talent';
      const reqs=(N.req6||[]).map(q=>{const Q0=treeNode(k,q),QL=Q0&&Q0.link6?linkOf(k,L,Q0):null,Q=QL?{icon:QL.ic,name:QL.nm}:Q0;return `${Q.icon} ${esc(Q.name)} ${(tr[q]||0)?'✓':'needs 1 point'}`;}).join(' + ');
      info=`<div style="display:flex;gap:10px;align-items:flex-start"><div style="font-size:30px;line-height:1">${N.icon}</div><div style="flex:1;min-width:0">
        <div style="font-weight:800;color:${N.maj?'#ffd23f':'#e8dff5'}">${esc(N.name.replace(/_/g,' '))} <span style="font:700 11px monospace;color:#9d8fb0">Rank ${rk}/${N.max}</span> <span class="cc-sub" style="font-size:10.5px">${kind} · ${N.link6?'Ability slot '+N.link6.s:'Tier '+N.c6}</span></div>
        <div style="font-size:12.5px;line-height:1.4;margin-top:2px">${treeHL(treeTxt(k,N,rk||1))}</div>
        ${reqs?`<div style="font-size:11px;color:#c9b8e0;margin-top:3px">➜ Needs: ${reqs}</div>`:''}
        ${why?`<div style="font-size:11px;color:#ff9ab8;margin-top:3px">⚠ ${esc(why)}</div>`:''}</div>
        <div style="display:flex;flex-direction:column;gap:4px"><button class="cc-btn go" data-add ${rk<N.max&&!why?'':'disabled'} style="min-width:46px;font-size:16px">+</button><button class="cc-btn" data-rm ${cr?'':'disabled'} style="min-width:46px;font-size:16px">−</button></div></div>`;}}
    const sx=(ov.querySelector('.t6sc')||{}).scrollLeft||0,sy=(ov.querySelector('.tsc')||{}).scrollTop||0;
    const tickLbl=TREE6_COL.map((q,i)=>`<span class="gdnum${m>=q?' on':''}" style="left:${(q/TREE6_BAR*100).toFixed(2)}%">${q||1}</span>`).join('')+`<span class="gdnum${m>=TREE6_BAR?' on':''}" style="left:100%">${TREE6_BAR}</span>`;
    ov.innerHTML=`<div class="tsc gd" style="position:absolute;inset:0;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;color:#e8dff5;display:flex;flex-direction:column">
      <div class="gdhead">
        <div class="gdplate" style="flex:1;min-width:0;text-align:left"><b style="font-size:${sm?14:17}px">${esc(nm)}</b> <span class="gdsub">Mastery ${m}/${TREE6_BAR} · LV ${L.lvl||1}</span></div>
        <div class="gdplate gdpts">Points Available: <b>${fr}</b><span class="gdsub"> / ${tot}</span></div>
        <button class="cc-btn gdbtn" data-treset ${treeSpent(L)?'':'disabled'}>Undo Points</button>
        <button class="cc-btn go gdx" data-tclose title="Close">✕</button></div>
      <div class="gdframe">
        <div class="gdleft">
          <div class="gdport"></div>
          <div class="gdstats">${STAT_ORD.map(n=>{const b=SS.base[STATS6.indexOf(n)],t=SS.tot[n];return `<span title="${esc(STAT6_TIP[n])} · started at ${b}, +${Math.round((t-b)*10)/10} from mastery and modules">${SL(n)}<b style="color:${t>b?'#a6ff2e':'#e8dff5'}">${Math.round(t*10)/10}</b></span>`;}).join('')}</div></div>
        <div class="t6sc" style="flex:1;min-width:0;overflow-x:auto;-webkit-overflow-scrolling:touch;position:relative"><div style="min-width:${sm?800:860}px;position:relative;padding:10px 56px 0">
          <div class="gdgrid" style="position:relative"><svg class="t6lines" style="position:absolute;left:0;top:0;pointer-events:none;z-index:2"></svg><div class="t6cols" style="position:relative;height:${R*rowH}px">${cols.join('')}</div></div>
          <div class="gdbarrow">${['l'].map(sd=>`<div class="gdpm ${sd}"><button class="cc-btn go" data-bp ${fr&&m<TREE6_BAR?'':'disabled'}>+</button><button class="cc-btn" data-bm ${m>0?'':'disabled'}>−</button></div>`).join('')}<div class="t6bar"><div class="t6fill" style="width:${m/TREE6_BAR*100}%"></div>${ticks}${abTicks}${quirkTick}${tickLbl}</div><div class="gdpm r"><button class="cc-btn go" data-bp ${fr&&m<TREE6_BAR?'':'disabled'}>+</button><button class="cc-btn" data-bm ${m>0?'':'disabled'}>−</button></div></div>
        </div></div></div>
      <div style="flex:1"></div>
      <div class="gdinfo">${info}</div></div>`;
    {const pc=ov.querySelector('.gdport');if(pc){try{const B=pc.getBoundingClientRect();pc.appendChild(idlePortrait(k,Math.max(40,Math.round(B.width-8)),Math.max(40,Math.round(B.height-6))));}catch(e){}}}
    /* 0.12.660 (Kyle, phone): shrink the tree to fit the screen top to bottom (it still scrolls sideways) so the talent text is always visible */
    {const sv0=ov.querySelector('.tsc'),fr0=ov.querySelector('.gdframe'),inf=ov.querySelector('.gdinfo'),hd=ov.querySelector('.gdhead');if(sv0&&fr0){fr0.style.zoom='';const room=sv0.clientHeight-(hd?hd.offsetHeight:0)-(inf?inf.offsetHeight:0)-6,h0=fr0.offsetHeight;if(h0>room&&room>100)fr0.style.zoom=String(Math.max(.5,room/h0));}}
    const scE=ov.querySelector('.t6sc');if(scE)scE.scrollLeft=sx;const sv=ov.querySelector('.tsc');if(sv)sv.scrollTop=sy;
    ov.querySelectorAll('[data-n]').forEach(e=>{e.onclick=()=>{const id=e.dataset.n;if(sel===id){if(treeAdd(k,L,id)){sfx('level');persist();}}sel=id;draw();};e.oncontextmenu=ev=>{ev.preventDefault();sel=e.dataset.n;if(treeRemove(k,L,sel))persist();draw();};});
    ov.querySelectorAll('[data-mod]').forEach(e=>e.onclick=ev=>{ev.stopPropagation();const c=+e.dataset.mod;if((L.mast||0)<TREE6_COL[c-1])return;const old=ov.querySelector('.t6pick');if(old)old.remove();
      const pk=document.createElement('div');pk.className='t6pick';pk.style.cssText='position:fixed;z-index:9100;left:50%;top:30%;transform:translateX(-50%);background:#1a0f24;border:2px solid #a6ff2e;border-radius:12px;padding:10px;display:grid;grid-template-columns:repeat(3,1fr);gap:6px;box-shadow:0 0 30px #000;min-width:240px';
      pk.innerHTML=`<div style="grid-column:1/-1;font-weight:800;color:#e8dff5;text-align:center">Module ${c-1}: pick a stat for +${TREE6_MOD}</div>`+STAT_ORD.map(n=>`<button class="cc-btn${(L.mod6||{})[c]===n?' go':''}" data-pk="${n}" title="${esc(STAT6_TIP[n])}">${SL(n)}</button>`).join('')+`<button class="cc-btn" data-pk="" style="grid-column:1/-1">Clear</button>`;
      pk.querySelectorAll('[data-pk]').forEach(b=>b.onclick=()=>{L.mod6=L.mod6||{};if(b.dataset.pk)L.mod6[c]=b.dataset.pk;else delete L.mod6[c];pk.remove();persist();draw();});ov.appendChild(pk);});
    ov.querySelectorAll('[data-ab6]').forEach(e=>e.onclick=ev=>{ev.stopPropagation();const i=+e.dataset.ab6;if((L.mast||0)<AB6_SLOTS[i-1])return;const old=ov.querySelector('.t6pick');if(old)old.remove();
      /* 0.12.658 (Kyle): picks swap freely again; changing or clearing one refunds the points in its links */
      const own=new Set((SLOT6[k]||[])[i-1]||[]);const P=(POOL6[k]||[]).filter(o=>own.has(o.key));   /* 0.12.679 (Kyle): each slot has its own 2-3 choices */
      const pk=document.createElement('div');pk.className='t6pick';pk.style.cssText='position:fixed;z-index:9100;left:50%;top:12%;transform:translateX(-50%);background:#1a0f24;border:2px solid #7ad8ff;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:5px;box-shadow:0 0 30px #000;width:min(460px,92vw);max-height:76vh;overflow-y:auto';
      const desc=o=>{if(o.key.startsWith('b:'))return abilDesc(k,L,o.key.slice(2))||'';const n=treeNode(k,o.key.slice(2));return n?treeTxt(k,n,1):'';};
      pk.innerHTML=`<div style="font-weight:800;color:#e8dff5;text-align:center">${i===AB6_SLOTS.length?'Ultimate slot':'Ability slot '+i}: pick one of ${P.length}</div>`+P.map(o=>`<button class="cc-btn${(L.ab6||{})[i]===o.key?' go':''}" data-pk="${o.key}" style="text-align:left;font-size:12px;line-height:1.35"><b>${o.icon} ${esc(o.name.replace(/_/g,' '))}</b> <span style="opacity:.7">${o.ult?'ULTIMATE':o.passive?'passive':'active'}</span><br><span style="opacity:.8;font-weight:400">${treeHL(desc(o)).slice(0,260)}</span></button>`).join('')+`<div class="cc-sub" style="font-size:11px;text-align:center">Swapping or clearing refunds any points in this slot's links.</div><button class="cc-btn" data-pk="">Clear slot</button>`;
      pk.querySelectorAll('[data-pk]').forEach(b=>b.onclick=()=>{L.ab6=L.ab6||{};const was=L.ab6[i]||'';if(was!==b.dataset.pk){L.tree=L.tree||{};for(let j=0;j<3;j++)delete L.tree['lk'+i+'_'+j];}if(b.dataset.pk)L.ab6[i]=b.dataset.pk;else delete L.ab6[i];pk.remove();persist();draw();});ov.appendChild(pk);});
    {const qe=ov.querySelector('[data-quirk]');if(qe)qe.onclick=ev=>{ev.stopPropagation();if((L.mast||0)<QUIRK6_AT)return;const old=ov.querySelector('.t6pick');if(old)old.remove();
      const pk=document.createElement('div');pk.className='t6pick';pk.style.cssText='position:fixed;z-index:9100;left:50%;top:12%;transform:translateX(-50%);background:#1a0f24;border:2px solid #ff9ad8;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:5px;box-shadow:0 0 30px #000;width:min(460px,92vw);max-height:76vh;overflow-y:auto';
      const can=!!L.quirk||talFree(L)>=QUIRK6_COST;
      pk.innerHTML=`<div style="font-weight:800;color:#e8dff5;text-align:center">✦ Quirk: pick a survival passive (${QUIRK6_COST} talent point)</div>${can?'':'<div style="text-align:center;color:#ff8a8a;font-size:12px">No free talent point</div>'}`+quirkPool(L).map(p=>`<button class="cc-btn${L.quirk===p?' go':''}" data-qk="${p}" ${can?'':'disabled'} style="text-align:left;font-size:12px;line-height:1.35"><b>✦ ${esc(INSP_PASSIVE[p][0])}</b><br><span style="opacity:.8;font-weight:400">${esc(INSP_PASSIVE[p][1]).slice(0,260)}</span></button>`).join('')+(L.quirk?`<button class="cc-btn" data-qk="">Clear (refund the point)</button>`:'')+`<button class="cc-btn" data-qx>Close</button>`;
      pk.querySelectorAll('[data-qk]').forEach(b=>b.onclick=()=>{L.quirk=b.dataset.qk||null;pk.remove();persist();draw();});const qx=pk.querySelector('[data-qx]');if(qx)qx.onclick=()=>pk.remove();ov.appendChild(pk);};}
    ov.querySelectorAll('[data-bp]').forEach(bp=>bp.onclick=()=>{if(tree6Bar(k,L,1)){sfx('level');persist();}draw();});
    ov.querySelectorAll('[data-bm]').forEach(bm=>bm.onclick=()=>{if(tree6Bar(k,L,-1))persist();draw();});
    const ad=ov.querySelector('[data-add]');if(ad)ad.onclick=()=>{if(treeAdd(k,L,sel)){sfx('level');persist();}draw();};
    const rm=ov.querySelector('[data-rm]');if(rm)rm.onclick=()=>{if(treeRemove(k,L,sel))persist();draw();};
    ov.querySelector('[data-treset]').onclick=()=>{treeReset(L);persist();draw();};
    ov.querySelector('[data-tclose]').onclick=close;
    requestAnimationFrame(lines);};
  const lines=()=>{const svg=ov.querySelector('.t6lines'),wrap=ov.querySelector('.t6cols');if(!svg||!wrap)return;const sc=svg.parentElement;const tr=L.tree||{};
    svg.setAttribute('width',sc.scrollWidth);svg.setAttribute('height',sc.scrollHeight);svg.style.width=sc.scrollWidth+'px';svg.style.height=sc.scrollHeight+'px';
    const SR=sc.getBoundingClientRect();const P=id=>{const e=wrap.querySelector(`[data-n="${id}"]`);if(!e)return null;const r=e.getBoundingClientRect();const x=r.left-SR.left,y=r.top-SR.top;return {x:x+r.width/2,y:y+r.height/2,l:x,r:x+r.width};};   /* 0.12.598: rects (the nodes are centred with a transform) */
    let h='';for(const n of T.nodes)for(const q of n.req6||[]){const a=P(q),b=P(n.id);if(!a||!b)continue;const Q=treeNode(k,q);const on=(tr[q]||0)>=1;const c=on?'#e8b850':'#6b5438';
      b.y=a.y;const d=`M${a.r+1},${a.y} L${b.l-1},${b.y}`;h+=`<path d="${d}" stroke="#0a0604" stroke-width="6" fill="none"/><path d="${d}" stroke="${c}" stroke-width="3" fill="none"/><path d="${d}" stroke="${on?'#fff2c0':'#a08460'}" stroke-width="1" fill="none" opacity="${on?.8:.35}"/>${on?`<path d="${d}" stroke="#ffd23f" stroke-width="7" fill="none" opacity=".18"/>`:''}`;}
    svg.innerHTML=h;};
  ov.onclick=e=>{if(e.target===ov)close();};ovHost().appendChild(ov);draw();}
/* 0.12.680 (Kyle) the tree-7 screen: 6 talent tiers (3 each) every 5 points, module sockets under them, the ultimate stack at 30 */
function showTree7(k,L,ov){tree6Css();const D=TREE7[k];let sel=null;t7PlanSync(k,L);let lockMsg='';const PL=T7_PRESET[k]||[];const locked=()=>{if(!L.plan7)return false;lockMsg=`The ${esc((PL[L.plan7-1]||{}).n||'preset').replace(/_/g,' ')} build is on. Switch to ${esc(L.planName||'Custom')} to change talents yourself.`;draw();return true;};ov.style.background='linear-gradient(180deg,#160b20,#07040b)';
  if(!document.getElementById('cc-tree7-css')){const st=document.createElement('style');st.id='cc-tree7-css';st.textContent=`
    #cc-tree .t7col{position:absolute;top:0;transform:translateX(-50%);width:66px;border-radius:8px;background:linear-gradient(180deg,#00000055,#00000077 85%,transparent);border:1px solid #2a1e14}
    #cc-tree .t7col.lock{background:linear-gradient(180deg,#00000099,#000000aa 85%,transparent)}
    #cc-tree .t7n{position:absolute;transform:translate(-50%,-50%);z-index:3}
    #cc-tree .t7n .tt{position:relative}
    #cc-tree .gd .tt.up{border-radius:5px;border-color:#a0623a;background:linear-gradient(160deg,#3a2216,#120a06)}
    #cc-tree .gd .tt.up.empty{opacity:.35}
    #cc-tree .gd .tt.ult{border-radius:6px;border-width:3px;border-color:#ff9a2a;width:calc(var(--ts,46px)*1.15);height:calc(var(--ts,46px)*1.15);font-size:20px}
    #cc-tree .gd .tt.skl{border-radius:6px;border-width:3px;border-color:#5a8ad8}
    #cc-tree .gd .tt.nud{border-radius:6px;border-color:#7ad8ff}
    #cc-tree .gd .tt.prk{border-radius:6px;border-color:#d89ad8}
    #cc-tree .gd .tt.sta{border-radius:6px;border-color:#a6d82e}
    #cc-tree .gd .tt.mod.lockm{filter:grayscale(.9) brightness(.5)}
    #cc-tree .gd .tt.mod.set{box-shadow:0 0 0 2px #120c08,inset 0 0 10px #000,0 0 12px #ffc04088}
    #cc-tree .t7stem{position:absolute;width:2px;background:#6b5438;transform:translateX(-50%);z-index:1}
    #cc-tree .t7lab{position:absolute;transform:translateX(-50%);font:700 9px Georgia,serif;color:#b89c78;white-space:nowrap;z-index:4;pointer-events:none;text-shadow:0 1px 0 #000}`;document.head.appendChild(st);}
  const onRs=()=>draw();window.addEventListener('resize',onRs);
  const close=()=>{ov.remove();window.removeEventListener('resize',onRs);showCamp();};
  const SKN=id=>ROBOT_SKILL[id]||(A=>A?{name:A.name,icon:A.icon||(A.passive?'✦':'⚔️'),passive:A.passive}:null)(((CHAR[k]||{}).abilities||[]).find(a=>a.id===id))||{name:id,icon:'?'};
  const pickUp=(title,opts,cur,onPick,col,lockAt)=>{const old=ov.querySelector('.t6pick');if(old)old.remove();   /* 0.12.817 (Kyle): lockAt = just looking (pre-planning), nothing can be picked yet */const pk=document.createElement('div');pk.className='t6pick';
    pk.style.cssText=`position:fixed;z-index:9100;left:50%;top:12%;transform:translateX(-50%);background:#1a0f24;border:2px solid ${col||'#7ad8ff'};border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:5px;box-shadow:0 0 30px #000;width:min(460px,92vw);max-height:76vh;overflow-y:auto`;
    const upsOf=v=>{const U=(D.ups||{})[v];if(!U||!U.length)return '';return `<div style="margin-top:4px;font-size:11px;opacity:.85">Upgrades: ${U.map(u=>`${u[2]} ${esc(String(u[1]).replace(/_/g,' '))} (${u[3]} pt${u[3]>1?'s':''})`).join(' · ')}</div>`;};
    pk.innerHTML=`<div style="font-weight:800;color:#e8dff5;text-align:center">${title}</div>`+(lockAt?`<div class="cc-sub" style="font-size:12px;text-align:center;color:#ffd27a">🔒 Unlocks at ${lockAt} mastery. Have a look and plan ahead.</div>`:'')+opts.map(o=>`<${lockAt?'div':'button'} class="cc-btn${cur===o.v?' go':''}" ${lockAt?'':`data-pk="${o.v}"`} style="text-align:left;font-size:12px;line-height:1.35;${lockAt?'cursor:default;opacity:.92':''}"><b>${o.icon} ${esc(String(o.name).replace(/_/g,' '))}</b><br><span style="opacity:.8;font-weight:400">${o.desc}</span>${upsOf(o.v)}</${lockAt?'div':'button'}>`).join('')+(lockAt?'':`<div class="cc-sub" style="font-size:11px;text-align:center">Swapping or clearing refunds the points in its upgrades.</div><button class="cc-btn" data-pk="__clear">Clear</button>`)+`<button class="cc-btn" data-pk="__x">Close</button>`;
    pk.querySelectorAll('[data-pk]').forEach(b=>b.onclick=()=>{const v=b.dataset.pk;pk.remove();if(v==='__x'||lockAt)return;if(locked())return;onPick(v==='__clear'?null:v);persist();draw();});ov.appendChild(pk);};
  const draw=()=>{const tr=L.tree||{},fr=talFree(L),m=L.mast||0;const nm=(CHAR[k]||{}).name||k;const OW=ov.clientWidth||window.innerWidth;const sm=OW<700;const SS=heroStats(k,L,null);
    const rowH=sm?56:64;ov.style.setProperty('--ts',(sm?40:46)+'px');const X=p=>(p/T7_BAR*100).toFixed(2)+'%';const Y=r=>r*rowH+rowH/2;const NR=7;
    const tile=(id,cls,icon,rk,max,can,extra)=>`<div class="tt ${cls} ${rk?'got':''} ${max&&rk>=max?'full':''} ${can&&fr?'can':''} ${(!rk&&!can)?'off':''} ${sel===id?'sel':''}" data-n="${id}" ${extra||''}>${icon}${max?`<span class="trk">${rk}/${max}</span>`:''}</div>`;
    let h='';
    T7_TIERS.forEach((p,ti)=>{h+=`<div class="t7col${m<p?' lock':''}" style="left:${X(p)};height:${Math.max(3,D.talents.filter(q=>q[1]===ti).length)*rowH}px"></div>`;});
    for(const t of D.talents){const [id,ti,name,icon,max]=t;const rk=tr[id]||0,can=rk<max&&treeCan(k,L,id);const row=D.talents.filter(q=>q[1]===ti).indexOf(t);h+=`<div class="t7n" style="left:${X(T7_TIERS[ti])};top:${Y(row)}px">${tile(id,'',icon,rk,max,can)}</div>`;}
    const mod=(at,row,cls,icon,lbl,attr,set)=>{const on=m>=at;return `<div class="t7n" style="left:${X(at)};top:${Y(row)}px"><div class="tt mod ${cls} ${set?'set':''} ${on?'':'lockm'}" ${attr} title="${esc(lbl)}">${on||set?icon:'🔒'}</div></div><div class="t7lab" style="left:${X(at)};top:${Y(row)+rowH*.42}px">${esc(lbl)}</div>`;};
    const ups=(sk,at,rows)=>{const U=sk&&D.ups[sk];rows.forEach((row,i)=>{const u=U&&U[i];if(u){const rk=tr[u[0]]||0,can=rk<u[3]&&treeCan(k,L,u[0]);h+=`<div class="t7n" style="left:${X(at)};top:${Y(row)}px">${tile(u[0],'up',u[2],rk,u[3],can)}</div>`;}else h+=`<div class="t7n" style="left:${X(at)};top:${Y(row)}px"><div class="tt up empty"></div></div>`;});};
    for(const S of D.skills){const v=(L.ab6||{})[S.at];h+=`<div class="t7stem" style="left:${X(S.at)};top:${Y(3)}px;height:${rowH*2}px"></div>`;ups(v,S.at,[3,4]);h+=mod(S.at,5,'skl',v?SKN(v).icon:'⚔',v?SKN(v).name.replace(/_/g,' '):'new skill',`data-sk="${S.at}"`,!!v);}
    for(const N of D.nudge){const v=(L.nud7||{})[N.at];h+=mod(N.at,6,'nud',v!=null?N.opts[v][1]:'🎚',v!=null?N.opts[v][0].replace(/_/g,' '):'instinct',`data-nud="${N.at}"`,v!=null);}
    {const v=L.perk7&&INSP_PASSIVE[L.perk7];h+=mod(D.perk,5,'prk','✦',v?v[0]:'perk','data-perk="1"',!!v);}
    for(const at of T7_STAT){if(D.nudge.some(N=>N.at===at))continue;const v=(L.mod6||{})[at];h+=mod(at,6,'sta',v||'＋',v?'+'+T7_STATV+' '+v:'+'+T7_STATV+' stat',`data-st="${at}"`,!!v);}
    {const u=(L.ab6||{})[D.ult.at];h+=`<div class="t7stem" style="left:${X(D.ult.at)};top:${Y(0)}px;height:${rowH*4}px"></div>`;ups(u,D.ult.at,[0,1,3,4]);h+=`<div class="t7n" style="left:${X(D.ult.at)};top:${Y(2)}px"><div class="tt mod ult ${u?'set':''} ${m>=D.ult.at?'':'lockm'}" data-ult="1" title="Ultimate">${u?SKN(u).icon:m>=D.ult.at?'ULT':'🔒'}</div></div><div class="t7lab" style="left:${X(D.ult.at)};top:${Y(2)+rowH*.5}px">${u?esc(SKN(u).name.replace(/_/g,' ')):'ultimate'}</div>`;}
    /* chains: a line between linked talents */
    let lines='';for(const t of D.talents){if(!t[5])continue;const a=D.talents.find(q=>q[0]===t[5]);const ra=D.talents.filter(q=>q[1]===a[1]).indexOf(a),rb=D.talents.filter(q=>q[1]===t[1]).indexOf(t);const on=(tr[a[0]]||0)>0;
      lines+=`<line x1="${T7_TIERS[a[1]]/T7_BAR*100}%" y1="${Y(ra)}" x2="${T7_TIERS[t[1]]/T7_BAR*100}%" y2="${Y(rb)}" stroke="${t[9]&&t[9].xor?(on?'#ffb347':'#8a5a2a'):(on?'#e8b850':'#6b5438')}" stroke-width="3"${t[9]&&t[9].xor?' stroke-dasharray="6 4"':''}/>`;}
    const N=sel&&!lockMsg&&t7Node(k,sel);let info=`<div class="cc-sub" style="font-size:11.5px;text-align:center;padding:4px">${lockMsg?`<span style="color:#ffd27a">🔒 ${lockMsg}</span>`:L.plan7?`<b style="color:#ffd27a">${esc(((PL[L.plan7-1]||{}).n||'').replace(/_/g,' '))}:</b> ${esc((PL[L.plan7-1]||{}).d||'')} Points are spent for you as you level. Tap a talent to read it.`:'Tap a talent or socket to read it.'}</div>`;lockMsg='';
    if(N){const rk=tr[N.id]||0,why=rk>=N.max?'':treeCanWhy(k,L,N.id),cr=treeCanRemove(k,L,N.id);const req=N.req&&t7Node(k,N.req);const xo=N.xor&&t7Node(k,N.xor);
      info=`<div style="display:flex;gap:10px;align-items:flex-start"><div style="font-size:30px;line-height:1">${N.icon}</div><div style="flex:1;min-width:0">
        <div style="font-weight:800;color:#e8dff5">${esc(N.name.replace(/_/g,' '))} <span style="font:700 11px monospace;color:#9d8fb0">Rank ${rk}/${N.max}</span> <span class="cc-sub" style="font-size:10.5px">${N.up?SKN(N.up).name.replace(/_/g,' ')+' upgrade':'Tier '+(N.tier+1)}</span></div>
        <div style="font-size:12.5px;line-height:1.4;margin-top:2px">${treeHL(t7Txt(k,N.id,rk||1))}</div>
        ${req?`<div style="font-size:11px;color:#c9b8e0;margin-top:3px">➜ Needs: ${req.icon} ${esc(req.name.replace(/_/g,' '))} ${(tr[req.id]||0)?'✓':'(1 point)'}</div>`:''}${xo?`<div style="font-size:11px;color:#ffb347;margin-top:3px">⑂ Fork: pick this or ${xo.icon} ${esc(xo.name.replace(/_/g,' '))}, not both.</div>`:''}
        ${why?`<div style="font-size:11px;color:#ff9ab8;margin-top:3px">⚠ ${esc(why)}</div>`:''}</div>
        <div style="display:flex;flex-direction:column;gap:4px"><button class="cc-btn go" data-add ${rk<N.max&&!why?'':'disabled'} style="min-width:46px;font-size:16px">+</button><button class="cc-btn" data-rm ${cr?'':'disabled'} style="min-width:46px;font-size:16px">−</button></div></div>`;}
    const sx=(ov.querySelector('.t6sc')||{}).scrollLeft||0;
    const lbl=[0,5,10,15,20,25,30,35].map(q=>`<span class="gdnum${m>=q?' on':''}" style="left:${X(q)}">${q}</span>`).join('')+[5,10,15,20,25,30].map(q=>`<div class="t6tick" style="left:${X(q)}"></div>`).join('');
    ov.innerHTML=`<div class="tsc gd" style="position:absolute;inset:0;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;color:#e8dff5;display:flex;flex-direction:column">
      <div class="gdhead">
        <div class="gdplate" style="flex:1;min-width:0;text-align:left"><b style="font-size:${sm?14:17}px">${esc(nm)}</b> <span class="gdsub">Mastery ${m}/${T7_BAR} · LV ${L.lvl||1}</span> <span class="gdsub" style="color:#7dff9a" title="Every mastery point: +3 max life and +2 max energy">+${3*m} life · +${2*m} energy</span></div>
        <div class="gdplate" style="display:flex;gap:4px;align-items:center" title="${esc(L.plan7?((PL[L.plan7-1]||{}).d||''):'Your own build: spend the points however you like.')}"><select data-plan style="background:#1a0f24;color:#e8dff5;border:1px solid #7a5ad8;border-radius:6px;font:700 12px Georgia,serif;padding:3px 4px;max-width:160px">${[esc(L.planName||'Custom')].concat(PL.map(p=>esc(p.n.replace(/_/g,' '))+' (preset)')).map((t,i)=>`<option value="${i}"${(L.plan7||0)===i?' selected':''}>${t}</option>`).join('')}</select>${L.plan7?'':`<button class="cc-btn" data-pname title="Name your build" style="padding:2px 6px;font-size:12px">✏️</button>`}</div>
        <div class="gdplate gdpts">Points Available: <b>${fr}</b></div>
        <button class="cc-btn gdbtn" data-treset ${treeSpent(L)?'':'disabled'}>Undo Points</button>
        <button class="cc-btn go gdx" data-tclose title="Close">✕</button></div>
      <div class="gdframe">
        <div class="gdleft"><div class="gdport"></div>
          <div class="gdstats">${STAT_ORD.map(n=>{const b=SS.base[STATS6.indexOf(n)],t=SS.tot[n];return `<span title="${esc(STAT6_TIP[n])}">${SL(n)}<b style="color:${t>b?'#a6ff2e':'#e8dff5'}">${Math.round(t*10)/10}</b></span>`;}).join('')}</div></div>
        <div class="t6sc" style="flex:1;min-width:0;overflow-x:auto;-webkit-overflow-scrolling:touch;position:relative"><div style="min-width:${sm?760:820}px;position:relative;padding:10px 56px 0">
          <div style="position:relative;height:${NR*rowH}px"><svg style="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:2">${lines}</svg>${h}</div>
          <div class="gdbarrow" style="padding:14px 0 70px"><div class="gdpm l" style="top:-2px"><button class="cc-btn go" data-bp ${fr&&m<T7_BAR?'':'disabled'}>+</button><button class="cc-btn" data-bm ${m>0?'':'disabled'}>−</button></div>
            <div class="t6bar"><div class="t6fill" style="width:${m/T7_BAR*100}%"></div>${lbl}</div>
            <div class="gdpm r" style="top:-2px"><button class="cc-btn go" data-bp ${fr&&m<T7_BAR?'':'disabled'}>+</button><button class="cc-btn" data-bm ${m>0?'':'disabled'}>−</button></div></div>
        </div></div></div>
      <div style="flex:1"></div><div class="gdinfo">${info}</div></div>`;
    {const pc=ov.querySelector('.gdport');if(pc){try{const B=pc.getBoundingClientRect();pc.appendChild(idlePortrait(k,Math.max(40,Math.round(B.width-8)),Math.max(40,Math.round(B.height-6))));}catch(e){}}}
    {const sv0=ov.querySelector('.tsc'),fr0=ov.querySelector('.gdframe'),inf=ov.querySelector('.gdinfo'),hd=ov.querySelector('.gdhead');if(sv0&&fr0){fr0.style.zoom='';const room=sv0.clientHeight-(hd?hd.offsetHeight:0)-(inf?inf.offsetHeight:0)-6,h0=fr0.offsetHeight;if(h0>room&&room>100)fr0.style.zoom=String(Math.max(.5,room/h0));}}
    const scE=ov.querySelector('.t6sc');if(scE)scE.scrollLeft=sx;
    ov.querySelectorAll('[data-n]').forEach(e=>{e.onclick=()=>{const id=e.dataset.n;if(sel===id&&L.plan7){locked();return;}if(sel===id){if(treeAdd(k,L,id)){sfx('level');persist();}}sel=id;draw();};e.oncontextmenu=ev=>{ev.preventDefault();sel=e.dataset.n;if(locked())return;if(treeRemove(k,L,sel))persist();draw();};});
    const clearUps=sk=>{if(!sk||!D.ups[sk])return;for(const u of D.ups[sk])delete (L.tree||{})[u[0]];};
    ov.querySelectorAll('[data-sk]').forEach(e=>e.onclick=()=>{const at=+e.dataset.sk;const S=D.skills.find(q=>q.at===at);
      pickUp(`New skill (at ${at}): ${m<at?'the '+S.opts.length+' choices':'pick one of '+S.opts.length}`,S.opts.map(v=>({v,icon:SKN(v).icon,name:SKN(v).name,desc:treeHL(String(lifeTok(ABIL_DESC[v],L)||''))})),(L.ab6||{})[at],v=>{L.ab6=L.ab6||{};clearUps(L.ab6[at]);if(v)L.ab6[at]=v;else delete L.ab6[at];},null,m<at?at:0);});
    {const e=ov.querySelector('[data-ult]');if(e)e.onclick=()=>{const lk=m<D.ult.at;pickUp(lk?'Ultimate: the choices':'Ultimate: pick one',D.ult.opts.map(v=>({v,icon:SKN(v).icon,name:SKN(v).name,desc:treeHL(String(lifeTok(ABIL_DESC[v],L)||''))})),(L.ab6||{})[D.ult.at],v=>{L.ab6=L.ab6||{};clearUps(L.ab6[D.ult.at]);if(v)L.ab6[D.ult.at]=v;else delete L.ab6[D.ult.at];},'#ff9a2a',lk?D.ult.at:0);};}
    ov.querySelectorAll('[data-nud]').forEach(e=>e.onclick=()=>{const at=+e.dataset.nud;const N=D.nudge.find(q=>q.at===at);pickUp(m<at?'Instinct: the choices':'Instinct: pick one',N.opts.map((o,i)=>({v:String(i),icon:o[1],name:o[0],desc:esc(o[3]+(instinctTxt(o[2],o[4])?'. Boost: '+instinctTxt(o[2],o[4]):''))})),String((L.nud7||{})[at]),v=>{L.nud7=L.nud7||{};if(v!=null)L.nud7[at]=+v;else delete L.nud7[at];},'#7ad8ff',m<at?at:0);});
    {const e=ov.querySelector('[data-perk]');if(e)e.onclick=()=>{pickUp(m<D.perk?'Perk: the choices':'Perk: pick one',quirkPool(L).map(p=>({v:p,icon:'✦',name:INSP_PASSIVE[p][0],desc:esc(INSP_PASSIVE[p][1]).slice(0,240)})),L.perk7,v=>{L.perk7=v||null;},'#d89ad8',m<D.perk?D.perk:0);};}
    ov.querySelectorAll('[data-st]').forEach(e=>e.onclick=()=>{const at=+e.dataset.st;if(m<at)return;pickUp(`+${T7_STATV} stat (at ${at})`,STAT_ORD.map(n=>({v:n,icon:'＋',name:STAT_NAME6[n],desc:esc(STAT6_TIP[n]||'')})),(L.mod6||{})[at],v=>{L.mod6=L.mod6||{};if(v)L.mod6[at]=v;else delete L.mod6[at];},'#a6d82e');});
    ov.querySelectorAll('[data-bp]').forEach(bp=>bp.onclick=()=>{if(locked())return;if(tree6Bar(k,L,1)){sfx('level');persist();}draw();});
    ov.querySelectorAll('[data-bm]').forEach(bm=>bm.onclick=()=>{if(locked())return;if(tree6Bar(k,L,-1))persist();draw();});
    const ad=ov.querySelector('[data-add]');if(ad)ad.onclick=()=>{if(locked())return;if(treeAdd(k,L,sel)){sfx('level');persist();}draw();};
    const rm=ov.querySelector('[data-rm]');if(rm)rm.onclick=()=>{if(locked())return;if(treeRemove(k,L,sel))persist();draw();};
    ov.querySelector('[data-treset]').onclick=()=>{if(locked())return;treeReset(L);persist();draw();};
    {const ps=ov.querySelector('[data-plan]');if(ps)ps.onchange=()=>{t7SetPlan(k,L,+ps.value);sel=null;sfx('level');persist();draw();};}
    {const pn=ov.querySelector('[data-pname]');if(pn)pn.onclick=()=>{let v=null;try{v=prompt('Name your build',L.planName||'Custom');}catch(e){}if(v!=null){v=String(v).trim().slice(0,24);L.planName=v||null;persist();draw();}};}
    ov.querySelector('[data-tclose]').onclick=close;};
  ov.onclick=e=>{if(e.target===ov)close();};ovHost().appendChild(ov);draw();}
function showTree(k){const s=SLOT(),L=s&&s.heroes[k];if(!L)return;L.tk=k;treeInit(L);const T=treeOf(k);if(!T)return;let ov=document.getElementById('cc-tree');if(ov)ov.remove();
  ov=document.createElement('div');ov.id='cc-tree';ov.style.cssText='position:fixed;inset:0;z-index:9000;background:radial-gradient(ellipse at 50% 20%,rgba(60,20,90,.55),rgba(4,2,8,.96));overflow:hidden';   /* 0.12.501 (Kyle): full screen, all three trees at once, scrolls, close in the top-right corner (works on the flipped screen too) */
  if(!document.getElementById('cc-tree-css3')){const st=document.createElement('style');st.id='cc-tree-css3';st.textContent=`
    #cc-tree .tq-on{color:#fff;background:#a6ff2e33;border-radius:3px;padding:0 2px;text-shadow:0 0 6px #a6ff2e}
    #cc-tree .tg{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(7,auto);gap:calc(var(--ts,46px)*.26) 4px;position:relative;z-index:1;padding:6px 4px 8px}
    #cc-tree .tt{position:relative;width:var(--ts,46px);height:var(--ts,46px);justify-self:center;border-radius:7px;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:calc(var(--ts,46px)*.5);
      background:linear-gradient(160deg,#2a2234,#0d0912);border:2px solid #4a3e58;box-shadow:inset 0 0 8px #000,0 2px 4px #000a;user-select:none;-webkit-tap-highlight-color:transparent;transition:transform .1s}
    #cc-tree .tt:active{transform:scale(.93)}
    #cc-tree .tt.off{filter:grayscale(1) brightness(.55)}
    #cc-tree .tt.can{border-color:#a6ff2e;box-shadow:inset 0 0 8px #000,0 0 8px #a6ff2e88}
    #cc-tree .tt.got{border-color:#ffd23f;background:linear-gradient(160deg,#4a3a12,#140e04)}
    #cc-tree .tt.full{border-color:#ffd23f;box-shadow:inset 0 0 10px #ffd23f55,0 0 10px #ffd23f99}
    #cc-tree .tt.maj{border-radius:50%}
    #cc-tree .tt.maj2{width:calc(var(--ts,46px)*1.13);height:calc(var(--ts,46px)*1.13);border-radius:50%;font-size:calc(var(--ts,46px)*.58)}
    #cc-tree .tt.maj2.full{animation:tqCap3 2.4s ease-in-out infinite}
    #cc-tree .tt.sel{outline:2px solid #fff;outline-offset:2px}
    @keyframes tqCap3{0%,100%{box-shadow:0 0 10px #ffd23f88}50%{box-shadow:0 0 24px #ffd23fdd}}
    #cc-tree .trk{position:absolute;right:-7px;bottom:-7px;font:700 10px/1 monospace;padding:2px 3px;border-radius:4px;background:#0a070d;border:1px solid #4a3e58;color:#9d8fb0}
    #cc-tree .tt.can .trk{color:#a6ff2e;border-color:#a6ff2e88}
    #cc-tree .tt.got .trk{color:#ffd23f;border-color:#ffd23f88}
    #cc-tree .ttab{flex:1;padding:6px;border-radius:8px;border:1px solid #3a2e48;background:#120a18;color:#e8dff5;font-weight:700;cursor:pointer}
    #cc-tree .ttab.on{border-color:#a6ff2e;color:#a6ff2e;box-shadow:0 0 10px #a6ff2e55}`;document.head.appendChild(st);}
  if(TREE7[k])return showTree7(k,L,ov);showTree6(k,L,ov);}   /* 0.12.578: every hero uses the v6 tree; the old three-tree screen is gone */
/* 0.12.338 (Kyle) GEAR screen: 3 slots per hero (Weapon / Armor / Trinket), a stash, free swaps. Tap anything to see it in full
   (no hover needed). Spare parts raise an item a quality tier (Rusted -> plain -> Fine -> Masterwork); scrapping gives parts back. */
function gearIcon(it,sz){const D=gearDef(it);if(!D)return '';sz=sz||32;const k=sz/32;const R=GEAR_RAR[D.r];
  return `<span style="display:inline-block;width:${sz}px;height:${sz}px;background:url(crawl_gear.png?v=__VER__) ${-(D.id%16)*sz}px ${-Math.floor(D.id/16)*sz}px/${512*k}px auto;image-rendering:pixelated;filter:drop-shadow(0 0 3px ${R.c}aa)${it.q===0?' sepia(.7) saturate(.6)':''}"></span>`;}
function showGear(k0){const s=SLOT();if(!s)return;const run=s.run;const team=(run&&run.team)||[k0];let k=k0;let sel=null,filt='all';gearSlot(s);
  let ov=document.getElementById('cc-gear');if(ov)ov.remove();ov=document.createElement('div');ov.id='cc-gear';
  ov.style.cssText='position:fixed;inset:0;z-index:9000;background:radial-gradient(ellipse at 50% 20%,rgba(40,30,70,.6),rgba(4,2,8,.96));overflow:hidden';   /* 0.12.501 (Kyle): full screen and scrollable, close in the top-right (works on the flipped screen too) */
  const close=()=>{ov.remove();showCamp();};let note='';if(!s.sellTiers)s.sellTiers=[0,1];
  const draw=()=>{const G=gearSlot(s),E=gearOn(s,k);const nm=k=>(CHAR[k]||{}).name||k;
    const slotBox=([sl,lab,ic])=>{const it=E[sl];const D=gearDef(it);const on=sel&&sel.where==='eq'&&sel.sl===sl;
      return `<div data-eqs="${sl}" style="flex:1;min-width:0;cursor:pointer;background:${D?'linear-gradient(160deg,'+GEAR_RAR[D.r].c+'22,#120a18)':'#0f0915'};border:2px solid ${D?GEAR_RAR[D.r].c:'#33284a'};${on?'outline:2px solid #fff;outline-offset:2px;':''}border-radius:12px;padding:8px;text-align:center">
        <div class="cc-sub" style="font-size:10px;margin:0">${ic} ${lab}</div><div style="height:44px;display:flex;align-items:center;justify-content:center">${D?gearIcon(it,40):'<span style="opacity:.3;font-size:26px">'+ic+'</span>'}</div>
        <div style="font-size:11px;font-weight:700;color:${D?GEAR_RAR[D.r].c:'#6d6080'};line-height:1.2">${D?esc(gearName(it)):'empty'}</div>${D?`<div style="font-size:10px;color:#cbbfe0;margin-top:2px">Item Level <b style="color:#fff">${itemLvl(it)}</b></div>`:''}${sl==='W2'?'<div style="font-size:9.5px;color:#9ae6ff;margin-top:2px">🐾 used by his Traveling_Companion</div>':''}</div>`;};
    const list=G.stash.map((it,i)=>({it,i})).filter(({it})=>{const D=gearDef(it);return D&&(filt==='all'||D.s===filt);}).sort((a,b)=>{const A=gearDef(a.it),B=gearDef(b.it);return 'WATP'.indexOf(A.s)-'WATP'.indexOf(B.s)||B.r-A.r||b.it.q-a.it.q;});
    const cell=({it,i})=>{const D=gearDef(it);const on=sel&&sel.where==='stash'&&sel.i===i;return `<div data-st="${i}" title="" style="width:52px;height:52px;display:flex;align-items:center;justify-content:center;cursor:pointer;border-radius:9px;background:#140c1c;border:2px solid ${GEAR_RAR[D.r].c}${on?'':'88'};${on?'box-shadow:0 0 10px '+GEAR_RAR[D.r].c+';':''}position:relative">${gearIcon(it,36)}<span style="position:absolute;bottom:0;left:3px;font-size:10px;font-weight:800;color:#fff;text-shadow:0 0 3px #000,0 0 3px #000">${itemLvl(it)}</span>${it.q===3?'<span style="position:absolute;top:1px;right:3px;font-size:9px">★</span>':it.q===2?'<span style="position:absolute;top:1px;right:3px;font-size:9px;color:#9ad8ff">✦</span>':''}</div>`;};
    let info='<div class="cc-sub" style="font-size:12px;text-align:center;padding:6px">Tap an item to see what it does. Equipping and swapping is free.</div>';
    const it=sel?(sel.where==='eq'?E[sel.sl]:G.stash[sel.i]):null;const D=gearDef(it);
    if(D){const T=gearTxtHtml(it,k,s.run);const R=GEAR_RAR[D.r];const up=it.q<3?GEAR_UPG[it.q]:null;const canUp=up&&(s.parts||0)>=up.p&&(s.gold||0)>=up.g;const slotLab=GEAR_SLOTS.find(x=>x[0]===D.s)||GEAR_SLOTS[3];const cur=E[D.s];const palW=k==='flannel'&&D.s==='W';
      info=`<div style="display:flex;gap:12px;align-items:flex-start;flex-wrap:wrap"><div>${gearIcon(it,48)}</div><div style="flex:1;min-width:200px">
        <div style="font-weight:800;color:${R.c};font-size:15px">${esc(gearName(it))}</div>
        <div class="cc-sub" style="font-size:11px;margin:0">${D.sea?'<b style="color:#3af0d0">🌊 Season '+SEASON.n+'</b> ':''}${R.n} ${slotLab[1]} · <b style="color:#fff">Item Level ${itemLvl(it)}</b>${it.q===0?' · <span style="color:#d0a070">Rusted: −25% stats and chance</span>':it.q===2?' · <span style="color:#9ad8ff">Fine: +15%</span>':it.q===3?' · <span style="color:#ffd23f">Masterwork: +30%</span>':''}</div>
        <div style="font-size:12.5px;margin-top:4px;color:#e8dff5">${T.stats.join(' · ')}</div>
        ${T.procs.map(p=>`<div style="font-size:12.5px;margin-top:3px;color:#ffe9a8">✦ ${p}</div>`).join('')}${D.sea?setBlock(D.path,(seaSet(s,k)||{})[D.path]||0,nm(k)):''}${T.mul?`<div style="font-size:11px;margin-top:4px;color:${ROLES.exalted.c}">👑 <b>Exalted</b>: with no ally within 300px, ${esc(((CHAR[k]||{}).name||k).replace(/_/g,' '))}'s weapon and armor work ${T.mul}x as well.</div>`:''}
        ${sel.where==='stash'&&cur&&gearDef(cur)?`<div class="cc-sub" style="font-size:11px;margin-top:5px">Replaces ${esc(gearName(cur))} on ${esc(nm(k))}</div>`:''}</div>
        <div style="display:flex;flex-direction:column;gap:5px;min-width:140px">
          ${sel.where==='stash'&&palW?`<button class="cc-btn go" data-do="eq2">🐾 Give to Companion</button>`:''}${sel.where==='stash'?`<button class="cc-btn go" data-do="eq">Equip on ${esc(nm(k))}</button>`:`<button class="cc-btn" data-do="un" ${G.stash.length>=GEAR_STASH?'disabled':''}>Take off</button>`}
          <button class="cc-btn" data-do="up" ${canUp?'':'disabled'}>${up?`⬆ ${['Clean up','Make Fine','Make Masterwork'][it.q]} (${up.p} 🔩 + ${up.g} 🪙)`:'★ Masterwork'}</button>
          ${D.sea?'<span class="cc-sub" style="font-size:11px">Season gear can\'t be sold or scrapped</span>':''}${sel.where==='stash'&&!D.sea?`<button class="cc-btn" data-do="sell">💰 Sell (+${gearPrice(it)} 🪙)</button>`:''}
          ${sel.where==='stash'&&!D.sea?`<button class="cc-btn" data-do="scrap">♻ Scrap (+${1+Math.max(0,D.r-1)+Math.max(0,it.q-1)} 🔩)</button>`:''}</div></div>`;}
    const gsc0=(ov.querySelector('.gsc')||{}).scrollTop||0;ov.innerHTML=`<div class="gsc" style="position:absolute;inset:0;background:linear-gradient(180deg,#1a1024,#0f0915);overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;color:#e8dff5"><div style="max-width:900px;margin:0 auto">
      <div style="position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:8px;padding:8px 10px;background:#1a1024f2;border-bottom:1px solid #2c2444"><div style="flex:1;min-width:0"><b style="font-size:17px">⚔️ Gear</b> <span class="cc-sub">🔩 ${s.parts||0} parts · 🪙 ${s.gold||0} gold · stash ${G.stash.length}/${GEAR_STASH}</span> <span class="cc-pow">⚡ ${heroPower(s,k)}</span></div><button class="cc-btn go" data-gclose title="Close" style="min-width:40px;font-size:18px;line-height:1">✕</button></div>
      <div style="display:flex;gap:6px;padding:0 12px 8px;flex-wrap:wrap">${team.map(t=>`<button class="cc-btn${t===k?' go':''}" data-hero="${t}">${(heroDef(t)||{}).icon||''} ${esc(nm(t))}</button>`).join('')}</div>
      <div style="padding:0 12px">
        <div style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap">${gearSlotsOf(k).map(slotBox).join('')}</div>
        <div style="display:flex;gap:6px;margin-bottom:6px;align-items:center"><b style="font-size:13px">🎒 Stash</b>${[['all','All'],['W','Weapons'],['A','Armor'],['T','Trinkets'],['P','Potions']].map(([f,l])=>`<button class="cc-btn${filt===f?' go':''}" data-f="${f}" style="padding:2px 9px;font-size:12px">${l}</button>`).join('')}</div>
        <div style="display:flex;gap:6px;margin-bottom:8px;align-items:center;flex-wrap:wrap"><button class="cc-btn" data-sellall style="padding:3px 10px;font-size:12px">💰 Sell all checked</button>${GEAR_RAR.map((R,ri)=>`<label style="font-size:11.5px;color:${R.c};display:inline-flex;align-items:center;gap:2px;cursor:pointer"><input type="checkbox" data-tier="${ri}" ${s.sellTiers.includes(ri)?'checked':''}>${R.n}</label>`).join('')}${note?`<span class="cc-sub" style="font-size:11.5px;color:#ffd23f">${note}</span>`:''}</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;padding-bottom:10px">${list.length?list.map(cell).join(''):'<div class="cc-sub" style="font-size:12px">Nothing yet. Plain gear can turn up from stage 3, the good stuff from around stage 8: rarely off kills, more often from searched crates and wrecks, best from loot boxes. Luck helps.</div>'}</div></div>
      </div><div style="position:sticky;bottom:0;z-index:5;border-top:1px solid #33264a;background:#0c0711f2;padding:10px 12px;min-height:60px;max-width:900px;margin:0 auto" data-info>${info}</div></div>`;
    ov.querySelectorAll('[data-hero]').forEach(b=>b.onclick=()=>{k=b.dataset.hero;sel=null;draw();});
    ov.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{filt=b.dataset.f;draw();});
    ov.querySelectorAll('[data-eqs]').forEach(b=>b.onclick=()=>{sel=E[b.dataset.eqs]?{where:'eq',sl:b.dataset.eqs}:null;if(!sel)filt=b.dataset.eqs.replace(/\d$/,'');draw();});
    ov.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{const i=+b.dataset.st;if(sel&&sel.where==='stash'&&sel.i===i){if(gearEquip(s,k,i)){sfx('level');persist();sel=null;}}else sel={where:'stash',i};draw();});
    {const a2=ov.querySelector('[data-do="eq2"]');if(a2)a2.onclick=()=>{if(gearEquip(s,k,sel.i,'W2')){sfx('level');persist();}sel=null;draw();};}const act=ov.querySelector('[data-do="eq"]');if(act)act.onclick=()=>{if(gearEquip(s,k,sel.i)){sfx('level');persist();}sel=null;draw();};
    const un=ov.querySelector('[data-do="un"]');if(un)un.onclick=()=>{if(gearUnequip(s,k,sel.sl))persist();sel=null;draw();};
    const upb=ov.querySelector('[data-do="up"]');if(upb)upb.onclick=()=>{const it2=sel.where==='eq'?E[sel.sl]:G.stash[sel.i];if(gearUpgrade(s,it2)==='ok'){sfx('level');persist();}draw();};
    const sl1=ov.querySelector('[data-do="sell"]');if(sl1)sl1.onclick=()=>{const v=gearSell(s,sel.i);sfx('heal');persist();note='Sold for '+v+' 🪙';sel=null;draw();};
    ov.querySelectorAll('[data-tier]').forEach(c=>c.onchange=()=>{const ri=+c.dataset.tier;s.sellTiers=s.sellTiers.filter(x=>x!==ri);if(c.checked)s.sellTiers.push(ri);persist();});
    {const sa=ov.querySelector('[data-sellall]');if(sa)sa.onclick=()=>{const R=gearSellTiers(s,s.sellTiers);if(R.n){sfx('heal');persist();}note=R.n?'Sold '+R.n+' item'+(R.n>1?'s':'')+' for '+R.gold+' 🪙':'Nothing to sell in those tiers';sel=null;draw();};}
    if(sel){const inf=ov.querySelector('[data-info]');if(inf&&inf.scrollIntoView)setTimeout(()=>inf.scrollIntoView({block:'nearest',behavior:'smooth'}),30);}   /* 0.12.414 (Kyle): tapping an item brings its buttons into view on phones */
    const sc=ov.querySelector('[data-do="scrap"]');if(sc)sc.onclick=()=>{gearScrap(s,sel.i);persist();sel=null;draw();};
    ov.querySelector('[data-gclose]').onclick=close;const gsE=ov.querySelector('.gsc');if(gsE)gsE.scrollTop=gsc0;};
  ov.onclick=e=>{if(e.target===ov)close();};ovHost().appendChild(ov);draw();}
/* 0.12.338 (Kyle) TAP FOR INFO everywhere in the game: anything with an info tip shows it in a bubble when you tap it (no hover needed).
   Buttons keep doing their job on a tap; press and hold a button (0.45s) to read its tip instead. */
(function(){let tipEl=null,holdT=null,held=false;const kill=()=>{if(tipEl){tipEl.remove();tipEl=null;}};
  const show=(el)=>{const t=el.getAttribute('title')||el.dataset.tip;if(!t)return false;kill();tipEl=document.createElement('div');
    tipEl.style.cssText='position:fixed;z-index:10050;max-width:min(320px,86cqw);background:#1b1226;border:1px solid #a6ff2e88;color:#efe6ff;border-radius:9px;padding:7px 10px;font:12.5px/1.35 system-ui,sans-serif;box-shadow:0 6px 20px #000a;pointer-events:none';
    tipEl.textContent=t;const rr=el.closest&&el.closest('.rot-side');if(rr){tipEl.style.position='absolute';tipEl.style.left='50%';tipEl.style.top='10px';tipEl.style.transform='translateX(-50%)';rr.appendChild(tipEl);clearTimeout(show._t);show._t=setTimeout(kill,4500);return true;}   /* 0.12.501: on the flipped screen the tip shows at the top of the game, the right way up */
    document.body.appendChild(tipEl);const r=el.getBoundingClientRect(),w=tipEl.offsetWidth,h=tipEl.offsetHeight;
    let x=Math.min(window.innerWidth-w-6,Math.max(6,r.left+r.width/2-w/2)),y=r.top-h-8;if(y<6)y=r.bottom+8;tipEl.style.left=x+'px';tipEl.style.top=y+'px';clearTimeout(show._t);show._t=setTimeout(kill,4500);return true;};
  const inGame=el=>el&&el.closest&&el.closest('#cc-root,#cc-tree,#cc-gear,.cc-card,.cc-ov,[id^="cc-"]');
  const isAct=el=>el.closest('button,a,input,select,[data-n],[data-st],[data-eqs],[data-hero],[data-f]');
  document.addEventListener('click',e=>{if(held){held=false;e.preventDefault();e.stopPropagation();return;}const el=e.target.closest&&e.target.closest('[title]');kill();
    if(!el||!inGame(el)||isAct(e.target))return;if(show(el)){}},true);
  document.addEventListener('pointerdown',e=>{const el=e.target.closest&&e.target.closest('[title]');if(!el||!inGame(el)||!isAct(e.target))return;clearTimeout(holdT);holdT=setTimeout(()=>{held=show(el);},450);},true);
  for(const ev of ['pointerup','pointercancel','pointerleave'])document.addEventListener(ev,()=>clearTimeout(holdT),true);
  document.addEventListener('scroll',kill,true);})();
/* 0.12.325 (Kyle) EVENTS: a multiple-choice window after every 3rd stage (major one every 10th). Choices that can't be afforded are
   greyed out with the reason. The result shows at the top of camp. */
function showEvent(){const s=SLOT(),run=s.run;const kind=run.eventPending;let E=run.eventId&&EVENTS.find(x=>x.id===run.eventId);
  if(!E){E=pickEvent(s,run,kind);run.eventId=E.id;persist();}
  const c=evCtx(s,run);const major=kind==='major';
  const P=showPanel(`<div class="cc-h" style="${major?'color:#ff9a3c':''}">${major?'★ MAJOR EVENT ★':'EVENT'}</div>
    <div class="cc-card" style="text-align:left;max-width:560px;margin:8px auto;border-color:${major?'#ff9a3c':'#4a6a8a'}">
      <div style="display:flex;gap:12px;align-items:center"><div style="font-size:42px;line-height:1">${E.icon}</div><div><b style="font-size:16px">${esc(E.title)}</b><p class="cc-sub" style="margin:4px 0 0">${esc(E.text(c))}</p></div></div>
      <div style="display:flex;flex-direction:column;gap:8px;margin-top:12px">${E.ch.map((C,i)=>{const no=C.need&&C.need(c);return `<button class="cc-btn" data-evc="${i}" ${no?'disabled':''} style="text-align:left;padding:8px 10px;${no?'opacity:.45':''}"><b>${esc(C.t)}</b><br><span style="font-size:12px;opacity:.85">${esc(C.d)}${no?` <i style="color:#ff8a8a">(${esc(no)})</i>`:''}</span></button>`;}).join('')}</div>
    </div><p class="cc-sub" style="font-size:11px">💰 ${fmt(s.gold||0)} gold · ⚙️ ${s.parts||0} parts · 🥫 ${run.food||0} food · 💧 ${run.water||0} water · 🎲 ${s.lucky||0} Lucky Dice</p>`);
  P.querySelectorAll('[data-evc]').forEach(b=>b.onclick=()=>{if(b.disabled)return;const C=E.ch[+b.dataset.evc];if(C.need&&C.need(evCtx(s,run)))return;
    const before=evSnap(s,run);EVX._rolls=[];let log='';try{log=C.fx(evCtx(s,run))||'';}catch(err){console.error(err);}const rolls=EVX._rolls||[];EVX._rolls=null;
    run.eventLog=`${E.icon} <b>${esc(E.title)}</b>: ${esc(C.t)}${log?' → '+esc(log):''}`;run.lastEvent=E.id;delete run.eventPending;delete run.eventId;persist();
    showEventResult(s,run,E,C,log,rolls,before,evSnap(s,run),major);});}
/* 0.12.614 (Kyle) the event RESULTS screen: what you picked, how the dice fell, and every single thing that changed */
function evSnap(s,run){const H={};for(const k of run.team){const h=run.heroes[k]||{};H[k]={hp:h.hpf==null?1:h.hpf,inj:(h.inj||[]).map(x=>x.id),hu:h.hunger||0,th:h.thirst||0};}
  return {gold:s.gold||0,parts:s.parts||0,food:run.food||0,water:run.water||0,lucky:s.lucky||0,rer:run.rerolls||0,med:Object.assign({},run.med||{}),H,
    nx:((run.evNext&&run.evNext.why)||[]).slice(),nx2:((run.evNext2&&run.evNext2.why)||[]).slice(),pm:((run.evPerm&&run.evPerm.why)||[]).slice()};}
function showEventResult(s,run,E,C,log,rolls,A,B,major){
  const rows=[];const res=(ic,nm,a,b)=>{if(a===b)return;const up=b>a;rows.push(`<div class="evr-row"><span>${ic} ${nm}</span><span><s style="opacity:.55">${fmt(a)}</s> → <b style="color:${up?'#7dff9a':'#ff8a8a'}">${fmt(b)}</b> <small style="color:${up?'#7dff9a':'#ff8a8a'}">(${up?'+':''}${fmt(b-a)})</small></span></div>`);};
  res('💰','Gold',A.gold,B.gold);res('⚙️','Spare parts',A.parts,B.parts);res('🥫','Food',A.food,B.food);res('💧','Water',A.water,B.water);res('🎲','Lucky Dice',A.lucky,B.lucky);res('🔄','Rerolls',A.rer,B.rer);
  for(const m of new Set([...Object.keys(A.med),...Object.keys(B.med)]))if(MEDS[m])res(MEDS[m].icon,MEDS[m].name,A.med[m]||0,B.med[m]||0);
  const hero=[];for(const k of run.team){const a=A.H[k],b=B.H[k];if(!a||!b)continue;const d=heroDef(k),L=[];
    if(Math.round(a.hp*100)!==Math.round(b.hp*100))L.push(`HP <s style="opacity:.55">${Math.round(a.hp*100)}%</s> → <b style="color:${b.hp>a.hp?'#7dff9a':'#ff8a8a'}">${Math.round(b.hp*100)}%</b>`);
    for(const x of b.inj)if(!a.inj.includes(x))L.push(`<b style="color:#ff8a5a">🩸 new injury: ${esc(INJURY[x].name)}</b>`);
    for(const x of a.inj)if(!b.inj.includes(x))L.push(`<b style="color:#7dff9a">✚ ${esc(INJURY[x].name)} cured</b>`);
    if(b.hu<a.hu||b.th<a.th)L.push('<span style="color:#7dff9a">fed and watered</span>');if(b.hu>a.hu||b.th>a.th)L.push('<span style="color:#ffb070">hungrier and thirstier</span>');
    if(L.length)hero.push(`<div class="evr-row"><span>${d.icon} ${esc(d.name)}</span><span>${L.join(' · ')}</span></div>`);}
  const newOf=(a,b)=>b.slice(a.length);const nx=newOf(A.nx,B.nx),nx2=newOf(A.nx2,B.nx2),pm=newOf(A.pm,B.pm);
  const ok=rolls.length?rolls.every(r=>r.ok):null;const mixed=rolls.length>1&&rolls.some(r=>r.ok)&&rolls.some(r=>!r.ok);
  const ban=ok===null?['DONE','#9ad0ff']:mixed?['MIXED LUCK','#ffd23f']:ok?['SUCCESS','#7dff9a']:['FAILURE','#ff5a5a'];
  const P=showPanel(`<div class="cc-h" style="${major?'color:#ff9a3c':''}">${major?'★ MAJOR EVENT ★':'EVENT'} · RESULTS</div>
    <div class="cc-card evr" style="text-align:left;max-width:560px;margin:8px auto;border-color:${ban[1]}">
      <div style="display:flex;gap:12px;align-items:center"><div style="font-size:40px;line-height:1">${E.icon}</div><div><b style="font-size:16px">${esc(E.title)}</b><div class="cc-sub" style="margin:2px 0 0">You chose: <b>${esc(C.t)}</b></div></div></div>
      <div class="evr-ban" style="color:${ban[1]};border-color:${ban[1]}">${ban[0]}</div>
      ${rolls.length?`<div class="evr-rolls">${rolls.map(r=>`<span class="evr-die ${r.ok?'ok':'bad'}" title="You needed under ${Math.round(r.need*100)} on a 1-100 roll">🎲 needed ≤${Math.round(r.need*100)} · rolled <b>${Math.max(1,Math.ceil(r.v*100))}</b> ${r.ok?'✔':'✘'}</span>`).join('')}</div>`:''}
      ${log?`<p class="cc-sub" style="margin:8px 0;font-size:13px;color:#ffd27a">${esc(log.charAt(0).toUpperCase()+log.slice(1))}.</p>`:''}
      ${rows.length?`<div class="evr-sec">Supplies</div>${rows.join('')}`:''}
      ${hero.length?`<div class="evr-sec">Your team</div>${hero.join('')}`:''}
      ${nx.length?`<div class="evr-sec">⏭️ Next stage</div>${nx.map(w=>`<div class="evr-row"><span>• ${esc(w)}</span></div>`).join('')}`:''}
      ${nx2.length?`<div class="evr-sec">⏩ The stage after</div>${nx2.map(w=>`<div class="evr-row"><span>• ${esc(w)}</span></div>`).join('')}`:''}
      ${pm.length?`<div class="evr-sec">♾️ For the rest of the run</div>${pm.map(w=>`<div class="evr-row"><span>• ${esc(w)}</span></div>`).join('')}`:''}
      ${!rows.length&&!hero.length&&!nx.length&&!nx2.length&&!pm.length?'<p class="cc-sub">Nothing changed.</p>':''}
      <div style="text-align:center;margin-top:12px"><button class="cc-btn go" data-evok style="padding:8px 26px;font-size:15px">Continue to camp ▶</button></div></div>`);
  P.querySelector('[data-evok]').onclick=()=>showCamp();}
function showCamp(){try{const uf=document.querySelector('#cc .cc-uf'),R=SLOT()&&SLOT().run,team=(R&&R.team)||[];if(uf&&[...uf.querySelectorAll('[data-h]')].some(f=>!team.includes(f.dataset.h)))uf.innerHTML='';}catch(e){}   /* 0.12.680 (Kyle): a new run no longer shows the last team's life bars */
  {const s0=SLOT(),r0=s0&&s0.run;if(r0&&r0.eventPending)return showEvent();}   /* 0.12.325 an event comes first */
  const s=SLOT();const run=s.run;migrate(s,CC.player);run.pending=0;run.bag=[];try{for(const k in s.heroes||{})t7PlanSync(k,s.heroes[k]);}catch(e){}   /* 0.12.873 (Kyle): heroes on a talent preset spend new points as soon as you're back at camp */   /* 0.12.354: the old deck-card skills/items/backpack system is gone */const st=CFG.stage(run.stage,run.prestige);
  setRunModes(run);{const lg=campArrive(s,run);if(lg.length)run.campLog=lg;else if(run.campAt!==run.stage)run.campLog=[];const ac=autoCare(s,run);if(ac.length){run.campLog=(run.campLog||[]).concat(ac);persist();}}const hungry=new Set(run.needFeed||[]);
  const btn=(attrs,label,title)=>`<button class="cc-mini" ${attrs} ${title?`title="${esc(title)}"`:''}>${label}</button>`;
  const P=showPanel(`<div class="ch"><h2>${esc(st.biome.name)}<small>Stage ${run.stage}${run.prestige?' · ★'+run.prestige:''}${run.hardcore?' · ☠ Hardcore':''}${run.dnd?' · 🎲 D&amp;D':''}${run.uncensored?' · 🤬 Unfiltered':''}${run.gore?' · 🩸 Gore':''}${run.kid?' · 🖍️ Kid Mode':''}${st.boss?` · ${esc(CFG.bosses[st.boss].name)} awaits`:''}</small></h2>${(()=>{const k=weatherFor(run,run.stage,st.biome&&st.biome.id),W=WEATHER[k];return W?`<span class="wx" title="${esc(W.name+': '+W.tip)}">${W.icon||'🌙'}</span>`:'';})()}<button data-flip data-say="Turn the screen" title="Turn the whole game sideways, for phones that won't rotate">🔄</button></div>
    ${campRes(s,run)}<div class="cc-firehost"></div>${campTiles(s,run)}
    ${(run.reserve||[]).length?`<div class="cc-card" style="border-color:#c8a0ff"><b>🪑 Reserves</b> <span class="cc-sub" style="font-size:11px">(${run.reserve.length}/${reserveSlots(run)} slots) · they train at camp: +${reserveXp(run,true)} XP when the team wins a stage, +${reserveXp(run,false)} when it loses or retries · swap one in for the next stage</span>
      ${run.reserve.map(b=>{const d=heroDef(b),H=s.heroes[b];return `<div style="margin-top:8px;display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span data-rpor="${b}"></span><b>${d.icon} ${esc(d.name)}</b> LV ${H?H.lvl:1} ${roleChips(b)}
        <span style="display:flex;gap:6px;flex-wrap:wrap">${missAwaySet(run).has(b)?`<span class="cc-sub" style="font-size:11px;margin:0;color:#7fd0ff">🗺️ away on a mission</span>`:''}${missAwaySet(run).has(b)?'':run.team.map(k=>`<button class="cc-btn" data-swap="${k}" data-in="${b}" style="padding:8px 12px;min-height:40px">⇄ for ${heroDef(k).icon} ${esc(heroDef(k).name)}</button>`).join('')}<button class="cc-btn" data-retire="${b}" style="padding:8px 12px;min-height:40px;border-color:#ff8a5a;color:#ffb08a">🚪 Retire</button></span></div>`;}).join('')}</div>`:''}
    <div class="ht">Your team<span title="All of your heroes' Power added up">⚡ ${teamPower(s,run.team)}</span></div>
    <div class="cc-load hg">${run.team.map(k=>{const d=heroDef(k),hv=run.heroes[k],L=s.heroes[k];
      const hpk=hv.dead?0:(hv.hpf==null?1:hv.hpf);return `<div class="hc"><div class="hc-t"><span data-por="${k}"></span><div class="hc-n"><b>${esc(d.name.replace(/_/g,' '))}</b><small>LV ${L.lvl} · <span title="Power: level, talents, gear item levels and Lucky Dice rolls, added up">⚡ ${heroPower(s,k)}</span></small>
        <div class="hbar" title="${hv.dead?'Fallen: comes back at 25% life':'Life'}"><u style="width:${Math.round(hpk*100)}%"></u><span>${hv.dead?'💀 fallen':'❤️ '+(hv.maxHp?Math.round(hpk*hv.maxHp)+'/'+hv.maxHp:Math.round(hpk*100)+'%')}</span></div></div></div><div>
        ${''}
        ${(()=>{const C=CHAR[k]||{};const DG=heroDmgG(k),SS6=heroStats(k,L,null);const abTag=A=>A.passive?'':` · ${DG.dt==='m'?'magic':'physical'}, grade ${DG.a} (+${statFlat(SS6.tot,DG.a,DG.dt==='m')} from stats)`;   /* 0.12.575 */
          const C6=abFilter6(k,L,C)||C;const ab=abOrder(C6.abilities).map(A=>[A.passive?'✦':'⚔',A.name||A.id,(abilDesc(k,L,A.id)||'')+abTag(A),A]);   /* 0.12.56 (Kyle): Skills tab: his own abilities plus what his deck gives him; hover any for the details */
          const chip=([ic,n,d,A0],col)=>`<span class="cc-chip" style="cursor:help;border-color:${col}" data-tiph="${esc('<div class="tt-h">'+esc(n.replace(/_/g,' '))+'</div>'+fmtAbil(d)+roleFx(k,A0,d))}">${ic} ${esc(n.replace(/_/g,' '))}</span>`;
          const v6=TREE6[k]?tree6Unlocks(k,L):[];   /* 0.12.570 (Kyle): abilities he's unlocked in the new tree, and his six stats (tap one for what it gives him) */
          return '';})()}
        ${MECH_KEYS.has(k)&&!run.heroes[k].dead?(()=>{const n=needsOf(run,k);const c=['#7ee081','#ffd060','#ff9040','#ff4a3a'][n.h];   /* 0.12.342 Warhound upkeep */
          const tip=n.h?`Next stage, the full penalties of tier ${n.h}: heals on him ${Math.round(HUNGER.heal[n.h]*100)}% weaker, ${Math.round(HUNGER.spd[n.h]*100)}% slower, -${HUNGER.acc[n.h]} accuracy, starts with ${Math.round(HUNGER.hp[n.h]*100)}% less HP, foggy targeting and a slow power drain. 1 spare part fixes one tier.`:'Tuned up and ready.';
          return `<div class="hc-p">${pips('🔧',3-n.h,BOT_WEAR[n.h]+': '+tip+(n.h?' Out of spare parts, so he is wearing down.':' Fixes himself with spare parts on his own.'),c)}</div>`;})():''}
        ${!MECH_KEYS.has(k)&&!run.heroes[k].dead?(()=>{const n=needsOf(run,k);const fc=upgT(run,'kitchen')?.5:1;   /* 0.12.72 Hunger & Thirst tiers */
          const hc=['#7ee081','#ffd060','#ff9040','#ff4a3a'][n.h],tc=['#7fd0ff','#ffd060','#ff9040','#ff4a3a'][n.t];
          const hT=n.h?`Next stage: heals on them ${Math.round(HUNGER.heal[n.h]*100)}% weaker, ${Math.round(HUNGER.spd[n.h]*100)}% slower moving and attacking, -${HUNGER.acc[n.h]} accuracy, and they start with ${Math.round(HUNGER.hp[n.h]*100)}% less HP.`:'Well fed.';
          const tT=n.t?`Next stage: foggy head (Perception -${THIRST.perc[n.t]}, plans and focus -${THIRST.think[n.t]}, decisions ${Math.round((THIRST.slow[n.t]-1)*100)}% slower) and a slow life drain (${(THIRST.drain[n.t]*100).toFixed(2)}% of max HP a second).`:'Well watered.';
          return `<div class="hc-p">${pips('🍖',3-n.h,HUNGER.names[n.h]+': '+hT+' Eats on his own each Day.',hc)}${pips('💧',3-n.t,THIRST.names[n.t]+': '+tT+' Drinks on his own each Day.',tc)}</div>`;})()
          :(MECH_KEYS.has(k)?``:'')}
        ${(()=>{L.tk=k;treeInit(L);try{t7PlanSync(k,L);}catch(e){}const fr=talFree(L);const T=treeOf(k);if(!T)return '';   /* 0.12.311 TALENT TREES: one button, the tree opens over the camp */
          const got=T.map((B,bi)=>{const p=treeBranchPts(k,L,bi);return p?`<span class="cc-chip" title="${esc(B.name)}">${B.icon} ${esc(B.name)} ${p}</span>`:'';}).join('');
          const gN=gearSlotsOf(k).filter(x=>((s.gear&&s.gear.eq&&s.gear.eq[k])||{})[x[0]]).length,gM=gearSlotsOf(k).length;   /* 0.12.803 (Kyle): three same-size buttons, Gear shows n/4, and his two basic attacks in boxes */
          return `<div class="hb" style="margin-top:8px"><button data-csheet="${k}" data-say="About ${esc(d.name.replace(/_/g,' '))}" title="Stats, what each point does, and his abilities"><i>📋</i><b>Stats</b></button><button data-tree="${k}" data-say="Talents" title="Open this hero's talent tree. Spending, taking back and resetting points is free."><i>🌳</i><b>Talents</b>${fr?`<em title="${fr} points to spend">${fr}</em>`:''}</button><button data-gear="${k}" data-say="Gear" title="Gear slots. Swapping is free."><i>🎒</i><b>Gear ${gN}/${gM}</b></button></div><div class="kidhide">${basicBoxes(k,L)}</div>`;})()}
        ${(()=>{const H=run.heroes[k];const I=(H&&H.inj)||[];if(!I.length)return '';const md=run.med||{};   /* 0.12.296 injuries + treatment */
          return `<div class="cc-sub" style="font-size:11px;margin:4px 0 0;color:#ffb070">🩺 ${I.map(x=>{const D=INJURY[x.id];return `<b title="${esc(D.txt)}" style="cursor:help">${D.icon} ${D.name}</b> <span style="opacity:.75">(${x.st} stage${x.st>1?'s':''}${x.fresh?', fresh':''})</span>`;}).join(' · ')}${H.numb?' <span style="color:#9ae6ff">💊 numbed next stage</span>':''}
            ${[...new Set(I.map(x=>INJURY[x.id].fix))].filter(m=>m!=='parts').concat(!MECH_KEYS.has(k)&&I.some(x=>x.id!=='concuss')&&!H.numb?['pills']:[]).filter((v,i,a)=>a.indexOf(v)===i).map(m=>btn(`data-treat="${k}|${m}" ${md[m]>0?'':'disabled'}`,`${MEDS[m].icon} ${MEDS[m].name} (${md[m]||0})`,MEDS[m].txt)).join(' ')}${I.filter(x=>INJURY[x.id].fix==='parts').map(x=>{const c=repairCost(run,x.id);return btn(`data-repair="${k}|${x.id}" ${(s.parts||0)<c?'disabled':''}`,`🔧 Fix ${INJURY[x.id].name} · ⚙️ ${c}`,'Repair it with spare parts'+(run.team.includes('eng')?' (half price: the Engineer is here)':''));}).join(' ')}</div>`;})()}
        ${(()=>{lkMigrate(L);const C=talChar(k,L)||{};const T=luckyTargets(C);const lu=L.ld||{};   /* 0.12.340 basic attack dice + Lucky Dice v2 (changed values in their tier color) */
          const d=w=>{const D=C[w].dice;const x=lu[w];const col=x?LK_TIER[x.t].c:null;const base=(CHAR[k][w]||{});return `${w==='melee'?'⚔️':'🏹'} <span ${x?`style="color:${col};font-weight:700" title="Changed by a Lucky Die (${LK_TIER[x.t].n}). Base ${base.dice?base.dice[0]+'d'+base.dice[1]+(base.flat?'+'+base.flat:''):'?'}"`:''}>${D[0]}d${D[1]}${(()=>{const G6=heroDmgG(k),S6=heroStats(k,L,null).tot;const b=w==='melee'?statFlat(S6,G6.m,false):statFlat(S6,G6.r,G6.rM);return b?'+'+b:'';})()}</span>`;};   /* 0.12.575: dice + stat bonus */
          const ll=L.luckyLast;const llT=ll&&ll.tier!=null?` <b style="color:${LK_TIER[ll.tier].c}">🎲 ${LK_TIER[ll.tier].n}${ll.tier===9?' — JACKPOT!':ll.tier===0?' — unlucky':''}: ${ll.kind==='stat'?`${ll.icon} ${ll.name} ${ll.from} → ${ll.to}`:`${ll.w==='melee'?'⚔️':'🏹'} ${ll.from} → ${ll.to}`}</b>`:'';
          const lsT=L.ls?Object.entries(L.ls).filter(([x,r])=>LK_STAT[x]).map(([x,r])=>{const S=LK_STAT[x],v=S.v[r.t],c=LK_TIER[r.t].c;return `<span class="cc-chip" style="border-color:${c};color:${c}" title="Lucky Die (${LK_TIER[r.t].n})">🎲 ${S.icon} ${S.f(v)}</span>`;}).join(''):'';
          const pick=CC.lkPick===k;const nL=s.lucky||0;
          const rollUI=nL>0?(pick?` <span style="display:inline-flex;gap:4px;margin-left:6px">${Object.entries(LK_CAT).map(([c,V])=>`<button class="cc-btn" data-lkc="${k}|${c}" style="padding:2px 8px;font-size:11px;border-color:#7dff9a;color:#7dff9a" title="${c==='off'?'Basic attack dice (size, count or flat), crit, attack speed or accuracy':c==='def'?'Armor, max HP, dodge or knockback resist':'Move speed, energy regen, Luck or cooldowns'}">${V.icon} ${V.name}</button>`).join('')}<button class="cc-btn" data-lkx="1" style="padding:2px 6px;font-size:11px">✕</button></span>`:` <button class="cc-btn" data-lucky="${k}" style="margin-left:6px;padding:2px 8px;font-size:11px;border-color:#7dff9a;color:#7dff9a" title="Spend 1 Lucky Die: pick Offense, Defense or Utility. It might go up. It might go down. Good luck.">${LUCKY_ICON} Roll Lucky Die (${nL})</button>`):'';
          if(!lsT&&!llT&&!rollUI)return '';
          return `<div class="cc-sub" style="font-size:11px;margin:4px 0 0">${lsT?` <span class="cc-chips" style="display:inline-flex;flex-wrap:wrap">${lsT}</span>`:''}${llT}${rollUI}</div>`;})()}
        ${hv.carry&&(hv.carry.courage||hv.carry.medkit||hv.carry.defib||(hv.carry.kit||[]).length)?`<div class="cc-sub" style="font-size:11px;margin:4px 0 0">🎒 Carrying into the stage: ${[hv.carry.courage?'Liquid Courage':'',hv.carry.medkit?'Medkit':'',hv.carry.defib?'Defibrillator':'',...(hv.carry.kit||[]).map(x=>x==='bat'?'Battery':'Medicine')].filter(Boolean).join(', ')}</div>`:''}</div></div>`;}).join('')}
      </div>${(()=>{const T=teamRoles(run.team),ks=Object.keys(ROLES).filter(r=>T[r]);return `<div class="kidhide"><button class="cc-tbbar" data-tb aria-expanded="${run.tbOpen?'true':'false'}"><span>🤝 Team bonuses</span><span class="ic">${ks.map(r=>`<span style="color:${ROLES[r].c}">${ROLES[r].icon}${T[r].n>1?'<small>×'+T[r].n+'</small>':''}</span>`).join(' ')}</span><span class="ar">${run.tbOpen?'▲':'▼'}</span></button>${run.tbOpen?roleBar(run.team,false):''}</div>`;})()}   <!-- 0.12.553 (Kyle): team bonuses under the campfire, folded away until you open them -->
    ${s.resetNote689?`<div class="cc-help" style="border-color:#7fd0ff">📜 The camp got rebuilt for Blueprints: every game was reset to stage 1. Your hero levels, talents, gear and Lucky Dice stayed. You start with Water Station, Kitchen and Triage Station built, 25 gold, 25 parts, 25 food, 25 water and 5 medicine.</div>`:''}
    ${s.upgRefund471>0?`<div class="cc-help" style="border-color:#ffd23f">🪙 Camp upgrades were cut in half to give you something to grind for — you got <b>${fmt(s.upgRefund471)} gold</b> back.</div>`:''}
    ${(()=>{try{if(localStorage.getItem('cc-camphelp')==='off')return '';}catch(e){}return `<div class="cc-help kidhide" data-camphelp>🏕️ <b>Camp tips</b> · Tap <b>⛺ Upgrades</b> to see what you've built and every camp upgrade, its tiers and prices. Heroes eat and drink on their own every Day (1 food + 1 water each); keep supplies up or they get hungry and thirsty. Anything with a dotted underline or ⓘ shows more info when you tap it.
      <div style="margin-top:6px;display:flex;gap:8px"><button class="cc-btn" data-helpx="once" style="padding:2px 10px">Got it</button><button class="cc-btn" data-helpx="off" style="padding:2px 10px;opacity:.75">Don't show again</button></div></div>`;})()}
    <p class="cc-sub kidhide">Score ${fmt(run.score)} · save point.${run.ff?` <b style="color:#7dff9a">🌱 Fall Forward ${run.ff}/${FF_MAX}: +${FF.dmg[run.ff]} bonus damage, −${Math.round(FF.dr[run.ff]*100)}% damage taken, +${Math.round(FF.xp[run.ff]*100)}% XP, +${Math.round(FF.gold[run.ff]*100)}% gold pile size.</b>`:''}</p>
    <div class="cc-load">${campPanel(s,run,btn)}</div>
    <p class="cc-sub" id="cc-campmsg" style="margin:8px 0 0"></p>${campDock(s,run)}`);
  if(s.upgRefund471){delete s.upgRefund471;persist();}if(s.resetNote689){delete s.resetNote689;persist();}   /* 0.12.490 (Kyle): the 0.12.471 refund notice shows once, then it's cleared */
  P.querySelectorAll('[data-por]').forEach(e=>e.replaceWith(portrait(e.dataset.por,64)));{const fh=P.querySelector('.cc-firehost');if(fh)campScene(fh,run);}P.querySelectorAll('[data-helpx]').forEach(x=>x.onclick=()=>{if(x.dataset.helpx==='off'){try{localStorage.setItem('cc-camphelp','off');}catch(e){}}const el=P.querySelector('[data-camphelp]');if(el)el.remove();});
  const msg=t=>{const m=P.querySelector('#cc-campmsg');if(m)m.textContent=t;};
  const bg=P.querySelector('[data-begin]');if(bg)bg.onclick=()=>{campDepart(run);persist();beginStage();};
  {const pb=P.querySelector('[data-pvp]');if(pb)pb.onclick=()=>showPvp();}
  P.querySelectorAll('[data-csheet]').forEach(x=>x.onclick=()=>showSheet(x.dataset.csheet));
  P.querySelectorAll('[data-botfix]').forEach(x=>x.onclick=()=>{if(maintainBot(s,run,x.dataset.botfix)){sfx('level');persist();showCamp();}});
  P.querySelectorAll('[data-rations]').forEach(rb=>rb.onclick=()=>{const n=extraRations(run);if(n){sfx('heal');persist();showCamp();}else{rb.querySelector('b').textContent='Need food';}});   /* 0.12.394 */
  P.querySelectorAll('[data-feedall]').forEach(fa=>fa.onclick=()=>{let fd=feedAll(run);while(maintainBot(s,run))fd++;   /* 0.12.456 (Kyle): Feed All also tunes up the Warhound with spare parts */if(fd){sfx('level');persist();showCamp();}else{fa.textContent='Not enough supplies';}});
  P.querySelectorAll('[data-hunker]').forEach(b=>b.onclick=()=>{if(!b.dataset.sure){b.dataset.sure=1;const sh=(run.food||0)<HUNKER.food||(run.water||0)<HUNKER.water;b.querySelector('b').textContent='Sure?';const sm=b.querySelector('small');if(sm)sm.textContent=sh?'⚠️ hungry':'tap again';msg(sh?'Not enough supplies: everyone gets hungrier. Tap Rest again to do it anyway.':'Skip a Day here? Tap Rest again.');sayIt(sh?'Not enough food. Tap again to rest anyway':'Tap again to rest');return;}const lg=hunkerDown(s,run);run.campLog2=lg.join(' ');sfx('level');persist();showCamp();});   /* 0.12.806 (Kyle) */
  P.querySelectorAll('[data-feed]').forEach(b=>b.onclick=()=>{const [k,w]=b.dataset.feed.split('|');if(feedUnit(run,k,w)){sfx('level');persist();showCamp();}});
  P.querySelectorAll('[data-treat]').forEach(b=>b.onclick=()=>{const [k,m]=b.dataset.treat.split('|');const r=treatInjury(run,k,m);if(r==='ok'){sfx('level');persist();showCamp();}else msg({none:'You have no '+MEDS[m].name+'.',clean:'Nothing for that to fix.'}[r]||'Can\'t use that.');});   /* 0.12.296 */
  P.querySelectorAll('[data-repair]').forEach(b=>b.onclick=()=>{const [k,id]=b.dataset.repair.split('|');const r=repairInjury(s,run,k,id);if(r==='ok'){sfx('level');persist();showCamp();}else msg(r==='parts'?'Not enough spare parts.':'Nothing to fix.');});   /* 0.12.297 Warhound repairs */
  P.querySelectorAll('[data-medb]').forEach(b=>b.onclick=()=>{const m=b.dataset.medb;if(m==='pills'){if(!upgT(run,'medcab'))return msg('Build the Medicine Cabinet for painkillers.');if((s.meds||0)<1)return msg('No medicine left.');s.meds--;run.med=run.med||{};run.med.pills=(run.med.pills||0)+1;sfx('level');persist();showCamp();campToast('💊 +1 Painkillers (now '+run.med.pills+')');return;}const c=MEDS[m].parts;if((s.parts||0)<c)return msg('Not enough spare parts.');s.parts-=c;run.med=run.med||{};run.med[m]=(run.med[m]||0)+1;sfx('level');persist();showCamp();campToast(MEDS[m].icon+' +1 '+MEDS[m].name+' (now '+run.med[m]+')');});
  P.querySelectorAll('[data-lucky]').forEach(b=>b.onclick=()=>{CC.lkPick=b.dataset.lucky;showCamp();});
  P.querySelectorAll('[data-lkx]').forEach(b=>b.onclick=()=>{CC.lkPick=null;showCamp();});
  P.querySelectorAll('[data-lkc]').forEach(b=>b.onclick=()=>{if(!((s.lucky||0)>0))return;const [k,c]=b.dataset.lkc.split('|'),H=s.heroes[k];if(!H)return;const r=luckyRoll(k,H,null,c);if(!r)return;s.lucky--;H.luckyLast=r;CC.lkPick=null;persist();sfx(r.tier>=2?'level':'die');showCamp();});   /* 0.12.340 Lucky Dice v2 */
  P.querySelectorAll('[data-talrr]').forEach(b=>b.onclick=()=>{if(!(run.rerolls>=1))return;const k=b.dataset.talrr,H=s.heroes[k];if(!H||!H.offer)return;const prev=H.offer.ids.slice();let nw=talRoll(k,H);for(let i=0;i<6&&nw.ids.every(x=>prev.includes(x));i++)nw=talRoll(k,H);H.offer=nw;run.rerolls--;sfx('level');persist();showCamp();});   /* 0.12.280 dice on stat picks */
  P.querySelectorAll('[data-tree]').forEach(b=>b.onclick=()=>showTree(b.dataset.tree));
  P.querySelectorAll('[data-gear]').forEach(b=>b.onclick=()=>showGear(b.dataset.gear));
  P.querySelectorAll('[data-tal]').forEach(b=>b.onclick=()=>{const [k,...r]=b.dataset.tal.split('|');const id=r.join('|');const H=s.heroes[k];if(talTake(k,H,id)){sfx('level');persist();showCamp();}});
  P.querySelectorAll('[data-upgp]').forEach(b=>b.onclick=()=>{const id=b.dataset.upgp,pp=upgParts(run,id);run.picked=run.picked||[];if(run.picked.includes(id)||(s.parts||0)<pp)return;s.parts-=pp;run.upg=run.upg||{};run.upg[id]=(run.upg[id]||0)+1;run.upgBought=1;run.picked.push(id);sfx('level');persist();showCamp();});
  {const rb=P.querySelector('[data-reroll]');if(rb)rb.onclick=()=>{if(!(run.rerolls>=1))return;const prev=run.offers||[];let nw=campOffers(run);for(let i=0;i<6&&nw.length&&nw.every(id=>prev.includes(id));i++)nw=campOffers(run);run.offers=nw;run.rerolls--;sfx('level');persist();showCamp();};}   /* 0.12.188 camp reroll */
  P.querySelectorAll('[data-upg]').forEach(b=>b.onclick=()=>{const id=b.dataset.upg,pr=upgPrice(run,id);run.picked=run.picked||[];if(run.picked.includes(id)||(s.gold||0)<pr)return;s.gold-=pr;run.upg=run.upg||{};run.upg[id]=(run.upg[id]||0)+1;run.upgBought=1;run.picked.push(id);sfx('level');persist();showCamp();});
  {const cb=P.querySelector('[data-con]');if(cb)cb.onclick=()=>{run.conOpen=!run.conOpen;persist();showCamp();};}
  P.querySelectorAll('[data-conb]').forEach(b=>b.onclick=()=>{const id=b.dataset.conb,pr=conPrice(run,id);if((s.gold||0)<pr)return;s.gold-=pr;run.upg=run.upg||{};run.upg[id]=(run.upg[id]||0)+1;sfx('level');persist();showCamp();});
  P.querySelectorAll('[data-conp]').forEach(b=>b.onclick=()=>{const id=b.dataset.conp,pp=conParts(run,id);if((s.parts||0)<pp)return;s.parts-=pp;run.upg=run.upg||{};run.upg[id]=(run.upg[id]||0)+1;sfx('level');persist();showCamp();});
  P.querySelectorAll('[data-msel]').forEach(b=>b.onclick=()=>{const [i,k]=b.dataset.msel.split('|');const L=missSel[i]=(missSel[i]||[]).slice();const j=L.indexOf(k);if(j>=0)L.splice(j,1);else{for(const x in missSel)if(x!==i)missSel[x]=(missSel[x]||[]).filter(y=>y!==k);L.push(k);if(L.length>2)L.shift();}showCamp();});
  P.querySelectorAll('[data-msend]').forEach(b=>b.onclick=()=>{const i=+b.dataset.msend;const r=missSend(s,run,i,(missSel[i]||[]));if(r==='ok'){missSel={};sfx('level');persist();showCamp();campToast('🗺️ Mission started');}else msg(r==='last'?'Someone has to stay and run the stages.':'Pick 1-2 free heroes.');});
  P.querySelectorAll('[data-finfo]').forEach(c=>c.onclick=e=>{if(e.target.closest('button'))return;const i=+c.dataset.finfo;fairInfo=fairInfo===i?-1:i;showCamp();});   /* 0.12.693 (Kyle): tap a stall for its details */
  P.querySelectorAll('[data-fair]').forEach(b=>b.onclick=e=>{e.stopPropagation();const r=fairBuy(s,run,+b.dataset.fair);if(r==='ok'){sfx('level');persist();showCamp();campToast('🎪 Bought!');}else msg({gold:'Not enough gold.',full:'Your stash is full.',have:'You already have that blueprint.'}[r]||'Can\'t buy that.');});
  P.querySelectorAll('[data-bench]').forEach(b=>{const go=()=>{const id=b.dataset.bench;if(id==='kennel'){showKennelBook(run);return;}campBench=campBench===id?null:id;if(campBench)run.tentOpen=false;showCamp();};b.onclick=go;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}};});
  P.querySelectorAll('[data-hideout]').forEach(b=>{b.onclick=()=>showHideout();if(b.tagName!=='BUTTON')b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showHideout();}};});
  P.querySelectorAll('.cc-tent[data-a="opts"]').forEach(b=>{b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showOptions();}};});
  P.querySelectorAll('[data-tb]').forEach(b=>b.onclick=()=>{run.tbOpen=!run.tbOpen;persist();showCamp();});
  P.querySelectorAll('[data-tent]').forEach(b=>{b.onclick=()=>{run.tentOpen=!run.tentOpen;if(run.tentOpen)campBench=null;persist();showCamp();};b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();b.onclick();}};});   /* 0.12.549 the tent opens the upgrades drawer */
  P.querySelectorAll('[data-rpor]').forEach(e=>{const c=portrait(e.dataset.rpor);c.style.width='56px';c.style.height='56px';c.style.objectFit='contain';c.style.flex='0 0 56px';e.replaceWith(c);});
  P.querySelectorAll('[data-retire]').forEach(b=>b.onclick=()=>showRetire(b.dataset.retire));
  P.querySelectorAll('[data-swap]').forEach(b=>b.onclick=()=>{const out=b.dataset.swap,inn=b.dataset.in,i=run.team.indexOf(out),j=(run.reserve||[]).indexOf(inn);if(i<0||j<0)return;run.team[i]=inn;run.reserve[j]=out;run.heroes[inn]=run.heroes[inn]||{hpf:1,dead:false,spells:[],items:[]};
    if(run.needFeed){const q=run.needFeed.indexOf(out);if(q>=0)run.needFeed[q]=inn;}sfx('level');persist();campToast('⇄ '+heroDef(inn).name+' is in, '+heroDef(out).name+' rests at camp');showCamp();});   /* 0.12.539 swap a reserve in */
  P.querySelectorAll('[data-scout]').forEach(b=>b.onclick=()=>{const id=b.dataset.scout;if(upgT(run,'tower')>=4){let a=[].concat(run.scoutPick||[]);if(!a.includes(id)&&SCOUT[id].wx)a=a.filter(x=>!SCOUT[x].wx);a=a.includes(id)?a.filter(x=>x!==id):a.concat(id).slice(-2);run.scoutPick=a.length?a:null;}   /* 0.12.539: only one report can call the weather */else run.scoutPick=id;persist();showCamp();});   /* 0.12.105 Map Table: two roads */
  P.querySelectorAll('[data-focus]').forEach(b=>b.onclick=()=>{const k=b.dataset.focus;const r=takeFocus(run,s,k);if(r==='ok'){sfx('level');persist();showCamp();campToast('💊 '+heroDef(k).name+' is dosed for the next stage');}else msg({meds:'No medicine left.',has:heroDef(k).name+' already took one.'}[r]||'Can\'t do that.');});   /* 0.12.467 */
  P.querySelectorAll('[data-brew]').forEach(b=>b.onclick=()=>{const k=b.dataset.brew;const r=brewCourage(run,k);if(r==='ok'){sfx('level');persist();showCamp();campToast('🫙 Jar packed for '+heroDef(k).name);const m=document.querySelector('#cc-campmsg');if(m)m.textContent='🫙 Poured '+heroDef(k).name+' a jar of Liquid Courage (−'+STILL_FOOD[upgT(run,'still')-1]+' food, −'+STILL_FOOD[upgT(run,'still')-1]+' water).';}else msg({max:'No more brewing this camp.',food:'Not enough food.',water:'Not enough water.',has:heroDef(k).name+' already has a jar.'}[r]||'Can\'t brew that.');});
  P.querySelectorAll('[data-forge]').forEach(b=>b.onclick=()=>{const r=forgeCraft(s,run,b.dataset.forge);if(r&&r.g!=null){sfx('level');persist();showCamp();campToast('⚒️ Forged: '+gearName(r)+' ('+GEAR_RAR[gearDef(r).r].n+')');}else msg({parts:'Not enough spare parts.',gold:'Not enough gold.',full:'Your stash is full.'}[r]||'Can\'t craft that.');});
  P.querySelectorAll('[data-brewp]').forEach(b=>b.onclick=()=>{const r=apothBrew(s,run);if(r&&r.g!=null){sfx('level');persist();showCamp();campToast('⚗️ Brewed: '+gearName(r)+' ('+GEAR_RAR[gearDef(r).r].n+')');}else msg({parts:'Not enough spare parts.',gold:'Not enough gold.',full:'Your stash is full.'}[r]||'Can\'t brew that.');});
  P.querySelectorAll('[data-distill]').forEach(b=>b.onclick=()=>{const r=forgeFuse(s,run,+b.dataset.distill,1);if(r&&r.g!=null){sfx('level');persist();showCamp();campToast('⚗️ Distilled: '+gearName(r)+' ('+GEAR_RAR[gearDef(r).r].n+')');}else msg('Need 3 potions of that rarity.');});
  P.querySelectorAll('[data-fuse]').forEach(b=>b.onclick=()=>{const r=forgeFuse(s,run,+b.dataset.fuse);if(r&&r.g!=null){sfx('level');persist();showCamp();campToast('⚒️ Fused: '+gearName(r)+' ('+GEAR_RAR[gearDef(r).r].n+')');}else msg('Need 3 of that rarity.');});
  P.querySelectorAll('[data-tri]').forEach(b=>b.onclick=()=>{const [w,k]=b.dataset.tri.split('|');const r=triageBuild(s,run,w,k);if(r==='ok'){sfx('level');persist();showCamp();campToast(({med:'🩹 Medkit',defib:'⚡ Defibrillator',bat:'🔋 Battery'}[w]||'Built')+' packed for '+heroDef(k).name);}else msg({max:'No more builds at this camp.',parts:'Not enough spare parts.',has:heroDef(k).name+' already carries one of those.'}[r]||'Can\'t build that.');});

  P.querySelector('[data-quit]').onclick=showSlots;
  campModal(P,run);
}
/* 0.12.239 (Kyle): every stage you finish, won or lost, charges the reroll 50% (two results = a full reroll), up to 1 banked unless you already had more */
const DICE_MAX=3;   /* 0.12.280 (Kyle): bank up to 3 reroll dice; every stage you finish, won or lost, charges 25% of a die */
function rerollRefill(run){const r=run.rerolls||0;if(r<DICE_MAX)run.rerolls=Math.min(DICE_MAX,Math.round((r+.25)*4)/4);}
const LUCKY_ICON='<span style="display:inline-block;filter:hue-rotate(95deg) saturate(2.2) drop-shadow(0 0 3px #7dff9a)">🎲</span>';   /* 0.12.281 Lucky Die: a green glowing die */
function luckyStr(s){const n=s.lucky||0;return n?`${LUCKY_ICON.repeat(Math.min(n,5))} Lucky Di${n>1?'ce':'e'} (${n})`:'';}
function diceStr(run){const r=run.rerolls||0,n=Math.floor(r),p=Math.round((r%1)*100);return `${n?'🎲'.repeat(n):'<span style="opacity:.45">🎲</span>'} (${n})${p?` <span style="opacity:.75">+${p}% charged</span>`:''}`;}
function endRun(s,victory){const r=s.run;if(!r)return;const tot=r.score;
  if(r.prestige*100+r.stage>s.best.prestige*100+s.best.stage){s.best.stage=r.stage;s.best.prestige=r.prestige;}s.best.score=Math.max(s.best.score,tot);s.run=null;persist();}
// ---------------------------------------------------------------- playing
function ufTip(h){const C=CHAR[h.key]||{};const ab=abOrder(C.abilities||[]);   /* 0.12.81: phone unit-frame tip: abilities (actives first, passives last) */
  return `<div class="tt-h">${esc(h.def.name)} · LV ${h.lvl}</div>`+ab.map(A=>`<div class="tt-b"><b>${A.passive?'✦':'⚔'} ${esc((A.name||A.id).replace(/_/g,' '))}</b>${A.passive?' <span style="opacity:.6">(passive)</span>':''}${(()=>{const d=abilDesc(h.key,(SLOT()&&SLOT().heroes[h.key])||null,A.id)||'';return fmtAbil(d)+roleFx(h.key,A,d);})()}</div>`).join('')+`<div class="tt-b" style="opacity:.7;margin-top:4px">Tap again to close.</div>`;}
function beginStage(){{const w=document.getElementById('cc-benchwin');if(w)w.remove();}
  const s=SLOT(),run=s.run;panel.hidden=true;CC.paused=false;
  try{for(const k of run.team||[])t7PlanSync(k,s.heroes[k]);}catch(e){}   /* 0.12.855 talent presets spend new points before the stage */
  /* 0.12.73 (Kyle) Retry: snapshot everything at the start of the stage (heroes, HP, items, herbs, kit, buffs, gold, parts, supplies, run state) */
  if(run.retries==null)run.retries=1;try{const r2=Object.assign({},run);delete r2.snap;run.snap=JSON.stringify({run:r2,gold:s.gold||0,parts:s.parts||0,heroes:s.heroes,best:s.best});}catch(e){run.snap=null;}
  if(run.inStage===run.stage)run.retryStage=run.stage;run.inStage=run.stage;   /* 0.12.394: starting the same stage again (a loss, a restart, a quit or a refresh) means it's not a first try */
  CC.game=new Game({run,slot:s});window.__CCG=CC.game;stageView(run,s,`STAGE ${run.stage}`);
  root.querySelector('[data-a=restart]').hidden=false;}
function stageView(run,s,title){{const o=root.querySelector('.cc-pvp');if(o)o.remove();}CC.lv0=Object.fromEntries(run.team.map(k=>[k,s.heroes[k].lvl]));
  hud.style.gridTemplateColumns=`repeat(${run.team.length},minmax(0,1fr))`;
  hud.innerHTML=(CC.game.run&&!CC.game.demo?`<div class="cc-hudroles">${Object.entries((CC.game.mtD&&CC.game.roles)||teamRoles(CC.game.run.team)).map(([r,o])=>`<span class="cc-role" style="--rc:${ROLES[r].c}" title="${esc(ROLES[r].name)} x${o.n}: ${esc(roleSum(r,Math.min(3,o.n)))}">${ROLES[r].icon}${o.n>1?'×'+o.n:''}</span>`).join('')}</div>`:'')+CC.game.heroes.map(h=>`<div class="cc-hc" data-h="${h.key}"><span data-por="${h.key}"></span><div style="flex:1;min-width:0"><div class="n">${esc(h.def.name)} <span style="color:#ffd23f">${h.lvl}</span></div><div class="bar"><i></i></div>
    </div></div>`).join('');
  hud.querySelectorAll('[data-por]').forEach(e=>e.replaceWith(portrait(e.dataset.por)));
  /* 0.12.81 (Kyle) phones: small WoW-style unit frames in the top-left of the sky instead of the panels under the stage; tap one to see its abilities */
  const uf=$('.cc-uf',root);uf.innerHTML=CC.game.heroes.map(h=>{const col=(typeof CALL_COLOR!=='undefined'&&CALL_COLOR[h.key])||'#9ad0ff';return `<div class="uf" data-h="${h.key}" data-tiph="${esc(ufTip(h))}"><div class="ufb"><div class="ufn" style="color:${col}">${esc(h.def.name)} <span class="lv">${h.lvl}</span><span class="ufs"></span></div><div class="ufh"><i style="background:linear-gradient(${col},${col}aa)"></i></div><div class="ufe"><i></i></div></div></div>`;}).join('');
  uf.querySelectorAll('[data-por]').forEach(e=>e.replaceWith(portrait(e.dataset.por)));
  flash(title,1400);
  {const cb=root.querySelector('[data-a=con]');if(cb)cb.hidden=true;}layout();CC.last=performance.now();cancelAnimationFrame(CC.raf);CC.raf=requestAnimationFrame(loop);
}
/* 0.12.217 the radio's messages: a roast of the crew or something fun. Each one plays once per browser before they repeat */
const RADIO_LINES=["This is an emergency broadcast: Shane has left his house. Repeat: Shane has left his house. It is either work or cigarettes.", "Shane spotted riding his moped through a blizzard. Survivors report the moped is in better shape than Shane.", "Shane would like you to know Dexter is the greatest show ever made. Shane would also like you to know nothing about television.", "Breaking: Shane's lungs have filed for a restraining order against his cigarettes.", "Shane thinks he's the funniest man alive. The dead disagree. And they're the only audience he's got.", "Shane once told everyone he wished he got crippled so he could game forever. The zombies are happy to help.", "Reports confirm Shane has a new girlfriend from the same state as the last one. JP says the man has a type.", "Shane tried to whisper something nasty about a guy at the bar. The guy heard it. Shane learned a new kind of running.", "Tonight's weather: a thick brown cloud over Shane's house. Cause: unknown. Smell: known.", "Zombie experts confirm they will not eat Shane. Something about the secondhand smoke.", "Bartenders across the state have been advised: watch your drink if Shane walks in. Allegedly.", "Shane's moped has more horsepower than Shane, and it's never once been winded.", "Shane says he's out of shape on purpose. Strategic. Low profile. Hides from zombies by looking like a couch.", "If you see Shane out here, don't panic. He's slow, he wheezes, and he'll stop to smoke.", "Shane is a lot like Dexter: he thinks he's hiding something cool. He's hiding a carton of Marlboros.", "Shane Sucks. This has been a public service announcement.", "Shamp is building software that blocks cell phones in prisons. Somehow the zombies still got his number.", "Shamp says the apocalypse is fine actually, and the economy has never been better. JP has thrown his headset.", "JP and Shamp are arguing politics on Discord again. The zombies have muted the channel.", "Shamp's out here detecting contraband phones. Shamp, the call is coming from inside the raid.", "Shamp says he's only a jerk out of love. The love is very well hidden.", "Wolf is taking care of grandma. Grandma is the one with the shotgun.", "Wolf's seasonal job is back. Nobody knows what it is. Wolf doesn't either.", "Wolf, roasting your friends does not count as cardio. Neither does gaming. Keep doing both.", "Wolf says the zombies are ugly. Coming from Wolf, that's a compliment.", "Bryan has been promoted at his parents' restaurant. Day one of the co-owner dream. Day one of sweeping, too.", "Bryan has adopted Meo. Meo has adopted a tablet. Nobody has adopted a plan.", "Meo was told to hold the door. Meo is watching a video about doors.", "Meo's attention span has been located. It was last seen chasing a butterfly through wave three.", "Bryan's not lazy, he's conserving energy for when something interesting happens. Any day now.", "JP stole Kyle's best friend. Kyle would like Bryan back, with interest.", "Bryan and JP: best friends, raid buddies, and the two loudest people on Discord.", "This is an emergency broadcast. JP is high again. Repeat: JP is high again.", "Breaking news: local man JP smokes entire forest, calls it a break.", "JP, your Kar98 called. It wants a sober owner.", "Vibe Raiders, report for raid night. Bryan, please stop standing in the fire.", "Bryan's a bitch!", "Hear this if you're gay!", "Dice Boys rule!", "This frequency is sponsored by Dice Boys. Roll high, die hard.", "Eddie, you can stop targeting Kyle first now. He knows. He's always known.", "Eddie says it's not personal. Eddie attacks Kyle first every single game. It's personal.", "Kenzie is the only responsible adult left. Protect her at all costs.", "Todd has been shuffling since stage one. Somebody check on Todd.", "Todd brought a new deck to game night. It's the old deck with different sleeves.", "Cheez has never once read a card before playing it.", "Cheez is legally a snack, and that is all we will say.", "Kate's official ruling stands: Cheez is the group's token Asian. Cheez accepts, for tax reasons.", "Kate, welcome to game night. Rule one: Eddie attacks Kyle. Rule two: see rule one.", "Cheez's apartment is still standing. The fridge is still stocked. Coincidence? No.", "Good news, everybody: the zombies are slow. Bad news: so is Todd's shuffle.", "Kitchen crew check-in: Kyle's on the grill, David and Davey are on the line, JT is on dish. The zombies are on the menu.", "JT was supposed to make game night but he didn't feel well. The zombies understand. The zombies also don't feel well.", "Davey says it needs more salt. Davey always says it needs more salt.", "David, JP and Kyle agree the world's gone sideways. The zombies agree too, and they're not even a theory.", "Behind! Hot! Corner! Order up! Somebody tell JT the dish pit is a war zone now. It always was.", "Kyle built this whole game just to win one argument.", "Leon, if you're listening: you're the best one in the pod.", "Leif, if you're listening: you can't tag the radio. Stop tagging the radio.", "Shoshi, turn it off and on again. The apocalypse, I mean.", "Stay hydrated. Stay strapped. Dice Boys forever."];   /* 0.12.394 (Kyle): rebooted for both crews: the Discord/WoW guys (JP, Bryan, Meo, Wolf, Shamp, and Shane, who has it coming), the Dice Boys (Eddie, Kenzie, Todd, Cheez, new: Kate) and the kitchen (David, Davey, JT) */
function playRadio(R){if(!R||R.state!=='idle')return;R.state='playing';const g=CC.game;
  let seen=[];try{seen=JSON.parse(localStorage.getItem('podrundown-crawl-radio')||'[]');}catch(_){}const SW1=new RegExp(SWEAR.source,'i'),un=!!(SLOT()&&SLOT().run&&SLOT().run.uncensored),ALL=RADIO_LINES.filter(l=>un||!SW1.test(l));let pool=ALL.filter(l=>!seen.includes(l));if(!pool.length){seen=[];pool=ALL.slice();}   /* 0.12.398 Unfiltered off: no salty radio */
  const line=pool[Math.floor(Math.random()*pool.length)];seen.push(line);try{localStorage.setItem('podrundown-crawl-radio',JSON.stringify(seen));}catch(_){}
  const sub=root.querySelector('.cc-radiosub')||(()=>{const d=document.createElement('div');d.className='cc-radiosub';root.querySelector('.cc-cvw').appendChild(d);return d;})();
  const v0=BGM?BGM.volume:0;const duck=to=>{if(!BGM)return;const from=BGM.volume,t0=performance.now();const st=()=>{const k=Math.min(1,(performance.now()-t0)/500);BGM.volume=from+(to-from)*k;if(k<1)requestAnimationFrame(st);};st();};
  let noise=null;const startStatic=()=>{if(muted)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const n=AC.sampleRate*1,b=AC.createBuffer(1,n,AC.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*(Math.random()<.02?1:.35);
      const s=AC.createBufferSource(),f=AC.createBiquadFilter(),gn=AC.createGain();s.buffer=b;s.loop=true;f.type='bandpass';f.frequency.value=1800;f.Q.value=.8;gn.gain.value=.05;s.connect(f);f.connect(gn);gn.connect(SFXO());s.start();noise={s,gn};}catch(_){}};
  const end=()=>{if(noise){try{noise.gn.gain.value=0;noise.s.stop();}catch(_){}}sub.style.opacity=0;setTimeout(()=>duck(musicVol),500);R.state='dying';R.dieT=1.2;sfx('hit');};
  sub.textContent='📻 "'+line+'"';sub.style.opacity=1;duck(Math.min(v0,musicVol*.2));startStatic();
  setTimeout(()=>{let done=false;const fin=()=>{if(done)return;done=true;setTimeout(end,250);};
    try{if(!muted&&window.speechSynthesis){const u=new SpeechSynthesisUtterance(line);u.rate=.95;u.pitch=.75;u.volume=1;u.onend=fin;u.onerror=fin;speechSynthesis.cancel();speechSynthesis.speak(u);setTimeout(fin,Math.max(3500,line.length*95));}else setTimeout(fin,Math.max(2800,line.length*70));}catch(_){setTimeout(fin,3000);}},500);}
function radioClick(e){const g=CC.game;if(!g||!g.radio||g.radio.state!=='idle')return;const r=cv.getBoundingClientRect();const rot=root&&root.classList.contains('rot-side');const wx=rot?e.offsetX/cv.clientWidth*g.W:(e.clientX-r.left)/r.width*g.W,wy=rot?e.offsetY/cv.clientHeight*CFG.H:(e.clientY-r.top)/r.height*CFG.H;
  const R=g.radio;if(Math.abs(wx-R.x)<10&&Math.abs(wy-(R.gy-4))<12){e.preventDefault();playRadio(R);}}
function flash(t,ms){banner.textContent=t;banner.style.opacity=1;clearTimeout(CC.bt);CC.bt=setTimeout(()=>banner.style.opacity=0,ms||1200);}
function loop(now){
  const g=CC.game;if(!g||root.hidden)return;if(document.documentElement.classList.contains('lt-open')){CC.ltPaused=1;CC.raf=0;return;}let dt=Math.min(.05,(now-CC.last)/1000);CC.last=now;
  /* 0.12.324 freeze fix: an error anywhere in a frame used to stop the loop for good (the game "froze").
     Now the next frame is always queued first, and a step or draw that throws is skipped and logged instead. */
  CC.raf=requestAnimationFrame(loop);
  try{loopBody(g,dt,now);}catch(err){CC.errN=(CC.errN||0)+1;if(CC.errN<20)console.error('Crypt Crawl frame error (skipped):',err);}}
function loopBody(g,dt,now){
  if(!CC.paused){for(let i=0;i<CC.speed;i++){try{g.step(dt);CC.errRun=0;}catch(err){CC.errN=(CC.errN||0)+1;CC.errRun=(CC.errRun||0)+1;if(CC.errN<20)console.error('Crypt Crawl step error (skipped):',err);if(CC.errRun===45)errBanner(err);break;}}}
  for(const e of g.events){if(e.type==='levelup'){sfx('level');flash('LEVEL UP!',900);}if(e.type==='boss'){sfx('boss');flash(e.name.toUpperCase(),1800);}
    if(e.type==='herolevel')sfx('level');if(e.type==='enrage')flash('ENRAGED!',1400);if(e.type==='doubletime'){sfx('level');flash('DOUBLE TIME! TRIPLE POINTS',2600);}if(e.type==='itemdrop'){sfx('level');flash('ITEM FOUND!',900);}if(e.type==='luckydrop'){sfx('level');flash('🍀 LUCKY DIE!',1200);}if(e.type==='herodown')sfx('die');if(e.type==='teegshot')sfx('teegshot');if(e.type==='teegpp')sfx('teegpp');if(e.type==='jpns')sfx('jpns');if(e.type==='beatbox')sfx('beatbox');if(e.type==='beatstop')sfx('beatstop');if(e.type==='kidhowl')sfx('kidhowl');if(e.type==='leiftag')sfx('leiftag');if(e.type==='gutthrow')sfx('gutthrow');if(e.type==='gutsplat')sfx('gutsplat');if(e.type==='fusebeep')sfx('fusebeep',e);if(e.type==='bloatswell')sfx('bloatswell');if(e.type==='gutblow'){sfx('boom');sfx('gutsplat');}if(e.type==='gutpop'){const n=performance.now();if(n-(sfx.gpT||0)>70){sfx.gpT=n;sfx('gutpop');}}if(e.type==='howl')sfx('howl');if(e.type==='tengu')sfx('tengu');if(e.type==='thunder')sfx('thunder');if(e.type==='flare')sfx('flare');if(e.type==='teegsweep')sfx('teegsweep',e);if(e.type==='fanshot')sfx('fanshot',e);if(e.type==='gun')sfx(e.blunder?'blunder':e.revolver?'revolver':e.rifle?(e.soft?'riflesoft':'rifle'):e.nail?'nail':e.big?'biggun':'gun',e);if(e.type==='boom')sfx('boom');if(e.type==='dash')sfx('dash');if(e.type==='bow')sfx('bow');if(e.type==='heal')sfx('heal');if(e.type==='camp')sfx('camp');if(e.type==='whoosh')sfx('whoosh');if(e.type==='slash')sfx('plasma');if(e.type==='thorns')sfx('thorns');if(e.type==='bell')sfx('bell',e);if(e.type==='alarm')sfx('alarm',e);if(e.type==='clunk')sfx('clunk');if(e.type==='glass')sfx('glass',e);if(e.type==='nemesis'){sfx('boss');flash(e.back?e.name.toUpperCase()+' RETURNS!':(e.rank>1?e.name.toUpperCase()+' GROWS STRONGER':e.name.toUpperCase()+' RISES')+(e.trait?' · '+({rav:'RAVENOUS',blood:'BLOODTHIRSTY',bulwark:'BULWARK',howl:'HOWLER',cleave:'CLEAVER'}[e.trait]||''):''),1800);}if(e.type==='bounty'){sfx('boss');flash('☠ BOUNTY: '+e.name.toUpperCase()+' ('+e.d.toUpperCase()+')',1800);}if(e.type==='nemdown'){sfx('clear');flash(e.name.toUpperCase()+(e.pvp?' DOWNED!':' IS DEAD'),e.pvp?900:1600);}if(e.type==='lazer')sfx('lazer',e);if(e.type==='flame')sfx('flame');if(e.type==='shotgun')sfx('shotgun');if(e.type==='pin')sfx('pin');if(e.type==='shriek')sfx('shriek');if(e.type==='wind')sfx('wind');if(e.type==='shout')sfx('shout');}
  g.events.length=0;
  ctx.imageSmoothingEnabled=false;drawGame(ctx,g,384,0);panCam();
  const run=g.run;const derr=CC.drawErrN?(()=>{let m='';try{m=(localStorage.getItem('cc-drawerr')||'').split('\n')[0].slice(25,110);}catch(e){}return `<span style="color:#ff7a7a;font-size:10px" title="${esc(m)}">⚠ draw error x${CC.drawErrN}: ${esc(m)}</span>`;})():'';info.innerHTML=g.pvp?pvpInfo(g,derr):derr+`<span class="px" style="font-size:10px;color:#a6ff2e">STAGE ${run.stage}${run.prestige?' ★'+run.prestige:''}</span><span class="cc-shrink">${esc(g.st.biome.name)}</span>${g.wx?`<span title="${esc(g.wx.name+': '+g.wx.tip)}" style="cursor:help">${g.wx.icon} ${esc(g.wx.name)}</span>`:''}<span>Score <b>${fmt(run.score+g.stageScore)}</b></span>${run.ff?`<span title="Fall Forward: +${Math.round(FF.xp[run.ff]*100)}% XP, +${Math.round(FF.gold[run.ff]*100)}% gold piles, −${Math.round(FF.keep[run.ff]*100)}% score lost on a fall" style="color:#7dff9a">🌱${run.ff}</span>`:''}<span>💰 <b>${fmt((SLOT().gold||0)+g.stageGold)}</b></span>
`;
  bossEl.textContent=g.boss&&!g.boss.dead?g.boss.B.name.toUpperCase():'';
  const doSt=(CC.ufT=(CC.ufT||0)+1)%8===0;
  for(const h of g.heroes){const f=root.querySelector(`.cc-uf [data-h="${h.key}"]`);if(!f)continue;f.classList.toggle('dead',!h.alive);
    if(doSt){const S=[];if(!h.alive)S.push(['DOWN','#ff4a4a']);else{if(h.bleedT>0)S.push(['🩸','#ff5a5a']);if(h.injOn&&h.injOn.length)S.push([h.injOn.map(x=>INJURY[x].icon).join(''),h.numb?'#9ae6ff':'#ffb070']);if(h.stun>0)S.push(['💫','#ffe07a']);if(h.slowT>0&&h.slow>0)S.push(['🐌','#9ad0ff']);if(h.shield>0)S.push(['🛡'+Math.round(h.shield),'#cfe8ff']);if(h.robGain>0)S.push(['💰🛡+'+(Math.round(h.robGain*10)/10),'#ffd27a']);if(h.exOn)S.push(['👑','#ffd86a']);if(h.famT>CC.game.t)S.push(['🎲','#ff9a3a']);if(h.highT>0)S.push(['🌿','#8fe36a']);if(h.gritT>0||h.wallT>0)S.push(['🪨','#d8c8a8']);if(h.stealthT>0)S.push(['👻','#c8c8ff']);if(h.hunger>0)S.push(['🍖','#ffb070']);if((h.moods||[]).some(m=>m.name==='roasted'))S.push(['🔥','#ffa040']);if(h.buffT>0)S.push(['⬆','#a6ff2e']);if(h.courage)S.push(['🫙','#ffd27a']);if(h.sakeB)S.push(['🍶','#b8ff7a']);if(h.bnIn)S.push(['🎲','#8cff46']);if(h.upT>0)S.push(['✨','#fff']);}
      const s=f.querySelector('.ufs');const html=S.map(([t,c])=>`<span style="color:${c}">${t}</span>`).join(' ');if(s.dataset.v!==html){s.dataset.v=html;s.innerHTML=html;}}
    f.querySelector('.ufh i').style.width=Math.max(0,h.hp/h.max*100)+'%';f.querySelector('.ufe i').style.width=h.enMax?Math.max(0,Math.min(100,(h.en||0)/h.enMax*100))+'%':'0%';}
  for(const h of g.heroes){const el=hud.querySelector(`[data-h="${h.key}"]`);if(!el)continue;el.classList.toggle('dead',!h.alive);el.querySelector('.bar i').style.width=Math.max(0,h.hp/h.max*100)+'%';
    el.querySelector('.n span').textContent=SLOT().heroes[h.key].lvl;
    }
  if(g.pvp)pvpHud(g);
  if(g.over){cancelAnimationFrame(CC.raf);return g.pvp?finishPvp(g):finishStage(g);}
}
/* 0.12.38 (Kyle): a stats brief after each stage: who did what, plus a few awards */
function statsBrief(g){const S=g.stats||{};const keys=Object.keys(S).filter(k=>k!=='?');if(!keys.length)return '';const secs=Math.max(1,g.t||1);
  const nm=k=>k==='flannel_pal'?'Traveling_Companion':(heroDef(k)?heroDef(k).name:((CHAR[k]||{}).name||k));
  const best=(f,min)=>{let b=null,bv=min||0;for(const k of keys){const v=f(S[k]);if(v>bv){bv=v;b=k;}}return b?[b,bv]:null;};
  const aw=[['💥 Most damage',best(s=>s.dmg),v=>fmt(Math.round(v))],['💚 Top healer',best(s=>s.heal,1),v=>fmt(Math.round(v))+' healed'],['💀 Most kills',best(s=>s.kills),v=>v+' kills'],
    ['🎯 Biggest hit',best(s=>s.biggest),v=>Math.round(v)],['🧠 Headshots',best(s=>s.heads),v=>v],['🛟 Revives',best(s=>s.revives),v=>v],['🔍 Searches',best(s=>s.searches),v=>v],['🤏 Sticky fingers',best(s=>s.steals||0),v=>v+' stolen from allies'],['🧨 Defused',best(s=>s.defused||0),v=>v+' mines'],['💥 Wrong wire',best(s=>s.fumbled||0),v=>v+' mines set off'],['💢 Friendly fire',best(s=>s.ff||0),v=>v+' hits on allies'],['🩸 Took the most',best(s=>s.taken),v=>fmt(Math.round(v))+' dmg']]
    .filter(a=>a[1]).map(([t,[k,v],f])=>`<span class="cc-chip" style="margin:2px">${t}: <b>${esc(nm(k))}</b> (${f(v)})</span>`).join('');
  const rows=keys.sort((a,b)=>S[b].dmg-S[a].dmg).map(k=>{const s=S[k];return `<tr><td style="text-align:left">${esc(nm(k))}</td><td>${fmt(Math.round(s.dmg))}</td><td>${(s.dmg/secs).toFixed(1)}</td><td>${fmt(Math.round(s.heal))}</td><td>${s.kills}</td><td>${s.crits}</td><td>${s.heads}</td><td>${fmt(Math.round(s.taken))}</td><td>${s.downs}</td><td>${s.revives}</td><td>${s.searches}</td></tr>`;}).join('');
  return `<div class="cc-card" style="margin-top:8px"><b>📊 Stage stats</b> <span class="cc-sub" style="font-size:11px">${Math.round(secs)}s of fighting</span>
    <div style="margin:6px 0">${aw}</div>
    <div style="overflow-x:auto"><table class="cc-stats" style="border-collapse:collapse;font-size:11px;width:100%;text-align:right"><tr style="opacity:.7"><th style="text-align:left">Unit</th><th>Damage</th><th>DPS</th><th>Healed</th><th>Kills</th><th>Crits</th><th>Heads</th><th>Taken</th><th>Downed</th><th>Revives</th><th>Searches</th></tr>${rows}</table></div></div>`;}
function finishStage(g){
  const s=SLOT(),run=s.run;const first=!g._fin;g._fin=1;   /* 0.12.73: 'give up' after a retry offer comes back through here: don't count the stage twice */
  if(first)run.campLog2=null;
  if(first){dayAdd(run,g.over==='clear');if(g.over!=='clear'){const dl=campDay(s,run);if(dl.length)run.campLog2=dl.join(' ');}const ml=mealDay(s,run);if(ml.length)run.campLog2=((run.campLog2?run.campLog2+' ':'')+ml.join(' '));}   /* 0.12.806: meals come out of the supplies automatically */   /* 0.12.689 (Kyle): Days */
  if(first&&run.reserve&&run.reserve.length){const x=reserveXp(run,g.over==='clear');const aw=missAwaySet(run);for(const k of run.reserve){const H=s.heroes[k];if(!H||aw.has(k))continue;H.xp=(H.xp||0)+x;while(H.lvl<MAX_LVL&&H.xp>=needHeroXp(H.lvl)){H.xp-=needHeroXp(H.lvl);H.lvl++;run.campLog2=(run.campLog2?run.campLog2+' ':'')+'🪑 '+heroDef(k).name+' trained at camp: LV '+H.lvl+'.';}if(H.lvl>=MAX_LVL)H.xp=0;}}   /* 0.12.539 (Kyle): reserves train at camp: +50 XP when the team wins a stage, +20 when it loses or retries (more with the Training Dummy) */
  if(first&&run.quests&&run.quests.length){questTick(run,g);for(const q of run.quests.slice())if(q.kind!=='give'&&q.have>=q.need){run.quests=run.quests.filter(x=>x!==q);const r=questPay(s,run,q);run.campLog2=(run.campLog2?run.campLog2+' ':'')+'📜 Quest done for '+heroDef(q.giver).name+' ('+QDIFF[q.d].n+'): '+r+'.';}}   /* 0.12.540 quests */
  if(first&&g.wxScout==='wx_omen'&&g.over==='clear'){g.stageScore+=Math.round(g.stageScore*.5*(g.wxS||1));}   /* Blood Moon Omen: +50% score */
  if(first){run.eventLog=null;g.saveBack();run.score+=Math.round(g.stageScore);s.gold=(s.gold||0)+g.stageGold;
  s.parts=(s.parts||0)+(g.stageParts||0);s.meds=(s.meds||0)+(g.stageMeds||0);s.lucky=(s.lucky||0)+(g.stageLucky||0);run.med=run.med||{};for(const [m,n] of Object.entries(g.stageMed||{}))run.med[m]=(run.med[m]||0)+n;injTick(run);run.food=(run.food||0)+(g.stageFood||0);run.water=(run.water||0)+(g.stageWater||0);}   /* camp supplies */
  run.lastHaul={food:g.stageFood||0,water:g.stageWater||0,parts:g.stageParts||0};
  const found=[];
  const lvls=run.team.filter(k=>s.heroes[k].lvl>CC.lv0[k]).map(k=>`${esc(heroDef(k).name)} → LV ${s.heroes[k].lvl}`);
  if(g.over==='clear'){
    sfx('clear');
    for(const k of run.team){const h=run.heroes[k];if(h.dead){h.dead=false;h.hpf=.25;}else h.hpf=Math.min(1,(h.hpf||0)+.3);}
    run.needFeed=run.team.slice();   /* 0.12.58 everyone needs food AND water at camp; 0.12.351 the Warhound needs spare parts (handled in campArrive) */
    if(run.ff)run.campLog2=(run.campLog2?run.campLog2+' ':'')+'🌱 Fall Forward cleared: you got back up and beat it.';run.ff=0;   /* 0.12.237 a clear wipes the stacks */
    if(run.retryUsed){run.retryUsed=0;run.retries=1;run.campLog2=(run.campLog2?run.campLog2+' ':'')+'↻ Stage beaten on the retry: you get your retry back.';   /* 0.12.549: add to the log instead of wiping quest/reserve news */}   /* 0.12.73 */
    const cleared=run.stage;run.score+=Math.round(5*cleared*(1+run.prestige));   /* 0.12.94: clear bonus 5 x stage (was 250 x stage) */
    if(g.alphaBeat){run.alphaKills=(run.alphaKills||0)+1;const U=runUnlocks(run);if(U[g.alphaBeat]==null&&UNLOCK_ORDER.includes(g.alphaBeat))U[g.alphaBeat]=cleared;}   /* 0.12.524 (Kyle): Alphas count and unlock their type only when the stage is cleared */const firstTry=run.retryStage!==cleared?Math.round(.15*(g.stageScore||0)):0;run.score+=firstTry;run.retryStage=null;run.inStage=null;   /* 0.12.394 (Kyle): +15% of the stage's score for beating it on the first try */
    if(cleared>=CFG.maxStage){persist();CC.game=null;return showVictory(lvls);}
    if(cleared===CFG.strangerStage&&run.team.length<3&&!run.strangerDone){run.strangerDone=1;const free=s.forsook?[]:DATA.heroes.filter(h=>!run.team.includes(h.key));
      if(CFG.stage(cleared,run.prestige).boss)run.shopAt=cleared+1;run.stage++;persist();CC.game=null;return showStranger(free);}
    if(CFG.stage(cleared,run.prestige).boss)run.shopAt=cleared+1;
    {const nx2=run.evNext2;delete run.evNext;delete run.evNext2;if(nx2)run.evNext=Object.assign({why:['25% more zombies (the bunker alarm)']},nx2);const ek=eventKind(cleared);if(ek)run.eventPending=ek;}   /* 0.12.325 events */
    run.stage++;rerollRefill(run);   /* 0.12.239 (Kyle): a win refills the reroll 50% */
    if(run.prestige*100+run.stage-1>s.best.prestige*100+s.best.stage){s.best.stage=run.stage-1;s.best.prestige=run.prestige;}
    persist();CC.game=null;
    const rb=run.campLog2;run.campLog2=null;const P=showPanel(`<div class="cc-h">STAGE ${cleared} CLEAR!</div>${rb?`<p class="cc-sub" style="color:#a6ff2e">${rb}</p>`:''}<p class="cc-sub">+${fmt(Math.round(g.stageScore)+Math.round(5*cleared*(1+run.prestige))+firstTry)} score${firstTry?` (⭐ first try +${fmt(firstTry)})`:''} · ${g.kills} kills · 💰 +${fmt(g.stageGold)} gold${g.stageParts?' · ⚙ +'+g.stageParts+' spare parts':''}${g.stageFood?' · 🥫 +'+g.stageFood+' food':''}${g.stageWater?' · 💧 +'+g.stageWater+' water':''}${found.length?'<br>Found: '+found.map(esc).join(', '):''}${lvls.length?'<br>'+lvls.join(', '):''}</p>${statsBrief(g)}<div class="cc-row"><button class="cc-btn go" data-c>TO CAMP ▶</button></div>`);
    P.querySelector('[data-c]').onclick=showCamp;return;}
  // defeat
  /* 0.12.85 (Kyle): nobody loses a run any more. A wipe keeps EVERYTHING (gold, parts, food, water, items and XP picked up on the way),
     the party limps back to camp at half health, and you can spend it all to grind out the stage you're stuck on. */
  if(true){sfx('die');
    for(const k of run.team){const h=run.heroes[k];if(h){h.dead=false;h.hpf=Math.max(.5,h.hpf||0);}}
    run.needFeed=run.team.slice();run.snap=null;run.retries=1;run.retryUsed=0;run.falls=(run.falls||0)+1;
    /* 0.12.237 (Kyle) Fall Forward: the fall costs 10% of your total score + 75% of what this attempt earned (already added in), less 10/20/30% for the stacks you carried in; then +1 stack (max 3) */
    const att=Math.round(g.stageScore||0),keep=0,lost=Math.min(run.score,Math.round((.1*run.score+.75*att)*(1-keep)));   /* 0.12.330 (Kyle): 75% of this attempt (was 50%) */run.score-=lost;const ff0=run.ff||0;run.ff=Math.min(FF_MAX,ff0+1);
    const ffLine=`<br><b style="color:#7dff9a">🌱 Fall Forward (Lessons Learned) ${'●'.repeat(run.ff)}${'○'.repeat(FF_MAX-run.ff)}</b> (${run.ff}/${FF_MAX}): until you clear a stage everyone gets <b>+${FF.dmg[run.ff]} damage on basic attacks</b>, <b>−${Math.round(FF.dr[run.ff]*100)}% damage taken</b>, <b>+${Math.round(FF.xp[run.ff]*100)}% XP</b>, <b>+${Math.round(FF.gold[run.ff]*100)}% gold piles</b>.<br>📉 Score lost: −${fmt(lost)} (10% of your total + half of this attempt's ${fmt(att)}).`;
    rerollRefill(run);   /* 0.12.239 (Kyle): a loss refills the reroll 50% too */
    persist();CC.game=null;
    const P=showPanel(`<div class="cc-h" style="color:#ff9a3c">THE PARTY FELL BACK</div><div class="cc-h2">Stage ${run.stage}${run.prestige?' · ★'+run.prestige:''}</div>
      <p class="cc-sub">Everything you picked up comes with you: 💰 +${fmt(g.stageGold)} gold${g.stageParts?` · 🔩 +${g.stageParts} parts`:''}${g.stageMeds?` · 💊 +${g.stageMeds} medicine`:''}${g.stageLucky?` · ${LUCKY_ICON} +${g.stageLucky} Lucky Di${g.stageLucky>1?'ce':'e'}`:''}${Object.entries(g.stageMed||{}).filter(([m,n])=>n).map(([m,n])=>` · ${MEDS[m].icon} +${n} ${MEDS[m].name}`).join('')}${(g.stageFood||g.stageWater)?` · 🍖 +${g.stageFood||0} food · 💧 +${g.stageWater||0} water`:''}${found.length?'<br>Items: '+found.map(esc).join(', '):''}${ffLine}${lvls.length?'<br>Level ups: '+lvls.join(', '):''}</p>
      <p class="cc-sub">Everyone gets back up at half health. Rest at camp, spend what you found, and take another run at stage ${run.stage}.</p>
      <div class="cc-row" style="margin-top:12px"><button class="cc-btn go" data-c>⛺ BACK TO CAMP</button></div>`);
    P.querySelector('[data-c]').onclick=showCamp;return;}
  if((run.retries==null?1:run.retries)>0&&run.snap){sfx('die');CC.game=null;   /* 0.12.73: one retry per run (doesn't stack); beating the stage gives it back */
    const P=showPanel(`<div class="cc-h" style="color:#ff5a5a">YOUR PARTY HAS FALLEN</div><div class="cc-h2">Stage ${run.stage}${run.prestige?' · ★'+run.prestige:''}</div>
      <p class="cc-sub">You have <b style="color:#a6ff2e">1 retry</b> left this run. Retrying puts everything back exactly as it was when this stage started: every hero's HP, items, herbs and kit, your gold, parts and supplies (but any med supplies you found are kept, and you stop at camp first to patch up). Beat the stage this time and you get the retry back. Fall again and the run is over.</p>
      <div class="cc-row" style="margin-top:12px"><button class="cc-btn go" data-retry>↻ RETRY STAGE ${run.stage}</button><button class="cc-btn warn" data-giveup>Give up the run</button></div>`);
    P.querySelector('[data-retry]').onclick=()=>{const S=JSON.parse(run.snap);s.run=S.run;s.run.snap=run.snap;s.run.retries=0;s.run.retryUsed=1;s.gold=S.gold;s.parts=S.parts;s.heroes=S.heroes;if(S.best)s.best=S.best;s.run.med=s.run.med||{};for(const [m,n] of Object.entries(g.stageMed||{}))s.run.med[m]=(s.run.med[m]||0)+n;persist();showCamp();};   /* 0.12.298 (Kyle): a retry goes back through camp so you can med up, and keeps the med supplies found on the failed attempt */
    P.querySelector('[data-giveup]').onclick=e=>{if(!confirmInline(e.currentTarget,'Really end the run?'))return;run.retries=0;run.snap=null;finishStage(g);};
    return;}
  sfx('die');const reached=run.stage,score=run.score,team=run.team.slice();{const M=run.med||{};if(Object.values(M).some(n=>n>0)){s.medKeep={};for(const m in M)if(M[m]>0)s.medKeep[m]=M[m];}}endRun(s,0);   /* 0.12.298 med supplies carry into the next run */CC.game=null;
  const P=showPanel(`<div class="cc-h" style="color:#ff5a5a">YOUR PARTY HAS FALLEN</div><div class="cc-h2">Stage ${reached}${run.prestige?' · ★'+run.prestige:''}</div>
    <p class="cc-sub">Score ${fmt(score)} · best ${fmt(s.best.score)}. Spells and items are gone; hero levels stay.${s.medKeep?' Your med supplies ('+Object.entries(s.medKeep).map(([m,n])=>MEDS[m].icon+'×'+n).join(' ')+') come with you into the next run.':''}${lvls.length?'<br>Level ups this stage: '+lvls.join(', '):''}</p>
    <div class="cc-load">${team.map(k=>`<div class="cc-card cc-lh"><span data-por="${k}"></span><div><b>${esc(heroDef(k).name)}</b><div class="cc-sub" style="margin:0">LV ${s.heroes[k].lvl} · ${fmt(s.heroes[k].xp)}/${fmt(needHeroXp(s.heroes[k].lvl))} XP</div></div></div>`).join('')}</div>
    <div class="cc-row" style="margin-top:12px"><button class="cc-btn go" data-again>SAME TEAM AGAIN</button><button class="cc-btn" data-saves>Saves</button></div>`);
  P.querySelectorAll('[data-por]').forEach(e=>e.replaceWith(portrait(e.dataset.por,48)));
  P.querySelector('[data-again]').onclick=()=>{s.team=team.slice();restartSameTeam(s,team);};
  P.querySelector('[data-saves]').onclick=showSlots;
}
function showStranger(free){
  const s=SLOT(),run=s.run;const bless=(forsake)=>{if(forsake){s.forsook=1;}s.lucky=(s.lucky||0)+2;sfx('level');   /* 0.12.354: the old Blessed Upgrade pick is gone; leaving the stranger be gives 2 Lucky Dice */persist();showCamp();};
  const P=showPanel(`<div class="cc-h">A MYSTERY STRANGER</div><div class="cc-h2">Freed from the castle cells</div>
    ${free.length?`<p class="cc-sub">Someone was chained up in the dungeon. Choose who it turns out to be: they join this run now and this save can bring 3 heroes from then on. Or leave them be for 🎲 2 Lucky Dice, but then <b>this save stays a 2-hero party for good</b>; later runs that clear stage 6 get the 2 Lucky Dice again instead.</p>
    <div class="cc-heroes">${free.map(h=>`<button class="cc-hero" data-k="${h.key}"><span data-por="${h.key}"></span>${MECH_KEYS.has(h.key)?'<span class="cc-mach" title="A machine: healing, potions and healing magic do nothing for it. It gets repaired instead: its own repair tools and a Tinker (Engineer, Edward, Brood_Bot). It wears down between stages and spare parts fix it.">⚙ Machine</span>':''}<div class="nm"><span class="ic">${h.icon}</span><span class="tx" style="${h.name.length>12?'font-size:.86em':''}">${esc(h.name)}</span></div><div class="cc-rchips">${roleChips(h.key)}</div><div class="dk">Inspired by deck: <b>${esc(h.deck)}</b></div><div class="lv">LV ${s.heroes[h.key].lvl}</div></button>`).join('')}</div>
    <div class="cc-row" style="margin-top:12px"><button class="cc-btn warn" data-bless="forsake">Leave them be: 🎲 2 Lucky Dice (2 heroes for good)</button></div>`
    :`<p class="cc-sub">${s.forsook?'You swore off the stranger in this save. The empty cell still holds a gift':'The cell holds only a lingering spirit, with no hero of yours to answer the call yet'}. It leaves you a gift instead: 🎲 2 Lucky Dice.</p>
    <div class="cc-row"><button class="cc-btn go" data-bless>🎲 TAKE THE LUCKY DICE</button></div>`}`);
  roleFilter(P);
  P.querySelectorAll('[data-por]').forEach(e=>e.replaceWith(portrait(e.dataset.por)));
  P.querySelector('[data-bless]').onclick=e=>{const b=e.currentTarget;if(b.dataset.bless==='forsake'&&!confirmInline(b,'2 heroes for good?'))return;bless(b.dataset.bless==='forsake');};
  P.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k,d=heroDef(k);s.strangerSaved=1;s.partySize=3;run.strangerJoined=1;run.team.push(k);
    run.heroes[k]={hpf:1,dead:false,spells:[],items:[]};sfx('level');persist();showCamp();});
}
const DEN_SPOTS=[[10,90],[12,80],[22,84],[30,93],[42,86],[50,79],[58,92],[68,85],[78,80],[86,93],[96,86],   // the floor
  [104,91],[122,90],[144,92],[160,90],   // in front of the bar, between the stools
  [110,66],[124,66],[138,66],[150,66],[160,66]];   // behind the bar (0.12.547 Kyle: 20 spots, 4-6 heroes at a time)
function denPlace(keys,keep){const out=(keep||[]).filter(p=>keys.includes(p[0]));const used=out.map(p=>p[1]);
  const far=i=>used.every(j=>{const a=DEN_SPOTS[i],b=DEN_SPOTS[j];return Math.abs(a[0]-b[0])>17||Math.abs(a[1]-b[1])>12;});
  for(const k of keys){if(out.some(p=>p[0]===k))continue;const opts=DEN_SPOTS.map((_,i)=>i).filter(i=>!used.includes(i));const ok=opts.filter(far);const L=ok.length?ok:opts;if(!L.length)continue;const i=L[Math.floor(Math.random()*L.length)];used.push(i);out.push([k,i]);}
  return out;}
function hideoutOffers(s,run){run.quests=run.quests||[];const isFree=k=>!run.team.includes(k)&&!(run.reserve||[]).includes(k)&&s.heroes[k];
  const qg=[...new Set(run.quests.map(q=>q.giver))].filter(isFree);   // whoever you're doing a quest for always shows up
  const key=(run.prestige||0)+':'+(run.stage||1)+':d'+(run.day||0);   /* 0.12.952 (Kyle): a new crowd and new quests after EVERY fight, win or lose (it only changed on a win, so being stuck on a stage left the Hideout empty) */
  if(run.qKey!==key||!run.den||!run.qOffers){run.qKey=key;const pool=DATA.heroes.map(h=>h.key).filter(k=>isFree(k)&&!qg.includes(k));for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
    const n=Math.max(qg.length,4+Math.floor(Math.random()*3)),who=qg.concat(pool).slice(0,n);run.den=denPlace(who,null);
    const off=who.filter(k=>!qg.includes(k));const nO=Math.min(off.length,Math.max(2,Math.round(off.length*(.5+.3*Math.random()))));run.qOffers=off.slice(0,nO).map(k=>questGen(run,k));}
  run.den=run.den.filter(p=>isFree(p[0]));run.qOffers=run.qOffers.filter(o=>isFree(o.giver)&&run.den.some(p=>p[0]===o.giver));
  if(qg.some(k=>!run.den.some(p=>p[0]===k)))run.den=denPlace(run.den.map(p=>p[0]).concat(qg),run.den);
  return run.qOffers;}
function showHideout(){   /* 0.12.540 (Kyle): the Hideout: everyone you haven't picked hangs out here */
  const s=SLOT(),run=s.run;run.quests=run.quests||[];run.reserve=run.reserve||[];const offers=hideoutOffers(s,run);
  const open=reserveSlots(run)-run.reserve.length,full=run.quests.length>=QMAX,have=k=>k==='food'||k==='water'?(run[k]||0):(s[k]||0);
  const free=(run.den||[]).map(p=>heroDef(p[0])).filter(Boolean).sort((a,b)=>(offers.some(o=>o.giver===b.key)?1:0)-(offers.some(o=>o.giver===a.key)?1:0));   /* quest-givers first */
  const qRow=(q,act)=>`<div style="margin-top:6px;padding:6px 8px;border-radius:8px;background:#1a1024;border-left:3px solid ${QDIFF[q.d].c}"><b style="color:${QDIFF[q.d].c}">${QDIFF[q.d].n}</b> · ${esc(questText(q))}${act?` <b>${q.have}/${q.need}</b>`:''}<div class="cc-sub" style="font-size:11px;margin:2px 0 4px">Reward: ${esc(questRewText(q.rew))}</div>
    ${act?`${q.kind==='give'?`<button class="cc-btn" data-give="${q.id}" ${have(q.tgt)>=q.need?'':'disabled'} style="padding:8px 12px;min-height:40px">Hand over (you have ${have(q.tgt)})</button> `:''}<button class="cc-btn" data-drop="${q.id}" style="padding:8px 12px;min-height:40px">Drop</button>`:`<button class="cc-btn" data-take="${q.id}" ${full?'disabled':''} style="padding:8px 12px;min-height:40px">${full?'3 quests already':'Take quest'}</button>`}</div>`;
  const P=showPanel(`<div class="cc-h">🏚 THE HIDEOUT</div><div class="cc-row" style="margin:2px 0 4px"><button class="cc-btn" data-back>← Back to camp</button></div><div class="cc-h2">Who's hanging out tonight</div><div class="cc-denhost" style="margin:8px 0;border-radius:10px;overflow:hidden;border:2px solid #2a1838"></div><div class="cc-sub" style="font-size:11px;margin:-2px 0 6px">Tap anyone in the den to see what they want. <b style="color:#ffd23f">!</b> = they have a quest for you.</div>
    <p class="cc-sub">🪙 <b>${s.gold||0}</b> gold · reserve slots: <b>${run.reserve.length}/${reserveSlots(run)}</b>${reserveSlots(run)<3?` (a new one opens at stage ${[10,20,30][reserveSlots(run)]})`:''} · quests: <b>${run.quests.length}/${QMAX}</b>. Every quest you finish for a hero takes <b>5%</b> off their hire price (up to <b>50%</b>), and they keep offering new ones. <span style="color:#9ad0ff">Who's here (and who you can hire or take work from) changes after every fight, win or lose, and when you rest a day. Anyone you're doing a quest for always shows up.</span></p>
    ${offers.length?`<div class="cc-card" style="border-color:#ffd23f88"><b style="color:#ffd23f">❗ Quests tonight</b>${offers.map(q=>`<div data-card="${q.giver}" style="display:flex;gap:8px;align-items:center;border-radius:8px"><span data-por="${q.giver}"></span><div style="flex:1">${esc(heroDef(q.giver).name)}${qRow(q,false)}</div></div>`).join('')}</div>`:''}
    <div class="cc-card"><b>📜 Your quests</b>${run.quests.length?run.quests.map(q=>`<div style="display:flex;gap:8px;align-items:center"><span data-por="${q.giver}"></span><div style="flex:1">${esc(heroDef(q.giver).name)}${qRow(q,true)}</div></div>`).join(''):'<div class="cc-sub" style="font-size:12px">None yet. Take one from Quests tonight.</div>'}</div>
    <div class="cc-heroes">${free.map(h=>{const q=offers.find(o=>o.giver===h.key),c=hireCost(run,h.key),L=run.qLike&&run.qLike[h.key];return `<div class="cc-hero" data-card="${h.key}"><span data-por="${h.key}"></span><div class="nm"><span class="ic">${h.icon}</span><span class="tx" style="${h.name.length>12?'font-size:.86em':''}">${esc(h.name)}</span></div><div class="cc-rchips">${roleChips(h.key)}</div><div class="lv">LV ${s.heroes[h.key].lvl}${L?` · ❤ ${+L} quest${+L===1?'':'s'} done (−${Math.round(hireDisc(run,h.key)*100)}% hire)`:''}</div>
      <button class="cc-btn" data-hire="${h.key}" ${open>0&&(s.gold||0)>=c?'':'disabled'} style="margin-top:6px;padding:8px 12px;min-height:40px">${open>0?`Hire · ${c} gold`:'No open slot'}</button>${q?'<div class="cc-sub" style="font-size:12px;margin-top:6px;color:#ffd23f">❗ Has a quest for you (up top)</div>':''}</div>`;}).join('')}</div>
    <div class="cc-row" style="margin-top:12px"><button class="cc-btn" data-back>← Back to camp</button></div>`);
  P.querySelectorAll('[data-por]').forEach(e=>{const c=portrait(e.dataset.por);if(!e.closest('.cc-hero')){c.style.width='48px';c.style.height='48px';c.style.flex='0 0 48px';}e.replaceWith(c);});
  {const host=P.querySelector('.cc-denhost');if(host){const gv=offers.map(o=>o.giver);
    denScene(host,run,run.den||[],gv,k=>{const cd=P.querySelector(`[data-card="${k}"]`);if(!cd)return;cd.scrollIntoView({block:'center',behavior:'smooth'});cd.style.transition='box-shadow .3s';cd.style.boxShadow='0 0 0 3px #ffd23f';setTimeout(()=>{cd.style.boxShadow='';},1600);});}}
  P.querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>showCamp());
  P.querySelectorAll('[data-hire]').forEach(b=>b.onclick=()=>{const k=b.dataset.hire,c=hireCost(run,k);if(reserveSlots(run)-run.reserve.length<1||(s.gold||0)<c)return;s.gold-=c;run.reserve.push(k);run.heroes[k]=run.heroes[k]||{hpf:1,dead:false,spells:[],items:[]};run.qOffers=(run.qOffers||[]).filter(o=>o.giver!==k);sfx('level');persist();campToast('🪑 '+heroDef(k).name+' joins your reserve');showHideout();});
  P.querySelectorAll('[data-take]').forEach(b=>b.onclick=()=>{if(run.quests.length>=QMAX)return;const q=run.qOffers.find(o=>o.id===b.dataset.take);if(!q)return;run.qOffers=run.qOffers.filter(o=>o!==q);run.quests.push(q);sfx('level');persist();showHideout();});
  P.querySelectorAll('[data-drop]').forEach(b=>b.onclick=()=>{run.quests=run.quests.filter(q=>q.id!==b.dataset.drop);persist();showHideout();});
  P.querySelectorAll('[data-give]').forEach(b=>b.onclick=()=>{const q=run.quests.find(x=>x.id===b.dataset.give);if(!q||have(q.tgt)<q.need)return;if(q.tgt==='food'||q.tgt==='water')run[q.tgt]-=q.need;else s[q.tgt]-=q.need;run.quests=run.quests.filter(x=>x!==q);const r=questPay(s,run,q);sfx('level');persist();campToast('📜 '+heroDef(q.giver).name+': thanks! '+r);showHideout();});
}
function showRetire(k){   /* 0.12.548 (Kyle): retire a reserve to free the slot; their gear goes to your stash (the best is kept and the rest sold if it won't all fit) */
  const s=SLOT(),run=s.run,d=heroDef(k),G=gearSlot(s),E=(G.eq&&G.eq[k])||{};const its=Object.values(E).filter(Boolean);
  const room=Math.max(0,GEAR_STASH-G.stash.length),srt=its.slice().sort((a,b)=>gearPrice(b)-gearPrice(a)),keep=srt.slice(0,room),sell=srt.slice(room),gold=sell.reduce((t,it)=>t+gearPrice(it),0);
  const li=it=>{const D=gearDef(it);return `<li><span style="color:${GEAR_RAR[D.r].c}">${esc(gearName(it))}</span> <span style="opacity:.6">(${GEAR_RAR[D.r].n}, item level ${itemLvl(it)})</span></li>`;};
  const P=showPanel(`<div class="cc-h">🚪 RETIRE ${esc(d.name.toUpperCase())}?</div>
    <p class="cc-sub">${d.icon} <b>${esc(d.name)}</b> leaves your reserve and goes back to hanging out at the Hideout (you can hire them again later; they keep their level). Their reserve slot opens up, so you can hire someone new.</p>
    ${its.length?`<p class="cc-sub">Their gear goes into your stash:</p><ul class="cc-sub" style="margin:4px 0 8px 18px">${keep.map(li).join('')}</ul>`:`<p class="cc-sub">They have no gear equipped.</p>`}
    ${sell.length?`<div class="cc-card" style="border-color:#ff8a5a"><b>⚠ Your stash only has room for ${room} more.</b> The best ${keep.length?keep.length+' go'+(keep.length===1?'es':'')+' in':'items can’t fit'}, and these get <b>sold for ${gold} gold</b>:<ul class="cc-sub" style="margin:4px 0 0 18px">${sell.map(li).join('')}</ul>Continue?</div>`:''}
    <div class="cc-row" style="margin-top:12px;gap:8px;flex-wrap:wrap"><button class="cc-btn" data-yes style="padding:8px 14px;min-height:44px;border-color:#ff8a5a">${sell.length?'Retire & sell the rest':'Retire'}</button><button class="cc-btn" data-no style="padding:8px 14px;min-height:44px">Cancel</button></div>`);
  P.querySelector('[data-no]').onclick=()=>showCamp();
  P.querySelector('[data-yes]').onclick=()=>{for(const it of keep)G.stash.push(it);s.gold=(s.gold||0)+gold;if(G.eq)delete G.eq[k];
    run.reserve=(run.reserve||[]).filter(x=>x!==k);delete run.heroes[k];sfx('camp');persist();campToast('🚪 '+d.name+' retired'+(its.length?': '+keep.length+' item'+(keep.length===1?'':'s')+' to your stash':'')+(gold?', '+gold+' gold from the rest':''));showCamp();};
}
function showVictory(lvls){
  const s=SLOT(),run=s.run;const np=run.prestige+1;
  if(run.prestige*100+CFG.maxStage>s.best.prestige*100+s.best.stage){s.best.stage=CFG.maxStage;s.best.prestige=run.prestige;}s.best.score=Math.max(s.best.score,run.score);persist();
  const P=showPanel(`<div class="cc-h">THE CRYPT IS CONQUERED</div><div class="cc-h2">Stage ${CFG.maxStage} cleared${run.prestige?' at ★'+run.prestige:''}</div>
    <p class="cc-sub">Score ${fmt(run.score)}.${lvls.length?' '+lvls.join(', ')+'.':''} More stages are coming. Until then you can <b>Prestige</b>: descend again from stage 1 with your build, monsters much tougher, more score, and rarer loot${np>=2?' (Legendary now possible)':''}.</p>
    <div class="cc-row"><button class="cc-btn go" data-pr>PRESTIGE ★${np}</button><button class="cc-btn" data-ret>Retire this run</button></div>`);
  P.querySelector('[data-pr]').onclick=()=>{run.prestige=np;run.stage=1;prestigeUnlocks(run);run.rerolls=Math.min(DICE_MAX,(run.rerolls||0)+1);persist();showCamp();};
  P.querySelector('[data-ret]').onclick=()=>{endRun(s,1);showSlots();};
}
/* ================= 0.12.918 (Kyle) PVP screens and drawing ================= */
/* 0.12.975 the maps: gates and torches in team colors, the shrine, and each map's own danger */
function aGlow(ctx,x,y,r,c,a){if(!(r>0))return;const q=ctx.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(.35,c+'88');q.addColorStop(1,c+'00');ctx.globalAlpha=Math.max(0,Math.min(1,a));ctx.fillStyle=q;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.globalAlpha=1;}
function arenaBack(ctx,g){const M=g.M,A=arenaOf(M.map),G=g.G,t=g.t;if(!M.hz)return;ctx.save();ctx.fillStyle=A.tint;ctx.fillRect(g.cam-4,-60,CFG.W+8,CFG.H+80);
  for(const [x,c] of [[56,PVC[0]],[g.W-56,PVC[1]]]){const y=LANES[0]-3;/* a gate: two stone posts, a beam, a banner that moves */for(const e of [-24,24]){ctx.fillStyle='#0e0a10';ctx.fillRect(x+e-5,y-50,10,51);ctx.fillStyle='#4a4450';ctx.fillRect(x+e-4,y-49,8,49);ctx.fillStyle='#6e6676';ctx.fillRect(x+e-4,y-49,2,49);ctx.fillStyle='#2c2832';for(let i=0;i<5;i++)ctx.fillRect(x+e-4,y-42+i*10,8,1);ctx.fillStyle='#0e0a10';ctx.fillRect(x+e-7,y-53,14,5);ctx.fillStyle='#8a8292';ctx.fillRect(x+e-6,y-52,12,3);
      const f=Math.sin(t*9+e)*1.2;ctx.globalCompositeOperation='lighter';aGlow(ctx,x+e,y-58,13+f,'#ff9a3a',.5);ctx.globalCompositeOperation='source-over';ctx.fillStyle='#ff7a1a';ctx.fillRect(x+e-2,y-59+f*.4,4,6);ctx.fillStyle='#ffd86a';ctx.fillRect(x+e-1,y-57+f*.6,2,4);}
    ctx.fillStyle='#0e0a10';ctx.fillRect(x-26,y-49,52,7);ctx.fillStyle='#5a4230';ctx.fillRect(x-25,y-48,50,5);ctx.fillStyle='#7c5c42';ctx.fillRect(x-25,y-48,50,1);for(let i=0;i<22;i++){const w=Math.sin(t*2.4+i*.4)*1.3;ctx.fillStyle='#120c12';ctx.fillRect(x-11+i,y-43,1,23+w+(i<11?i*.5:(22-i)*.5));ctx.fillStyle=c;ctx.globalAlpha=.86-.16*Math.sin(t*2.4+i*.4);ctx.fillRect(x-11+i,y-43,1,22+w+(i<11?i*.5:(22-i)*.5));ctx.globalAlpha=1;}ctx.fillStyle='#120c12cc';ctx.fillRect(x-4,y-36,8,8);ctx.fillRect(x-2,y-28,4,3);ctx.fillStyle=c;ctx.fillRect(x-2.6,y-33,2,2);ctx.fillRect(x+.8,y-33,2,2);}
  /* shrines sleep between the flags until one lights up */
  for(const x of M.spots?[g.W/2]:[g.W/2-192,g.W/2,g.W/2+192]){const o=M.orb&&M.orb.x===x?M.orb:null,y=LANES[0]-1;if(!o&&!M.spots&&x===g.W/2)continue;ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(x,y+1,13,3,0,0,7);ctx.fill();ctx.fillStyle='#0e0a10';ctx.fillRect(x-10,y-7,20,8);ctx.fillRect(x-6,y-24,12,18);ctx.fillStyle='#565064';ctx.fillRect(x-9,y-6,18,6);ctx.fillRect(x-5,y-23,10,17);ctx.fillStyle='#7c7490';ctx.fillRect(x-9,y-6,18,1);ctx.fillRect(x-5,y-23,2,17);const c=o?ORBS[o.k].c:'#2a2634';ctx.fillStyle=c;ctx.fillRect(x-1,y-20,2,9);ctx.fillRect(x-3,y-17,6,2);
    if(o){const b=Math.sin(t*3)*2,k=Math.min(1,o.t*2)*(o.t>ARN.orbT-4&&Math.floor(t*6)%2?.45:1);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=k;const q=ctx.createLinearGradient(0,y-120,0,y);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(1,c+'66');ctx.fillStyle=q;ctx.fillRect(x-13,y-120,26,LANES[4]-y+122);aGlow(ctx,x,LANES[2]-16+b,16,c,.75);ctx.globalCompositeOperation='source-over';ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,LANES[2]-16+b,4.2,0,7);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,LANES[2]-16+b,3,0,7);ctx.fill();for(let i=0;i<7;i++){const p=(t*.5+i/7)%1;ctx.globalAlpha=k*(1-p);ctx.fillRect(x+Math.sin(i*9+t)*11,LANES[2]+6-p*46,1.4,1.4);}ctx.globalAlpha=1;ptext(ctx,ORBS[o.k].n,x,LANES[2]-36+b,c,.7);}}
  /* warnings on the ground */
  for(const z of M.hz){if(z.t<0)continue;const k=Math.min(1,z.t/z.T);if(z.k==='grave'||z.k==='bolt'){if(z.t<z.T){ctx.globalAlpha=.25+.45*k*(.6+.4*Math.sin(t*22));ctx.fillStyle=z.k==='bolt'?'#8ad8ff':'#c03a3a';ctx.beginPath();ctx.ellipse(z.x,z.y,z.r,z.r*.32,0,0,7);ctx.fill();ctx.globalAlpha=.95;ctx.strokeStyle=z.k==='bolt'?'#e8faff':'#ff7a6a';ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(z.x,z.y,z.r*k,z.r*.32*k,0,0,7);ctx.stroke();}}
    else if(z.k==='car'&&z.t<z.T){const on=Math.floor(t*7)%2;ctx.globalAlpha=on?.34:.16;ctx.fillStyle='#ffd23f';ctx.fillRect(g.cam-4,z.y-7,CFG.W+8,12);ctx.globalAlpha=1;const ex=z.dir>0?g.cam+14:g.cam+CFG.W-14;if(on)ptext(ctx,'!!',ex,z.y-12,'#ff5a3a',1.2);ctx.globalCompositeOperation='lighter';aGlow(ctx,z.dir>0?g.cam:g.cam+CFG.W,z.y-8,34,'#fff0b0',.5*k);ctx.globalCompositeOperation='source-over';}}ctx.restore();}
function arenaItems(ctx,g){const M=g.M,out=[];for(const z of M.hz||[]){if(z.k==='car'&&z.t>=z.T){const D=CARS[['car_sedan','car_muscle','car_van','car_coupe','car_hatch'][z.i]];out.push([z.y+.4,1,z.x,()=>{ctx.save();const q=ctx.createLinearGradient(z.x,0,z.x+z.dir*120,0);q.addColorStop(0,'rgba(255,240,180,.42)');q.addColorStop(1,'rgba(255,240,180,0)');ctx.fillStyle=q;ctx.beginPath();ctx.moveTo(z.x+z.dir*18,z.y-10);ctx.lineTo(z.x+z.dir*120,z.y-22);ctx.lineTo(z.x+z.dir*120,z.y+5);ctx.lineTo(z.x+z.dir*18,z.y-5);ctx.fill();ctx.restore();shadow(ctx,z.x,z.y,D.fw*.22);drawUnit(ctx,{fw:D.fw,fh:D.fh,n:1,ax:D.fw/2,ay:D.fh-1,x:D.x,y:D.y,img:D.img||'cars'},0,z.x,z.y+1-Math.abs(Math.sin(g.t*23))*1.1,.5,null,0,0,z.dir<0);ctx.save();ctx.globalAlpha=.4;ctx.fillStyle='#8a8078';for(let i=1;i<7;i++)ctx.fillRect(z.x-z.dir*(22+i*9),z.y-2-(i*7%5),7-i*.7,3);ctx.restore();}]);}
    else if(z.k==='grave'&&z.t>=z.T){const k=z.t-z.T,u=Math.min(1,k*7)*Math.min(1,(.9-k)*5);out.push([z.y+.3,1,z.x,()=>{for(let i=0;i<5;i++){const x=z.x+(i-2)*9+Math.sin(i*7)*3,h=(13+(i*5)%6)*u,s=Math.sin(g.t*16+i*2)*1.6;ctx.fillStyle='#1a1410';ctx.fillRect(x-4,z.y-2,8,3);ctx.fillStyle='#22301e';ctx.fillRect(x-2.5+s*.3,z.y-h,5,h);ctx.fillStyle='#7c9a62';ctx.fillRect(x-1.7+s*.3,z.y-h,3.4,h);for(let f=0;f<4;f++){ctx.fillStyle='#8fae72';ctx.fillRect(x-3+f*1.8+s,z.y-h-4-(f%2),1.2,5);}}}]);}
    else if(z.k==='gas'){const k=Math.min(1,z.t/z.T)*Math.min(1,(z.L-z.t)/2);out.push([LANES[4]+2,2,z.x,()=>{ctx.save();for(let i=0;i<16;i++){const a=i*2.4+z.s,x=z.x+Math.sin(a+g.t*.5)*z.r*.8,y=LANES[2]-6+Math.cos(a*1.7+g.t*.7)*17,r=13+(i*7)%10;const q=ctx.createRadialGradient(x,y,1,x,y,r);q.addColorStop(0,`rgba(150,210,60,${.2*k})`);q.addColorStop(1,'rgba(90,150,30,0)');ctx.fillStyle=q;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();}ctx.restore();}]);}}return out;}
function arenaFront(ctx,g){for(const z of g.M.hz||[])if(z.k==='bolt'&&z.t>=z.T){const k=1-(z.t-z.T)/.9;if(k<=0)continue;ctx.save();ctx.globalCompositeOperation='lighter';if(k>.55){let x=z.x+Math.sin(z.x)*30,y=-40;ctx.strokeStyle='#dff4ff';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(x,y);for(let i=1;i<9;i++){const u=i/8;ctx.lineTo(z.x+(x-z.x)*(1-u)+(i<8?Math.sin(i*17+z.x+Math.floor(g.t*30))*9:0),y+(z.y-y)*u);}ctx.stroke();ctx.lineWidth=.8;ctx.strokeStyle='#7ac8ff';ctx.stroke();}aGlow(ctx,z.x,z.y-4,42*k+6,'#8ad8ff',.7*k);ctx.restore();}}
const PVC=['#7dff6a','#ff5a4a','#b8b0a0'];   /* yours, theirs, nobody's */
/*__CAMPUI__*/
function drawWhirl(ctx,g,Q){const a=Math.min(1,Q.t/.25,(Q.T-Q.t)/.4),x=Math.round(Q.x),y=Math.round(Q.gy);ctx.save();ctx.fillStyle='#0a1226';ctx.globalAlpha=.75*a;ctx.beginPath();ctx.ellipse(x,y,28*a,12.6*a,0,0,7);ctx.fill();   /* dotted spiral arms turning inward */
  for(let r=0;r<4;r++)for(let i=0;i<16;i++){const u=i/16,R=28*a*(1-u*.88),A=r*1.571+u*4.2-g.t*5.5;ctx.globalAlpha=a*(1-u*.35);ctx.fillStyle=i%5===0?'#eee2ff':r%2?'#8a62d8':'#3aa8a4';ctx.fillRect(Math.round((x+Math.cos(A)*R)*2)/2,Math.round((y+Math.sin(A)*R*.45)*2)/2,2,1);}ctx.restore();}
function drawDeadTide(ctx,g){const V=g.dtide,IM=XIMG.deadtide;if(!IM||!IM.complete||!IM.naturalWidth)return;const a=Math.min(1,V.t/.35,Math.max(0,(520-Math.abs(V.x-V.x0))/60)),f=Math.floor(g.t*8)%3;ctx.save();ctx.translate(Math.round(V.x),LANES[LANES.length-1]+4);if(V.dir<0)ctx.scale(-1,1);ctx.imageSmoothingEnabled=false;ctx.globalAlpha=.9*a;ctx.drawImage(IM,f*110,0,110,84,-88,-84*(.6+.4*a),110,84*(.6+.4*a));ctx.restore();}
function drawGhostShip(ctx,g,W){const S=g.gship,IM=XIMG.ghostship;if(!IM||!IM.complete||!IM.naturalWidth)return;const k=S.t/S.T,a=Math.min(1,S.t/.9,(S.T-S.t)/.9),l=g.pvp?S.cx-192:0,x=Math.round(l+(S.dir>0?-40+k*464:424-k*464)),y=Math.round(172+Math.sin(g.t*1.3)*2);   /* it sails along behind the fight */
  ctx.save();ctx.translate(x,y);if(S.dir<0)ctx.scale(-1,1);ctx.rotate(Math.sin(g.t*1.1)*.02);ctx.imageSmoothingEnabled=false;ctx.globalAlpha=.62*a;ctx.drawImage(IM,-75,-96);
  const q=S.n-1,ft=S.t-(1.2+q*.35);if(q>=0&&ft<.2){const X=-75+36+(q%7)*12+5,Y=-96+72;ctx.globalAlpha=a*(1-ft/.2);ctx.fillStyle='#d8fff8';ctx.fillRect(X,Y,5,5);ctx.fillRect(X+5,Y+1,4,3);ctx.fillStyle='#7dffe8';ctx.fillRect(X-1,Y-2,3,9);ctx.fillRect(X+9,Y+2,2,1);}   /* cannon flash */
  ctx.globalAlpha=.35*a;for(let i=0;i<9;i++){const w=14+(i*7)%13,X=-74+i*16+Math.sin(g.t*.9+i*1.7)*6;ctx.fillStyle=i%2?'#1ea89c':'#5fd8c8';ctx.fillRect(Math.round(X),-9+(i%3)*3,w,2);}ctx.restore();}   /* mist at the waterline */
function drawSetFx(ctx,g,h){const x=Math.round(g.heroX(h)),y=h.gy||g.G;if(h.underT>0){ctx.save();ctx.globalAlpha=.8;for(let i=0;i<3;i++){ctx.strokeStyle=i%2?'#aef8ea':'#1ea89c';ctx.beginPath();ctx.ellipse(x,y,5+((g.t*9+i*5)%15),1.5+((g.t*9+i*5)%15)*.28,0,0,7);ctx.stroke();}ctx.restore();return;}
  if(h.geyT>0){const k=h.geyT/.7;ctx.save();ctx.globalAlpha=.75*k;ctx.fillStyle='#3af0d0';ctx.fillRect(x-7*k-2,y-80*(1-k*.4),14*k+4,80*(1-k*.4));ctx.fillStyle='#d8fff8';ctx.fillRect(x-3*k,y-84*(1-k*.4),6*k,84*(1-k*.4));ctx.restore();}
  for(let i=0;i<(h.barn||0);i++){const a=i*2.4,X=Math.round(x+Math.cos(a)*5),Y=Math.round(y-8-(i*3.1)%17);ctx.fillStyle='#0a2a2e';ctx.fillRect(X-1,Y-1,3,3);ctx.fillStyle=i%2?'#8fb8b0':'#c8d8cc';ctx.fillRect(X,Y,1.6,1.6);}}
/* 0.12.932 Captain_Ryder: the harpoon on its rope, falling cannonballs, and the votes over whoever is on trial */
function drawHarpoon(ctx,g,K){const h=K.h,hx=g.heroX(h)+(h.face||1)*9,hy=(h.gy||g.G)-17-(h.leapH||0),stuck=K.miss&&K.ph!=='fly',x=K.x,y=K.gy-(stuck?3:14),d=K.dir,R=stuck?.55:0,HZ=.5,rx=x-d*13*HZ*Math.cos(R),ry=y-13*HZ*Math.sin(R);   /* 0.12.952 (Kyle): thrown at the same size as the one on his back */
  ctx.save();const sag=K.ph==='fly'?7:0;ctx.lineCap='round';
  for(const [w,c] of [[1.8,'#2a1c12'],[1,'#c8a870']]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(hx,hy);ctx.quadraticCurveTo((hx+rx)/2,(hy+ry)/2+sag,rx,ry);ctx.stroke();}
  ctx.translate(x,y);ctx.scale(d*HZ,HZ);ctx.rotate(R);const ln=(c,w,...p)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.stroke();};
  const head=()=>{ctx.beginPath();ctx.moveTo(9.5,0);ctx.lineTo(4,-1.7);ctx.quadraticCurveTo(0,-2.6,-4.2,-4.6);ctx.quadraticCurveTo(-1.8,-2.2,.4,-1);ctx.lineTo(-2,0);ctx.lineTo(.4,1);ctx.quadraticCurveTo(-1.8,2.2,-4.2,4.6);ctx.quadraticCurveTo(0,2.6,4,1.7);ctx.closePath();};
  ln('#1a120c',3.4,[-27,0],[-10,0]);ln('#1a120c',2.6,[-10,0],[0,0]);ctx.lineJoin='round';head();ctx.strokeStyle='#1a120c';ctx.lineWidth=1.8;ctx.stroke();
  ln('#7c4e2c',2,[-27,0],[-11,0]);ln('#a87042',.6,[-26,-.5],[-12,-.5]);ln('#c8a870',2.6,[-14,0],[-12.4,0]);ln('#5e6870',2.6,[-10,0],[-8,0]);ln('#9aa4ac',1.2,[-8,0],[1,0]);head();ctx.fillStyle='#8e99a2';ctx.fill();ln('#e6edf2',.7,[-2.6,-3.4],[1,-2],[4,-1.1],[8.6,0]);ctx.restore();}
function drawCannonball(ctx,b){const u=b.t/b.T,y=b.gy-(1-u)*150,x=b.x-(1-u)*34;ctx.save();ctx.globalAlpha=.25+.45*u;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(b.x,b.gy,3+5*u,1.4+2*u,0,0,7);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle='rgba(255,190,110,.35)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-6,y-26);ctx.lineTo(x,y);ctx.stroke();ctx.fillStyle='#0c0a0c';ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fill();ctx.fillStyle='#4a4a54';ctx.beginPath();ctx.arc(x-1.2,y-1.2,1.4,0,7);ctx.fill();ctx.restore();}
function drawTrial(ctx,g,e){const J=e.ryJ,n=J.A.max,x=Math.round(e.x-n*1.5),y=Math.round((e.gy!=null?e.gy:g.G)-(e.fly?60:46*((e.E&&e.E.scale)||1)));ctx.save();ctx.fillStyle='rgba(0,0,0,.65)';ctx.fillRect(x-1,y-1,n*3+1,4);for(let i=0;i<n;i++){ctx.fillStyle=i<J.n?'#ffd23f':'#4a4030';ctx.fillRect(x+i*3,y,2,2);}ctx.restore();}
/* 0.12.972 (Kyle) Hardtack the parrot: riding on the captain's shoulder, circling over his hat, or on a raid */
function drawParrot(ctx,g,h){const F=h.par,U=UNITS.parrot;if(!F||!U||F.x==null)return;const gy=h.gy||g.G,down=!h.alive||h.downed,sy=down&&F.land?gy:gy+(F.y-gy)*HS;let A=U.fly,fr=Math.floor(g.t*11+F.x*.05)%A.n;
  if(F.land){A=U.perch;const q=(g.t+(h.gy||0))%5;fr=q>4.6?2:q>2.2&&q<2.6||q>3.1&&q<3.4?1:0;}else if(F.st==='dive'){A=U.swoop;fr=0;}else if(F.st==='wind'||F.st==='rise')fr=Math.floor(g.t*18)%A.n;
  if(!F.land){ctx.save();ctx.globalAlpha=.25;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(Math.round(F.x),gy,4,1.2,0,0,7);ctx.fill();ctx.restore();}
  ctx.save();shrinkAt(ctx,F.x,sy,HS);drawUnit(ctx,A,fr,F.x,sy+(F.land?1.4:0),ART_SCALE/A.pre/HS,null,0,0,((F.face||1)>0)!==!!A.faceR);ctx.restore();}
/* 0.12.972 (Kyle) the Vampire_Hunter's Silver_Cross: it drops out of the sky, stands, and lights up a huge piece of the street */
function dawnLight(ctx,g,Z,a){const r=Z.P.r,x=Z.x,y=Z.gy,sy=y-118+10*(1-Math.min(1,Z.t));ctx.save();ctx.globalCompositeOperation='lighter';   /* Daybreak: a little sun hangs over the street and pours down shafts of light */
  {const gr=ctx.createRadialGradient(x,sy,0,x,sy,70);gr.addColorStop(0,`rgba(255,236,170,${.75*a})`);gr.addColorStop(.12,`rgba(255,214,120,${.5*a})`);gr.addColorStop(.4,`rgba(255,170,70,${.16*a})`);gr.addColorStop(1,'rgba(255,150,60,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(x,sy,70,0,7);ctx.fill();ctx.globalAlpha=a;ctx.fillStyle='#fff6d8';ctx.beginPath();ctx.arc(x,sy,8,0,7);ctx.fill();ctx.globalAlpha=1;}
  for(let i=0;i<9;i++){const c=(i-4)/4,w=r*(.07+.03*Math.sin(g.t*.9+i*1.7)),bx=x+c*r*.9,b=ctx.createLinearGradient(0,sy,0,y);b.addColorStop(0,`rgba(255,226,150,${.2*a})`);b.addColorStop(1,`rgba(255,214,120,${(.07+.04*Math.sin(g.t*1.3+i))*a})`);ctx.fillStyle=b;ctx.beginPath();ctx.moveTo(x-2,sy);ctx.lineTo(x+2,sy);ctx.lineTo(bx+w,y+r*.1);ctx.lineTo(bx-w,y+r*.1);ctx.fill();}
  ctx.translate(x,y);ctx.scale(1,.3);const g2=ctx.createRadialGradient(0,0,r*.05,0,0,r);g2.addColorStop(0,`rgba(255,226,150,${.38*a})`);g2.addColorStop(.7,`rgba(255,190,90,${.18*a})`);g2.addColorStop(1,'rgba(255,170,70,0)');ctx.fillStyle=g2;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.restore();}
function crossLight(ctx,g,K){const A=K.A,k=K.t-K.fall;if(k<0){const f=K.t/K.fall;ctx.save();ctx.globalAlpha=.25+.35*f;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(K.x,K.gy,6+20*f,(6+20*f)*.2,0,0,7);ctx.fill();ctx.restore();return;}
  const left=A.T-k,a=Math.max(0,Math.min(1,k*3,left*1.5)),p=.85+.15*Math.sin(g.t*2.2+K.seed),r=A.r;ctx.save();ctx.globalCompositeOperation='lighter';
  ctx.save();ctx.translate(K.x,K.gy);ctx.scale(1,.3);const gr=ctx.createRadialGradient(0,0,r*.05,0,0,r);gr.addColorStop(0,`rgba(214,234,255,${.42*a*p})`);gr.addColorStop(.55,`rgba(150,190,255,${.2*a*p})`);gr.addColorStop(.93,`rgba(150,190,255,${.12*a})`);gr.addColorStop(1,'rgba(150,190,255,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.restore();
  ctx.globalAlpha=.45*a;ctx.strokeStyle='#cfe4ff';ctx.lineWidth=.8;ctx.setLineDash([5,4]);ctx.lineDashOffset=-g.t*6;ctx.beginPath();ctx.ellipse(K.x,K.gy,r,r*.3,0,0,7);ctx.stroke();ctx.setLineDash([]);
  for(const [w0,w1,al] of [[8,18,.13],[14,30,.09],[20,42,.06]]){const b=ctx.createLinearGradient(0,K.gy-190,0,K.gy);b.addColorStop(0,'rgba(190,215,255,0)');b.addColorStop(1,`rgba(214,234,255,${al*a*p})`);ctx.globalAlpha=1;ctx.fillStyle=b;ctx.beginPath();ctx.moveTo(K.x-w0,K.gy-190);ctx.lineTo(K.x+w0,K.gy-190);ctx.lineTo(K.x+w1,K.gy);ctx.lineTo(K.x-w1,K.gy);ctx.fill();}ctx.restore();}
const CROSS_SZ=1.75;   /* over three times as tall as a hero */
function drawCross(ctx,g,K){const U=UNITS.silvercross;if(!U)return;const A=K.A,k=K.t-K.fall,f=Math.min(1,K.t/K.fall),left=A.T-k,y=K.gy-(1-f*f)*230,cr=k>0&&left<1.6?1:0,SZ=ART_SCALE/U.idle.pre*CROSS_SZ,sh=cr?Math.sin(g.t*50)*.5*(1-left/1.6):k>0&&k<.25?Math.sin(g.t*70)*.7:0;
  if(k<0){ctx.save();ctx.globalCompositeOperation='lighter';const b=ctx.createLinearGradient(0,y-170,0,y-40);b.addColorStop(0,'rgba(190,215,255,0)');b.addColorStop(1,'rgba(214,234,255,.45)');ctx.fillStyle=b;ctx.fillRect(K.x-13,y-170,26,130);ctx.restore();}
  drawUnit(ctx,U.idle,cr,K.x+sh,y,SZ,left<.35&&k>0?Math.max(0,left/.35):null,k>0&&k<.2?.12:0,0,false);
  if(k>0){const a=Math.max(0,Math.min(1,k*3,left*1.5)),gyT=y-(U.idle.ay-72)*SZ;ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a;{const R=15+Math.sin(g.t*3)*1.5+(K.flash>0?14*K.flash*4:0),gr=ctx.createRadialGradient(K.x,gyT,0,K.x,gyT,R);gr.addColorStop(0,'rgba(210,235,255,.55)');gr.addColorStop(.3,'rgba(150,200,255,.25)');gr.addColorStop(1,'rgba(120,180,255,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(K.x,gyT,R,0,7);ctx.fill();}
    for(let i=0;i<4;i++){const an=g.t*.25+i*Math.PI/4,L=11+(K.flash>0?16*K.flash*4:0);ctx.globalAlpha=a*.5;ctx.strokeStyle='#e8f4ff';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(K.x-Math.cos(an)*L,gyT-Math.sin(an)*L);ctx.lineTo(K.x+Math.cos(an)*L,gyT+Math.sin(an)*L);ctx.stroke();}
    for(let i=0;i<10;i++){const q=(g.t*.28+i*.1+K.seed*.01)%1,mx=K.x+Math.sin(i*7.3+K.seed)*A.r*.7,my=K.gy-q*46;ctx.globalAlpha=a*(1-q)*.8;ctx.fillStyle='#dcecff';ctx.fillRect(mx,my,.9,.9);}ctx.restore();}}
function drawKeg(ctx,g,K){const x=K.x,y=K.gy,left=K.fuse-K.t,bl=left<1.2&&Math.floor(g.t*10)%2,b=Math.abs(Math.sin((K.rot||0)*2))*.7;shadow(ctx,x,y,7);ctx.save();ctx.translate(Math.round(x),y-7-b);ctx.save();ctx.rotate(Math.round((K.rot||0)/.3927)*.3927);   /* end on, turning as it rolls */
  ctx.fillStyle='#120c0a';ctx.beginPath();ctx.arc(0,0,7.6,0,7);ctx.fill();ctx.fillStyle='#5c606e';ctx.beginPath();ctx.arc(0,0,6.7,0,7);ctx.fill();ctx.fillStyle='#8c5632';ctx.beginPath();ctx.arc(0,0,5.6,0,7);ctx.fill();
  ctx.fillStyle='#623a28';ctx.fillRect(-2.4,-5.2,.8,10.4);ctx.fillRect(1.7,-5.2,.8,10.4);ctx.fillStyle='#a86a40';ctx.fillRect(-1.2,-5.4,2.4,10.8);ctx.fillStyle=bl?'#ff4a2a':'#ffc446';ctx.fillRect(-1.5,-1.5,3,3);ctx.restore();
  const fl=Math.max(0,1-K.t/K.fuse),fx=-(K.dir||1)*(1+3*fl),fy=-7-4*fl;ctx.strokeStyle='#d8b070';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(0,-7);ctx.quadraticCurveTo(0,fy,fx,fy);ctx.stroke();ctx.fillStyle='#fff0b0';ctx.fillRect(fx-.7,fy-.7,1.4,1.4);ctx.globalCompositeOperation='lighter';aGlow(ctx,fx,fy,3+Math.random()*1.5,'#ffb040',.45);ctx.restore();}
function pvpGround(ctx,g){const M=g.M,G=g.G,y=LANES[2],p=.5+.5*Math.sin(g.t*3);ctx.save();
  for(const x of [0,g.W]){const gr=ctx.createRadialGradient(x,G-8,2,x,G-8,34);gr.addColorStop(0,`rgba(180,16,24,${.55+.2*p})`);gr.addColorStop(1,'rgba(120,0,10,0)');ctx.fillStyle=gr;ctx.fillRect(x-34,G-46,68,70);}   /* where the zombies come from */
  for(const f of M.flags){const c=f.own>0?PVC[0]:f.own<0?PVC[1]:PVC[2],rx=PVP.R,ry=15;ctx.globalAlpha=.1;ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(f.x,y,rx,ry,0,0,7);ctx.fill();ctx.globalAlpha=.4;ctx.strokeStyle=c;ctx.lineWidth=.8;ctx.setLineDash(f.lock>0?[2,3]:[]);ctx.stroke();ctx.setLineDash([]);
    if(!(f.lock>0)&&f.inf){ctx.globalAlpha=.95;ctx.strokeStyle=f.inf>0?PVC[0]:PVC[1];ctx.lineWidth=1.8;ctx.beginPath();ctx.ellipse(f.x,y,rx,ry,0,-Math.PI/2,-Math.PI/2+6.283*Math.abs(f.inf)/PVP.need);ctx.stroke();}}   /* influence fills the ring */
  if(M.spots)for(const S of M.spots)if(S.k==='crate'){ctx.globalAlpha=.16;ctx.fillStyle=PVC[S.side];ctx.beginPath();ctx.ellipse(S.x,y,26,13,0,0,7);ctx.fill();}
  for(const [T,mx,c] of [[g,x=>x,PVC[0]],[g.foe,x=>g.W-x,PVC[1]]])for(const h of T.heroes)if(h.alive){ctx.globalAlpha=.7;ctx.strokeStyle=c;ctx.lineWidth=.9;ctx.beginPath();ctx.ellipse(mx(T.heroX(h)),(h.gy||G)+.5,8,2.4,0,0,7);ctx.stroke();}   /* team rings */
  ctx.restore();}
function pvpFlag(ctx,g,f){const x=f.x,y=LANES[1]+2,own=f.own,c=own>0?(CBM?PVC[0]:'#3fc85a'):own<0?(CBM?PVC[1]:'#d8382e'):'#9a9284',d=own>0?-1:own<0?1:(Math.floor(g.t/2)%2?1:-1);ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y,8,2,0,0,7);ctx.fill();   /* the cloth points at its owner's side */
  ctx.fillStyle='#1a1410';ctx.fillRect(x-6,y-2,12,3);ctx.fillRect(x-1.5,y-58,3,58);ctx.fillStyle='#8a7a62';ctx.fillRect(x-.8,y-57,1.6,56);ctx.fillStyle='#e8c860';ctx.fillRect(x-1.5,y-60,3,3);
  for(let i=0;i<22;i++){const w=Math.sin(g.t*5+i*.38)*(i/22)*2.4,h=17*(1-i/22*.55);ctx.fillStyle='#1a1410';ctx.fillRect(x+d*(1.5+i)-(d<0?1:0),y-56+w+(17-h)*.5-.7,1.1,h+1.4);ctx.fillStyle=c;ctx.fillRect(x+d*(1.5+i)-(d<0?1:0),y-56+w+(17-h)*.5,1.1,h);if(i%7<2){ctx.fillStyle='rgba(255,255,255,.14)';ctx.fillRect(x+d*(1.5+i)-(d<0?1:0),y-56+w+(17-h)*.5,1.1,h);}}
  if(f.lock>0)ptext(ctx,Math.ceil(f.lock)+'S',x,y-70,own>0?PVC[0]:PVC[1],1);else if(f.inf||f.n[0]||f.n[1])ptext(ctx,String(Math.abs(f.inf)),x,y-70,f.inf>0?PVC[0]:f.inf<0?PVC[1]:'#ffffff',1);}
function pvpSack(ctx,x,y,big){ctx.fillStyle='#120c08';ctx.fillRect(x-4,y-7,8,8);ctx.fillRect(x-2,y-9,4,3);ctx.fillStyle=big?'#8a5a24':'#a08050';ctx.fillRect(x-3,y-6,6,6);ctx.fillStyle=big?'#ffd23f':'#d8c090';ctx.fillRect(x-1.5,y-8,3,2);ctx.fillRect(x-1,y-4,2,2);}
function pvpItems(ctx,g){const M=g.M,out=arenaItems(ctx,g);for(const f of M.flags)out.push([LANES[1]+1.9,-1,f.x,()=>pvpFlag(ctx,g,f)]);
  const CK=['car_sedan','car_hatch','car_coupe','car_van','car_muscle','car_hatch','car_sedan'];
  if(M.spots)M.spots.forEach((S,i)=>{const gy=LANES[0]-1;if(S.k==='car'){const D=CARS[CK[i%7]];out.push([gy,-2,S.x,()=>{shadow(ctx,S.x,gy,D.fw*.22);if(S.cd>0)ctx.globalAlpha=.55;drawUnit(ctx,{fw:D.fw,fh:D.fh,n:1,ax:D.fw/2,ay:D.fh-1,x:D.x,y:D.y,img:D.img||'cars'},0,S.x,gy+1,.5,null,0,0,i%2===1);ctx.globalAlpha=1;pvpSpot(ctx,g,S,gy-26);}]);}
    else out.push([gy,-2,S.x,()=>{const D=OBST.city_crate_stack,D2=OBST.city_crate_tall,dr=(d,x,f)=>drawUnit(ctx,{fw:d.fw,fh:d.fh,n:1,ax:d.fw/2,ay:d.fh-1,x:d.x,y:d.y,img:d.img||'obst'},0,x,gy+1,.55,null,0,0,f);shadow(ctx,S.x,gy,16);if(S.cd>0)ctx.globalAlpha=.6;dr(D2,S.x-15);dr(D2,S.x+15,true);dr(D,S.x);ctx.globalAlpha=1;pvpSpot(ctx,g,S,gy-36);}]);});
  for(const b of M.bags)out.push([(b.gy||g.G)+.1,0,b.x,()=>{const y=(b.gy||g.G)-Math.abs(Math.sin(g.t*4))*1.5;if(b.t<4&&Math.floor(b.t*5)%2)return;glow(ctx,b.x,y-4,9,'#ffd23f',.3);pvpSack(ctx,Math.round(b.x),y,b.pts>10);}]);
  for(const [T,mx] of [[g,x=>x],[g.foe,x=>g.W-x]])for(const h of T.heroes)if(!h.alive&&!h.pet&&h.pvDown>0)out.push([(h.gy||g.G)+.2,1,mx(h.x),()=>ptext(ctx,'BACK IN '+Math.ceil(h.pvDown),Math.round(mx(h.x)),(h.gy||g.G)-40,T===g?'#7dff9a':'#ff9a8a',.6)]);   /* 0.12.925 respawn countdown */
  for(const [T,mx] of [[g,x=>x],[g.foe,x=>g.W-x]])for(const h of T.heroes)if(h.alive&&h.goods)out.push([(h.gy||g.G)+.05,1,mx(T.heroX(h)),()=>{const x=Math.round(mx(T.heroX(h))-(h.face||1)*(T===g?1:-1)*6),y=(h.gy||g.G)-10+Math.sin(g.t*9)*.6;pvpSack(ctx,x,y,h.goods>10);ptext(ctx,String(h.goods*g.dbl()),x,y-16,'#ffd23f',.6);}]);
  return out;}
function pvpSpot(ctx,g,S,y){const mine=S.k==='crate'&&S.side===0;if(S.k==='crate')ptext(ctx,mine?'YOUR BASE':'RIVAL BASE',S.x,y-8,PVC[S.side],.6);
  if(S.cd>0){ptext(ctx,Math.ceil(S.cd)+'S',S.x,y,'#9a9284',.6);return;}if(!mine){const b=Math.sin(g.t*4+S.x)*1.2;ptext(ctx,'+'+S.pts*g.dbl(),S.x,y+b,g.dbl()>1?'#ff8a3a':'#ffd23f',.6);}}
function pvpInfo(g,derr){const M=g.M,D=PVP.modes[M.mode];return derr+`<span class="px" style="font-size:10px;color:#ff8a7a">${M.who?esc(rivalOf(M.who).n):'PVP'} · ${esc(PVP.rank[M.rank].n)}</span><span class="cc-shrink">${D.icon} ${esc(D.n)}</span><span>⚔️ <b style="color:${PVC[0]}">${M.kills[0]}</b> : <b style="color:${PVC[1]}">${M.kills[1]}</b></span><span>💰 <b>+${M.gold}</b></span>`;}
function pvpHud(g){const M=g.M;let o=root.querySelector('.cc-pvp');if(!o){o=document.createElement('div');o.className='cc-pvp';o.innerHTML='<div class="rw"><b class="a"></b><span class="m"></span><b class="b"></b></div><canvas width="880" height="52" title="The whole battlefield. The box is the screen your team shares."></canvas><b class="t"></b>';root.querySelector('.cc-cvw').appendChild(o);}
  const q=s=>o.querySelector(s),put=(s,t)=>{const e=q(s);if(e.textContent!==t)e.textContent=t;};put('.a','YOU '+M.pts[0]);put('.b',M.pts[1]+' '+(M.who?rivalOf(M.who).s:'RIVALS'));{const L=Math.max(0,Math.ceil(PVP.dblAt-M.t)),d=M.t>=PVP.dblAt,e=q('.t');put('.t',d?'DOUBLE TIME · ×'+PVP.dblMul+' POINTS':'Double Time in '+Math.floor(L/60)+':'+String(L%60).padStart(2,'0'));e.classList.toggle('on',d);e.classList.toggle('soon',!d&&L<=15);}const c0=o.clientWidth;put('.m',M.spots?(c0<280?'to ':'first to ')+M.win:(c0<280?'pays '+Math.ceil(M.pay)+'s · to ':'flags pay in '+Math.ceil(M.pay)+'s · first to ')+M.win);
  const c=q('canvas'),x=c.getContext('2d'),S=c.width/g.W;x.clearRect(0,0,c.width,c.height);x.fillStyle='#2a2036';x.fillRect(0,30,c.width,8);x.fillStyle='rgba(255,255,255,.12)';x.fillRect(g.cam*S,4,384*S,46);x.strokeStyle='#8a7a9a';x.lineWidth=2;x.strokeRect(g.cam*S+1,5,384*S-2,44);
  for(const e of g.enemies.concat(g.foe.enemies.map(e=>({x:g.W-e.x,pvp:e.pvp,rem:e.rem,dead:e.dead}))))if(!e.pvp&&!e.rem&&!e.dead){x.fillStyle='#6a7a5a';x.fillRect(e.x*S-2,36,4,6);}
  for(const f of M.flags){const col=f.own>0?PVC[0]:f.own<0?PVC[1]:PVC[2];x.fillStyle=col;x.fillRect(f.x*S-2,8,4,28);x.beginPath();x.moveTo(f.x*S,8);x.lineTo(f.x*S+(f.own>0?-20:20),15);x.lineTo(f.x*S,22);x.fill();if(!(f.lock>0)&&f.inf){x.fillStyle=f.inf>0?PVC[0]:PVC[1];x.fillRect(f.x*S-22,46,44*Math.abs(f.inf)/PVP.need,4);}}
  if(M.spots)for(const s of M.spots){x.fillStyle=s.cd>0?'#5a5268':s.k==='crate'?PVC[s.side]:'#ffd23f';x.fillRect(s.x*S-(s.k==='crate'?9:7),s.k==='crate'?12:20,s.k==='crate'?18:14,s.k==='crate'?18:10);}for(const b of M.bags){x.fillStyle='#ffe88a';x.beginPath();x.arc(b.x*S,26,6,0,7);x.fill();}
  for(const [T,mx,col] of [[g.foe,v=>g.W-v,PVC[1]],[g,v=>v,PVC[0]]])for(const h of T.heroes){const X=mx(h.x)*S;x.globalAlpha=h.alive?1:.45;x.fillStyle='#120a14';x.beginPath();x.arc(X,34,9,0,7);x.fill();x.fillStyle=col;x.beginPath();x.arc(X,34,7,0,7);x.fill();if(h.goods){x.fillStyle='#ffd23f';x.fillRect(X-4,17,8,8);}if(!h.alive){x.fillStyle='#120a14';x.fillRect(X-4,33,8,2);}x.globalAlpha=1;}}
function setBlock(path,n,who){const S=SEASON.sets[path];return `<div style="margin-top:7px;font-size:11.5px;line-height:1.45;color:#bfe4e0"><b style="color:#3af0d0">🌊 ${esc(S.n)}${who?` (${esc(String(who).replace(/_/g,' '))}: ${n}/4)`:''}</b>${S.b.map((b,i)=>`<div style="${who&&n<i+2?'opacity:.55':''}"><b style="color:${who&&n>=i+2?'#7dff9a':'#ffd23f'}">${who&&n>=i+2?'✔ ':''}${i+2} pieces</b> ${b}</div>`).join('')}</div>`;}
/* 0.12.920 (Kyle) the season pass: three paths, four rewards each, all the same price and Item Level */
function showSeason(back){const s=SLOT(),p=PL(),S=seasonOf(p);let sel=null,note='';let ov=document.getElementById('cc-season');if(ov)ov.remove();ov=document.createElement('div');ov.id='cc-season';ov.style.cssText='position:fixed;inset:0;z-index:9000;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;background:radial-gradient(ellipse at 50% 0,#0e4a52,#061620 60%,#03090e)';
  const close=()=>{ov.remove();back();};const lab={P:'Potion',T:'Trinket',A:'Armor',W:'Weapon'};
  const draw=()=>{const top0=ov.scrollTop;const card=id=>{const D=GEAR_DB[id],C=SEASON.cost[D.s],own=S.own.includes(id),cp=S.cp[id]||0,k=Math.min(1,S.pts/C.pts),can=!own&&S.pts>=C.pts&&(s.gold||0)>=C.gold&&(s.parts||0)>=C.parts;const it={g:id,q:1,ch:D.p.map(q=>q.hi)};
      return `<button class="sea-it${own?' own':can?' can':''}${sel===id?' on':''}" data-si="${id}"><span style="${own||can?'':'filter:saturate(.75) brightness(.85)'}">${gearIcon(it,56)}</span><span class="nm" style="color:${GEAR_RAR[D.r].c}">${esc(D.n)}</span><span style="opacity:.75">${lab[D.s]} · iLv ${itemLvl(it)}</span>${own?'<div style="color:#3af0d0;margin-top:6px;font-weight:800">✔ UNLOCKED'+(cp>1?' ×'+cp:'')+'</div>':`<div class="sea-bar"><i style="width:${Math.round(k*100)}%"></i></div><b style="color:#ffd23f">${Math.min(S.pts,C.pts)}/${C.pts}</b>`}</button>`;};
    let det='<div style="font-size:12.5px;text-align:center;opacity:.85">Tap a reward to see what it does.</div>';
    if(sel!=null){const D=GEAR_DB[sel],C=SEASON.cost[D.s],own=(S.cp[sel]||0)>seasonHas(s,sel),it={g:sel,q:1,ch:D.p.map(q=>q.hi)},T=gearTxt(it),cpN=S.cp[sel]||0,ok=(a,b)=>`color:${a>=b?'#7dff9a':'#ff9a8a'}`;
      det=`<div style="display:flex;gap:12px;flex-wrap:wrap;align-items:flex-start"><div>${gearIcon(it,64)}</div><div style="flex:1;min-width:210px"><b style="font-size:16px;color:#3af0d0">${esc(D.n)}</b><div style="font-size:11.5px;opacity:.85">${lab[D.s]} · Item Level ${itemLvl(it)}</div><div style="font-size:13px;margin-top:4px">${T.stats.join(' · ')}</div>${T.procs.map(q=>`<div style="font-size:12.5px;margin-top:3px;color:#ffe9a8">✦ ${esc(q)}</div>`).join('')}</div>
        <div style="min-width:170px;text-align:center">${own?'':`<div style="font-size:13px;line-height:1.6;font-weight:700"><span style="${ok(S.pts,C.pts)}">🌊 ${C.pts} points</span><br><span style="${ok(s.gold||0,C.gold)}">🪙 ${fmt(C.gold)} gold</span> · <span style="${ok(s.parts||0,C.parts)}">🔩 ${C.parts} parts</span></div>`}
        <button class="cc-btn go" data-buy style="margin-top:6px;padding:10px 18px">${own?'Get it on this save (free)':cpN?'Buy another':'Unlock'}</button>${cpN&&!own?`<div style="font-size:11px;opacity:.85;margin-top:3px">You own ${cpN}. Extra copies are for other heroes, or stacking potions on the Alchemist.</div>`:''}</div></div>`;}
    ov.innerHTML=`<div class="sea"><div class="sea-top"><div style="display:flex;align-items:center;gap:10px"><div style="flex:1;min-width:0"><div style="font-size:11px;letter-spacing:2px;opacity:.8">SEASON ${SEASON.n}</div><h2>${esc(SEASON.name.toUpperCase())}</h2></div><div class="sea-pts" style="text-align:right">🌊 <b>${fmt(S.pts)}</b><div style="font-size:11px;opacity:.8">${S.wins} win${S.wins===1?'':'s'} · ${fmt(S.total)} earned</div></div><button class="cc-btn go" data-x title="Close" style="min-width:42px;font-size:18px">✕</button></div>
      <div style="font-size:12px;opacity:.9;margin-top:6px">Win PvP matches to earn points: Easy +${SEASON.win[1]}, Medium +${SEASON.win[2]}, Hard +${SEASON.win[3]}. Every reward costs the same: 🌊 ${SEASON.cost.W.pts}, 🪙 ${fmt(SEASON.cost.W.gold)} and 🔩 ${SEASON.cost.W.parts}. You have 🪙 ${fmt(s.gold||0)} gold · 🔩 ${s.parts||0} parts${note?` · <b style="color:#ffd23f">${esc(note)}</b>`:''}</div></div>
      ${Object.entries(SEASON.path).map(([pk,q])=>{const L=SEASON.order.map(sl=>SEASON.items.find(id=>GEAR_DB[id].path===pk&&GEAR_DB[id].s===sl)),n=L.filter(id=>S.own.includes(id)).length;return `<div class="sea-lane" style="border-left:4px solid ${q.c}"><h3 style="color:${q.c}">${q.icon} ${esc(SEASON.sets[pk].n)} <span style="font-weight:400;font-size:12px;color:#bfe4e0">${q.n} set · ${n}/4</span></h3><div class="sea-row">${L.map(card).join('')}</div>${setBlock(pk,0,'').replace(/<b style="color:#3af0d0">🌊.*?<\/b>/,'')}</div>`;}).join('')}
      <div class="sea-det">${det}</div></div>`;
    ov.scrollTop=top0;ov.querySelector('[data-x]').onclick=close;ov.querySelectorAll('[data-si]').forEach(b=>b.onclick=()=>{const id=+b.dataset.si;sel=sel===id?null:id;note='';draw();});
    const by=ov.querySelector('[data-buy]');if(by)by.onclick=()=>{const own=(S.cp[sel]||0)>seasonHas(s,sel);if(!own&&S.pts>=SEASON.cost[GEAR_DB[sel].s].pts&&!confirmInline(by,'Spend the points?'))return;const x=seasonBuy(p,s,sel);if(x&&x.g!=null){sfx('level');persist();note=GEAR_DB[sel].n+' is in your stash!';}else note={pts:'Not enough season points yet.',gold:'Not enough gold.',parts:'Not enough spare parts.',full:'Your stash is full.'}[x]||'';draw();};};
  ovHost().appendChild(ov);draw();}
function beginPvp(mode,rank,who,map){who=rivalOf(who||CC.pvWho).id;{const L=rivalLog(PL(),who);L.t=Date.now();L.met=1;}   /* 0.12.929: the 30 minutes start when the duel does, so leaving early doesn't skip it */const w=document.getElementById('cc-benchwin');if(w)w.remove();const s=SLOT(),run=s.run;panel.hidden=true;CC.paused=false;try{for(const k of run.team)t7PlanSync(k,s.heroes[k]);}catch(e){}persist();
  CC.game=PvpGame.match(run,s,rank,s,mode,who,map||CC.pvMap);window.__CCG=CC.game;stageView(CC.game.run,s,rivalOf(who).go);root.querySelector('[data-a=restart]').hidden=true;pvpHud(CC.game);
  const lb=document.createElement('button');lb.className='cc-btn';lb.textContent='Leave';lb.style.marginTop='3px';lb.onclick=()=>{if(!confirmInline(lb,'Leave?'))return;cancelAnimationFrame(CC.raf);const o=root.querySelector('.cc-pvp');if(o)o.remove();quitToCamp();};root.querySelector('.cc-pvp').appendChild(lb);}
function finishPvp(g){const M=g.M,win=g.over==='pvpwin',s=SLOT(),run0=s.run;{const o=root.querySelector('.cc-pvp');if(o)o.remove();}s.pvp=s.pvp||{w:0,l:0};s.pvp[win?'w':'l']++;const rv=M.who?rivalOf(M.who):null,RL=rv?rivalLog(PL(),rv.id):null;if(RL){RL[win?'w':'l']++;RL.last=win?1:-1;}const say=rv?Comms.pick(win?rv.lose:rv.win):'';const SE=seasonOf(PL()),sp=win?SEASON.win[M.rank]:0;if(win){SE.pts+=sp;SE.total+=sp;SE.wins++;}persist();sfx(win?'clear':'die');CC.game=null;try{if(window.CRYPT_PVP)window.CRYPT_PVP({win,who:M.who,name:rv?rv.n:'',real:!!(rv&&rv.x),mine:teamPower(s,run0.team),theirs:teamPower(g.foe.slot,g.foe.run.team),pts:M.pts.slice(),map:arenaOf(M.map).n,mode:PVP.modes[M.mode].n,team:run0.team.map(k=>heroDef(k).name.replace(/_/g,' '))});}catch(e){console.log(e);}
  const ups=g.run.team.filter(k=>s.heroes[k].lvl>(CC.lv0||{})[k]).map(k=>`${esc(heroDef(k).name.replace(/_/g,' '))} reached LV ${s.heroes[k].lvl}`);
  const P=showPanel(`<div class="cc-h" style="color:${win?PVC[0]:PVC[1]}">${win?'VICTORY':'DEFEAT'}</div><div class="cc-h2">${esc(PVP.modes[M.mode].n)} · ${esc(PVP.rank[M.rank].n)} · ${M.pts[0]} to ${M.pts[1]}</div>${rv?`<div class="rv-end" style="--rc:${rv.c};--rd:${rv.c2}">${rvFace(rv.id,win?'beaten':'smug')}<div><b>${esc(rv.n)}</b><p>${esc(say)}</p></div></div>`:''}
    <p class="cc-sub">You downed ${M.kills[0]} rival${M.kills[0]===1?'':'s'} and they downed ${M.kills[1]}. +${M.gold} gold${Object.keys(M.xp).length?' and '+fmt(Math.round(Object.values(M.xp).reduce((a,b)=>a+b,0)/Object.keys(M.xp).length))+' XP each on average':''}. ${ups.length?ups.join(', ')+'. ':''}${rv?`${arenaOf(M.map).n}. Against ${esc(rv.n)}: ${RL.w} won, ${RL.l} lost. `:''}All PvP: ${s.pvp.w} won, ${s.pvp.l} lost.</p>
    <p style="margin:4px 0 8px;font-size:15px;color:#3af0d0"><b>${win?`🌊 +${sp} season points`:'🌊 Only wins pay season points'}</b> · you have ${fmt(SE.pts)}</p>
    <p class="cc-sub">Rivals: ${g.foe.heroes.filter(h=>!h.pet).map(h=>`${esc(h.def.name.replace(/_/g,' '))} LV ${h.lvl}`).join(' · ')} · ⚡ Team Power ${teamPower(g.foe.slot,g.foe.run.team)} against your ${teamPower(s,run0.team)}</p>${statsBrief(g)}
    <div class="cc-row"><button class="cc-btn go" data-again>⚔️ Next rival</button><button class="cc-btn" data-season style="border-color:#3af0d0;color:#aef8ea">🌊 Season</button><button class="cc-btn" data-camp>Back to camp</button></div>`);
  if(kidOn()&&say)sayIt(say);P.querySelector('[data-again]').onclick=()=>{const n=rvOpen();if(n)CC.pvWho=n.id;showPvp();};P.querySelector('[data-season]').onclick=()=>showSeason(showCamp);P.querySelector('[data-camp]').onclick=()=>showCamp();}
function quitToCamp(silent){const g=CC.game;if(!g)return;persist();CC.game=null;if(!silent)showCamp();}   // hero XP already banked; the run restarts this stage
// ---------------------------------------------------------------- header strip (attract mode)
function demoGame(W){const keys=DATA.heroes.map(h=>h.key).sort(()=>Math.random()-.5).slice(0,3);
  const run=newRun(keys,null);run.stage=1+Math.floor(Math.random()*8);run.prestige=0;
  const g=new Game({run,slot:null,demo:true,W});for(const h of g.heroes){h.base=heroBase(h.key,8,3);}g.recalc();for(const h of g.heroes)h.hp=h.max;return g;}
let strip,scv,sctx,sg,sraf=0,svis=true,slast=0;
function updateStripTop(){if(!strip)return;const rows=Object.keys(OWNERS).map(p=>({p,b:bestOf(p)})).filter(r=>r.b.stage).sort((a,b)=>(b.b.prestige*100+b.b.stage)-(a.b.prestige*100+a.b.stage)||b.b.score-a.b.score);
  $('.cs-top',strip).textContent=rows.length?`🏆 ${OWNERS[rows[0].p]} ${rows[0].p} · stage ${Math.min(rows[0].b.stage,CFG.maxStage)}${rows[0].b.prestige?' ★'+rows[0].b.prestige:''} · ${fmt(rows[0].b.score)}`:'🏆 No runs yet. Be first.';}
const ltOpen=()=>document.documentElement.classList.contains('lt-open');   /* 0.12.652 (Kyle): the life counter is open: everything else on the page sleeps to save phone battery */
document.addEventListener('lt-close',()=>{try{startStrip();}catch(e){}if(CC.ltPaused&&CC.game&&!root.hidden){CC.ltPaused=0;CC.last=performance.now();cancelAnimationFrame(CC.raf);CC.raf=requestAnimationFrame(loop);}});
function stripLoop(now){if(!strip||!svis||ltOpen()||(root&&!root.hidden)){sraf=0;return;}
  sraf=requestAnimationFrame(stripLoop);if(now-slast<33)return;const dt=Math.min(.05,(now-slast)/1000);slast=now;
  const H=106,W=Math.max(200,Math.round(H*strip.clientWidth/Math.max(1,strip.clientHeight)));
  if(scv.width!==W*RES||!sg||sg.W!==W){scv.width=W*RES;scv.height=H*RES;sg=demoGame(W);}
  sg.step(dt);if(sg.over||!sg.alive().length)sg=demoGame(W);sg.events.length=0;
  if(IMG.complete&&BGI.complete){sctx.imageSmoothingEnabled=false;drawGame(sctx,sg,W,CFG.H-H);}}
function startStrip(){if(strip&&!sraf&&svis)sraf=requestAnimationFrame(stripLoop);}
function stopStrip(){cancelAnimationFrame(sraf);sraf=0;}
function mountStrip(){
  const nav=document.querySelector('.pagetabs');if(!nav||document.getElementById('crawl-strip'))return;
  strip=document.createElement('div');strip.id='crawl-strip';strip.innerHTML=`<canvas aria-hidden="true"></canvas><button class="cs-play" type="button">▶ PLAY CRYPT CRAWL</button><span class="cs-top"></span>`;
  nav.parentNode.insertBefore(strip,nav);scv=strip.querySelector('canvas');sctx=scv.getContext('2d');
  if(!document.getElementById('cc-style')){const st=document.createElement('style');st.id='cc-style';st.textContent=CSS;document.head.appendChild(st);}
  strip.addEventListener('click',openCrawl);updateStripTop();
  try{new IntersectionObserver(es=>{svis=es[0].isIntersecting;if(svis)startStrip();else stopStrip();}).observe(strip);}catch(e){}
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopStrip();else startStrip();});
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){svis=false;const go=()=>{const H=106,W=Math.round(H*strip.clientWidth/strip.clientHeight);scv.width=W*RES;scv.height=H*RES;sg=demoGame(W);sctx.imageSmoothingEnabled=false;drawGame(sctx,sg,W,CFG.H-H);};IMG.complete&&BGI.complete?go():BGI.addEventListener('load',go,{once:true});}
  else startStrip();
}
/*__HELPAPI__*/
window.CryptCrawl={open:openCrawl,_cc:CC,_ai:HelpAPI,
  resetPin(who){const d=Save.load();if(d.players[who]){d.players[who].pin=null;Save.write(d);CC.data=d;return who+"'s PIN cleared on this device";}return 'no such player';}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountStrip);else mountStrip();