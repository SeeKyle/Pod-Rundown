/* ==== 0.12.929 (Kyle) THE FIVE RIVALS: every PvP match is a duel against one of them. Each always brings the same three heroes; the difficulty sets their level and gear.
   Win or lose, a rival rests 30 real minutes before he'll duel again. Lines are fine for kids; 'u' lines only show with Unfiltered on. ==== */
const RIVAL_REST=30*60*1000;
const RIVALS=[
 {id:'marrow',n:'Granny Marrow',s:'MARROW',t:'Keeper of the Graves',c:'#6d4a8c',c2:'#241733',team:['bub','odessa','druid'],plan:[1,1,1],
  first:"Oh! A visitor. A warm one, too. I don't get many of those. Sit, dearie. Then we'll fight.",
  hi:["Back so soon, dearie? Mind the headstones.","I knitted Bub a scarf. He ate it.","My knees ache. That means somebody's about to lose."],
  won:["You lost last time, pumpkin. I saved you a plot.","Still sore? I have a balm for that. It's mostly beetles."],lost:["You beat a grandmother. I hope you're proud. I am.","Last time was luck, dearie. I've buried luckier."],
  talk:["Odessa is my niece. Bub is... also family now.","I've tended these graves for fifty years. They tend me back.","The secret to good soil? Patience. And zombies.","Everyone rests eventually, dearie. Some just need a push."],
  tip:"We get back up a lot, dearie. Pick one of us and don't stop until we stay down.",
  d:["Going easy on an old lady? How sweet.","A fair fight. My mother would approve.","Ooh, the good shovel, then."],
  rest:["Let an old lady catch her breath, dearie.","It's nap time. Come back after my stories."],go:"Come give granny a hug!",win:["There, there. Would you like a cookie?","Tucked in nice and deep."],lose:["Well, I'll be. You've got good bones, dearie.","Oh, my hip! Fine, fine. You win."],u:{hi:"Get your boots off my damn graves, dearie."}},
 {id:'brick',n:'Sergeant Brick',s:'BRICK',t:'Never Off Duty',c:'#4c6b34',c2:'#141d10',team:['soldier','knight','eng'],plan:[1,1,1],
  first:"Name's Brick. I don't lose. I regroup. You here to fight or to waste my daylight?",
  hi:["You call that a team? I call that a warm-up.","Boots tied? Good. You'll be running.","I did two hundred push-ups waiting for you."],
  won:["Back for more? I like that. Won't help you.","You folded last time, recruit. Chin up."],lost:["You got one on me. It's in my file. In red ink.","I watched the tape of that loss. Nine times."],
  talk:["Rule one: hold the line. Rule two: see rule one.","The Knight doesn't talk much. Best soldier I ever had.","The Engineer builds it, I stand behind it, nobody gets past it.","This toothpick? Same one since boot camp."],
  tip:"We dig in and hold. Don't walk into our towers one at a time. Hit us together or go around.",
  d:["Training wheels? Fine. Everybody starts somewhere.","Standard drill. Let's see your form.","Live fire. Now you're talking."],
  rest:["Squad's cleaning gear. Dismissed.","Even Brick sleeps, recruit. Standing up."],go:"Move out!",win:["Drop and give me twenty!","Textbook. I should know, I wrote it."],lose:["Outstanding. I hate it. Outstanding.","That's a loss. I'll own it. At ease, champ."],u:{hi:"Quit scratching your ass and line up, recruit."}},
 {id:'vex',n:'Vex',s:'VEX',t:'World Record Holder',c:'#127e86',c2:'#10122a',team:['chibi','archer','falconer'],plan:[1,1,1],
  first:"Yo, chat, look, a new challenger! Say hi. No? Okay, then say goodbye.",
  hi:["Clock's already running. You're behind.","Chat says you're free points. Chat's usually right.","I beat this whole graveyard in eleven minutes. Blindfolded."],
  won:["Rematch? Sure, I love easy content.","Your last loss got two million views, by the way."],lost:["That didn't count. My game lagged. Everybody saw it lag.","I deleted the video of that one. Don't ask."],
  talk:["Tide's the only person faster than me. Don't tell him.","Yumi never talks on stream. The fans love it.","The bird has her own fan club. It's bigger than mine.","Any percent, no deaths. That's the only way to live."],
  tip:"We're fast, but we're squishy. Get up close and I've got, uh... forget I said that.",
  d:["Easy mode? I won't tell. I will stream it, though.","Default settings. Respect.","Hard mode?! Clip it! Somebody clip it!"],
  rest:["Stream's on break. Go hydrate.","Fixing my hair. It takes a while. Obviously."],go:"Three, two, one, GO!",win:["New personal best! Say it with me: GG!","Too slow! Like and subscribe!"],lose:["No way. No WAY. Run's dead, chat.","Okay... GG. That was actually clean."],u:{hi:"Oh hell yeah, it's my favorite free win."}},
 {id:'fizz',n:'Doc Fizzwick',s:'FIZZ',t:'Mostly Licensed',c:'#a85a18',c2:'#2a1a10',team:['broodbot','robot','alchemist'],plan:[1,1,1],
  first:"Don't touch that! Or that! Oh, hello! You're just in time to be a test subject. I mean a guest!",
  hi:["Good news! The explosion was only medium.","Do you smell burning? Excellent, it's working.","I've improved them all since breakfast. Twice."],
  won:["Your last loss gave me wonderful data!","Back again? For science? I'm touched."],lost:["You broke my robots! Do it again, I was taking notes!","I've fixed the flaw you found. And added three more."],
  talk:["The Warhound only bit me once. Per day.","Brood Bot has forty children. I'm a grandfather!","My license? It's in the mail. It's been in the mail for years.","The Alchemist is my best student. She's also dead. Very committed."],
  tip:"Oh, the machines can't be healed like people can. Wear them down and they stay worn! ...I should not have said that.",
  d:["Low power mode. Safe-ish!","Factory settings! Probably!","ALL the safeties off? You're my favorite."],
  rest:["Recharging! Do NOT unplug anything!","The robots are napping. Shh. They bite."],go:"Stand back! Farther! FARTHER!",win:["Eureka! It didn't explode on US!","Hypothesis confirmed: you lost!"],lose:["Fascinating! Terrible! Fascinating!","Back to the drawing board. Where's my drawing board?"],u:{hi:"Holy shit, you came back! Hold this wire."}},
 {id:'velvet',n:'Duchess Velvetine',s:'DUCHESS',t:'Three Hundred and Fabulous',c:'#8a1a34',c2:'#1c0a18',team:['gambler','painter','cultist'],plan:[1,1,1],
  first:"You may approach. Not that close. I am the Duchess Velvetine, and you are... underdressed.",
  hi:["How lovely. Dinner walked in by itself.","I was having such a dull century until you arrived.","Do try not to bleed on the rug. That's my job."],
  won:["You lose so gracefully, darling. Do it again.","I kept a little souvenir from our last duel. Your dignity."],lost:["You won once. The moon and I are both still upset.","I have a very long life, darling, and a longer memory."],
  talk:["The Gambler owes me three souls and a dinner.","The Painter did my portrait. It took her ninety years to get the eyes right.","Mirrors? Overrated. I have people for that.","The Cultist is terribly dramatic. I adore him."],
  tip:"We strike from afar, all of us. Simply dreadful if someone were to rush in, darling. Pretend you didn't hear that.",
  d:["A light snack, then.","A proper dance. Take my hand.","Oh, you're brave. Delicious."],
  rest:["The sun's up somewhere, darling. I'm resting.","One does not rush a Duchess."],go:"Shall we dance?",win:["Exquisite. Bow when you leave.","Lovely evening. For me."],lose:["How DARE... no. No. Well played, darling.","My crown is crooked. This is your fault."],u:{hi:"Darling, you look like hell. I should know."}}];
const rivalOf=id=>RIVALS.find(r=>r.id===id)||xRivals().find(r=>r.id===id)||RIVALS[0];
/* his record with you, saved with the player so switching save files doesn't skip the wait */
function rivalLog(p,id){const L=p.rv=p.rv||{};return L[id]=L[id]||{t:0,w:0,l:0,last:0,met:0};}
function rivalWait(p,id){const L=rivalLog(p,id),now=Date.now();if(L.t>now)L.t=now;return Math.max(0,L.t?L.t+RIVAL_REST-now:0);}
const mmss=ms=>{const s=Math.ceil(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
