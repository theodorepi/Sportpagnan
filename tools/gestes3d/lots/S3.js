{ // ---------- LOT S3 : gestes techniques, projections et sol, à un ou deux personnages ----------
// Film : chaque membre est décrit dans un repère (R) : 'sol' (fixe au sol), 'root' (bassin), 'spine01' (buste), un autre os, ou '*os' (os de l'autre personnage).
// Une prise reste donc collée au corps qu'elle tient, un appui reste fixe au sol, et tout est recalculé à chaque image.
const v3=a=>V(...a),BUS='spine01',IDF={q:Q(),p:V()},SP=['spine05','spine04','spine03','spine02','spine01'],WT=[.16,.2,.22,.22,.2];
const EU=q=>{const e=new THREE.Euler().setFromQuaternion(q,'YXZ');return[e.x/D2R,e.y/D2R,e.z/D2R]};
const libre={m:[],f:[]},neuf=s=>{const q=Object.create(Perso.prototype);q.h={};for(const k of OS)q.h[k]=V(...C[s].h[k]);q.bones=OS.map(()=>({matrixWorld:{compose(){}}}));q.repos();return q},prend=s=>libre[s].pop()||neuf(s);
// sommets du tronc et de la tête, pour poser le corps au sol
const PEAU={},peau=s=>PEAU[s]??=(()=>{const c=C[s],P=dec(c.p,Int16Array),si=dec(C.si,Uint8Array),sw=dec(C.sw,Uint8Array),z=dec(c.z,Uint8Array),L=[],add=(x,y,zz,B)=>{L.push(B.map(([b,w])=>[b,w,V(x,y,zz).sub(V(...c.h[b]))]))};
  for(let i=0;i<N;i+=2){if(z[4*i+2]>237)continue;const B=[];let hors=0,W=0,cu=0;for(let k=0;k<4;k++){const w=sw[4*i+k]/255,b=OS[si[4*i+k]];if(!w)continue;if(/arm|wrist|finger|lowerleg|foot|toe/.test(b)){hors+=w;continue}if(/upperleg/.test(b))cu+=w;B.push([/upperleg/.test(b)?'root':b,w]);W+=w}if(hors>.25||cu>.6||!W)continue;add(P[3*i]/1e4,P[3*i+1]/1e4,P[3*i+2]/1e4,B.map(([b,w])=>[/clav|should/.test(b)?BUS:b,w/W]))}
  const tp=dec(c.tp,Int16Array);for(let i=0;i<tp.length/3;i+=9)add(tp[3*i]/1e4,tp[3*i+1]/1e4,tp[3*i+2]/1e4,[['head',1]]);return L})();
const basPeau=(q,s)=>{let m=9;const v=V();for(const B of peau(s)){let y=0;for(const[b,w,o]of B)y+=w*(v.copy(o).applyQuaternion(q.q[b]).y+q.p[b].y);if(y<m)m=y}for(const c of'LR')m=Math.min(m,v.copy(q.h['upperarm01.'+c]).sub(q.h[BUS]).applyQuaternion(q.q[BUS]).y+q.p[BUS].y-(s==='m'?.066:.054));return m};
const poseTronc=(q,s,p,qp,sp,hd)=>{q.q={};q.p={};q.put('root',qp,q.r.root.clone().applyQuaternion(qp).add(p));let par='root',r=qp;SP.forEach((k,i)=>{r=r.clone().multiply(euler(sp[0]*WT[i],sp[1]*WT[i],sp[2]*WT[i]));q.child(k,par,r);par=k});const hq=r.clone().multiply(euler(...hd));q.child('neck01',BUS,r.clone().slerp(hq,.5));q.child('head','neck01',hq)};
const poseJ=(q,c)=>{const L=q.r[c];return[L.th.length()*.9992,L.sh.length()*.9992]};
// jambe par ses segments : {A:cheville, kd:direction du genou} ou {K:genou, A:cheville} ou {tb,sb} directions cuisse et tibia dans le repère du bassin (tw,sw : monde) ; pf = pointe, F = angles du pied imposés, rl = roulis
const jbq=(q,c,d)=>{const H=q.child('upperleg01.'+c,'root'),qp=q.q.root,[l1,l2]=poseJ(q,c);let td,sd;
  if(d.kd){const A=v3(d.A),u=A.clone().sub(H),l=Math.min(u.length(),(l1+l2)*.999);u.normalize();const w=v3(d.kd);w.addScaledVector(u,-w.dot(u)).normalize();const co=cl((l1*l1+l*l-l2*l2)/(2*l1*l),-1,1);td=u.clone().multiplyScalar(co).addScaledVector(w,Math.sqrt(1-co*co));sd=H.clone().addScaledVector(u,l).sub(H.clone().addScaledVector(td,l1)).normalize()}
  else{td=d.K?v3(d.K).sub(H).normalize():d.tw?v3(d.tw).normalize():v3(d.tb).normalize().applyQuaternion(qp)}
  const K=H.clone().addScaledVector(td,l1);sd??=d.A?v3(d.A).sub(K).normalize():d.sw?v3(d.sw).normalize():v3(d.sb).normalize().applyQuaternion(qp);const A=K.clone().addScaledVector(sd,l2);
  let n=td.clone().addScaledVector(sd,-td.dot(sd));if(d.n){const w=v3(d.n);w.addScaledVector(sd,-w.dot(sd)).normalize();n.multiplyScalar(4).add(w)}n.normalize();
  const y=sd.clone().negate(),x=y.clone().cross(n).normalize(),qf=d.F?euler(...d.F):Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,n)).multiply(euler(d.pf||0,d.ly||0,d.rl||0));
  const u=A.clone().sub(H).normalize(),k=K.clone().sub(H);k.addScaledVector(u,-k.dot(u));if(k.length()<.03&&d.n)k.copy(n);k.normalize();return{b:q.r[c].ball.clone().applyQuaternion(qf).add(A),q:qf,k}};
const herm=(T,L,i,t)=>{ // courbe sans dépassement ; L[j] absent = tangente nulle
  const h=T(i+1)-T(i),u=(t-T(i))/h,u2=u*u,u3=u2*u,A=L(i),B=L(i+1),P=L(i-1),N_=L(i+2),m=(x,y,z,ha,hb)=>{const s0=(y-x)/ha,s1=(z-y)/hb;return s0*s1<=0?0:3*(ha+hb)/((2*hb+ha)/s0+(hb+2*ha)/s1)};
  return A.map((a,j)=>{const b=B[j],ma=P?m(P[j],a,b,T(i)-T(i-1),h):0,mb=N_?m(a,b,N_[j],h,T(i+2)-T(i+1)):0;return(2*u3-3*u2+1)*a+(u3-2*u2+u)*h*ma+(3*u2-2*u3)*b+(u3-u2)*h*mb})};
