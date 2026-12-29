{ // ---------- LOT B1 : mobilité, épaules, dos, hanches ----------
// Squelette sans image : mêmes calculs que le personnage, pour placer le corps à partir de ses appuis
const SK={},sk=s=>SK[s]??=(()=>{const q=Object.create(Perso.prototype);q.h={};for(const k of OS)q.h[k]=V(...C[s].h[k]);q.bones=OS.map(()=>({matrixWorld:{compose(){}}}));q.repos();return q})();
const calc=(s,o)=>{const q=sk(s);q.err=q.pose(piste([[0,o],[1,o]]).K[0].o);return q};
const RX=a=>euler(a,0,0),PLAT=[0,1,0,0,1],v3=a=>V(...a),bis=(f,a,b,n=26)=>{let fa=f(a),fb=f(b);if(fa*fb>0)return Math.abs(fa)<Math.abs(fb)?a:b;for(let i=0;i<n;i++){const m=(a+b)/2,q=f(m);if(q*fa>0){a=m;fa=q}else b=m}return(a+b)/2};
const L1=s=>sk(s).r.L.th.length()*.9992,L2=s=>sk(s).r.L.sh.length()*.9992;
const hanche=(s,c,o)=>{const q=sk(s),v=q.h['upperleg01.'+c].clone().sub(q.r.hip);return v.applyQuaternion(euler(...[0,1,2].map(i=>o.pr[i]||0))).add(v3(o.p))};
const az=(a,e)=>V(s_(a)*c_(e),s_(e),c_(a)*c_(e)); // azimut 0 = devant, 90 = à gauche ; e = élévation
// une jambe par ses segments. Cuisse : K (genou exact), ou az + ky (hauteur du genou), ou tw (direction), ou tb (direction dans le repère du bassin).
// Tibia : A (cheville exacte), ou saz + ay (hauteur de cheville), ou sw, ou sb. Pied : pf (pointe) dans l'axe du tibia, ou F (angles imposés) ; n = devant du tibia si la jambe est tendue
const jb=(s,c,o,d)=>{const q=sk(s),H=hanche(s,c,o),qp=euler(...[0,1,2].map(i=>o.pr[i]||0)),l1=L1(s),l2=L2(s),el=(y,l)=>Math.asin(cl(y/l,-.999,.999))/D2R;
  if(d.kd){const A=v3(d.A),u=A.clone().sub(H),l=Math.min(u.length(),(l1+l2)*.999);u.normalize();const c=cl((l1*l1+l*l-l2*l2)/(2*l1*l),-1,1),w=v3(d.kd);w.addScaledVector(u,-w.dot(u)).normalize();d={...d,K:H.clone().addScaledVector(u,l1*c).addScaledVector(w,l1*Math.sqrt(1-c*c)).toArray()}}
  const td=d.K?v3(d.K).sub(H).normalize():d.az!=null?az(d.az,el(d.ky-H.y,l1)):d.tw?v3(d.tw).normalize():v3(d.tb).normalize().applyQuaternion(qp),K=H.clone().addScaledVector(td,l1);
  const sd=d.A?v3(d.A).sub(K).normalize():d.saz!=null?az(d.saz,el(d.ay-K.y,l2)):d.sw?v3(d.sw).normalize():v3(d.sb).normalize().applyQuaternion(qp),A=K.clone().addScaledVector(sd,l2);
  let n=td.clone().addScaledVector(sd,-td.dot(sd));if(d.n){const w=v3(d.n);w.addScaledVector(sd,-w.dot(sd)).normalize();n=d.nf?w:n.multiplyScalar(4).add(w)}n.normalize();const y=sd.clone().negate(),x=y.clone().cross(n).normalize();
  let F=d.F,Q0;if(F)Q0=euler(...F);else{Q0=Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,n)).multiply(euler(d.pf||0,0,d.rl||0));const E=new THREE.Euler().setFromQuaternion(Q0,'YXZ'),nr=(v,r)=>{v/=D2R;while(v-r>180)v-=360;while(v-r<-180)v+=360;return v},r=d.ref||[0,0,0],T=[[E.x,E.y,E.z],[Math.PI-E.x,E.y+Math.PI,E.z+Math.PI]].map(e=>e.map((v,i)=>nr(v,r[i]))),D=T.map(e=>e.reduce((a,v,i)=>a+Math.abs(v-r[i]),0));F=D[1]<D[0]-.01&&d.ref?T[1]:T[0]}
  const b=q.r[c].ball.clone().applyQuaternion(Q0).add(A),k=K.clone().sub(H.clone().lerp(A,l1/(l1+l2)));if(d.n)k.addScaledVector(v3(d.n).normalize(),.05);k.normalize();return{['f'+c]:[b.x,b.y,b.z,...F],['k'+c]:[k.x,k.y,k.z]}};
// bassin au-dessus de genoux fixes : z du bassin imposé (relatif aux genoux), hauteur déduite de la longueur des cuisses
const surGenoux=(s,pr,G,z,x=0)=>{let p=[x,.5,z];const l=L1(s);for(let i=0;i<60;i++)for(const c in G){const K=v3(G[c]),H=hanche(s,c,{p,pr}),d=H.clone().sub(K),e=l-d.length();p[1]+=e*.9/Math.max(.25,d.y/d.length())/Object.keys(G).length*1.2}return p};
// allonge du bras : angle du coude, au-delà de 180 si la main est hors de portée
const allonge=(q,c='L')=>q.err['main'+c]?180+1000*q.err['main'+c]:q['coude'+c];
const pret=(id,o,f)=>{ajoute(id,{...o,k:[[0,{}],[1,{}]]});Object.defineProperty(EX[EX.length-1],'k',{configurable:true,enumerable:true,get(){const v=f();Object.defineProperty(this,'k',{value:v,writable:true,configurable:true,enumerable:true});return v}})};
const liste=(n,f)=>Array.from({length:n+1},(_,i)=>{const u=i/n;return[u,f(u*u*(3-2*u))]}),aller=(id,o,f,n=12)=>pret(id,o,()=>cycle(liste(n,f()),o.T));
const li=(L,u)=>{let i=0;while(i<L.length-2&&u>L[i+1][0])i++;const m=j=>{const a=L[j-1],b=L[j+1];return a&&b?(b[1]-a[1])/(b[0]-a[0]):0},[x0,a]=L[i],[x1,b]=L[i+1],h=x1-x0,t=cl((u-x0)/h),t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*a+(t3-2*t2+t)*h*m(i)+(3*t2-2*t3)*b+(t3-t2)*h*m(i+1)};
const GY=.058,AY={m:.075,f:.07},SOL=.036; // genou, cheville (cou-de-pied au sol), main à plat
// quatre pattes : genoux et mains fixes, inclinaison du bassin trouvée pour garder les bras presque tendus
const quatre=(s,{xk=.10,z=0,sp=[0],hd=[-10],xh,zh,ext=168,c='L',lo=15,hi=125,az:a=180,sa=180,x=0,pr=[0,0,0],plus:o={},pf=53,y=0,crit,fin,ay,jm,gy=GY})=>{
  const G={L:[xk,gy,0],R:[-xk,gy,0]},B=t=>{const P=[t,pr[1],pr[2]],p=surGenoux(s,P,G,z,x),q={p,pr:P,sp,hd,h:[xh,SOL,zh],e:[.55,-.1,-1],t:IN,w:PLAT,c:.02,...o};for(const k of'LR'){const r=jb(s,k,q,{K:G[k],saz:k==='L'?sa:-sa,ay:ay??AY[s],pf,ref:[37,180,180],...jm?.(k)});q['f'+k]=r['f'+k];q['k'+k]=r['k'+k]}return fin?fin(q):q};
  const f=crit?t=>crit(calc(s,B(t)),t):t=>allonge(calc(s,B(t)),c)-ext;let t0=lo,t1=lo,m=lo,fm=1e9;for(;t1<hi;t0=t1,t1+=3){const v=f(t1);if(v<fm){fm=v;m=t1}if(v<=0)return B(bis(f,t0,t1))}return B(m)};
