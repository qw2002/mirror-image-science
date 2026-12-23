// Builds the website into ../docs. Run: node build.js
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const OUT=path.join(__dirname,'..','docs'),rd=f=>fs.readFileSync(path.join(__dirname,f),'utf8'),wr=(f,s)=>fs.writeFileSync(path.join(OUT,f),s);
const {ART,molArt,mline,INK,ln,sil}=new Function('const D2R=Math.PI/180;\n'+rd('d_art.js')+'\nreturn {ART,molArt,mline,INK,ln,sil};')();
const games=rd('games.html'),FAIR='https://sites.google.com/nccsk12.org/leel';
const grads=games.match(/<linearGradient id="mirG"[\s\S]*?<\/linearGradient>/)[0]+games.match(/<radialGradient id="mg-[\s\S]*?<\/radialGradient>/g).join('');
const svg=(inner,box='0 0 100 100',alt)=>`<svg viewBox="${box}" ${alt?`role="img" aria-label="${alt}"`:'aria-hidden="true"'}>${inner}</svg>`;
const bar='<rect x="106" y="4" width="10" height="100" rx="5" fill="url(#mirG)"/>';
const pair=a=>svg(`<g transform="translate(100 4) scale(-1 1)">${a}</g>${bar}<g transform="translate(122 4)">${a}</g>`,'0 0 222 108');
const art=(k,extra='')=>svg(ART[k]()+extra);

// a whelk-like shell, pointy end up, opening on the right: a righty
const shell=`<g stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M50 5C56 15 62 23 67 31C82 38 84 56 74 72C68 82 60 90 52 96C46 90 35 80 29 68C21 52 25 40 33 32C39 24 45 14 50 5Z" fill="currentColor"/><path d="M43 19C49 20 54 18 58 15M34 32C46 36 58 33 66 28M27 45C36 50 44 49 51 45" fill="none"/><path d="M66 38C77 44 78 60 69 73C64 81 58 88 53 92C52 80 50 70 53 57C55 47 59 40 66 38Z" fill="#FBE3D3"/><path d="M65 46C70 52 69 64 60 76" fill="none" stroke="#C98B6B" stroke-width="2"/></g>`;
const shellSvg=(lefty)=>svg(`<g color="#E9A15B"${lefty?' transform="translate(100 0) scale(-1 1)"':''}>${shell}</g>`);
const lets=svg(`<text x="24" y="70" text-anchor="middle" font-family="Fredoka,ui-rounded,sans-serif" font-weight="600" font-size="58" fill="#6B46A3">R</text><rect x="47" y="12" width="6" height="76" rx="3" fill="url(#mirG)"/><g transform="translate(100 0) scale(-1 1)"><text x="24" y="70" text-anchor="middle" font-family="Fredoka,ui-rounded,sans-serif" font-weight="600" font-size="58" fill="#A58BCB">R</text></g>`);
const body=(x)=>svg(sil('<circle cx="50" cy="18" r="13"/><path d="M20 98V56C20 42 32 36 50 36C68 36 80 42 80 56V98Z"/>','#F2C29B')+x);
const heart=body(sil('<path d="M56 74C46 66 46 56 52 55C55 54.500 56 57 56 58.500C56 57 58 54.500 61 55C67 56 66 66 56 74Z"/>','#D64541',3)),heartQ=body('<text x="50" y="80" text-anchor="middle" font-family="Fredoka,ui-rounded,sans-serif" font-weight="600" font-size="38" fill="#D64541">?</text>');
const jar=(...a)=>svg(a.map(([x,c])=>sil(`<rect x="${x-17}" y="34" width="34" height="54" rx="8"/>`,'#EAF1F5')+`<ellipse cx="${x}" cy="73" rx="12" ry="9" fill="#fff" stroke="${INK}" stroke-width="2"/>`+sil(`<rect x="${x-14}" y="20" width="28" height="13" rx="4"/>`,c)).join(''),`0 0 ${a.length*46+8} 100`),jars=jar([27,'#4CA36B'],[73,'#C98B4B']);

const NAV=[['index.html','Home'],['station-1.html','1'],['station-2.html','2'],['station-3.html','3'],['station-4.html','4'],['games.html','Games'],['at-home.html','At home']];
const page=(file,title,desc,cls,main,extra='')=>wr(file,`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#2E0D0D">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400..700&family=Nunito+Sans:wght@400;700&display=swap">
<link rel="stylesheet" href="site.css">
</head>
<body class="${cls}">
<a class="skip" href="#main">Skip to content</a>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${grads}</defs>${extra}</svg>
<header class="head"><div class="in"><a class="brand" href="index.html">Mirror-Image Science</a><nav aria-label="Pages">${NAV.map(([h,n])=>`<a href="${h}"${/^\d$/.test(n)?` aria-label="Station ${n}"`:''}${h===file?' aria-current="page"':''}>${n}</a>`).join('')}</nav></div></header>
<main id="main">
${main}
</main>
<footer class="band"><div class="in stack"><p><b>Mirror-Image Science</b> is part of the <a href="${FAIR}">Loudonville PTA Science Fair</a>. The stations are run by Leo Wan and students from Biomedical Engineering at Rensselaer Polytechnic Institute.</p><p>This site has no logins, forms or ads, and it never asks for your name.</p></div></footer>
<script src="site.js"></script>
</body>
</html>
`);

const ST=[
 {n:1,t:'What is chirality?',s:'From flat paper to gloves',pic:pair(ART.glove()),q:'When is a mirror twin really different?',lede:'Look at something in a mirror. Sometimes the twin is just the same. Sometimes it never matches, however you turn it. Try some letters!',
  stage:`<div class="glass"><span id="ltA">F</span><i></i><span class="tw" id="ltB" aria-hidden="true">F</span></div><p class="say" id="ltT" role="status"></p><div class="row"><button class="btn" id="ltGo">Flip the paper over</button></div><div class="letters" id="letters" role="group" aria-label="Pick a letter"></div>`,
  acts:[[art('butterfly',mline([50,4,50,96])),'Paper butterfly','Fold a paper, cut out half a butterfly, and open it. The fold is a mirror line: both sides match.'],
   [lets,'Mirror lines','Stand a small mirror on a letter or a shape. Can you find a spot where the mirror finishes the picture?'],
   [art('glove'),'Glove challenge','Turn a left glove into a right glove. Spinning it won’t work. What will?']],
  ask:'How do you turn a left glove into a right one?',ans:'Pull it inside out! Turning it around never works, because a glove is <b>chiral</b> (say KY-rul). That means its mirror twin is a different shape. The word comes from the Greek word for hand.',
  ex:['Flat or not?','A paper letter F can match its mirror twin if you lift it off the table and flip it over. A glove has a front and a back, so flipping doesn’t help. Can you find another shape that is handed on the table, but not when you can pick it up?']},
 {n:2,t:'Chirality in real life',s:'Screws, bolts and handed tools',pic:pair(ART.screw()),q:'Why do screws go in when you turn them right?',lede:'A screw’s thread winds around like a spiral ramp. Its mirror twin winds the other way. Turn both screws and watch.',
  stage:`{{SCREWS}}<p class="say" id="scT" role="status"></p><div class="row"><button class="btn alt" id="scL">Turn left</button><button class="btn" id="scR">Turn right</button></div>`,
  acts:[[art('screw'),'Righty-tighty','Try to put a right-hand bolt into a left-hand nut. Then try the nut that fits.'],
   [art('scissors'),'Handed or not?','Sort the tray: screws, scissors, springs, spiral pasta, spoons and balls. Which ones have a different mirror twin?'],
   [art('pinwheel'),'Chirality hunt','Play the tablet game. Tap every handed thing you can find in each picture round. <a href="games.html#hunt">Play it here</a>.']],
  ask:'Which bike pedal is a lefty?',ans:'The left one! A bike’s left pedal has a left-hand thread, the mirror twin of an ordinary screw. That way, pedaling never unscrews it.',
  ex:['The curled-fingers test','Point your right thumb along a screw and curl your fingers. Follow the thread the way your fingers curl. If it climbs toward your thumb, the screw is right-handed. Test a spring, a jar lid and a piece of spiral pasta.']},
 {n:3,t:'Chirality in living things',s:'Shells, hearts and symmetry',pic:pair(ART.snail()),q:'Can a snail be left-handed?',lede:'Most snail shells coil to the right. A few coil to the left, and they are hard to spot. Can you find all three?',
  stage:`<div class="tray" id="tray" role="group" aria-label="Twelve shells"></div><p class="say" id="trT" role="status"></p><div class="row"><button class="btn" id="trN">New tray</button></div>`,
  acts:[[art('starfish',mline([50,6,50,96])),'Mirror lines in animals','A butterfly has one mirror line. How many can you find on a starfish?'],
   [shellSvg(1),'Find the lefty','Hold a shell with the pointy end up and the opening facing you. Opening on the left? You found a lefty!'],
   [heartQ,'Heart hunt','Where is your heart? Point to it, then check the answer below.']],
  ask:'Which side is your heart on?',ans:'A little to the left, for almost everyone. Animals can look the same on both sides on the outside but be handed on the inside: the heart, the gut and even DNA. About 1 person in 10,000 has a heart and other organs arranged like a mirror image.',pic2:heart+'<small>This person is facing you, so their left is on your right.</small>',
  ex:['A twisted ladder','DNA carries the instructions for living things. It looks like a ladder that twists to the right, just like an ordinary screw. Use the curled-fingers test from Station 2 on the DNA model. Which hand fits?']},
 {n:4,t:'Molecules and smell',s:'Spearmint or caraway?',pic:pair(molArt(['red','blue','yellow','white'])),q:'Can your nose tell two mirror twins apart?',lede:'These two molecules are both called carvone. They are made of the same atoms, joined in the same order. One is the mirror image of the other. Drag to turn them.',
  stage:`<canvas id="mol" tabindex="0" style="height:clamp(210px,30vw,330px);touch-action:pan-y;cursor:grab" aria-label="Two carvone molecules on either side of a mirror. Drag, or use the arrow keys, to turn them."></canvas><p style="text-align:center;margin:12px auto 0">Gold marks the carbon atom that makes carvone handed. Dark is carbon, white is hydrogen, red is oxygen.</p>`,
  acts:[[jars,'Sniff test','Two jars, two mirror twins. Which one smells like mint gum? Sniff only, no tasting. You can skip the smells and still earn your stamp.'],
   [svg(molArt(['red','blue','yellow','white'])),'Build the twin','Make a model molecule with four different colors. Then build its mirror twin. Can you stack them?'],
   [jar([27,'#8E6BBF'],[73,'#8E6BBF'],[119,'#8E6BBF']),'Odd one out','For grades 3–5: three jars, and two are the same. Which one is different?']],
  ask:'What did you smell?',ans:'One twin smells like <b>spearmint</b>. The other smells like <b>caraway</b>, the seeds in rye bread. The smell sensors in your nose are handed too, a bit like gloves, so each twin fits them differently.',
  ex:['Why it matters for medicine','Many parts of your body are handed, so the two mirror twins of a medicine can act differently. Chemists work hard to make just the twin they want. The 2026 Nobel Prize in Chemistry went to Henri Kagan and Kenso Soai for discovering how reactions can end up making just one of a molecule’s two mirror forms.'],
  after:`<div class="note">Want to try to stack the two carvones yourself? They are the last shape in <a href="games.html#match">Can you make them match?</a></div>`}
];

const screw=(x,id,flip)=>{let t='';for(let y=26;y<215;y+=11)t+=`M${x-18} ${y+(flip?-4:4)}L${x+18} ${y+(flip?4:-4)}`;const body=`M${x-14} 66H${x+14}V146L${x} 164L${x-14} 146Z`;
 return `<clipPath id="k${id}"><path id="cp${id}" d="M${x-18} 68H${x+18}V144L${x} 162L${x-18} 144Z"/></clipPath><g id="sh${id}"><path d="${body}" fill="${flip?'#C9D1D9':'#E0B44B'}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><rect x="${x-27}" y="50" width="54" height="17" rx="7" fill="${flip?'#C9D1D9':'#E0B44B'}" stroke="${INK}" stroke-width="2.5"/><path d="M${x-13} 58.500H${x+13}" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/></g><g clip-path="url(#k${id})"><path d="${t}" stroke="${INK}" stroke-width="6.500"/><path d="${t}" stroke="${flip?'#EEF2F5':'#F6D88A'}" stroke-width="3"/></g>`};
const screws=`<svg id="screws" viewBox="0 0 300 214" role="img" aria-label="An ordinary screw and its mirror twin, both halfway into a block of wood"><rect x="6" y="112" width="288" height="98" rx="10" fill="#D9A66C"/><path d="M14 138C80 128 120 150 190 138S270 132 286 140M14 172C70 162 140 184 200 170S270 166 286 174M14 198C90 190 150 204 286 196" fill="none" stroke="#C08A4E" stroke-width="2.500"/>${screw(80,'R')}${screw(220,'L',1)}<g font-family="Fredoka,ui-rounded,sans-serif" font-weight="600" font-size="14" fill="#2E0D0D" text-anchor="middle"><text x="80" y="12">Ordinary screw</text><text x="220" y="12">Mirror twin</text></g></svg>`;

for(const s of ST){const nx=ST[s.n];
 page(`station-${s.n}.html`,`Station ${s.n}: ${s.t}`,`${s.q} Station ${s.n} of Mirror-Image Science at the Loudonville PTA Science Fair.`,'s'+s.n,`
<section class="hero band"><div class="in"><div class="stack"><p class="kick">Station ${s.n}: ${s.t}</p><h1>${s.q}</h1><p>${s.lede}</p></div><div class="stage">${s.stage.replace('{{SCREWS}}',screws)}</div></div></section>
<section class="band"><div class="in"><h2>At the table</h2><div class="acts">${s.acts.map(([p,t,d])=>`<div class="act">${p}<div><h3>${t}</h3><p>${d}</p></div></div>`).join('')}</div></div></section>
<section class="band tint"><div class="in stack"><h2>Guess first, then look</h2><details><summary>${s.ask}</summary><div class="${s.pic2?'ansp':''}"><p>${s.ans}</p>${s.pic2?`<div>${s.pic2}</div>`:''}</div></details>${s.after||''}</div></section>
<section class="band expert"><div class="in stack"><h2>Expert Agent challenge</h2><h3>${s.ex[0]}</h3><p>${s.ex[1]}</p></div></section>
<section class="band next"><div class="in">${nx?`<a class="btn" href="station-${nx.n}.html">Next: Station ${nx.n}, ${nx.t}</a>`:'<a class="btn" href="games.html">Play the Mirror Agent games</a><a class="btn alt" href="at-home.html">Try it at home</a>'}</div></section>`,
 s.n===3?`<g id="shell">${shell}</g>`:'');
 if(s.n===4){const f=path.join(OUT,'station-4.html');fs.writeFileSync(f,fs.readFileSync(f,'utf8').replace('<script src="site.js">',`<script type="application/json" id="molData">${rd('carvone.json').trim()}</script>\n<script src="site.js">`))}
}

// hero: a pair of hands that can be stacked and flipped
const bare=ART.hand().replace(/<path d="M3[75][^>]*stroke="#b8805a"[^>]*\/>/g,''),lines=ART.hand().match(/<path d="M3[75][^>]*stroke="#b8805a"[^>]*\/>/g).join('');
const nail=(x,y,w,r,cx,cy)=>`<rect x="${x}" y="${y}" width="${w}" height="7" rx="2.6" transform="rotate(${r} ${cx} ${cy})"/>`;
const back=`<g fill="#FBE6D4" stroke="#b8805a" stroke-width="1">${nail(32.2,22,5.6,-8,35,56)}${nail(43.2,13,5.6,-2,46,55)}${nail(54.2,15,5.6,3,57,55)}${nail(64,25,5,10,66.5,55)}${nail(17.5,46,6,-42,20.5,58)}</g><path d="M34 51q2-2 4 0M44 50q2-2 4 0M55 50q2-2 4 0M64 52q2-2 3.500 0" fill="none" stroke="#b8805a" stroke-width="1.500" stroke-linecap="round"/>`;
const hands=`<svg id="hands" viewBox="0 0 250 104" role="img" aria-label="A left hand and a right hand, palms facing you, on either side of a mirror"><rect id="glass" x="120" y="2" width="10" height="100" rx="5" fill="url(#mirG)" style="transition:opacity .4s"/><g id="both"><g transform="translate(0 2)">${ART.hand()}</g><g id="right" style="transform:translate(150px,0)"><g transform="translate(0 2)"><g id="flip"><g transform="translate(100 0) scale(-1 1)">${bare}<g id="palm">${lines}</g><g id="back" style="display:none">${back}</g></g></g></g></g></g></svg>`;

page('index.html','Mirror-Image Science','Four hands-on science stations about mirror images and chirality at the Loudonville PTA Science Fair, March 3, 2027, with games and activities to try at home.','home',`
<section class="hero band"><div class="in"><div class="stack"><p class="kick">Fair night: Wednesday, March 3</p><h1>Mirror-Image Science</h1><p>Your hands are mirror twins. They look alike, but they never match. The same thing happens with screws, snail shells and even smells. Come find out why at four hands-on stations.</p></div>
<div class="stage">${hands}<div id="labels" style="display:grid;grid-template-columns:40% 40%;justify-content:space-between;text-align:center;font:600 17px/1.3 var(--round);transition:opacity .4s"><span>Left hand</span><span>Right hand</span></div><p class="say" id="handT" role="status"></p><div class="row"><button class="btn" id="handB">Stack them</button></div></div></div></section>
<section class="band facts"><div class="in"><div><b>When</b><p>Wednesday, March 3, 2027, 6:00 to 7:30 pm</p></div><div><b>Where</b><p>The school cafeteria, next to the gym and auditorium</p></div><div><b>How</b><p>Walk up in any order. Each station takes 3 to 5 minutes.</p></div><div><b>Your mission</b><p>Collect a stamp at all four stations to become a Mirror Agent.</p></div></div></section>
<section class="band"><div class="in"><h2>Four stations, from paper to molecules</h2><div class="tiles">${ST.map(s=>`<a class="tile s${s.n}" href="station-${s.n}.html"><span class="pic">${s.pic}</span><small>Station ${s.n}</small><h3>${s.t}</h3><p>${s.s}</p></a>`).join('')}</div></div></section>
<section class="band tint"><div class="in two"><div class="stack"><h2>Play the Mirror Agent games</h2><p><b>Can you make them match?</b> Turn a shape’s mirror twin and try to stack it. Some snap into place. Handed ones never do.</p><p><b>Chirality hunt.</b> Tap every handed thing, at home, in the toolbox, in nature and in molecules.</p><p><a class="btn" href="games.html">Play the games</a></p></div>
<div class="stack"><h2>Try it at home</h2><p>Make a paper butterfly, crack a mirror code, turn a glove around and go on a house hunt. You only need things you already have.</p><p><a class="btn" href="at-home.html">See the activities</a></p></div></div></section>
<section class="band expert"><div class="in stack"><h2>For grown-ups and teachers</h2><div class="two"><div class="stack"><div><h3>The science</h3><p>Chirality means handedness: an object and its mirror image that can’t be stacked to match. It shapes how living things are built, how we smell, and how medicines work.</p></div><div><h3>Links to class learning</h3><p>2D and 3D shapes (kindergarten math), lines of symmetry (grade 4 math), body structures and the senses (grade 4 science), and matter made of particles too small to see (grade 5 science).</p></div></div><div class="stack"><div><h3>The smell station</h3><p>Food-grade scents, diluted, in capped jars. It is sniff only, and there is a scent-free option for anyone who prefers it.</p></div><div><h3>More about the fair</h3><p>For registration, dates and project help, visit the <a href="${FAIR}" style="color:var(--gold)">Loudonville PTA Science Fair website</a>.</p></div></div></div></div></section>`);

const HA=[
 [art('butterfly',mline([50,4,50,96])),'Paper butterfly','Paper, safety scissors, crayons',['Fold a sheet of paper in half.','Draw half a butterfly along the fold, then cut it out.','Open it up. Color one side, then color the other side to match.'],'The fold is a mirror line.'],
 [art('glove'),'The glove trick','One glove',['Put a left glove on your left hand.','Try to wear it on your right hand with the thumb in the thumb hole and the palm on your palm.','Now pull the glove inside out and try again.'],'Inside out, a left glove becomes a right glove.'],
 [lets,'Mirror code','Paper, a pencil, a mirror',['Write a secret word backward, with each letter backward too.','Hold it up to a mirror to read it.','Look for a word that reads the same in the mirror, such as MOM or WOW.'],'Letters with a mirror line down the middle don’t change.'],
 [art('screw'),'House hunt','Your eyes and a grown-up’s OK',['Find five things that come in a left and a right, or that twist one way.','Good places to look: shoes, jar lids, screws, springs, scissors and spiral pasta.','Find five things that are the same as their mirror twin, such as a plain spoon.'],'If the mirror twin could never match, it is handed.'],
 [jars,'Kitchen sniff test','A grown-up, spearmint gum or leaves, caraway seeds or rye bread with seeds',['Ask a grown-up to help. Skip this one if anyone is allergic or bothered by smells.','Close your eyes and sniff each one.','Can you tell which is which?'],'Much of the smell of each comes from one of the two mirror twins of carvone.']];
page('at-home.html','Try it at home','Five easy activities about mirror images and handedness, using things you already have at home.','s1',`
<section class="hero band"><div class="in"><div class="stack"><h1>Try it at home</h1><p>Five easy ways to keep exploring mirror twins. Work with a grown-up if you are using scissors.</p></div><div class="stage">${pair(ART.butterfly())}</div></div></section>
<section class="band"><div class="in">${HA.map(([p,t,need,steps,why])=>`<div class="home-act">${p}<div><h2>${t}</h2><p><b>You need:</b> ${need}</p><ol>${steps.map(x=>`<li>${x}</li>`).join('')}</ol><p><b>The idea:</b> ${why}</p></div></div>`).join('')}</div></section>
<section class="band next"><div class="in"><a class="btn" href="games.html">Play the Mirror Agent games</a></div></section>`);

page('404.html','Page not found','This page does not exist.','home',`<section class="hero band"><div class="in"><div class="stack"><h1>This page went through the mirror</h1><p>We can’t find it on this side. Try the home page.</p><p><a class="btn" href="./">Go home</a></p></div><div class="stage">${pair(ART.hand())}</div></div></section>`);

// games: same page as before, plus a link back, links straight to a game, and offline support
const once=(s,a,b)=>{if(s.split(a).length!==2)throw Error('expected exactly once: '+a);return s.replace(a,()=>b)};
let g=games.replace(/<meta name="claude:search"[^>]*>\n?/,'');
g=once(g,'New player: clear the stars</button>\n','New player: clear the stars</button>\n  <a class="link" href="index.html" style="color:inherit;text-decoration:none;display:inline-flex;align-items:center">Back to the station pages</a>\n');
g=once(g,':start(window.claude?.hot?.data??{});',":start(window.claude?.hot?.data??{view:location.hash.slice(1)});\nif('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});");
wr('games.html',g);
wr('icon.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs>${grads}</defs><rect width="100" height="100" rx="22" fill="#991B1B"/><rect x="46" y="12" width="8" height="76" rx="4" fill="#F1C232"/><path d="M38 24V76L14 76Z" fill="#fff"/><path d="M62 24V76L86 76Z" fill="#F7B9B2"/></svg>`);
for(const f of ['site.css','site.js'])fs.copyFileSync(path.join(__dirname,f),path.join(OUT,f));
wr('.nojekyll','');

// offline copy: every page is saved on the first visit; a changed site gets a new cache name
const files=fs.readdirSync(OUT).filter(f=>!/^\.|^sw\.js$|^404/.test(f)).sort(),h=crypto.createHash('sha1');files.forEach(f=>h.update(fs.readFileSync(path.join(OUT,f))));
wr('sw.js',`const V='mis-${h.digest('hex').slice(0,10)}',F=${JSON.stringify(['./',...files])};
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mis-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 const own=u.origin===location.origin,font=/^fonts\\.(googleapis|gstatic)\\.com$/.test(u.hostname);if(!own&&!font)return;
 e.respondWith(caches.match(r,{ignoreSearch:own}).then(m=>m||fetch(r).then(x=>{if(font&&(x.ok||x.type==='opaque')){const c=x.clone();e.waitUntil(caches.open('mis-fonts').then(k=>k.put(r,c)))}return x})))});
`.replace("n.startsWith('mis-')&&n!==V","n.startsWith('mis-')&&n!=='mis-fonts'&&n!==V"));
console.log('Built',files.length,'files:',files.join(', '));