class Film{
  constructor(D,boucle,A,B){this.D=D;this.boucle=boucle;this.W={A,B};for(const w of'AB'){const X=this.W[w];if(!X)continue;let c={};X.K=X.k.map(([t,o])=>{const n={...c};
      if(o.p||o.pr)n.T={...(c.T||{}),...(o.p&&{p:o.p}),...(o.pr&&{pr:o.pr}),R:o.R||'sol'};for(const k of['sp','hd'])if(o[k])n[k]=[0,1,2].map(i=>o[k][i]||0);if(o.sol!=null)n.sol=[o.sol];n.sp??=[0,0,0];n.hd??=[0,0,0];n.sol??=[0];
      for(const[a,l]of[['b','b'],['j','j']])if(o[a]){n[l+'L']={...o[a]};const M=x=>[-x[0],x[1],x[2]],m={...o[a]};for(const k of['h','e','eb','t','d','k','A','K','kd','tb','sb','tw','sw','n'])if(m[k])m[k]=M(m[k]);if(m.f)m.f=mir.f([0,0,0,0,0,0].map((v,i)=>m.f[i]||0));if(m.F)m.F=[m.F[0],-m.F[1],-m.F[2]];if(m.R)m.R=m.R.replace(/\.L$/,'.R');if(m.axe)m.axe=m.axe.map(x=>typeof x==='string'?x.replace(/\.([LR])$/,(_,c)=>c==='L'?'.R':'.L'):x);n[l+'R']=m}
      for(const k of['bL','bR','jL','jR'])if(o[k])n[k]=o[k];c=n;return{t,o:n}});X.lie=new Map()}}
  // --- états : un squelette par personnage, parties calculées à la demande
  ouvre(t){const S={t,err:{},fait:{}};for(const w in this.W)if(this.W[w])S[w]=prend(this.W[w].s);return S}
  ferme(S){for(const w in this.W)if(this.W[w])libre[this.W[w].s].push(S[w])}
  repere(S,w,R){if(R==='sol')return IDF;if(R[0]==='*'){w=w==='A'?'B':'A';R=R.slice(1)}const c=R.slice(-1),part=/\.[LR]$/.test(R)?(/leg|foot|toe/.test(R)?'j':'b')+c:'T';this.part(S,w,part);return{q:S[w].q[R],p:S[w].p[R]}}
  seg(X,t){const K=X.K;let i=0;while(i<K.length-2&&t>=K[i+1].t)i++;return i}
  ix(X,i){const n=X.K.length;if(i>=0&&i<n)return i;if(!this.boucle)return-1;return i<0?n-1+i:i-n+1}
  tps(X){const n=X.K.length;return i=>i<0?this.boucle?X.K[n-1+i].t-this.D:-1:i>=n?this.boucle?X.K[i-n+1].t+this.D:this.D+1:X.K[i].t}
  valeur(S,w,ch){const X=this.W[w],i=this.seg(X,S.t);return herm(this.tps(X),j=>{const q=this.ix(X,j);return q<0?null:X.K[q].o[ch]},i,S.t)}
  // valeurs d'une clé, ramenées dans son repère
  noue(w,i,ch){const X=this.W[w];let o=X.K[i].o[ch];const cle=o;let r=X.lie.get(o);if(r)return r;let i0=i;while(i0>0&&X.K[i0-1].o[ch]===o)i0--;const S=this.ouvre(X.K[i0].t);
    if(o.axe){const[a,b,u,sg=1,ec=.034]=o.axe,P0=this.repere(S,w,a).p,P1=this.repere(S,w,b).p,t=P1.clone().sub(P0).normalize().multiplyScalar(sg),d=v3(o.d||[0,0,1]);d.addScaledVector(t,-d.dot(t)).normalize();const pn=t.clone().cross(d).multiplyScalar(ch[1]==='L'?1:-1);o={...o,R:a,h:P0.clone().lerp(P1,u).addScaledVector(pn,ec).toArray(),t:t.toArray(),d:d.toArray(),c:o.c??.6,m:o.m??1}}
    const R=o.R||'sol',F=R==='sol'||o.lo&&ch!=='T'?IDF:this.repere(S,w,R),qi=F.q.clone().invert(),pt=a=>(o.lo?v3(a):v3(a).sub(F.p).applyQuaternion(qi)).toArray(),di=a=>v3(a).normalize().applyQuaternion(qi).toArray();
    if(ch==='T'){const q=qi.clone().multiply(euler(...[0,1,2].map(j=>o.pr[j]||0)));r={R,v:pt(o.p),q:q.toArray()}}
    else if(ch[0]==='b'){this.part(S,w,'T');const qb=S[w].q[BUS].clone().invert();r={R,v:[...pt(o.h),...di(o.t||[0,0,1]),...(o.d?di(o.d):[0,0,0])],d:!!o.d,x:[o.d?(o.m??1):0,o.fl||0,o.c??.25,o.g?.[0]||0,o.g?.[1]||0],e:o.eb?v3(o.eb).normalize().toArray():v3(o.e||[0,-1,-.3]).normalize().applyQuaternion(qb).toArray()}}
    else{this.part(S,w,'T');let b,q,k;if(o.f){b=v3(o.f);q=euler(o.f[3]||0,o.f[4]||0,o.f[5]||0);k=o.k?v3(o.k):V(s_(o.f[4]||0),0,c_(o.f[4]||0))}else({b,q,k}=jbq(S[w],ch[1],o));const kR=R==='sol'?'sol':'root',G=this.repere(S,w,kR).q.clone().invert();
      r={R,v:pt(b.toArray()),q:qi.clone().multiply(q).toArray(),kR,k:k.normalize().applyQuaternion(G).toArray()}}
    this.ferme(S);X.lie.set(cle,r);return r}
  part(S,w,ch){const id=w+ch;if(S.fait[id])return;S.fait[id]=1;const X=this.W[w],q=S[w],i=this.seg(X,S.t),T=this.tps(X),B=j=>{const n=this.ix(X,j);return n<0||!X.K[n].o[ch]?null:this.noue(w,n,ch)};
    if(ch!=='T')this.part(S,w,'T');const a=B(i),b=B(i+1),u=cl((S.t-T(i))/(T(i+1)-T(i))),e=u*u*(3-2*u);
    // canal f dans le repère cR, mêmes repères = courbe, sinon fondu entre les deux
    const mix_=(f,cR,mon)=>{if(a[cR]===b[cR]){const A=f(a),v=herm(T,j=>{const z=j===i?a:j===i+1?b:B(j);if(!z||z[cR]!==a[cR])return null;let g=f(z);if(g.length===4){const A0=A;if(g.reduce((s,x,n)=>s+x*A0[n],0)<0)g=g.map(x=>-x)}return g},i,S.t);return mon(v,this.repere(S,w,a[cR]))}
      const A=mon(f(a),this.repere(S,w,a[cR])),Z=mon(f(b),this.repere(S,w,b[cR]));if(A.isQuaternion)return A.slerp(Z,e);return A.lerp(Z,e)};
    const pt=(v,F)=>v3(v).applyQuaternion(F.q).add(F.p),di=(v,F)=>v3(v).applyQuaternion(F.q),qu=(v,F)=>F.q.clone().multiply(new THREE.Quaternion(...v).normalize());
    if(ch==='T'){const p=mix_(z=>z.v,'R',pt),qp=mix_(z=>z.q,'R',qu);if(X.roule&&!S.brut){const d=this.derive(w,S.t);p.x+=d[0];p.z+=d[1]}const sp=this.valeur(S,w,'sp'),hd=this.valeur(S,w,'hd'),so=this.valeur(S,w,'sol')[0];poseTronc(q,X.s,p,qp,sp,hd);
      if(p.y<.75||so){const m=basPeau(q,X.s),d=so*(-.004-m)+(1-so)*Math.max(0,-.004-m);if(d){p.y+=d;for(const k in q.p)q.p[k].y+=d}}X.o={p:p.toArray(),pr:EU(qp),sp,hd};(S.o??={})[w]=X.o}
    else if(ch[0]==='b'){const c=ch[1],o=S.o[w],h=mix_(z=>z.v.slice(0,3),'R',pt),t=mix_(z=>z.v.slice(3,6),'R',di),x=herm(T,j=>B(j)?.x,i,S.t),er=herm(T,j=>B(j)?.e,i,S.t);let d=a.d&&b.d?mix_(z=>z.v.slice(6,9),'R',di):a.d||b.d?di((a.d?a:b).v.slice(6,9),this.repere(S,w,(a.d?a:b).R)):V(0,0,1);
      const ew=v3(er).normalize().applyQuaternion(q.q[BUS]);o['h'+c]=h.toArray();o['e'+c]=ew.toArray();o['t'+c]=t.normalize().toArray();o['w'+c]=[x[1],x[0],...d.normalize().toArray()];o['c'+c]=[x[2]];o['g'+c]=[x[3],x[4]];q.arm(c,o['h'+c],o['e'+c],o['t'+c],o['w'+c],x[2],o['g'+c],q.q[BUS],S.err)}
    else{const c=ch[1],o=S.o[w],b_=mix_(z=>z.v,'R',pt),qf=mix_(z=>z.q,'R',qu),k=mix_(z=>z.k,'kR',di).normalize();o['f'+c]=[...b_.toArray(),...EU(qf)];o['k'+c]=k.toArray();q.leg(c,o['f'+c],o['k'+c],q.q.root,S.err)}}
  // roulade sans glisser : le point du dos qui touche le sol ne bouge pas, le bassin avance d'autant
  derive(w,t){const X=this.W[w],[a,b]=X.roule,n=Math.round((b-a)*120);if(!X.der){const L=[[0,0]],P=peau(X.s),lieu=S=>P.map(B=>{let x=0,y=0,z=0;const v=V();for(const[k,g,o]of B){v.copy(o).applyQuaternion(S[w].q[k]).add(S[w].p[k]);x+=g*v.x;y+=g*v.y;z+=g*v.z}return[x,y,z]});let av=null;for(let i=0;i<=n;i++){const S=this.ouvre(a+(b-a)*i/n);S.brut=1;this.part(S,w,'T');const c=lieu(S);this.ferme(S);if(av){let m=9;for(const q of av)m=Math.min(m,q[1]);let W=0,x=0,z=0;av.forEach((q,j)=>{const g=Math.max(0,1-(q[1]-m)/.012);if(g){W+=g;x+=g*(c[j][0]-q[0]);z+=g*(c[j][2]-q[2])}});const l=L[L.length-1];L.push([l[0]-x/W,l[1]-z/W])}av=c}X.der=L}
    const L=X.der,u=cl((t-a)/(b-a))*n,i=Math.min(n-1,Math.floor(u)),f=u-i;return[0,1].map(k=>L[i][k]+(L[i+1][k]-L[i][k])*f)}
  at(t){t=this.boucle?((t%this.D)+this.D)%this.D:cl(t,0,this.D);if(this.vu?.t===t)return this.vu;const S=this.ouvre(t);for(const w in this.W)if(this.W[w])for(const c of['T','jL','jR','bL','bR'])this.part(S,w,c);this.ferme(S);return this.vu={t,...S.o}}
}
// g(id, réglages, clés du premier, clés du second) ; les clés sont construites à la première ouverture
const g=(id,o,A,B)=>{const D=o.D;let F=null;const fi=()=>F??=(()=>{const f=new Film(D,!!o.boucle,{s:o.sexe,k:A(),roule:o.roule},B&&{s:o.sexe==='m'?'f':'m',k:B(),roule:o.roule2});return f})();
  const x={T:[.5,1,.5,1],n:[[],[],[],[]],debut:o.etapes[1]?.[3]??1,...o,k:[[0,{}],[D,{}]],pre(q,t){Object.assign(q,fi().at(t).A)}};if(B)x.duo={sexe:o.sexe==='m'?'f':'m',k:[[0,{}],[D,{}]],pre(q,t){Object.assign(q,fi().at(t).B)}};ajoute(id,x)};