// point et direction liés à un os ; avant-bras posé : coude en E, poignet en W
const lie=(q,os,v)=>v3(v).applyQuaternion(q.q[os]).add(q.p[os]).toArray(),dirL=(q,os,v)=>v3(v).applyQuaternion(q.q[os]).toArray();
const avb=(s,o,c,E,W)=>{let h=o['h'+c]||W;o={...o,['h'+c]:h};for(let i=0;i<4;i++){const q=calc(s,o),S=q.p['upperarm01.'+c],m=v3(W).sub(S).normalize(),e=v3(E).sub(S);e.addScaledVector(m,-e.dot(m)).normalize();h=calc(s,o={...o,['e'+c]:e.toArray()})&&(()=>{const w=sk(s).p['wrist.'+c];return h.map((v,i)=>v+W[i]-w.getComponent(i))})();o['h'+c]=h}return o};
// inconnues x telles que les écarts F(x) s'annulent (Gauss-Newton amorti)
const resous=(F,x,n=12,h=.4)=>{x=[...x];let f=F(x);for(let it=0;it<n&&Math.hypot(...f)>4e-4;it++){const m=x.length,J=x.map((_,j)=>{const y=[...x];y[j]+=h;return F(y).map((v,i)=>(v-f[i])/h)}),A=Array.from({length:m},(_,a)=>[...Array.from({length:m},(_,b)=>J[a].reduce((t,v,i)=>t+v*J[b][i],a===b?1e-9:0)),-J[a].reduce((t,v,i)=>t+v*f[i],0)]);
  for(let i=0;i<m;i++){let q=i;for(let k=i+1;k<m;k++)if(Math.abs(A[k][i])>Math.abs(A[q][i]))q=k;[A[i],A[q]]=[A[q],A[i]];for(let k=0;k<m;k++)if(k!==i){const g=A[k][i]/A[i][i];for(let c=i;c<=m;c++)A[k][c]-=g*A[i][c]}}
  const d=A.map((l,i)=>cl(l[m]/l[i],-15,15));let t=1;for(;t>.1;t/=2){const y=x.map((v,i)=>v+t*d[i]),g=F(y);if(Math.hypot(...g)<Math.hypot(...f)){x=y;f=g;break}}if(t<=.1)break}return x};
// bras tendu dans la direction d, depuis l'épaule réelle ; k = allonge (1 = tout à fait tendu)
const LB={};for(const s of'mf'){const q=sk(s).r.L;LB[s]=q.ua.length()+q.fa.length()}
const bras=(s,o,c,d,k=.99)=>{const u=v3(d).normalize();let q=calc(s,o={...o,['h'+c]:o['h'+c]||v3(calc(s,o).p['upperarm01.'+c]).addScaledVector(u,LB[s]).toArray()});for(let i=0;i<6;i++){const S=q.p['upperarm01.'+c],w=q.wc2?.[c]||q.p['wrist.'+c],h=v3(o['h'+c]),W=S.clone().addScaledVector(u,LB[s]*k);o={...o,['h'+c]:h.add(W).sub(w).toArray()};q=calc(s,o)}return o};
// tapis très mince : les appuis calculés au sol restent visibles dessus
OBJ.b1_tapis=o=>mesh(new THREE.BoxGeometry(o.w,.004,o.l),TAPIS,o.x||0,.002,o.z||0);
// coussin sous la tête
OBJ.b1_coussin=o=>{const q=bloc(o.w||.34,o.h||.06,o.l||.26,COUS,.03);q.position.set(o.x||0,(o.h||.06)/2+.004,o.z);return q};
const TAP=(w=.9,l=1.7,z=.2,x=0)=>({w,l,z,x});

{ // CHAT-VACHE
  const s='f',f=u=>{const sp=mix(60,-46,u);return quatre(s,{z:mix(-.02,.015,u),sp:[sp],hd:[mix(34,-40,u)],xh:.17,zh:.44,plus:{g:[mix(4,-2,u),mix(14,-6,u)]}})};
  pret('chat-vache',{sexe:s,objets:{b1_tapis:TAP()},fort:['lombaires','abdos'],aide:['trapèzes'],cam:{c:[0,.33,.13],h:1.05,l:1.55,az:78,el:9},boucle:1,debut:1.1,n:[[],[],[],[]],
   etapes:[[0,'Enroule','Expire, pousse le sol et arrondis le dos vers le plafond.',1.1],[1.9,'Passage','Déroule vertèbre par vertèbre, en partant du bassin.',2.6],[3.0,'Creuse','Inspire, laisse descendre le ventre et ouvre la poitrine.',3.9],[4.6,'Retour','Rentre le bassin, le dos suit, la tête en dernier.',5.4]]},
   ()=>{const L=[[0,.5]],q=(t,u)=>L.push([t,u]);const g=[];const U=t=>.5-.5*Math.cos(cl((t-1.4)/2.0)*Math.PI),W=t=>1-(.5-.5*Math.cos(cl((t-4.2)/2.0)*Math.PI));for(let i=0;i<=28;i++){const t=i*.2;const tt=t+ .8;const u=tt<4?U(tt):W(tt);g.push([t,f(u)])}g[28]=[5.6,g[0][1]];return g});
}
{ // POSTURE DE L'ENFANT
  const s='f',G=.15,f=u=>{const a=mix(-5,67,u),l=L1(s);return quatre(s,{xk:G,z:-l*s_(a),sp:[mix(2,46,u)],hd:[mix(-8,6,u)],xh:.17,zh:.635,ext:mix(166,163,u),lo:50,hi:150,plus:{g:[mix(0,8,u),mix(0,4,u)]}})};
  aller('posture-de-l-enfant-bras-tendus',{sexe:s,objets:{b1_tapis:TAP(.9,1.9,.1)},fort:['dorsaux'],aide:['lombaires','épaules','fessiers'],cam:{c:[0,.3,.05],h:1.0,l:1.75,az:66,el:11},T:[.5,1.8,2.2,1.6],
   n:[['Départ','À quatre pattes, mains loin devant.'],['Recule','Recule les hanches vers les talons, les mains restent en place.'],['Maintien','Bras longs, front vers le sol, respire dans le dos.'],['Retour','Pousse dans les mains et reviens doucement.']]},()=>f);
}

