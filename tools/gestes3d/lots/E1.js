// ---------- LOT E1 : explosivité, sauts, bonds et rebonds ----------
{
// Un saut est écrit comme une suite d'instants. Le bassin suit une vraie parabole pendant les phases de vol (vol:1) et garde sa vitesse à l'appel
// et à la réception ; les pieds en appui sont fixes ; le reste (buste, bras, jambes en l'air) passe d'un instant à l'autre par une courbe lissée.
const G9=9.81,lerp=(a,b,u)=>a+(b-a)*u,h3=(a,va,b,vb,h,u)=>{const u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*a+(u3-2*u2+u)*h*va+(3*u2-2*u3)*b+(u3-u2)*h*vb};
const pente=(k,i,j)=>{if(!i||i>k.length-1-1)return 0;const h0=k[i][0]-k[i-1][0],h1=k[i+1][0]-k[i][0],s0=(k[i][1][j]-k[i-1][1][j])/h0,s1=(k[i+1][1][j]-k[i][1][j])/h1;return s0*s1<=0?0:3*(h0+h1)/((2*h1+h0)/s0+(h1+2*h0)/s1)};
const courbe=k=>t=>{const n=k.length;if(t<=k[0][0])return[...k[0][1]];if(t>=k[n-1][0])return[...k[n-1][1]];let i=0;while(t>=k[i+1][0])i++;const h=k[i+1][0]-k[i][0],u=(t-k[i][0])/h;return k[i][1].map((v,j)=>h3(v,pente(k,i,j),k[i+1][1][j],pente(k,i+1,j),h,u))};
const SG={L:1,R:-1},R2=180/Math.PI,BALL={};
const balle=(s,c)=>BALL[s+c]??=(()=>{const h=C[s].h,f=h['foot.'+c],o=h['toe1-1.'+c];return V(o[0]*.55+f[0]*.45-f[0],-f[1],o[2]-.005-f[2])})();
// pied en appui : f = [x,y,z,ouverture] sous l'avant-pied à plat, P = talon levé (+) ou pointe levée (−)
const plante=(s,c,f,P)=>{const[x,y,z,ou]=f;let dy=y<.05&&!f[4]?.014*ss(15,50,P):0,dz=0;if(f[4]);else if(P>0&&y>.05){dy=Math.max(0,.067*s_(P)-.012*c_(P));dz=.067*(1-c_(P))}else if(P<0){dy=-.215*s_(P);dz=-.215*(1-c_(P))}
  const b=V(x+dz*s_(ou),y+dy,z+dz*c_(ou));return{f:[b.x,b.y,b.z,P,ou,0],an:b.clone().sub(balle(s,c).clone().applyQuaternion(euler(P,ou,0)))}};
const hanche=(s,c,p,pr)=>V(SG[c]*DIM[s].hx,0,0).applyQuaternion(euler(...pr)).add(V(...p));
// angles d'une jambe à partir de la cheville, dans le repère du bassin
const angles=(s,H,an,yw)=>{const{L1,L2}=DIM[s],r=an.clone().sub(H).applyQuaternion(euler(0,-yw,0)),lam=Math.atan2(r.x,-r.y)*R2,q=Math.hypot(r.x,r.y),l=Math.min(Math.hypot(q,r.z),(L1+L2)*.9985),fi=Math.atan2(r.z,q)*R2,k=180-Math.acos(cl((L1*L1+L2*L2-l*l)/(2*L1*L2),-1,1))*R2,al=Math.acos(cl((L1*L1+l*l-L2*L2)/(2*L1*l),-1,1))*R2;return{a:fi+al,k,lam,fi,l}};
const libre=(s,c,H,yw,[a,k,pf,lam,ou],rl)=>{const{L1,L2}=DIM[s],b=a-k,q=L1*c_(a)+L2*c_(b),z=L1*s_(a)+L2*s_(b),Y=euler(0,yw,0),an=V(q*s_(lam),-q*c_(lam),z).applyQuaternion(Y).add(H),P=pf-b,r=lam*rl,x=balle(s,c).clone().applyQuaternion(euler(P,yw+ou,r)).add(an);return{f:[x.x,x.y,x.z,P,yw+ou,r],an}};
const genou=(s,H,an,yw,ou)=>{const{fi}=angles(s,H,an,yw),o=ou-yw,v=V(c_(fi)*s_(o)*1.05,s_(fi),c_(fi)*c_(o)).applyQuaternion(euler(0,yw,0));return[v.x,v.y,v.z]};
// plus petit lever de talon qui garde le genou un peu fléchi
const LMAX={m:.912,f:.8352},talon=(s,c,H,f,P)=>{const d=q=>plante(s,c,f,q).an.distanceTo(H);if(d(P)<=LMAX[s])return P;let a=P,b=58;if(d(b)>LMAX[s])return b;for(let i=0;i<22;i++){const m=(a+b)/2;d(m)>LMAX[s]?a=m:b=m}return b};
// bras : [angle du bras, flexion du coude, écart, écart de l'avant-bras], angles dans l'espace (0 = pend, 90 = devant, 180 = au ciel)
const bras=(s,c,S,yb)=>([th,cf,ec,ef])=>{const[a,b]=BR[s],Y=euler(0,yb,0),sg=SG[c],d=(t,e)=>V(sg*s_(e),-c_(t)*c_(e),s_(t)*c_(e)),ps=th+cf,E=d(th,ec).multiplyScalar(a),H=E.clone().addScaledVector(d(ps,ef),b*.985),fi=Math.atan2(H.z,-H.y)*R2,e=d(fi-90,0);e.x=sg*.28;const t=d(ps+90,0);t.x=-sg*.22;
  const w=v=>{v.applyQuaternion(Y);return[v.x,v.y,v.z]};return{E:E.applyQuaternion(Y).add(S),h:w(H).map((v,i)=>v+[S.x,S.y,S.z][i]),e:w(e),t:w(t)}};
const epaule=(s,c,p,pr,sp,sy,th)=>{const q=euler(pr[0]+sp*.6,pr[1]+sy,pr[2]);return V(SG[c]*SH[s][0],SH[s][1]+.04*ss(60,165,th),SH[s][2]).applyQuaternion(q).add(V(...p))};
const MIR={f:f=>[-f[0],f[1],f[2],-f[3]],c:f=>[-f[0],f[1],f[2],f[3],-f[4]]};
// centre de masse (proportions usuelles) : sert à placer le bassin au-dessus des appuis
const masse=(s,p,pr,sp,an,B,ch=0)=>{const g=V(),T=V(0,.27,.01).applyQuaternion(euler(pr[0]+sp*.4,pr[1],pr[2])).add(V(...p));g.addScaledVector(T,.578);let m=.578;
  for(const c of'LR'){const H=hanche(s,c,p,pr),A=an[c],{a,lam}=angles(s,H,A,pr[1]),K=V(DIM[s].L1*c_(a)*s_(lam),-DIM[s].L1*c_(a)*c_(lam),DIM[s].L1*s_(a)).applyQuaternion(euler(0,pr[1],0)).add(H);g.addScaledVector(H.clone().lerp(K,.43),.1).addScaledVector(K.clone().lerp(A,.43),.0465).addScaledVector(A,.0145);
    const S=epaule(s,c,p,pr,sp,0,B[c][0]),b=bras(s,c,S,pr[1])(B[c]),h=V(...b.h);g.addScaledVector(S.clone().lerp(b.E,.45),.028).addScaledVector(b.E.clone().lerp(h,.6),.022+ch);m+=.211+ch}return g.divideScalar(m)};
class Suite{
  // f0 : pieds de départ, en miroir ([x,y,z,ouv]) ou {L,R} ; e : état de départ
  constructor(s,f0,e,o={}){this.s=s;this.o=o;this.t=0;this.P=[];this.K={a:[],yw:[],ro:[],sp:[],sy:[],hd:[],hy:[],bL:[],bR:[]};const F=Array.isArray(f0)?{L:f0,R:MIR.f(f0)}:f0;this.F={};
    for(const c of'LR')this.F[c]=[{t0:0,t1:1e9,f:F[c],P:[],av:null}];this.et={a:0,yw:0,ro:0,sp:0,sy:0,bL:[4,12,7,3],bR:[4,12,7,3],PL:0,PR:0};this.n(0,{yw:0,ro:0,sp:0,sy:0,hy:0,P:0,b:this.et.bL,...e})}
  // instant suivant : dt après le précédent
  n(dt,q){const T=this.t=+(this.t+dt).toFixed(5),K=this.K,E=this.et;const V1=v=>[].concat(v);
    for(const k of['a','yw','ro','sp','sy','hd','hy'])if(q[k]!=null){K[k].push([T,V1(q[k])]);E[k]=q[k]}
    for(const c of'LR'){const b=q['b'+c]||q.b;if(b){const v=[...b];if(v.length<3)v.push(E['b'+c][2]);if(v.length<4)v.push(v[2]*.4);K['b'+c].push([T,v]);E['b'+c]=v}
      const ph=()=>this.F[c][this.F[c].length-1];
      const po=q.pose&&(Array.isArray(q.pose)?(c==='L'?q.pose:MIR.f(q.pose)):q.pose[c]);if(po){this.F[c].push({t0:T,t1:1e9,f:po,P:[],av:this.lib?.[c]||[]});}
      const P=q['P'+c]??q.P;if(P!=null&&ph().t1>T-1e-9){ph().P.push([T,[P]]);E['P'+c]=P}
      if(q.dec?.includes(c)){ph().t1=T;(this.lib??={})[c]=[]}
      const l=q['l'+c]||q.l,cc=q['c'+c]||(q.c&&(c==='L'?q.c:MIR.c(q.c)));if(l)this.lib[c].push([T,l,'l']);if(cc)this.lib[c].push([T,cc,'c'])}
    if(q.y!=null){let z=q.z,x=q.x??this.P.at(-1)?.p[0]??0;if(z==null){const A={},zs=[];for(const c of'LR'){const f=this.F[c].at(-1);if(f.t1>=T-1e-9){const pp=plante(this.s,c,f.f,E['P'+c]);A[c]=pp.an;zs.push(f.f[2]-.055*(1-ss(5,40,E['P'+c])))}}for(const c of'LR')A[c]??=V(0,q.y-.75,(this.P.at(-1)?.p[2]??0)-.1);
        const cible=(q.sur&&this.F[q.sur].at(-1).f[2]-.05)??0,g=q.sur?cible+(q.cz||0):zs.reduce((a,b)=>a+b,0)/zs.length+(q.cz||0);z=g;for(let i=0;i<14;i++)z+=g-masse(this.s,[x,q.y,z],[E.a,E.yw,E.ro],E.sp,A,{L:E.bL,R:E.bR},this.o.charge||0).z}
      this.P.push({t:T,p:[x,q.y,z],vol:!!q.vol,v:q.v})}
    return this}
  // vitesse du bassin à chaque instant
  prepare(){const P=this.P,n=P.length;for(let i=1;i<n;i++)if(P[i].vol){const h=P[i].t-P[i-1].t,d=P[i].p.map((v,j)=>(v-P[i-1].p[j])/h);P[i-1].w=[d[0],d[1]+G9*h/2,d[2]];P[i].w=[d[0],d[1]-G9*h/2,d[2]]}
    const k=P.map(q=>[q.t,q.p]);P.forEach((q,i)=>{q.w??=[0,1,2].map(j=>q.v?.[j]??pente(k,i,j))});this.C={};for(const c in this.K)if(this.K[c].length)this.C[c]=courbe(this.K[c]);
    for(const c of'LR')for(const f of this.F[c])f.C=f.P.length?courbe(f.P):()=>[0];return this}
  bassin(t){const P=this.P;let i=0;while(i<P.length-2&&t>=P[i+1].t)i++;const A=P[i],B=P[i+1],h=B.t-A.t,u=cl((t-A.t)/h);if(B.vol){const d=u*h;return[A.p[0]+A.w[0]*d,A.p[1]+A.w[1]*d-G9*d*d/2,A.p[2]+A.w[2]*d]}return A.p.map((v,j)=>h3(v,A.w[j],B.p[j],B.w[j],h,u))}
  haut(t){const g=k=>this.C[k]?.(t)[0]??0,pr=[g('a'),g('yw'),g('ro')];return{p:this.bassin(t),pr,sp:g('sp'),sy:g('sy')}}
  appui(c,f,t){const u=this.haut(t),H=hanche(this.s,c,u.p,u.pr),P=f.f[4]?f.f[4]:talon(this.s,c,H,f.f,f.C(t)[0]),q=plante(this.s,c,f.f,P);return{...q,H,yw:u.pr[1],P}}
  pied(c,t,u){const L=this.F[c];let i=L.findIndex(f=>t>=f.t0-1e-9&&t<=f.t1+1e-9);if(i>=0){const f=L[i],q=this.appui(c,f,t);return{f:q.f,k:genou(this.s,q.H,q.an,u.pr[1],q.f[4]),an:q.an}}
    i=L.findIndex(f=>f.t0>t);const B=L[i],A=L[i-1],H=hanche(this.s,c,u.p,u.pr);
    if(B.av.some(x=>x[2]==='c')){B.lib??=(()=>{const a=this.appui(c,A,A.t1),b=this.appui(c,B,B.t0),w=q=>[q.f[0],q.f[1],q.f[2],q.P,q.f[4]];return courbe([[A.t1,w(a)],...B.av.map(([T,v])=>[T,[...v,v[4]??B.f[3]].slice(0,5)]),[B.t0,w(b)]])})();const f=[...B.lib(t),0],an=V(f[0],f[1],f[2]).sub(balle(this.s,c).clone().applyQuaternion(euler(f[3],f[4],0)));return{f,k:genou(this.s,H,an,u.pr[1],f[4]),an}}
    B.lib??=(()=>{const w=(f,T)=>{const q=this.appui(c,f,T),g=angles(this.s,q.H,q.an,q.yw);return[g.a,g.k,q.P+g.a-g.k,g.lam,q.f[4]-q.yw]},a=w(A,A.t1),b=w(B,B.t0);return courbe([[A.t1,a],...B.av.map(([T,v])=>{const m=(T-A.t1)/(B.t0-A.t1);return[T,[v[0],v[1],v[2]??25,v[3]??lerp(a[3],b[3],m),v[4]??lerp(a[4],b[4],m)]]}),[B.t0,b]])})();
    const rl=ss(0,.07,t-A.t1)*ss(0,.07,B.t0-t),v=B.lib(t),q=libre(this.s,c,H,u.pr[1],v,rl);return{f:q.f,k:genou(this.s,H,q.an,u.pr[1],q.f[4]),an:q.an}}
  pose(t){const u=this.haut(t),o={p:u.p,pr:u.pr,sp:[u.sp,u.sy,0],w:[this.o.w??0],c:this.o.c??.3};const hd=this.C.hd?this.C.hd(t)[0]:-.6*u.pr[0]-.5*u.sp;o.hd=[hd,this.C.hy(t)[0],0];
    for(const c of'LR'){const q=this.pied(c,t,u);o['f'+c]=q.f;o['k'+c]=q.k;const B=this.C['b'+c](t),b=bras(this.s,c,epaule(this.s,c,u.p,u.pr,u.sp,u.sy,B[0]),u.pr[1]+u.sy)(B);o['h'+c]=b.h;o['e'+c]=b.e;o['t'+c]=b.t}
    if(this.o.main)this.o.main(o,t,this);return o}
  // images clés serrées entre t0 et t1 ; V = vitesse du sol (le personnage reste sur place, le décor défile)
  cles(t0=0,t1=this.t,V0=0){this.prepare();const T=new Set([t0,t1]);for(let t=t0;t<t1;t+=.02)T.add(+t.toFixed(5));for(const c of'LR')for(const f of this.F[c])for(const x of[f.t0,f.t1])if(x>t0&&x<t1)T.add(x);let L=[...T].sort((a,b)=>a-b);L=L.filter((t,i)=>!i||t-L[i-1]>.003||t===t1);
    return L.map(t=>{const o=this.pose(t),d=V0*(t-t0);if(V0){for(const k of['p','fL','fR','hL','hR']){o[k]=[...o[k]];o[k][2]-=d}}return[+(t-t0).toFixed(5),o]})}
}
// S : fonction qui construit la suite ; les images clés ne sont calculées qu'à l'ouverture du geste
const saut=(id,o,S)=>{ajoute(id,{T:[.5,1,.5,1],n:[[],[],[],[]],lent:.4,objets:{},k:[[0,{}],[1,{}]],...o});const e=EX.at(-1);let k;Object.defineProperty(e,'k',{enumerable:true,configurable:true,get:()=>k??=S()})};
const Y0={m:.988,f:.903},YT={m:1.068,f:.974},YR={m:1.03,f:.94}; // bassin debout, au décollage (jambes et chevilles tendues), au premier contact
const chute=(d,v)=>(-v+Math.sqrt(v*v+2*G9*d))/G9; // durée pour descendre de d avec une vitesse initiale v vers le bas
const amorti=(d,v)=>2*d/v; // durée d'un freinage régulier sur la hauteur d
const AR=[-48,14,12],HA=[166,12,8],AV=[62,30,12],BA=[4,12,7]; // bras en arrière, en haut, devant, le long du corps

{ // COUNTERMOVEMENT JUMP
  saut('countermovement-jump',{sexe:'m',fort:['quadriceps','fessiers','mollets'],aide:['ischios','abdos','épaules'],cam:{c:[0,1.32,0],h:3.0,l:1.9,az:58,el:5},debut:1.45,
    etapes:[[0,'Départ','Debout, pieds à largeur de hanches, regard devant.',.2],[.5,'Descente rapide','Plie vite les hanches et les genoux, bras loin derrière.',.95],[1.0,'Extension','Enchaîne sans pause : hanches, genoux et chevilles poussent, les bras montent.',1.25],[1.29,'Vol','Corps étiré, monte le plus haut possible.',1.57],[1.86,'Réception','Avant du pied puis talon, genoux dans l’axe, amortis.',2.1]]},
   ()=>{const S=new Suite('m',[.14,0,.1,8],{y:.988,a:1});
    S.n(.5,{y:.988,a:1,b:BA}).n(.48,{y:.64,a:43,b:AR,P:0}).n(.14,{b:[-8,22,12],P:3}).n(.17,{y:YT.m,a:3,z:.055,b:[150,14,10],P:52,dec:'LR'})
     .n(.1,{l:[2,6,34],b:HA,a:0}).n(.25,{l:[6,16,26],b:[160,14,10]}).n(.215,{y:YR.m,z:.045,vol:1,a:6,b:[112,26,14],P:30,pose:[.14,0,.1,8]})
     .n(.08,{P:2}).n(.16,{y:.70,a:36,b:[45,34,14],P:0}).n(.14,{y:.69,a:36}).n(.7,{y:.988,a:1,b:BA}).n(.5,{y:.988,a:1});return S.cles()});
}
{ // SQUAT JUMP : deux secondes d'arrêt, bras déjà en arrière, aucune redescente avant la poussée
  saut('squat-jump',{sexe:'f',lent:.55,fort:['quadriceps','fessiers','mollets'],aide:['ischios','abdos','épaules'],cam:{c:[0,1.2,0],h:2.75,l:1.8,az:58,el:5},debut:2.2,
    etapes:[[0,'Descente','Descends calmement, cuisses presque à l’horizontale, bras en arrière.',.9],[1.3,'Pause','Deux secondes sans bouger, dos plat, talons au sol.',2.3],[3.3,'Poussée','Saute directement, sans redescendre avant.',3.5],[3.6,'Vol','Corps étiré vers le haut.',3.86],[4.13,'Réception','Avant du pied puis talon, genoux dans l’axe.',4.4]]},
   ()=>{const S=new Suite('f',[.14,0,.1,12],{y:.903,a:1}),B=[-42,14,12];
    S.n(.35,{y:.903,a:1,b:BA}).n(.95,{y:.47,a:42,b:B,P:0}).n(1.98,{y:.47,a:42,b:B,P:0}).n(.17,{b:[-10,22,18,8],P:3}).n(.17,{y:YT.f,a:3,z:.06,b:[150,14,10],P:52,dec:'LR'})
     .n(.1,{l:[2,6,34],b:HA,a:0}).n(.22,{l:[6,16,26],b:[160,14,10]}).n(.2,{y:YR.f,z:.05,vol:1,a:6,b:[112,26,14],P:30,pose:[.14,0,.1,12]})
     .n(.08,{P:2}).n(.15,{y:.65,a:35,b:[45,34,14],P:0}).n(.14,{y:.64,a:35}).n(.7,{y:.903,a:1,b:BA}).n(.4,{y:.903,a:1});return S.cles()});
}
// descente en marchant à reculons : le pied droit d'abord, puis le gauche. h = hauteur, zb = appui sur la box, z0 = appui au sol
const recule=(S,s,h,zb,z0,x,ou,fin={})=>{const Y=Y0[s];
  S.n(.5,{y:h+Y,x:0,a:1,b:BA,P:0}).n(.3,{y:h+Y-.01,x:.05,a:3,PR:12}).n(.01,{dec:'R'}).n(.25,{cR:[-x,h+.10,zb-.12,28],a:12}).n(.25,{y:h+Y*.80,x:.05,z:zb-.24,a:24,b:[8,24,24,16]}).n(.05,{cR:[-x,h+.03,zb-.52,36]})
   .n(.32,{y:Y-.005+.02,x:.02,z:z0+.20,a:23,b:[4,28,27,18],PR:38,PL:22,pose:{R:[-x,0,z0,-ou]}}).n(.12,{PL:38,PR:22}).n(.14,{dec:'L',PL:46}).n(.09,{y:Y-.045,x:-.04,z:z0+.02,a:14,PR:4,b:[4,26,25,16]}).n(.12,{cL:[x,h+.09,zb-.24,40],PR:0}).n(.22,{cL:[x,h*.8+.05,z0+.08,34]})
   .n(.24,{y:Y-.015,x:-.02,z:z0-.09,a:5,b:BA,PL:20,pose:{L:[x,0,z0,ou]}}).n(.2,{PL:0}).n(.25,{y:Y,x:0,a:1,...fin})};
{ // BOX JUMP
  const h=.5,zb=.83;
  saut('box-jump',{sexe:'m',objets:{box:{w:.75,h,l:.6,z:.82}},fort:['quadriceps','fessiers','mollets'],aide:['ischios','abdos','épaules'],cam:{c:[0,1.3,.42],h:3.0,l:2.2,az:66,el:7},debut:1.35,
    etapes:[[0,'Départ','Un petit pas derrière la box, pieds à largeur de hanches.',.2],[.4,'Élan','Plie vite, bras en arrière.',.85],[.88,'Impulsion','Pousse fort dans le sol et monte les bras.',1.12],[1.19,'Vol','Ramène les genoux, pieds au-dessus de la box.',1.42],[1.66,'Réception','Pied entier au milieu de la box, réception haute et souple.',1.9],[2.2,'Redescente','Redresse-toi, puis redescends en marchant, un pied après l’autre.',4.0]]},
   ()=>{const S=new Suite('m',[.14,0,.1,8],{y:.988,a:1});
    S.n(.4,{y:.988,a:1,b:BA}).n(.46,{y:.66,a:43,b:AR,P:0}).n(.15,{b:[-8,22,12],P:4}).n(.18,{y:1.055,a:10,z:.24,b:[138,16,10],P:52,dec:'LR'})
     .n(.12,{l:[22,55,22],b:[140,20,10]}).n(.16,{l:[74,98,14],b:[110,30,12],a:16}).n(.11,{l:[74,92,8]}).n(.08,{y:h+.89,z:.645,vol:1,a:22,b:[72,34,14],P:10,pose:[.15,h,zb,10]})
     .n(.09,{P:0}).n(.19,{y:h+.74,a:32,b:[52,36,14],P:0}).n(.12,{y:h+.735,a:32});recule(S,'m',h,zb,.1,.14,8);return S.cles()});
}
{ // BOX JUMP DÉPART ASSIS
  const h=.45,zb=.82,yb=.43,A={y:yb+.105,z:-.29,a:34,b:[-14,30,24]};
  saut('box-jump-depart-assis',{sexe:'f',objets:{banc:{y:yb,w:.5,l:.34,z:-.36},box:{w:.75,h,l:.6,z:.84}},fort:['quadriceps','fessiers','mollets'],aide:['ischios','abdos'],cam:{c:[0,1.12,.28],h:2.75,l:2.35,az:68,el:7},debut:.3,
    etapes:[[0,'Assis','Immobile, pieds à plat sous les genoux, buste penché, bras en arrière.',.4],[.9,'Poussée','Pousse d’un coup, sans te balancer avant.',1.15],[1.3,'Vol','Genoux vers la poitrine.',1.52],[1.75,'Réception','Pied entier sur la box, réception souple.',2.0],[2.3,'Retour','Redescends en marchant, puis rassieds-toi.',4.2]]},
   ()=>{const S=new Suite('f',[.14,0,.02,10],{...A});
    S.n(.9,{...A}).n(.13,{y:yb+.125,z:-.235,a:40,b:[-22,26,24],P:0}).n(.14,{b:[25,26,14],P:4}).n(.16,{y:.955,z:.13,a:10,b:[138,16,10],P:52,dec:'LR'})
     .n(.12,{l:[24,60,22],b:[140,20,10]}).n(.16,{l:[78,102,14],b:[110,30,12],a:16}).n(.10,{l:[76,95,8]}).n(.09,{y:h+.80,z:.64,vol:1,a:22,b:[72,34,14],P:10,pose:[.15,h,zb,10]})
     .n(.09,{P:0}).n(.19,{y:h+.66,a:32,b:[52,36,14],P:0}).n(.12,{y:h+.655,a:32});recule(S,'f',h,zb,.02,.14,10);
    S.n(.25,{y:.903,a:3,b:BA}).n(.5,{y:.70,z:-.21,a:36,b:[10,26,16]}).n(.4,{...A}).n(.4,{...A});return S.cles()});
}
{ // BOX JUMP SUR UNE JAMBE
  const h=.3,zb=.68,x=.035,lb=[-8,72,10];
  saut('box-jump-sur-une-jambe',{sexe:'f',objets:{box:{w:.75,h,l:.55,z:.70}},fort:['quadriceps','fessiers','mollets'],aide:['ischios','abdos'],cam:{c:[0,1.05,.32],h:2.55,l:1.95,az:62,el:7},debut:1.2,
    etapes:[[0,'Départ','En équilibre sur une jambe, box basse devant toi.',.5],[.85,'Élan','Plie la jambe d’appui, bras en arrière.',1.25],[1.32,'Impulsion','Pousse à fond avec cette seule jambe.',1.5],[1.62,'Vol','Ramène le genou pour passer au-dessus du bord.',1.8],[2.0,'Réception','Même jambe, genou dans l’axe du pied, tiens l’équilibre.',2.6],[3.2,'Retour','Pose l’autre pied et redescends en marchant.',4.9]]},
   ()=>{const S=new Suite('f',{L:[x,0,.1,4],R:[-.1,0,.1,-4]},{y:.903,x:0,a:1});
    S.n(.12,{y:.90,x:.02,PR:10}).n(.05,{dec:'R',PR:20}).n(.33,{y:.895,x:.028,a:4,lR:lb,sur:'L'}).n(.35,{y:.89,x:.028,a:4,b:BA,lR:lb,sur:'L'}).n(.45,{y:.70,x:.03,a:36,b:AR,PL:0,lR:[-20,72,10],sur:'L'}).n(.15,{b:[-6,24,12],PL:4,lR:[2,96,0]}).n(.19,{y:.955,x:.03,a:9,z:.21,b:[132,18,10],PL:52,lR:[40,90,6],dec:'L'})
     .n(.11,{lL:[20,58,22],b:[132,24,10]}).n(.12,{lL:[62,92,12],lR:[46,88,12],b:[108,32,14]}).n(.07,{lL:[60,80,8]}).n(.08,{y:h+.79,x:.03,z:.545,vol:1,a:18,b:[74,36,22],PL:8,lR:[25,80,12],pose:{L:[x,h,zb,4]}})
     .n(.08,{PL:0}).n(.18,{y:h+.70,x:.03,a:28,b:[56,38,30],lR:[-4,76,12],PL:0,sur:'L'}).n(.75,{y:h+.71,x:.03,a:27,lR:[-6,74,12],b:[52,36,30],sur:'L'})
     .n(.5,{y:h+.893,x:.025,a:3,b:BA,lR:[12,74,8],sur:'L'}).n(.12,{lR:[26,62,6]}).n(.2,{y:h+.90,x:0,PR:8,pose:{R:[-.1,h,zb,-4]}}).n(.1,{PR:0});
    recule(S,'f',h,zb,.1,.1,4);const f=S.F.L;// le pied gauche garde son appui étroit
    f.at(-1).f[0]=x;for(const v of f.at(-1).av)v[1][0]=x;S.n(.3,{y:.903,x:0,a:1});return S.cles()});
}
// chute depuis une box : le pied gauche s'avance, le droit quitte le bord sans pousser. zf = appui au sol
const tombe=(S,s,h,z0,zf,x,q)=>{const Y=Y0[s],yl=h+Y-.03,T=chute(yl-YR[s],.25);
  S.n(.45,{y:h+Y,a:1,b:BA}).n(.25,{y:h+Y-.004,x:-.04,a:3,PL:10}).n(.03,{dec:'L',PL:18}).n(.2,{cL:[x,h+.07,z0+.16,8]}).n(.13,{b:[-14,20,14],cL:[x,h+.03,z0+.34,6]}).n(.12,{y:yl,x:-.01,z:z0+.13,v:[0,-.25,(zf-.07-z0-.13)/T],a:4,PR:34,dec:'R'})
   .n(T*.28,{cR:[-x,h+.045,z0+.17,32]}).n(T*.26,{cL:[x,h*.64,lerp(z0+.34,zf,.55),14],cR:[-x,h*.80,z0+.40,28],b:[-34,20,16]}).n(T*.46,{y:YR[s],x:0,z:zf-.07,vol:1,a:q.a??10,b:q.b||[-40,20,14],P:q.P??30,pose:[x,0,zf,8]});return h=>S};
{ // DROP JUMP
  const h=.4;
  saut('drop-jump',{sexe:'m',fondu:1,lent:.35,objets:{box:{w:.6,h,l:.45,z:-.52}},fort:['mollets','quadriceps'],aide:['fessiers','ischios','abdos'],cam:{c:[0,1.35,.05],h:3.1,l:2.0,az:66,el:5},debut:1.6,
    etapes:[[0,'Départ','Debout au bord de la box.',.2],[.7,'Chute','Avance un pied et laisse-toi tomber, sans sauter.',1.25],[1.43,'Contact','Le plus court possible : talons presque sans toucher, genoux peu fléchis.',1.55],[1.68,'Rebond','Saute le plus haut possible, corps étiré.',1.95],[2.24,'Réception','Amortis en douceur, genoux dans l’axe.',2.5]]},
   ()=>{const S=new Suite('m',[.12,h,-.42,6],{y:h+.988,a:1}),z=.28;tombe(S,'m',h,-.42,z,.13,{P:28});
    S.n(.05,{P:12}).n(.065,{y:.905,z:z-.08,a:14,b:[14,30,12],P:5}).n(.06,{b:[70,30,12],P:14}).n(.07,{y:YT.m,z:z-.035,a:2,b:[122,18,10],P:52,dec:'LR'})
     .n(.1,{l:[1,6,34],b:HA,a:0}).n(.24,{l:[5,14,26],b:[160,14,10]}).n(.22,{y:YR.m,z:z+.01,vol:1,a:6,b:[112,26,14],P:30,pose:[.14,0,z+.05,8]})
     .n(.08,{P:2}).n(.16,{y:.70,a:36,b:[45,34,14],P:0}).n(.14,{y:.69,a:36}).n(.7,{y:.988,a:1,b:BA}).n(.4,{y:.988,a:1});return S.cles()});
}
{ // DEPTH JUMP VERS BOX
  const h=.4,h2=.55,z=.14,zb=1.06;
  saut('depth-jump-vers-box',{sexe:'f',fondu:1,lent:.35,objets:{box:{w:.6,h,l:.45,z:-.66},box2:{w:.75,h:h2,l:.6,z:1.08}},fort:['quadriceps','fessiers','mollets'],aide:['ischios','abdos','épaules'],cam:{c:[0,1.12,.38],h:2.75,l:3.0,az:70,el:7},debut:1.9,
    etapes:[[0,'Départ','Debout au bord de la première box.',.2],[.7,'Chute','Avance un pied et laisse-toi tomber.',1.25],[1.43,'Rebond','Repars tout de suite, bras vers le haut.',1.6],[1.78,'Vol','Ramène les genoux vers la poitrine.',2.0],[2.24,'Réception','Pied entier sur la deuxième box, réception souple.',2.5]]},
   ()=>{const S=new Suite('f',[.12,h,-.56,6],{y:h+.903,a:1});tombe(S,'f',h,-.56,z,.13,{P:28,a:12});
    S.n(.06,{P:6}).n(.08,{y:.745,z:z-.09,a:27,b:[-26,24,12],P:0}).n(.09,{b:[50,30,12],P:8}).n(.10,{y:.955,z:z+.13,a:9,b:[140,16,10],P:52,dec:'LR'})
     .n(.12,{l:[22,58,22],b:[142,20,10]}).n(.16,{l:[80,106,14],b:[110,30,12],a:16}).n(.11,{l:[78,98,8]}).n(.09,{y:h2+.80,z:zb-.18,vol:1,a:22,b:[72,34,14],P:10,pose:[.15,h2,zb,10]})
     .n(.09,{P:0}).n(.19,{y:h2+.66,a:32,b:[52,36,14],P:0}).n(.15,{y:h2+.655,a:32}).n(.7,{y:h2+.903,a:1,b:BA}).n(.5,{y:h2+.903,a:1});return S.cles()});
}
{ // RÉCEPTION DE SAUT FREINÉE
  const h=.4,z=.2;
  saut('reception-de-saut-freinee',{sexe:'m',fondu:1,lent:.5,objets:{box:{w:.6,h,l:.45,z:-.60}},fort:['quadriceps','fessiers'],aide:['mollets','ischios','abdos'],cam:{c:[0,1.1,-.12],h:2.75,l:1.95,az:52,el:6},debut:2.4,
    etapes:[[0,'Départ','Debout au bord de la box.',.2],[.7,'Chute','Avance un pied et laisse-toi tomber, sans sauter.',1.25],[1.43,'Contact','Avant du pied, puis talons, sans bruit.',1.5],[1.7,'Maintien','Fige la position 2 secondes : genoux au-dessus des pieds, dos plat.',2.6],[3.8,'Fin','Redresse-toi.',4.4]]},
   ()=>{const S=new Suite('m',[.12,h,-.5,6],{y:h+.988,a:1});tombe(S,'m',h,-.5,z,.15,{P:30,b:[10,26,16]});
    S.n(.09,{P:3}).n(.19,{y:.655,a:38,b:[48,34,14],P:0}).n(2.05,{y:.655,a:38,b:[48,34,14],P:0}).n(.8,{y:.988,a:1,b:BA}).n(.4,{y:.988,a:1});return S.cles()});
}
{ // SAUTS GROUPÉS
  saut('sauts-groupes',{sexe:'f',boucle:1,lent:.35,fort:['quadriceps','fléchisseurs','mollets'],aide:['fessiers','abdos'],cam:{c:[0,1.13,0],h:2.65,l:1.7,az:62,el:5},debut:.41,
    etapes:[[0,'Contact court','Appui sur l’avant du pied, genoux peu fléchis.',.02],[.12,'Montée','Pousse vers le haut avant de plier.',.16],[.27,'Groupé','Monte les genoux à la poitrine, buste droit.',.41],[.56,'Déplié','Tends les jambes et repars aussitôt.',.66]]},
   ()=>{const S=new Suite('f',[.12,0,.1,8],{y:.80,a:20,b:[12,48,14],P:6});const c=()=>S.n(.12,{y:YT.f,z:.06,a:4,b:[78,46,14],P:52,dec:'LR'}).n(.07,{l:[18,40,30]}).n(.10,{l:[80,100,18],b:[92,50,18]}).n(.12,{l:[116,128,14],b:[66,58,24],a:12}).n(.12,{l:[82,96,14],b:[60,50,22]}).n(.10,{l:[24,32,24],b:[38,44,16]}).n(.07,{y:YR.f,z:.06,vol:1,a:6,b:[14,42,14],P:32,pose:[.12,0,.1,8]}).n(.05,{P:14}).n(.08,{y:.80,a:20,b:[12,48,14],P:6});c();const t0=S.t;c();const t1=S.t;c();return S.cles(t0,t1)});
}
// petites haies régulières : {pas, h, z0} ; canal B[0] = distance déjà parcourue
OBJ.e1_haies=o=>{const g=new THREE.Group(),L=[];for(let i=-4;i<=4;i++){const m=BLEU.clone(),q=GRIS.clone(),G=new THREE.Group();m.transparent=q.transparent=true;const b=cyl(.015,.62,m);b.position.y=o.h-.015;G.add(b);for(const s of[-1,1])G.add(post(s*.31,0,o.h,0,q,.022),mesh(new THREE.BoxGeometry(.03,.02,.3),q,s*.31,.01,-.08));g.add(G);L.push([i,G,m,q])}
  g.userData.maj=(p,k)=>{for(const[i,G,m,q]of L){const z=G.position.z=o.z0+i*o.pas-(k.B[0]%o.pas),v=1-ss(1.9,3.1,Math.abs(z));m.opacity=q.opacity=v;G.visible=v>.02;G.traverse(x=>{if(x.isMesh)x.castShadow=v>.6})}};return g};
// repères au sol qui défilent sous le personnage
OBJ.e1_sol=o=>{const g=new THREE.Group(),L=[];for(let i=-7;i<=7;i++)for(const s of[-1,1]){const m=mesh(new THREE.PlaneGeometry(.05,o.pas*.55),new THREE.MeshBasicMaterial({color:PAL.filet,transparent:true}),s*.5,.003,0);m.rotation.x=-Math.PI/2;m.castShadow=m.receiveShadow=false;g.add(m);L.push([i,m])}
  g.userData.maj=(p,k)=>{for(const[i,m]of L){m.position.z=i*o.pas-(k.B[0]%o.pas);m.material.opacity=.75*(1-ss(1.6,3.4,Math.abs(m.position.z)))}};return g};
// repères fixes, pour lire la distance d'un bond
OBJ.e1_reperes=o=>{const g=new THREE.Group();for(let z=o.z0;z<=o.z1+.01;z+=.5){const m=mesh(new THREE.PlaneGeometry(1.0,Math.abs(z%1)<.01?.03:.014),new THREE.MeshBasicMaterial({color:PAL.filet,transparent:true,opacity:.7}),0,.003,z);m.rotation.x=-Math.PI/2;m.castShadow=m.receiveShadow=false;g.add(m)}return g};
const defile=V0=>(o,t)=>{o.B[0]=V0*t};
{ // SAUTS DE HAIES
  const pas=1.25,TV=.48,TC=.19,V0=pas/(TV+TC);
  saut('sauts-de-haies',{sexe:'m',boucle:1,lent:.35,pre:defile(V0),objets:{e1_haies:{pas,h:.36,z0:.05+.095*V0+.24*V0},e1_sol:{pas:pas/2}},fort:['mollets','quadriceps'],aide:['fessiers','fléchisseurs','abdos'],cam:{c:[0,1.08,.1],h:2.5,l:2.3,az:60,el:7},debut:.33,
    etapes:[[0,'Contact','Rebond bref sur l’avant du pied, chevilles rigides.',.02],[.095,'Envol','Pousse vers le haut et vers l’avant.',.14],[.22,'Passage','Monte les genoux pour passer la haie, buste droit.',.335],[.46,'Reprise','Repose les pieds sous toi et repars aussitôt.',.57]]},
   ()=>{const S=new Suite('m',[.12,0,.1,6],{y:.92,z:.03,a:12,b:[4,55,14],P:12});let f=.1;const c=()=>{S.n(TC/2,{y:1.05,z:f+.14,a:6,b:[54,54,14],P:50,dec:'LR'}).n(.09,{l:[20,50,26]}).n(.15,{l:[84,108,14],b:[62,58,20],a:12}).n(.14,{l:[66,78,12],b:[44,56,18]});f+=pas;S.n(.10,{y:1.025,z:f-.17,vol:1,a:6,b:[6,55,14],P:26,pose:[.12,0,f,6]}).n(.04,{P:15}).n(TC/2-.04,{y:.92,z:f-.07,a:12,b:[4,55,14],P:12})};c();const t0=S.t;c();const t1=S.t;c();
    return S.cles(t0,t1,V0).map(([t,o])=>{for(const k of['p','fL','fR','hL','hR'])o[k][2]-=pas;return[t,o]})});
}
{ // FENTES SAUTÉES
  const F=[.1,0,.37,4],K=[.1,0,-.43,2],m=f=>MIR.f(f),bot={y:.545,z:-.02,a:9},bA=[38,80,8],bR=[-34,78,14];
  saut('fentes-sautees',{sexe:'f',boucle:1,lent:.45,fort:['quadriceps','fessiers'],aide:['ischios','mollets','fléchisseurs'],cam:{c:[0,.92,-.03],h:2.15,l:1.85,az:62,el:7},debut:.02,
    etapes:[[0,'Fente basse','Les deux genoux à 90°, buste droit.',.02],[.14,'Poussée','Pousse avec les deux jambes.',.28],[.32,'Échange','Change de jambe en l’air, bras opposés.',.52],[.74,'Réception','Silencieuse : avant du pied, puis descends en fente.',.92],[1.08,'Autre côté','Repars aussitôt de l’autre jambe.',1.12]]},
   ()=>{const S=new Suite('f',{L:F,R:m(K)},{...bot,bL:bR,bR:bA,PL:0,PR:60});
    const c=(A,B)=>S.n(.05,{...bot}).n(.17,{['P'+A]:4,['P'+B]:58}).n(.10,{y:.872,z:-.02,a:5,['P'+A]:30,['P'+B]:56,dec:'LR',b:[12,80,12]}).n(.11,{['l'+A]:[16,34,14],['l'+B]:[-22,40,18]}).n(.10,{['l'+A]:[-2,44,12],['l'+B]:[18,52,12]}).n(.12,{['l'+A]:[-24,34,16],['l'+B]:[31,36,8]})
      .n(.09,{y:.858,z:-.02,vol:1,a:6,['P'+A]:50,['P'+B]:12,['b'+A]:[26,80,8],['b'+B]:[-22,78,14],pose:{[A]:A==='L'?K:m(K),[B]:B==='L'?F:m(F)}}).n(.09,{['P'+B]:0,['P'+A]:54}).n(.24,{...bot,['b'+A]:bA,['b'+B]:bR,['P'+B]:0,['P'+A]:60});
    c('L','R');c('R','L');const t0=S.t;c('L','R');c('R','L');const t1=S.t;c('L','R');return S.cles(t0,t1)});
}
{ // SQUAT BULGARE SAUTÉ
  const an=[.485,-.70],fr=pied(M_,-.1,an[0],an[1],168,0),FR=[-.1,fr[1]+.012,fr[2],0,168],h={y:.955,x:.02,z:-.07,a:5};
  saut('squat-bulgare-saute',{sexe:'m',lent:.5,objets:{banc:{y:.42,w:.95,l:.32,z:-.78,trans:1}},fort:['quadriceps','fessiers'],aide:['mollets','ischios'],cam:{c:[0,.95,-.18],h:2.3,l:1.75,az:60,el:7},debut:1.1,
    etapes:[[0,'Départ','Pied arrière sur le banc, appui sur la jambe avant.',.2],[.4,'Descente','Descends à la verticale, talon avant au sol.',1.2],[1.35,'Explosion','Pousse d’un coup avec la jambe avant.',1.55],[1.69,'Vol','Le pied avant décolle, le pied arrière ne fait qu’équilibrer.',1.84],[2.0,'Réception','Même appui, genou dans l’axe, puis redescends en freinant.',2.35]]},
   ()=>{const FL=[.11,0,.27,5],S=new Suite('m',{L:FL,R:FR},{...h});
    S.n(.35,{...h,b:BA}).n(.85,{y:.60,x:.02,z:-.13,a:17,b:[-36,30,12],PL:0}).n(.1,{y:.60,x:.02,z:-.13,a:17,PL:0}).n(.2,{b:[10,45,12],PL:2}).n(.19,{y:.985,x:.02,z:-.02,a:5,b:[78,60,14],PL:50,dec:'LR'})
     .n(.08,{lL:[17,12,34]}).n(.08,{lL:[20,18,26],cR:[-.1,fr[1]+.06,fr[2]+.02,164,0],b:[84,60,14]}).n(.08,{lL:[20,18,18]}).n(.08,{y:.975,x:.02,z:-.03,vol:1,a:6,b:[62,60,16],PL:22,pose:{L:FL,R:FR}})
     .n(.09,{PL:0}).n(.24,{y:.70,x:.02,z:-.115,a:15,b:[8,40,14],PL:0}).n(.14,{y:.69,x:.02,z:-.115,a:15}).n(.7,{...h,b:BA}).n(.35,{...h});return S.cles()});
}
{ // SQUAT SAUTÉ HALTÈRES
  const B=[2,5,10,9];
  saut('squat-saute-halteres',{sexe:'f',objets:{halteres:1},fort:['quadriceps','fessiers','mollets'],aide:['ischios','trapèzes','avant-bras'],cam:{c:[0,1.0,0],h:2.35,l:1.6,az:58,el:6},debut:1.12,
    etapes:[[0,'Départ','Haltères légers le long du corps, épaules basses.',.2],[.4,'Descente','Quart de squat à demi-squat, dos plat.',.95],[1.05,'Extension','Pousse à pleine vitesse, bras tendus.',1.25],[1.33,'Vol','Les haltères restent le long du corps.',1.52],[1.73,'Réception','Amortis, puis replace-toi avant de repartir.',2.0]]},
   ()=>{const S=new Suite('f',[.14,0,.1,10],{y:.903,a:1,b:B},{c:1,charge:.06});
    S.n(.4,{y:.903,a:1}).n(.62,{y:.60,a:38,b:[2,5,17,15],P:0}).n(.16,{P:3}).n(.17,{y:YT.f,z:.06,a:3,b:B,P:52,dec:'LR'})
     .n(.1,{l:[1,6,34],b:[3,6,10,9]}).n(.16,{l:[5,16,26],b:[1,6,10,9]}).n(.155,{y:YR.f,z:.05,vol:1,a:6,b:B,P:30,pose:[.14,0,.1,10]})
     .n(.09,{P:2}).n(.18,{y:.65,a:35,b:[2,5,16,14],P:0}).n(.14,{y:.64,a:35}).n(.75,{y:.903,a:1,b:B}).n(.4,{y:.903,a:1});return S.cles()});
}
// barre hexagonale : poignées dans l'axe z, cadre autour des jambes, disques sur les côtés
OBJ.e1_hexa=()=>{const g=new THREE.Group(),P=[[.44,0],[.21,.40],[-.21,.40],[-.44,0],[-.21,-.40],[.21,-.40]];P.forEach(([x,z],i)=>{const[a,b]=P[(i+1)%6],t=tige(.016,ACIER);t.relie(V(x,0,z),V(a,0,b));g.add(t)});
  for(const s of[-1,1]){const c=cyl(.0145,.26,ACIER,'z');c.position.set(s*.335,0,0);g.add(c);for(const q of[-1,1]){const t=tige(.013,ACIER);t.relie(V(s*.335,0,q*.125),V(s*(.44-.23*.125/.4),0,q*.125));g.add(t)}
    const m=cyl(.025,.30,ACIER);m.position.x=s*.585;g.add(m);for(const[x,r]of[[.535,.2],[.59,.2]]){const d=tour([[.026,-.025],[r-.02,-.025],[r,-.015],[r,.015],[r-.02,.025],[.026,.025]],NOIR);d.rotation.z=Math.PI/2;d.position.x=s*x;g.add(d)}}
  g.userData.maj=p=>{g.position.copy(p.mainL).add(p.mainR).multiplyScalar(.5);g.quaternion.setFromUnitVectors(V(1,0,0),p.mainL.clone().sub(p.mainR).normalize())};return g};
{ // SQUAT SAUTÉ BARRE HEXAGONALE
  const B=[3,3,11.5,11.5];
  saut('squat-saute-barre-hexagonale',{sexe:'m',objets:{e1_hexa:1},fort:['quadriceps','fessiers','mollets'],aide:['ischios','trapèzes','lombaires','avant-bras'],cam:{c:[0,1.02,0],h:2.45,l:2.0,az:40,el:10},debut:1.1,
    etapes:[[0,'Départ','Debout au centre de la barre, bras tendus, dos plat.',.2],[.4,'Descente','Plie les hanches et les genoux, la barre reste au niveau des genoux.',.95],[1.05,'Extension','Pousse le sol à fond, bras toujours tendus.',1.25],[1.33,'Vol','La barre monte avec toi, sans tirer dessus.',1.5],[1.70,'Réception','Pieds à plat, amortis la charge avec les jambes.',1.95]]},
   ()=>{const S=new Suite('m',[.13,0,.1,6],{y:.988,a:1,b:B},{c:1,charge:.16});
    S.n(.4,{y:.988,a:1}).n(.62,{y:.735,a:34,b:B,P:0}).n(.16,{P:3}).n(.16,{y:YT.m,z:.06,a:3,b:B,P:50,dec:'LR'})
     .n(.1,{l:[1,6,34],b:[4,3,11.5,11.5]}).n(.14,{l:[5,14,26],b:[2,3,11.5,11.5]}).n(.13,{y:YR.m,z:.05,vol:1,a:6,b:B,P:28,pose:[.13,0,.1,6]})
     .n(.09,{P:2}).n(.18,{y:.78,a:30,b:B,P:0}).n(.14,{y:.775,a:30}).n(.75,{y:.988,a:1,b:B}).n(.4,{y:.988,a:1});return S.cles()});
}
{ // SAUT EN LONGUEUR SANS ÉLAN
  const F=2.35;
  saut('saut-en-longueur-sans-elan',{sexe:'m',fondu:1,lent:.4,objets:{e1_reperes:{z0:0,z1:4}},fort:['quadriceps','fessiers','ischios'],aide:['mollets','abdos','épaules'],cam:{c:[0,1.1,.16],h:2.6,l:2.4,az:68,el:8,suit:[0,0,0],fs:[0,0,.92]},debut:1.62,
    etapes:[[0,'Départ','Pieds derrière la ligne, bras en haut.',.45],[.55,'Élan','Plie les jambes et balance les bras en arrière.',1.0],[1.08,'Impulsion','Le corps s’incline, tout se tend vers l’avant et le haut.',1.38],[1.41,'Vol','Ramène les genoux, puis lance les pieds devant.',1.72],[1.93,'Réception','Talons d’abord, plie les genoux, le bassin passe au-dessus des pieds.',2.25]]},
   ()=>{const S=new Suite('m',[.13,0,-.18,5],{y:.988,a:1});
    S.n(.45,{y:.988,a:-1,b:[150,18,10]}).n(.55,{y:.63,a:50,b:[-58,12,14],P:0}).n(.06,{y:.625,a:50,P:0}).n(.18,{b:[0,16,12],P:12}).n(.17,{y:.935,z:.22,a:27,b:[128,14,10],P:54,dec:'LR'})
     .n(.12,{l:[-4,42,30],b:[142,16,10],a:16}).n(.16,{l:[62,100,18],b:[112,20,10],a:20}).n(.13,{l:[92,76,4],b:[78,22,12],a:32}).n(.11,{y:.69,z:F-.58,vol:1,a:36,b:[62,24,14],P:-16,pose:[.14,0,F,6]})
     .n(.09,{P:0}).n(.29,{y:.50,a:44,b:[72,24,14],P:0}).n(.16,{y:.51,a:43}).n(.75,{y:.988,a:1,b:BA}).n(.45,{y:.988,a:1});return S.cles()});
}
{ // TRIPLE BOND SANS ÉLAN
  const E=[1.5,3.15,4.9];
  saut('triple-bond-sans-elan',{sexe:'f',fondu:1,lent:.4,objets:{e1_reperes:{z0:0,z1:7}},fort:['quadriceps','fessiers','mollets'],aide:['ischios','abdos','épaules'],cam:{c:[0,.95,.1],h:2.15,l:2.2,az:66,el:8,suit:[0,0,0],fs:[0,0,.97]},debut:1.8,
    etapes:[[0,'Départ','Pieds joints derrière la ligne.',.2],[.45,'Premier bond','Balance les bras et pousse des deux pieds.',1.12],[1.62,'Deuxième bond','Contact bref, les bras relancent le mouvement.',1.98],[2.38,'Troisième bond','Garde ta vitesse, puis lance les pieds devant.',2.85],[3.12,'Réception','Talons d’abord, amortis et stabilise.',3.45]]},
   ()=>{const S=new Suite('f',[.085,0,-.18,3],{y:.903,a:1});
    S.n(.4,{y:.903,a:0,b:[60,20,10]}).n(.46,{y:.60,a:46,b:[-54,12,14],P:0}).n(.2,{b:[0,16,12],P:12}).n(.17,{y:.875,z:.13,a:20,b:[122,18,10],P:54,dec:'LR'});
    const vol=(F,T)=>{S.n(T*.26,{l:[-4,42,28],b:[118,24,12],a:12}).n(T*.32,{l:[54,88,18],b:[40,30,14],a:16}).n(T*.26,{l:[60,58,6],b:[-30,20,14]}).n(T*.16,{y:.83,z:F-.33,vol:1,a:18,b:[-46,14,14],P:2,pose:[.085,0,F,3]})},
      pousse=F=>S.n(.13,{y:.685,z:F-.03,a:27,b:[-20,18,14],P:0}).n(.07,{b:[50,24,12],P:14}).n(.09,{y:.86,z:F+.32,a:20,b:[120,18,10],P:54,dec:'LR'});
    vol(E[0],.40);pousse(E[0]);vol(E[1],.42);pousse(E[1]);const F=E[2];
    S.n(.12,{l:[-6,42,28],b:[136,18,10],a:14}).n(.14,{l:[58,96,18],b:[110,20,10],a:18}).n(.12,{l:[88,72,4],b:[78,22,12],a:30}).n(.10,{y:.63,z:F-.44,vol:1,a:34,b:[62,24,14],P:-16,pose:[.1,0,F,5]})
     .n(.09,{P:0}).n(.27,{y:.46,a:44,b:[72,24,14],P:0}).n(.16,{y:.47,a:43}).n(.75,{y:.903,a:1,b:BA}).n(.45,{y:.903,a:1});return S.cles()});
}
{ // FOULÉES BONDISSANTES : le personnage reste au centre, le sol défile à sa vitesse
  const TC=.18,TV=.36,V0=4.1,pas=V0*(TC+TV),av=[52,78,6,-14],ar=[-52,58,14,4];
  saut('foulees-bondissantes',{sexe:'m',boucle:1,lent:.3,pre:defile(V0),objets:{e1_sol:{pas:pas/2}},fort:['fessiers','ischios','mollets'],aide:['quadriceps','fléchisseurs','abdos'],cam:{c:[0,1.0,0],h:2.3,l:2.15,az:72,el:6},debut:.24,
    etapes:[[0,'Poussée','Hanche ouverte, la jambe d’appui finit de pousser.',.085],[.09,'Suspension','Genou avant à l’horizontale, tiens la position en l’air.',.24],[.45,'Pose active','Le pied revient sous toi, à plat et tendu.',.46],[.63,'Suspension','Même amplitude de l’autre côté, bras opposés.',.80]]},
   ()=>{const S=new Suite('m',{L:[.08,0,0,0],R:[-.08,0,-.5,0]},{y:.93,z:.08,a:7,b:[0,70,8],PL:6,PR:55});let F=0,t0,t1;S.n(.03,{dec:'R',PR:56});
    const c=(A,B,dt)=>{S.n(dt,{y:.952,z:F+.46,a:8,['P'+A]:54,dec:A,['l'+B]:[74,92,12],['b'+A]:av,['b'+B]:ar,yw:A==='L'?-5:5,sy:A==='L'?9:-9});
      S.n(.10,{['l'+A]:[-27,40,30],['l'+B]:[79,88,8]}).n(.14,{['l'+A]:[-24,62,26],['l'+B]:[74,66,6]});F+=pas;S.n(.12,{y:.948,z:F-.28,vol:1,a:6,['l'+A]:[-12,86,20],['P'+B]:2,yw:0,sy:0,['b'+A]:[18,74,7],['b'+B]:[-18,64,10],pose:{[B]:[SG[B]*.08,0,F,0]}});
      S.n(.09,{y:.925,z:F+.08,a:7,['l'+A]:[28,112,14],['P'+B]:6})};
    c('L','R',.06);c('R','L',.09);t0=S.t;const F0=F;c('L','R',.09);c('R','L',.09);t1=S.t;c('L','R',.09);c('R','L',.09);
    return S.cles(t0,t1,V0).map(([t,o])=>{for(const k of['p','fL','fR','hL','hR'])o[k][2]-=F0+.05;return[t,o]})});
}
{ // CLOCHE-PIED ENCHAÎNÉ
  const TC=.22,TV=.35,V0=2.6,pas=V0*(TC+TV);
  saut('cloche-pied-enchaine',{sexe:'f',boucle:1,lent:.35,pre:defile(V0),objets:{e1_sol:{pas:pas/2}},fort:['mollets','quadriceps','fessiers'],aide:['ischios','fléchisseurs','abdos'],cam:{c:[0,.94,0],h:2.1,l:1.7,az:66,el:6},debut:.2,
    etapes:[[0,'Poussée','Pousse vers l’avant, le genou libre monte.',.1],[.11,'Vol','La jambe d’appui se replie sous la fesse.',.24],[.28,'Reprise','Le genou repasse devant, bassin haut.',.38],[.46,'Contact','Pied actif sous le corps, contact court, même jambe.',.5]]},
   ()=>{const x=.03,S=new Suite('f',{L:[x,0,0,2],R:[-.1,0,-.3,0]},{y:.80,x:.015,z:.03,a:9,b:[0,70,8],PL:4,PR:50});let F=0;S.n(.02,{dec:'R',PR:52});
    const c=dt=>{S.n(dt,{y:.892,z:F+.36,a:7,PL:54,dec:'L',lR:[60,88,12],bL:[44,78,8],bR:[-42,62,14]}).n(.09,{lL:[-18,62,28],lR:[52,84,12]}).n(.10,{lL:[14,102,16],lR:[22,78,14],bL:[18,74,8],bR:[-12,68,10]}).n(.10,{lL:[46,72,8],lR:[-10,72,16],bL:[-10,72,8],bR:[14,74,8]});F+=pas;
      S.n(.06,{y:.85,z:F-.22,vol:1,a:8,PL:6,lR:[-20,74,18],bL:[-22,70,9],bR:[26,76,8],pose:{L:[x,0,F,2]}}).n(TC/2,{y:.80,z:F+.05,a:10,PL:4,lR:[14,92,14],bL:[8,74,8],bR:[-6,72,10]})};
    c(TC/2-.02);const t0=S.t,F0=F;c(TC/2);const t1=S.t;c(TC/2);S.n(.1,{y:.85,pose:{R:[-.1,0,F+.1,0]}});
    return S.cles(t0,t1,V0).map(([t,o])=>{for(const k of['p','fL','fR','hL','hR'])o[k][2]-=F0+.05;return[t,o]})});
}
{ // BONDS LATÉRAUX
  const X=.72,px=.655;
  saut('bonds-lateraux',{sexe:'m',boucle:1,lent:.45,fort:['fessiers','quadriceps'],aide:['mollets','adducteurs','obliques'],cam:{c:[0,.92,0],h:2.15,l:2.35,az:22,el:7,suit:[0,0,0],fs:[.4,0,0]},debut:.5,
    etapes:[[0,'Équilibre','Sur une jambe, genou fléchi au-dessus du pied, buste penché.',.3],[.6,'Élan','Charge la jambe d’appui, bras vers l’arrière.',.95],[1.0,'Poussée','Pousse le sol sur le côté, jamais vers l’arrière.',1.24],[1.27,'Vol','Ouvre la jambe libre vers l’arrivée.',1.44],[1.62,'Réception','Sur l’autre jambe : amortis et fige la position.',2.4]]},
   ()=>{const S=new Suite('m',{L:[X,0,.1,6],R:[X-.3,0,-.15,0]},{y:.86,x:.5,z:-.05,a:20,PR:40});S.n(.02,{dec:'R',PR:42});
    const c=(A,B)=>{const s=SG[A],f=B==='L'?[X,0,.1,6]:MIR.f([X,0,.1,6]);S.n(.65,{y:.80,x:s*px,a:30,ro:0,sur:A,['P'+A]:0,['l'+B]:[-14,74,14,-s*2],['b'+B]:[42,44,10],['b'+A]:[-22,34,16]}).n(.28,{y:.665,x:s*(px-.02),a:42,sur:A,['P'+A]:0,['l'+B]:[-20,70,14,-s*0],['b'+A]:[-44,20,18],['b'+B]:[-30,24,18]})
      .n(.17,{b:[10,36,24],['l'+B]:[8,94,0,-s*12],['P'+A]:4}).n(.15,{y:.945,x:s*.24,z:.0,a:14,ro:s*7,['P'+A]:44,dec:A,b:[62,40,34],['l'+B]:[24,66,8,-s*27]})
      .n(.17,{['l'+A]:[-6,34,24,s*14],['l'+B]:[18,30,14,-s*28],b:[66,40,42],ro:0}).n(.17,{y:.925,x:-s*.33,z:0,vol:1,a:16,ro:-s*5,['P'+B]:18,['l'+A]:[-14,58,18,s*6],['b'+A]:[50,42,26],['b'+B]:[12,40,30],pose:{[B]:f}}).n(.09,{['P'+B]:0}).n(.26,{y:.70,x:-s*(px-.01),a:38,ro:0,sur:B,['P'+B]:0,['l'+A]:[-18,76,14,s*0],['b'+A]:[44,44,10],['b'+B]:[-24,34,16]})
      .n(.5,{y:.79,x:-s*px,a:31,sur:B,['P'+B]:0,['l'+A]:[-15,75,14,s*2],['b'+A]:[42,44,10],['b'+B]:[-22,34,16]})};
    c('L','R');c('R','L');const t0=S.t;c('L','R');c('R','L');const t1=S.t;c('L','R');S.n(.1,{y:.86,pose:{L:[-.3,0,-.1,0]}});return S.cles(t0,t1)});
}
{ // POGO JUMPS
  saut('pogo-jumps',{sexe:'m',boucle:1,lent:.4,fort:['mollets'],aide:['quadriceps','abdos'],cam:{c:[0,1.03,0],h:2.3,l:1.5,az:66,el:5},debut:.25,
    etapes:[[0,'Contact','Avant du pied, talons près du sol sans se poser.',.005],[.08,'Rebond','Tout vient de la cheville, genoux presque tendus.',.12],[.18,'Vol','Corps droit et gainé, ramène la pointe des pieds.',.255]]},
   ()=>{const S=new Suite('m',[.1,0,.1,5],{y:.975,z:.02,a:3,b:[-14,72,14],P:13});const c=()=>S.n(.075,{y:1.066,z:.062,a:2,b:[8,76,16],P:50,dec:'LR'}).n(.09,{l:[2,7,32]}).n(.09,{l:[4,9,10],b:[16,78,18],a:2}).n(.1,{l:[4,9,12]}).n(.08,{y:1.052,z:.058,vol:1,a:2,b:[4,76,16],P:32,pose:[.1,0,.1,5]}).n(.075,{y:.975,z:.02,a:3,b:[-14,72,14],P:13});c();const t0=S.t;c();const t1=S.t;c();return S.cles(t0,t1)});
}
{ // POGO JUMPS SUR UNE JAMBE
  const x=.03,lr=[26,84,10];
  saut('pogo-jumps-sur-une-jambe',{sexe:'f',boucle:1,lent:.4,fort:['mollets'],aide:['quadriceps','fessiers','abdos'],cam:{c:[0,.92,0],h:2.05,l:1.4,az:58,el:5},debut:.22,
    etapes:[[0,'Contact','Avant du pied, pied rigide, bassin horizontal.',.005],[.09,'Rebond','Petit et rapide, le genou reste presque tendu.',.13],[.18,'Vol','Pointe du pied relevée, prête à reposer.',.235]]},
   ()=>{const S=new Suite('f',{L:[x,0,.1,3],R:[-.1,0,.1,0]},{y:.885,x:.022,z:.025,a:3,b:[-10,72,16],PL:13,PR:20});S.n(.01,{dec:'R',PR:20});const c=dt=>S.n(dt,{y:.968,x:.022,z:.065,a:2,b:[6,76,20],PL:50,dec:'L',lR:[30,84,10]}).n(.07,{lL:[2,8,32]}).n(.07,{lL:[4,10,12],b:[12,78,22],lR:[29,85,10]}).n(.08,{lL:[4,10,14]}).n(.07,{y:.955,x:.022,z:.06,vol:1,a:2,b:[2,76,20],PL:32,lR:[26,85,10],pose:{L:[x,0,.1,3]}}).n(.09,{y:.885,x:.022,z:.025,a:3,b:[-10,72,16],PL:13,lR:lr});c(.12);const t0=S.t;c(.09);const t1=S.t;c(.09);S.n(.1,{y:.9,pose:{R:[-.1,0,.1,0]}});return S.cles(t0,t1)});
}
{ // CORDE À SAUTER
  const TC=.23,TV=.24,D=TC+TV,b=[-13,66,13,33];
  saut('corde-a-sauter',{sexe:'f',boucle:1,lent:.45,pre:(o,t)=>{o.B[0]=360*((t-D/2)/D)+7},objets:{corde:1},fort:['mollets'],aide:['avant-bras','épaules','quadriceps'],cam:{c:[0,.98,0],h:2.35,l:1.7,az:36,el:6},debut:.02,
    etapes:[[0,'Appui','Avant du pied, talons à peine au-dessus du sol, corde au-dessus de la tête.',.02],[.115,'Rebond','Petit saut, juste de quoi laisser passer la corde.',.235],[.355,'Reprise','Pose souple. Les poignets font tourner la corde, coudes près du corps.',.42]]},
   ()=>{const S=new Suite('f',[.075,0,.1,3],{y:.882,z:.02,a:2,b,P:12},{c:.9});const c=()=>S.n(TC/2,{y:.962,z:.06,a:1,b:[-12,64,13,34],P:46,dec:'LR'}).n(TV/2,{l:[3,8,26],b:[-11,63,13,33]}).n(TV/2,{y:.95,z:.057,vol:1,a:1,b:[-12,65,13,32],P:34,pose:[.075,0,.1,3]}).n(TC/2,{y:.882,z:.02,a:2,b,P:12});c();const t0=S.t;c();const t1=S.t;c();return S.cles(t0,t1)});
}
{ // SAUT DE CONTRE : face au mur, mains hautes dès le départ
  const Z=.36,B0=[22,146,11,4],up=[156,8,9,3],main=(o,t)=>{for(const c of'LR'){const s=SG[c];o['h'+c][2]=Math.min(o['h'+c][2],Z-.026);o['t'+c]=[-s,0,0];o['w'+c]=[0,1,0,1,-.02];o['c'+c]=.04}o.w=undefined;o.c=undefined;delete o.w;delete o.c};
  saut('saut-de-contre',{sexe:'f',objets:{mur:{z:Z,l:2,h:3}},fort:['quadriceps','mollets','épaules'],aide:['fessiers','abdos','triceps'],cam:{c:[0,1.35,.08],h:3.0,l:1.9,az:122,el:4},debut:.2,
    etapes:[[0,'Départ','Face au mur, mains hautes devant les épaules.',.2],[.4,'Flexion courte','Plie peu les genoux, buste droit, mains toujours hautes.',.72],[.8,'Poussée','Pousse vite et tends les bras vers le haut.',.95],[1.03,'Contre','Bras tendus, doigts écartés, touche le mur au plus haut.',1.27],[1.52,'Réception','Deux pieds, genoux souples, mains hautes.',1.75]]},
   ()=>{const S=new Suite('f',[.14,0,.07,6],{y:.895,a:2,b:B0,hd:-2},{main});
    S.n(.4,{y:.895,a:2,b:B0,hd:-2}).n(.33,{y:.73,a:14,b:B0,P:0,hd:-24}).n(.12,{b:[36,128,11,4],P:3}).n(.17,{y:YT.f,z:.03,a:1,b:[128,46,10,3],P:52,dec:'LR'})
     .n(.1,{l:[1,6,34],b:[152,12,9,3],a:1,hd:-30}).n(.14,{b:up,l:[0,8,28]}).n(.10,{b:up,l:[2,12,26]}).n(.15,{y:YR.f,z:.02,vol:1,a:4,b:[112,66,10,4],P:30,pose:[.14,0,.07,6]})
     .n(.08,{P:2}).n(.15,{y:.745,a:15,b:[50,116,11,4],P:0,hd:-14}).n(.12,{y:.74,a:15,b:[36,130,11,4]}).n(.6,{y:.895,a:2,b:B0,hd:-2}).n(.4,{y:.895,a:2});return S.cles()});
}
{ // SAUT D'ATTAQUE AVEC ÉLAN : trois appuis (gauche, droite, gauche), touche main droite sur le mur de côté
  const X=-.60,main=(o,t,S)=>{const T=S.tt;if(!T)return;const k=ss(T-.16,T,t)*(1-ss(T+.03,T+.26,t));o.hR=[...o.hR];const y=S.Hm??=(()=>{const u=S.haut(T);return u.p[1]+.46+.55})();o.hR=mx(o.hR,[X+.03,y+(o.p[1]-S.bassin(T)[1]),o.p[2]+.12],k);const w=k;o.tR=mx(o.tR,[.85,.1,.45],ss(T-.42,T-.08,t)*(1-ss(T+.06,T+.42,t)));o.wR=[0,w,-.12,1,.05];o.cR=.3-.26*w;o.eR=mx(o.eR,[-.5,-.2,1],w)};
  saut('saut-d-attaque-avec-elan',{sexe:'m',fondu:1,lent:.4,objets:{mur:{x:X,l:4.6,h:3.2,c:-1.3}},fort:['quadriceps','fessiers','mollets'],aide:['ischios','épaules','abdos'],cam:{c:[0,1.45,-.95],h:3.2,l:2.5,az:62,el:5,suit:[0,1,-1.0],fs:[0,.1,.75]},debut:1.85,
    etapes:[[0,'Départ','Trois appuis le long du mur. Ici, un droitier.',.25],[.35,'Élan','Pied gauche, puis accélère vers un grand pas droit.',.95],[1.12,'Appel','Droit, gauche très vite, bras loin derrière, bassin bas.',1.38],[1.45,'Impulsion','Les bras montent avec les jambes.',1.6],[1.66,'Touche','Bras droit tendu, touche le mur le plus haut possible.',1.95],[2.25,'Réception','Deux pieds, genoux souples.',2.5]]},
   ()=>{const S=new Suite('m',{L:[.12,0,-3.0,0],R:[-.12,0,-2.72,0]},{y:.965,z:-2.88,x:0,a:4,b:[4,20,10],PL:0,PR:0},{main,c:.3});
    S.n(.2,{y:.965,z:-2.87,a:5}).n(.2,{y:.95,z:-2.76,a:10,PL:30,dec:'L',bL:[-10,24,10],bR:[14,30,10]}).n(.16,{cL:[.12,.10,-2.62,14],PR:4}).n(.16,{y:.925,z:-2.40,a:11,PL:-10,PR:32,pose:{L:[.12,0,-2.16,0]},bL:[-26,30,10],bR:[28,40,10]})
     .n(.06,{PL:0,dec:'R',PR:44}).n(.12,{y:.905,z:-1.98,a:12,cR:[-.13,.17,-2.12,30],b:[0,34,12]}).n(.12,{y:.90,z:-1.68,a:11,yw:-10,PL:40,dec:'L',cR:[-.15,.12,-1.50,-8],b:[-22,22,14]})
     .n(.10,{y:.845,z:-1.46,a:10,yw:-20,PR:-14,cL:[.14,.09,-1.68,34,-10],pose:{R:[-.17,0,-1.2,-34]},b:[-46,12,16]}).n(.06,{PR:0}).n(.09,{y:.745,z:-1.27,a:22,yw:-29,x:0,PL:0,pose:{L:[.17,0,-.88,-38]},b:[-62,8,18]}).n(.09,{y:.69,z:-1.15,a:30,yw:-31,P:0,b:[-50,12,16]})
     .n(.11,{b:[20,34,14],P:4}).n(.13,{y:1.055,z:-.985,x:0,a:4,yw:-32,P:50,dec:'LR',b:[128,24,12]}).n(.12,{l:[-8,26,32],b:[150,20,12],a:0,hd:-14});
    S.n(.17,{l:[-10,42,28],bR:[164,10,20],bL:[96,44,14],ro:-3,hd:-22}).n(.02,{});S.tt=S.t;S.n(.18,{l:[4,26,22],bL:[70,46,16],bR:[140,30,20],ro:0,hd:-12}).n(.10,{y:1.02,z:-.62,vol:1,a:7,yw:-26,b:[88,40,16],P:28,pose:{L:[.15,0,-.50,-18],R:[-.17,0,-.60,-34]}})
     .n(.08,{P:2}).n(.16,{y:.72,z:-.68,a:33,yw:-26,b:[46,36,14],P:0,hd:-18}).n(.14,{y:.715,z:-.68,a:33}).n(.7,{y:.985,z:-.60,a:2,b:BA,hd:-1}).n(.4,{y:.985,z:-.60,a:2});return S.cles()});
}
}