// tapis de judo : mince, les appuis calculés au sol restent visibles dessus
OBJ.s3_tapis=o=>mesh(new THREE.BoxGeometry(o.w,.004,o.l),TAPIS,o.x||0,-.0005,o.z||0);
const TAP=(w,l,z=0,x=0)=>({s3_tapis:{w,l,z,x}}),PLAT={c:.03};
//<outils2
// orientation du bassin par ses axes : ax = direction du dos (vers la tête), av = direction du ventre
const O=(ax,av)=>{const y=v3(ax).normalize(),z=v3(av);z.addScaledVector(y,-z.dot(y)).normalize();return EU(Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(y.clone().cross(z),y,z)))};
const PLA=(x,z,o={})=>({h:[x,.036,z],t:[-1,0,0],d:[0,0,1],c:.03,e:[.5,-.1,-1],...o}); // main gauche à plat au sol
// tangage puis roulis autour de l'axe de marche
const RO=(th,ro=0,la=0)=>EU(euler(0,la,0).multiply(euler(0,0,ro)).multiply(euler(th,0,0)));
// même clé en miroir gauche-droite, décalée de dz
const mirr=(o,dz=0)=>{const n={},X=x=>[-x[0],x[1],x[2]];for(const k in o){const v=o[k];if(k==='p')n.p=[-v[0],v[1],v[2]+dz];else if(k==='pr'||k==='sp'||k==='hd')n[k]=[v[0],-(v[1]||0),-(v[2]||0)];else if(/^[bj][LR]$/.test(k)){const m={...v},w=!v.lo;for(const q of['h','e','eb','t','d','k','A','K','kd','tb','sb','tw','sw','n'])if(m[q]){m[q]=X(m[q]);if('hAK'.includes(q)&&w)m[q][2]+=dz}if(m.f){m.f=mir.f([0,0,0,0,0,0].map((_,i)=>v.f[i]||0));m.f[2]+=dz}if(m.F)m.F=[m.F[0],-m.F[1],-m.F[2]];if(m.R)m.R=m.R.replace(/\.([LR])$/,(_,c)=>c==='L'?'.R':'.L');n[k[0]+(k[1]==='L'?'R':'L')]=m}else n[k]=v}return n};
// main à plat au sol, doigts vers l'azimut az (0 devant, 90 à gauche)
const PL=(c,x,z,az,o={})=>{const f=[s_(az),0,c_(az)],q=c==='L'?-1:1;return{h:[x,.036,z],t:[q*f[2],0,-q*f[0]],d:f,c:.03,...o}};
// garde de judo (kumi-kata), l'un en za face à +z, l'autre en zb face à -z : main droite au revers, main gauche à la manche droite, sous le coude. T = tori (s), U = l'autre (u)
const prises=(s,u,za,zb)=>{const Y={m:1.33,f:1.22},P={m:.165,f:.13},rev=(q,z,sg)=>({R:'*spine01',h:[sg*-.075,Y[q],z+sg*-(P[q]+.035)],t:[sg*.35,1,0],d:[sg*.1,.35,sg],e:[sg*-.9,-1,sg*-.2],c:.95}),man=sg=>({axe:['*lowerarm01.R','*wrist.R',.10,-1],d:[sg*-.5,.15,sg*.8],e:[sg*.8,-1,sg*-.3],c:.7});return{TR:rev(u,zb,1),TL:man(1),UR:rev(s,za,-1),UL:man(-1)}};
//>outils2
//<sprawl
{ // SPRAWL
  const G={p:[0,.80,-.08],pr:[34],sp:[12],hd:[-32],jL:{f:[.18,0,.24,0,10]},jR:{f:[-.18,0,-.04,12,-12]},b:{R:BUS,h:[.2,.93,.42],e:[.6,-1,-.4],t:[-.6,.8,0],d:[-.1,.25,1],c:.25}};
  g('sprawl',{sexe:'m',objets:TAP(1.6,2.6,-.35),D:3,boucle:1,lent:.5,fort:['fessiers','quadriceps','épaules'],aide:['lombaires','abdos','triceps'],nom:'Sprawl, défense contre l’amenée au sol',cam:{c:[0,.55,-.35],h:1.6,l:2.35,az:62,el:9},debut:1.2,
   etapes:[[0,'Garde basse','Jambes fléchies, dos plat, mains devant toi.',.2],[.45,'Mains au sol','Pose les mains et jette les deux jambes derrière.',.8],[.95,'Hanches au sol','Laisse tomber les hanches, poitrine et tête hautes.',1.25],[1.55,'Retour','Pousse le sol et ramène vite les pieds sous toi.',1.95]]},()=>[[0,G],[.38,{}],
   [.6,{p:[0,.63,-.17],pr:[60],sp:[14],hd:[-34],b:{h:[.26,.13,.42],t:[-1,.2,0],d:[-.05,-.35,1],c:.05,e:[.6,-.1,-1]}}],
   [.70,{p:[0,.61,-.20],pr:[68],b:PLA(.26,.36),jL:{f:[.19,.015,.22,30,8]},jR:{f:[-.19,.015,-.05,38,-8]}}],
   [.88,{p:[0,.50,-.28],pr:[67],sp:[6],jL:{f:[.24,.13,-.55,62,4]},jR:{f:[-.24,.13,-.62,62,-4]}}],
   [1.0,{p:[0,.28,-.34],pr:[66],sp:[-8],hd:[-22],jL:{f:[.29,.025,-1.16,66,6],k:[.2,-1,.2]},jR:{f:[-.29,.025,-1.16,66,-6],k:[-.2,-1,.2]}}],
   [1.14,{p:[0,.228,-.33],pr:[66],sp:[-34],hd:[-16]}],[1.5,{}],
   [1.72,{p:[0,.40,-.27],pr:[70],sp:[-2],hd:[-26]}],
   [1.88,{p:[0,.60,-.23],pr:[74],sp:[12],jL:{f:[.23,.12,-.5,58,4],k:[.3,-.3,1]},jR:{f:[-.23,.12,-.6,58,-4],k:[-.3,-.3,1]}}],
   [2.04,{p:[0,.61,-.20],pr:[69],sp:[14],jL:{f:[.18,0,.24,0,10]},jR:{f:[-.18,0,-.04,12,-12]}}],
   [2.12,{p:[0,.63,-.18],pr:[64]}],[2.28,{p:[0,.71,-.13],pr:[48],b:{R:BUS,h:[.25,.70,.38],t:[-.9,.5,0],d:[-.05,-.2,1],c:.15,e:[.6,-.6,-.7]}}],[2.55,G],[3,G]]);
}
//>sprawl
//<double
{ // ENTRÉE EN DOUBLE JAMBE
  const G={p:[0,.80,-.42],pr:[26],sp:[10],hd:[-24],jL:{f:[.13,0,-.17,0,6]},jR:{f:[-.15,0,-.52,14,-14]},b:{R:BUS,h:[.17,.90,.02],e:[.6,-1,-.4],t:[-.5,.85,0],d:[-.1,.3,1],c:.25}};
  g('entree-double-jambe',{sexe:'f',objets:TAP(1.5,2.9,.15),D:3.9,boucle:1,lent:.55,fort:['quadriceps','fessiers'],aide:['ischios','mollets','épaules','abdos'],nom:'Entrée en double jambe',cam:{c:[0,.62,.2],h:1.55,l:2.3,az:58,el:8},debut:1.6,
   etapes:[[0,'Garde','Pied gauche devant, dos plat, regard devant.',.2],[.45,'Changement de niveau','Plie les jambes, le buste reste droit.',.8],[.85,'Pas pénétrant','Grand pas du pied avant, le genou frôle le sol.',1.3],[1.45,'Saisie','Le pied arrière passe devant, tête haute, bras autour des deux genoux.',1.85],[2.2,'Retour','Pousse sur la jambe avant et reprends ta garde.',2.8]]},()=>[[0,G],[.4,{}],
   [.8,{p:[0,.60,-.40],pr:[30],sp:[8],hd:[-26],b:{R:BUS,h:[.18,.66,.06],e:[.6,-1,-.5],t:[-.5,.85,0],d:[-.1,.2,1],c:.2}}],
   [.98,{p:[.01,.56,-.16],pr:[28],jL:{f:[.12,.06,.02,-4,4]},jR:{f:[-.15,0,-.52,34,-12]}}],
   [1.12,{p:[.02,.51,.08],pr:[24],jL:{f:[.12,.0,.12,12,2]},jR:{f:[-.15,.005,-.52,56,-8],k:[-.2,-.3,1]},b:{R:BUS,h:[.2,.6,.56],e:[.8,-.7,-.4],t:[-.3,1,0],d:[-.05,.05,1],c:.15}}],
   [1.32,{p:[.02,.478,.42],pr:[18],jL:{f:[.12,.02,.12,68,0],k:[.05,-.3,1]},jR:{f:[-.24,.10,.18,42,-6],k:[-.2,.1,1]},b:{R:BUS,h:[.26,.56,.88],e:[.9,-.6,-.4],t:[-.2,1,.1],d:[-.2,0,1],c:.12}}],
   [1.52,{p:[.0,.475,.56],pr:[22],sp:[6],hd:[-22],jL:{f:[.12,.04,.12,84,0],k:[.05,-.3,1]},jR:{f:[-.25,0,.95,0,-10],k:[-.25,.2,1]},b:{h:[.20,.50,1.05],e:[1,-.4,-.3],t:[0,1,.15],d:[-.75,-.05,.65],c:.2}}],
   [1.75,{p:[.0,.472,.60],pr:[24],b:{h:[.10,.48,.98],e:[1,-.15,-.2],t:[0,1,.1],d:[-1,-.05,.1],c:.45}}],[2.15,{}],
   [2.45,{p:[-.02,.62,.38],pr:[24],sp:[8],hd:[-22],jL:{f:[.12,.01,.12,42,2],k:[.1,0,1]},b:{R:BUS,h:[.17,.72,.76],e:[.7,-.9,-.4],t:[-.3,1,0],d:[-.2,.15,1],c:.25}}],
   [2.68,{p:[0,.70,.08],pr:[28],b:{...G.b,h:[.17,.84,.50]},jL:{f:[.12,0,.12,6,3]},jR:{f:[-.21,.07,.40,10,-12]}}],
   [2.92,{p:[0,.75,-.14],pr:[28],jR:{f:[-.15,0,-.52,24,-14]}}],
   [3.08,{p:[0,.78,-.30],jL:{f:[.13,.05,-.02,4,4]}}],[3.25,{...G,p:[0,.785,-.41]}],[3.5,G],[3.9,G]]);
}
//>double
//<simple
{ // ENTRÉE EN SIMPLE JAMBE : la jambe attaquée serait la jambe droite avancée d'un adversaire, un peu à gauche
  const G={p:[0,.88,-.34],pr:[28],sp:[10],hd:[-26],jL:{f:[.15,0,-.03,0,8]},jR:{f:[-.17,0,-.36,14,-14]},b:{R:BUS,h:[.19,1.0,.16],e:[.6,-1,-.4],t:[-.5,.85,0],d:[-.1,.3,1],c:.25}};
  g('entree-simple-jambe',{sexe:'m',objets:TAP(1.7,2.5,.1),D:4.0,boucle:1,lent:.6,fort:['quadriceps','fessiers'],aide:['dorsaux','biceps','ischios','adducteurs'],nom:'Entrée en simple jambe',cam:{c:[0,.75,.05],h:1.85,l:2.0,az:48,el:8},debut:2.2,
   etapes:[[0,'Garde','Pied gauche devant, dos plat, mains devant toi.',.2],[.5,'Pas à l’extérieur','Descends de niveau et avance le pied gauche à côté de la jambe visée.',1.05],[1.2,'Saisie','Joins les mains derrière le genou, tête haute et collée.',1.5],[1.7,'Jambe levée','Redresse-toi, la jambe serrée entre tes cuisses et ta poitrine.',2.3],[2.8,'Retour','Lâche et recule en garde.',3.3]]},()=>[[0,G],[.45,{}],
   [.8,{p:[.02,.68,-.24],pr:[34],sp:[10],hd:[-30],jL:{f:[.18,.05,.14,-4,10]},jR:{f:[-.17,0,-.36,24,-14]},b:{R:BUS,h:[.21,.74,.32],e:[.7,-1,-.4],t:[-.4,.9,0],d:[-.05,.1,1],c:.2}}],
   [.98,{p:[.05,.60,.0],pr:[36],jL:{f:[.22,0,.34,0,12]},jR:{f:[-.17,.005,-.36,46,-12]},b:{R:BUS,h:[.22,.58,.55],e:[.9,-.6,-.4],t:[-.2,1,0],d:[-.2,0,1],c:.15}}],
   [1.22,{p:[.05,.58,.07],pr:[38],jR:{f:[-.17,.05,-.10,24,-12]},bL:{h:[.13,.50,.60],e:[1,-.3,-.3],t:[0,1,0],d:[-1,0,.15],c:.45},bR:{h:[-.05,.53,.57],e:[-1,-.3,-.3],t:[0,1,0],d:[1,0,.2],c:.45}}],
   [1.42,{p:[.03,.60,.08],pr:[34],jR:{f:[-.19,0,.10,0,-16]},bL:{h:[.075,.50,.56],e:[1,-.3,-.3],t:[0,1,0],d:[-1,0,.1],c:.75},bR:{h:[.01,.50,.535],e:[-1,-.3,-.3],t:[0,1,0],d:[1,0,.1],c:.75}}],[1.62,{}],
   [2.15,{p:[.02,.86,.04],pr:[14],sp:[8],hd:[-12],bL:{h:[.055,.98,.36],e:[1,-.7,-.3],t:[0,1,.2],d:[-1,.1,.1],c:.75},bR:{h:[-.01,.97,.335],e:[-1,-.7,-.3],t:[0,1,.2],d:[1,.1,.1],c:.75}}],[2.75,{}],
   [3.0,{p:[.0,.86,-.03],pr:[20],sp:[8],hd:[-18],jR:{f:[-.18,.05,-.16,14,-15]},b:{R:BUS,h:[.17,1.0,.42],e:[.7,-1,-.4],t:[-.4,.9,0],d:[-.2,.3,1],c:.3}}],
   [3.18,{p:[0,.86,-.16],pr:[24],jR:{f:[-.17,0,-.36,18,-14]}}],[3.36,{p:[0,.87,-.27],pr:[27],jL:{f:[.18,.05,.14,2,10]},b:G.b}],[3.54,{...G,p:[0,.875,-.33]}],[3.75,G],[4,G]]);
}
//>simple
//<releve
{ // RELEVÉ TECHNIQUE : main droite et pied gauche restent au sol pendant que la jambe droite repasse dessous
  const GH=(y,z)=>({R:BUS,h:[.13,y,z],e:[.7,-1,-.2],t:[-.4,.9,0],d:[-.1,.6,1],c:.2});
  const A={p:[0,.12,0],pr:O([-.10,.9,-.45],[0,.45,.9]),sp:[24],hd:[4,8],jL:{f:[.14,0,.43,0,6],k:[.1,1,.5]},jR:{A:[-.20,.07,.42],kd:[-1,.35,.2],F:[-10,-38,-55]},
   bR:PL('R',-.40,-.27,-140,{e:[-.7,.1,-1]}),bL:GH(.52,.40)};
  const S={p:[-.02,.76,.08],pr:[24],sp:[10],hd:[-22],jR:{f:[-.17,0,-.24,18,-14]},bR:{R:BUS,h:[-.18,.95,.50],e:[-.7,-1,-.4],t:[.5,.85,0],d:[.1,.35,1],c:.25},bL:{R:BUS,h:[.17,.97,.60],e:[.7,-1,-.4],t:[-.5,.85,0],d:[-.1,.35,1],c:.25}};
  const M={p:[-.03,.31,.03],pr:O([-.55,.66,-.45],[.25,.4,1]),sp:[10],hd:[-6,16,-14],jR:{A:[-.14,.15,.26],kd:[-1,.35,.2],F:[8,-25,-30]}},
   N_={p:[-.03,.43,.0],pr:O([-.68,.50,-.40],[.25,.2,1]),sp:[8],hd:[-10,18,-22],jR:{A:[-.13,.17,-.04],kd:[-.6,-.1,1],F:[34,-14,-6]}},
   P={p:[-.04,.47,-.02],pr:O([-.80,.40,-.30],[.25,.0,1]),sp:[8],hd:[-12,18,-28],jR:{f:[-.17,0,-.24,36,-14]}},W={p:[-.03,.60,.05],pr:O([-.28,.74,.42],[.1,-.3,1]),sp:[12],hd:[-22,4,-6],bR:{R:BUS,h:[-.33,.60,.16],t:[.8,.4,.3],d:[-.1,-.5,1],c:.12,e:[-.7,-.4,-.8]}};
  g('releve-technique',{sexe:'f',objets:TAP(1.6,2.0,.05,-.05),D:4.8,boucle:1,lent:.75,fort:['quadriceps','fessiers','épaules'],aide:['triceps','abdos','obliques'],nom:'Relevé technique',cam:{c:[-.05,.72,.08],h:1.75,l:1.7,az:-42,el:10},debut:1.35,
   etapes:[[0,'Assis en garde','Pied gauche à plat, main droite derrière toi, main gauche devant le visage.',.2],[.6,'Hanches levées','Pousse sur la main droite et le pied gauche.',1.1],[1.25,'Jambe dessous','Repasse la jambe droite sous toi, loin derrière.',1.7],[1.95,'Debout','Lâche la main et remonte en garde.',2.7],[3.1,'Retour','Refais le chemin inverse, sans te laisser tomber.',3.9]]},()=>[[0,A],[.45,{}],[1.05,{...M,bL:A.bL}],[1.35,N_],[1.62,P],[1.8,{p:[-.04,.49,-.01]}],[2.1,W],[2.55,S],[3.0,S],[3.4,{...W,bL:A.bL}],[3.68,{...P,p:[-.04,.49,-.01],bR:A.bR}],[3.8,P],[4.02,N_],[4.24,M],[4.62,A],[4.8,A]]);
}
//>releve
//<fuite
{ // FUITE DE HANCHES : un côté puis l'autre, le corps remonte vers la tête
  const PA=.33,B0=z=>({p:[0,.12,z],pr:O([0,0,-1],[0,1,0]),sp:[16],hd:[14],sol:1,jL:{f:[.15,0,z+.46,0,6],k:[.12,1,.2]},jR:{f:[-.15,0,z+.46,0,-6],k:[-.12,1,.2]},b:{R:BUS,h:[.13,.42,z-.24],e:[1,-.5,.5],t:[0,.2,-1],d:[-.5,.75,.35],c:.2}});
  const T1={p:[.05,.14,-.01],pr:O([-.12,-.02,-1],[-.72,.70,.05]),sp:[18],hd:[14,0,-10],jR:{A:[-.24,.075,.42],kd:[-1,.25,.1],F:[-10,30,75]},
     bL:{R:BUS,h:[-.16,.36,-.10],e:[.5,.9,.3],t:[0,.3,-1],d:[-.8,.0,.5],c:.12},bR:{R:BUS,h:[-.36,.13,-.16],e:[-.8,.2,-.3],t:[0,1,-.1],d:[-.5,.05,.85],c:.12}},
   T2={p:[.33,.14,-.20],pr:O([-.72,.02,-.70],[-.68,.10,.72]),sp:[30],hd:[10,0,-14],jL:{f:[.15,0,.46,16,6],k:[-.5,.8,.4]},jR:{A:[-.02,.075,.42],kd:[-1,.05,.25],F:[-10,40,82]},
     bL:{R:BUS,h:[-.30,.30,.05],e:[.3,.9,-.3],t:[.3,.4,-1],d:[-.5,-.05,.85],c:.1},bR:{R:BUS,h:[-.44,.10,-.10],e:[-.8,.2,-.5],t:[.2,1,-.1],d:[-.3,.02,.95],c:.1}},
   T3={b:{R:BUS,h:[.13,.42,-.52],e:[1,-.5,.5],t:[0,.2,-1],d:[-.5,.75,.35],c:.2},p:[.10,.13,-.30],pr:O([-.22,0,-1],[-.35,.93,.1]),sp:[24],hd:[14],jL:{f:[.16,.06,.24,8,6],k:[.05,1,.3]},jR:{f:[-.17,.05,.28,0,-20],k:[-.4,1,.2]}};
  const un=(m,t,dz)=>[[t,m(T1,dz)],[t+.42,m(T2,dz)],[t+.62,m({p:[.34,.14,-.205]},dz)],[t+1.0,m(T3,dz)]],id=(o,d)=>o;
  g('fuite-de-hanches',{sexe:'m',objets:TAP(1.7,3.0,-.35),D:4.5,fondu:1,lent:.75,fort:['fessiers','obliques'],aide:['quadriceps','abdos','ischios'],nom:'Fuite de hanches',cam:{c:[0,.15,-.38],h:1.5,l:2.2,az:28,el:36},debut:1.05,
   etapes:[[0,'Départ','Sur le dos, pieds près des fesses, coudes serrés.',.2],[.35,'Bascule','Tourne-toi sur l’épaule, un pied pousse le sol.',.72],[.75,'Fuite','Chasse les hanches en arrière, les mains repoussent vers les genoux.',1.2],[1.4,'Retour','Reviens sur le dos, un peu plus haut.',2.05],[2.2,'Autre côté','Même geste de l’autre côté.',2.95]]},()=>[[0,B0(0)],[.3,{}],...un(id,.7,0),[2.05,B0(-PA)],[2.2,{}],...un(mirr,2.55,-PA),[3.9,B0(-2*PA)],[4.5,{}]]);
}
//>fuite
//<pont
{ // PONT ET BASCULE : pont haut, puis passage sur une épaule, le bras opposé va chercher le sol
  const A={p:[0,.12,0],pr:O([0,0,-1],[0,1,0]),sp:[6],hd:[6],sol:1,jL:{f:[.17,0,.43,0,8],k:[.1,1,.3]},jR:{f:[-.17,0,.43,0,-8],k:[-.1,1,.3]},b:{R:BUS,h:[.15,.47,-.31],e:[1,-.6,.7],t:[0,.1,-1],d:[-.35,.9,.1],c:.2}};
  const H={p:[0,.44,.0],sol:1,pr:O([0,-.56,-.83],[0,.83,-.56]),sp:[-16],hd:[34],jL:{f:[.17,0,.43,14,8],k:[.1,1,.5]},jR:{f:[-.17,0,.43,14,-8],k:[-.1,1,.5]},b:{R:BUS,h:[.17,.52,-.42],e:[1,-.4,.5],t:[0,.1,-1],d:[-.2,.95,-.2],c:.15}};
  const G={p:[.03,.44,.0],pr:O([.14,-.56,-.82],[.50,.70,-.40]),sp:[-16,10,0],hd:[14,34,0],jL:{f:[.17,0,.43,18,8],k:[.2,1,.5]},jR:{f:[-.17,0,.43,30,-2],k:[.1,1,.4]},bR:{h:[.30,.10,-.74],e:[-.2,1,-.3],t:[-.8,.2,.6],d:[.5,-.45,-.75],c:.1},bL:{R:BUS,h:[.30,.16,-.36],e:[1,-.2,.6],t:[0,.6,-1],d:[-.6,.5,-.2],c:.15}};
  g('pont-lutte',{sexe:'m',objets:TAP(1.5,2.1,-.2),D:5.2,boucle:1,lent:.8,fort:['fessiers','lombaires'],aide:['ischios','trapèzes','quadriceps'],nom:'Pont et bascule au sol',cam:{c:[0,.32,-.2],h:1.15,l:1.85,az:62,el:13},debut:1.1,
   etapes:[[0,'Départ','Sur le dos, talons près des fesses, coudes serrés.',.2],[.45,'Pont','Pousse dans les pieds et monte les hanches très haut.',.95],[1.1,'Bascule','Passe sur une épaule et regarde derrière toi, la main va chercher le sol.',1.55],[2.0,'Retour','Reviens au centre et redescends, puis change de côté.',2.55]]},()=>[[0,A],[.4,{}],[.9,H],[1.0,{}],[1.45,G],[1.7,{}],[2.1,H],[2.55,A],[2.85,A],[3.35,H],[3.45,{}],[3.9,mirr(G)],[4.15,{}],[4.5,H],[4.95,A],[5.2,A]]);
}
//>pont
//<chutear
{ // CHUTE ARRIÈRE : accroupi, le dos rond roule, les deux bras frappent le sol, puis retour par le même chemin
  const F=z=>({f:[.17,0,z,0,24],k:[.6,.2,1]}),AV=(y,z)=>({R:BUS,h:[.09,y*.93,z*.92],e:[1,-.4,-.2],t:[-.3,1,0],d:[-.35,.1,1],c:.1});
  const S={sol:0,p:[0,.903,0],pr:[0],hd:[2],j:F(.13),b:{R:BUS,h:[.235,.79,.08],e:[.6,-.2,-1],t:[-.2,0,1],d:[0,-1,.1],c:.2}},
   A={sol:0,p:[0,.40,-.10],pr:[30],sp:[20],hd:[2],j:{f:[.17,.0,.13,14,24],k:[.7,.3,1]},b:AV(.62,.44)},
   I={p:[0,.16,-.17],sol:1,pr:[-24],sp:[44],hd:[12],j:{f:[.17,0,.13,2,24],k:[.7,.8,.8]},b:AV(.60,.30)};
  const J=(h,k,pf)=>({R:'root',tb:[.08,-c_(h),s_(h)],sb:[.03,-c_(h-k),s_(h-k)],pf}),FR=z=>({h:[.54,.036,z],t:[-.66,0,.75],d:[.75,0,.66],c:.02,e:[.5,.5,-.6]});
  const K=()=>[[0,S],[.35,{}],[.68,{p:[0,.68,-.07],pr:[22],sp:[10],hd:[0],b:{R:BUS,h:[.23,.75,.38],e:[.8,-.3,-.8],t:[-.4,.8,.2],d:[0,-.1,1],c:.12}}],[1.0,A],[1.25,I],
   [1.48,{pr:[-68],sp:[52],hd:[22],j:J(100,62,20),b:{R:BUS,h:[.31,.57,.12],e:[.9,.2,-.6],t:[-.7,.4,.5],d:[.5,.2,.8],c:.05}}],
   [1.68,{pr:[-112],sp:[44],hd:[30],j:J(100,40,24),b:FR(ZF)}],[1.84,{pr:[-128],sp:[42],hd:[32],j:J(100,34,26)}],[2.0,{pr:[-122],b:FR(ZF)}],
   [2.3,{pr:[-76],sp:[54],hd:[24],j:J(112,84,14),b:{R:BUS,h:[.27,.52,.04],e:[.9,-.2,-.6],t:[-.7,.4,.5],d:[.3,.3,.9],c:.05}}],[2.62,{...I,b:AV(.56,.42)}],[2.98,{...A,b:AV(.62,.50)}],[3.3,{p:[0,.69,-.06],pr:[20],sp:[8],hd:[0],b:{R:BUS,h:[.23,.75,.34],e:[.8,-.3,-.8],t:[-.4,.8,.2],d:[0,-.2,1],c:.12}}],[3.7,S],[4.1,S]],ZF=-.42;
  g('chute-arriere',{sexe:'f',objets:TAP(1.6,2.4,-.35),D:4.1,boucle:1,lent:.6,roule:[1.05,2.75],fort:['abdos'],aide:['quadriceps','fessiers','dorsaux'],nom:'Chute arrière, ushiro-ukemi',cam:{c:[0,.78,-.35],h:2.0,l:2.2,az:62,el:12},debut:1.8,
   etapes:[[0,'Debout','Pieds à largeur de hanches, menton rentré.',.2],[.4,'Accroupi','Descends le plus bas possible, bras croisés devant.',1.05],[1.3,'Roulade du dos','Assieds-toi près des talons et roule sur le dos rond.',1.5],[1.6,'Frappe','Les deux bras frappent le tapis à 45°, la tête ne touche pas.',1.84],[2.1,'Retour','Profite de l’élan pour revenir sur tes pieds.',2.75]]},K);
}
//>chutear
//<roulade
{ // CHUTE AVANT ROULÉE : bras droit en arc, épaule droite, puis hanche gauche, le bras gauche frappe et l'élan remet debout
  const Z=-.95,LR=(h,k,ab,pf=20)=>({R:'root',tb:[ab,-c_(h),s_(h)],sb:[ab*.6,-c_(h-k),s_(h-k)],pf}),cote=(x,z)=>({R:BUS,h:[x*1.18,.865,z-.02],e:[Math.sign(x),-.2,-1],t:[-Math.sign(x)*.2,0,1],d:[0,-1,.1],c:.2});
  const PR={f:[-.12,0,Z+.38,0,-6]},PL0={f:[.12,0,Z-.06,10,8]},ZR=1.10,ZL=.68;
  g('roulade-avant',{sexe:'m',objets:TAP(1.6,3.6,.25),D:3.9,fondu:1,lent:.5,roule:[1.38,1.96],fort:['abdos','épaules'],aide:['quadriceps','fessiers','dorsaux'],nom:'Chute avant en roulade, mae-mawari-ukemi',cam:{c:[0,.75,.18],h:1.95,l:3.2,az:-62,el:10},debut:1.4,
   etapes:[[0,'Départ','Pied droit devant, menton rentré vers la gauche.',.2],[.5,'Bras en arc','Pose la main gauche et le bras droit arrondi, doigts vers toi.',1.05],[1.2,'Roulade','Roule sur le bras, l’épaule droite, puis la hanche gauche.',1.52],[1.68,'Frappe','Le bras gauche frappe le tapis à 45°.',1.84],[1.95,'Relevé','Garde l’élan et relève-toi sur le pied droit.',2.3]]},()=>[
   [0,{p:[0,.965,Z+.07],pr:[0],sp:[0],hd:[4],jR:PR,jL:PL0,bL:cote(.24,Z+.1),bR:cote(-.24,Z+.1)}],[.45,{}],
   [.72,{p:[0,.80,Z+.04],pr:RO(38,2),sp:[22],hd:[4,8],jL:{f:[.12,0,Z-.06,22,8]},bL:{R:BUS,h:[.20,.62,Z+.52],e:[.8,-.2,-1],t:[-.9,.4,.1],d:[0,-.4,1],c:.1},bR:{R:BUS,h:[-.16,.66,Z+.56],e:[-1,-.1,-.4],t:[0,1,-.1],d:[.7,-.3,.6],c:.1}}],
   [.95,{p:[0,.69,Z+.11],pr:RO(66,4),sp:[34],hd:[20,16],jR:{f:[-.12,0,Z+.38,8,-6]},jL:{f:[.12,0,Z-.06,34,8]},bL:PL('L',.22,Z+.68,20,{e:[.8,.1,-1]}),bR:{h:[-.04,.07,Z+.74],t:[-.1,1,-.3],d:[.95,-.1,-.35],c:.08,e:[-1,.5,.6]}}],
   [1.12,{p:[-.02,.73,Z+.34],pr:RO(90,14),sp:[50],hd:[36,24],jR:{f:[-.12,.0,Z+.38,40,-6]},jL:{f:[.11,.10,Z+.0,58,6]}}],
   [1.28,{p:[-.02,.74,Z+.58],pr:RO(118,34),sp:[58],hd:[46,26],jR:{f:[-.12,.02,Z+.40,62,-6],k:[-.1,-.3,1]},jL:LR(28,30,.05,30)}],
   [1.40,{sol:1,p:[0,.68,Z+.85],pr:RO(152,34),sp:[58],hd:[46,24],jR:LR(56,46,-.08,24),jL:LR(68,44,.08,30),bR:{R:BUS,h:[.10,-.10,.23],lo:1,t:[-.2,1,0],d:[1,-.2,.1],c:.12,eb:[-1,-.4,.2]}}],
   [1.62,{bL:{R:BUS,lo:1,h:[.40,-.06,.30],t:[-.3,1,0],d:[.4,-.1,1],c:.05,eb:[1,-.3,-.2]},pr:RO(214,14),sp:[54],hd:[38,14],jR:LR(76,56,-.10,20),jL:LR(84,54,.12,26)}],
   [1.78,{pr:RO(258,-12),sp:[48],hd:[30,6],jR:LR(88,80,-.10,4),jL:LR(86,96,.40,20),bL:PL('L',.74,.56,55,{e:[.6,.5,-.5]})}],
   [1.96,{p:[.13,.2,.77],pr:RO(304,-12),sp:[42],hd:[18],jR:{f:[-.10,0,ZR,2,-6],k:[-.1,1,.5]},jL:{K:[.46,.10,1.02],A:[.08,.075,.96],F:[4,60,74]}}],
   [2.16,{sol:0,p:[.05,.34,.93],pr:RO(364,-6),sp:[24],hd:[-8],jL:{A:[.11,.17,.80],kd:[.7,-.2,1],F:[56,20,14]},bL:{R:BUS,h:[.30,.50,1.30],e:[1,-.5,-.6],t:[-.3,.8,.4],d:[-.05,.1,1],c:.1},bR:{R:BUS,h:[-.25,.52,1.36],e:[-1,-.5,-.6],t:[.3,.8,.4],d:[.05,.1,1],c:.1}}],
   [2.4,{p:[0,.58,1.0],pr:RO(382,0),sp:[14],hd:[-14],jL:{f:[.12,.012,ZL,50,4],k:[.1,0,1]}}],
   [2.8,{p:[0,.84,1.0],pr:RO(366),sp:[4],hd:[0],jL:{f:[.12,0,ZL,22,6]},bL:cote(.24,1.02),bR:cote(-.24,1.02)}],
   [3.15,{p:[0,.89,.90],pr:RO(360),sp:[0],jL:{f:[.12,0,ZL,10,8]}}],[3.9,{}]]);
}
//>roulade
//<montee
{ // MONTÉE : assis à cheval, base des mains quand l'autre ponte
  const Bb={p:[0,.11,0],pr:O([0,0,1],[0,1,0]),sp:[8],hd:[28],sol:1,j:{f:[-.15,0,-.56,0,180],k:[-.1,1,-.3]},b:{R:'*spine05',h:[-.15,.5,.26],e:[-1,.05,.7],t:[.3,1,0],d:[.35,.75,-.5],c:.1}};
  const A0={R:'*root',p:[0,.372,.05],pr:[8],sp:[4],hd:[6],j:{K:[.302,.075,.4],A:[.235,.075,-.06],pf:62}},T0={axe:['*lowerarm01.R','*wrist.R',.72,1],d:[-.8,.2,.6],e:[1,-.3,-.5],c:.55};
  g('montee',{sexe:'m',objets:TAP(1.6,2.5,.1),D:5,boucle:1,lent:.8,fort:['adducteurs','abdos'],aide:['fessiers','triceps','épaules'],nom:'Position montée',cam:{c:[0,.42,.12],h:1.35,l:2.0,az:52,el:14},debut:.3,
   etapes:[[0,'Position','Assis sur le ventre, genoux serrés contre ses côtes, buste droit.',.3],[.9,'Il ponte','Suis son pont, bassin lourd, cherche le sol des deux mains.',1.75],[2.1,'Base','Mains larges devant sa tête, il ne peut pas te renverser.',2.4],[2.9,'Retour','Redresse-toi sans décoller le bassin.',3.9]]},
  ()=>[[0,{...A0,b:T0}],[.9,{}],[1.7,{R:'*root',p:[0,.43,.12],pr:[50],sp:[16],hd:[-30],b:PLA(.33,.70,{d:[.25,0,1],t:[-1,0,.25],e:[.8,.4,-.6]})}],[2.6,{}],[3.8,{...A0,b:T0}],[5,{}]],
  ()=>[[0,Bb],[.9,{}],[1.6,{p:[0,.2,-.02],pr:O([0,-.26,1],[0,1,.26]),sp:[-4],hd:[32]}],[2.1,{}],[2.75,{p:Bb.p,pr:Bb.pr,sp:Bb.sp,hd:Bb.hd}],[5,{}]]);
}
//>montee
//<garde
{ // GARDE FERMÉE : celui du dessous casse la posture avec les jambes et les bras
  const A0={p:[0,.11,0],sol:1,pr:O([0,0,-1],[0,1,0]),sp:[12],hd:[18],jL:{R:'*root',A:[-.27,.66,.72],kd:[.99,.31,-.03],F:[-50,190,0]},jR:{R:'*root',A:[-.04,.44,.77],kd:[-.99,.37,-.02],F:[-50,170,0]},
    bL:{axe:['*lowerarm01.R','*wrist.R',.75,1],d:[-.9,.1,.3],e:[1,-.5,.3],c:.55},bR:{axe:['*lowerarm01.L','*wrist.L',.75,1],d:[.9,.1,.3],e:[-1,-.5,.3],c:.55}};
  const B0={p:[.04,.2,.51],pr:[10,180],sp:[0],hd:[6],jL:{K:[-.235,.07,.21],A:[-.15,.075,.63],pf:58},jR:{K:[.235,.07,.21],A:[.15,.075,.63],pf:58},b:{R:'*spine04',h:[-.1,.265,.04],e:[-1,.1,.5],t:[.7,0,-.7],d:[-.15,-.45,-.9],c:.1}};
  g('garde-fermee',{sexe:'m',objets:TAP(1.6,2.3,.05),D:5,boucle:1,lent:.8,fort:['adducteurs','abdos'],aide:['ischios','biceps','dorsaux'],nom:'Garde fermée',cam:{c:[0,.42,.12],h:1.3,l:1.95,az:58,el:14},debut:.3,
   etapes:[[0,'Position','Sur le dos, jambes autour de sa taille, chevilles croisées.',.3],[.9,'Casse la posture','Tire avec les genoux et les bras pour l’amener contre toi.',1.8],[2.1,'Contrôle','Garde sa tête basse, chevilles toujours verrouillées.',2.4],[2.9,'Retour','Il se redresse, tes jambes restent fermées.',3.9]]},
  ()=>[[0,A0],[.9,{}],[1.7,{sp:[22],hd:[26],jL:{R:'*root',A:[.04,.64,.84],kd:[1.06,.27,-.14],F:[-50,190,0]},jR:{R:'*root',A:[.2,.5,.82],kd:[-.98,.35,-.2],F:[-50,170,0]},bR:{R:'*head',h:[-.03,.58,-.06],e:[-1,.3,.2],t:[.5,.7,-.5],d:[.8,.1,.6],c:.2}}],[2.8,{}],[3.8,A0],[5,{}]],
  ()=>[[0,B0],[.9,{}],[1.3,{p:[.055,.29,.53],pr:[36,180],sp:[11],hd:[5],b:{h:[-.36,.20,.12],e:[-1,.3,.5],t:[.7,.2,-.5],d:[-.1,-.5,-.9],c:.08}}],[1.7,{p:[.06,.35,.55],pr:[58,180],sp:[22],hd:[4],b:PL('L',-.36,.02,180,{e:[-1,.4,.4]})}],[2.8,{}],[3.3,{p:[.055,.29,.53],pr:[36,180],sp:[11],hd:[5],b:{h:[-.36,.20,.12],e:[-1,.3,.5],t:[.7,.2,-.5],d:[-.1,-.5,-.9],c:.08}}],[3.8,B0],[5,{}]]);
}
//>garde
//<cle
{ // CLÉ DE BRAS (juji-gatame) : l'autre est sur le dos le long de z, tu es en travers, son bras gauche entre tes cuisses
  const HM=Z=>({axe:['*lowerarm01.L','*wrist.L',.86,1],c:.6});
  const L0={jL:{A:[-.2,.21,-.22],kd:[-.38,1,.11],pf:30},jR:{A:[-.22,.27,-.62],kd:[-.4,1,-.19],pf:30}};
  const A0={p:[.455,.12,-.45],sol:1,pr:O([.18,1,0],[-1,.18,0]),sp:[14],hd:[10],...L0,bL:{...HM(),d:[-.3,.1,-1],e:[.3,-.6,1]},bR:{axe:['*lowerarm01.L','*wrist.L',.6,1],c:.6,d:[-.3,.1,1],e:[.3,-.6,-1]}};
  const B0={p:[0,.11,0],sol:1,pr:O([0,0,-1],[0,1,0]),sp:[4],hd:[8],jL:{f:[.16,0,.55,0,8],k:[.1,1,.2]},jR:{f:[-.16,0,.55,0,-8],k:[-.1,1,.2]}};
  const plie={bL:{h:[.08,.4,-.32],e:[.48,-.42,.9],t:[0,.1,-1],d:[-1,.2,0],c:.7},bR:{h:[.08,.42,-.36],e:[-.6,-.2,.9],t:[0,.1,-1],d:[1,.2,0],c:.7}};
  g('cle-de-bras',{sexe:'f',objets:TAP(2.3,1.9,-.15,.15),D:5.4,boucle:1,lent:.8,fort:['fessiers','dorsaux'],aide:['biceps','adducteurs','ischios','lombaires'],nom:'Clé de bras, juji-gatame',cam:{c:[.2,.3,-.35],h:1.45,l:2.75,az:38,el:26},debut:2.3,
   etapes:[[0,'Position','Fesses contre son épaule, une jambe sur la poitrine, l’autre sur le cou.',.3],[.8,'Bascule','Serre les genoux et allonge-toi en tirant son bras.',1.7],[2.0,'Extension','Pouce vers le haut, monte doucement les hanches sous son coude.',2.6],[3.1,'Relâche','Arrête dès qu’il tape, puis reviens.',4.2]]},
  ()=>[[0,A0],[.7,{}],[1.2,{pr:O([.75,.72,0],[-.72,.75,0]),sp:[16],hd:[16]}],[1.75,{pr:O([1,.06,0],[-.06,1,0]),sp:[6],hd:[34]}],[2.1,{sol:1}],[2.6,{sol:0,p:[.455,.17,-.45],pr:O([1,-.22,0],[.22,1,0]),sp:[-6],hd:[40]}],[3.0,{}],[3.4,{p:[.455,.12,-.45],sol:1,pr:O([1,.06,0],[-.06,1,0]),sp:[6],hd:[34]}],[4.0,{pr:O([.75,.72,0],[-.72,.75,0]),sp:[16],hd:[16]}],[4.5,A0],[5.4,{}]],
  ()=>[[0,{...B0,...plie}],[.7,{}],[1.2,{bL:{R:'*spine01',h:[.66,.53,-.45],e:[0,-1,.1],t:[-.5,.85,0],d:[.85,.5,0],c:.4},bR:{h:[-.22,.40,-.30],e:[-.9,-.3,.4],t:[.4,.3,-1],d:[.5,.8,0],c:.3}}],[1.75,{bL:{R:'*spine01',h:[.75,.4,-.435],e:[0,-1,.1],t:[-.05,1,0],d:[1,.05,0],c:.3},bR:{h:[-.36,.05,-.12],e:[-1,0,-.3],t:[0,0,-1],d:[-.2,0,1],c:.2}}],[2.1,{}],[2.6,{bL:{R:'*spine01',h:[.735,.43,-.455],e:[0,-1,.1],t:[-.05,1,0],d:[1,-.05,0],c:.2}}],[3.0,{}],[3.4,{bL:{R:'*spine01',h:[.75,.4,-.435],e:[0,-1,.1],t:[-.05,1,0],d:[1,.05,0],c:.3}}],[4.0,{bL:{R:'*spine01',h:[.66,.53,-.45],e:[0,-1,.1],t:[-.5,.85,0],d:[.85,.5,0],c:.4},bR:{h:[-.22,.40,-.30],e:[-.9,-.3,.4],t:[.4,.3,-1],d:[.5,.8,0],c:.3}}],[4.5,{...B0,...plie}],[5.4,{}]]);
}
//>cle
//<rnc
{ // ÉTRANGLEMENT ARRIÈRE : assis derrière, crochets, bras droit sous le menton, main au biceps, autre main derrière la tête
  const JA=c=>{const q=c==='L'?1:-1;return{A:[q*.1,.405,.41],kd:[q*.98,.72,-.01],F:[10,q*-20,q*20]}},JB=c=>{const q=c==='L'?1:-1;return{f:[q*.2,-.01,.88,0,q*8],k:[q*.35,1,.3]}};
  const A0={p:[.04,.12,-.34],sol:1,pr:[-20],sp:[10],hd:[-3,4.5,11],jL:JA('L'),jR:JA('R')},B0={p:[0,.12,.06],sol:1,pr:[-42],sp:[18],hd:[18],jL:JB('L'),jR:JB('R')};
  g('etranglement-arriere',{sexe:'m',objets:TAP(1.6,2.2,.15),D:5.2,boucle:1,lent:.8,fort:['biceps','avant-bras'],aide:['dorsaux','pectoraux','épaules'],nom:'Étranglement arrière',cam:{c:[0,.45,.05],h:1.25,l:1.6,az:36,el:10},debut:2.2,
   etapes:[[0,'Prise de dos','Poitrine collée à son dos, pieds en crochets sur ses cuisses.',.3],[.8,'Bras sous le menton','Glisse le bras jusqu’au creux du coude devant la gorge.',1.5],[1.6,'Verrou','Main sur ton biceps, l’autre main derrière sa tête.',2.2],[2.9,'Relâche','Serre doucement, arrête dès qu’il tape.',3.9]]},
  ()=>[[0,{...A0,bR:{R:'*spine01',h:[-.03,.5,.045],e:[-1,.1,.2],t:[.2,1,0],d:[1,-.3,.1],c:.6},bL:{R:'*spine01',h:[.02,.375,.065],e:[1,-.6,.1],t:[-.2,1,0],d:[-1,.2,.1],c:.6}}],[.8,{}],
    [1.45,{bR:{R:BUS,h:[.165,.645,-.16],e:[-.6,-.7,1],t:[-.1,1,.1],d:[.8,0,-.7],c:.35,g:[4,22]}}],[1.72,{bL:{R:BUS,h:[.33,.58,-.10],e:[1,-.4,.1],t:[-.3,1,0],d:[-.6,.6,.3],c:.2}}],[2.0,{bL:{R:'*head',h:[.06,.78,-.33],e:[1,-.1,.9],t:[0,1,.2],d:[-1,.15,-.1],c:.1,g:[4,10]}}],[2.4,{hd:[-4,3,11.5]}],[2.9,{}],[3.18,{bL:{R:BUS,h:[.33,.58,-.10],e:[1,-.4,.1],t:[-.3,1,0],d:[-.6,.6,.3],c:.2}}],[3.5,{bL:{R:BUS,h:[.22,.62,-.02],e:[1,-.5,0],t:[-.2,1,0],d:[-.6,.5,.6],c:.3}}],[4.3,{...A0,bR:{R:'*spine01',h:[-.03,.5,.045],e:[-1,.1,.2],t:[.2,1,0],d:[1,-.3,.1],c:.6},bL:{R:'*spine01',h:[.02,.375,.065],e:[1,-.6,.1],t:[-.2,1,0],d:[-1,.2,.1],c:.6}}],[5.2,{}]],
  ()=>[[0,{...B0,bR:{h:[-.31,.39,.18],e:[-1,-.2,-.6],t:[.8,.1,.4],d:[-.2,-.45,.9],c:.2},bL:{h:[.31,.41,.21],e:[1,-.19,-.6],t:[-.8,.1,.4],d:[.2,-.45,.9],c:.2}}],[1.2,{}],[1.3,{hd:[-14,0,-4]}],[2.2,{}],[2.9,{}],[3.7,{hd:B0.hd,sp:B0.sp}],[5.2,{}]]);
}
//>rnc
//<seoi
{ // IPPON SEOI-NAGE en uchi-komi : entrée, chargement sur le dos, retour. L'autre est plus grand et monte sur la pointe des pieds
  const T={p:[0,.885,-.33],pr:[2],sp:[2],hd:[-4],jL:{f:[.13,0,-.22,0,6]},jR:{f:[-.13,0,-.24,0,-8]}},K=prises('f','m',-.33,.36),U={p:[0,.975,.36],pr:[3,180],sp:[3],hd:[2],jL:{f:[-.21,0,.27,0,187]},jR:{f:[.21,0,.27,0,173]}};
  const E={p:[.02,.60,.06],pr:[30,182],sp:[16],hd:[-6],jL:{f:[-.10,0,-.05,0,186],k:[-.3,.1,-1]},jR:{f:[.12,0,-.04,0,174],k:[.3,.1,-1]},bL:{axe:['*lowerarm01.R','*wrist.R',.75,-1],d:[-.1,1,-.3],e:[.2,-.7,-.7],c:.6},
    bR:{R:'*upperarm01.R',h:[.3,1.12,.1],e:[.6,-1,-.5],t:[-.6,.2,.7],d:[.1,1,.3],c:.4}};
  g('ippon-seoi-nage',{sexe:'f',objets:TAP(1.9,2.3,.1),D:4.6,boucle:1,lent:.55,fort:['quadriceps','fessiers','dorsaux'],aide:['biceps','épaules','abdos'],nom:'Ippon seoi-nage, entrée',cam:{c:[0,.92,.08],h:2.05,l:1.9,az:82,el:7},debut:1.75,
   etapes:[[0,'Garde','Main gauche à la manche, main droite au revers.',.2],[.45,'Déséquilibre','Tire la manche vers toi et vers le haut, avance le pied droit.',.95],[1.05,'Pivot','Tourne dos à lui, genoux fléchis, hanches sous les siennes.',1.45],[1.55,'Chargement','Bras droit sous son aisselle, son buste collé à ton dos.',1.85],[2.4,'Retour','Ressors du même chemin et recommence.',3.2]]},
  ()=>[[0,{...T,bL:K.TL,bR:K.TR}],[.4,{}],
    [.85,{p:[.02,.82,-.22],pr:[4,30],jR:{f:[.02,.05,-.12,14,40]}}],[1.0,{p:[.04,.77,-.12],pr:[5,62],jR:{f:[.12,0,.0,24,92]},jL:{f:[.13,.0,-.22,26,50]}}],
    [1.25,{p:[.04,.66,-.02],pr:[14,128],sp:[10],jR:{f:[.13,0,-.03,16,140]},jL:{f:[-.02,.05,-.24,24,130]},bR:{R:'*spine01',h:[.24,1.02,.06],e:[.5,-1,-.4],t:[-.7,.5,.2],d:[.6,.6,.3],c:.5},bL:{axe:['*lowerarm01.R','*wrist.R',.75,-1],d:[-.1,1,-.3],e:[.2,-.7,-.7],c:.6}}],
    [1.55,E],[1.85,{p:[.02,.63,.04],pr:[42,182]}],[2.35,{}],[2.65,{...E}],[2.95,{p:[.04,.68,-.02],pr:[14,128],sp:[10],jR:{f:[.13,0,-.03,16,140]},jL:{f:[-.02,.05,-.24,24,130]},bR:{R:'*spine01',h:[.24,1.02,.06],e:[.5,-1,-.4],t:[-.7,.5,.2],d:[.6,.6,.3],c:.5}}],
    [3.25,{p:[.04,.80,-.17],pr:[4,58],sp:[2],bR:{R:BUS,h:[.21,1.08,.02],e:[.6,-1,-.1],t:[-.5,.8,.2],d:[.8,.4,.3],c:.35},jR:{f:[.12,0,.0,24,92]},jL:{f:[.13,0,-.22,14,50]}}],[3.62,{p:[.02,.84,-.24],pr:[4,26],jR:{f:[.0,.05,-.14,12,40]},jL:{f:[.13,0,-.22,0,6]},bL:K.TL,bR:K.TR}],[3.95,{...T,bL:K.TL,bR:K.TR}],[4.6,{}]],
  ()=>[[0,{...U,bL:K.UL,bR:K.UR}],[.4,{}],[.72,{}],[1.02,{bL:{R:BUS,h:[-.34,1.12,.0],e:[-1,-.6,.4],t:[.4,1,0],d:[.2,.1,-1],c:.3},p:[0,.985,.33],pr:[8,180],jL:{f:[-.21,0,.27,14,187]},jR:{f:[.21,0,.27,16,173]}}],
    [1.25,{p:[0,.99,.30],pr:[14,180],bR:{R:'*spine01',h:[.28,1.16,-.32],e:[1,-.3,.2],t:[-.3,1,0],d:[-.1,-.1,-1],c:.4},bL:{R:'*spine01',h:[-.30,.98,.0],e:[-1,-.3,.3],t:[.3,1,0],d:[.2,-.2,-1],c:.2}}],
    [1.55,{p:[0,1.0,.27],pr:[30,180],jL:{f:[-.21,0,.27,30,187]},jR:{f:[.21,0,.27,32,173]},bR:{R:'*spine01',h:[.17,.94,-.4],e:[1,.08,.2],t:[-.4,1,0],d:[-.1,-.5,-1],c:.4}}],
    [1.85,{p:[0,1.03,.21],pr:[43,180],jL:{f:[-.21,0,.27,44,187]},jR:{f:[.21,0,.27,46,173]}}],[2.35,{}],[2.65,{p:[0,1.0,.27],pr:[30,180],jL:{f:[-.21,0,.27,30,187]},jR:{f:[.21,0,.27,32,173]}}],[2.95,{p:[0,.99,.31],pr:[12,180],bL:{R:BUS,h:[-.34,1.10,.02],e:[-1,-.4,.4],t:[.4,1,0],d:[.2,.1,-1],c:.3},jL:{f:[-.21,0,.27,14,187]},jR:{f:[.21,0,.27,16,173]},bR:{R:'*spine01',h:[.20,1.18,-.30],e:[1,-.3,.2],t:[-.3,1,0],d:[-.1,-.1,-1],c:.4}}],[3.4,{p:[0,.98,.35],pr:[5,180],jL:U.jL,jR:U.jR}],[3.85,{...U,bL:K.UL,bR:K.UR}],[4.6,{}]]);
}
//>seoi
//<osoto
{ // O-SOTO-GARI en uchi-komi : l'autre est soutenu et remis debout
  const T={p:[0,.97,-.36],pr:[3],sp:[2],hd:[-2],jL:{f:[.13,0,-.22,0,6]},jR:{f:[-.13,0,-.30,0,-8]}},K=prises('m','f',-.36,.32),U={p:[0,.892,.32],pr:[2,180],sp:[2],hd:[0],jL:{f:[-.12,0,.21,0,187]},jR:{f:[.12,0,.21,0,173]}};
  g('o-soto-gari',{sexe:'m',objets:TAP(2.0,2.5,.1,.1),D:4.4,boucle:1,lent:.55,fort:['fessiers','ischios'],aide:['dorsaux','mollets','abdos','biceps'],nom:'O-soto-gari, grand fauchage extérieur',cam:{c:[.12,.9,.05],h:2.15,l:2.1,az:62,el:8},debut:1.75,
   etapes:[[0,'Garde','Main gauche à la manche, main droite au revers.',.2],[.45,'Déséquilibre','Avance le pied gauche à côté du sien et pousse son poids sur son talon droit.',.95],[1.1,'Armé','Lance la jambe droite loin derrière la sienne, buste contre buste.',1.35],[1.5,'Fauchage','Ramène la jambe vers l’arrière en te penchant, pointe tendue.',1.8],[2.3,'Retour','Repose le pied et soutiens ton partenaire.',3.0]]},
  ()=>[[0,{...T,bL:K.TL,bR:K.TR}],[.4,{}],[.68,{p:[.12,.95,-.18],pr:[4],jL:{f:[.30,.06,.02,2,4]}}],[.88,{p:[.25,.93,.0],pr:[5,-4],jL:{f:[.42,0,.26,0,0]},jR:{f:[-.10,0,-.30,30,-6]}}],
    [1.12,{p:[.31,.93,.10],pr:[4,-6],jR:{f:[.27,.08,.02,10,-4]}}],[1.35,{p:[.36,.99,.09],pr:[-2,-8],jR:{f:[.27,.4,.71,-6,-4],k:[-.05,.4,1]}}],
    [1.58,{p:[.4,.9,.15],pr:[22,-8],jR:{f:[.225,.17,.47,30,-4],k:[.0,-.1,1]}}],[1.8,{p:[.35,.95,.13],pr:[46,-10],sp:[4],hd:[-14],jR:{f:[.21,.36,-.1,96,-4],k:[0,-.6,1]}}],[2.25,{}],
    [2.6,{p:[.30,.93,.08],pr:[16,-6],sp:[2],hd:[-4],jR:{f:[.25,.15,-.24,50,-4],k:[0,0,1]}}],[2.8,{p:[.25,.94,-.02],pr:[6,-4],jR:{f:[-.10,0,-.30,18,-6]}}],[3.05,{p:[.12,.95,-.20],pr:[4],jL:{f:[.30,.06,.02,2,4]}}],[3.25,{p:[.03,.965,-.33],jL:T.jL}],[3.5,{...T}],[4.4,{}]],
  ()=>[[0,{...U,bL:K.UL,bR:K.UR}],[.4,{}],[.9,{p:[.03,.885,.36],pr:[-7,178,-4]}],[1.35,{p:[.05,.875,.38],pr:[-14,176,-6],hd:[8]}],[1.58,{bR:{R:'*spine01',lo:1,h:[.075,.018,.216],t:[-.33,.94,-.082],d:[-.094,.246,-.965],e:[1,-.35,.7],c:.95},p:[.05,.87,.40],pr:[-18,176,-6],jL:{f:[-.12,0,.21,-4,187]}}],
    [1.8,{p:[0,.865,.42],pr:[-30,174,-8],hd:[14],jR:{f:[.11,.37,-.18,-12,172],k:[.1,1,-.6]}}],[2.25,{}],[2.6,{p:[.03,.875,.38],pr:[-12,178,-4],hd:[6],jR:{f:[.12,.10,.10,0,173]}}],[2.85,{bR:K.UR,p:[.02,.88,.35],pr:[-5,180],hd:[0],jR:U.jR,jL:U.jL}],[3.3,{...U}],[4.4,{}]]);
}
//>osoto
//<deashi
{ // DE-ASHI-BARAI : balayage du pied qui avance, au moment où le poids arrive dessus
  const T={p:[0,.885,-.33],pr:[2],sp:[2],hd:[-4],jL:{f:[.13,0,-.21,0,6]},jR:{f:[-.13,0,-.25,0,-8]}},K=prises('f','m',-.33,.36),U={p:[0,.975,.36],pr:[3,180],sp:[3],hd:[2],jL:{f:[-.14,0,.26,0,187]},jR:{f:[.14,0,.26,0,173]}};
  g('de-ashi-barai',{sexe:'f',objets:TAP(2.0,2.5,-.05),D:4.2,boucle:1,lent:.6,fort:['adducteurs','abdos'],aide:['biceps','dorsaux','mollets','quadriceps'],nom:'De-ashi-barai, balayage du pied avancé',cam:{c:[0,.88,-.08],h:2.1,l:1.9,az:52,el:8},debut:1.62,
   etapes:[[0,'Garde','Main gauche à la manche, main droite au revers.',.2],[.45,'Il avance','Recule la jambe droite pour faire avancer son pied droit.',.95],[1.15,'Balayage','Plante de ton pied gauche sur le côté de sa cheville, juste avant qu’il pose le poids.',1.4],[1.5,'Déséquilibre','Pousse son pied vers l’intérieur et tire la manche vers le bas.',1.75],[2.2,'Retour','Repose le pied, il se rétablit.',2.8]]},
  ()=>[[0,{...T,bL:K.TL,bR:K.TR}],[.4,{}],[.68,{p:[-.02,.875,-.40],jR:{f:[-.15,.05,-.42,14,-10]}}],[.92,{p:[-.05,.87,-.50],pr:[1],jR:{f:[-.15,0,-.62,0,-14]},jL:{f:[.14,0,-.21,16,6]}}],
    [1.15,{p:[-.09,.875,-.55],pr:[-3],jL:{f:[.33,.045,-.20,8,10,-22],k:[.3,.2,1]}}],[1.36,{p:[-.10,.88,-.55],pr:[-6],sp:[4],jL:{f:[.27,.06,-.16,16,6,-42],k:[.2,.2,1]}}],[1.72,{p:[-.09,.885,-.55],pr:[-9,-8],jL:{f:[.02,.13,-.14,20,0,-46],k:[.1,.2,1]}}],[2.1,{}],
    [2.45,{p:[-.05,.875,-.50],pr:[0],sp:[2],jL:{f:[.14,.05,-.26,14,6]}}],[2.65,{p:[-.02,.87,-.47],jL:{f:[.13,0,-.21,4,6]}}],[2.9,{p:[0,.875,-.40],jR:{f:[-.15,.05,-.42,14,-10]}}],[3.15,{p:[0,.883,-.34],pr:[2],jR:T.jR}],[3.4,{...T}],[4.2,{}]],
  ()=>[[0,{...U,bL:K.UL,bR:K.UR}],[.4,{}],[.7,{p:[-.02,.965,.27],pr:[5,180],jR:{f:[.14,.05,.10,6,175]}}],[1.0,{p:[-.02,.955,.17],pr:[4,180],jR:{f:[.16,.03,-.06,-4,176]},jL:{f:[-.14,0,.26,22,187]}}],[1.36,{p:[.0,.95,.12],jR:{f:[.17,.02,-.10,2,176]},jL:{f:[-.14,0,.26,34,187]}}],
    [1.72,{p:[.04,.935,.12],pr:[4,176,10],hd:[4,0,-6],jR:{f:[-.07,.10,-.12,6,184],k:[-.1,.1,-1]}}],[2.1,{}],[2.5,{p:[-.02,.955,.18],pr:[4,180],hd:[2],jR:{f:[.10,.05,.02,6,178]}}],[2.75,{p:[-.01,.965,.26],jR:{f:[.14,0,.12,4,174]},jL:{f:[-.14,0,.26,10,187]}}],[3.1,{p:[0,.972,.33],pr:[3,180],jR:{f:[.14,.03,.2,6,173]},jL:U.jL}],[3.4,{...U}],[4.2,{}]]);
}
//>deashi
//<djd
{ // DOUBLE JAMBE À DEUX : jusqu'à la saisie et au déséquilibre, sans projection
  const G={p:[.12,0.880,-.42],pr:[26],sp:[10],hd:[-24],jL:{f:[.23,0,-.17,0,6]},jR:{f:[-.05,0,-.52,14,-14]},b:{R:BUS,h:[.17,.97,.03],e:[.6,-1,-.4],t:[-.5,.85,0],d:[-.1,.3,1],c:.25}};
  G.bL={...G.b,h:[.31,.98,.02]};G.bR={...G.b,h:[-.07,.98,.02],e:[-.6,-1,-.4],t:[.5,.85,0],d:[.1,.3,1]};delete G.b;
  const BB=(y,z,o)=>({bL:{R:BUS,h:[.32,y,z],e:[.7,-.9,-.4],t:[-.3,1,0],d:[-.1,.1,1],c:.2,...o},bR:{R:BUS,h:[-.06,y,z],e:[-.7,-.9,-.4],t:[.3,1,0],d:[.1,.1,1],c:.2,...o}});
  const Z=1.02,U={p:[0,.832,Z],pr:[16,180],sp:[10],hd:[-14],jL:{f:[-.13,0,Z-.12,0,190]},jR:{f:[.13,0,Z+.02,0,170]},b:{R:BUS,h:[-.18,1.03,Z-.36],e:[-.7,-1,.3],t:[.5,.85,0],d:[.1,.25,-1],c:.25}};
  g('double-jambe-duo',{sexe:'m',objets:TAP(1.7,3.1,.35),D:4.6,boucle:1,lent:.6,fort:['quadriceps','fessiers'],aide:['ischios','mollets','épaules','abdos','biceps'],nom:'Double jambe, entrée et saisie',cam:{c:[.05,.75,.40],h:1.9,l:2.5,az:66,el:9},debut:1.75,
   etapes:[[0,'Garde','Pied gauche devant, dos plat, regard devant.',.2],[.45,'Changement de niveau','Descends sous ses mains, le buste reste droit.',.8],[.85,'Pas pénétrant','Le genou gauche entre dans son appui, l’épaule va au ventre.',1.3],[1.45,'Saisie','Tête collée à son flanc, une main derrière chaque genou.',1.9],[2.4,'Retour','Lâche, repousse le sol et reprends ta garde.',3.0]]},
  ()=>[[0,G],[.4,{}],[.8,{p:[.13,0.660,-.38],pr:[30],sp:[8],hd:[-26],...BB(.72,.10)}],
   [.98,{p:[.15,0.616,-.14],pr:[28],jL:{f:[.16,.06,.06,-4,4]},jR:{f:[-.05,0,-.52,34,-12]}}],
   [1.12,{p:[.17,0.561,.10],pr:[24],jL:{f:[.12,.0,.18,12,2]},jR:{f:[-.05,.005,-.52,56,-8],k:[-.2,-.3,1]},...BB(.66,.50)}],
   [1.32,{p:[.19,0.526,.44],pr:[23],sp:[3],hd:[-36.5],jL:{f:[.05,.03,.18,68,0],k:[.0,-.3,1]},jR:{f:[-.24,.10,.20,42,-6],k:[-.3,.1,1]},bL:{h:[.40,.56,.92],e:[.9,-.6,-.4],t:[-.2,1,.1],d:[-.2,0,1],c:.12},bR:{h:[-.37,.58,.84],e:[-.9,-.6,-.4],t:[.2,1,.1],d:[.2,0,1],c:.12}}],
   [1.55,{p:[.19,.502,.48],pr:[27],jL:{f:[.03,.055,.18,84,0],k:[.0,-.3,1]},jR:{f:[-.48,0,.86,0,-14],k:[-.35,.2,1]},bL:{R:'*lowerleg01.R',h:[.19,.5,1.11],e:[1,-.3,-.3],t:[0,1,.15],d:[-1,-.05,-.1],c:.35},bR:{R:'*lowerleg01.L',h:[-.19,.51,1.04],e:[-.95,-.36,-.35],t:[0,1,.15],d:[1,-.05,-.1],c:.35}}],
   [1.85,{p:[.2,.523,.55],pr:[28]}],[2.3,{}],[2.46,{p:[.19,.545,.50],pr:[26],jL:{f:[.05,.04,.18,74,1],k:[.0,-.3,1]},bL:{h:[.38,.58,.94],e:[.9,-.6,-.4],t:[-.2,1,.1],d:[-.2,0,1],c:.15},bR:{h:[-.36,.58,.86],e:[-.9,-.6,-.4],t:[.2,1,.1],d:[.2,0,1],c:.15}}],
   [2.66,{p:[.16,0.682,.36],pr:[24],sp:[8],hd:[-22],jL:{f:[.12,.01,.18,42,2],k:[.1,0,1]},jR:{f:[-.36,.0,.80,4,-14],k:[-.3,.2,1]},...BB(.78,.62)}],
   [2.88,{p:[.13,0.770,.06],pr:[28],jL:{f:[.18,0,.16,6,3]},jR:{f:[-.16,.07,.30,10,-12]},bL:{...G.bL,h:[.31,.94,.50]},bR:{...G.bR,h:[-.07,.94,.50]}}],
   [3.12,{p:[.12,0.825,-.14],pr:[28],jR:{f:[-.05,0,-.52,24,-14]}}],[3.3,{p:[.12,0.858,-.30],jL:{f:[.22,.05,-.02,4,4]}}],[3.5,{...G}],[4.6,{}]],
  ()=>[[0,U],[.7,{}],[1.2,{b:{R:BUS,h:[-.36,1.16,Z-.36],e:[-1,-.6,.3],t:[.5,.85,0],d:[.1,.1,-1],c:.2}}],[1.55,{p:[.02,.855,Z+.05],pr:[8,180],hd:[4],b:{R:BUS,h:[-.34,1.12,Z-.32],e:[-1,-.6,.3],t:[.5,.85,0],d:[.1,-.1,-1],c:.2}}],
   [1.85,{p:[.02,.87,Z+.09],pr:[2,180],hd:[10],jL:{f:[-.13,.02,Z-.12,-6,190]},jR:{f:[.13,.025,Z+.02,-8,170]}}],[2.3,{}],[3.1,{...U}],[4.6,{}]]);
}
//>djd
//<uchi
{ // UCHI-MATA en uchi-komi : pivot, buste qui plonge, cuisse droite fauchée entre les jambes ; l'autre est soulevé sur la pointe des pieds et reposé
  const T={p:[0,.97,-.36],pr:[3],sp:[2],hd:[-2],jL:{f:[.13,0,-.22,0,6]},jR:{f:[-.13,0,-.30,0,-8]}},K=prises('m','f',-.36,.32),U={p:[0,.892,.32],pr:[2,180],sp:[2],hd:[0],jL:{f:[-.19,0,.23,0,187]},jR:{f:[.19,0,.23,0,173]}};
  g('uchi-mata',{sexe:'m',objets:TAP(2.1,2.6,-.05),D:4.8,boucle:1,lent:.55,fort:['fessiers','ischios'],aide:['mollets','lombaires','dorsaux','biceps'],nom:'Uchi-mata, entrée',cam:{c:[0,.85,-.05],h:2.1,l:2.3,az:74,el:8},debut:1.95,
   etapes:[[0,'Garde','Main gauche à la manche, main droite au revers.',.2],[.45,'Déséquilibre','Tire vers toi et vers le haut, avance le pied droit entre les siens.',.95],[1.05,'Pivot','Tourne dos à lui, le pied gauche se place entre ses pieds.',1.4],[1.5,'Fauchage','Le buste plonge, la cuisse droite monte à l’intérieur de sa cuisse gauche.',1.95],[2.5,'Retour','Repose la jambe, ressors et laisse-le se rétablir.',3.2]]},
  ()=>[[0,{...T,bL:K.TL,bR:K.TR}],[.4,{}],
    [.85,{p:[.0,.95,-.24],pr:[4,30],jR:{f:[.04,.05,-.10,14,50]}}],[1.05,{p:[.0,.92,-.16],pr:[6,75],jR:{f:[.07,0,.02,18,100]},jL:{f:[.09,.06,-.20,20,70]}}],
    [1.35,{p:[.02,.9,-.1],pr:[14.5,168],sp:[6],jR:{f:[.05,0,.02,34,150]},jL:{f:[-.04,.0,-.10,0,170]},bL:{axe:['*lowerarm01.R','*wrist.R',.75,-1],d:[.45,.8,-.3],e:[.2,-.7,-.7],c:.6},bR:{R:'*spine01',h:[.16,1.15,.07],e:[.9,-.8,-.1],t:[-.5,.9,0],d:[-.5,.4,.7],c:.8}}],
    [1.62,{p:[.07,.97,-.1],pr:[44,176],hd:[-6],jR:{f:[.05,.19,.3,70,178],k:[0,-.2,-1]}}],
    [1.95,{p:[0,.91,-.1],pr:[72,180],sp:[4],jR:{f:[-.12,.71,.66,115,178],k:[0,-1,-.4]}}],[2.4,{}],
    [2.75,{p:[.02,.92,-.10],pr:[36,172],sp:[6],jR:{f:[-.05,.16,.26,60,176],k:[0,-.2,-1]}}],[3.0,{p:[.02,.9,-.12],pr:[27.5,144.5],jR:{f:[.05,0,.02,24,140]}}],
    [3.3,{bR:{R:BUS,h:[.19,1.20,.0],e:[.4,-1,.1],t:[-.5,.8,.2],d:[.8,.4,.3],c:.35},p:[.0,.92,-.20],pr:[6,70],sp:[2],hd:[-2],jL:{f:[.10,.05,-.22,10,60]},jR:{f:[.07,0,.0,10,90]}}],[3.6,{p:[.0,.95,-.28],pr:[4,25],jR:{f:[-.04,.05,-.16,10,30]},jL:{f:[.13,0,-.22,0,20]}}],[4.0,{...T,bL:K.TL,bR:K.TR}],[4.8,{}]],
  ()=>[[0,{...U,bL:K.UL,bR:K.UR}],[.4,{}],[.72,{}],[1.05,{bL:{R:BUS,h:[-.30,1.08,.0],e:[-1,-.6,.4],t:[.4,1,0],d:[.2,.1,-1],c:.3},p:[0,.90,.30],pr:[8,180],jL:{f:[-.19,0,.23,14,187]},jR:{f:[.19,0,.23,14,173]}}],[1.35,{p:[-.1,.875,.25],pr:[14,180],bR:{R:'*spine01',h:[.2,1.06,-.34],e:[.98,-.37,.23],t:[-.3,1,0],d:[-.1,-.1,-1],c:.4},bL:{R:'*spine01',h:[-.28,1.01,0],e:[-1,-.4,.3],t:[.3,1,0],d:[.2,-.2,-1],c:.2}}],
    [1.95,{p:[-.01,.96,.2],pr:[42,180],sp:[8],jL:{f:[-.19,.02,.23,52,187]},jR:{f:[.19,.02,.23,52,173]}}],[2.4,{}],[3.0,{bL:{R:BUS,h:[-.28,1.08,.02],e:[-1,-.4,.4],t:[.4,1,0],d:[.2,.1,-1],c:.3},p:[0,.905,.28],pr:[12,180],sp:[2],jL:{f:[-.19,0,.23,14,187]},jR:{f:[.19,0,.23,14,173]}}],[3.45,{p:[0,.90,.31],pr:[5,180],jL:U.jL,jR:U.jR}],[3.9,{...U,bL:K.UL,bR:K.UR}],[4.8,{}]]);
}
//>uchi
//<ogoshi
{ // O-GOSHI en uchi-komi : pivot, hanches sous les siennes, bras droit autour de la taille ; l'autre est chargé et reposé
  const T={p:[0,.97,-.36],pr:[3],sp:[2],hd:[-2],jL:{f:[.13,0,-.22,0,6]},jR:{f:[-.13,0,-.30,0,-8]}},K=prises('m','f',-.36,.32),U={p:[0,.892,.32],pr:[2,180],sp:[2],hd:[0],jL:{f:[-.23,0,.25,0,187]},jR:{f:[.23,0,.25,0,173]}};
  const TA={R:'*spine05',h:[.04,1.08,.39],e:[1,-.11,-.11],t:[-.1,1,0],d:[-1,.0,.1],c:.3},LG={bL:{axe:['*lowerarm01.R','*wrist.R',.75,-1],d:[.45,.8,-.3],e:[.2,-.7,-.7],c:.6}};
  g('o-goshi',{sexe:'m',objets:TAP(1.9,2.4,-.05),D:4.8,boucle:1,lent:.55,fort:['quadriceps','fessiers','lombaires'],aide:['dorsaux','biceps','abdos'],nom:'O-goshi, entrée de hanche',cam:{c:[0,.88,.0],h:2.05,l:2.0,az:74,el:8},debut:1.95,
   etapes:[[0,'Garde','Main gauche à la manche, main droite au revers.',.2],[.45,'Déséquilibre','Tire la manche vers toi, avance le pied droit entre les siens.',.95],[1.05,'Pivot','Tourne dos à lui, le bras droit passe autour de sa taille.',1.45],[1.6,'Chargement','Hanches plus basses que les siennes, tends un peu les jambes et penche-toi.',1.95],[2.5,'Retour','Ressors du même chemin et laisse-le se rétablir.',3.2]]},
  ()=>[[0,{...T,bL:K.TL,bR:K.TR}],[.4,{}],
    [.85,{p:[.0,.94,-.24],pr:[4,30],jR:{f:[.04,.05,-.10,14,50]}}],[1.05,{p:[.0,.88,-.17],pr:[6,75],jR:{f:[.09,0,.0,18,100]},jL:{f:[.09,.06,-.20,20,70]}}],
    [1.22,{p:[-.02,.81,-.11],pr:[4,122],sp:[5],jR:{f:[.09,0,.0,13,136]},jL:{f:[.0,.06,-.13,14,130]},...LG,bR:{R:BUS,h:[.33,1.03,.28],e:[.96,-.5,-.57],t:[-.3,1,0],d:[-.2,.1,1],c:.2}}],
    [1.4,{p:[-.03,.72,-.04],pr:[14,166],sp:[8],jR:{f:[.09,0,.0,8,174]},jL:{f:[-.10,.0,-.04,6,184]},bL:{...LG.bL},bR:TA}],
    [1.68,{p:[-.01,.78,-.03],pr:[28,178],hd:[-6]}],
    [1.95,{p:[.02,.79,-.03],pr:[46,180]}],[2.45,{}],
    [2.75,{p:[.04,.74,-.06],pr:[26,176]}],[3.0,{p:[.04,.80,-.12],pr:[12,150],sp:[4]}],
    [3.15,{p:[.02,.85,-.17],pr:[9,115],sp:[3],jR:{f:[.09,0,.0,9,132]},jL:{f:[.0,.05,-.14,10,125]},bR:{R:BUS,h:[.28,1.02,.22],e:[1,-.5,-.6],t:[-.3,1,0],d:[-.2,.1,1],c:.2}}],
    [3.36,{bR:{R:BUS,h:[.19,1.14,-.02],e:[.4,-1,.1],t:[-.5,.8,.2],d:[.8,.4,.3],c:.35},p:[.0,.89,-.21],pr:[6,70],sp:[2],hd:[-2],jL:{f:[.10,.05,-.22,10,60]},jR:{f:[.07,0,.0,10,90]}}],[3.68,{p:[.0,.95,-.28],pr:[4,25],jR:{f:[-.04,.05,-.16,10,30]},jL:{f:[.13,0,-.22,0,20]}}],[4.0,{...T,bL:K.TL,bR:K.TR}],[4.8,{}]],
  ()=>[[0,{...U,bL:K.UL,bR:K.UR}],[.4,{}],[.72,{}],[1.05,{bL:{R:BUS,h:[-.30,1.08,.0],e:[-1,-.6,.4],t:[.4,1,0],d:[.2,.1,-1],c:.3},p:[0,.90,.31],pr:[8,180],jL:{f:[-.23,0,.25,12,187]},jR:{f:[.23,0,.25,12,173]}}],[1.4,{p:[-.02,.885,.31],pr:[14,180],bR:{R:'*spine01',h:[.2,1.16,-.34],e:[1.01,-.36,.2],t:[-.3,1,0],d:[-.1,-.1,-1],c:.4},bL:{R:'*spine01',h:[-.28,1,0],e:[-1,-.4,.3],t:[.3,1,0],d:[.2,-.2,-1],c:.2}}],
    [1.95,{p:[.03,.915,.19],pr:[40,180],sp:[8],jL:{f:[-.23,.0,.25,46,187]},jR:{f:[.23,.0,.25,46,173]}}],[2.45,{}],[3.0,{bL:{R:BUS,h:[-.28,1.08,.02],e:[-1,-.4,.4],t:[.4,1,0],d:[.2,.1,-1],c:.3},p:[0,.905,.29],pr:[12,180],sp:[2],jL:{f:[-.23,0,.25,14,187]},jR:{f:[.23,0,.25,14,173]}}],[3.45,{p:[0,.90,.31],pr:[5,180],jL:U.jL,jR:U.jR}],[3.9,{...U,bL:K.UL,bR:K.UR}],[4.8,{}]]);
}
//>ogoshi
}