{ // ROTATIONS THORACIQUES À QUATRE PATTES
  const s='m',f=u=>{const y=mix(-34,43,u);return quatre(s,{z:0,sp:[mix(14,-2,u),y,0],hd:[mix(6,-4,u),mix(-4,16,u),0],xh:.19,zh:.49,c:'R',ext:mix(167,136,u),
    fin:o=>{o={...o,hL:[.2,.6,.5]};const q=calc(s,o);return{...o,hL:lie(q,'head',[.055,.055,-.115]),tL:dirL(q,'head',[-.45,-1,0]),wL:[0,1,...dirL(q,'head',[-1,.45,.05])],eL:dirL(q,'spine01',[1,mix(-.5,.1,u),mix(.75,-.3,u)]),cL:[.1]}}})};
  aller('rotations-thoraciques-a-quatre-pattes',{sexe:s,objets:{b1_tapis:TAP()},fort:['obliques'],aide:['trapèzes','lombaires','épaules'],cam:{c:[.05,.52,.15],h:1.45,l:1.75,az:42,el:10},T:[.5,1.5,.8,1.5],
   n:[['Départ','À quatre pattes, une main derrière la tête, coude vers le sol.'],['Ouverture','Ouvre le coude vers le plafond, le regard suit.'],['Haut','Bassin immobile, bras d’appui solide, expire.'],['Retour','Ramène le coude sous le buste en contrôlant.']]},()=>f);
}
{ // PASSE SOUS LE CORPS
  const s='f',f=u=>{const b=ss(.15,1,u),ps=90*ss(.05,.6,u),si=172*ss(.2,.95,u);return quatre(s,{z:mix(0,-.10,u),x:.04*b,sp:[mix(4,32,b),mix(0,-60,b),0],hd:[mix(-8,2,b),mix(0,-4,b),mix(0,-6,b)],xh:.17,zh:.45,lo:40,hi:130,crit:q=>q.p['upperarm01.L'].y-mix(.545,.095,b),
     plus:{hL:[mix(.17,-.44,u),SOL+.03*Math.sin(Math.PI*u)+.012*b,li([[0,.45],[.35,.30],[1,.27]],u)],hR:[mix(-.17,-.25,ss(0,.3,u)),SOL+.05*Math.sin(Math.PI*ss(0,.3,u)),mix(.45,.49,ss(0,.3,u))],tL:[-c_(ps)*c_(si),s_(si),-s_(ps)*c_(si)],wL:[0,1,-s_(ps),0,c_(ps)],eL:[mix(.55,.3,u),mix(-.1,.6,u),mix(-1,-.8,u)],eR:[mix(-.55,-.8,b),mix(-.1,.5,b),mix(-1,-.6,b)]}})};
  aller('passe-sous-le-corps',{sexe:s,objets:{b1_tapis:TAP()},fort:['trapèzes','obliques'],aide:['dorsaux','épaules'],cam:{c:[0,.3,.08],h:1.1,l:1.7,az:-48,el:13},T:[.5,1.7,1.0,1.5],
   n:[['Départ','À quatre pattes, mains sous les épaules.'],['Passage','Glisse un bras sous le buste, paume vers le haut.'],['Étirement','Épaule et tempe vers le sol, hanches au-dessus des genoux.'],['Retour','Repousse le sol avec l’autre main et reviens.']]},()=>f,16);
}
{ // COBRA
  const s='m',f=u=>{const o={p:[0,mix(.162,.165,u),0],pr:[mix(90,82,u)],sp:[mix(0,-70,u)],hd:[mix(-20,-20,u)],h:[.23,SOL,.39],e:[mix(.7,.45,u),mix(.7,.1,u),-1],t:IN,w:PLAT,c:.02,g:[-4,0]};for(const c of'LR'){const k=c==='L'?1:-1,r=jb(s,c,o,{az:180-k*1,ky:.075,saz:180-k,ay:AY[s],pf:53,n:[0,-1,0],ref:[37,180,180]});o['f'+c]=r['f'+c];o['k'+c]=[0,-1,0]}return o};
  aller('cobra',{sexe:s,objets:{b1_tapis:TAP(.9,2.1,-.1)},fort:['lombaires'],aide:['abdos','triceps','pectoraux'],cam:{c:[0,.28,-.1],h:1.0,l:2.0,az:62,el:9},T:[.5,1.6,1.4,1.5],
   n:[['Départ','À plat ventre, mains sous les épaules.'],['Montée','Allonge la colonne, puis décolle la poitrine.'],['Maintien','Bassin au sol, épaules basses, coudes souples.'],['Descente','Redescends lentement, le ventre puis la poitrine.']]},()=>f);
}
{ // GRENOUILLE
  const s='m',KX=.42,f=u=>{const pr=0,E=[.17,.047,.50],W=[.17,.060,.50+sk(s).r.L.fa.length()];return quatre(s,{xk:KX,z:mix(.13,-.13,u),sp:[mix(0,6,u)],hd:[-24],xh:.17,zh:W[2]+.08,lo:60,hi:120,pf:0,gy:.036,ay:.046,jm:k=>({n:[k==='L'?1:-1,0,0],nf:1,ref:[0,k==='L'?90:-90,0]}),plus:{t:[0,1,0],w:[0],c:.3,h:[.17,.06,W[2]+.08],e:[0,-1,-.6]},
      crit:q=>q.p['upperarm01.L'].distanceTo(v3(E))-sk(s).r.L.ua.length(),fin:o=>{o=avb(s,o,'L',E,W);return{...o,hR:mir.h(o.hL),eR:mir.h(o.eL)}}})};
  aller('grenouille',{sexe:s,objets:{b1_tapis:TAP(1.25,1.7,.1)},fort:['adducteurs'],aide:['fessiers'],cam:{c:[0,.22,.12],h:1.0,l:1.95,az:148,el:16},T:[.5,1.7,1.4,1.5],
   n:[['Départ','Sur les avant-bras, genoux très écartés, tibias parallèles.'],['Recule','Recule les hanches vers les talons, dos long.'],['Maintien','Respire et laisse les adducteurs se relâcher.'],['Retour','Avance doucement les hanches.']]},()=>f);
}

