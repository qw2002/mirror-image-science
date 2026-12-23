// ===== PICTURES (100 x 100 SVG drawings) =====
const INK='#2b2b2b';
const sil=(s,f,w=5)=>`<g fill="${INK}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round">${s}</g><g fill="${f}">${s}</g>`;
const ln=(d,w=2.5,c=INK,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
const pa=(d,f,x='')=>`<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"${x}/>`;
// a coil seen from the side, split into front and back runs; front runs slope up to the right (right-handed)
function coil(turns,amp,y0,y1,ph){const F=[],B=[];let run=[],fr=null,prev=null;const n=Math.round(turns*48);
 for(let i=0;i<=n;i++){const t=turns*2*Math.PI*i/n+ph,p=(50+amp*Math.sin(t)).toFixed(1)+' '+(y0+(y1-y0)*i/n).toFixed(1),on=Math.cos(t)>0;
  if(on!==fr){if(run.length>1)(fr?F:B).push(run);run=prev?[prev]:[];fr=on}run.push(p);prev=p}
 if(run.length>1)(fr?F:B).push(run);const d=a=>a.map(r=>'M'+r.join('L')).join('');return{f:d(F),b:d(B)}}
const ART={
 glove:()=>sil('<rect x="31" y="22" width="10" height="34" rx="5"/><rect x="41.5" y="13" width="10" height="42" rx="5"/><rect x="52" y="16" width="10" height="40" rx="5"/><rect x="62" y="26" width="9" height="30" rx="4.5"/><rect x="17" y="48" width="11" height="28" rx="5.5" transform="rotate(-35 22.5 62)"/><rect x="30" y="44" width="41" height="38" rx="10"/>','#3B82C4')
  +sil('<rect x="27" y="76" width="47" height="18" rx="5"/>','#fff')+ln('M31 82.5H70M31 88H70',2.4,'#3B82C4')+ln('M43 50v13M51.5 48v15M60 50v13',1.6,'#1d5a94',' stroke-dasharray="2 3"'),
 shoe:()=>sil('<path d="M42 7C30 7 25 17 26 30C27 42 33 50 34 60C35 72 34 88 48 92C62 95 67 86 66 72C65 60 70 50 72 38C74 24 68 14 58 10C52 8 47 7 42 7Z"/>','#D64541')
  +pa('M31 24C34 15 43 12 52 12C61 12 67 18 69 27C59 22 41 21 31 24Z','#fff')+`<ellipse cx="50" cy="74" rx="9" ry="13" fill="#5b1c1c" stroke="${INK}" stroke-width="2.5"/>`+ln('M42 32L58 42M58 32L42 42M42 44L58 54M58 44L42 54',2.6,'#fff'),
 scissors:()=>sil('<path d="M45.5 56.2L27 8Q44 26 54.5 51.8Z"/>','#C9D1D9')
  +sil('<path d="M47.1 55.9L52.9 52.1L64.9 70.1L59.1 73.9Z"/><path fill-rule="evenodd" d="M53 82a16 11 0 1 0 32 0a16 11 0 1 0-32 0ZM59 82a10 6 0 1 0 20 0a10 6 0 1 0-20 0Z"/>','#E8873A')
  +sil('<path d="M54.5 56.2L73 8Q56 26 45.5 51.8Z"/>','#DDE3E8')
  +sil('<path d="M47.1 52L52.9 56L40.9 73L35.1 69Z"/><path fill-rule="evenodd" d="M22 80a11 11 0 1 0 22 0a11 11 0 1 0-22 0ZM27 80a6 6 0 1 0 12 0a6 6 0 1 0-12 0Z"/>','#E8873A')
  +`<circle cx="50" cy="54" r="3.6" fill="#fff" stroke="${INK}" stroke-width="2.2"/>`,
 spoon:()=>sil('<ellipse cx="50" cy="28" rx="16" ry="22"/><rect x="45.5" y="44" width="9" height="50" rx="4.5"/>','#C9D1D9')+'<ellipse cx="50" cy="29" rx="10" ry="15" fill="#e9eef3"/>',
 ball:()=>sil('<circle cx="50" cy="52" r="38"/>','#fff')+pa('M50 14C30 32 30 72 50 90C41 70 41 34 50 14Z','#D64541')+pa('M50 14C70 32 70 72 50 90C59 70 59 34 50 14Z','#D64541')+pa('M50 14C41 34 41 70 50 90C59 70 59 34 50 14Z','#3B82C4')+`<circle cx="50" cy="15" r="4.5" fill="#F1C232" stroke="${INK}" stroke-width="2.2"/>`,
 fork:()=>sil('<rect x="35" y="8" width="5" height="30" rx="2.5"/><rect x="43.3" y="8" width="5" height="30" rx="2.5"/><rect x="51.7" y="8" width="5" height="30" rx="2.5"/><rect x="60" y="8" width="5" height="30" rx="2.5"/><path d="M35 30H65V36C65 44 58 48 54.5 50V90A4.5 4.5 0 0 1 45.5 90V50C42 48 35 44 35 36Z"/>','#C9D1D9'),
 sock:()=>sil('<path d="M30 6H58V50C58 55 61 58 66 59L80 62C93 65 94 88 80 90H46C30 90 25 78 28 64C29 58 30 54 30 48Z"/>','#4CA36B')
  +'<path d="M31 11H57V15H31ZM31 19H57V23H31Z" fill="#fff"/>'+pa('M77 61.5C91 64 95 86 80 89.5C84 80 83 68 77 61.5Z','#a6dcb8')+pa('M28.8 63C27 77 33 89 46 90C40 84 36 76 36 65Z','#a6dcb8'),
 mug:()=>ln('M37 20C33 14 41 10 37 4M49 20C45 14 53 10 49 4',2.2,'#8a8a8a')+sil('<path d="M66 38C86 38 88 74 66 74V64C77 64 77 48 66 48Z"/><rect x="22" y="26" width="46" height="62" rx="8"/>','#F1C232')
  +'<path d="M45 66C35 58 35 48 41 47C44 46.5 45 49 45 50.5C45 49 46 46.5 49 47C55 48 55 58 45 66Z" fill="#D64541"/>',
 screw:()=>{let t='';for(let y=30;y<=78;y+=8)t+=`M37 ${y+4}L63 ${y-4}`;
  return sil('<path d="M41 22H59V80L50 96L41 80Z"/>','#E0B44B')+ln(t,6.5)+ln(t,3,'#E0B44B')+sil('<rect x="28" y="8" width="44" height="15" rx="6"/>','#E0B44B')+ln('M39 15.5H61',3)},
 spring:()=>{const c=coil(4.5,24,90,12,0);return ln(c.b,7.5)+ln(c.b,4,'#8b97a3')+ln(c.f,7.5)+ln(c.f,4,'#d8dee4')},
 die:()=>{const pip=(m,u,v,r,c)=>`<ellipse cx="${u}" cy="${v}" rx="${r}" ry="${r}" fill="${c}" transform="matrix(${m})"/>`,L='34 18 0 42 16 28',Rt='34 -18 0 42 50 46',T='34 -18 34 18 16 28';
  return `<g stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"><path d="M50 10L84 28L50 46L16 28Z" fill="#fff"/><path d="M16 28L50 46V88L16 70Z" fill="#ececec"/><path d="M50 46L84 28V70L50 88Z" fill="#d6d6d6"/></g>`
   +pip(T,.5,.5,.13,'#D64541')+pip(L,.28,.28,.1,INK)+pip(L,.72,.72,.1,INK)+pip(Rt,.25,.25,.09,INK)+pip(Rt,.5,.5,.09,INK)+pip(Rt,.75,.75,.09,INK)},
 pinwheel:()=>sil('<rect x="47.5" y="40" width="5" height="56" rx="2.5"/>','#A0703D')+['#D64541','#F1C232','#3B82C4','#4CA36B'].map((c,k)=>pa('M50 40L50 6C62 6 72 14 74 26Z',c,` transform="rotate(${k*90} 50 40)"`)).join('')+`<circle cx="50" cy="40" r="4.5" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`,
 ladder:()=>sil('<rect x="25" y="5" width="9" height="90" rx="3"/><rect x="66" y="5" width="9" height="90" rx="3"/>'+[17,33,49,65,81].map(y=>`<rect x="30" y="${y}" width="40" height="6" rx="2"/>`).join(''),'#C08A4E'),
 bucket:()=>ln('M24 38C24 4 76 4 76 38',3)+sil('<path d="M20 36H80L72 92H28Z"/>','#3B82C4')+'<path d="M22.6 54H77.4L76.3 62H23.7Z" fill="#F1C232"/>'+sil('<ellipse cx="50" cy="36" rx="30" ry="7"/>','#2a6aa6'),
 kite:()=>ln('M50 80V98',2.5)+`<g stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"><path d="M50 6L20 38H50Z" fill="#D64541"/><path d="M50 6L80 38H50Z" fill="#D64541"/><path d="M20 38L50 80V38Z" fill="#F1C232"/><path d="M80 38L50 80V38Z" fill="#F1C232"/><path d="M43 84L50 88L57 84V92L50 88L43 92Z" fill="#3B82C4"/></g>`,
 hammer:()=>sil('<rect x="45" y="26" width="10" height="68" rx="4"/>','#C08A4E')+sil('<rect x="44" y="70" width="12" height="24" rx="4"/>','#D64541')+sil('<path d="M18 12H52V32H18Z"/><path d="M50 12H62C75 12 84 20 87 33C79 27 70 25 62 30L50 32Z"/>','#9AA3AD'),
 snail:()=>{let d='';for(let i=0;i<=60;i++){const th=i/60*3.6*Math.PI,r=2+21*i/60;d+=(i?'L':'M')+(44+r*Math.cos(th)).toFixed(1)+' '+(50-r*Math.sin(th)).toFixed(1)}
  return sil('<path d="M8 86C8 76 28 74 56 76H72C78 64 84 56 89 58C94 60 93 72 89 80C87 86 81 89 72 89H13C10 89 8 88 8 86Z"/>','#CDB592')+ln('M84 60L80 44M89 60L93 46',2.5)
   +`<circle cx="80" cy="43" r="3.5" fill="${INK}"/><circle cx="93" cy="45" r="3.5" fill="${INK}"/>`+sil('<circle cx="44" cy="50" r="27"/>','#E8873A')+ln(d,3,'#9b4d16')},
 hand:()=>sil('<rect x="30" y="20" width="10" height="36" rx="5" transform="rotate(-8 35 56)"/><rect x="41" y="11" width="10" height="44" rx="5" transform="rotate(-2 46 55)"/><rect x="52" y="13" width="10" height="42" rx="5" transform="rotate(3 57 55)"/><rect x="62" y="23" width="9" height="32" rx="4.5" transform="rotate(10 66.5 55)"/><rect x="15" y="44" width="11" height="28" rx="5.5" transform="rotate(-42 20.5 58)"/><rect x="29" y="44" width="42" height="36" rx="12"/><rect x="36" y="72" width="29" height="24" rx="5"/>','#F2C29B')
  +ln('M37 63C45 67 54 67 61 62',1.6,'#b8805a')+ln('M35 53C41 57 47 58 53 57',1.4,'#b8805a'),
 dna:()=>{const a=coil(2.2,20,92,8,0),b=coil(2.2,20,92,8,Math.PI),cols=['#F1C232','#4CA36B','#E8873A','#8E6BBF'];let r='';
  for(let k=1;k<14;k++){const t=2.2*2*Math.PI*k/14,y=(92-84*k/14).toFixed(1),x=20*Math.sin(t);if(Math.abs(x)>3)r+=ln(`M${(50+x).toFixed(1)} ${y}L${(50-x).toFixed(1)} ${y}`,3.5,cols[k%4])}
  return ln(a.b,6.5)+ln(a.b,3.5,'#86afd9')+ln(b.b,6.5)+ln(b.b,3.5,'#e79a96')+r+ln(a.f,6.5)+ln(a.f,3.5,'#3B82C4')+ln(b.f,6.5)+ln(b.f,3.5,'#D64541')},
 crab:()=>ln('M30 66L16 74L12 86M32 70L22 80L20 92M68 66L84 74L88 86M66 70L78 80L80 92',3)+ln('M42 48L40 34M58 48L60 34',2.5)
  +`<circle cx="40" cy="32" r="4" fill="${INK}"/><circle cx="60" cy="32" r="4" fill="${INK}"/>`
  +sil('<rect x="16" y="44" width="6" height="16" rx="3" transform="rotate(40 19 52)"/><path d="M19 46C12 44 9 37 12 32C15 36 18 38 22 38C20 34 19 31 21 28C26 32 26 40 23 45Z"/>','#E8673A')
  +sil('<rect x="74" y="40" width="8" height="18" rx="4" transform="rotate(-35 78 49)"/><path d="M78 42C70 30 74 12 90 10C96 10 99 14 98 18C92 16 86 18 84 24C90 22 96 24 97 30C92 38 86 42 78 42Z"/>','#F6E7C1')
  +sil('<ellipse cx="50" cy="60" rx="26" ry="15"/>','#E8673A'),
 starfish:()=>{let d='';for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2?18:44;d+=(k?'L':'M')+(50+r*Math.cos(a)).toFixed(1)+' '+(54+r*Math.sin(a)).toFixed(1)}
  let dots='<circle cx="50" cy="54" r="4"/>';for(let k=0;k<5;k++){const a=-Math.PI/2+k*2*Math.PI/5;dots+=`<circle cx="${(50+26*Math.cos(a)).toFixed(1)}" cy="${(54+26*Math.sin(a)).toFixed(1)}" r="3"/>`}
  return sil(`<path d="${d}Z"/>`,'#E8873A',7)+`<g fill="#f7c58a">${dots}</g>`},
 apple:()=>sil('<rect x="47.5" y="10" width="5" height="22" rx="2.5"/>','#7a4a21')+sil('<path d="M50 30C42 22 20 22 17 44C14 66 30 90 50 86C70 90 86 66 83 44C80 22 58 22 50 30Z"/>','#D64541'),
 butterfly:()=>{const g=`<g stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"><path d="M47 42C36 14 12 8 9 24C6 40 24 50 47 50Z" fill="#8E6BBF"/><path d="M47 52C30 52 15 62 19 77C23 90 40 82 47 62Z" fill="#F29AB6"/><circle cx="24" cy="28" r="5" fill="#F1C232"/><circle cx="30" cy="70" r="4" fill="#F1C232"/></g>`;
  return ln('M48 32C46 22 42 16 36 13M52 32C54 22 58 16 64 13',2.5)+g+`<g transform="translate(100 0) scale(-1 1)">${g}</g>`+sil('<ellipse cx="50" cy="52" rx="4.5" ry="24"/>','#4a3b33')},
 flower:()=>{let p='';for(let k=0;k<6;k++)p+=`<ellipse cx="50" cy="22" rx="9" ry="14" transform="rotate(${k*60} 50 38)"/>`;
  return sil('<rect x="47.5" y="46" width="5" height="50" rx="2.5"/><path d="M50 78C40 66 28 66 22 72C30 80 42 82 50 78Z"/><path d="M50 78C60 66 72 66 78 72C70 80 58 82 50 78Z"/>','#4CA36B')+sil(p,'#F29AB6')+sil('<circle cx="50" cy="38" r="9"/>','#F1C232')}
};
// a carbon with four balls: [top, front, back left, back right], seen a little from above
function molArt(cols){const c=Math.cos(20*D2R),s=Math.sin(20*D2R),r=Math.sqrt(2/3),dirs=[[0,1,0],[0,-1/3,Math.sqrt(8)/3],[-r,-1/3,-Math.sqrt(2)/3],[r,-1/3,-Math.sqrt(2)/3]];
 const P=dirs.map(([x,y,z],i)=>{const zz=y*s+z*c;return{x:50+31*x,y:54-31*(y*c-z*s),z:zz,r:+(10.5*(1+.2*zz)).toFixed(1),col:cols[i]}});   // nearer balls drawn bigger
 let o=P.map(p=>{const d=`M50 54L${p.x.toFixed(1)} ${p.y.toFixed(1)}`;return ln(d,7.5)+ln(d,4,'#aab3bb')}).join('');
 P.push({x:50,y:54,z:0,r:12,col:'dark'});P.sort((a,b)=>a.z-b.z);
 return o+P.map(p=>`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.r}" fill="url(#mg-${p.col})" stroke="${INK}" stroke-width="2"/>`).join('')}
