// usage: node dev.mjs sortie.png id "t:az:el,t:az:el" [w h cols zoom]
import {chromium} from '/opt/node22/lib/node_modules/playwright/index.mjs';import fs from 'fs';import http from 'http';import path from 'path';
const LOT=process.env.LOT;const inc=['moteur.js','scene.js','exos.js','gestes.js','commun.js',...(LOT?LOT.split(',').map(l=>'lots/'+l+'.js'):[])].map(f=>fs.readFileSync(f,'utf8')).join('\n');
const srv=http.createServer((q,r)=>{let u=q.url.split('?')[0];if(u==='/'){r.setHeader('content-type','text/html');return r.end(fs.readFileSync('dev.html','utf8').replace('//INC',()=>inc+';window.THREE_=THREE;'))}const f=u.startsWith('/node_modules')?'.'+u:'site'+u;if(!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader('content-type',f.endsWith('js')?'text/javascript':'text/plain');r.end(fs.readFileSync(f))}).listen(0);
const port=srv.address().port;const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage();p.on('console',m=>{if(!/GPU stall|GL Driver/.test(m.text()))console.log('>',m.text())});p.on('pageerror',e=>console.log('ERR',e.stack));
await p.goto(`http://localhost:${port}/`);await p.waitForFunction('window.ready',{timeout:60000});

const ids=process.argv.slice(2);
console.log(await p.evaluate(ids=>{const T=THREE_,r=[];for(const id of ids){const e=EX.find(e=>e.id===id);st.charge(e);st.taille(40,40);const n=36,D=e.pi.D,R={};const add=(k,t,d)=>{const q=R[k]??={n:0,t:[],d:0};q.n++;q.d=Math.max(q.d,d);const s=t.toFixed(1);if(!q.t.includes(s))q.t.push(s)};
for(let k=0;k<n;k++){const t=D*k/n;st.image(t);const v=st.pr.sommets(),P=st.pr.p,cap=[];
 for(const s of 'LR'){cap.push(['avantbras'+s,P['lowerarm01.'+s].clone().lerp(P['wrist.'+s],.25),P['wrist.'+s],.028],['main'+s,P['wrist.'+s],st.pr['main'+s],.025]);
  if(e.objets.halteres&&!(e.objets.halteres.seul&&e.objets.halteres.seul!==s)){const m=st.pr['main'+s],a=st.pr.r[s].ax.clone().applyQuaternion(st.pr['qm'+s]);for(const q of[-1,1])cap.push(['disque'+s,m.clone().addScaledVector(a,q*.07),m.clone().addScaledVector(a,q*.146),.062,1])}}
 const o=new T.Vector3(),d=new T.Vector3(),w=new T.Vector3();
 for(const[nm,A,B,rad,plat]of cap){d.copy(B).sub(A);const L=d.length();d.divideScalar(L);let b=0;for(let i=0;i<v.n;i++){if(v.bras[i]&&!plat)continue;o.fromArray(v.p,3*i);if(v.bras[i]&&plat)continue;w.copy(o).sub(A);const x=w.dot(d);if(x<(plat?0:-.0)||x>L)continue;const h=Math.sqrt(Math.max(0,w.lengthSq()-x*x));if(h<rad-.003)b=Math.max(b,rad-h)}if(b)add(nm,t,b)}}
r.push(id+' | '+(Object.entries(R).map(([k,q])=>k+' '+q.d.toFixed(3)+' à '+q.t.slice(0,8).join(',')).join(' ; ')||'rien'))}return r.join('\n')},ids));await b.close();process.exit()