{ // LIVRE OUVERT, couché sur le côté droit
  const s='f',V0=[-.6,.05,-.44],base=u=>{const y=mix(-6,74,u);const B=(x,fin)=>{let o={p:[0,mix(.168,.160,u),0],pr:[mix(-2,-10,u),-90,90],sp:[mix(8,-2,u),y,x[0]],hd:[mix(2,46,u),mix(0,10,u),mix(38,2,u)],hR:[-.62,.05,-.42],gR:[0,8],eR:[0,.3,1],tR:[0,.25,-1],wR:[0],cR:[.1],eL:[0,mix(-.2,-.2,u),1],tL:[0,0,-1],wL:[0],cL:[.1],hL:V0};
      for(const c of'LR')Object.assign(o,jb(s,c,o,{az:-90,ky:c==='R'?.055:.160,saz:0,ay:c==='R'?.055:.150,pf:25,ref:[0,-90,90]}));return o};
    const cible=mix(.088,.128,u),x=resous(x=>[calc(s,B(x)).p['upperarm01.R'].y-cible],[mix(-14,8,u)]),f=mix(-13,184,u);
    let o=B(x);const q=calc(s,o);o.hR=q.p['upperarm01.R'].clone().add(V(-.54,.052-q.p['upperarm01.R'].y,.02)).toArray();return bras(s,o,'L',[-c_(f),s_(f),-.04*s_(f)],.985)};
  aller('livre-ouvert',{sexe:s,objets:{b1_tapis:TAP(1.5,1.7,-.05,.0),b1_coussin:{x:.0,z:-.64,w:.42,l:.26,h:.075}},fort:['pectoraux','obliques'],aide:['épaules'],cam:{c:[0,.25,-.12],h:1.15,l:1.8,az:-62,el:24},T:[.6,2.0,1.2,1.7],
   n:[['Départ','Couché sur le côté, genoux pliés et joints, bras devant toi.'],['Ouverture','Ouvre le bras du dessus en grand arc, le regard suit la main.'],['Ouvert','Genoux serrés l’un contre l’autre, expire et relâche l’épaule.'],['Retour','Referme lentement par le même chemin.']]},()=>base,14);
}
{ // TORSION ALLONGÉE
  const s='m',f=u=>{const psi=mix(0,78,u),fl=mix(96,92,u);const B=x=>{const o={p:[mix(0,-.02,u),mix(.10,.174,u),0],pr:[-90+psi,90,-90],sp:[x[0],-psi,x[1]],hd:[mix(16,30,u),mix(0,-36,u),0]};
      for(const c of'LR'){const a=mix(c==='L'?-.11:.11,c==='L'?.13:.36,u),b=mix(c==='L'?-.02:.02,c==='L'?.1:.1,u);Object.assign(o,jb(s,c,o,{tb:[a,-c_(fl),s_(fl)],sb:[b*.4,-c_(fl-92),s_(fl-92)],pf:15,ref:[-88,90,-90]}))}return o};
    const x=resous(x=>{const q=calc(s,B(x));return[q.p['upperarm01.L'].y-.137,q.p['upperarm01.R'].y-.137]},[0,0]);let o=B(x);const q=calc(s,o);
    for(const[c,k]of[['L',1],['R',-1]]){const S=q.p['upperarm01.'+c];o={...o,['e'+c]:[0,-.35,1],['t'+c]:[0,-.1,-1],['w'+c]:[0],['c'+c]:[.12]};o=bras(s,o,c,[k*.98,-.150,.12],.985)}return o};
  aller('torsion-allongee',{sexe:s,objets:{b1_tapis:TAP(1.7,1.8,-.1)},fort:['obliques','lombaires'],aide:['fessiers','pectoraux'],cam:{c:[.05,.25,-.05],h:1.2,l:1.95,az:64,el:28},T:[.5,1.7,1.6,1.6],
   n:[['Départ','Sur le dos, bras en croix, genoux au-dessus des hanches.'],['Rotation','Descends les genoux ensemble d’un côté.'],['Maintien','Les deux épaules restent au sol, tourne la tête à l’opposé, respire.'],['Retour','Ramène les genoux au centre avec les abdos.']]},()=>f,14);
}
{ // EXTENSION THORACIQUE AU ROULEAU
  const s='m',R=.07,Zr=-.365,f=u=>{const sp=mix(20,-48,u),B=t=>({p:[0,.105,0],pr:[t],sp:[sp],hd:[mix(16,-10,u)],f:[.16,.004,.52,0,8,0],k:[.1,1,.2]});
    const t=bis(t=>{const q=calc(s,B(t)),c=v3(lie(q,'spine01',[0,.03,-.046]));return Math.max(c.y-(R*2+.018),-.2)},-88,-30);let o=B(t);const q=calc(s,{...o,h:[.3,.5,-.5]});
    const hL=lie(q,'head',[.05,.05,-.105]),eL=dirL(q,'spine01',[1,.35,mix(.55,.25,u)]);return{...o,h:hL,e:eL,t:dirL(q,'head',[-.3,-1,0]),w:[0,1,...dirL(q,'head',[-1,.35,.02])],c:.12}};
  aller('extension-thoracique-au-rouleau',{sexe:s,objets:{b1_tapis:TAP(.85,2.0,-.05),rouleau:{y:R+.004,z:Zr,l:.6}},fort:['trapèzes'],aide:['pectoraux','abdos'],cam:{c:[0,.25,-.08],h:1.05,l:1.85,az:66,el:10},T:[.5,1.6,.8,1.4],
   n:[['Départ','Rouleau sous les omoplates, mains derrière la tête, fesses au sol.'],['Extension','Enroule le haut du dos autour du rouleau, coudes ouverts.'],['Bas','Côtes basses, la nuque reste longue, expire.'],['Retour','Remonte le buste avec les abdos.']]},()=>f);
}
{ // PONT COMPLET
  const s='f',Hz=-.565,HX=.2,zf=.36,f=u=>{const a=ss(0,1,u),P=[li([[0,.105],[.3,.27],[.65,.56],[1,.735]],u),li([[0,0],[.3,.0],[.65,-.05],[1,-.115]],u)],Q=[li([[0,.10],[.3,.17],[.65,.40],[1,.535]],u),li([[0,-.445],[.3,-.42],[.65,-.44],[1,-.50]],u)];
    const B=x=>({p:[0,...P],pr:[x[0]],sp:[x[1]],hd:[mix(24,-22,u)],h:[HX,SOL,Hz],e:[mix(.25,.3,u),mix(1,.05,u),mix(-.25,-1,u)],t:IN,w:PLAT,c:.02,f:[.13,.0,zf,mix(0,0,u),6,0],k:[.1,1,.25]});
    const x=resous(x=>{const q=calc(s,B(x)).p['upperarm01.L'];return[q.y-Q[0],q.z-Q[1]]},[mix(-90,-60,u),mix(-4,-100,u)],25,.5);return B(x)};
  aller('pont-complet',{sexe:s,objets:{b1_tapis:TAP(.9,1.9,-.1)},fort:['lombaires','fessiers','épaules'],aide:['trapèzes','triceps','quadriceps'],cam:{c:[0,.42,-.15],h:1.25,l:1.75,az:62,el:9},T:[.7,1.8,1.2,1.8],
   n:[['Départ','Sur le dos, pieds près des fesses, mains à plat près des oreilles.'],['Poussée','Monte les hanches, puis pousse le sol avec les mains.'],['Haut','Bras tendus, pousse les épaules au-dessus des mains.'],['Descente','Rentre le menton et redescends lentement.']]},()=>f,14);
}

