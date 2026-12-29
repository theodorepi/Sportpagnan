// usage: node dev.mjs sortie.png id "t:az:el,t:az:el" [w h cols zoom]
import {chromium} from '/opt/node22/lib/node_modules/playwright/index.mjs';import fs from 'fs';import http from 'http';import path from 'path';
const LOT=process.env.LOT;const inc=['moteur.js','scene.js','exos.js','gestes.js','commun.js',...(LOT?LOT.split(',').map(l=>'lots/'+l+'.js'):[])].map(f=>fs.readFileSync(f,'utf8')).join('\n');
const srv=http.createServer((q,r)=>{let u=q.url.split('?')[0];if(u==='/'){r.setHeader('content-type','text/html');return r.end(fs.readFileSync('dev.html','utf8').replace('//INC',()=>inc))}const f=u.startsWith('/node_modules')?'.'+u:'site'+u;if(!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader('content-type',f.endsWith('js')?'text/javascript':'text/plain');r.end(fs.readFileSync(f))}).listen(0);
const port=srv.address().port;const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage();p.on('console',m=>{if(!/GPU stall|GL Driver/.test(m.text()))console.log('>',m.text())});p.on('pageerror',e=>console.log('ERR',e.stack));
await p.goto(`http://localhost:${port}/`);await p.waitForFunction('window.ready',{timeout:60000});

const ids=process.argv.slice(2);
console.log(await p.evaluate(ids=>{const r=[],T=window.THREE;for(const e of EX.filter(e=>!ids.length||ids.includes(e.id))){st.charge(e);st.taille(40,40);const n=140,D=e.pi.D,mx={},w=[];let pr=null,js=0,jk='',jr=0,jrt=0,bar=0,bt='',sol=0,st_='',emin={};
for(let k=0;k<=n;k++){const t=D*k/n;st.image(t);for(const q in st.err)mx[q]=Math.max(mx[q]||0,st.err[q]);const P=st.pr.p,Q=st.pr.q;
 for(const b in P){if(pr){const d=P[b].distanceTo(pr.P[b])/(D/n);if(d>js){js=d;jk=b+'@'+t.toFixed(2)}}}
 if(pr)for(const b of['wrist.L','wrist.R','upperarm02.L','upperarm02.R','lowerarm01.L','lowerarm01.R']){const a=Q[b].angleTo(pr.Q[b])*57.3/(D/n);if(a>jr){jr=a;jrt=b+'@'+t.toFixed(2)}}
 pr={P:Object.fromEntries(Object.entries(P).map(([a,v])=>[a,v.clone()])),Q:Object.fromEntries(Object.entries(Q).map(([a,v])=>[a,v.clone()]))};
 if(k%4===0){const v=st.pr.sommets();const c=e.objets?.barre||e.objets?.fixe?(e.objets.barre?st.pr.mainL.clone().add(st.pr.mainR).multiplyScalar(.5):{y:2.42,z:0}):null;let nb=0,ns=0,lo=0;for(let i=0;i<v.n;i++){const y=v.p[3*i+1],z=v.p[3*i+2];if(c&&!v.bras[i]&&Math.abs(v.p[3*i])<.6&&Math.hypot(y-c.y,z-c.z)<.012)nb++;if(!v.pied[i]&&y<-.004){ns++;lo=Math.min(lo,y)}}if(nb>bar){bar=nb;}if(nb>2)bt+=t.toFixed(1)+' ';if(lo<sol){sol=lo;st_=t.toFixed(1)}}
}
r.push(e.id+' | écarts '+JSON.stringify(mx)+' | vit '+js.toFixed(1)+' '+jk+' | rot '+Math.round(jr)+'°/s '+jrt+(bar>2?' | BARRE dans le corps '+bar+' à '+bt:'')+(sol<-.01?' | SOL '+sol.toFixed(3)+' à '+st_:''))}return r.join('\n')},ids));await b.close();process.exit()
