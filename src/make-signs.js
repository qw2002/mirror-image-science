// Makes the printable table signs, one letter page per station, with QR codes.
// Usage: node make-signs.js https://ACCOUNT.github.io/mirror-image-science/
const fs=require('fs'),path=require('path'),os=require('os'),{execFileSync:run}=require('child_process');
let base=process.argv[2];if(!/^https:\/\/\S+$/.test(base||'')){console.error('Give the website address, starting with https://');process.exit(1)}
if(!base.endsWith('/'))base+='/';
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'signs-')),docs=path.join(__dirname,'..','docs');
const S=[1,2,3,4].map(n=>{const h=fs.readFileSync(path.join(docs,`station-${n}.html`),'utf8'),home=fs.readFileSync(path.join(docs,'index.html'),'utf8');
 return{n,q:h.match(/<h1>(.*?)<\/h1>/)[1],t:h.match(/<title>Station \d: (.*?)<\/title>/)[1],pic:home.match(new RegExp(`href="station-${n}\\.html"><span class="pic">(.*?)</span>`))[1],c:['#6B46A3','#1F5F9E','#2A6B42','#AC4A14'][n-1],url:`${base}station-${n}.html`}});
console.log(run('swift',[path.join(__dirname,'qr.swift'),tmp,...S.map(s=>`station-${s.n}=${s.url}`)],{encoding:'utf8'}).trim());
const defs=fs.readFileSync(path.join(docs,'index.html'),'utf8').match(/<defs>.*?<\/defs>/s)[0];
const html=`<!DOCTYPE html><html lang="en"><meta charset="utf-8"><title>Table signs</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400..700&display=block"><style>@page{size:letter;margin:0}*{box-sizing:border-box;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:Fredoka,ui-rounded,'Arial Rounded MT Bold',sans-serif;color:#2E0D0D}
section{width:8.5in;height:11in;break-after:page;display:flex;flex-direction:column;text-align:center;overflow:hidden}section:last-child{break-after:auto}
header{background:var(--c);color:#fff;padding:.6in .6in .5in}header p{display:inline-block;background:#F1C232;color:#2E0D0D;font-size:26pt;font-weight:600;padding:4pt 22pt;border-radius:99pt}h1{font-size:46pt;font-weight:600;line-height:1.05;margin-top:.22in;text-wrap:balance}h2{font-size:23pt;font-weight:500;margin-top:.15in}
.pic svg{width:5.2in;margin:.35in auto .2in;display:block}img{width:2.5in;height:2.5in;image-rendering:pixelated}b{font-size:22pt;font-weight:600;display:block;margin-top:.1in}small{font-size:12pt;color:#4B3B3B}footer{margin-top:auto;background:#2E0D0D;color:#F7E3DF;font-size:14pt;padding:.2in}</style>
<svg width="0" height="0" style="position:absolute">${defs}</svg>${S.map(s=>`<section style="--c:${s.c}"><header><p>Station ${s.n}</p><h1>${s.t}</h1><h2>${s.q}</h2></header><div class="pic">${s.pic}</div><div><img src="data:image/png;base64,${fs.readFileSync(path.join(tmp,`station-${s.n}.png`)).toString('base64')}" alt=""><b>Scan to play and learn more</b><small>${s.url.replace('https://','')}</small></div><footer>Mirror-Image Science · Loudonville PTA Science Fair 2027</footer></section>`).join('')}</html>`;
const f=path.join(tmp,'signs.html'),pdf=path.join(__dirname,'..','Table signs with QR codes.pdf');fs.writeFileSync(f,html);
run('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--disable-gpu',`--user-data-dir=${tmp}/p`,'--no-pdf-header-footer','--virtual-time-budget=8000',`--print-to-pdf=${pdf}`,'file://'+f],{stdio:'ignore',timeout:60000});
console.log('Saved',pdf);