const art=it=>it.mol?molArt(it.mol):ART[it.id]();
const svgOf=(inner,flip)=>`<svg viewBox="0 0 100 100" aria-hidden="true">${flip?`<g transform="translate(100 0) scale(-1 1)">${inner}</g>`:inner}</svg>`;
const mline=L=>`<line x1="${L[0]}" y1="${L[1]}" x2="${L[2]}" y2="${L[3]}" stroke="#C8960C" stroke-width="3.5" stroke-dasharray="7 5" stroke-linecap="round"/>`;

const SAME='Two matching halves, so it is the same as its mirror twin.';
const ROUNDS=[
 {name:'At home',items:[
  {id:'glove',name:'Glove',ch:1,why:'A left glove and a right glove are mirror twins. Turn them any way you like: they never stack.'},
  {id:'shoe',name:'Shoe',ch:1,why:'The mirror twin of a right shoe is a left shoe. That is why shoes come in pairs.'},
  {id:'scissors',name:'Scissors',ch:1,why:'Scissors are handed. Lefty scissors are the mirror twin of righty scissors.'},
  {id:'spoon',name:'Spoon',ch:0,k:'line',L:[50,3,50,97],why:'The gold line splits it into two matching halves, so a spoon is the same as its mirror twin.'},
  {id:'ball',name:'Ball',ch:0,k:'line',L:[50,8,50,96],why:'A ball looks just the same in a mirror.'},
  {id:'fork',name:'Fork',ch:0,k:'line',L:[50,3,50,97],why:SAME},
  {id:'sock',name:'Sock',ch:0,k:'flip',why:'Tricky! A plain sock fits either foot. Flip it over and it lies right on top of its mirror twin.'},
  {id:'mug',name:'Mug',ch:0,k:'turn',why:'Tricky! Turn the mug around and you get its mirror twin. Same mug.'}]},
 {name:'Toolbox and toy box',items:[
  {id:'screw',name:'Screw',ch:1,why:'The thread winds one way. In its mirror twin it winds the other way.'},
  {id:'spring',name:'Spring',ch:1,why:'A spring winds one way, like a screw. Its mirror twin winds the other way.'},
  {id:'die',name:'Die',ch:1,why:'Tricky! The 1, 2 and 3 go around the corner one way. In the mirror twin they go around the other way.'},
  {id:'pinwheel',name:'Pinwheel',ch:1,why:'All the blades curl the same way. Its mirror twin curls the other way and spins the other way.'},
  {id:'ladder',name:'Ladder',ch:0,k:'line',L:[50,2,50,98],why:SAME},
  {id:'bucket',name:'Bucket',ch:0,k:'line',L:[50,4,50,96],why:SAME},
  {id:'kite',name:'Kite',ch:0,k:'line',L:[50,2,50,99],why:'The gold line splits it into two matching halves.'},
  {id:'hammer',name:'Hammer',ch:0,k:'turn',why:'Tricky! Turn the hammer around and you get its mirror twin.'}]},
 {name:'Nature',items:[
  {id:'snail',name:'Snail',ch:1,why:'A snail shell winds one way. Most snails wind to the right.'},
  {id:'hand',name:'Hand',ch:1,why:'Your hands are the most famous mirror twins of all. The word chiral comes from the Greek word for hand.'},
  {id:'dna',name:'DNA',ch:1,why:'DNA is a twisted ladder. It almost always twists to the right, never the mirror way.'},
  {id:'crab',name:'Fiddler crab',ch:1,why:'A fiddler crab has one giant claw. Some are lefties and some are righties.'},
  {id:'starfish',name:'Starfish',ch:0,k:'line',L:[50,6,50,96],why:'A starfish has five mirror lines. Here is one of them.'},
  {id:'apple',name:'Apple',ch:0,k:'line',L:[50,4,50,96],why:SAME},
  {id:'butterfly',name:'Butterfly',ch:0,k:'line',L:[50,4,50,96],why:'The left wings are mirror twins of the right wings, so the whole butterfly matches its twin.'},
  {id:'flower',name:'Flower',ch:0,k:'line',L:[50,4,50,98],why:'This flower has a mirror line. Lots of flowers do.'}]},
 {name:'Molecules',mol:1,items:[
  {id:'m1',name:'Molecule A',mol:['red','blue','yellow','white'],ch:1},
  {id:'m2',name:'Molecule B',mol:['blue','yellow','red','red'],ch:0,k:'line',L:[50,4,50,96]},
  {id:'m3',name:'Molecule C',mol:['green','red','blue','yellow'],ch:1},
  {id:'m4',name:'Molecule D',mol:['white','blue','blue','blue'],ch:0,k:'line',L:[50,4,50,96]},
  {id:'m5',name:'Molecule E',mol:['yellow','green','white','blue'],ch:1},
  {id:'m6',name:'Molecule F',mol:['red','green','white','white'],ch:0,k:'line',L:[50,4,50,96]}]}
];
ROUNDS[3].items.forEach(it=>{it.why=it.ch?'Four different colors around the middle carbon, so it is handed. Its mirror twin can never stack on it.'
 :(new Set(it.mol).size===2?'Three balls are the same color, so it has a mirror line and matches its twin.':'Two balls are the same color, so it has a mirror line and matches its twin.')});
