// usage: node dev.mjs sortie.png id "t:az:el,t:az:el" [w h cols zoom]
import {chromium} from '/opt/node22/lib/node_modules/playwright/index.mjs';import fs from 'fs';import http from 'http';import path from 'path';
const LOT=process.env.LOT;const inc=['moteur.js','scene.js','exos.js','gestes.js','commun.js',...(LOT?LOT.split(',').map(l=>'lots/'+l+'.js'):[])].map(f=>fs.readFileSync(f,'utf8')).join('\n');
const srv=http.createServer((q,r)=>{let u=q.url.split('?')[0];if(u==='/'){r.setHeader('content-type','text/html');return r.end(fs.readFileSync('dev.html','utf8').replace('//INC',()=>inc))}const f=u.startsWith('/node_modules')?'.'+u:'site'+u;if(!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader('content-type',f.endsWith('js')?'text/javascript':'text/plain');r.end(fs.readFileSync(f))}).listen(0);
const port=srv.address().port;const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage();p.on('console',m=>{if(!/GPU stall|GL Driver/.test(m.text()))console.log('>',m.text())});p.on('pageerror',e=>console.log('ERR',e.stack));
await p.goto(`http://localhost:${port}/`);await p.waitForFunction('window.ready',{timeout:60000});


const ids=process.argv.slice(2);
console.log(await p.evaluate(ids=>{const r=[],D2=(q,a,b)=>{const d=b.clone().sub(a),t=Math.max(0,Math.min(1,q.clone().sub(a).dot(d)/d.lengthSq()));return q.distanceTo(a.clone().addScaledVector(d,t))};
const C=window.CORPS,V3=st.S.position.constructor;
for(const e of EX.filter(e=>ids.includes(e.id))){st.charge(e);st.taille(40,40);const n=36,D=e.pi.D,m={};
 for(let k=0;k<=n;k++){const t=D*k/n;st.image(t);const P=st.pr,v=P.sommets(),seg={};for(const s of'LR'){seg['av'+s]=[P.p['lowerarm01.'+s],P.p['wrist.'+s]];if(st.o.halteres){const x=P.r[s].ax.clone().applyQuaternion(P['qm'+s]);seg['hal'+s]=[-.108,.108].map(q=>P['main'+s].clone().addScaledVector(x,q))}}
  if(st.o.medmain)seg.balle=[st.o.medmain.position,st.o.medmain.position.clone().add(new V3(0,1e-4,0))];if(st.o.kettlebell){const q=st.o.kettlebell.children[0],c=new V3(0,-.185,0).applyQuaternion(q.quaternion).add(q.position);seg.balle=[c,c.clone().add(new V3(0,1e-4,0))]}
  if(st.o.m3_kettle){const q=st.o.m3_kettle.children[0],c=new V3(0,-.185,0).applyQuaternion(q.quaternion).add(q.position);seg.balle=[c,c.clone().add(new V3(0,1e-4,0))]}
  if(st.o.m3_goblet){const g=st.o.m3_goblet;seg.gob=[-.125,.125].map(y=>new V3(0,y,0).applyQuaternion(g.quaternion).add(g.position))}
  if(st.o.poulie?.children&&e.objets.poulie.prise==='corde'){const A=new V3(...e.objets.poulie.de),a=P.mainL,q=P.mainR,mm=a.clone().add(q).multiplyScalar(.5),d=A.clone().sub(mm).normalize(),nn=mm.clone().addScaledVector(d,Math.sqrt(Math.max(.01,.13-a.distanceTo(q)**2/4)));seg.cordeL=[a.clone().lerp(nn,.25),nn];seg.cable=[nn,A]}
  for(let i=0;i<v.n;i++){if(v.bras[i])continue;const q=new V3(v.p[3*i],v.p[3*i+1],v.p[3*i+2]);for(const k2 in seg){const d=D2(q,...seg[k2]);if(d<(m[k2]?.[0]??9))m[k2]=[+d.toFixed(3),+t.toFixed(2),st.pr.mesh.geometry.attributes.position.getY(i).toFixed(2)]}}}
 r.push(e.id+' '+JSON.stringify(m))}return r.join('\n')},ids));await b.close();process.exit()