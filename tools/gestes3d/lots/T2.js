{ // ---------- LOT T2 : judo, jiu-jitsu, lutte à deux ----------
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
OBJ.t2_tapis=o=>mesh(new THREE.BoxGeometry(o.w,.004,o.l),TAPIS,o.x||0,-.0005,o.z||0);
const TAP=(w,l,z=0,x=0)=>({t2_tapis:{w,l,z,x}}),PLAT={c:.03};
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
// main posée à plat : c côté, pt contact, n direction vers laquelle regarde la paume, d doigts
const MA=(c,pt,n,d,o={})=>{const a=v3(n).normalize(),b=v3(d);b.addScaledVector(a,-b.dot(a)).normalize();const t=c==='L'?a.clone().cross(b):b.clone().cross(a);return{h:pt,t:t.toArray(),d:b.toArray(),c:.1,...o}};
const DOS=(z=0,o={})=>({p:[0,.11,z],sol:1,pr:O([0,0,-1],[0,1,0]),sp:[6],hd:[10],jL:{f:[.15,0,z+.53,0,6],k:[.1,1,.25]},jR:{f:[-.15,0,z+.53,0,-6],k:[-.1,1,.25]},...o});
// l'autre, sur le dos, ponte puis redescend ; a = bras facultatifs pendant le pont
const PONT=(B0,h,a={})=>[[0,B0],[.9,{}],[1.7,{p:[B0.p[0],B0.p[1]+h,B0.p[2]-h*.15],pr:O([0,-h*2.7,-1],[0,1,-h*2.7]),sp:[B0.sp[0]-8],...a}],[2.4,{}],[3.4,B0],[5.2,{}]];
//>outils2
//<lateral
{ // CONTRÔLE LATÉRAL : il vient de sa gauche (+x), poitrine en travers, bras droit sous la tête, gauche sous l'aisselle
  const A0={R:'*spine02',p:[.52,.32,-.225],pr:O([-.985,.16,-.015],[-.10,-1,0]),sp:[6],hd:[-6,0,-4.5],jL:{K:[.255,.045,.12],A:[.645,.105,.26],pf:62},jR:{K:[.24,.05,-.7],A:[.66,.075,-.78],pf:62},
    bR:MA('R',[-.14,.055,-.6],[0,1,.1],[-1,0,.15],{e:[.9,-.5,-1],c:.3}),bL:MA('L',[-.2,.05,-.46],[0,1,0],[-.1,0,-1],{e:[-1,-.2,.7],c:.3})};
  const B0=DOS(0,{hd:[14],bL:MA('L',[.37,.3,-.025],[.3,1,0],[.3,.2,1],{R:'*root',e:[.6,-1,.2]}),bR:MA('R',[-.1,.47,-.23],[0,-1,0],[1,.1,.2],{R:'*spine01',e:[-1,.3,0]})});
  g('controle-lateral',{sexe:'m',objets:TAP(2.4,2.2,-.05,.05),D:5.2,boucle:1,lent:.8,fort:['dorsaux','abdos'],aide:['pectoraux','biceps','adducteurs'],nom:'Contrôle latéral, cent kilos',cam:{c:[.12,.25,-.1],h:1.25,l:2.35,az:40,el:22},debut:.3,
   etapes:[[0,'Position','Poitrine sur poitrine, un bras sous la tête, l’autre sous l’aisselle.',.3],[.9,'Il ponte','Suis son pont, hanches basses, genoux serrés contre lui.',1.8],[2.4,'Pression','Reviens lourd sur sa poitrine, serre les bras.',2.9]]},
  ()=>[[0,A0],[5.2,{}]],()=>PONT(B0,.08,{hd:[28]}));
}
//>lateral
//<kesa
{ // KESA-GATAME : assis contre son flanc droit (-x), bras droit autour de la tête, son bras droit sous l'aisselle gauche
  const A0={R:'*spine02',p:[-.36,.18,-.21],pr:O([.535,.835,-.165],[-.35,-.1,-1]),sp:[16.25,0,-4.5],hd:[10,-14,0],jR:{K:[-.42,.12,-.58],A:[-.52,.08,-1],F:[-20,200,-40]},jL:{K:[-.72,.09,-.05],A:[-.86,.07,.38],pf:50},
    bR:MA('R',[.15,.11,-.63],[0,1,.2],[-.3,0,-1],{e:[1,-.6,.3],c:.5}),bL:{axe:['*lowerarm01.R','*wrist.R',.5,1],d:[.4,.3,-1],e:[-1,-.6,.4],c:.6}};
  const B0=DOS(0,{hd:[14,0,0],bL:MA('L',[-.05,.42,-.18],[-1,-.2,-.2],[-.2,.3,-1],{e:[1,.2,.4]}),bR:MA('R',[-.62,.36,-.36],[0,-1,0],[-1,0,.4],{e:[-.2,1,-1],c:.2})});
  g('kesa-gatame',{sexe:'f',objets:TAP(2.2,2.4,-.1,-.15),D:5.2,boucle:1,lent:.8,fort:['dorsaux','biceps'],aide:['pectoraux','abdos','adducteurs'],nom:'Kesa-gatame, immobilisation',cam:{c:[-.2,.3,-.15],h:1.3,l:2.2,az:-140,el:20},debut:.3,
   etapes:[[0,'Position','Hanche contre son aisselle, un bras autour de la tête, l’autre serre son bras.',.3],[.9,'Il ponte','Baisse la tête, écarte les jambes et pèse sur sa poitrine.',1.8],[2.4,'Contrôle','Garde son bras serré sous ton aisselle.',2.9]]},
  ()=>[[0,A0],[5.2,{}]],()=>PONT(B0,.09));
}
//>kesa
//<nordsud
{ // NORD-SUD : tête sur son ventre, coudes serrés autour des épaules
  const A0={R:'*spine02',p:[0,.44,-.9075],pr:O([0,-.065,1],[0,-1,-.08]),sp:[1.75],hd:[-8,20,0],j:{K:[.33,.055,-.86],A:[.27,.075,-1.3],pf:62},b:MA('L',[.21,.1,-.06],[-1,.1,0],[-.1,-.2,1],{e:[1,-.8,-.4],c:.2})};
  const B0=DOS(0,{hd:[-2.25],b:MA('L',[.19,.375,-.725],[-1,.1,0],[-.1,1,-.6],{e:[1,-.1,.3],c:.15})});
  g('nord-sud',{sexe:'m',objets:TAP(1.8,2.8,-.35),D:5.2,boucle:1,lent:.8,fort:['dorsaux','abdos'],aide:['pectoraux','biceps'],nom:'Contrôle nord-sud',cam:{c:[0,.25,-.35],h:1.25,l:2.5,az:62,el:18},debut:.3,
   etapes:[[0,'Position','Tête sur son ventre, coudes serrés autour de ses épaules.',.3],[.9,'Il ponte','Suis le mouvement, hanches lourdes.',1.8],[2.4,'Pression','Repose ton poids sur sa poitrine.',2.9]]},
  ()=>[[0,A0],[.9,{}],[1.7,{R:'*spine02',p:[0,.475,-.92],pr:O([0,.03,1],[0,-1,.03])}],[2.4,{}],[3.4,A0],[5.2,{}]],()=>PONT(B0,.08,{hd:[16]}));
}
//>nordsud
//<kob
{ // GENOU SUR LE VENTRE : à sa gauche, tibia gauche en travers du ventre, pied droit loin
  const A0={R:'*spine02',p:[.3,.52,-.165],pr:O([-.795,.94,-.11],[-1,-.75,-.15]),sp:[17],hd:[-16],jL:{K:[-.11,.27,-.075],A:[.34,.34,-.045],pf:40},jR:{f:[.56,0,-.62,0,-70],k:[-.6,.4,-1]},
    bR:MA('R',[-.035,.27,-.38],[0,-1,-.1],[-.5,0,-1],{e:[.3,.2,-1],c:.8}),bL:MA('L',[.17,.56,.17],[0,-1,-.1],[-.3,-.1,1],{e:[.9,-.1,.7],c:.5})};
  const B0=DOS(0,{hd:[16],bL:MA('L',[.23,.3,-.12],[-.2,.3,1],[-1,.6,0],{R:'*lowerleg01.L',e:[1,-.3,.4]}),bR:MA('R',[-.15,.36,-.1],[1,-.2,.4],[.3,1,.5],{e:[-1,-.3,.4]})});
  g('genou-sur-le-ventre',{sexe:'f',objets:TAP(2.2,2.3,-.05,.1),D:5.2,boucle:1,lent:.8,fort:['quadriceps','abdos'],aide:['fessiers','adducteurs','épaules'],nom:'Genou sur le ventre',cam:{c:[.12,.5,-.1],h:1.45,l:1.9,az:-28,el:14},debut:.3,
   etapes:[[0,'Position','Tibia en travers du ventre, autre pied loin, dos droit.',.3],[.9,'Il pousse','Reste léger et suis ses hanches.',1.8],[2.4,'Pression','Pèse sur le tibia, une main au col, l’autre au genou.',2.9]]},
  ()=>[[0,A0],[5.2,{}]],()=>PONT(B0,.045));
}
//>kob
//<amer
{ // AMÉRICAINE depuis le contrôle latéral : son bras droit en équerre au sol, poignet cloué par ta main droite, bras gauche dessous
  const A0={R:'*spine02',p:[.42,.36,-.32],pr:O([-.955,.16,-.015],[-.10,-1,0]),sp:[6],hd:[-10.5,-4.5,.5],jL:{K:[.14,.02,.02],A:[.6,.075,.17],pf:62},jR:{K:[.14,.05,-.76],A:[.56,.075,-.86],pf:62},
    bR:MA('R',[-.44,.14,-.64],[0,-1,0],[-1,0,-.1],{R:'*lowerarm01.R',e:[.3,-1,-1],c:.6}),bL:MA('L',[-.31,.08,-.16],[0,-1,0],[-1,0,-.5],{e:[-.3,.8,1]})};
  const A1={bL:MA('L',[-.32,.05,-.4],[0,-1,0],[-.2,0,-1],{e:[-.1,.6,1]})},A2={bL:MA('L',[-.29,.145,-.63],[0,-1,-.1],[-.1,.1,-1],{R:'*lowerarm01.R',e:[-.1,.3,1],c:.6})};
  const B0=DOS(0,{hd:[12,18,0],bL:MA('L',[.33,.33,-.1],[.3,1,0],[.3,.2,1],{R:'*root',e:[.63,-1,.17]}),bR:MA('R',[-.43,.05,-.71],[0,1,0],[-.1,0,-1],{e:[-1,.4,.9]})});
  const B2={bR:MA('R',[-.42,.05,-.53],[0,1,0],[-.05,-.1,-1],{e:[-.6,1,.6]})};
  g('americaine',{sexe:'m',objets:TAP(2.4,2.2,-.05,.05),D:6,boucle:1,lent:.8,fort:['pectoraux','avant-bras'],aide:['biceps','dorsaux','épaules'],nom:'Américaine, bras en équerre',cam:{c:[-.1,.25,-.3],h:1.2,l:2.0,az:-172,el:42},debut:2.6,
   etapes:[[0,'Poignet au sol','Cloue le dos de sa main au sol, coude contre son oreille.',.3],[.7,'Bras dessous','Glisse l’autre bras sous le sien et saisis ton propre poignet.',1.9],[2.2,'Clé','Ramène son coude vers ses côtes et lève-le doucement.',3.1],[3.7,'Relâche','Arrête dès qu’il tape, puis repose son bras.',4.6]]},
  ()=>[[0,A0],[.7,{}],[1.2,A1],[1.8,A2],[2.2,{}],[3.6,{}],[4.4,{}],[5.0,A1],[5.5,A0],[6,{}]],()=>[[0,B0],[2.2,{}],[3.0,B2],[3.6,{}],[4.3,B0],[6,{}]]);
}
//>amer
//<frappes
{ // FRAPPES AU SOL depuis la montée : une main contrôle, l'autre frappe court sur sa garde
  const G=q=>{const x=q==='L'?-1:1;return MA(q,[x*.075,.33,.60],[-x*.3,0,1],[-x*.3,.5,1],{e:[x*.5,-.4,-1],c:.4})};
  const Bb={p:[0,.11,-.03],pr:O([0,-.03,.97],[0,1,0]),sp:[10],hd:[26],sol:1,j:{f:[-.18,0,-.62,0,180],k:[-.1,1,-.3]},bL:G('L'),bR:G('R')};
  const A0={R:'*root',p:[-.03,.355,.06],pr:[22],sp:[10],hd:[6],j:{K:[.32,.1,.33],A:[.24,.075,-.05],pf:62},bL:MA('L',[.03,.3,.36],[0,-1,-.1],[-.4,0,1],{R:'*spine01',e:[1,.2,-.2],c:.15}),bR:MA('R',[-.13,.78,.45],[1,0,-.4],[.1,.9,.4],{R:BUS,e:[-.5,-1,-.3],c:1})};
  const AR={pr:[18,8],sp:[6,14],bR:MA('R',[-.25,.78,.33],[1,-.1,-.3],[.1,.35,1],{R:BUS,e:[-.7,-1,-.5],c:1})},FR={pr:[17,-8],sp:[9,-18],bR:MA('R',[-.055,.44,.55],[.3,-.4,-.8],[.2,-.65,.75],{e:[-1,.1,-.6],c:1})};
  g('frappes-au-sol',{sexe:'f',objets:TAP(1.6,2.5,.1),D:4,boucle:1,lent:.6,fort:['pectoraux','épaules','triceps'],aide:['abdos','obliques','adducteurs'],nom:'Frappes au sol depuis la montée',cam:{c:[0,.48,.18],h:1.4,l:1.9,az:-50,el:12},debut:.95,
   etapes:[[0,'Position stable','Assis sur son ventre, une main sur sa poitrine.',.2],[.5,'Armé','Garde le buste droit et le bras court.',.72],[.8,'Frappe','Tourne l’épaule et frappe droit vers le bas, sans perdre l’équilibre.',.98],[1.1,'Retour','Ramène le poing et recommence sans te coucher.',1.5]]},
  ()=>[[0,A0],[.45,{}],[.72,AR],[.96,FR],[1.04,{}],[1.45,A0],[1.9,{}],[2.17,AR],[2.41,FR],[2.49,{}],[2.9,A0],[4,{}]],()=>[[0,Bb],[4,{}]]);
}
//>frappes
//<papillon
{ // GARDE PAPILLON : assis, dos rond, pieds en crochets sous les cuisses de l'autre à genoux
  const A0={p:[.03,.12,0],sol:1,pr:[-4],sp:[34],hd:[8,-34,8],j:{f:[.17,0,.46,0,4],k:[.8,.9,.1]},b:MA('L',[.1,.72,.64],[-.2,.1,-1],[-1,.2,0],{R:'*spine01',e:[1,-.5,-.1],c:.15})};
  const B0={p:[0,.37,.68],pr:[20,180],sp:[4],hd:[-8,20],jL:{K:[-.3,.055,.36],A:[-.22,.075,.8],pf:58},jR:{K:[.3,.055,.36],A:[.22,.075,.8],pf:58},b:MA('L',[-.13,.64,.05],[0,-.3,1],[.8,-.6,0],{R:'*spine01',e:[-1,.3,-.3],c:.12})};
  g('garde-papillon',{sexe:'m',objets:TAP(1.7,2.3,.25),D:5,boucle:1,lent:.75,fort:['fléchisseurs','abdos'],aide:['quadriceps','biceps','dorsaux'],nom:'Garde papillon',cam:{c:[0,.45,.32],h:1.25,l:1.75,az:78,el:12},debut:.3,
   etapes:[[0,'Position','Assis, dos arrondi, tête contre lui, pieds en crochets sous ses cuisses.',.3],[.9,'Élévation','Bascule en arrière et soulève-le avec les crochets.',1.7],[2.5,'Retour','Rassieds-toi, garde les bras sous ses aisselles.',3.4]]},
  ()=>[[0,A0],[.9,{}],[1.7,{pr:[-26],sp:[38],hd:[16,-34,8],j:{f:[.17,.075,.42,4,4],k:[.8,.9,.1]}}],[2.4,{}],[3.4,A0],[5,{}]],
  ()=>[[0,B0],[.9,{}],[1.7,{p:[0,.475,.58],pr:[34,180],jL:{K:[-.3,.125,.32],A:[-.22,.11,.80],pf:58},jR:{K:[.3,.125,.32],A:[.22,.11,.80],pf:58}}],[2.4,{}],[3.4,B0],[5,{}]]);
}
//>papillon
//<demi
{ // DEMI-GARDE, genou bouclier : sur le côté droit, sa jambe droite entre tes jambes, bras gauche sous son aisselle
  const A0={p:[.12,.17,.155],sol:1,pr:O([.085,.33,-1.015],[-.72,.65,.25]),sp:[35.25],hd:[7.5],jL:{K:[-.17,.31,.135],A:[.35,.335,.36],pf:20,R:'*spine05'},jR:{K:[-.06,.115,.395],A:[.265,.17,.65],pf:10},
    bL:MA('L',[-.185,-.065,-.02],[1,0,.3],[.1,.3,-1],{R:'*spine01',lo:1,e:[.41,-1.115,-.15],c:.15}),bR:MA('R',[-.21,.46,-.035],[-.2,.2,1],[-.3,1,.1],{R:'*upperarm01.L',e:[-1,-.6,-.3],c:.2})};
  const B0={p:[.015,.38,.47],pr:[52,180],sp:[22.75],hd:[-14],jR:{K:[.21,.12,.32],A:[.125,.09,.84],pf:58},jL:{K:[-.39,.06,.4],A:[-.3,.075,.86],pf:58},bL:PL('L',-.46,-.10,180,{e:[-1,.4,.4]}),bR:PL('R',.42,-.14,180,{e:[1,.4,.375]})};
  g('demi-garde',{sexe:'f',objets:TAP(1.9,2.4,.15),D:5,boucle:1,lent:.75,fort:['adducteurs','obliques'],aide:['fléchisseurs','abdos','dorsaux'],nom:'Demi-garde, genou bouclier',cam:{c:[0,.4,.2],h:1.25,l:1.9,az:115,el:20},debut:.3,
   etapes:[[0,'Position','Sur le côté, sa jambe entre les tiennes, genou bouclier contre lui.',.3],[.9,'Il avance','Repousse avec le tibia, bras sous son aisselle.',1.7],[2.5,'Distance','Garde ta place sur le côté.',3.4]]},
  ()=>[[0,A0],[5,{}]],()=>[[0,{...B0,p:[.01,.35,.49],pr:[46,180]}],[.9,{}],[1.7,B0],[2.4,{}],[3.4,{p:[.01,.35,.49],pr:[46,180]}],[5,{}]]);
}
//>demi
//<dos
{ // PRISE DE DOS : assis derrière, ceinture de sécurité (bras droit par-dessus l'épaule, gauche sous l'aisselle), puis les deux crochets
  const JA=c=>{const q=c==='L'?1:-1;return{A:[q*.1,.405,.41],kd:[q*.98,.72,-.01],F:[10,q*-20,q*20]}},JX=c=>{const q=c==='L'?1:-1;return{f:[q*.36,0,.26,0,q*20],k:[q*.6,1,.1]}},JM=c=>{const q=c==='L'?1:-1;return{A:[q*.31,.43,.45],kd:[q*.98,.45,-.01],F:[14,q*-10,q*10]}},JB=c=>{const q=c==='L'?1:-1;return{f:[q*.2,-.01,.88,0,q*8],k:[q*.35,1,.3]}};
  const A0={p:[.02,.12,-.34],sol:1,pr:[-20],sp:[10],hd:[-3,4.5,11],jL:JX('L'),jR:JX('R'),bR:{R:'*spine01',h:[-.01,.54,.085],e:[-1,.12,.2],t:[.2,1,0],d:[1,-.5,.1],c:.6},bL:{R:'*spine01',h:[.03,.35,.075],e:[1,-.6,.1],t:[-.2,1,0],d:[-1,.2,.1],c:.6}},B0={p:[-.04,.12,.06],sol:1,pr:[-42],sp:[21],hd:[18],jL:JB('L'),jR:JB('R')};
  g('prise-de-dos',{sexe:'m',objets:TAP(1.6,2.2,.15),D:5.6,boucle:1,lent:.8,fort:['dorsaux','biceps'],aide:['adducteurs','fléchisseurs','abdos'],nom:'Prise de dos, ceinture et crochets',cam:{c:[0,.45,.05],h:1.25,l:1.6,az:36,el:10},debut:2.4,
   etapes:[[0,'Ceinture','Un bras par-dessus l’épaule, l’autre sous l’aisselle, mains jointes.',.3],[.7,'Premier crochet','Passe un pied à l’intérieur de sa cuisse.',1.4],[1.6,'Deuxième crochet','Passe l’autre pied, poitrine collée à son dos.',2.4],[3.3,'Retour','Garde la ceinture et ressors les pieds.',4.2]]},
  ()=>[[0,A0],[.7,{}],[1.05,{jR:JM('R')}],[1.4,{jR:JA('R')}],[1.6,{}],[1.95,{jL:JM('L')}],[2.3,{jL:JA('L')}],[3.3,{}],[3.65,{jL:JM('L')}],[4.0,{jL:JX('L')}],[4.1,{}],[4.45,{jR:JM('R')}],[4.8,A0],[5.6,{}]],
  ()=>[[0,{...B0,bR:{axe:['*lowerarm01.R','*wrist.R',.35,-1],d:[-.2,1,-.3],e:[-1,-.8,.3],c:.6},bL:{axe:['*lowerarm01.R','*wrist.R',.78,1],d:[.2,1,-.3],e:[1,-.78,.3],c:.6}}],[5.6,{}]]);
}
//>dos
//<guillotine
{ // GUILLOTINE debout : sa tête sous ton aisselle droite, avant-bras sous le menton
  const A0={p:[.03,.92,-.045],pr:[16],sp:[14],hd:[6],jL:{f:[.17,0,.2,0,6]},jR:{f:[-.17,0,-.14,0,-10]},bR:MA('R',[-.065,.99,.16],[.6,.6,-.5],[1,.3,.1],{R:'*neck01',e:[-1,.1,.1],c:.5}),bL:MA('L',[-.03,.99,.2],[-.4,.2,-1],[-1,.5,.1],{R:'*neck01',e:[1,-.6,-.2],c:.6})};
  const B0={p:[-.2,.86,.77],pr:[76,180],sp:[6],hd:[10],jL:{f:[-.36,0,.66,8,186],k:[-.1,0,-1]},jR:{f:[-.04,0,.8,16,174],k:[.1,0,-1]},bL:MA('L',[-.235,.965,-.03],[1,0,0],[-.1,.2,-1],{R:'*root',e:[-1,-.4,.2],c:.2}),bR:MA('R',[.2,.92,.13],[-1,0,-.3],[0,.1,-1],{R:'*root',e:[1,-.6,.3],c:.2})};
  g('guillotine',{sexe:'m',objets:TAP(1.8,2.4,.3,-.05),D:4.8,boucle:1,lent:.75,fort:['biceps','avant-bras'],aide:['dorsaux','épaules','fessiers'],nom:'Guillotine debout',cam:{c:[-.08,.85,.32],h:2.0,l:1.9,az:-52,el:8},debut:.3,
   etapes:[[0,'Prise','Sa tête sous ton aisselle, avant-bras sous le menton, mains jointes.',.3],[.9,'Serre','Avance les hanches et remonte les épaules doucement.',1.7],[2.6,'Relâche','Arrête dès qu’il tape.',3.4]]},
  ()=>[[0,A0],[.8,{}],[1.7,{p:[.03,.945,.04],pr:[4],sp:[10],hd:[12]}],[2.6,{}],[3.5,A0],[4.8,{}]],()=>[[0,B0],[.8,{}],[1.7,{p:[-.2,.875,.80],pr:[70,180],hd:[-4]}],[2.6,{}],[3.5,B0],[4.8,{}]]);
}
//>guillotine
//<clinch
{ // CLINCH MUAY
  const FA={jL:{f:[.17,0,-.11,0,8]},jR:{f:[-.15,0,-.3,8,-10]}},T0={p:[-.03,.955,-.33],pr:[9],sp:[-3],hd:[14,0,-14],...FA,
    bL:MA('L',[-.01,.01,-.10],[0,0,1],[1,.3,0],{R:'*head',lo:1,e:[.35,-1,.1],c:.2}),bR:MA('R',[.01,.03,-.132],[0,0,1],[-1,.3,0],{R:'*head',lo:1,e:[-.35,-1,.1],c:.2})};
  const U0={p:[.02,.87,.36],pr:[24,180],sp:[6],hd:[-2,0,-6],jL:{f:[-.15,0,.24,0,187]},jR:{f:[.15,0,.38,8,173]},bL:MA('L',[-.23,1.08,-.27],[1,0,0],[0,.2,-1],{R:'*root',e:[-1,-.5,.2],c:.2}),bR:MA('R',[.19,1.08,-.27],[-1,0,0],[0,.2,-1],{R:'*root',e:[1,-.5,.2],c:.2})};
  g('clinch-muay',{sexe:'m',objets:TAP(1.8,2.2,0),D:4.8,boucle:1,lent:.7,fort:['dorsaux','avant-bras','biceps'],aide:['trapèzes','abdos','mollets'],nom:'Clinch de muay-thaï, double saisie de nuque',cam:{c:[0,.92,.0],h:2.05,l:1.7,az:62,el:8},debut:.3,
   etapes:[[0,'Saisie','Mains derrière la tête, coudes serrés, front contre son épaule.',.3],[.9,'Tire','Tire sa tête vers le bas, hanches proches.',1.7],[2.6,'Retour','Garde les coudes fermés et l’équilibre.',3.4]]},
  ()=>[[0,T0],[.8,{}],[1.5,{p:[-.03,.925,-.42],pr:[16],sp:[2]}],[2.3,{}],[3.2,T0],[4.8,{}]],()=>[[0,U0],[.8,{}],[1.5,{p:[.02,.855,.44],pr:[36,180],sp:[10]}],[2.3,{}],[3.2,U0],[4.8,{}]]);
}
//>clinch
//<genou
{ // GENOU EN CLINCH
  const FA={jL:{f:[.17,0,-.11,0,8]},jR:{f:[-.15,0,-.3,8,-10]}},T0={p:[-.03,.955,-.33],pr:[9],sp:[-3],hd:[14,0,-14],...FA,
    bL:MA('L',[-.01,.05,-.1],[0,0,1],[1,.3,0],{R:'*head',lo:1,e:[.35,-1,.1],c:.2}),bR:MA('R',[.01,.03,-.132],[0,0,1],[-1,.3,0],{R:'*head',lo:1,e:[-.35,-1,.1],c:.2})};
  const U0={p:[.02,.87,.36],pr:[24,180],sp:[6],hd:[-2,0,-6],jL:{f:[-.15,0,.24,0,187]},jR:{f:[.15,0,.38,8,173]},bL:MA('L',[-.23,1.08,-.27],[1,0,0],[0,.2,-1],{R:'*root',e:[-1,-.5,.2],c:.2}),bR:MA('R',[.19,1.08,-.27],[-1,0,0],[0,.2,-1],{R:'*root',e:[1,-.5,.2],c:.2})};
  const PT={p:[-.03,.925,-.42],pr:[16],sp:[2]},PU={p:[.02,.855,.48],pr:[36,180],sp:[10]};
  g('genou-en-clinch',{sexe:'m',objets:TAP(1.8,2.4,-.05),D:3.8,boucle:1,lent:.5,fort:['fléchisseurs','abdos'],aide:['dorsaux','fessiers','mollets'],nom:'Genou en clinch',cam:{c:[0,.92,-.05],h:2.05,l:1.8,az:-66,el:8},debut:1.15,
   etapes:[[0,'Clinch','Mains derrière la tête, coudes fermés.',.2],[.4,'Élan','Recule la jambe droite et tire sa tête vers le bas.',.78],[.88,'Genou','Monte le genou dans l’axe et avance la hanche.',1.15],[1.25,'Retour','Repose le pied derrière et reprends ta garde.',1.9]]},
  ()=>[[0,T0],[.4,{}],[.58,{jR:{f:[-.16,.07,-.46,22,-11]}}],[.78,{...PT,jR:{f:[-.17,0,-.62,34,-12]}}],[.88,{}],[1.13,{p:[-.05,.925,-.29],pr:[-12],sp:[14],hd:[16,0,-10],jL:{f:[.17,0,-.11,14,14]},jR:{K:[-.03,1.04,.2],A:[-.05,.66,-.1],pf:34}}],[1.2,{}],[1.45,{p:[-.02,.94,-.38],pr:[10],sp:[8],jR:{f:[-.16,.08,-.42,30,-10]}}],[1.62,{jL:T0.jL,jR:T0.jR}],[2.1,T0],[3.8,{}]],
  ()=>[[0,U0],[.4,{}],[.8,PU],[1.0,{}],[1.16,{p:[-.02,.875,.53],pr:[42,180],sp:[14]}],[1.4,{}],[2.1,U0],[3.8,{}]]);
}
//>genou
//<ceinture
{ // CEINTURE ARRIÈRE : mains serrées sous le nombril, hanches collées, poussée des jambes
  const A0={p:[.015,.9,-.31],pr:[14],sp:[3.5],hd:[-8.25,8.25,-24.5],jL:{f:[.24,0,-.16,0,14]},jR:{f:[-.24,0,-.26,0,-14]},bL:MA('L',[-.01,.985,.16],[0,0,-1],[-1,-.1,0],{R:'*root',e:[1,-.4,-.3],c:.6}),bR:MA('R',[-.015,.98,.16],[0,.1,-1],[1,-.1,0],{R:'*root',e:[-1,-.4,-.3],c:.5})};
  const B0={p:[-.015,.89,0],pr:[6],sp:[10],hd:[2],jL:{f:[.13,0,.1,0,8]},jR:{f:[-.13,0,.1,0,-8]},bL:MA('L',[.13,.92,.14],[0,0,-1],[-1,-.3,0],{R:'root',e:[1,-.6,-.4],c:.4}),bR:MA('R',[-.115,1,.2],[0,0,-1],[1,-.3,0],{R:'root',e:[-1,-.6,-.4],c:.4})};
  g('ceinture-arriere',{sexe:'m',objets:TAP(1.7,2.1,0),D:4.8,boucle:1,lent:.7,fort:['quadriceps','fessiers','lombaires'],aide:['biceps','dorsaux','avant-bras'],nom:'Ceinture arrière',cam:{c:[0,.95,-.1],h:2.15,l:1.7,az:58,el:8},debut:1.9,
   etapes:[[0,'Prise','Derrière lui, mains serrées sous son nombril, hanches proches.',.3],[.7,'Descends','Plie les jambes, dos droit, hanches sous les siennes.',1.2],[1.4,'Pousse','Tends les jambes et avance les hanches pour le décoller.',2.0],[2.6,'Repose','Repose-le debout sans lâcher.',3.2]]},
  ()=>[[0,A0],[.6,{}],[1.2,{p:[.055,.84,-.36],pr:[22],sp:[2]}],[1.35,{}],[1.95,{p:[.015,.965,-.25],pr:[-2],sp:[-2],hd:[8,2,-18]}],[2.5,{}],[3.1,{p:[.015,.86,-.31],pr:[16],sp:[3.5],hd:A0.hd}],[3.6,A0],[4.8,{}]],
  ()=>[[0,B0],[.6,{}],[1.2,{p:[-.015,.875,-.005],pr:[9]}],[1.38,{}],[1.95,{p:[-.015,1.02,.055],pr:[-10],sp:[10],jL:{f:[.12,.09,.12,34,8],k:[.1,.2,1]},jR:{f:[-.12,.09,.12,34,-8],k:[-.1,.2,1]}}],[2.5,{}],[2.95,{p:[-.015,.9,0],pr:[4],jL:{f:[.13,0,.1,8,8]},jR:{f:[-.13,0,.1,8,-8]}}],[3.2,{p:[-.015,.875,0],pr:[8],jL:B0.jL,jR:B0.jR}],[3.6,B0],[4.8,{}]]);
}
//>ceinture
//<kimura
{ // KIMURA depuis le contrôle latéral : son bras droit plié vers la hanche, poignet tenu par ta main gauche, bras droit dessous
  const A0={R:'*spine02',p:[.42,.36,-.32],pr:O([-.915,.2,-.055],[-.10,-1,0]),sp:[0],hd:[-10.5,-4.5,.5],jL:{K:[.14,.02,.06],A:[.64,.115,.17],pf:62},jR:{K:[.14,.05,-.76],A:[.56,.075,-.86],pf:62},
    bL:MA('L',[-.49,.11,-.15],[0,-1,0],[-1,0,.1],{R:'*lowerarm01.R',e:[.3,-1,1],c:.6}),bR:MA('R',[-.28,.05,-.74],[0,-1,0],[-1,0,.3],{e:[-.3,.8,-1]})};
  const A1={bR:MA('R',[-.32,.05,-.52],[0,-1,0],[-.2,0,1],{e:[-.1,.6,-1]})},A2={bR:MA('R',[-.29,.145,-.25],[0,-1,-.1],[-.1,.1,1],{R:'*lowerarm01.R',e:[-.1,.3,-1],c:.6})};
  const B0=DOS(0,{hd:[12,18,0],bL:MA('L',[.33,.37,-.1],[.3,1,0],[.3,.2,1],{R:'*root',e:[.71,-.96,.13]}),bR:MA('R',[-.38,.05,-.06],[0,-1,0],[0,0,1],{e:[-1,.4,-.5]})});
  const B2={p:[-.03,.115,0],pr:O([0,0,-1],[.22,1,0]),sp:[8,-16,0],bR:MA('R',[-.4,.21,-.08],[.3,-1,0],[.1,.1,1],{e:[-.8,1,-.4]})};
  g('kimura',{sexe:'m',objets:TAP(2.4,2.2,-.05,.05),D:6,boucle:1,lent:.8,fort:['dorsaux','biceps'],aide:['avant-bras','pectoraux','épaules'],nom:'Kimura, clé d’épaule',cam:{c:[-.1,.25,-.3],h:1.2,l:2.0,az:-120,el:38},debut:2.6,
   etapes:[[0,'Poignet saisi','Tiens son poignet, bras plié à angle droit, vers sa hanche.',.3],[.7,'Bras en 4','Passe l’autre bras sous le sien et saisis ton propre poignet.',1.9],[2.2,'Clé','Coude collé, tourne son bras vers son dos avec tout le corps.',3.1],[3.7,'Relâche','Arrête dès qu’il tape, puis repose son bras.',4.6]]},
  ()=>[[0,A0],[.7,{}],[1.2,A1],[1.8,A2],[2.2,{}],[3.6,{}],[4.4,{}],[5.0,A1],[5.5,A0],[6,{}]],()=>[[0,B0],[2.2,{}],[3.0,B2],[3.6,{}],[4.3,B0],[6,{}]]);
}
//>kimura
//<ouchi
{ // O-UCHI-GARI : pas au centre, la jambe droite fauche en cercle l'intérieur de sa jambe gauche
  const T={p:[-.03,.94,-.39],pr:[3],sp:[2],hd:[-2],jL:{f:[.13,0,-.22,0,6]},jR:{f:[-.13,0,-.3,0,-8]}},K=prises('m','f',-.36,.32),U={p:[.03,.885,.35],pr:[2,180],sp:[2],hd:[0],jL:{f:[-.25,0,.28,0,194.5]},jR:{f:[.18,0,.23,0,170]}};
  g('o-uchi-gari',{sexe:'m',objets:TAP(1.9,2.5,.1),D:3.6,fondu:1,lent:.55,fort:['fessiers','ischios'],aide:['pectoraux','abdos','mollets','adducteurs'],nom:'O-uchi-gari, grand fauchage intérieur',cam:{c:[-.02,.9,.1],h:2.1,l:2.0,az:-58,el:8},debut:1.95,
   etapes:[[0,'Garde','Main gauche à la manche, main droite au revers.',.2],[.45,'Entrée','Avance le pied droit au centre, entre ses pieds.',.9],[1.0,'Appui','Rapproche le pied gauche derrière le droit, buste contre buste.',1.25],[1.35,'Fauchage','Dessine un cercle derrière sa jambe et avance le buste.',2.05]]},
  ()=>[[0,{...T,bL:K.TL,bR:K.TR}],[.4,{}],[.65,{p:[.01,.95,-.26],pr:[4],jR:{f:[-.06,.06,-.12,2,2]}}],[.88,{p:[.02,.92,-.17],pr:[5],jR:{f:[-.01,0,.05,0,2]}}],[1.05,{p:[.03,.91,-.1],jL:{f:[.12,.05,-.2,12,14]}}],[1.25,{p:[.05,.91,-.05],pr:[6],jL:{f:[.12,0,-.1,4,22]}}],
    [1.42,{p:[.06,.92,0],pr:[4],jR:{K:[0,.5,.3],A:[.05,.16,.49],pf:8}}],[1.68,{p:[.06,.95,0],pr:[6],jR:{K:[-.02,.5,.3],A:[-.32,.2,.5],pf:25}}],[2.05,{p:[.07,.91,.07],pr:[18],sp:[6],hd:[-6],jR:{K:[-.12,.55,.25],A:[-.45,.33,.3],pf:30}}],[3.6,{}]],
  ()=>[[0,{...U,bL:K.UL,bR:K.UR}],[.8,{}],[1.25,{p:[-.03,.85,.37],pr:[-4,180]}],[1.68,{p:[.04,.875,.42],pr:[-9,180]}],[2.05,{p:[.08,.87,.5],pr:[-24,180,3],hd:[12],jL:{K:[-.28,.58,.27],A:[-.34,.24,0],pf:10}}],[3.6,{}]]);
}
//>ouchi
//<kouchi
{ // KO-UCHI-GARI : la plante du pied droit accroche l'intérieur de son talon droit et le tire vers ses orteils
  const T={p:[0,.93,-.44],pr:[3],sp:[8],hd:[-2],jL:{f:[.13,0,-.22,0,6]},jR:{f:[-.13,0,-.3,0,-8]}},K=prises('m','f',-.36,.32),U={p:[.04,.895,.36],pr:[2,180],sp:[8],hd:[0],jL:{f:[-.17,0,.25,0,190]},jR:{f:[.17,0,.25,0,170]}};
  g('ko-uchi-gari',{sexe:'m',objets:TAP(1.9,2.4,.05),D:3.6,fondu:1,lent:.55,fort:['adducteurs','ischios'],aide:['pectoraux','abdos','mollets'],nom:'Ko-uchi-gari, petit fauchage intérieur',cam:{c:[.02,.9,.05],h:2.1,l:1.9,az:52,el:8},debut:1.9,
   etapes:[[0,'Garde','Main gauche à la manche, main droite au revers.',.2],[.45,'Il avance','Attire-le et avance le pied gauche, buste de côté.',.95],[1.1,'Accroche','Glisse la plante du pied droit derrière l’intérieur de son talon.',1.45],[1.55,'Fauchage','Tire son pied vers ses orteils et pousse vers ce côté.',2.0]]},
  ()=>[[0,{...T,bL:K.TL,bR:K.TR}],[.4,{}],[.62,{p:[.01,.95,-.32],pr:[4,6],jL:{f:[.09,.05,-.18,8,18]}}],[.85,{p:[.02,.89,-.25],pr:[4,14],jL:{f:[.12,0,-.21,0,38]}}],[1.1,{p:[.04,.92,-.18],pr:[4,18],jR:{f:[-.04,.07,.02,10,20]}}],[1.4,{p:[.05,.91,-.13],pr:[5,20],jR:{f:[.06,.055,.36,-6,48,14]}}],
    [1.55,{}],[1.95,{p:[.09,.94,-.04],pr:[14,14],sp:[10],jR:{f:[.05,.06,.1,-2,38,20]}}],[3.6,{}]],
  ()=>[[0,{...U,bL:K.UL,bR:K.UR}],[.45,{}],[.7,{p:[.01,.885,.28],jR:{f:[.19,.05,.17,4,170]}}],[.92,{p:[.03,.88,.26],pr:[2,180],jR:{f:[.2,0,.13,0,170]}}],[1.5,{p:[.05,.875,.29],pr:[-4,180]}],[1.95,{p:[.12,.81,.36],pr:[-20,182,-8],hd:[10],jR:{f:[.26,.07,-.12,-16,166],k:[.1,.4,-1]}}],[3.6,{}]]);
}
//>kouchi
//<ogoshi
{ // O-GOSHI : le bras droit passe sous son bras gauche et contourne sa taille par ce côté ; bassin en travers, buste moins tourné que les hanches
  const T={p:[0,.97,-.39],pr:[3],sp:[.5],hd:[-2],jL:{f:[.16,0,-.25,0,10.5]},jR:{f:[-.13,0,-.3,0,-8]}},K=prises('m','f',-.36,.32),U={p:[0,.885,.32],pr:[2,180],sp:[.5],hd:[0],jL:{f:[-.19,0,.25,0,187]},jR:{f:[.19,0,.25,0,173]}};
  const LG=(d,e)=>({bL:{axe:['*lowerarm01.R','*wrist.R',.75,-1],d,e,c:.6}});
  g('o-goshi',{sexe:'m',objets:TAP(1.9,2.4,-.05),D:3.6,fondu:1,lent:.5,fort:['quadriceps','fessiers','lombaires'],aide:['dorsaux','biceps','obliques'],nom:'O-goshi, entrée de hanche',cam:{c:[0,.88,.02],h:2.05,l:2.0,az:-60,el:10},debut:2.0,
   etapes:[[0,'Garde','Main gauche à la manche, main droite au revers.',.2],[.45,'Bras à la taille','Avance le pied droit et passe le bras sous son bras gauche.',.95],[1.05,'Pivot','Tourne les hanches en travers, plus basses que les siennes.',1.5],[1.6,'Chargement','Serre sa taille, tire la manche, pousse des jambes et tourne la tête.',2.05]]},
  ()=>[[0,{...T,bL:K.TL,bR:K.TR}],[.4,{}],
    [.62,{p:[-.01,.91,-.29],pr:[4,12],jR:{f:[-.09,.06,-.18,6,24]},bR:MA('R',[-.33,1.01,.04],[1,0,.1],[0,-.1,1],{R:'*spine04',e:[-1,-.8,-.4],c:.15})}],
    [.82,{p:[-.09,.91,-.2],pr:[5,34],sp:[3,-6],jL:T.jL,jR:{f:[-.01,0,-.02,4,70.5],k:[.35,0,1]},bR:MA('R',[-.33,1.02,.36],[1,0,-.1],[.3,0,1],{R:'*spine04',e:[-1,-.1,-.6],c:.15})}],
    [1.05,{p:[-.12,.84,-.07],pr:[6,74],sp:[14.5,-3.5,-3],jL:{f:[.03,.03,-.33,14,60]},jR:{f:[.01,0,-.02,12,95.5]},bR:MA('R',[-.14,1.04,.45],[.1,0,-1],[1,.05,.1],{R:'*spine04',e:[-.96,-.14,-.24],c:.15}),...LG([-.2,1,.0],[.1,-1,-.8])}],
    [1.3,{p:[-.16,.82,-.08],pr:[7,110],sp:[11,-28,-5],hd:[0,20],jL:{f:[-.1,.07,-.24,14,131]},jR:{f:[.03,0,-.05,10,130]}}],
    [1.5,{p:[-.13,.7,-.03],pr:[8,130],sp:[6,-26,-7],hd:[0,30],jL:{f:[-.23,0,-.16,0,148]},jR:{f:[.05,0,-.05,4,148]}}],
    [2.0,{p:[-.15,.81,-.05],pr:[14,134],sp:[6,-28,-20],hd:[-6,36]}],[3.6,{}]],
  ()=>[[0,{...U,bL:K.UL,bR:K.UR}],[.4,{}],[.62,{bL:{R:BUS,h:[-.36,1.24,.02],e:[-1,-.3,.2],t:[.4,1,0],d:[.2,.1,-1],c:.2}}],[.85,{bL:{R:BUS,h:[-.4,1.34,-.05],e:[-1,.1,.2],t:[.4,1,0],d:[.1,.0,-1],c:.15}}],
    [1.05,{p:[.01,.84,.36],pr:[6,180],jL:{f:[-.19,0,.25,8,187]},jR:{f:[.19,0,.25,8,173]},bR:{R:BUS,h:[.24,1.12,-.16],e:[1,-.5,.3],t:[-.3,1,0],d:[-.1,0,-1],c:.4}}],
    [1.3,{p:[.01,.885,.31],pr:[8,180],bL:MA('L',[-.13,.05,-.1],[0,-.1,1],[.8,-.5,0],{R:'*spine01',lo:1,e:[-1,.2,.36],c:.12})}],[1.5,{}],
    [2.0,{p:[.04,.965,.31],pr:[21,180],sp:[6],jL:{f:[-.19,0,.25,42,187]},jR:{f:[.19,0,.25,42,173]}}],[3.6,{}]]);
}
//>ogoshi
//<uchi
{ // UCHI-MATA : même entrée, bras droit dans son dos, puis cuisse droite fauchée vers l'arrière à l'intérieur de sa cuisse gauche
  const T={p:[0,.97,-.39],pr:[3],sp:[.5],hd:[-2],jL:{f:[.16,0,-.25,0,10.5]},jR:{f:[-.13,0,-.3,0,-8]}},K=prises('m','f',-.36,.32),U={p:[0,.885,.32],pr:[2,180],sp:[.5],hd:[0],jL:{f:[-.19,0,.25,0,187]},jR:{f:[.19,0,.25,0,173]}};
  const LG=(d,e)=>({bL:{axe:['*lowerarm01.R','*wrist.R',.75,-1],d,e,c:.6}});
  g('uchi-mata',{sexe:'m',objets:TAP(2.0,2.6,.05),D:3.8,fondu:1,lent:.5,fort:['fessiers','ischios'],aide:['mollets','lombaires','dorsaux','biceps'],nom:'Uchi-mata, entrée',cam:{c:[-.02,.86,.08],h:2.05,l:2.2,az:-60,el:10},debut:2.15,
   etapes:[[0,'Garde','Main gauche à la manche, main droite au revers.',.2],[.45,'Déséquilibre','Tire vers le haut, passe le bras droit dans son dos et avance le pied.',.95],[1.05,'Pivot','Tourne les hanches, le pied gauche se place entre ses pieds.',1.5],[1.65,'Fauchage','Monte ta jambe entre ses cuisses, plonge le buste et tourne la tête.',2.2]]},
  ()=>[[0,{...T,bL:K.TL,bR:K.TR}],[.4,{}],
    [.62,{p:[-.01,.91,-.29],pr:[4,12],jR:{f:[-.09,.06,-.18,6,24]},bR:MA('R',[-.33,1.01,.04],[1,0,.1],[0,-.1,1],{R:'*spine04',e:[-1,-.8,-.4],c:.15})}],
    [.82,{p:[-.09,.91,-.2],pr:[5,34],sp:[3,-6],jL:T.jL,jR:{f:[-.01,0,-.02,4,70.5],k:[.35,0,1]},bR:MA('R',[-.33,1.02,.36],[1,0,-.1],[.3,0,1],{R:'*spine04',e:[-1,-.1,-.6],c:.15})}],
    [1.05,{p:[-.12,.84,-.07],pr:[6,74],sp:[26.5,8.5,-3],jL:{f:[.03,.03,-.33,14,60]},jR:{f:[.01,0,-.02,12,95.5]},bR:MA('R',[-.14,1.12,.41],[.1,0,-1],[1,.05,.1],{R:'*spine04',e:[-.88,-.14,-.2],c:.15}),...LG([-.2,1,.0],[.1,-1,-.8])}],
    [1.3,{p:[-.16,.82,-.08],pr:[7,110],sp:[11,-28,-5],hd:[0,20],jL:{f:[-.1,.07,-.24,14,131]},jR:{f:[.03,0,-.05,10,130]}}],
    [1.5,{p:[-.12,.84,-.08],pr:[14,130],sp:[6,-26,-7],hd:[0,30],jL:{f:[-.08,0,-.08,0,150]},jR:{f:[.04,.0,-.03,12,146]}}],[1.75,{p:[-.18,.84,-.04],pr:[28,136],sp:[6,-26,-12],jL:{f:[-.08,0,-.08,0,152]},jR:{K:[-.02,.55,.22],A:[-.02,.24,.56],pf:5}}],
    [2.15,{p:[-.15,.83,-.06],pr:[46,140],sp:[6,-38,-4],hd:[-6,36],jR:{K:[-.06,.7,.42],A:[-.24,.88,.82],pf:40}}],[3.8,{}]],
  ()=>[[0,{...U,bL:K.UL,bR:K.UR}],[.4,{}],[.62,{bL:{R:BUS,h:[-.36,1.24,.02],e:[-1,-.3,.2],t:[.4,1,0],d:[.2,.1,-1],c:.2}}],[.85,{bL:{R:BUS,h:[-.4,1.34,-.05],e:[-1,.1,.2],t:[.4,1,0],d:[.1,.0,-1],c:.15}}],
    [1.05,{p:[.05,.8,.36],pr:[6,180],jL:{f:[-.19,0,.25,8,187]},jR:{f:[.19,0,.25,8,173]},bR:{R:BUS,h:[.24,1.12,-.16],e:[1,-.5,.3],t:[-.3,1,0],d:[-.1,0,-1],c:.4}}],
    [1.3,{p:[.01,.885,.31],pr:[8,180],bL:MA('L',[-.13,.09,-.1],[0,-.1,1],[.8,-.5,0],{R:'*spine01',lo:1,e:[-1,0,.1],c:.12})}],[1.5,{}],
    [1.75,{p:[.02,.96,.3],pr:[18,180],sp:[4],jL:{f:[-.19,.0,.25,30,187]},jR:{f:[.19,0,.25,30,173]}}],[2.15,{p:[.08,.965,.25],pr:[36,178,-4],sp:[6],jL:{K:[-.36,.68,.38],A:[-.4,.24,.62],pf:30},jR:{f:[.19,0,.25,42,173]}}],[3.8,{}]]);
}
//>uchi
}