// jambes repliées, couché sur le côté droit (tête vers -z, face vers -x)
const cote=(s,o)=>{for(const c of'LR')Object.assign(o,jb(s,c,o,{az:-90,ky:c==='R'?.066:.175,saz:0,ay:c==='R'?.062:.160,pf:25,ref:[0,-90,90]}));return o};
{ // DORMEUR
  const s='m',f=u=>{const ro=mix(4,56,u),a=[0,c_(ro),s_(ro)],b=[0,-s_(ro),c_(ro)];const B=x=>cote(s,{p:[0,.196,0],pr:[-4,-90,90],sp:[6,mix(2,0,u),x[0]],hd:[mix(6,8,u),0,38],hR:[-.4,.4,-.45],gR:[-4,8],tR:[1,0,0],wR:[mix(0,0,u)],cR:[.2]});
    const x=resous(x=>[calc(s,B(x)).p['upperarm01.R'].y-.092],[-14]);let o=B(x),S=calc(s,o).p['upperarm01.R'];const r=sk(s).r.R,l1=r.ua.length(),l2=r.fa.length();
    let E;for(let i=0;i<3;i++){E=[S.x-Math.sqrt(l1*l1-(S.y-.05)**2),.05,S.z];o=avb(s,o,'R',E,plus(E,a,l2));S=calc(s,o).p['upperarm01.R']}
    const P=plus(plus(E,a,l2*.86),b,-.034);return{...o,hL:P,eL:[.35,1,-.35],tL:[-.25,-c_(ro),-s_(ro)],wL:[0,1,-1,.25*c_(ro),.25*s_(ro)],cL:[.38]}};
  aller('dormeur',{sexe:s,objets:{b1_tapis:TAP(1.5,1.8,-.05),b1_coussin:{x:.02,z:-.70,w:.42,l:.28,h:.17}},fort:['épaules'],aide:[],cam:{c:[-.1,.24,-.15],h:1.0,l:1.75,az:-62,el:20},T:[.5,1.6,2.0,1.4],
   n:[['Départ','Couché sur le côté, coude à 90° devant l’épaule, avant-bras vertical.'],['Pression','L’autre main pousse doucement le poignet vers le sol.'],['Maintien','Garde l’omoplate au sol, sans douleur, respire.'],['Retour','Relâche et ramène l’avant-bras à la verticale.']]},()=>f);
}
{ // 90/90 : les pieds restent larges, les genoux basculent d'un côté à l'autre
  const s='f',AL=[.43,.0,.40],f=v=>{ // v de -1 (genoux à droite) à 1 (genoux à gauche)
    const w=Math.abs(v),th=mix(0,88,w)*Math.sign(v),o={p:[0,mix(.088,.112,w),0],pr:[mix(-4,4,1-w),v*30,0],sp:[mix(8,2,w),v*26,0],hd:[-2,v*8,0]};
    for(const c of'LR'){const k=c==='L'?1:-1,H=hanche(s,c,o),A=[k*AL[0],mix(.088,.060,ss(0,.8,w)),AL[2]],u=v3(A).sub(H).normalize(),up=V(0,1,0);up.addScaledVector(u,-up.dot(u)).normalize();const lat=up.clone().cross(u).normalize();/* vers la gauche */const kd=up.multiplyScalar(c_(th)).addScaledVector(lat,s_(th));
      const el=mix(-42,8,ss(0,.75,w));Object.assign(o,jb(s,c,o,{A,kd:kd.toArray(),pf:pieds(o,s,c,A,kd,w),ref:[0,k*40+v*50,0]}))}
    const y=v*34;return bras(s,bras(s,{...o,e:[.2,-1,-.2],t:[0,1,0],w:[0],c:.12},'L',[s_(y)-.12*c_(y),-.12,c_(y)+.12*s_(y)],.96),'R',[s_(y)+.12*c_(y),-.12,c_(y)-.12*s_(y)],.96)};
  // pied à plat quand les genoux sont hauts, relâché sur le côté ensuite
  const pieds=(o,s,c,A,kd,w)=>{const H=hanche(s,c,o),a=v3(A),l1=L1(s),l2=L2(s),u=a.clone().sub(H),l=u.length();u.normalize();const q=(l1*l1+l*l-l2*l2)/(2*l1*l),K=H.clone().addScaledVector(u,l1*q).addScaledVector(kd,l1*Math.sqrt(1-q*q)),d=a.clone().sub(K).normalize();return mix(Math.acos(cl(-d.y,-1,1))/D2R,12,ss(.1,.8,w))};
  pret('90-90',{sexe:s,objets:{b1_tapis:TAP(1.5,1.4,.15)},fort:['fessiers','adducteurs'],aide:['obliques','abdos'],cam:{c:[0,.36,.12],h:1.15,l:1.55,az:24,el:16},boucle:1,debut:.3,n:[[],[],[],[]],
   etapes:[[0,'D’un côté','Un tibia devant, l’autre derrière, buste grand.',.3],[.8,'Passage','Les pieds pivotent sur place, les genoux montent.',1.6],[2.4,'De l’autre côté','Pose les genoux de l’autre côté sans t’aider des mains.',3.3],[4.0,'Retour','Reviens lentement, bassin lourd.',4.8]]},
   ()=>{const L=[];for(let i=0;i<=32;i++){const t=i*.2,v=t<.7?1:t<2.5?Math.cos((t-.7)/1.8*Math.PI):t<3.9?-1:t<5.7?-Math.cos((t-3.9)/1.8*Math.PI):1;L.push([t,f(v)])}L[32][1]=L[0][1];return L});
}
{ // ÉTIREMENT 90/90 TENU
  const s='m',f=u=>{const o={p:[0,.146,0],pr:[mix(14,50,u),mix(0,4,u),mix(5,3,u)],sp:[mix(2,16,u),mix(4,0,u),mix(-5,-3,u)],hd:[mix(-6,-14,u)]};Object.assign(o,jb(s,'L',o,{az:14,ky:.06,saz:-84,ay:.070,pf:8,ref:[0,0,-90]}),jb(s,'R',o,{az:-86,ky:.075,saz:-178,ay:.056,pf:14,ref:[0,-90,90]}));
    return{...o,hL:[.20,.162,.415],hR:[-.16,.138,.455],e:[mix(.6,1,u),mix(-.4,.35,u),mix(-1,-.5,u)],t:[-1,0,.3],w:[0,1,-.25,-.15,1],c:.12}};
  aller('etirement-90-90-tenu',{sexe:s,objets:{b1_tapis:TAP(1.5,1.6,.0)},fort:['fessiers'],aide:['adducteurs','ischios'],cam:{c:[-.05,.33,.1],h:1.1,l:1.6,az:38,el:14},T:[.5,1.7,2.2,1.5],
   n:[['Départ','Tibia avant devant toi, genoux à 90°, buste grand.'],['Penche','Bascule le bassin et avance la poitrine au-dessus du tibia.'],['Maintien','Dos long, les deux genoux au sol, respire.'],['Retour','Repousse le tibia avec les mains et redresse-toi.']]},()=>f);
}
{ // FLÉCHISSEURS DE HANCHE À GENOU
  const s='f',f=u=>{const e=mix(1,24,u),l=L1(s),pr=[mix(4,-9,u)],h=sk(s).h['upperleg01.L'].x,o={p:[0,GY+l*c_(e),l*s_(e)],pr,sp:[mix(-2,8,u)],hd:[-2]};
    Object.assign(o,jb(s,'R',o,{K:[-h-.01,GY,0],saz:180,ay:AY[s],pf:53,ref:[37,180,180]}));const q=calc(s,o),P=v=>lie(q,'root',v);const r0=v3(q.p.root);
    return{...o,fL:[.10,.004,.52,0,4,0],kL:[.03,.3,1],h:loc(o.p,pr[0],[.175,.085,.005]),e:[1,.05,-.75],t:[-.1,.75,-.7],w:[0,1,-.25,-.45,1],c:.18}};
  aller('flechisseurs-de-hanche-a-genou',{sexe:s,objets:{b1_tapis:TAP(.8,1.6,.05)},fort:['fléchisseurs'],aide:['fessiers','quadriceps'],cam:{c:[0,.62,.08],h:1.5,l:1.45,az:-68,el:8},T:[.5,1.6,2.0,1.4],
   n:[['Départ','Un genou au sol, l’autre pied devant, buste droit.'],['Avance','Rentre le bassin, puis avance légèrement les hanches.'],['Maintien','Fessier arrière serré, sans cambrer, respire.'],['Retour','Recule les hanches au-dessus du genou.']]},()=>f);
}
{ // COUCH STRETCH
  const s='m',zw=-.066,f=u=>{const e=mix(44,27,u),l=L1(s),h=sk(s).h['upperleg01.L'].x,o={p:[0,GY+l*c_(e),l*s_(e)],pr:[mix(20,0,u)],sp:[mix(6,4,u)],hd:[mix(-10,-2,u)]};
    Object.assign(o,jb(s,'R',o,{K:[-h-.01,GY,0],sw:[0,1,-.03],pf:72,ref:[-90,180,0]}));Object.assign(o,{fL:[.13,.004,.73,0,4,0],kL:[.03,.4,1]});
    const q=calc(s,o),A=q.p['upperleg01.L'],K=q.p['lowerleg01.L'],P=k=>{const d=K.clone().sub(A).normalize(),n=V(0,1,0).addScaledVector(d,-d.y).normalize();return A.clone().lerp(K,k).addScaledVector(n,.097)},a=P(.88);
    return{...o,hL:[a.x,a.y,a.z],hR:mir.h(loc(o.p,o.pr[0],[.20,.085,.005])),eL:[1,mix(.75,.25,u),mix(-.45,-.8,u)],eR:[-1,.05,-.75],tL:[-1,-.15,.1],tR:[.1,.75,-.7],wL:[0,1,-.15,K.y-A.y>0?.1:-.25,1],wR:[0,1,.25,-.45,1],c:.22}};
  aller('couch-stretch',{sexe:s,objets:{b1_tapis:TAP(.8,1.1,.49),mur:{z:zw,l:1.7,h:1.5}},fort:['quadriceps','fléchisseurs'],aide:['fessiers'],cam:{c:[0,.58,.32],h:1.5,l:1.6,az:-62,el:8},T:[.5,1.8,2.0,1.5],
   n:[['Départ','Genou au pied du mur, tibia contre le mur, l’autre pied devant.'],['Redresse','Pousse sur la cuisse avant et redresse le buste.'],['Maintien','Bassin rentré, fessier serré, respire.'],['Retour','Penche-toi vers l’avant pour relâcher.']]},()=>f);
}
{ // PIGEON
  const s='f',f=u=>{const o={p:[0,.135,0],pr:[mix(38,64,u),0,mix(3,2,u)],sp:[mix(-4,24,u),0,-3],hd:[mix(-18,-4,u)]};Object.assign(o,jb(s,'L',o,{az:28,ky:.058,saz:-70,ay:.066,pf:30,ref:[0,20,-90]}),jb(s,'R',o,{az:180,ky:.066,saz:180,ay:AY[s],pf:53,n:[0,-1,0],ref:[37,180,180]}));
    return{...o,hL:[.25,SOL,.59],hR:[-.27,SOL,.59],e:[mix(.6,.85,u),mix(.1,.7,u),mix(-1,-.6,u)],t:IN,w:PLAT,c:.02}};
  aller('pigeon',{sexe:s,objets:{b1_tapis:TAP(.95,2.0,-.1)},fort:['fessiers'],aide:['fléchisseurs'],cam:{c:[0,.28,-.08],h:1.0,l:1.75,az:52,el:14},T:[.5,1.8,2.0,1.5],
   n:[['Départ','Une jambe repliée devant toi, l’autre tendue derrière.'],['Descente','Plie les coudes et descends la poitrine vers l’avant.'],['Maintien','Hanches de face, respire. Arrête si le genou fait mal.'],['Retour','Repousse le sol et redresse le buste.']]},()=>f);
}

