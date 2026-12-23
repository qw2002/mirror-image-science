// Interactive pieces. Each block runs only on the page that has its elements.
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});

// Home: try to stack two hands
if($('#hands')){let step=0;const b=$('#handB'),t=$('#handT'),L=$('#labels'),
 S=[['Stack them','Your left hand and right hand, palms facing you. Can you stack one on the other so they match?',150,1],
    ['Flip one over','Stacked! But look at the thumbs. They stick out on opposite sides. No match.',12,1],
    ['Start again','Now the thumbs line up, but one hand shows its palm and the other shows its back. Still no match! Your hands are chiral (say KY-rul).',12,-1]];
 const draw=()=>{const[n,m,x,f]=S[step];b.textContent=n;t.textContent=m;$('#right').style.transform=`translate(${x}px,${step?-3:0}px)`;$('#right').style.opacity=step?.86:1;
  $('#flip').style.transform=f<0?'translateX(100px) scaleX(-1)':'translateX(0) scaleX(1)';$('#both').style.transform=`translate(${step?69:0}px,0)`;L.style.opacity=step?0:1;$('#glass').style.opacity=step?0:1;
  setTimeout(()=>{$('#palm').style.display=S[step][3]<0?'none':'';$('#back').style.display=S[step][3]<0?'':'none'},step===1||matchMedia('(prefers-reduced-motion:reduce)').matches?0:400)};
 b.onclick=()=>{step=(step+1)%3;draw()};draw()}

// Station 1: letters in the mirror
if($('#letters')){const same='AHIMOTUVWXY',turn='BCDEK',box=$('#letters'),A=$('#ltA'),B=$('#ltB'),t=$('#ltT'),b=$('#ltGo');let c='A',on=0;
 box.innerHTML=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(x=>`<button aria-pressed="false" aria-label="Letter ${x}">${x}</button>`).join('');
 const kind=()=>same.includes(c)?0:turn.includes(c)?1:2;
 const set=x=>{c=x;on=0;A.textContent=B.textContent=c;B.className='tw';B.style.transform='';for(const k of box.children)k.setAttribute('aria-pressed',String(k.textContent===c));
  const k=kind();b.hidden=!k;b.textContent=k===1?'Turn it upside down':'Flip the paper over';
  t.textContent=k===0?`${c} looks the same in the mirror. It has a mirror line down the middle.`:k===1?`The mirror twin of ${c} looks backward. Can you turn it to match?`:`${c} switches! However you turn the twin on the table, it stays backward.`};
 box.onclick=e=>{const k=e.target.closest('button');if(k)set(k.textContent)};
 b.onclick=()=>{on=!on;B.classList.add('go');const k=kind();
  B.style.transform=on?(k===1?'scaleX(-1) rotate(180deg)':'scaleX(1)'):'';
  b.textContent=on?'Do it again':k===1?'Turn it upside down':'Flip the paper over';
  t.textContent=on?(k===1?`Match! ${c} has a mirror line going across, so half a turn does the trick.`:`Match! A paper letter can flip over. A glove or a shoe can’t do that trick, so it stays handed.`):(k===1?`The mirror twin of ${c} looks backward. Can you turn it to match?`:`${c} switches! However you turn the twin on the table, it stays backward.`)};
 set('F')}

// Station 2: turn a screw and its mirror twin the same way
if($('#screws')){let n=0;const P=11,t=$('#scT'),r=$('#scR'),l=$('#scL');
 const draw=()=>{const d=n*P;$('#shR').setAttribute('transform',`translate(0 ${d})`);$('#shL').setAttribute('transform',`translate(0 ${-d})`);
  $('#cpR').setAttribute('transform',`translate(0 ${d})`);$('#cpL').setAttribute('transform',`translate(0 ${-d})`);r.disabled=n>=3;l.disabled=n<=-3;
  t.textContent=n===0?'Both screws start halfway in. Turn them both the same way. What happens?':n>0?'Turning right: the ordinary screw goes in, and its mirror twin comes out!':'Turning left: the ordinary screw comes out, and its mirror twin goes in!'};
 r.onclick=()=>{n++;draw()};l.onclick=()=>{n--;draw()};draw()}