{ // DISLOCATIONS D'ÉPAULES
  const s='m',f=v=>{const u=cl(v),ph=mix(20,334,u),X=.60+.05*ss(.3,.55,u),D=.988*LB[s],pr=[mix(0,-2,ss(.3,.6,u))+3*ss(.6,1,u)];let o={p:[0,.988,0],pr,sp:[0],hd:[-2],...deb(s,.13),t:IN,w:[0],c:1,e:[1,0,0],h:[X,1.0,.3]};
    for(let i=0;i<7;i++){const q=calc(s,o),S=q.p['upperarm01.L'],W=q.p['wrist.L'],x=(X-.02-S.x)/D,r=Math.sqrt(1-x*x),T=[S.x+D*x,S.y-D*r*c_(ph),S.z+D*r*s_(ph)];o={...o,h:o.h.map((c,i)=>c+T[i]-W.getComponent(i))}}return o};
  // bande tenue à deux mains, un bout dépasse de chaque main
  OBJ.b1_elastique=()=>{const g=new THREE.Group(),t=tige(.011,BLEU,14),a=tige(.011,BLEU,14),b=tige(.011,BLEU,14);g.add(t,a,b);g.userData.maj=p=>{const L=p.mainL,R=p.mainR,d=L.clone().sub(R).normalize();t.relie(L,R);a.relie(L,L.clone().addScaledVector(d,.09));b.relie(R,R.clone().addScaledVector(d,-.09))};return g};
  aller('dislocations-d-epaules',{sexe:s,objets:{b1_elastique:1},fort:['épaules'],aide:['pectoraux','trapèzes'],cam:{c:[0,1.08,0],h:2.45,l:1.75,az:42,el:6},T:[.5,2.6,.5,2.6],
   n:[['Départ','Élastique devant les cuisses, prise large, bras tendus.'],['Passage','Monte les bras puis passe-les derrière la tête, sans plier les coudes.'],['Derrière','Descends les mains derrière le dos, côtes basses.'],['Retour','Reviens par le même chemin. Écarte les mains si ça coince.']]},()=>f,24);
}
{ // ÉTIREMENT DES PECTORAUX À LA PORTE
  // encadrement de porte, effacé quand la vue passe derrière
  OBJ.b1_porte=o=>{const g=new THREE.Group(),m=BLANC.clone();m.transparent=true;const b=(x0,x1,y0,y1)=>{const q=mesh(new THREE.BoxGeometry(x1-x0,y1-y0,.08),m,(x0+x1)/2,(y0+y1)/2,o.z+.04);q.castShadow=false;g.add(q)};b(o.x,o.x+.62,0,2.25);b(o.x-1.0-.35,o.x-1.0,0,2.25);b(o.x-1.0,o.x,2.08,2.25);g.userData.maj=(p,_,an)=>{m.opacity=.62*(1-.72*ss(-.25,.15,Math.cos(an*D2R)));m.depthWrite=false};return g};
  const s='m',r=sk(s).r.L,l1=r.ua.length(),l2=r.fa.length(),z=.10,E=[.462,1.485,z-.048],f=u=>{const dz=mix(-.10,.095,u);
    const B=x=>({p:[x[0],x[1],x[2]],pr:[mix(1,3,u),mix(0,-7,u),0],sp:[mix(0,-5,u),mix(0,-6,u),0],hd:[mix(0,2,u),mix(0,8,u)],hL:[E[0],E[1]+l2+.07,z-.036],eL:[.3,-1,-.1],tL:IN,wL:[0,1,0,1,0],cL:[.02],hR:[x[0]-.27,.80,x[2]+.03],eR:[-.3,0,-1],tR:[.1,0,1],wR:[0],cR:[.25],gL:[-8,0],
      fR:[-.12,0,.30,0,-6,0],fL:[.10,.0,-.16,mix(12,26,u),6,0],k:[.08,0,1]});
    const x=resous(x=>{const S=calc(s,B(x)).p['upperarm01.L'];return[S.z-E[2]-dz,S.y-E[1]+.012,S.distanceTo(v3(E))-l1]},[0,.965,.0],15,.004);return avb(s,B(x),'L',E,plus(E,uni([0,1,-.085]),l2))};
  aller('etirement-des-pectoraux-a-la-porte',{sexe:s,objets:{b1_porte:{x:.415,z}},fort:['pectoraux'],aide:['épaules'],cam:{c:[.05,1.05,.05],h:2.4,l:1.75,az:-60,el:6},T:[.5,1.5,2.0,1.3],
   n:[['Départ','Avant-bras à plat sur le montant, coude à hauteur d’épaule.'],['Avance','Avance la poitrine dans l’ouverture, l’avant-bras ne bouge pas.'],['Maintien','Épaule basse, côtes rentrées, respire.'],['Retour','Recule doucement.']]},()=>f);
}
{ // ÉTIREMENT DU GRAND DORSAL
  const s='f',H=[.12,1.02,.70],f=u=>{const a=mix(26,80,u),B=z=>({p:[mix(.0,-.04,u),mix(.885,.755,u),z],pr:[a,mix(0,-4,u),mix(0,-5,u)],sp:[mix(0,8,u),mix(0,-8,u),mix(0,-10,u)],hd:[mix(-10,-2,u)],f:[.11,0,.08,0,8,0],k:[.12,0,1],hL:H,eL:[.75,-.8,0],tL:IN,wL:[0],cL:[1],gL:[mix(0,12,u),mix(0,6,u)]});
    const z=bis(z=>allonge(calc(s,B(z)),'L')-mix(158,172,u),.3,-.6);let o=B(z);const q=calc(s,o);return{...o,hR:lie(q,'root',[-.165,.085,.06]),eR:dirL(q,'root',[-1,.05,-.75]),tR:dirL(q,'root',[.1,.75,-.7]),wR:[0,1,...dirL(q,'root',[.25,-.45,1])],cR:[.18]}};
  aller('etirement-du-grand-dorsal',{sexe:s,objets:{barrebasse:{y:H[1],z:H[2],l:1.7}},fort:['dorsaux'],aide:['trapèzes','triceps'],cam:{c:[0,.74,.15],h:1.8,l:1.8,az:124,el:9},T:[.5,1.6,2.0,1.4],
   n:[['Départ','Accroche une main à la barre, genoux souples.'],['Recule','Recule les hanches et laisse le bras s’allonger.'],['Maintien','Bras dans l’axe du dos, respire dans les côtes.'],['Retour','Avance les hanches et redresse-toi.']]},()=>f);
}
{ // GLISSÉS AU MUR
  const s='f',D=F_,r=sk(s).r.L,l1=r.ua.length(),l2=r.fa.length(),zf=.02,zw=.325,ze=zw-.041,f=u=>{const dy=mix(-.055,.205,u),dx=mix(.035,.055,u),dz=Math.sqrt(l1*l1-dy*dy-dx*dx);
    const B=a=>{const L=(D.L1+D.L2)*.998,az_=zf-D.bz;return{p:[0,-D.by+L*c_(a),az_+L*s_(a)],pr:[a],sp:[mix(2,-2,u)],hd:[mix(-2,-8,u)],f:[.11,0,zf,0,6,0],k:[.06,0,1],h:[.2,1.6,zw-.03],e:[.1,-1,.6],t:[0,0,-1],w:[0],c:.12,g:[mix(-4,-6,u),0]}};
    let a=bis(a=>calc(s,B(a)).p['upperarm01.L'].z-(ze-dz),-4,16),o=B(a);
    for(let i=0;i<5;i++){const S=calc(s,o).p['upperarm01.L'],E=[S.x+dx,S.y+dy,ze],W=plus(E,uni([.03,1,.012]),l2);o=avb(s,o,'L',E,W);o={...o,hR:mir.h(o.hL),eR:mir.h(o.eL)};const h=o.hL;a=bis(a=>calc(s,{...o,...B(a),hL:h,hR:mir.h(h),eL:o.eL,eR:o.eR,h:h}).p['upperarm01.L'].z-(ze-dz),-4,16);const b=B(a);o={...b,h:o.hL,e:o.eL}}
    return o};
  aller('glisses-au-mur',{sexe:s,objets:{mur:{z:zw,l:1.5,h:2.3}},fort:['trapèzes','épaules'],aide:[],cam:{c:[0,1.0,.08],h:2.2,l:1.45,az:122,el:6},T:[.5,1.5,.6,1.6],
   n:[['Départ','Avant-bras à plat contre le mur, coudes sous les épaules.'],['Montée','Fais glisser les avant-bras vers le haut, épaules loin des oreilles.'],['Haut','Garde les avant-bras au mur et les côtes basses.'],['Descente','Redescends lentement, sans décoller les coudes.']]},()=>f);
}
{ // ROTATIONS CONTRÔLÉES D'ÉPAULE
  const s='m',dir=ph=>{const x=li([[0,.13],[60,.06],[120,.03],[180,.16],[225,.62],[262,.80],[305,.52],[345,.17],[360,.13]],((ph%360)+360)%360),r=Math.sqrt(1-x*x);return V(x,-r*c_(ph),r*s_(ph))},f=ph=>{const d=dir(ph),t=dir(ph+6).sub(dir(ph-6)).normalize(),up=ss(60,170,ph)*(1-ss(200,300,ph));
      const o={p:[0,.988,0],pr:[0],sp:[0],hd:[0],...deb(s,.13),hR:[-.285,.835,.06],eR:[-.35,0,-1],tR:[.15,0,1],cR:[.9],e:[0,0,-1],tL:t.toArray(),eL:t.clone().negate().toArray(),wL:[0],cL:[.95],gL:[0,mix(0,-6,ss(210,270,ph)*(1-ss(300,350,ph)))]};return bras(s,o,'L',d.toArray(),.99)};
  pret('rotations-controlees-d-epaule',{sexe:s,objets:{},fort:['épaules'],aide:['trapèzes'],cam:{c:[.08,1.08,0],h:2.5,l:1.6,az:52,el:6},boucle:1,debut:2.2,n:[[],[],[],[]],
   etapes:[[0,'Devant','Poing serré, monte le bras devant toi, buste immobile.',1.2],[2.2,'Au-dessus','Bras près de l’oreille, commence à tourner la paume vers l’extérieur.',3.2],[4.0,'Derrière','Descends en arrière, le plus loin possible.',5.0],[6.0,'Retour','Ramène le bras le long du corps, sans bouger le tronc.',6.8]]},
   ()=>{const L=[];for(let i=0;i<=36;i++){const u=i/36;L.push([u*7.6,f(360*u-14*Math.sin(2*Math.PI*u)*0)])}L[36][1]=L[0][1];return L});
}
{ // SUSPENSION PASSIVE
  const s='f',D=F_,f=(g,b=0)=>{const B=y=>{const p=[0,y,-.004];return{p,pr:[0],sp:[2+b],hd:[mix(0,6,g)],f:jambe(D,p,.08,3,6,40),k:[.04,0,1],h:[.215,2.42,0],e:[1,-.2,.4],t:IN,w:[0],c:1,g:[mix(-10,14,g)+b*.6,0]}};return B(bis(y=>allonge(calc(s,B(y)))-174,1.7,1.2))};
  pret('suspension-passive',{sexe:s,objets:{fixe:1},fort:['dorsaux','épaules'],aide:['avant-bras'],cam:{c:[0,1.5,0],h:2.35,l:1.7,az:34,el:2},boucle:1,debut:3,n:[[],[],[],[]],
   etapes:[[0,'Prise','Mains à largeur d’épaules, bras tendus.',.2],[.6,'Relâche','Laisse les épaules monter vers les oreilles.',1.6],[2.2,'Maintien','Le corps s’allonge, respire lentement.',3.6],[5.8,'Fin','Réengage doucement les épaules.',6.6]]},
   ()=>{const L=[[0,f(0)],[.6,f(0)],[1.0,f(.25)],[1.4,f(.6)],[1.8,f(.88)],[2.2,f(1)],[3.1,f(1,2)],[4.0,f(1)],[4.9,f(1,2)],[5.8,f(1)],[6.2,f(.75)],[6.6,f(.25)],[7,f(0)]];L[12][1]=L[0][1];return L});
}
}