// Station 3: find the left-coiling shells
if($('#tray')){const T=$('#tray'),t=$('#trT'),shell=$('#shell').innerHTML,cols=['#E9A15B','#D98C6A','#E8C27A','#C99A7B'];let found=0;
 const start=()=>{found=0;const a=Array.from({length:12},(_,i)=>i<3);for(let i=11;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  T.innerHTML=a.map((lefty,i)=>`<button data-l="${lefty?1:0}" aria-label="Shell ${i+1}"><svg viewBox="0 0 100 100" aria-hidden="true" style="color:${cols[Math.floor(Math.random()*4)]}"><g transform="rotate(${Math.round(Math.random()*36-18)} 50 50)${lefty?' translate(100 0) scale(-1 1)':''}">${shell}</g></svg></button>`).join('');
  t.textContent='Three lefties are hiding here. Look at the opening: on a lefty, it is on the left side.'};
 T.onclick=e=>{const b=e.target.closest('button');if(!b||b.className)return;const n=[...T.children].indexOf(b)+1;
  if(b.dataset.l==='1'){b.className='yes';b.setAttribute('aria-label',`Shell ${n}: lefty`);found++;t.textContent=found<3?`You found a lefty! ${3-found} to go.`:'You found all three lefties. Sharp eyes, Agent!'}
  else{b.className='no';b.setAttribute('aria-label',`Shell ${n}: righty`);t.textContent='That one is a righty. Its opening is on the right side.'}};
 $('#trN').onclick=start;start()}

// Station 4: the two carvone twins, turned together
if($('#mol')){const M=JSON.parse($('#molData').textContent),cv=$('#mol'),x=cv.getContext('2d'),C={C:'#474747',H:'#f2f2f2',O:'#D64541'},R={C:.36,H:.22,O:.36};
 let W=0,H=0,a=.5,b=-.35,drag=null,auto=!matchMedia('(prefers-reduced-motion:reduce)').matches,raf=0;
 const mix=(h,k)=>'#'+[1,3,5].map(i=>{const v=parseInt(h.substr(i,2),16);return Math.round(k>0?v+(255-v)*k:v*(1+k)).toString(16).padStart(2,'0')}).join('');
 const rot=([p,q,r])=>{const ca=Math.cos(a),sa=Math.sin(a),X=p*ca+r*sa,Z=r*ca-p*sa,cb=Math.cos(b),sb=Math.sin(b);return[X,q*cb-Z*sb,q*sb+Z*cb]};
 const one=(cx,m,sc)=>{const P=M.atoms.map(t=>{const v=rot(t.p),s=9/(9-v[2]);return[cx+m*v[0]*sc*s,H/2-v[1]*sc*s,v[2],s]});
  const items=[...M.atoms.map((t,i)=>({z:P[i][2],i})),...M.bonds.map(e=>({z:(P[e[0]][2]+P[e[1]][2])/2-.05,e}))].sort((p,q)=>p.z-q.z);
  for(const it of items){if(it.e){const[p,q,o]=it.e,A=P[p],B=P[q],L=Math.hypot(B[0]-A[0],B[1]-A[1])||1,ox=-(B[1]-A[1])/L,oy=(B[0]-A[0])/L;
    for(const k of o===2?[-1,1]:[0]){const w=sc*(o===2?.1:.15);for(const[c,ww]of[['#3a3a3a',w+2.5],['#aab3bb',w]]){x.strokeStyle=c;x.lineWidth=ww;x.beginPath();x.moveTo(A[0]+ox*k*sc*.09,A[1]+oy*k*sc*.09);x.lineTo(B[0]+ox*k*sc*.09,B[1]+oy*k*sc*.09);x.stroke()}}}
   else{const t=M.atoms[it.i],[X,Y,,s]=P[it.i],r=R[t.el]*sc*s*.8,c=it.i===M.stereocenter?'#F1C232':C[t.el],g=x.createRadialGradient(X-r*.35,Y-r*.4,r*.1,X,Y,r);
    g.addColorStop(0,mix(c,.65));g.addColorStop(.55,c);g.addColorStop(1,mix(c,-.35));x.fillStyle=g;x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.lineWidth=1.3;x.strokeStyle='#1e1e1ea6';x.stroke()}}};
 const draw=()=>{raf=0;if(!W)return;x.clearRect(0,0,W,H);const sc=Math.min(W/4/2.9,H/2/2.5);one(W/4,1,sc);one(W*3/4,-1,sc);
  const g=x.createLinearGradient(W/2-5,0,W/2+5,0);g.addColorStop(0,'#a87b06');g.addColorStop(.5,'#f8e08e');g.addColorStop(1,'#a87b06');x.fillStyle=g;x.fillRect(W/2-5,0,10,H);
  if(auto&&!document.hidden){a+=.006;kick()}};
 const kick=()=>{if(!raf)raf=requestAnimationFrame(draw)};
 const ro=new ResizeObserver(()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2.5);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);kick()});ro.observe(cv);
 document.addEventListener('visibilitychange',kick);
 cv.onpointerdown=e=>{auto=false;drag=[e.clientX,e.clientY,e.offsetX>W/2?-1:1];cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{if(!drag)return;a+=drag[2]*(e.clientX-drag[0])*.011;b+=(e.clientY-drag[1])*.011;drag[0]=e.clientX;drag[1]=e.clientY;kick()};
 cv.onpointerup=cv.onpointercancel=()=>{drag=null};
 cv.onkeydown=e=>{const k={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,-.2],ArrowDown:[0,.2]}[e.key];if(k){e.preventDefault();auto=false;a+=k[0];b+=k[1];kick()}}}
}
