// ---------- LOT S7 : natation, vélo, ski, escalade, marche, course, athlétisme ----------
{
// Chaque geste donne à chaque instant la position et l'orientation du bassin, les angles des jambes libres ou les appuis posés, et la direction
// du bras et de l'avant-bras. Les points de prise et d'appui sont calculés avec le vrai squelette : les longueurs restent constantes.
const voie=(K,d0=null,d1=null)=>{const S=typeof K[0][1]==='number',V_=K.map(k=>S?[k[1]]:k[1]),T=K.map(k=>k[0]),n=K.length,m=V_[0].length,G=V_.map((v,i)=>v.map((x,j)=>{
    if(i===0)return d0?d0[j]:0;if(i===n-1)return d1?d1[j]:0;const h0=T[i]-T[i-1],h1=T[i+1]-T[i],a=(x-V_[i-1][j])/h0,b=(V_[i+1][j]-x)/h1;return a*b<=0?0:3*(h0+h1)/((2*h1+h0)/a+(h1+2*h0)/b)}));
  return t=>{t=cl(t,T[0],T[n-1]);let i=0;while(i<n-2&&t>=T[i+1])i++;const h=T[i+1]-T[i],u=(t-T[i])/h,u2=u*u,u3=u2*u,r=V_[i].map((v,j)=>(2*u3-3*u2+1)*v+(u3-2*u2+u)*h*G[i][j]+(3*u2-2*u3)*V_[i+1][j]+(u3-u2)*h*G[i+1][j]);return S?r[0]:r}};
const mod1=u=>((u%1)+1)%1,cyc=K=>{const f=voie([-1,0,1].flatMap(d=>K.map(([u,v])=>[u+d,v])));return u=>f(mod1(u))}; // courbe périodique
const qe=(x,y=0,z=0)=>euler(x,y,z),qx=a=>qe(a),qy=a=>qe(0,a),qz=a=>qe(0,0,a),eu=q=>{const e=new THREE.Euler().setFromQuaternion(q,'YXZ');return[e.x/D2R,e.y/D2R,e.z/D2R]},A3=v=>[v.x,v.y,v.z],nv=a=>V(...a).normalize(),add=(a,b,k=1)=>a.map((v,i)=>v+b[i]*k);
const SG={L:1,R:-1};
// squelette au repos
const SQ={},sq=s=>SQ[s]??=(()=>{const h=Object.fromEntries(Object.entries(C[s].h).map(([k,v])=>[k,V(...v)])),r={h,hip:h['upperleg01.L'].clone().add(h['upperleg01.R']).multiplyScalar(.5)};
  for(const c of'LR'){const S=k=>h[k+'.'+c],o=r[c]={},w=S('wrist'),k3=S('finger3-1'),k5=S('finger5-1');o.L1=S('lowerarm01').distanceTo(S('upperarm01'));o.L2=w.distanceTo(S('lowerarm01'));const a=S('finger2-1').clone().sub(k5).normalize(),fd=k3.clone().sub(w).normalize(),pn=fd.clone().cross(a).normalize();if(S('finger1-3').clone().sub(k3).dot(pn)<0)pn.negate();const ax=a.clone().addScaledVector(fd,-a.dot(fd)).normalize();
    const pr=v=>[v.dot(fd),v.dot(ax),v.dot(pn)],m=k3.clone().add(k5).multiplyScalar(.5);o.grip=pr(m.clone().lerp(w,.12).sub(w).addScaledVector(pn,.03));o.palm=pr(m.clone().lerp(w,.35).sub(w).addScaledVector(pn,.022));
    o.ball=V(S('toe1-1').x*.55+S('foot').x*.45,0,S('toe1-1').z-.005).sub(S('foot'));o.l1=S('lowerleg01').distanceTo(S('upperleg01'));o.l2=S('foot').distanceTo(S('lowerleg01'));o.hip=S('upperleg01').clone().sub(r.hip)}return r})();
const VT=[['spine05',.16],['spine04',.2],['spine03',.22],['spine02',.22],['spine01',.2]];
// haut du dos : orientation et position
const torse=(s,p,q,sp=[0,0,0])=>{const h=sq(s).h;let P=h.root.clone().sub(sq(s).hip).applyQuaternion(q).add(V(...p)),par='root',cq=q.clone();for(const[k,w]of VT){P=P.clone().add(h[k].clone().sub(h[par]).applyQuaternion(cq));cq=cq.clone().multiply(qe(sp[0]*w,sp[1]*w,sp[2]*w));par=k}return{q:cq,p:P}};
const epaule=(s,c,T,tg,g=[0,0])=>{const h=sq(s).h,r=sq(s)[c],sg=SG[c],ci=T.q.clone().invert(),S=k=>h[k+'.'+c],s0=S('upperarm01').clone().sub(h.spine01).applyQuaternion(T.q).add(T.p),dl=tg.clone().sub(s0),re=cl(dl.length()/(r.L1+r.L2));dl.normalize().applyQuaternion(ci);const el=ss(-.2,1,dl.y)*30*re+g[0],av=cl(dl.z,-.6,1)*16*re+g[1],ax=(x,y,z,a)=>Q().setFromAxisAngle(V(x,y,z),a*D2R),gq=T.q.clone().multiply(ax(0,0,1,sg*el*.62)).multiply(ax(0,1,0,-sg*av*.8)),g2=T.q.clone().multiply(ax(0,0,1,sg*el)).multiply(ax(0,1,0,-sg*av));
  return S('clavicle').clone().sub(h.spine01).applyQuaternion(T.q).add(T.p).add(S('shoulder01').clone().sub(S('clavicle')).applyQuaternion(gq)).add(S('upperarm01').clone().sub(S('shoulder01')).applyQuaternion(g2))};
// mélange de deux descriptions de bras déjà calculées
const mb=(A,B,u)=>u<=0?A:u>=1?B:{h:mx(A.h,B.h,u),e:A3(nv(A.e).lerp(nv(B.e),u)),t:A3(nv(A.t).lerp(nv(B.t),u)),w:mx(A.w||[0,0,0,0,1],B.w||[0,0,0,0,1],u),g:mx(A.g||[0,0],B.g||[0,0],u)};
// bras : b = {U : direction du bras, F : direction de l'avant-bras, N : côté paume, H : côté du coude quand le bras est tendu, w : flexion du poignet, g}
const bras=(s,c,T,b)=>{const r=sq(s)[c],sg=SG[c],U=nv(b.U),F=nv(b.F),N=V(...b.N),Hh=nv(b.H||[sg*.4,-.6,-1]);if(b.C)for(const v of[U,F,N,Hh])v.applyQuaternion(T.q);N.addScaledVector(F,-N.dot(F)).normalize();const t=N.clone().cross(F).multiplyScalar(sg),w=(b.w||0)*D2R,fd=F.clone().multiplyScalar(Math.cos(w)).addScaledVector(N,Math.sin(w)),n2=N.clone().multiplyScalar(Math.cos(w)).addScaledVector(F,-Math.sin(w)),off=U.clone().multiplyScalar(r.L1).addScaledVector(F,r.L2).multiplyScalar(.996).addScaledVector(fd,r.grip[0]).addScaledVector(t,r.grip[1]).addScaledVector(n2,r.grip[2]);
  let tg=T.p.clone().add(off);for(let i=0;i<7;i++)tg=epaule(s,c,T,tg,b.g).add(off);const e=U.clone().sub(F).addScaledVector(Hh,.07);return{h:A3(tg),e:A3(e),t:A3(t),w:[b.w||0,0,0,0,1],g:b.g||[0,0]}};
// jambe libre : a flexion de hanche, ab écart, ro rotation interne (−) ou externe (+), k genou, pf pointe tendue, ev pied tourné dehors
const jbe=(s,c,p,q,{a=0,ab=0,ro=0,k=0,pf=0,ev=0,iv=0})=>{const r=sq(s)[c],sg=SG[c],R=q.clone().multiply(qz(sg*ab)).multiply(qx(-a)).multiply(qy(sg*ro)),S=R.clone().multiply(qx(k)),qf=S.clone().multiply(qy(sg*ev)).multiply(qx(pf)).multiply(qz(sg*iv)),K=r.hip.clone().applyQuaternion(q).add(V(...p)).add(V(0,-r.l1,0).applyQuaternion(R)),an=K.clone().add(V(0,-r.l2*.999,0).applyQuaternion(S)),b=an.clone().add(r.ball.clone().applyQuaternion(qf));
  return{f:[...A3(b),...eu(qf)],k:A3(V(0,0,1).applyQuaternion(R)),b,qf,an,K}};
// pied posé : appui b, orientation qf, genou vers k ; mj passe d'une jambe à l'autre en douceur
const jp=(b,qf,k)=>({f:[...b,...eu(qf)],k,b:V(...b),qf});
const mj=(A,B,u)=>u<=0?A:u>=1?B:jp(A3(A.b.clone().lerp(B.b,u)),A.qf.clone().slerp(B.qf,u),A3(nv(A.k).lerp(nv(B.k),u)));
// terrain en pente : tout est calculé à plat puis tourné autour de l'axe x
const incline=(o,Qi)=>{const r=v=>A3(V(...v).applyQuaternion(Qi));o.p=r(o.p);o.pr=eu(Qi.clone().multiply(euler(...o.pr)));for(const c of'LR'){const f=o['f'+c];o['f'+c]=[...r(f.slice(0,3)),...eu(Qi.clone().multiply(euler(f[3],f[4],f[5])))];for(const k of['k','h','e','t'])o[k+c]=r(o[k+c]);const w=o['w'+c];if(w[1])o['w'+c]=[w[0],w[1],...r(w.slice(2))];const X=o.X7;if(X?.S)X.S[c]=[X.S[c][0].clone().applyQuaternion(Qi),Qi.clone().multiply(X.S[c][1])];if(X?.T)X.T[c]=X.T[c].clone().applyQuaternion(Qi)}};
// direction de l'avant-bras quand la main est en h et le coude du côté e
const avb=(s,c,T,h,e,g)=>{const r=sq(s)[c],H=V(...h),A=epaule(s,c,T,H,g),d=H.clone().sub(A),L2=r.L2+r.grip[0],l=Math.min(d.length(),(r.L1+L2)*.998);d.normalize();const k=cl((r.L1*r.L1+l*l-L2*L2)/(2*r.L1*l),-1,1),n=V(...e);n.addScaledVector(d,-n.dot(d)).normalize();const E=A.clone().addScaledVector(d,r.L1*k).addScaledVector(n,r.L1*Math.sqrt(1-k*k));return{E,F:H.clone().sub(E).normalize(),A}};
// d : {p,q,sp,hd,L,R (jambes : angles ou {f,k}), bL,bR (bras : directions ou {h,e,t…}), cL,cR,B}
const pose=(o,s,d)=>{o.p=d.p;o.pr=eu(d.q);o.sp=d.sp||[0,0,0];o.hd=d.hd||[0,0,0];const T=torse(s,d.p,d.q,o.sp);for(const c of'LR'){const j=d[c].f?d[c]:jbe(s,c,d.p,d.q,d[c]);o['f'+c]=j.f;o['k'+c]=j.k;const b=d['b'+c],x=b.h?b:bras(s,c,T,b);o['h'+c]=x.h;o['e'+c]=x.e;o['t'+c]=x.t;o['w'+c]=x.w||[0,0,0,0,1];o['g'+c]=x.g||[0,0];o['c'+c]=[d['c'+c]??d.c??.1]}if(d.B)o.B=[...d.B,0,0,0,0,0,0].slice(0,6);o.X7=d.X;if(d.I)incline(o,d.I);return o};
const geste=(id,o,f)=>ajoute(id,{T:[.5,1,.5,1],n:[[],[],[],[]],objets:{},k:[[0,{}],[o.D,{}]],...o,pre:(q,t)=>pose(q,o.sexe,f(o.boucle?((t%o.D)+o.D)%o.D:cl(t,0,o.D),t))});
// ===== NATATION =====
const WY=.95; // surface de l'eau
// pieds nus : la chaussure est masquée et la peau du pied affichée tant que le geste est chargé
const piedsNus=g=>{const L=new Map(),m=mesh(new THREE.BufferGeometry(),NOIR);m.visible=false;g.add(m);m.geometry.addEventListener('dispose',()=>{for(const[p,z]of L){p.shoes.visible=true;const a=p.mesh.geometry.attributes.zone;a.array.set(z);a.needsUpdate=true}L.clear()});
  return p=>{if(L.has(p))return;const G=p.mesh.geometry.attributes,a=G.zone;L.set(p,a.array.slice());for(let i=0;i<N;i++){let w=0;for(let k=0;k<4;k++)if(/foot|toe|lowerleg/.test(OS[G.skinIndex.array[4*i+k]]))w+=G.skinWeight.array[4*i+k];if(w>127)a.array[4*i+2]=0}a.needsUpdate=true;p.shoes.visible=false}};
const eauM=(op)=>new THREE.MeshBasicMaterial({color:new THREE.Color(PAL.chaud).lerp(new THREE.Color('#bfe2ff'),.45),transparent:true,opacity:op,depthWrite:false});
// bassin : volume translucide et lignes d'eau qui défilent. B[0] = distance parcourue ; mur : plan z du bord
OBJ.s7_eau=(o={})=>{const g=new THREE.Group(),y=o.y||WY,L=o.l||4.6,W=o.w||2.1,z=o.z||0;const b=new THREE.Mesh(new THREE.BoxGeometry(W,y-.01,L),eauM(.15));b.position.set(0,y/2,z);const s=new THREE.Mesh(new THREE.PlaneGeometry(W,L),eauM(.20));s.rotation.x=-Math.PI/2;s.position.set(0,y,z);b.renderOrder=3;s.renderOrder=4;g.add(b,s);
  const F=[],n=Math.floor(L/.18);if(!o.nu)for(const x of[-1,1])for(let i=0;i<n;i++){const m=(i%8<4?BLANC:BLEU).clone();m.transparent=true;const c=cyl(.038,.13,m,'z',20);c.castShadow=false;g.add(c);F.push([c,x*(W/2-.10),i*.18,m])}
  const nu=piedsNus(g);g.userData.maj=(p,q,an)=>{nu(p);const D=n*.18;for(const[c,x,u,m]of F){const v=(((u-q.B[0])%D)+D)%D-D/2;c.position.set(x,y,z+v);m.opacity=(1-ss(D/2-.45,D/2-.02,Math.abs(v)))*(1-ss(.25,.6,Math.sin(an*D2R)*Math.sign(x)));c.visible=m.opacity>.02}};return g};
const V1=[0,0,1];
// bras de nage : clés [u, U, F, N, H], en repère bassin : x vers l'extérieur, y haut, z avant. lat = signe de l'extérieur pour ce bras
const nageBras=K=>{const f=cyc(K.map(([u,U,F,N,H,w])=>[u,[...uni(U),...uni(F),...N,...(H||[.4,1,0]),w||0]]));return(u,lat)=>{const v=f(u),x=i=>[v[i]*lat,v[i+1],v[i+2]];return{U:x(0),F:x(3),N:x(6),H:x(9),w:v[12]}}};
// battement : ph en tours, renvoie les angles de jambe ; dos = nage sur le dos (même angles dans le repère du corps)
const battement=(ph,A=8.5,K=24)=>{const x=2*Math.PI*ph,s=Math.sin(x),c=Math.max(0,Math.cos(x+.95));return{a:5+A*s,k:3+K*Math.pow(c,1.4),pf:50+8*Math.sin(x-1.2),ab:1.5,ro:-6,ev:-8}};
const CAMN=(o={})=>({c:[0,.90,.12],h:1.55,l:2.75,az:62,el:13,...o});
{ // CRAWL
  const s='m',D=1.5,Vn=1.55,A=nageBras([[0,[.10,.10,1],[-.02,-.24,1],[0,-1,-.1]],[.11,[.04,-.06,1],[.0,-.10,1],[0,-1,-.1]],[.22,[.10,-.10,1],[-.02,-.42,.9],[0,-1,-.5]],[.33,[.34,-.22,.88],[-.12,-1,.32],[0,-.3,-1]],[.43,[.55,-.55,.35],[-.42,-.95,-.05],[0,0,-1]],[.53,[.36,-.52,-.5],[-.22,-.78,-.55],[-.1,.4,-1]],[.61,[.20,-.16,-1],[.0,-.32,-1],[-.5,.6,-.3]],[.68,[.36,.40,-.85],[.10,-.30,-1],[-1,.2,-.2]],[.78,[.62,.75,-.28],[.15,-.85,-.05],[-.5,-.1,-1]],[.88,[.48,.62,.55],[.02,-.62,.72],[-.2,-.6,-.8]],[.95,[.24,.30,.95],[-.03,-.36,1],[0,-1,-.3]]]);
  const f=t=>{const u=t/D,roll=cyc([[.02,-32],[.14,-36],[.30,-20],[.42,8],[.52,32],[.64,36],[.80,20],[.92,-8]])(u),q=qx(88).multiply(qy(roll)),br=ss(.50,.62,mod1(u))*(1-ss(.72,.86,mod1(u))),p=[0,WY-.115,0];
    return{p,q,sp:[-2,-roll*-.16,0],hd:[-20+14*br,-roll*1.1+br*88,-6*br],L:battement(3*u+.05),R:battement(3*u+.55),bL:A(u,1),bR:A(u+.5,-1),c:.07,B:[Vn*t]}};
  geste('crawl',{nom:'Crawl',famille:'Natation',sexe:s,D,boucle:1,lent:.55,objets:{s7_eau:{}},fort:['dorsaux','épaules','triceps'],aide:['pectoraux','abdos','obliques','fessiers','quadriceps'],cam:CAMN(),debut:.45*D,
   etapes:[[0,'Entrée','La main entre devant l’épaule, puis le bras s’allonge.',.06*D],[.2*D,'Appui','Coude haut, la main et l’avant-bras attrapent l’eau.',.36*D],[.45*D,'Poussée','Pousse l’eau jusqu’à la cuisse, le corps roule, respire sur le côté.',.57*D],[.65*D,'Retour','Le coude sort en premier, main relâchée. Les jambes battent sans arrêt.',.8*D]]},f);
}
{ // DOS CRAWLÉ
  const s='f',D=1.7,Vn=1.3,A=nageBras([[0,[.14,-.02,1],[.10,-.06,1],[1,-.2,.1],[.5,-1,0]],[.10,[.26,-.30,.92],[.24,-.30,.92],[.8,-.4,-.4],[.4,-1,0]],[.20,[.62,-.58,.55],[.78,-.02,.60],[.5,-.2,-1],[.2,-1,.2]],[.31,[.78,-.60,-.05],[.72,.42,-.12],[0,-.1,-1],[.2,-1,.2]],[.42,[.50,-.55,-.68],[.36,-.05,-1],[-.2,-.7,-.6],[.2,-1,.1]],[.50,[.20,-.32,-1],[.12,-.30,-1],[-.5,-1,0],[.3,-1,0]],[.57,[.10,.0,-1],[.08,.03,-1],[-1,0,0],[.3,-1,0]],[.68,[.10,.80,-.62],[.10,.82,-.60],[-1,0,0],[.6,-.5,-.6]],[.78,[.08,1,.06],[.08,1,.08],[-.3,0,-1],[.8,0,-.6]],[.89,[.12,.68,.75],[.12,.68,.76],[.8,.2,-.6],[1,-.4,0]]]);
  const f=t=>{const u=t/D,roll=cyc([[.02,-26],[.16,-32],[.32,-22],[.44,6],[.52,26],[.66,32],[.82,22],[.94,-6]])(u),q=qy(180).multiply(qx(-84)).multiply(qy(-roll)),p=[0,WY-.11,0];
    return{p,q,sp:[4,0,0],hd:[12,roll*1.0,0],L:battement(3*u+.05),R:battement(3*u+.55),bL:A(u,-1),bR:A(u+.5,1),c:.06,B:[Vn*t]}};
  geste('dos-crawle',{nom:'Dos crawlé',famille:'Natation',sexe:s,D,boucle:1,lent:.6,objets:{s7_eau:{}},fort:['dorsaux','épaules'],aide:['triceps','biceps','abdos','quadriceps','fessiers'],cam:CAMN({h:1.7,c:[0,.98,.12],az:-60}),debut:.32*D,
   etapes:[[0,'Entrée','Bras tendu dans l’axe de l’épaule, le petit doigt entre en premier.',.03*D],[.15*D,'Appui','Le corps roule, le coude plie et pointe vers le fond.',.3*D],[.4*D,'Poussée','Pousse l’eau vers les pieds jusqu’à la cuisse.',.47*D],[.57*D,'Retour','Le pouce sort en premier, bras tendu à la verticale. Tête immobile.',.76*D]]},f);
}
{ // BATTEMENTS AVEC PLANCHE
  OBJ.s7_planche=()=>{const g=new THREE.Group(),b=bloc(.29,.035,.44,COUS,.09);g.add(b);g.userData.maj=p=>g.position.set(0,WY+.012,(p.mainL.z+p.mainR.z)/2+.02);return g};
  const s='f',D=.75,f=t=>{const u=t/D,q=qx(80),p=[0,WY-.17+.004*Math.sin(4*Math.PI*u),0],S={U:[0,.12,1],F:[.0,.05,1]};const b=sg=>({h:[sg*.095,WY+.052,.93],e:[sg,-.45,0],t:[-sg,0,.35],w:[0,1,-sg*.05,0,1],g:[0,0]});
    return{p,q,sp:[-10,0,0],hd:[-46,0,0],L:battement(u),R:battement(u+.5),bL:b(1),bR:b(-1),c:.12,B:[.9*t]}};
  geste('battements-planche',{nom:'Battements avec planche',famille:'Natation',sexe:s,D,boucle:1,lent:.6,objets:{s7_eau:{l:3.96},s7_planche:1},fort:['quadriceps','fléchisseurs','fessiers'],aide:['ischios','mollets','abdos'],cam:CAMN({c:[0,.86,.02]}),debut:.1,
   etapes:[[0,'Position','Bras allongés sur la planche, bassin près de la surface.',.05],[.25*D,'Battement','Le mouvement part de la hanche, genou souple.',.32*D],[.6*D,'Chevilles','Pieds tendus et relâchés, petits battements réguliers.',.75*D]]},f);
}
{ // BRASSE
  const s='m',D=1.9,A=nageBras([[0,[.02,.0,1],[-.10,-.04,1],[.1,-1,0],[1,.3,0]],[.14,[.03,-.01,1],[-.08,-.05,1],[.3,-1,0],[1,.3,0]],[.28,[.50,-.08,.85],[.46,-.16,.88],[.6,-.7,-.6],[1,.5,0]],[.37,[.80,-.22,.55],[.40,-.80,.45],[0,-.5,-1],[1,.6,0]],[.46,[.72,-.62,.22],[-.55,-.62,.52],[-.8,.1,-.8],[1,.2,0]],[.54,[.32,-.86,.35],[-.50,.20,.88],[-.8,.4,.1],[1,-.4,0]],[.64,[.26,-.42,.85],[-.28,.24,1],[-.5,-.8,0],[1,-.2,0]],[.76,[.06,-.04,1],[-.14,.0,1],[-.1,-1,0],[1,.2,0]]]);
  // jambes : [a, ab, ro, k, pf, ev]
  const J=cyc([[0,[0,3,0,4,52,0]],[.40,[0,4,0,6,50,0]],[.52,[12,8,-4,55,30,0]],[.62,[42,16,-14,118,4,18]],[.68,[48,22,-26,126,-14,40]],[.74,[34,24,-26,92,-14,42]],[.80,[16,21,-16,46,6,30]],[.86,[4,11,-6,12,34,8]],[.92,[0,3,0,4,50,0]]]),pit=cyc([[0,88],[.14,88],[.30,84],[.44,70],[.54,60],[.62,64],[.74,82],[.84,91],[.92,90]]),Y=cyc([[0,-.17],[.2,-.17],[.44,-.20],[.55,-.25],[.68,-.27],[.84,-.17]]),hd=cyc([[0,-6],[.2,-8],[.42,-26],[.54,-38],[.66,-22],[.78,-2]]),sp=cyc([[0,0],[.3,-2],[.54,-14],[.70,-4],[.84,2]]),dist=cyc([[0,0],[.5,-.02],[.8,.02]]);
  const f=t=>{const u=t/D,j=J(u),L={a:j[0],ab:j[1],ro:j[2],k:j[3],pf:j[4],ev:j[5]};return{p:[0,WY+Y(u),0],q:qx(pit(u)),sp:[sp(u),0,0],hd:[hd(u),0,0],L,R:L,bL:A(u,1),bR:A(u,-1),c:.06,B:[1.1*t+dist(u)*5]}};
  geste('brasse',{nom:'Brasse',famille:'Natation',sexe:s,D,boucle:1,lent:.6,objets:{s7_eau:{}},fort:['pectoraux','dorsaux','adducteurs'],aide:['biceps','quadriceps','fessiers','mollets'],cam:CAMN({az:52,el:16}),debut:.46*D,
   etapes:[[0,'Glisse','Corps allongé, bras tendus devant, laisse filer.',.08*D],[.2*D,'Traction','Les mains s’écartent, puis se rejoignent sous le menton. Respire.',.47*D],[.56*D,'Retour','Les bras repartent devant, les talons montent vers les fesses, pieds tournés dehors.',.67*D],[.7*D,'Ciseau','Les pieds poussent en cercle, puis les jambes se resserrent.',.77*D]]},f);
}
// coup de pieds joints : v en tours, 0 = fin de la frappe vers le bas
const dauphin=(K=1)=>cyc([[0,[4+17*K,5,54]],[.16,[4+6*K,4,50]],[.36,[4-10*K,5,46]],[.56,[4-8*K,4+20*K,52]],[.74,[4+4*K,4+40*K,58]],[.88,[4+13*K,4+28*K,60]]]),DJ=dauphin(1),jo=(v,D=DJ)=>{const[a,k,pf]=D(v);return{a,k,pf,ab:1.5,ro:-5,ev:-8}};
{ // PAPILLON
  const s='f',D=1.45,Vn=1.5,A=nageBras([[0,[.24,.04,1],[.16,-.10,1],[.2,-1,0],[1,.6,0]],[.11,[.16,-.02,1],[.12,-.08,1],[.2,-1,0],[1,.6,0]],[.23,[.50,-.10,.86],[.16,-.72,.72],[0,-.5,-1],[1,.6,0]],[.33,[.74,-.46,.28],[-.42,-.92,.0],[0,0,-1],[1,.6,0]],[.42,[.54,-.44,-.62],[-.12,-.55,-.82],[-.1,.5,-1],[1,.6,0]],[.50,[.32,-.05,-1],[.22,-.14,-1],[-.3,.9,-.4],[1,.6,0]],[.58,[.66,.36,-.74],[.62,.14,-.80],[-.3,.5,-.8],[.3,1,0]],[.69,[1,.30,-.10],[1,.14,-.04],[0,-.25,-1],[0,1,0]],[.81,[.84,.28,.60],[.80,.10,.64],[.1,-.6,-.7],[0,1,0]],[.92,[.46,.16,.95],[.40,-.02,1],[.2,-1,-.2],[.4,1,0]]]);
  const pit=cyc([[.04,97],[.16,92],[.30,78],[.46,70],[.56,71],[.70,80],[.86,90]]),Y=cyc([[.05,-.09],[.22,-.13],[.36,-.17],[.56,-.13],[.74,-.19],[.90,-.14]]),sp=cyc([[.04,4],[.2,-12],[.40,-18],[.60,-4],[.80,8]]),hd=cyc([[.04,-6],[.24,-12],[.40,-38],[.54,-36],[.68,-6],[.86,8]]);
  const DP=dauphin(.8),f=t=>{const u=t/D,L=jo(2*u-.10,DP);return{p:[0,WY+Y(u),0],q:qx(pit(u)),sp:[sp(u),0,0],hd:[hd(u),0,0],L,R:L,bL:A(u,1),bR:A(u,-1),c:.06,B:[Vn*t]}};
  geste('nage-papillon',{nom:'Papillon',famille:'Natation',sexe:s,D,boucle:1,lent:.55,objets:{s7_eau:{}},fort:['dorsaux','épaules','pectoraux'],aide:['triceps','abdos','lombaires','fessiers','quadriceps'],cam:CAMN({az:48,el:15,h:1.6}),debut:.70*D,
   etapes:[[0,'Entrée','Les deux mains entrent devant les épaules, premier battement.',.05*D],[.16*D,'Traction','Coudes hauts, les mains passent sous le corps. Respire.',.33*D],[.44*D,'Poussée','Pousse jusqu’aux cuisses avec le deuxième battement.',.50*D],[.56*D,'Retour','Les bras reviennent au ras de l’eau, la tête rentre avant les mains.',.72*D]]},f);
}
// bras de coulée : tendus dans l'axe du corps, une main sur l'autre
const fuse=(c,g=0)=>({C:1,U:[-SG[c]*.13,1,c==='L'?-.02:.03],F:[-SG[c]*.36,1,c==='L'?-.01:.055],N:[-SG[c]*.12,0,1],H:[SG[c],0,-.35],g:[10,0]});
{ // ONDULATIONS
  const s='m',D=.95,DK=dauphin(.72),f=t=>{const u=t/D,c=x=>Math.cos(2*Math.PI*(u-x)),L=jo(u,DK);return{p:[0,WY-.42+.045*c(.05),0],q:qx(90+9*c(-.02)),sp:[-13*c(-.13),0,0],hd:[4+3*c(.1),0,0],L,R:L,bL:fuse('L'),bR:fuse('R'),c:.03,B:[1.6*t]}};
  geste('ondulations',{nom:'Ondulations sous l’eau',famille:'Natation',sexe:s,D,boucle:1,lent:.5,objets:{s7_eau:{}},fort:['abdos','lombaires','fessiers'],aide:['quadriceps','ischios','dorsaux'],cam:CAMN({c:[0,.62,.15],az:72,el:9}),debut:.05,
   etapes:[[0,'Frappe','Les deux jambes fouettent vers le bas, le bassin monte.',.02],[.25*D,'Remontée','Jambes tendues vers la surface, serre les fessiers.',.36*D],[.55*D,'Relance','L’onde part de la poitrine et descend jusqu’aux pieds, mains fixes.',.72*D]]},f);
}
OBJ.s7_bord=o=>{const g=new THREE.Group(),b=mesh(new THREE.BoxGeometry(2.1,o.h,.10),BLANC,0,o.h/2,o.z-.05);g.add(b);return g};
{ // COULÉE : poussée au mur, glisse, deux ondulations
  const s='f',D=3.0,zw=-.55,W=1.05,y=.52,T0=.45,T1=.78,DK=dauphin(.6);
  const z0=zw+.44,z1=zw+.985,v1=2.55,Zb=voie([[0,z0],[T0,z0],[T1,z1]],null,[v1]),tau=1.5,Z=t=>t<T1?Zb(t):z1+v1*tau*(1-Math.exp(-(t-T1)/tau));
  const f=t=>{const w=ss(1.55,1.95,t),u=(t-1.75)/.62,c=x=>w*Math.cos(2*Math.PI*(u-x)),p=[0,y-.03*(1-ss(T0,T1,t))+.03*c(.05),Z(t)],q=qx(mix(82,90,ss(T0,T1,t))+7*c(-.02)),sp=[-10*c(-.13),0,0];
    const J=jo(u,DK),lib={a:mix(1,J.a,w),k:mix(3,J.k,w),pf:mix(56,J.pf,w),ab:1.5,ro:-5,ev:-8},jam=c=>{const L=jbe(s,c,p,q,lib);if(t>T1+.12)return L;const P=90+50*ss(T0+.12,T1,t),A=jp([SG[c]*.09,y-.10,zw+.004+Math.max(0,p[2]-z1)],qx(P),[SG[c]*.12,-1,.45]);return mj(A,L,ss(T1-.01,T1+.12,t))};
    return{p,q,sp,hd:[4,0,0],L:jam('L'),R:jam('R'),bL:fuse('L'),bR:fuse('R'),c:.03}};
  geste('coulee',{nom:'Coulée',famille:'Natation',sexe:s,D,fondu:1,lent:.7,objets:{s7_eau:{y:W,l:7,z:zw+3.5},s7_bord:{z:zw,h:W+.14}},fort:['quadriceps','fessiers','abdos'],aide:['mollets','dorsaux','lombaires'],cam:{c:[0,.62,.25],h:1.5,l:2.7,az:66,el:10,suit:[0,y,z0],fs:[0,0,.86]},debut:1.3,
   etapes:[[0,'Départ','Pieds sur le mur, sous la surface, bras tendus et mains superposées.',.2],[T0,'Poussée','Pousse fort avec les deux jambes, bien à l’horizontale.',.66],[T1,'Glisse','Tête entre les bras, corps gainé et étiré comme une flèche.',1.25],[1.6,'Ondulations','Avant de ralentir, relance avec de petites ondulations.',2.1]]},f);
}
OBJ.s7_plot=o=>{const g=new THREE.Group();g.add(mesh(new THREE.BoxGeometry(2.4,o.W+.12,.9),BLANC,0,(o.W+.12)/2,-.52));const b=bloc(.6,.09,.74,NOIR,.02);b.position.set(0,o.y-.045,-.36);g.add(b,mesh(new THREE.BoxGeometry(.4,o.y-o.W-.2,.34),GRIS,0,(o.y+o.W+.02)/2,-.38));const c=bloc(.5,.03,.20,COUS,.02);c.position.set(0,o.y+.062,-.515);c.rotation.x=.52;g.add(c,mesh(new THREE.BoxGeometry(.4,.09,.05),NOIR,0,o.y+.04,-.58));return g};
{ // DÉPART PLONGÉ
  const s='m',W=1.0,Y=1.68,TS=.9,T1=1.27,TV=.36,T2=T1+TV,D=2.35,zf=-.035,zr=-.45;
  const A=[Y+.745,-.24],B=[Y+.50,.845],vz=4.0,vy=.15,G9=9.81,yv=t=>B[0]+vy*(t-T1)-G9*(t-T1)**2/2,zv=t=>B[1]+vz*(t-T1),vy2=vy-G9*TV,y2=yv(T2);
  const pre=voie([[0,A],[TS,A],[TS+.15,[Y+.74,-.02]],[T1,B]],null,[vy,vz]),post=voie([[T2,[y2,zv(T2)]],[T2+.24,[y2-.62,zv(T2)+.86]],[T2+.50,[.42,zv(T2)+1.72]],[D+.4,[.42,zv(T2)+2.7]]],[vy2,vz]);
  const pit=voie([[0,114],[TS,114],[TS+.18,98],[T1,86],[T1+.14,100],[T2,124],[T2+.18,128],[T2+.46,98],[D,90]]),hd=voie([[0,18],[TS,18],[TS+.2,-14],[T1,-6],[T1+.2,12],[T2,8]]),sp=voie([[0,14],[TS,14],[T1,0],[T1+.16,10],[T2,2],[T2+.3,-6],[D,0]]);
  const f=t=>{const P=t<T1?pre(t):t<T2?[yv(t),zv(t)]:post(t),p=[0,P[0],P[1]],q=qx(pit(t)),S=[sp(t),0,0],T=torse(s,p,q,S);
    const hf=voie([[0,0],[TS,0],[T1,0],[T1+.16,24],[T2,3],[D,0]])(t),lib={a:hf,k:3,pf:54,ab:1.5,ro:-5,ev:-8},LL=jbe(s,'L',p,q,lib);
    const L=t<T1+.12?mj(jp([.10,Y+.004+Math.min(0,P[0]-B[0]),zf+Math.max(0,t<T1?0:P[1]-B[1])],qx(mix(8,72,ss(TS+.1,T1,t))),[.16,-.1,1]),LL,ss(T1-.005,T1+.12,t)):LL;
    const tr=TS+.20,Rl=jbe(s,'R',p,q,{a:mix(10,hf,ss(tr,T1,t)),k:mix(48,3,ss(tr,T1+.06,t)),pf:mix(20,54,ss(tr,T1,t)),ab:1.5,ro:-5,ev:-8});
    const R=mj(jp([-.10,Y+.10,zr],qx(mix(40,66,ss(TS,tr,t))),[-.12,-.2,1]),Rl,ss(tr-.01,tr+.14,t));
    // mains : prise du bord, puis lancées devant jusqu'à la position de flèche
    const br=c=>{const sg=SG[c],tient={h:[sg*.21,Y+.004,.018],e:[sg*.8,.25,-.7],t:[-sg,.0,.25],w:[0,.0,0,-1,-.4],g:[4,4]},k=voie([[TS+.02,[...uni([sg*.12,-1,.05]),...uni([0,-1,-.05]),0,-.1,-1]],[TS+.17,[...uni([sg*.18,-.75,.75]),...uni([0,-.45,1]),0,-1,-.4]],[T1,[...uni([sg*.10,-.22,1]),...uni([-sg*.08,-.12,1]),0,-1,-.1]]])(t),lance=bras(s,c,T,{U:k.slice(0,3),F:k.slice(3,6),N:k.slice(6),H:[sg,.3,0]}),fl=bras(s,c,T,fuse(c));return mb(mb(tient,lance,ss(TS+.02,TS+.28,t)),fl,ss(T1-.02,T1+.24,t))};
    const cc=mix(.8,.03,ss(TS,TS+.12,t));return{p,q,sp:S,hd:[hd(t),0,0],L,R,bL:br('L'),bR:br('R'),c:cc}};
  geste('depart-plonge',{nom:'Départ plongé',famille:'Natation',sexe:s,D,fondu:1,lent:.4,objets:{s7_eau:{y:W,l:6.2,z:3.02,w:2.4},s7_plot:{W,y:Y}},fort:['quadriceps','fessiers','mollets'],aide:['ischios','épaules','abdos'],cam:{c:[0,1.42,1.95],h:2.9,l:5.3,az:78,el:7},debut:T1+.12,
   etapes:[[0,'À vos marques','Orteils au bord, bassin haut, mains sur le bord du plot.',.4],[TS,'Poussée','Tire sur les mains, puis pousse fort vers l’avant.',TS+.24],[T1,'Vol','Corps tendu, bras devant, puis pique vers l’eau.',T1+.2],[T2,'Entrée','Mains, tête, bassin et pieds entrent par le même trou.',T2+.16]]},f);
}
// ===== VÉLO =====
const VL={bb:[.275,0],r:.172,ar:[.34,-.41],av:[.34,.585],R:.335};
// vélo de route. B[0] = angle de la manivelle gauche (0 = haut), B[1] = angle des roues, B[2] = inclinaison
OBJ.s7_velo=o=>{const g=new THREE.Group(),[by]=VL.bb,T=(r,m,A,B)=>{const t=tige(r,m,16);t.relie(V(...A),V(...B));g.add(t);return t},ST=[0,o.selle-.10,o.sz+.035],TT=[0,.80,-.155],HT=[0,.86,.405],HB=[0,.70,.450];
  T(.019,NOIR,[0,by,0],TT);T(.014,GRIS,TT,ST);T(.018,NOIR,[0,.775,-.15],[0,.83,.41]);T(.023,NOIR,[0,by,0],HB);T(.024,NOIR,HB,HT);
  for(const s of[-1,1]){T(.009,NOIR,[s*.02,by,-.03],[s*.055,...VL.ar]);T(.008,NOIR,[s*.015,.755,-.145],[s*.055,...VL.ar]);T(.011,NOIR,[s*.028,.66,.460],[s*.052,...VL.av])}T(.015,NOIR,[-.045,.665,.46],[.045,.665,.46]);T(.016,NOIR,HT,[0,.915,.39]);T(.016,NOIR,[0,.915,.39],[0,.93,.50]);
  // selle
  {const S=new THREE.Shape();S.moveTo(0,.145);S.bezierCurveTo(.022,.145,.022,.06,.03,.0);S.bezierCurveTo(.04,-.06,.072,-.07,.072,-.115);S.bezierCurveTo(.07,-.14,.03,-.135,0,-.125);S.bezierCurveTo(-.03,-.135,-.07,-.14,-.072,-.115);S.bezierCurveTo(-.072,-.07,-.04,-.06,-.03,0);S.bezierCurveTo(-.022,.06,-.022,.145,0,.145);const G=new THREE.ExtrudeGeometry(S,{depth:.02,bevelEnabled:true,bevelSize:.006,bevelThickness:.012,bevelSegments:4,curveSegments:14});G.rotateX(Math.PI/2);const m=mesh(G,COUS,0,o.selle-.012,o.sz+.03);g.add(m);T(.006,GRIS,[0,o.selle-.075,o.sz-.03],[0,o.selle-.04,o.sz+.09])}
  // cintre et cocottes
  for(const s of[-1,1]){const c=new THREE.CatmullRomCurve3([V(0,.93,.50),V(s*.14,.93,.50),V(s*.195,.93,.515),V(s*.205,.93,.57),V(s*.207,.915,.625),V(s*.21,.86,.655),V(s*.212,.81,.625),V(s*.213,.80,.56),V(s*.213,.802,.51)]);g.add(mesh(new THREE.TubeGeometry(c,48,.0135,12),NOIR));T(.0165,NOIR,[s*.207,.918,.61],[s*.207,.962,.695]);T(.013,NOIR,[s*.207,.95,.688],[s*.207,.998,.705]);T(.006,ACIER,[s*.207,.955,.70],[s*.210,.845,.715])}
  const W=[VL.ar,VL.av].map(([y,z])=>{const w=new THREE.Group(),t=mesh(new THREE.TorusGeometry(VL.R-.013,.0135,14,80),NOIR),j=mesh(new THREE.TorusGeometry(VL.R-.032,.009,10,80),GRIS);t.rotation.y=j.rotation.y=Math.PI/2;w.add(t,j,cyl(.017,.09,GRIS));for(let i=0;i<18;i++){const a=i*Math.PI/9,r=tige(.0014,ACIER,6);r.relie(V((i%2?1:-1)*.018,0,0),V(0,Math.sin(a)*(VL.R-.035),Math.cos(a)*(VL.R-.035)));r.castShadow=false;w.add(r)}w.position.set(0,y,z);g.add(w);return w});
  const P=new THREE.Group();P.position.set(0,by,0);const pl=mesh(new THREE.TorusGeometry(.092,.005,8,60),ACIER,-.045,0,0);pl.rotation.y=Math.PI/2;P.add(pl,cyl(.022,.12,GRIS));for(let i=0;i<5;i++){const a=i*2*Math.PI/5,r=tige(.007,GRIS,8);r.relie(V(-.045,0,0),V(-.045,Math.sin(a)*.09,Math.cos(a)*.09));P.add(r)}
  for(const s of[1,-1]){const c=tige(.0125,GRIS);c.relie(V(s*.062,0,0),V(s*.078,s*VL.r,0));const x=cyl(.006,.075,ACIER);x.position.set(s*.112,s*VL.r,0);P.add(c,x)}g.add(P);
  const pe=[1,-1].map(s=>{const b=bloc(.085,.018,.075,NOIR,.012);g.add(b);return[s,b]});for(const y of[.367,.183]){T(.004,GRIS,[-.045,y,.0],[-.045,y>.3?.372:.308,-.41])}
  {const r=mesh(new THREE.TorusGeometry(.032,.006,8,30),GRIS,-.045,...VL.ar);r.rotation.y=Math.PI/2;g.add(r)}
  g.userData.maj=(p,q)=>{const a=q.B[0]*D2R;P.rotation.x=a;for(const w of W)w.rotation.x=q.B[1]*D2R;for(const[s,b]of pe){b.position.set(s*.115,by+s*VL.r*Math.cos(a),s*VL.r*Math.sin(a));b.rotation.x=q.X7['P'+(s>0?'L':'R')]*D2R}g.rotation.z=q.B[2]*D2R};return g};
// traits de route qui défilent : B[3] = distance
OBJ.s7_route=o=>{const g=new THREE.Group(),L=[];for(let i=-6;i<=6;i++)for(const s of o.cotes||[-1,1]){const m=mesh(new THREE.PlaneGeometry(.045,o.pas*.5),new THREE.MeshBasicMaterial({color:PAL.filet,transparent:true}),s*(o.w||.42),.003,0);m.rotation.x=-Math.PI/2;m.castShadow=m.receiveShadow=false;g.add(m);L.push([i,m])}
  g.userData.maj=(p,q)=>{for(const[i,m]of L){m.position.z=i*o.pas-((q.X7?.D??q.B[3])%o.pas);m.material.opacity=.7*(1-ss(o.f0||1.2,o.f1||2.6,Math.abs(m.position.z)))}};return g};
const pedale=(th,s,til)=>{const sg=SG[s],a=(th+(s==='L'?0:180))*D2R,P=14+8*Math.cos(a-270*D2R),Z=qz(til),up=.021;// semelle posée sur la pédale
  const ax=V(sg*.115,VL.bb[0]+VL.r*Math.cos(a),VL.r*Math.sin(a)),b=ax.clone().add(V(0,up*c_(P),up*s_(P))).applyQuaternion(Z);return{P,j:jp(A3(b),Z.clone().multiply(qe(P,sg*3,0)),[sg*.03,.35,1])}};
const cocotte=(s,til)=>{const sg=SG[s],Z=qz(til),h=V(sg*.207,.952,.665).applyQuaternion(Z);return{h:A3(h),e:[sg*.62,-.8,-.35],t:A3(V(-sg*.18,.42,.9).applyQuaternion(Z)),w:[-6,0,0,0,1],g:[-2,6]}};
const CAMV={c:[0,.86,.08],h:1.95,l:2.05,az:64,el:7};
const velo=(id,o)=>{const{D,s,dev}=o,VR=dev/D;geste(id,{famille:'Vélo',sexe:s,D,boucle:1,objets:{s7_velo:{selle:o.selle,sz:o.sz},s7_route:{pas:dev/2}},cam:CAMV,...o.g},t=>{const u=t/D,th=360*u,b=o.corps(th),til=b.til||0,L=pedale(th,'L',til),R=pedale(th,'R',til);
  return{p:b.p,q:b.q,sp:b.sp,hd:b.hd,L:L.j,R:R.j,bL:cocotte('L',til),bR:cocotte('R',til),c:.72,B:[th,-0+VR*t/VL.R/D2R%360,til,VR*t],X:{PL:L.P,PR:R.P}}})};
{ const s='m';
  velo('pedalage-assis',{s,D:.68,dev:4.911,selle:1.008,sz:-.215,corps:th=>({p:[.004*s_(th),1.108,-.205],q:qe(38,0,1.2*s_(th)),sp:[24,0,-1.5*s_(th)],hd:[-40,0,0]}),g:{nom:'Pédalage assis',lent:.55,fort:['quadriceps','fessiers'],aide:['ischios','mollets'],debut:.17,
   etapes:[[0,'Haut','Passe le point haut en poussant le pied vers l’avant.',.02],[.10,'Appui','Pousse vers le bas, genou dans l’axe du pied.',.18],[.28,'Bas','Jambe presque tendue, ramène le pied vers l’arrière.',.35],[.42,'Remontée','Allège la jambe, le bassin reste stable sur la selle.',.52]]}});
}
{ const s='f';
  velo('danseuse',{s,D:.95,dev:4.21,selle:.945,sz:-.20,corps:th=>({til:7*s_(th-8),p:[.030*s_(th-20)-.012*s_(th),1.035+.022*Math.cos(2*(th-150)*D2R),.015],q:qe(34,3*s_(th),-4*s_(th-10)),sp:[16,-4*s_(th),5*s_(th-10)],hd:[-32,0,0]}),g:{nom:'Montée en danseuse',lent:.6,cam:{...CAMV,az:42,l:1.9},fort:['quadriceps','fessiers','mollets'],aide:['ischios','abdos','épaules','triceps'],debut:.24,
   etapes:[[0,'Debout','Hanches au-dessus du pédalier, mains sur les cocottes.',.03],[.14,'Appui','Mets ton poids sur la pédale qui descend.',.25],[.36,'Balancier','Le vélo penche du côté opposé, le buste reste stable.',.50],[.62,'Relais','Tire légèrement sur le guidon et enchaîne l’autre jambe.',.73]]}});
}
// ===== SKI =====
// skis fixés sous l'avant-pied : X7.S = {L:[position, orientation]}, longueur o.l ; o.lg = largeur
OBJ.s7_skis=o=>{const g=new THREE.Group(),L={},l=o.l||1.8,w=o.w||.05,av=o.av||.56,ta=o.taille||0;for(const c of'LR'){const n=48,P=[],I=[];for(let i=0;i<=n;i++){const u=i/n,z=(u-(1-av))*l,sp=u>.9?((u-.9)/.1)**2*.09*(o.spat||1):u<.04?((.04-u)/.04)**2*.012:0,W=w/2*(1+ta*Math.abs(2*u-1)**2)*(u>.93?Math.sqrt(Math.max(.03,1-((u-.93)/.07)**2)):1),e=.007+.007*Math.sin(Math.PI*u);for(const[x,y]of[[-W,0],[W,0],[W,e],[-W,e]])P.push(x,sp+y,z)}
    for(let i=0;i<n;i++)for(let k=0;k<4;k++){const a=4*i+k,b=4*i+(k+1)%4;I.push(a,b,a+4,b,b+4,a+4)}I.push(0,2,1,0,3,2,4*n,4*n+1,4*n+2,4*n,4*n+2,4*n+3);const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setIndex(I);const G2=G.toNonIndexed();G2.computeVertexNormals();const m=mesh(G2,BLEU),q=new THREE.Group();q.add(m);const f=bloc(w*.95,.022,.10,NOIR,.01);f.position.y=.022;q.add(f);if(o.alpin){const h=bloc(w*.95,.03,.09,NOIR,.01);h.position.set(0,.024,-.20);q.add(h)}g.add(q);L[c]=q}
  g.userData.maj=(p,q)=>{for(const c of'LR'){const[P,R]=q.X7.S[c];L[c].position.copy(P);L[c].quaternion.copy(R)}};return g};
// bâtons : de la main jusqu'à la pointe X7.T = {L,R} ; dépassement court au-dessus de la main
OBJ.s7_batons=o=>{const g=new THREE.Group(),L={};for(const c of'LR'){const t=tige(.0075,GRIS),h=tige(.0145,NOIR),r=tour([[0,-.003],[o.r||.03,-.003],[o.r||.03,.003],[0,.004]],NOIR,24);g.add(t,h,r);L[c]=[t,h,r]}
  g.userData.maj=(p,q)=>{for(const c of'LR'){const[t,h,r]=L[c],A=p['main'+c],T=q.X7.T[c],d=T.clone().sub(A).normalize();t.relie(A,T);h.relie(A.clone().addScaledVector(d,-.045),A.clone().addScaledVector(d,.085));r.position.copy(T).addScaledVector(d,-.05);r.quaternion.setFromUnitVectors(V(0,-1,0),d)}};return g};
const neige=new Map();
// main qui tient un bâton : le pouce suit l'axe du bâton vers le haut
const mainB=(s,c,T,H,tip,o={})=>{const sg=SG[c],e=o.e||(()=>{const d=V(...H).sub(epaule(s,c,T,V(...H),o.g)).normalize(),n=V(1,0,0).cross(d);return[sg*(o.ec??.45),n.y,n.z]})(),F=avb(s,c,T,H,e,o.g).F,up=V(...H).sub(tip).normalize(),nat=V(-sg,0,0).cross(F).multiplyScalar(sg).normalize(),k=ss(.1,.85,Math.abs(F.dot(up)));return{h:H,e,t:A3(up.lerp(nat,mix(.12,1,k)).normalize()),w:[0,0,0,0,1],g:o.g||[0,0],ouv:k}};
{ // PAS ALTERNATIF : dans le repère du skieur, la neige recule à la vitesse Vs
  const s='m',D=1.24,Vs=3.8,LB=1.42,ep=.030;
  // position avant-arrière du pied, hauteur, inclinaison du ski, talon ; u = 0 : début de l'impulsion
  const zI=.14,dI=.13,zE=zI-Vs*D*dI,Pz=cyc([[0,zI],[dI,zE],[.24,zE-.13],[.33,zE-.06],[.45,-.12],[.54,.20],[.62,.33],[.74,.31],[.88,.22]]),Py=cyc([[0,0],[dI,0],[.24,.15],[.31,.17],[.42,.06],[.53,0],[.6,0]]),Ps=u=>Math.asin(Math.max(0,Py(u))/1.06)/D2R,Pt=cyc([[0,2],[.07,16],[dI,54],[.25,44],[.36,18],[.5,2],[.6,0]]);
  const pz=u=>{const m=mod1(u);return m<dI?zI-Vs*D*m:Pz(m)};
  // bras : u = 0 à l'impulsion de la jambe opposée ; bâton planté entre uP et uF (avant puis après 0)
  const uP=.80,uF=1.135,zt0=.24,Hy=voie([[uP,1.30],[.89,1.15],[1.0,.98],[uF,.83]]),zt=u=>zt0-Vs*D*(u-uP),Hz=u=>zt(u)+Math.sqrt(LB*LB-Hy(u)**2);
  const zF=Hz(uF),libre=cyc([[uF-1,[.27,.83,zF]],[.23,[.29,.92,zF-.09]],[.32,[.29,.90,zF-.03]],[.46,[.27,.78,.06]],[.59,[.25,1.04,.46]],[.70,[.23,1.31,.66]],[uP,[.23,1.30,Hz(uP)]]]),phi=cyc([[uF-1,Math.asin((zF-zt(uF))/LB)/D2R],[.26,68],[.34,69],[.46,58],[.60,42],[.71,30],[uP,Math.asin((Hz(uP)-zt0)/LB)/D2R]]);
  const bT=(u,c)=>{const sg=SG[c],m=mod1(u),v=m<uF-1?m+1:m;let H,T;if(v>=uP&&v<=uF){H=[sg*mix(.23,.27,(v-uP)/(uF-uP)),Hy(v),Hz(v)];T=V(sg*.25,0,zt(v))}else{const l=libre(m),a=phi(m);H=[sg*l[0],l[1],l[2]];T=V(sg*(l[0]+.0),H[1]-LB*c_(a),H[2]-LB*s_(a))}return{H,T}};
  const f=t=>{const u=t/D,X={S:{},T:{},D:Vs*t},J={};const r2=2*Math.PI*u,pit=36+3*Math.cos(2*r2-.6),lead=(pz(u)-pz(u+.5)),p=[-.055*Math.sin(r2-2.0)*-1,.848+.022*Math.cos(2*r2-1.2),-.055],q=qe(pit,lead*-9,2*Math.sin(r2-2)),sp=[8,lead*20,0],T0=torse(s,p,q,sp);
    for(const c of'LR'){const w=c==='L'?u:u+.5,sg=SG[c],x=sg*.085,R=qx(Ps(w)),b=V(x,ep+Py(w),pz(w));X.S[c]=[b.clone().sub(V(0,ep,0).applyQuaternion(R)),R];const qf=R.clone().multiply(qx(Pt(w)));J[c]=jp(A3(b),qf,[sg*.03,.12,1])}
    const B={};for(const c of'LR'){const{H,T}=bT(c==='L'?u+.5:u,c);X.T[c]=T;B[c]=mainB(s,c,T0,H,T)}
    return{p,q,sp,hd:[-28,-lead*10,0],L:J.L,R:J.R,bL:B.L,bR:B.R,cL:.92-.5*B.L.ouv,cR:.92-.5*B.R.ouv,X}};
  geste('pas-alternatif',{nom:'Pas alternatif',famille:'Ski de fond',sexe:s,D,boucle:1,lent:.5,objets:{s7_skis:{l:1.95,w:.044},s7_batons:{},s7_route:{pas:Vs*D/3,w:.40,f0:1.5,f1:3}},fort:['fessiers','quadriceps','triceps'],aide:['mollets','dorsaux','fléchisseurs','abdos'],cam:{c:[0,.88,-.15],h:2.1,l:3.1,az:74,el:7},debut:.16*D,
   etapes:[[0,'Impulsion','Le ski gauche s’arrête un instant : pousse vers le bas et l’arrière.',.08*D],[.16*D,'Glisse','Tout le poids passe sur le ski avant, genou souple.',.27*D],[.44*D,'Changement','La jambe libre revient, le bras opposé plante le bâton.',.56*D],[.64*D,'Autre côté','Glisse sur l’autre ski, bras opposé à la jambe.',.8*D]]},f);
}
{ // SKATING, pas de patineur un temps : une poussée de bâtons à chaque jambe
  const s='f',D=1.5,Vs=3.6,LB=1.42,ep=.030,al=8,ta=Math.tan(al*D2R);
  // pied gauche : au sol de u = 0 (pose) à uE ; le ski glisse dans son axe, il s'écarte donc de Vs·tan(al)
  const uE=.56,x0=-.02,xE=x0+uE*D*Vs*ta*.985,Px=cyc([[uE,xE],[.68,xE-.02],[.80,xE-.20],[.92,.06],[1,x0]]),Pz=cyc([[0,.13],[.30,.09],[uE,-.12],[.70,-.24],[.82,-.20],[.93,.04]]),Py=cyc([[0,0],[uE,0],[.70,.10],[.82,.12],[.93,.045]]),Pro=cyc([[0,2],[.15,0],[.35,-3],[uE,-17],[.72,-8],[.85,0]]),Pt=cyc([[0,0],[.42,0],[uE,14],[.70,22],[.84,6],[.95,0]]);
  const px=u=>{const m=mod1(u);return m<uE?x0+(xE-x0)*m/uE:Px(m)};
  // double poussée centrée sur la prise d'appui : v = 0 à la pose de chaque ski
  const DP=.5,uP=.30,uF=.515,zt0=-.10,Vb=Vs*D,Hy=voie([[uP,1.30],[uP+.07,1.05],[uP+.14,.88],[uF,.77]]),zt=v=>zt0-Vb*(v-uP),Hz=v=>zt(v)+Math.sqrt(LB*LB-Hy(v)**2-.0016),zF=Hz(uF),aP=Math.asin((Hz(uP)-zt0)/LB)/D2R,aF=Math.asin((zF-zt(uF))/LB)/D2R;
  const cy2=K=>{const g=cyc(K.map(([v,x])=>[mod1(v/DP),x]).sort((a,b)=>a[0]-b[0]));return v=>g(mod1(v)/DP)},lib=cy2([[uF,[.25,.80,zF]],[uF+.05,[.31,.87,zF-.12]],[uF+.12,[.31,.80,.02]],[uF+.18,[.27,1.05,.40]],[uF+.23,[.23,1.28,.52]],[uP+.5,[.22,1.30,Hz(uP)]]]),ph=cy2([[uF,aF],[uF+.05,70],[uF+.11,62],[uF+.18,46],[uF+.23,32],[uP+.5,aP]]);
  const pit=cy2([[uP-.02,17],[uF-.0,33],[uF+.08,33],[uP+.42,19]]),Yp=cy2([[uP-.03,.835],[uF-.02,.775],[uF+.09,.77],[uP+.40,.825]]);
  const fab=dp=>t=>{const u=t/D,X={S:{},T:{},D:Vs*t},J={},B={},r2=2*Math.PI*u,m2=u%1,sway=cyc([[.03,.0],[.24,.11],[.40,.08],[.53,0],[.74,-.11],[.90,-.08]])(u),yaw=cyc([[.08,2],[.28,9],[.5,0],[.78,-9]])(u),p=[dp?0:sway,Yp(u)+(dp?.03:0),-.07-(dp?(pit(u)-17)*.004:0)],q=dp?qe(pit(u)*1.25+2):qe(pit(u)+4,yaw,sway*-26),sp=[10,0,dp?0:sway*10],T0=torse(s,p,q,sp);
    for(const c of'LR'){const w=c==='L'?u:u+.5,sg=SG[c];if(dp){const b=V(sg*.085,ep,.05);X.S[c]=[V(sg*.085,0,.05),qx(0)];J[c]=jp(A3(b),qx(0),[sg*.03,.1,1])}else{const R=qe(Py(w)*60,sg*al,sg*Pro(w)),b=V(sg*px(w),Py(w)+ep,Pz(w));X.S[c]=[b.clone().sub(V(0,ep,0).applyQuaternion(R)),R];J[c]=jp(A3(b),R.clone().multiply(qx(Pt(w))),[sg*(.16+.18*ss(.2,uE,mod1(w))),.10,1])}
      const v=mod1(u)%DP,vv=v>=uP&&v<=.5?v:v<uF-.5?v+.5:null;let H,T;if(vv!=null){const k=(vv-uP)/(uF-uP);H=[sg*mix(.22,.25,k),Hy(vv),Hz(vv)];T=V(sg*.29,0,zt(vv))}else{const l=lib(u),a=ph(u);H=[sg*l[0],l[1],l[2]];T=V(sg*(l[0]+.05),H[1]-LB*c_(a),H[2]-LB*s_(a))}
      if(!dp){H=[H[0]+sway*.8,H[1],H[2]];T.x+=sway*.8}X.T[c]=T;B[c]=mainB(s,c,T0,H,T)}
    return{p,q,sp,hd:[-pit(u)*.75-4,dp?0:-yaw*.8,0],L:J.L,R:J.R,bL:B.L,bR:B.R,cL:.92-.5*B.L.ouv,cR:.92-.5*B.R.ouv,X}};
  geste('skating',{nom:'Pas de patineur',famille:'Ski de fond',sexe:s,D,boucle:1,lent:.5,objets:{s7_skis:{l:1.8,w:.044,spat:.5},s7_batons:{},s7_route:{pas:Vs*D/4,w:1.05,f0:1.5,f1:3}},fort:['fessiers','quadriceps','triceps'],aide:['dorsaux','abdos','adducteurs','mollets'],cam:{c:[0,.86,-.1],h:2.15,l:2.9,az:32,el:10},debut:.3*D,
   etapes:[[0,'Pose','Pose le ski à plat sous le corps, appuie sur les bâtons.',.04*D],[.1*D,'Glisse','Glisse sur un seul ski, buste relevé, bras vers l’avant.',.25*D],[.36*D,'Poussée','Plante les deux bâtons et pousse sur la carre, jambe vers le côté.',.47*D],[.54*D,'Autre côté','Le poids passe sur l’autre ski, même mouvement.',.76*D]]},fab(0));
  geste('double-poussee',{nom:'Double poussée',famille:'Ski de fond',sexe:s,D:D/2,boucle:1,lent:.5,objets:{s7_skis:{l:1.9,w:.044},s7_batons:{},s7_route:{pas:Vs*D/4,w:.42,f0:1.5,f1:3}},fort:['dorsaux','triceps','abdos'],aide:['épaules','fessiers','quadriceps'],cam:{c:[0,.86,-.2],h:2.1,l:2.9,az:66,el:7},debut:.36*D,
   etapes:[[0,'Fin de poussée','Les mains passent les hanches, bras vers l’arrière.',.02*D],[.09*D,'Retour','Redresse-toi et ramène les bras devant.',.18*D],[.29*D,'Planté','Plante les deux bâtons près des pieds, coudes fléchis.',.31*D],[.34*D,'Poussée','Fléchis le buste et appuie avec le poids du corps.',.42*D]]},fab(1));
}
// piste en pente : bandes de neige qui défilent
OBJ.s7_piste=o=>{const g=new THREE.Group(),L=[];g.quaternion.copy(qx(o.pente));const b=mesh(new THREE.BoxGeometry(o.w||3.6,.05,o.l||4.2),BLANC.clone(),0,-.026,0);b.material.transparent=true;b.material.opacity=.32;b.receiveShadow=true;b.castShadow=false;g.add(b);const n=Math.round((o.l||4.2)/.42);for(let i=0;i<n;i++){const m=mesh(new THREE.PlaneGeometry(o.w||3.6,.018),new THREE.MeshBasicMaterial({color:PAL.filet,transparent:true}),0,.002,0);m.rotation.x=-Math.PI/2;m.castShadow=m.receiveShadow=false;g.add(m);L.push([i*.42,m])}
  g.position.y=o.y||0;g.userData.maj=(p,q)=>{const D=n*.42;for(const[z,m]of L){const v=(((z-q.X7.D)%D)+D)%D-D/2;m.position.z=v;m.material.opacity=.55*(1-ss(D/2-.5,D/2-.05,Math.abs(v)))}};return g};
{ // VIRAGE PARALLÈLE
  const s='m',D=3.3,Vd=2.52*2/3.3*1.65,pente=13,Y0=.62,yc=38,ep=.055,LB=1.12;
  const f=t=>{const u=t/D,w=2*Math.PI*u,yw=yc*Math.sin(w),v=5.0,X={S:{},T:{}};
    // trajectoire : intégrale de la direction, moyenne nulle
    const n=60,I=[0,0];let x=0,z=0,xm=0;for(let i=0;i<n;i++){const a=yc*Math.sin(2*Math.PI*(i+.5)/n);xm+=0}const xx=-(v*D/(2*Math.PI))*s_(yc)*.92*Math.cos(w)*.55;
    // inclinaison : le corps se penche vers l'intérieur du virage, maximum quand les skis passent dans la pente
    const inc=-27*Math.cos(w)*1,flex=Math.abs(Math.cos(w)),Rs=qy(yw),h=.80-.10*flex+.05*(1-flex);
    const ctr=V(xx,0,0),cote=V(1,0,0).applyQuaternion(Rs),av=V(0,0,1).applyQuaternion(Rs),J={},car=inc*1.18,Rk=Rs.clone().multiply(qz(car));
    const o_=c=>{const sg=SG[c],ext=sg*inc>0?1:-1;/* pied extérieur : du côté opposé à l'inclinaison */return ext};
    for(const c of'LR'){const sg=SG[c],int=cl(-sg*-inc/27,-1,1),ai=sg*Math.sin(-inc*D2R)>0?1:0,off=.115,dz=.05*(sg*inc/27);const wx=sg*off,b=ctr.clone().addScaledVector(cote,wx).addScaledVector(av,dz+.10);const w2=.034,lift=Math.abs(s_(car))*w2;b.y=lift;const b2=b.clone().add(V(0,ep,0).applyQuaternion(Rk));X.S[c]=[b,Rk];J[c]={b:b2}}
    const bas=ctr.clone().add(V(0,h,0).applyQuaternion(Rs.clone().multiply(qz(inc)))).addScaledVector(av,-.10);
    const p=A3(bas),yb=yw*.62,q=qy(yb).multiply(qz(inc*.62)).multiply(qx(27+4*flex)),sp=[14,-yw*.12,-inc*.28],T0=torse(s,p,q,sp),B={};
    for(const c of'LR'){const sg=SG[c];const kd=V(sg*.02,.25,1).applyQuaternion(Rk);J[c]=jp(A3(J[c].b),Rk.clone(),A3(kd));}
    // planté du bâton intérieur au changement de carre
    for(const c of'LR'){const sg=SG[c],pl=Math.max(0,Math.cos(w-(sg>0?-90:90)*D2R)),k=Math.pow(pl,4);const base=V(sg*(.40+.03*k),.17+.0,.40+.10*k).applyQuaternion(T0.q.clone().slerp(qy(yb),.45)).add(T0.p);base.y+=-.20-.03*k;const H=A3(base),dir=V(sg*.16*(1-k),-1,-.62*(1-k)+.12*k).applyQuaternion(qy(yb*.8)).normalize();const T=base.clone().addScaledVector(dir,LB);X.T[c]=T;B[c]=mainB(s,c,T0,H,T,{e:[sg*.8,-.6,-.6]})}
    X.D=v*.86*t;return{p,q,sp,hd:[-22,-yw*.35,-inc*.25],L:J.L,R:J.R,bL:B.L,bR:B.R,cL:.92-.5*B.L.ouv,cR:.92-.5*B.R.ouv,X,I:qx(pente)}};
  geste('virage-ski',{nom:'Virage parallèle',famille:'Ski',sexe:s,D,boucle:1,lent:.7,objets:{s7_skis:{l:1.62,w:.07,taille:.35,av:.52,spat:.8,alpin:1},s7_batons:{r:.035},s7_piste:{pente,l:4.2,w:4.4}},fort:['quadriceps','fessiers'],aide:['adducteurs','ischios','abdos','obliques','mollets'],cam:{c:[0,.72,.05],h:2.2,l:3.7,az:18,el:9},debut:.02,
   etapes:[[0,'Courbe','Skis parallèles sur la tranche, appuie sur le ski extérieur.',.04*D],[.15*D,'Allègement','Remonte un peu, les skis reviennent à plat.',.25*D],[.32*D,'Déclenchement','Plante le bâton et bascule les genoux de l’autre côté.',.36*D],[.45*D,'Autre courbe','Buste face à la pente, mains devant.',.5*D]]},f);
}
// ===== ESCALADE =====
// panneau : z = plan, B[1] = défilement vers le bas ; prises [x,y,type,taille,période]
OBJ.s7_pan=o=>{const g=new THREE.Group(),Z=o.z,W=o.w||1.9,H=o.h||3.2,m=BLANC.clone();m.transparent=true;const b=mesh(new THREE.BoxGeometry(W,H,.06),m,0,H/2,Z+.031);b.castShadow=false;g.add(b);const L=[],per=o.per||0,pm=new THREE.MeshBasicMaterial({color:PAL.objet,transparent:true,opacity:.35});
  const pas=.2;if(!o.nu)for(let x=-W/2+.15;x<W/2;x+=pas)for(let i=0;i<H/pas;i++){const c=new THREE.Mesh(new THREE.CircleGeometry(.007,10),pm);c.rotation.y=Math.PI;g.add(c);L.push([c,x,i*pas,Z-.001,0])}
  for(const[x,y,ty,k=1]of o.prises){const G=new THREE.SphereGeometry(.07,24,16);const a=G.attributes.position;for(let i=0;i<a.count;i++){const X=a.getX(i),Y=a.getY(i);a.setXYZ(i,X*(1.15+.25*Math.sin(Y*30+x*9)),Y*(ty==='pied'?.45:.62)*(Y>0&&ty!=='pied'?.72:1),a.getZ(i)*(ty==='pied'?.85:.95))}G.computeVertexNormals();for(let n=per?-1:0;n<(per?H/per+1:1);n++){const q=mesh(G,ty==='pied'?NOIR:BLEU);q.scale.setScalar(k);g.add(q);L.push([q,x,y+n*per,Z-.005,1])}}
  g.userData.maj=(p,q,an)=>{const D=q.B[1],v=1-.86*ss(-.2,.15,Math.cos(an*D2R));m.opacity=.55*v;m.depthWrite=false;for(const[c,x,y,z,t]of L){let Y=y-D;if(!t)Y=((Y%H)+H)%H;c.position.set(x,Y,z);c.visible=Y>.04&&Y<H-.04}};return g};
const prise=(sg,x,y,Z,o={})=>({h:[x,y,Z],e:o.e||[sg*.75,-.8,-.35],t:o.t||[-sg,.05,0],w:[0,1,...(o.d||[0,1,.12])],g:o.g||[4,0]});
{ // GRIMPE VERTICALE : un appui bouge à la fois, le mur défile
  const s='m',D=4.2,S=.42,Z=.42,zh=Z-.075,zf=Z-.092;
  const mv=(u,a,b)=>{const m=mod1(u-a),d=b-a;return{n:Math.floor(u-a)+(m<d?ss(0,1,m/d):1),k:m<d?Math.sin(Math.PI*m/d):0}};
  const M={RF:[.03,.20],RH:[.29,.46],LF:[.53,.70],LH:[.79,.96]},hipY=u=>{const m=mod1(u*2);return .90+S*(Math.floor(u*2)+ss(.38,.94,m))/2};
  const f=t=>{const u=t/D,d=S*u,by=hipY(u)-d+.12,sx=.075*cyc([[.0,.9],[.20,1],[.42,-.2],[.52,-.95],[.70,-1],[.92,.2]])(u),p=[sx,by,Z-.32],lac=cyc([[0,0],[.40,7],[.55,2],[.90,-7]])(u),q=qe(7,lac,0),T=torse(s,p,q,[4,0,0]),B={},J={},cc={};
    for(const c of'LR'){const sg=SG[c],h=mv(u,...M[c+'H']),k=mv(u,...M[c+'F']),yh=(c==='R'?1.71:1.92)+S*(h.n+(c==='L'?0:0))-d+.12,yf=(c==='R'?0:.21)+S*k.n-d+.12+.036;
      const H=prise(sg,sg*.22,yh+.01*h.k,zh-.13*h.k,{e:[sg*.45,-1,-.3]});B[c]=H;cc[c]=mix(.52,.12,ss(.1,.6,h.k));
      const ou=mix(48,38,k.k);J[c]=jp([sg*(.20-.02*k.k),yf+.035*k.k,zf-.13*k.k],qe(mix(-4,24,k.k),sg*ou,0),[sg*1,.30,mix(.45,.15,k.k)])}
    return{p,q,sp:[4,0,0],hd:[cyc([[0,2],[.10,22],[.28,-16],[.44,-20],[.60,22],[.78,-16],[.95,-20]])(u),-lac+cyc([[0,0],[.10,-14],[.35,-12],[.60,14],[.86,12]])(u),0],L:J.L,R:J.R,bL:B.L,bR:B.R,cL:cc.L,cR:cc.R,B:[0,d-.12]}};
  geste('grimpe-verticale',{nom:'Grimper en vertical',famille:'Escalade',sexe:s,D,boucle:1,objets:{s7_pan:{z:Z,h:3.0,per:S,prises:[[.215,.22,'main'],[-.215,.01,'main']]}},fort:['avant-bras','dorsaux','quadriceps'],aide:['biceps','fessiers','mollets','abdos'],cam:{c:[0,1.28,.12],h:2.5,l:1.9,az:214,el:4},debut:.36*D,
   etapes:[[0,'Pied','Regarde la prise, pose la pointe du pied sans bruit.',.12*D],[.24*D,'Poussée','Pousse sur les jambes, puis la main monte vers la prise suivante.',.40*D],[.5*D,'Autre pied','Bassin près du mur, bras souples.',.62*D],[.74*D,'Autre main','Les jambes montent le corps, les bras guident.',.90*D]]},f);
}
{ // SUSPENSION À LA POUTRE
  OBJ.s7_poutre=o=>{const g=new THREE.Group(),y=o.y,z=o.z;g.add(mesh(new THREE.BoxGeometry(.66,.05,.055),BLEU,0,y+.085,z+.0275),mesh(new THREE.BoxGeometry(.66,.06,.035),BLEU,0,y+.032,z+.0375),mesh(new THREE.BoxGeometry(.66,.028,.055),BLEU,0,y-.012,z+.0275));const m=BLANC.clone();m.transparent=true;const b=mesh(new THREE.BoxGeometry(1.1,.30,.05),m,0,y+.03,z+.081);g.add(b);for(const s of[-1,1])g.add(post(s*.5,0,y+.18,z+.13,NOIR,.06));g.add(mesh(new THREE.BoxGeometry(1.06,.05,.05),NOIR,0,y+.12,z+.13));return g};
  const s='f',Y=2.12,D=4,f=t=>{const u=t/D,r=Math.sin(2*Math.PI*u),p=[0,1.077+.003*r,-.02],b=sg=>({h:[sg*.215,Y-.012,.012],e:[sg*.8,-.15,-.5],t:[-sg,0,0],w:[0,1,0,1,.0],g:[-5,0]});return{p,q:qx(-1),sp:[1.5*r,0,0],hd:[-6,0,0],L:{a:5,k:24,pf:24,ab:1},R:{a:5,k:24,pf:24,ab:1},bL:b(1),bR:b(-1),c:.42}};
  geste('suspension-poutre',{nom:'Suspension à la poutre',famille:'Escalade',sexe:s,D,boucle:1,objets:{s7_poutre:{y:Y+.012,z:.022}},fort:['avant-bras'],aide:['dorsaux','trapèzes','épaules'],cam:{c:[0,1.32,.02],h:2.45,l:1.5,az:214,el:1},debut:1,
   etapes:[[0,'Prise','Quatre doigts sur la réglette, première phalange posée.',.4],[2,'Maintien','Bras tendus, épaules actives et basses, corps immobile, respire.',2.6]]},f);
}
{ // LOLOTTE, genou droit
  const s='f',D=5.2,Z=.40,zf=Z-.088,W=voie([[0,0],[.5,0],[1.5,1],[3.3,1],[4.3,0],[D,0]]),M=voie([[0,0],[1.35,0],[2.05,1],[2.85,1],[3.5,0],[D,0]]);
  const GN=voie([[0,[-.95,.3,.7]],[.5,[-.10,.05,1]],[1,[.80,-.55,.30]]]),bo=w=>s_(180*w)**2;
  const f=t=>{const w=W(t),m=M(t),q=qe(mix(4,2,w),mix(0,76,w),mix(0,-4,w)),p=[mix(.0,.03,w),mix(.80,.835,w)+.02*m+.05*bo(w),mix(Z-.31,Z-.24,w)-.13*bo(w)-.07*bo(cl(w*1.4-.4))],sp=[2,mix(0,-10,w),0],T=torse(s,p,q,sp);
    const fL=jp([.30,.195,zf],qe(-2,mix(38,34,w),0),[mix(.95,.95,w),.3,mix(.7,.75,w)]),y=mix(-34,74,w);
    const lev=mix(0,9,w),fR=jp([-.26,.232+.004*w,zf+.03*w],qe(lev,y,0),GN(w));
    const h0=[-.22,1.46,Z-.075],h1=[-.20,1.87,Z-.075],k=Math.sin(Math.PI*m),hR=mx(h0,h1,m);hR[2]-=.10*k;
    return{p,q,sp,hd:[mix(-4,-18,w),mix(0,-46,w),0],L:fL,R:fR,bL:prise(1,.33,1.60,Z-.075,{e:[mix(.75,.8,w),-.7,-.45]}),bR:prise(-1,...hR,{e:[-.7,-.6,mix(-.4,-.75,w)]}),cL:.52,cR:mix(.52,.14,ss(.1,.6,k)),B:[0,0]}};
  geste('lolotte',{nom:'Lolotte, genou vers l’intérieur',famille:'Escalade',sexe:s,D,objets:{s7_pan:{z:Z,h:2.6,prises:[[.33,1.58,'main'],[-.22,1.44,'main'],[-.20,1.85,'main'],[.30,.165,'pied',1.1],[-.26,.205,'pied',1.1]]}},fort:['dorsaux','avant-bras','fessiers'],aide:['obliques','abdos','biceps','adducteurs'],cam:{c:[0,1.10,.12],h:2.2,l:1.8,az:208,el:4},debut:2.5,
   etapes:[[0,'Départ','Face au mur, un pied et une main de chaque côté.',.3],[.5,'Pivot','Le pied droit tourne sur la pointe, le genou descend vers l’intérieur.',1.3],[1.6,'Bassin au mur','La hanche droite se tourne vers le mur et s’en rapproche.',2.0],[2.1,'Extension','La main droite va chercher loin, sans forcer sur les bras.',2.6],[3.4,'Retour','Reviens de face en contrôlant.',4.2]]},f);
}
// ===== COURSE ET MARCHE =====
// moteur de course repris du lot E2 : appuis fixes au sol, jambe libre calculée en angles
const fn=v=>typeof v==='function'?v:()=>v;
const EPX={m:.165,f:.15};
const course=o=>{const s=o.s,D=DIM[s],Lm=D.L1+D.L2,X=fn(o.X||0),Z=fn(o.Z||0),Y=fn(o.Y),psi=fn(o.psi||0),lean=fn(o.lean),R2=(t,x,z)=>{const c=c_(psi(t)),q=s_(psi(t));return[x*c+z*q,-x*q+z*c]};
  const chv=(P)=>[-D.by*c_(P)+D.bz*s_(P),D.by*s_(P)+D.bz*c_(P)]; // cheville au-dessus et derrière l'avant-pied
  // angles de la jambe pour un appui f à l'instant t, dans le repère du bassin
  const ang=(sg,t,f)=>{const[h,b]=chv(f[3]),wx=f[0]-b*s_(f[4])-X(t),wz=f[2]-b*c_(f[4])-Z(t),q=psi(t),x=wx*c_(q)-wz*s_(q)-sg*D.hx,z=wx*s_(q)+wz*c_(q),y=f[1]+h-Y(t),r=Math.hypot(x,y,z);const R=Math.min(r,Lm*.9995),k=Math.acos(cl((R*R-D.L1*D.L1-D.L2*D.L2)/(2*D.L1*D.L2),-1,1))/D2R,th=Math.atan2(z,-y)/D2R,be=Math.acos(cl((D.L1*D.L1+R*R-D.L2*D.L2)/(2*D.L1*R),-1,1))/D2R;return{r,k,th,a:th+be,x}};
  const appui=(sg,c,t)=>{const op=c[5]||{},u=cl((t-c[0])/(c[1]-c[0])),P0=op.P0??8,P1=op.P1??58,base=op.pose?P0*(1-ss(0,op.pose,t-c[0])):P0+(P1-P0)*Math.pow(u,op.n??2.6);const f=[c[2],op.y||0,c[3],base,c[4]+(op.pv||0)*ss(op.pv0??.2,1,u),0];
    const lim=op.lim??.982;if(ang(sg,t,f).r>Lm*lim){let lo=base,hi=88;for(let i=0;i<18;i++){const m=(lo+hi)/2;f[3]=m;ang(sg,t,f).r>Lm*lim?lo=m:hi=m}f[3]=hi}if(op.y)f[1]=op.y+.088*Math.max(0,s_(f[3]));return f};
  const memo=new Map();
  const vol=(sd,i)=>{const key=sd+i;if(memo.has(key))return memo.get(key);const sg=sd==='L'?1:-1,A=o.pas[sd][i],B=o.pas[sd][i+1],T0=A[1],T1=B[0],d=T1-T0,e=.004,op=B[5]||{};
    const st=(c,t)=>{const f=appui(sg,c,t),g=ang(sg,t,f);return[g.a,g.k,f[3]+g.a-g.k]};const p0=st(A,T0),p0b=st(A,T0-e),p1=st(B,T1),p1b=st(B,T1+e),m0=p0.map((v,j)=>cl((v-p0b[j])/e,-900,900)*d),m1=p1.map((v,j)=>cl((p1b[j]-v)/e,-900,900)*d);
    m0[2]=cl(m0[2],-60,60);m1[2]=cl(m1[2],-60,60);const PA=op.A??70,PK=op.K??112,W=(x,y,q)=>x+(y-x)*q;
    const f=voie(op.cles?[[0,p0],...op.cles,[1,p1]]:[[0,p0],[.147,[W(p0[0],PA,.08),W(p0[1],PK,.56),W(p0[2],2,.35)]],[.307,[W(p0[0],PA,.40),PK,4]],[.493,[W(p0[0],PA,.79),W(p0[1],PK,.92),-4]],[.667,[PA,W(p1[1],PK,.71),-6]],[.813,[W(p1[0],PA,.71),W(p1[1],PK,.33),W(p1[2],-6,.5)]],[.933,[W(p1[0],PA,.22),W(p1[1],PK,.05),W(p1[2],-6,.1)]],[1,p1]],m0,m1);
    const x0=ang(sg,T0,appui(sg,A,T0)).x,x1=ang(sg,T1,appui(sg,B,T1)).x,r={T0,d,f,x0,x1,y0:appui(sg,A,T0)[1],y1:appui(sg,B,T1)[1],c0:A[4]+(A[5]?.pv||0),c1:B[4],h:op.h??.035,ec:op.ec||0};memo.set(key,r);return r};
  const pied_=(sd,t)=>{const L=o.pas[sd],sg=sd==='L'?1:-1;let i=0;while(i<L.length-1&&t>=L[i+1][0])i++;const c=L[i];if(t<=c[1]||i===L.length-1){const f=appui(sg,c,t),g=ang(sg,t,f);return{f,a:g.a,th:g.th}}
    const v=vol(sd,i),u=(t-v.T0)/v.d,[a,k,pf]=v.f(u),q=ss(.05,.95,u),cap=mix(v.c0,v.c1,q),dx=mix(v.x0,v.x1,q)+sg*v.ec*s_(180*u),r=Math.sqrt(D.L1**2+D.L2**2+2*D.L1*D.L2*c_(k)),be=Math.acos(cl((D.L1**2+r*r-D.L2**2)/(2*D.L1*r),-1,1))/D2R,th=a-be,rp=Math.sqrt(Math.max(.01,r*r-dx*dx)),P=pf-a+k,[h,b]=chv(P);
    const[ex,ez]=R2(t,sg*D.hx+dx,rp*s_(th));let y=Y(t)-rp*c_(th)-h;const m=mix(v.y0,v.y1,ss(.2,.75,u))+v.h*ss(0,.16,u)*ss(1,.84,u),w=.012;if((y-m)/w<30)y=m+w*Math.log(1+Math.exp(Math.max((y-m)/w,-30)));const y00=v.y0,y11=v.y1;y=mix(y00,mix(y,y11,ss(.93,1,u)),ss(0,.05,u));
    return{f:[X(t)+ex+b*s_(cap),y,Z(t)+ez+b*c_(cap),P,cap,0],a,th}};
  const pre=(q,t)=>{const al=lean(t),ps=psi(t),px=X(t),pz=Z(t),L=pied_('L',t),R=pied_('R',t),am=fn(o.gain??1)(t),lead=cl((L.a-R.a)/85,-1.15,1.15)*am,ox=o.off?o.off[0](t):0,oz=o.off?o.off[1](t):0,sp=o.sp?o.sp(t):[2,0,0],bs=o.bras?.w?fn(o.bras.w)(t):0,ro=o.roulis?fn(o.roulis)(t):0;
    q.p=[px-ox,Y(t),pz-oz];const lac=o.lacet?fn(o.lacet)(t):0;q.pr=[al,ps-9*lead+lac,ro];q.sp=[sp[0],17*lead+sp[1],sp[2]];q.hd=o.hd?o.hd(t,lead):[-.62*al-2,-8*lead,0];
    for(const[S,sg,F,l]of[['L',1,L,-lead],['R',-1,R,lead]]){q['f'+S]=[F.f[0]-ox,F.f[1],F.f[2]-oz,F.f[3],F.f[4],0];const dy=cl(F.f[4]-ps,-70,70);{const kl=[s_(dy)+sg*.02,s_(F.th)*c_(dy),c_(F.th)*c_(dy)],w=R2(t,kl[0],kl[2]);q['k'+S]=[w[0],kl[1],w[1]]}
      const[L1,L2]=BR[s],sh=loc([0,0,0],al,[sg*EPX[s],SH[s][1],0]),k=s==='m'?1.06:1,a=-6+50*l-al*.55,c=92-10*l,b=a+c;let H=[sg*(EPX[s]+(s==='m'?.082:.06)-(s==='m'?.107:.085)*ss(-.2,1,l)),sh[1]-L1*c_(a)-L2*.94*c_(b),sh[2]-sg*EPX[s]*s_(8*lead)+L1*s_(a)+L2*.94*s_(b)],E=[sg*.35,-c_(a),s_(a)],T=[-sg*.2,c_(b-90),-s_(b-90)];
      if(bs>0){const B=fn(o.bras[S])(t),h=loc([0,0,0],al,B.h),e=loc([0,0,0],al,B.e),u=loc([0,0,0],al,B.t);H=mx(H,h,bs);H[0]+=sg*.055*s_(180*bs);E=mx(E,e,bs);T=mx(T,u,bs)}
      if(o.large)H[0]+=sg*o.large(t);
      const v=(w,p)=>{const r=R2(t,w[0],w[2]);return p?[px-ox+r[0],Y(t)+w[1],pz-oz+r[1]]:[r[0],w[1],r[1]]};q['h'+S]=v(H,1);q['e'+S]=v(E);q['t'+S]=v(T)}
    q.B=[ox,oz,o.sig?o.sig(t):0,0,0,0];o.fin?.(q,t)};
  return{k:[[0,{c:.4,w:[0]}],[o.D,{}]],pre:(q,t)=>pre(q,o.boucle?((t%o.D)+o.D)%o.D:Math.min(t,o.D))}};

// orteils pliés quand le talon se lève, quelle que soit la pente ou la marche : X7.O = {L,R} en degrés
OBJ.s7_orteils=()=>{const g=new THREE.Group();g.userData.maj=(p,q)=>{const O=q.X7?.O;if(O)for(const c of'LR')p.child('toe1-1.'+c,'foot.'+c,p.q['foot.'+c].clone().multiply(qx(-cl(O[c],0,62))))};return g};
const plie=q=>({L:Math.max(0,q.fL[3])*(1-ss(0,.07,q.fL[1])),R:Math.max(0,q.fR[3])*(1-ss(0,.07,q.fR[1]))});
const courir=(id,o,{T,V:v,Y,lean,av,tc,x,op,pente=0,...r})=>{const L=[],R=[];for(let n=-3;n<=4;n++){L.push([n*T,n*T+tc,x,v*n*T+av,2,op]);R.push([(n+.5)*T,(n+.5)*T+tc,-x,v*(n+.5)*T+av,-2,op])}
  const c=course({s:o.sexe,D:T,boucle:1,Z:t=>v*t,Y,lean,pas:{L,R},off:[()=>0,t=>v*t],...r}),Qi=qx(pente);
  ajoute(id,{T:[.5,1,.5,1],n:[[],[],[],[]],boucle:1,...o,objets:{...o.objets,s7_orteils:1},k:c.k,pre:(q,t)=>{c.pre(q,t);q.X7={D:v*((t%T)+T)%T,O:plie(q)};q.X7.D=v*(((t%T)+T)%T);if(pente)incline(q,Qi)}})};
{ const T=.74,v=2.75;
  courir('footing',{nom:'Footing, foulée facile',famille:'Course',sexe:'m',lent:.45,objets:{s7_route:{pas:T*v/2,w:.45}},fort:['mollets','quadriceps','fessiers'],aide:['ischios','fléchisseurs','abdos'],cam:{c:[0,.94,0],h:2.15,l:1.7,az:70,el:6},debut:.12,
   etapes:[[0,'Pose','Le pied se pose à plat, juste devant le bassin, genou souple.',.03],[.12,'Appui','Épaules relâchées, regard loin devant.',.14],[.24,'Poussée','Petite poussée de la cheville, sans forcer.',.27],[T/2,'Rythme','Pas courts et légers : tu dois pouvoir parler.',T/2+.14]]},
   {T,V:v,Y:t=>.918-.024*c_(720*(t/T-.125/T)),lean:6,av:.24,tc:.27,x:.055,op:{P0:-1,P1:52,n:2.6,A:40,K:78,h:.03},gain:.95});
}
{ const T=.62,v=3.1,pe=9;
  courir('cote-courte',{nom:'Côte courte',famille:'Course',sexe:'f',lent:.35,objets:{s7_piste:{pente:-pe,l:4.62,w:1.7}},fort:['fessiers','quadriceps','mollets'],aide:['ischios','fléchisseurs','abdos'],cam:{c:[0,.86,0],h:2.1,l:2.2,az:74,el:5},debut:.12,
   etapes:[[0,'Pose','Pose l’avant du pied sous le corps, pas courts.',.02],[.08,'Poussée','Pousse fort derrière toi, hanche ouverte.',.17],[.22,'Genou','Monte le genou et balance les bras.',.25],[T/2,'Posture','Buste légèrement penché, regard quelques mètres devant.',T/2+.1]]},
   {T,V:v,pente:-pe,Y:t=>.846-.014*c_(720*(t/T-.09/T)),lean:19,av:.13,tc:.192,x:.05,op:{P0:12,P1:60,lim:.968,n:2.2,A:72,K:98,h:.04},gain:1.2});
}
{ const T=.60,v=3.0,pe=14;
  courir('descente-trail',{nom:'Descente en trail',famille:'Trail',sexe:'m',lent:.4,objets:{s7_piste:{pente:pe,l:4.62,w:1.7}},fort:['quadriceps','mollets'],aide:['fessiers','abdos','ischios'],cam:{c:[0,.92,0],h:2.2,l:2.2,az:52,el:7},debut:.1,
   etapes:[[0,'Pose','Petits pas rapides, pied à plat sous le bassin.',.02],[.10,'Amorti','Genou fléchi, il absorbe la pente.',.12],[.21,'Relance','Allège l’appui, ne te penche pas en arrière.',.24],[T/2,'Équilibre','Bras écartés, regard quelques mètres devant.',T/2+.1]]},
   {T,V:v,pente:pe,Y:t=>.868-.022*c_(720*(t/T-.10/T)),lean:-6,av:.21,tc:.21,x:.085,op:{P0:2,P1:36,n:2.4,A:44,K:76,h:.05},gain:.55,hd:()=>[10,0,0],
    fin:(q,t)=>{const T_=torse('m',q.p,euler(...q.pr),q.sp);for(const c of'LR'){const sg=SG[c],l=cl((c==='L'?-1:1)*Math.sin(2*Math.PI*(t/T-.62)),-1,1),b=bras('m',c,T_,{U:[sg*(.75+.05*l),-.80,-.18+.32*l],F:[sg*(.45-.15*l),-.12+.12*l,.95],N:[-sg*.6,-1,.1],H:[sg*.5,-.3,-1]});q['h'+c]=b.h;q['e'+c]=b.e;q['t'+c]=b.t;q['c'+c]=[.3]}}});
}
// ----- Marche : le pied déroule du talon à la pointe, un pied reste toujours au sol -----
// g : T durée du cycle, V vitesse, ap part d'appui, za pose (avant-pied) devant le bassin, vy montée par seconde, vol : trajectoire libre [[u, dz, y, angle]…]
const LM={m:.905,f:.829};
const pasM=(s,c,p,q,u,g)=>{const sg=SG[c],m=mod1(u),dur=g.T,xx=sg*(g.x??.075),vy=g.vy||0;const sol=(m,brut)=>{let P=g.P(m),z=g.za-g.V*m*dur,y=(g.ya||0)-vy*m*dur;const mk=P=>{let b=[xx,y,z];if(P<0){b=[xx,y-.215*s_(P),z-.215*(1-c_(P))]}else if(P>0)b=[xx,y+(g.bord?0:.012*ss(10,50,P)),z];return jp(b,qe(P,sg*(g.ou??5),0),g.kn?[sg*g.kn[0],g.kn[1],g.kn[2]]:[sg*.06,.05,1])};if(brut)return mk(P);
    const H=sq(s)[c].hip.clone().applyQuaternion(q).add(V(...p)),d=P=>{const j=mk(P);return j.b.clone().sub(sq(s)[c].ball.clone().applyQuaternion(j.qf)).distanceTo(H)};if(P>=0&&d(P)>LM[s]){let a=P,b=80;for(let i=0;i<18;i++){const x=(a+b)/2;d(x)>LM[s]?a=x:b=x}P=b}else if(P<0&&d(P)>LM[s]+.004){}return mk(P)};
  if(m<=g.ap)return{j:sol(m),P:sol(m).qf,m};
  const A=sol(g.ap),B=sol(0),pA=Math.asin(cl(V(0,0,1).applyQuaternion(A.qf).y*-1,-1,1))/D2R,W=1-g.ap,K=[[g.ap,[A.b.z,A.b.y,pA]],...g.vol.map(([v,z,y,P])=>[g.ap+v*W,[z,y,P]]),[1,[B.b.z,B.b.y,g.P(0)]]],r=voie(K,[-g.V*dur,-vy*dur+(g.lev||0),g.dP??160],[-g.V*dur*.6,-vy*dur-.1,0])(m);return{j:jp([xx,r[1],r[0]],qe(r[2],sg*(g.ou??5),0),[sg*.06,.05,1]),m}};
const pendule=(s,c,T,l,o)=>{const sg=SG[c],a=o.a0+o.am*l,b=a+o.fl+o.df*l;return bras(s,c,T,{U:[sg*(o.ec??.14),-c_(a),s_(a)],F:[-sg*(o.rc??.10)*ss(-.3,1,l)+sg*.06,-c_(b),s_(b)],N:[-sg,0,.05],H:[sg*.35,-s_(20),-1]})};
const marcher=(s,t,g)=>{const u=t/g.T,co=Math.cos(2*Math.PI*u),p=[(g.dx??.025)*Math.cos(2*Math.PI*(u-g.ap/2)),g.y0-(g.dy??.016)*Math.cos(4*Math.PI*(u-(g.ap-.5)/2)),g.pz||0],q=qe(g.lean+(g.dl||0)*Math.cos(4*Math.PI*u),-(g.lac??6)*co,(g.ro??2)*Math.cos(2*Math.PI*(u-g.ap/2))),sp=[g.sp??2,(g.lac??6)*2*co,-(g.ro??2)*Math.cos(2*Math.PI*(u-g.ap/2))],T=torse(s,p,q,sp),L=pasM(s,'L',p,q,u,g),R=pasM(s,'R',p,q,u+.5,g),O={};
  for(const[c,k]of[['L',L],['R',R]]){const P=eu(k.j.qf)[0];O[c]=k.m<=g.ap?Math.max(0,P):Math.max(0,P)*(1-ss(g.ap,g.ap+.09,k.m))}
  return{p,q,sp,hd:[g.hd??-3,-(g.lac??6)*co,0],L:L.j,R:R.j,T,u,co,O}};
{ const s='f',g={T:.96,V:1.62,ap:.60,za:.445,y0:.868,lean:5,x:.05,P:voie([[0,-20],[.10,0],[.33,0],[.48,20],[.60,54]]),vol:[[.28,-.31,.075,48],[.54,.08,.045,14],[.82,.475,.07,-14]]};
  geste('marche-rapide',{nom:'Marche rapide',famille:'Marche',sexe:s,D:g.T,boucle:1,lent:.6,objets:{s7_route:{pas:g.T*g.V/3,w:.42},s7_orteils:1},fort:['mollets','fessiers','quadriceps'],aide:['ischios','fléchisseurs','abdos'],cam:{c:[0,.87,0],h:2.0,l:1.6,az:72,el:6},debut:.03,
   etapes:[[0,'Pose','Pose le talon en premier, jambe presque tendue.',.02],[.12,'Appui','Le corps passe au-dessus du pied, dos droit.',.28],[.40,'Poussée','Déroule jusqu’aux orteils et pousse derrière toi.',.53],[.60,'Bras','Coudes pliés, les bras balancent avec énergie.',.78]]},
   t=>{const m=marcher(s,t,g),o={a0:-8,am:32,fl:84,df:6};return{...m,bL:pendule(s,'L',m.T,-m.co,o),bR:pendule(s,'R',m.T,m.co,o),c:.45,X:{D:g.V*t,O:m.O}}});
}
// bâton de marche ou de ski planté au sol pendant une partie du cycle : renvoie main et pointe
const baton=({LB,Vc,uP,uF,zt0,Hy,xh,xt,lib,phi})=>{const zt=u=>zt0-Vc*(u-uP),Hz=u=>zt(u)+Math.sqrt(LB*LB-Hy(u)**2),zF=Hz(uF),an=(z,t)=>Math.asin((z-t)/LB)/D2R,lb=cyc([[uF-1,[xh,Hy(uF),zF]],...lib(zF),[uP,[xh,Hy(uP),Hz(uP)]]]),ph=cyc([[uF-1,an(zF,zt(uF))],...phi,[uP,an(Hz(uP),zt0)]]);
  return(u,c)=>{const sg=SG[c],m=mod1(u),v=m<uF-1?m+1:m;if(v>=uP&&v<=uF)return{H:[sg*xh,Hy(v),Hz(v)],T:V(sg*xt,0,zt(v))};const l=lb(m),a=ph(m);return{H:[sg*l[0],l[1],l[2]],T:V(sg*xt,l[1]-LB*c_(a),l[2]-LB*s_(a))}}};
{ const s='m',g={T:1.06,V:1.50,ap:.62,za:.44,y0:.943,lean:7,x:.065,P:voie([[0,-19],[.10,0],[.35,0],[.49,18],[.62,52]]),vol:[[.28,-.32,.075,46],[.54,.08,.045,14],[.82,.47,.07,-13]]};
  const bt=baton({LB:1.16,Vc:g.V*g.T,uP:.99,uF:1.51,zt0:.03,xh:.255,xt:.27,Hy:voie([[.99,1.10],[1.20,1.02],[1.50,.90]]),lib:z=>[[.58,[.265,.93,z-.03]],[.70,[.265,.88,-.02]],[.84,[.255,.99,.32]],[.94,[.25,1.11,.45]]],phi:[[.58,46],[.70,46],[.84,36],[.94,24]]});
  geste('marche-batons',{nom:'Marche avec bâtons',famille:'Marche',sexe:s,D:g.T,boucle:1,lent:.6,objets:{s7_route:{pas:g.T*g.V/3,w:.55},s7_orteils:1,s7_batons:{r:.022}},fort:['mollets','fessiers','triceps'],aide:['dorsaux','quadriceps','ischios','épaules'],cam:{c:[0,.92,-.05],h:2.1,l:2.0,az:64,el:7},debut:.05,
   etapes:[[0,'Pose','Talon gauche au sol, le bâton droit se plante en même temps.',.03],[.16,'Appui','Appuie sur la dragonne, le bâton reste incliné vers l’arrière.',.28],[.42,'Poussée','Pousse la main jusqu’à la hanche, déroule le pied.',.50],[.58,'Retour','La main revient devant, bras et jambe opposés.',.80]]},
   t=>{const m=marcher(s,t,g),X={T:{},D:g.V*t,O:m.O},B={};for(const c of'LR'){const{H,T}=bt(c==='L'?m.u+.5:m.u,c);X.T[c]=T;B[c]=mainB(s,c,m.T,H,T,{ec:.3})}return{...m,bL:B.L,bR:B.R,cL:.9-.4*B.L.ouv,cR:.9-.4*B.R.ouv,X}});
}
// escalier qui défile : hauteur h, giron l, nez de la marche au repos en z0, y0
OBJ.s7_marches=o=>{const g=new THREE.Group(),L=[];for(let i=-6;i<=6;i++){const m=NOIR.clone();m.transparent=true;const q=bloc(.95,o.h*2.2,o.l+.006,m,.006);g.add(q);const n=BLANC.clone();n.transparent=true;const e=mesh(new THREE.BoxGeometry(.93,.006,.03),n);e.castShadow=false;g.add(e);L.push([i,q,e,m,n])}
  g.userData.maj=(p,k)=>{const f=k.X7.E;for(const[i,q,e,m,n]of L){const y=o.y0+(i-f)*o.h,z=o.z0+(i-f)*o.l,v=1-ss(2.6,4.4,Math.abs(i-f-.3));m.opacity=n.opacity=v;q.visible=e.visible=v>.02&&y>.0;q.position.set(0,y-o.h*1.1,z+o.l/2);e.position.set(0,y+.001,z+.02)}};return g};
{ const s='f',h=.17,l=.29,T=1.24,ya=.72,za=.235,g={T,V:2*l/T,vy:2*h/T,ap:.62,za,ya,bord:1,y0:ya+.762,dy:.014,dx:.035,lean:14,lac:4,x:.075,ou:4,dP:60,P:voie([[0,2],[.10,0],[.42,0],[.52,10],[.62,34]]),vol:[[.26,-.15,ya-.075,38],[.50,-.02,ya+.115,18],[.74,.20,ya+.115,6]]};
  geste('montee-escalier',{nom:'Montée d’escalier',famille:'Marche',sexe:s,D:T,boucle:1,lent:.75,objets:{s7_marches:{h,l,y0:ya,z0:za-.19},s7_orteils:1},fort:['quadriceps','fessiers'],aide:['mollets','ischios','abdos'],cam:{c:[0,1.38,.05],h:2.45,l:2.0,az:112,el:8},debut:.30*T,
   etapes:[[0,'Pose','Pose l’avant du pied bien à plat sur la marche.',.03*T],[.14*T,'Poussée','Pousse dans la jambe avant, buste à peine penché.',.30*T],[.44*T,'Passage','L’autre genou monte et passe devant.',.46*T],[.60*T,'Relais','Laisse les bras balancer, garde un rythme régulier.',.78*T]]},
   t=>{const m=marcher(s,t,g),o={a0:-4,am:26,fl:62,df:8,ec:.2,rc:.02};return{...m,bL:pendule(s,'L',m.T,-m.co,o),bR:pendule(s,'R',m.T,m.co,o),c:.3,X:{E:2*t/T,O:m.O}}});
}
// ===== ATHLÉTISME =====
const piste_=(o,D)=>({s7_route:{pas:1.4,w:.61,f0:1.6,f1:3.2}});
// course avec un trajet libre ; fin2 reçoit la pose, l'instant et le tronc pour remplacer une jambe ou un bras
const epreuve=(id,o,r,fin2)=>{const Lx=o.sexe==='m'?1.055:.962,X0=fn(r.X||0);for(const c of'LR')for(const a of r.pas[c])if(a[0]<o.D){const lim=t=>Math.hypot(a[3]-r.Z(t),r.Y(t),(a[2]-X0(t))*.8)>Lx;let t=Math.min(a[1],o.D);while(t>a[0]+.06&&lim(t))t-=.002;if(t<Math.min(a[1],o.D)-.001)a[1]=t}// le pied quitte le sol quand la jambe est tendue
  const c=course({s:o.sexe,D:o.D,...r,fin:(q,t)=>{q.X7={D:(r.off?r.off[1](t):0),t};r.fin?.(q,t);fin2?.(q,t,torse(o.sexe,q.p,euler(...q.pr),q.sp));q.X7.O=plie(q)}});
  ajoute(id,{T:[.5,1,.5,1],n:[[],[],[],[]],...o,objets:{...o.objets,s7_orteils:1},k:c.k,pre:c.pre});return c};
const metB=(q,c,b,w=1)=>{const A={h:q['h'+c],e:q['e'+c],t:q['t'+c],w:q['w'+c],g:q['g'+c]},B=mb(A,b,w);q['h'+c]=B.h;q['e'+c]=B.e;q['t'+c]=B.t;q['w'+c]=B.w||[0,0,0,0,1];q['g'+c]=B.g||[0,0]},metJ=(q,c,J,w=1)=>{const A=jp(q['f'+c].slice(0,3),euler(...q['f'+c].slice(3)),q['k'+c]),B=mj(A,J,w);q['f'+c]=B.f;q['k'+c]=B.k};
// position calculée par intégration d'une vitesse
const integre=(vq,D,x0=0)=>{const dt=.005,n=Math.ceil(D/dt)+2,I=[x0];for(let i=1;i<=n;i++)I.push(I[i-1]+vq((i-.5)*dt)*dt);return t=>{const u=cl(t/dt,0,n-.01),i=Math.floor(u);return I[i]+(I[i+1]-I[i])*(u-i)}};
{ // GAMME GRIFFÉE
  const T=.72,v=2.1,op={P0:10,P1:46,n:2.6,h:.05,cles:[[.16,[4,62,14]],[.34,[52,112,-6]],[.50,[90,104,-12]],[.66,[88,42,-10]],[.80,[62,12,-6]],[.92,[30,10,4]]]};
  courir('griffes',{nom:'Gamme griffée',famille:'Athlétisme',sexe:'f',lent:.45,objets:{s7_route:{pas:T*v/2,w:.45}},fort:['ischios','fessiers'],aide:['fléchisseurs','mollets','quadriceps','abdos'],cam:{c:[0,.90,.08],h:2.1,l:1.75,az:78,el:5},debut:.565,
   etapes:[[0,'Appui','Le pied touche le sol sous le bassin, sur l’avant du pied.',.02],[.36,'Genou haut','Monte le genou à l’horizontale, pointe de pied relevée.',.44],[.47,'Extension','Déplie la jambe devant toi, sans pencher le buste.',.545],[.58,'Griffé','Ramène la jambe vers le sol d’un geste vif, comme pour gratter.',.66]]},
   {T,V:v,Y:t=>.886-.020*c_(720*(t/T-.10/T)),lean:3,av:.04,tc:.21,x:.06,op,gain:1.15,hd:()=>[-2,0,0]});
}
OBJ.s7_blocs=o=>{const g=new THREE.Group();g.add(mesh(new THREE.BoxGeometry(.05,.03,.95),GRIS,0,.015,-.62));for(const[s,z]of o.P){const b=bloc(.12,.03,.17,BLEU,.012);b.rotation.x=o.inc*D2R;b.position.set(s*.10,.085,z-.02);g.add(b);const t=tige(.012,GRIS);t.relie(V(s*.10,.075,z-.05),V(s*.04,.02,z-.16));g.add(t);const u=tige(.012,GRIS);u.relie(V(s*.10,.03,z+.02),V(0,.02,z+.02));g.add(u)}const l=mesh(new THREE.PlaneGeometry(1.3,.05),new THREE.MeshBasicMaterial({color:PAL.filet}),0,.003,.035);l.rotation.x=-Math.PI/2;l.castShadow=false;g.add(l);g.userData.maj=(p,q)=>{g.position.z=-q.X7.D};return g};
{ // DÉPART EN BLOCS
  const s='m',T0=2.3,zA=-.47,zR=-.76,vq=voie([[0,0],[T0,0],[T0+.10,1.0],[T0+.20,2.2],[T0+.37,3.7],[T0+.75,5.2],[T0+1.2,6.3],[T0+1.8,7.2]]),Zd=integre(vq,T0+1.8),zq=voie([[0,-.53],[.45,-.53],[1.05,-.40],[T0,-.395]]),Z=t=>t<T0?zq(t):-.395+Zd(t);
  const Y=voie([[0,.475],[.45,.475],[1.05,.945],[T0,.945],[T0+.14,.93],[T0+.37,.90],[T0+.62,.845],[T0+.86,.865],[T0+1.1,.88],[T0+1.5,.91]]),lean=voie([[0,70],[.45,70],[1.05,108],[T0,108],[T0+.12,84],[T0+.26,58],[T0+.40,50],[T0+.9,46],[T0+1.5,38]]);
  const c1=T0+.53,c2=T0+.77,c3=T0+.995,c4=T0+1.21,D=T0+1.36,AV=[.05,.10,.14,.17],zC=(t,a)=>Z(t)+a;
  const L=[[-9,T0+.37,.10,zA,2,{P0:46,P1:62,n:40,y:.0}],[c2,c2+.17,.08,zC(c2,.09),2,{P0:12,P1:60,A:74,K:100,h:.03}],[c4,c4+.16,.075,zC(c4,.15),2,{P0:12,P1:60,A:74,K:106,h:.03}],[c4+.42,c4+.6,.07,zC(c4+.4,.2),2,{A:74,K:110}]],R=[[-9,T0+.17,-.10,zR,-2,{P0:52,P1:62,n:40}],[c1,c1+.19,-.09,zC(c1,.02),-2,{P0:14,P1:62,A:80,K:92,h:.02}],[c3,c3+.165,-.075,zC(c3,.13),-2,{P0:12,P1:60,A:74,K:104,h:.03}],[c3+.42,c3+.6,-.07,zC(c3+.42,.2),-2,{A:74,K:110}]];
  const sol=c=>({h:[SG[c]*.235,.070,-.005],e:[SG[c]*.5,.15,-1],t:[-SG[c]*1,0,.12],w:[0,.0,0,-1,0],g:[4,4]});
  epreuve('depart-blocs',{nom:'Départ en blocs',famille:'Athlétisme',sexe:s,D,fondu:1,lent:.55,objets:{s7_blocs:{P:[[1,zA],[-1,zR]],inc:47},s7_route:{pas:1.4,w:.61,f0:1.6,f1:3.2}},fort:['fessiers','quadriceps','mollets'],aide:['ischios','épaules','abdos'],cam:{c:[0,.78,-.12],h:2.0,l:2.45,az:72,el:6},debut:1.6,
   etapes:[[0,'À vos marques','Mains derrière la ligne, genou arrière au sol.',.25],[.5,'Prêts','Monte le bassin un peu plus haut que les épaules, bras tendus.',1.6],[T0,'Poussée','Pousse fort dans les deux blocs, un bras part devant.',T0+.26],[T0+.40,'Mise en action','Corps incliné, pose le pied sous le bassin, puis redresse-toi peu à peu.',c1+.10]]},
   {Z,Y,lean,pas:{L,R},off:[()=>0,t=>Z(t)-zq(t<T0?t:T0)+0],gain:t=>mix(0,1.25,ss(T0+.04,T0+.25,t)),hd:(t)=>[mix(mix(-10,16,ss(.45,1.05,t)),-14,ss(T0,T0+.45,t)),0,0],sp:t=>[mix(18,4,ss(T0,T0+.3,t)),0,0]},
   (q,t)=>{for(const c of'LR'){const w=1-ss(T0+.02,T0+(c==='L'?.12:.16),t);if(w>0){const b=sol(c);metB(q,c,b,w)}q['c'+c]=[mix(.4,.25,w)]}});
}
OBJ.s7_haie=o=>{const g=new THREE.Group(),w=1.08;const b=bloc(w,.07,.018,BLANC,.006);b.position.y=o.h-.035;g.add(b,mesh(new THREE.BoxGeometry(.3,.072,.02),BLEU,0,o.h-.035,0));for(const s of[-1,1]){g.add(post(s*w*.46,0,o.h-.05,-.0,GRIS,.03),mesh(new THREE.BoxGeometry(.035,.03,.62),NOIR,s*w*.46,.015,-.29))}g.userData.maj=(p,q)=>{g.position.z=-q.X7.D};return g};
{ // PASSAGE DE HAIE : jambe d'attaque droite, jambe d'impulsion gauche
  const s='f',v=6.6,tD=.62,F=.39,tA=tD+F,G9=9.81,D=1.50,Z=t=>-1.60+v*(t-tD),y0=.945,vy=G9*F/2-.058/F;
  // haie en z = 0 ; appel vers z = -2, réception vers z = +1.2
  const Yv=voie([[0,.868],[.08,.858],[.20,.876],[.32,.858],[.44,.872],[tD-.10,.856],[tD,y0]],null,[vy]),Yw=voie([[tA,y0-.058],[tA+.06,.890],[tA+.13,.892],[tA+.23,.872],[tA+.30,.858],[D,.868]],[vy-G9*F]),Y=t=>t<tD?Yv(t):t<tA?y0+vy*(t-tD)-G9*(t-tD)**2/2:Yw(t);
  const lean=voie([[0,8],[tD-.14,9],[tD,20],[tD+.16,43],[tD+.27,42],[tA,24],[tA+.2,12],[D,9]]),op={P0:12,P1:58,A:68,K:104,h:.03};
  const L=[[.02,.15,.065,Z(.02)+.28,2,op],[tD-.115,tD,.05,Z(tD)-.36,2,{...op,P0:6}],[tA+.23,tA+.35,.065,Z(tA+.23)+.28,2,op],[D+.3,D+.4,.06,Z(D+.3)+.25,2,op]],R=[[-.22,-.09,-.065,Z(-.22)+.28,-2,op],[.26,.38,-.065,Z(.26)+.28,-2,op],[tA,tA+.10,-.05,Z(tA)+.17,-2,{...op,P0:22,cles:[[.15,[16,104,8]],[.31,[76,114,-6]],[.45,[106,88,-10]],[.57,[104,28,-8]],[.74,[84,8,0]],[.90,[40,3,16]]]}],[tA+.46,tA+.58,-.06,Z(tA+.46)+.28,-2,op]];
  // jambe d'impulsion : [flexion, écart, rotation, genou, pied, éversion]
  const tr=voie([[tD,[-34,2,0,14,40,0]],[tD+.10,[-14,24,10,78,18,10]],[tD+.19,[30,70,26,116,2,30]],[tD+.28,[64,72,26,118,0,30]],[tD+.35,[98,30,8,104,0,12]],[tD+.44,[98,8,0,92,-4,0]],[tD+.60,[52,2,0,34,-2,0]]]);
  epreuve('passage-de-haie',{nom:'Passage de haie',famille:'Athlétisme',sexe:s,D,fondu:1,lent:.32,objets:{s7_haie:{h:.76},s7_route:{pas:1.4,w:.75,f0:1.7,f1:3.4}},fort:['fléchisseurs','fessiers','adducteurs'],aide:['ischios','quadriceps','mollets','abdos'],cam:{c:[0,1.0,.05],h:2.2,l:2.6,az:62,el:7},debut:tD+.21,
   etapes:[[0,'Approche','Garde ta vitesse, bassin haut.',.2],[tD-.13,'Attaque','Impulsion loin de la haie, genou droit monté vers la haie.',tD-.01],[tD+.05,'Franchissement','La jambe avant s’allonge, le buste plonge, le bras gauche va devant.',tD+.19],[tD+.25,'Esquive','La jambe arrière passe pliée sur le côté, genou haut.',tD+.30],[tA-.02,'Reprise','Pose le pied sous le corps et repars en courant.',tA+.08]]},
   {Z,Y,lean,pas:{L,R},off:[()=>0,Z],gain:t=>1.1-.5*ss(tD-.05,tD+.05,t)*(1-ss(tA,tA+.12,t)),lacet:t=>0,hd:(t,l)=>[-lean(t)*.75,-5*l,0]},
   (q,t,T)=>{const w=ss(tD-.005,tD+.05,t)*(1-ss(tD+.46,tD+.60,t));if(w>0){const[a,ab,ro,k,pf,ev]=tr(t),J=jbe(s,'L',q.p,qe(0,q.pr[1]*.5,0),{a,ab,ro,k,pf,ev});metJ(q,'L',J,w)}
    const wb=ss(tD-.10,tD+.10,t)*(1-ss(tD+.26,tA+.10,t));if(wb>0){const l=ss(tD+.16,tA+.04,t);metB(q,'L',bras(s,'L',T,{U:[mix(.18,.75,l),mix(-.25,-.55,l),mix(1,.1,l)],F:[mix(-.05,.25,l),mix(-.05,-.7,l),mix(1,.65,l)],N:[-.3,-1,0],H:[1,-.4,0]}),wb);metB(q,'R',bras(s,'R',T,{U:[-.45,-.55,-.75],F:[-.10,-.45,.85],N:[.8,-.5,.2],H:[-.6,0,-1]}),wb)}});
}
OBJ.s7_sautoir=o=>{const g=new THREE.Group(),l=mesh(new THREE.BoxGeometry(1.22,.006,.20),BLANC,0,.003,-.07);g.add(l,mesh(new THREE.BoxGeometry(1.22,.007,.05),BLEU,0,.004,.055));const m=new THREE.MeshStandardMaterial({color:PAL.objet2,roughness:1,transparent:true,opacity:.55}),b=mesh(new THREE.BoxGeometry(2.4,.012,o.z1-o.z0),m,0,.0,(o.z0+o.z1)/2);b.castShadow=false;g.add(b);for(const s of[-1,1])g.add(mesh(new THREE.BoxGeometry(.05,.05,o.z1-o.z0+.05),NOIR,s*1.22,.025,(o.z0+o.z1)/2));g.add(mesh(new THREE.BoxGeometry(2.49,.05,.05),NOIR,0,.025,o.z0));for(let z=3;z<o.z1;z++){const q=mesh(new THREE.BoxGeometry(.12,.004,.025),NOIR,1.10,.010,z);g.add(q)}g.userData.maj=(p,q)=>{g.position.z=-q.X7.D};return g};
{ // SAUT EN LONGUEUR : appel pied gauche
  const s='m',v=6.9,G9=9.81,tP=.68,tc=.11,tD=tP+tc,F=.70,tA=tD+F,vz=6.3,vy=2.75,y0=1.035,D=tA+1.05;
  const zD=.10,Zf=t=>zD+vz*(t-tD),Za=voie([[0,zD-v*tD+.02],[tP,zD-v*tc+.02],[tD,zD]],[v],[vz]),yA=y0+vy*F-G9*F*F/2,vA=vy-G9*F,zA=Zf(tA),zP=zA+.72;
  const Zr=voie([[tA,zA],[tA+.10,zA+.38],[tA+.24,zP-.16],[tA+.42,zP-.03],[D-.1,zP-.02],[D,zP-.02]],[vz]),Yr=voie([[tA,yA],[tA+.11,yA-.22],[tA+.26,.40],[tA+.45,.44],[D-.1,.80],[D,.81]],[vA]);
  const Ya=voie([[0,.950],[.06,.935],[.17,.958],[.28,.935],[.39,.955],[.52,.895],[tP,.872],[tP+.04,.905],[tD,y0]],null,[vy]),Y=t=>t<tD?Ya(t):t<tA?y0+vy*(t-tD)-G9*(t-tD)**2/2:Yr(t),Z=t=>t<tD?Za(t):t<tA?Zf(t):Zr(t);
  const lean=voie([[0,6],[.4,4],[tP,-5],[tD,-1],[tD+.20,-9],[tD+.38,-12],[tD+.55,18],[tA,40],[tA+.2,48],[tA+.45,48],[D-.1,20],[D,19]]),op={P0:12,P1:60,A:72,K:112,h:.03};
  const L=[[.22,.345,.06,Z(.22)+.27,2,op],[tP,tD,.03,-.12,2,{...op,P0:-4,P1:62,n:1.8,A:58,K:96}],[D+3,D+4,.1,zP,4,op]],R=[[0,.125,-.06,Z(0)+.27,-2,op],[.445,.565,-.055,Z(.445)+.31,-2,{...op,P1:52}],[D+3,D+4,-.1,zP,-4,op]];L.unshift([-.24,-.10,.06,Z(0)-.24*v+.27,2,op]);
  // jambes en vol : [flexion, genou, pied]
  const aL=voie([[tD,[-32,8,46]],[tD+.16,[-26,34,34]],[tD+.34,[-10,62,28]],[tD+.48,[48,72,6]],[tD+.60,[88,34,-4]],[tA,[84,20,-6]]]),aR=voie([[tP-.13,[-30,30,46]],[tP-.07,[-12,84,24]],[tP-.01,[20,110,10]],[tP+.05,[54,106,2]],[tD,[78,96,0]],[tD+.12,[66,80,6]],[tD+.26,[6,66,22]],[tD+.36,[-8,64,28]],[tD+.48,[48,72,6]],[tD+.60,[88,34,-4]],[tA,[84,20,-6]]]);
  const bU=voie([[tD-.08,[-20,70]],[tD+.06,[70,60]],[tD+.24,[150,24]],[tD+.38,[172,12]],[tD+.52,[118,12]],[tA,[72,14]],[tA+.12,[34,24]],[tA+.3,[58,34]],[D-.1,[22,34]],[D,[21,34]]]);
  epreuve('saut-en-longueur',{nom:'Saut en longueur',famille:'Athlétisme',sexe:s,D,fondu:1,lent:.4,objets:{s7_sautoir:{z0:1.6,z1:8.2},s7_route:{pas:1.4,w:.61,f0:1.6,f1:3.2}},fort:['quadriceps','fessiers','mollets'],aide:['ischios','abdos','fléchisseurs','épaules'],cam:{c:[0,1.22,.12],h:2.95,l:2.7,az:70,el:7},debut:tD+.10,
   etapes:[[0,'Fin de course','Garde ta vitesse, bassin haut, avant-dernier appui un peu plus long.',.3],[tP,'Impulsion','Pose le pied à plat sur la planche et monte le genou libre.',tD-.01],[tD+.06,'Suspension','Buste droit, bras vers le haut, le corps s’étire.',tD+.33],[tD+.46,'Ramené','Lance les jambes et les bras devant toi.',tA-.05],[tA,'Réception','Talons d’abord, plie les genoux et passe par-dessus tes pieds.',tA+.28]]},
   {Z,Y,lean,pas:{L,R},off:[()=>0,t=>Z(t)],gain:1.1,sp:t=>[mix(2,-14,ss(tD+.05,tD+.32,t))+mix(0,30,ss(tD+.38,tA,t)),0,0],hd:t=>[-.5*lean(t)-4,0,0]},
   (q,t,T)=>{const o=t=>Z(t);const dz=Z(t),pl=c=>{const P=mix(-24,0,ss(tA+.02,tA+.11,t)),b=[SG[c]*.13,.215*Math.max(0,-s_(P)),zP-dz-.215*(1-c_(P))];return jp(b,qe(P,SG[c]*6,0),[SG[c]*.25,.3,1])};
    for(const c of'LR'){const A=(c==='L'?aL:aR)(t),w=c==='L'?ss(tD-.005,tD+.035,t):ss(tP-.135,tP-.08,t);if(w>0){const J=jbe(s,c,q.p,qe(0),{a:A[0],k:A[1],pf:A[2],ab:3,ev:3});metJ(q,c,t<tA+.05?mj(J,pl(c),ss(tA-.05,tA+.005,t)):pl(c),w)}}
    const w=ss(tD-.06,tD+.08,t);if(w>0){const[a,k]=bU(t),D_=voie([[tD,1],[tD+.2,.25],[tD+.4,0]])(t);for(const c of'LR'){const sg=SG[c],a2=a+(c==='R'?-55:0)*D_,b=a2+k;metB(q,c,bras(s,c,T,{U:[sg*.22,-c_(a2),s_(a2)],F:[sg*.10,-c_(b),s_(b)],N:[-sg,0,.05],H:[sg*.6,s_(a2-90)*.8,-c_(a2-90)*.8]}),w)}}});
}
// point donné dans le repère du haut du dos
const auDos=(T,v)=>A3(V(...v).applyQuaternion(T.q).add(T.p)),dirDos=(T,v)=>A3(V(...v).applyQuaternion(T.q));
OBJ.s7_hauteur=o=>{const g=new THREE.Group(),w=1.75;const b=cyl(.0145,w*2,BLEU);b.position.set(o.x,o.h,0);g.add(b);for(const s of[-1,1]){g.add(post(o.x+s*(w+.03),0,o.h+.25,-.02,GRIS,.04),mesh(new THREE.BoxGeometry(.07,.012,.05),NOIR,o.x+s*(w-.01),o.h-.02,0),mesh(new THREE.BoxGeometry(.3,.03,.4),NOIR,o.x+s*(w+.1),.015,-.02))}const m=bloc(3.3,o.m,1.95,COUS,.05);m.position.set(o.x,o.m/2,1.16);g.add(m);return g};
{ // SAUT EN HAUTEUR, fosbury, appel pied gauche : la barre est dans le plan z = 0
  const s='f',G9=9.81,H=1.42,tD=.95,tc=.165,tP=tD-tc,y0=.955,hA=H+.155,vy=Math.sqrt(2*G9*(hA-y0)),tA=tD+vy/G9,mat=.60,yL=.90,tL=tA+Math.sqrt(2*(hA-yL)/G9),D=tL+.95,vx=1.25,vz=2.12;
  const ps=voie([[0,22],[tP,62],[tD,70],[D,70]],[42]),vt=voie([[0,5.0],[tP-.2,5.0],[tP,4.5],[tD,2.5],[D,2.5]]),IX=integre(t=>vt(t)*s_(ps(t)),tD),IZ=integre(t=>vt(t)*c_(ps(t)),tD),XD=-.42,ZD=-.77;
  const Xf=voie([[tL,XD+vx*(tL-tD)],[tL+.3,XD+vx*(tL-tD)+.17],[D,XD+vx*(tL-tD)+.2]],[vx]),Zf=voie([[tL,ZD+vz*(tL-tD)],[tL+.28,ZD+vz*(tL-tD)+.34],[D,ZD+vz*(tL-tD)+.36]],[vz]);
  const X=t=>t<tD?IX(t)-IX(tD)+XD:t<tL?XD+vx*(t-tD):Xf(t),Z=t=>t<tD?IZ(t)-IZ(tD)+ZD:t<tL?ZD+vz*(t-tD):Zf(t);
  const Ya=voie([[0,.86],[.12,.845],[.27,.862],[.42,.842],[.55,.855],[.68,.80],[tP,.795],[tP+.06,.82],[tD,y0]],null,[vy]),Yb=voie([[tL,yL],[tL+.13,mat+.125],[tL+.4,mat+.14],[D,mat+.14]],[-Math.sqrt(2*G9*(hA-yL))]),Y=t=>t<tD?Ya(t):t<tL?y0+vy*(t-tD)-G9*(t-tD)**2/2:Yb(t);
  const lean=voie([[0,6],[tP-.1,2],[tP,-9],[tD,-3],[D,-3]]),roul=voie([[0,-11],[tP-.05,-12],[tD,-1],[D,0]]),op={P0:9,P1:58,A:62,K:98,h:.03};
  const ap=(t,av,sg,w=.05)=>{const a=ps(t);return[X(t)+av*s_(a)+sg*w*c_(a)-.0,Z(t)+av*c_(a)-sg*w*s_(a)]},at=(t0,tc_,av,sg,o={},cap)=>{const[x,z]=ap(t0,av,sg);return[t0,t0+tc_,x,z,cap??ps(t0),{...op,...o}]};
  const FX=XD-.10,FZ=ZD-.02,L=[at(-.07,.15,.22,1),at(.37,.15,.27,1),[tP,tD,FX,FZ,58,{...op,P0:-6,P1:60,n:1.6,A:46,K:84}],[D+5,D+6,FX,FZ,58,op]],R=[at(-.29,.15,.2,-1),at(.15,.15,.25,-1),at(.575,.165,.30,-1,{P1:48,A:50,h:.02}),[D+5,D+6,0,0,58,op]];
  const q0=qe(-3,70,-1),qa=qe(-34,112,2),q1=qe(-80,166,0),q2=qe(-104,180,0),q3=qe(-128,180,0),q4=qe(-94,180,0),Kq=[[tD,q0],[tD+.14,qa],[tA-.03,q1],[tA+.16,q2],[tL,q3],[tL+.32,q4],[D,q4]],Qv=t=>{let i=0;while(i<Kq.length-2&&t>Kq[i+1][0])i++;const u=cl((t-Kq[i][0])/(Kq[i+1][0]-Kq[i][0]));return Kq[i][1].clone().slerp(Kq[i+1][1],i===5?u*(2-u):u)},Qd=t=>{const q=new THREE.Quaternion(0,0,0,0);const n=9;let r=null;for(let i=0;i<n;i++){const x=Qv(Math.max(tD,t+(i/(n-1)-.5)*.09));r=r?r.slerp(x,1/(i+1)):x}return r};
  // [flexion, genou, pied, écart]
  const jL=voie([[tD,[-26,6,50,2]],[tD+.12,[-18,40,40,6]],[tA-.02,[-24,84,30,12]],[tA+.13,[4,80,24,12]],[tA+.25,[66,34,14,10]],[tL,[82,22,10,10]],[tL+.16,[70,34,16,10]],[tL+.42,[22,48,34,8]],[D,[16,42,34,8]]]),jR=voie([[tP-.03,[-22,40,44,2]],[tP+.05,[14,108,16,2]],[tD-.03,[76,108,0,0]],[tD+.02,[84,98,0,0]],[tD+.14,[46,84,16,8]],[tA-.02,[-20,82,30,14]],[tA+.13,[4,80,24,14]],[tA+.25,[66,30,14,12]],[tL,[82,18,10,12]],[tL+.16,[70,34,16,12]],[tL+.42,[22,52,34,10]],[D,[16,46,34,10]]]);
  const sp=voie([[tD-.05,2],[tD+.12,-14],[tA,-40],[tA+.14,-34],[tA+.26,12],[tL,34],[tL+.2,14],[D,2]]),hd=voie([[tD-.05,-6],[tA-.05,-16],[tA+.12,-20],[tL,28],[tL+.3,10],[D,6]]);
  epreuve('saut-en-hauteur',{nom:'Saut en hauteur, fosbury',famille:'Athlétisme',sexe:s,D,fondu:1,lent:.38,objets:{s7_hauteur:{h:H,m:mat,x:.25}},fort:['quadriceps','mollets','fessiers'],aide:['lombaires','ischios','fléchisseurs','abdos'],cam:{c:[-.30,1.12,-.35],h:2.75,l:3.5,az:118,el:8,suit:[XD,1,ZD],fs:[.75,.0,.75]},debut:tA,
   etapes:[[0,'Courbe','Cours en courbe, corps penché vers l’intérieur.',.3],[tP-.04,'Appel','Pied gauche, le plus loin de la barre. Monte le genou droit et les bras.',tD-.01],[tD+.08,'Rotation','Le dos se tourne vers la barre pendant la montée.',tD+.2],[tA-.08,'Franchissement','Bassin haut, dos creusé, les talons sous les fesses.',tA],[tA+.17,'Réception','Relève les jambes et retombe sur le haut du dos.',tL]]},
   {X,Z,Y,psi:t=>t<tD?ps(t):70,lean,roulis:roul,pas:{L,R},off:[()=>0,()=>0],gain:1.05,sp:()=>[0,0,0],hd:(t,l)=>[-4,-8*l+mix(0,-10,ss(.5,tD,t)),0]},
   (q,t,T0)=>{q.sp=[t<tD-.05?2:sp(t),q.sp[1]*(1-ss(tP,tD,t)),0];if(t>=tD){q.pr=eu(Qd(t));}const Q0=euler(...q.pr);if(t>tD-.05)q.hd=[hd(t),mix(q.hd[1],0,ss(tD-.05,tD+.05,t)),0];const T=torse(s,q.p,Q0,q.sp);
    for(const c of'LR'){const A=(c==='L'?jL:jR)(t),w=c==='L'?ss(tD-.004,tD+.035,t):ss(tP-.05,tP+.0,t);if(w>0)metJ(q,c,jbe(s,c,q.p,t<tD?qe(0,ps(t),0):Q0.clone().multiply(qx(t<tD+.05?3:0)),{a:A[0],k:A[1],pf:A[2],ab:A[3],ro:0,ev:4}),w)}
    const w=ss(tP-.20,tP+.06,t);if(w>0){const up=ss(tP-.05,tD+.07,t),bas=ss(tD+.06,tA-.02,t),re=ss(tL-.10,tL+.12,t);for(const c of'LR'){const sg=SG[c],U=[sg*mix(mix(.35,.24,up),mix(.45,.95,re),bas),mix(mix(-.75,.55,up),-1,bas)*mix(1,.75,re),mix(mix(-.45,.75,up),mix(.10,-.22,re),bas)],F=[sg*mix(mix(.12,-.10,up),mix(.25,.95,re),bas),mix(mix(-.55,1,up),-1,bas)*mix(1,.75,re),mix(mix(.85,.45,up),mix(.18,-.16,re),bas)];metB(q,c,bras(s,c,T,{C:1,U,F,N:[-sg*mix(1,.6,bas),0,mix(.1,-.8,bas*re)],H:[sg*.8,.0,-.6]}),w)}}});
}
// ---------- LANCERS : droitier, vers +z ----------
// X7.K = [position, direction] de l'engin
OBJ.s7_engin=o=>{const g=new THREE.Group();let m;if(o.type==='poids')m=mesh(new THREE.SphereGeometry(.055,36,24),BLEU);else if(o.type==='disque')m=tour([[0,-.021],[.03,-.021],[.095,-.007],[.105,-.004],[.105,.004],[.095,.007],[.03,.021],[0,.021]],BLEU,48);else{m=new THREE.Group();const c=tour([[0,-1.18],[.004,-1.1],[.011,-.5],[.0135,-.05],[.0135,.5],[.010,.95],[.0065,1.10],[0,1.22]],GRIS,20);const p=tour([[.0137,-.09],[.0165,-.08],[.0165,.08],[.0137,.09]],BLEU,20);m.add(c,p)}g.add(m);
  if(o.cercle){const c=mesh(new THREE.TorusGeometry(o.cercle,.02,8,90),BLANC,0,.004,o.cz||0);c.rotation.x=Math.PI/2;g.add(c);if(o.butoir){const b=mesh(new THREE.TorusGeometry(o.cercle+.05,.05,10,40,1.1),BLANC,0,.05,o.cz||0);b.rotation.x=Math.PI/2;b.rotation.z=Math.PI/2-.55;g.add(b)}}if(o.ligne!=null){const l=mesh(new THREE.PlaneGeometry(3,.06),new THREE.MeshBasicMaterial({color:PAL.filet}),0,.003,o.ligne);l.rotation.x=-Math.PI/2;l.castShadow=false;g.add(l)}
  g.userData.maj=(p,q)=>{const[P,d,vis]=q.X7.K;m.visible=vis!==0;m.position.copy(P);m.quaternion.setFromUnitVectors(V(0,1,0),d)};return g};
// main ouverte qui porte un engin : direction des doigts et de la paume
const paume=(s,c,T,b)=>{const F=avb(s,c,T,b.h,b.e,b.g).F,t=nv(b.t);F.addScaledVector(t,-F.dot(t)).normalize();const N=F.clone().cross(t).multiplyScalar(SG[c]),w=(b.w?.[0]||0)*D2R;return{F:F.clone().multiplyScalar(Math.cos(w)).addScaledVector(N,Math.sin(w)),N:N.clone().multiplyScalar(Math.cos(w)).addScaledVector(F,-Math.sin(w))}};
const vol=(P,v,t)=>P.clone().add(v.clone().multiplyScalar(t)).add(V(0,-4.905*t*t,0)); // parabole
// pied posé : [x,z], ouverture, talon levé
const pose_=(x,z,ou,tal,k)=>jp([x,0,z],qe(tal,ou,0),A3(V(0,.02,1).applyQuaternion(qy(k??ou))));
{ // LANCER DU POIDS sans élan
  const s='m',T0=1.0,tR=T0+.50,D=tR+1.25,vv=V(0,Math.sin(38*D2R),Math.cos(38*D2R)).multiplyScalar(8.5);
  const by=voie([[0,-112],[T0,-116],[T0+.20,-74],[T0+.36,-24],[tR,2],[tR+.35,20],[D,16]]),tw=voie([[0,-34],[T0,-38],[T0+.20,-44],[T0+.36,-32],[tR,4],[tR+.35,14],[D,8]]),ar=voie([[0,20],[T0,23],[T0+.2,18],[T0+.36,11],[tR,1],[tR+.35,-13],[D,-7]]),co=voie([[0,2],[T0+.2,2],[tR,-8],[tR+.4,-3],[D,-2]]),fl=voie([[0,16],[T0,18],[T0+.25,4],[tR,-8],[tR+.35,8],[D,4]]);
  const P=voie([[0,[.03,.815,-.18]],[T0,[.03,.785,-.20]],[T0+.20,[.03,.835,-.07]],[T0+.36,[.05,.91,.08]],[tR,[.06,.968,.17]],[tR+.35,[.07,.950,.23]],[D,[.07,.945,.19]]]);
  const rR=voie([[0,[-128,2]],[T0,[-128,6]],[T0+.2,[-82,26]],[T0+.36,[-38,46]],[tR,[-14,60]],[tR+.35,[2,64]],[D,[0,58]]]),rL=voie([[0,-52],[T0,-52],[T0+.36,-34],[tR,-24],[D,-22]]);
  const u_=voie([[T0+.24,0],[tR,1]],[0],[7.2]),ap=voie([[tR,0],[tR+.16,.55],[tR+.45,1],[D,1]],[2.5]);
  const bG=voie([[0,[.35,-.42,.85,.05,-.30,.95]],[T0,[.35,-.35,.88,.05,-.20,.97]],[T0+.2,[.78,-.05,.62,.55,.10,.82]],[T0+.36,[.95,-.10,.10,.60,.15,.75]],[tR,[.62,-.75,-.20,-.15,.25,.95]],[tR+.4,[.45,-.88,-.25,.10,-.10,.98]],[D,[.32,-.94,-.12,.02,-.35,.92]]]);
  const etat=t=>{const q=qx(-ar(t)).multiply(qz(co(t))).multiply(qy(by(t))),p=P(t),sp=[fl(t),tw(t),0];return{p,q,sp,T:torse(s,p,q,sp)}};
  const E=etat(tR),dir=V(.03,.64,.77).normalize(),bE=bras(s,'R',E.T,{U:A3(dir),F:A3(dir),N:[0,-.77,.64],H:[-1,.2,-.2],w:-42,g:[4,8]}),loc_=v=>A3(V(...v).sub(E.T.p).applyQuaternion(E.T.q.clone().invert())),lE=loc_(bE.h),l0=[-.125,.195,.105];
  const centre=(T,b)=>{const{N,F}=paume(s,'R',T,b);return V(...b.h).addScaledVector(N,.028).addScaledVector(F,.015)};
  const PR=centre(E.T,bE);
  geste('lancer-de-poids',{nom:'Lancer du poids, sans élan',famille:'Athlétisme',sexe:s,D,fondu:1,lent:.45,objets:{s7_engin:{type:'poids',cercle:1.0675,cz:-.42,butoir:1},s7_orteils:1},fort:['quadriceps','triceps','épaules'],aide:['pectoraux','obliques','fessiers','abdos'],cam:{c:[0,1.02,.05],h:2.45,l:2.5,az:-52,el:8},debut:.5,
   etapes:[[0,'Placement','Dos au secteur, poids du corps sur la jambe droite fléchie.',.5],[T0,'Jambes','Pousse et tourne le pied, le genou puis la hanche droite.',T0+.24],[T0+.28,'Bras','Garde le coude haut et pousse le poids loin du cou.',T0+.42],[tR-.03,'Lâcher','Jambe gauche tendue, bras tendu vers le haut et l’avant.',tR]]},t=>{
    const{p,q,sp,T}=etat(t),[a,b]=rR(t),u=t<tR?u_(t):1,g=ap(t);let h=auDos(T,add(l0,add(lE,l0,-1),u)),R={h,e:dirDos(T,mx([-.9,-.35,-.25],[-1,.35,-.2],u)),t:A3(nv(dirDos(T,[.62,-.78,0])).lerp(nv(bE.t),u)),w:[-42,0,0,0,1],g:[4*u,8*u]};
    if(t>tR){const f=voie([[tR,[...A3(dir.clone().applyQuaternion(E.T.q.clone().invert())),...A3(dir.clone().applyQuaternion(E.T.q.clone().invert())),0,-.77,.64,-42]],[tR+.14,[.12,.42,.92,.2,.38,.92,0,-.8,.5,14]],[tR+.38,[.05,-.60,.80,.30,-.62,.75,.2,-.7,-.6,8]],[D,[-.22,-.93,.22,.10,-.72,.66,.75,-.2,-.3,2]]])(t);R=bras(s,'R',T,{C:1,U:f.slice(0,3),F:f.slice(3,6),N:f.slice(6,9),H:[-1,-.1,-.3],w:f[9],g:[4,8]})}
    const l=bG(t),K=t<=tR?[centre(T,R),V(0,1,0)]:[vol(PR,vv,t-tR),V(0,1,0)],yc=by(t)+tw(t);
    return{p,q,sp,hd:[mix(-2,-20,ss(T0+.2,tR,t))+6*g,mix(0,cl(-yc,-30,30),ss(T0,tR,t)),mix(-8,0,u)],R:pose_(-.03,-.46+.25*ss(T0+.24,tR+.12,t),a,b),L:pose_(.17,.36,rL(t),0),bR:R,bL:bras(s,'L',T,{C:1,U:l.slice(0,3),F:l.slice(3),N:[-.8,-.45,.1],H:[1,-.2,-.5]}),cR:mix(.16,.22,u),cL:.35,X:{K,t}}});
}
{ // LANCER DU DISQUE sans élan
  const s='f',T0=1.0,tR=T0+.50,D=tR+1.25,el=34,vv=V(0,Math.sin(el*D2R),Math.cos(el*D2R)).multiplyScalar(11);
  const by=voie([[0,-88],[T0-.35,-100],[T0,-108],[T0+.18,-72],[T0+.34,-22],[tR,4],[tR+.4,34],[D,30]]),tw=voie([[0,-20],[T0-.35,-46],[T0,-52],[T0+.18,-58],[T0+.34,-46],[tR,-8],[tR+.4,18],[D,10]]),ar=voie([[0,6],[T0,12],[T0+.2,13],[tR,4],[tR+.4,-8],[D,-4]]),co=voie([[0,0],[T0+.2,0],[tR,-6],[D,-2]]),fl=voie([[0,8],[T0,12],[T0+.3,2],[tR,-8],[tR+.4,6],[D,4]]);
  const P=voie([[0,[.02,.79,-.10]],[T0,[.02,.735,-.20]],[T0+.18,[.02,.755,-.08]],[T0+.34,[.05,.815,.06]],[tR,[.06,.872,.15]],[tR+.4,[.07,.865,.20]],[D,[.07,.865,.17]]]);
  const rR=voie([[0,[-108,2]],[T0,[-112,6]],[T0+.18,[-76,28]],[T0+.34,[-34,46]],[tR,[-10,58]],[tR+.4,[14,62]],[D,[12,58]]]),rL=voie([[0,-46],[T0,-50],[T0+.34,-32],[tR,-18],[D,-8]]);
  // bras droit dans le repère du dos : direction, puis côté paume
  const bD=voie([[0,[-.80,-.42,.30]],[T0-.35,[-.90,-.16,-.22]],[T0,[-.86,-.10,-.42]],[T0+.18,[-.84,-.32,-.44]],[T0+.34,[-.90,-.24,-.32]],[tR,[-.99,.06,-.02]],[tR+.12,[-.72,.30,.62]],[tR+.30,[.10,.30,.95]],[tR+.6,[.40,-.35,.86]],[D,[.05,-.75,.66]]],null,null),pal=voie([[0,[.25,-.9,.1]],[T0,[-.1,-1,.1]],[T0+.34,[0,-1,.12]],[tR,[0,-1,.10]],[tR+.30,[-.2,-1,-.2]],[D,[.7,-.5,-.3]]]),pli=voie([[0,.05],[tR+.1,.03],[tR+.35,.35],[D,.30]]);
  const bG=voie([[0,[.70,-.55,.45,.35,-.35,.88]],[T0,[.72,-.18,.68,.20,-.05,.98]],[T0+.18,[.88,.02,.48,.70,.10,.72]],[T0+.34,[.98,-.05,.10,.72,.05,.68]],[tR,[.72,-.62,-.25,.05,-.05,1]],[tR+.4,[.60,-.70,-.38,.15,-.35,.92]],[D,[.42,-.88,-.16,.1,-.45,.88]]]);
  const etat=t=>{const q=qx(-ar(t)).multiply(qz(co(t))).multiply(qy(by(t))),p=P(t),sp=[fl(t),tw(t),0],T=torse(s,p,q,sp),U=bD(t),k=pli(t);return{p,q,sp,T,b:bras(s,'R',T,{C:1,U,F:add(U,[.5,.1,.55],k),N:pal(t),H:[-.2,-1,-.3],g:[0,0]})}};
  const disque=e=>{const{N,F}=paume(s,'R',e.T,e.b);return[V(...e.b.h).addScaledVector(F,.020).addScaledVector(N,.006),N.multiplyScalar(-1)]},E=disque(etat(tR));
  geste('lancer-de-disque',{nom:'Lancer du disque, sans élan',famille:'Athlétisme',sexe:s,D,fondu:1,lent:.42,objets:{s7_engin:{type:'disque',cercle:1.25,cz:-.62},s7_orteils:1},fort:['pectoraux','obliques','fessiers'],aide:['quadriceps','épaules','abdos','adducteurs'],cam:{c:[-.1,.96,.05],h:2.4,l:2.9,az:-48,el:10},debut:T0,
   etapes:[[0,'Armé','Tourne le buste vers l’arrière, bras long, paume vers le bas.',T0],[T0,'Jambes','La hanche droite tourne d’abord, le bras reste derrière.',T0+.22],[T0+.28,'Fouetté','Jambe gauche solide, la poitrine tire le bras.',T0+.40],[tR-.03,'Lâcher','Lâche à hauteur d’épaule, le disque part par l’index.',tR]]},t=>{
    const e=etat(t),[a,b]=rR(t),l=bG(t),yc=by(t)+tw(t),K=t<=tR?disque(e):[vol(E[0],vv,t-tR),E[1]];
    return{p:e.p,q:e.q,sp:e.sp,hd:[mix(0,-12,ss(T0,tR,t)),cl(-yc*.35,-6,34),0],R:pose_(-.04,-.44+.24*ss(T0+.24,tR+.12,t),a,b),L:pose_(.16,.36,rL(t),0),bR:e.b,bL:bras(s,'L',e.T,{C:1,U:l.slice(0,3),F:l.slice(3),N:[-.6,-.7,.1],H:[1,-.2,-.5]}),cR:mix(.14,.3,ss(tR,tR+.3,t)),cL:.3,X:{K,t}}});
}
{ // LANCER DU JAVELOT, trois derniers appuis
  const s='m',tD=.64,tB=.835,tR=tB+.125,D=2.25,vq=voie([[0,4.7],[.40,4.8],[tD,4.5],[tB,3.9],[tR,2.5],[tR+.30,1.5],[tR+.62,.35],[tR+.85,0],[D,0]]),Zi=integre(vq,D),Z=t=>Zi(t)-Zi(tD);
  const zR=.10,zL=Z(tB)+.585,zF=Z(D)+.17,Y=voie([[0,.915],[.10,.90],[.24,.925],[.34,.90],[.44,.925],[.55,.955],[tD,.90],[tD+.10,.850],[tB,.856],[tR,.925],[tR+.18,.93],[tR+.42,.85],[tR+.62,.83],[D,.845]]);
  const psi=voie([[0,-42],[.40,-46],[tD,-46],[tB,-26],[tR,2],[tR+.35,14],[D,8]]),lean=voie([[0,0],[.4,-6],[tD,-13],[tB,-15],[tR,-2],[tR+.30,24],[tR+.62,28],[D,14]]);
  const tw=voie([[0,-46],[.5,-50],[tD+.05,-54],[tB,-50],[tB+.07,-30],[tR,4],[tR+.25,16],[D,8]]),fl=voie([[0,0],[tB,-8],[tB+.07,-20],[tR,-10],[tR+.3,18],[D,10]]);
  const op={P0:8,P1:58,A:58,K:86,h:.03};
  const L=[[-.42,-.27,.05,Z(-.27)+.05,-18,op],[.27,.42,.05,Z(.27)+.30,-18,op],[tB,D+1,.12,zL,-10,{P0:-6,P1:-6,pose:0,lim:.992,cles:[[.18,[-10,62,34]],[.38,[30,74,8]],[.62,[60,44,-8]],[.80,[50,26,-14]],[.92,[38,22,-12]]]}]],R=[[-.05,.12,-.05,Z(-.05)+.28,-40,op],[tD,tR-.01,-.07,zR,-48,{P0:4,P1:62,pv:36,n:1.7,A:52,K:92,h:.04,cles:[[.18,[-6,70,24]],[.42,[46,96,0]],[.68,[58,58,-6]],[.88,[34,26,4]]]}],[tR+.42,D+1,-.10,zF,-6,{P0:0,P1:0,A:56,K:86}]];
  // bras lanceur : bras (repère du dos), avant-bras et paume (repère du terrain)
  const bR=voie([[0,[-.97,.04,.22, -.10,.02,-1, 0,1,0]],[tD,[-.97,.08,.20, -.08,.04,-1, 0,1,0]],[tB-.02,[-.97,.12,.12, -.10,.02,-1, 0,1,.0]],[tB+.045,[-.90,.36,.22, -.16,.42,-.90, 0,.9,.42]],[tB+.085,[-.70,.62,.36, -.14,.90,-.42, 0,.42,.9]],[tR,[-.44,.80,.42, .02,.90,.42, 0,-.42,.9]],[tR+.11,[-.34,.22,.90, .20,.22,.95, 0,-1,.15]],[tR+.36,[.10,-.45,.88, .45,-.75,.45, .1,-.5,-.85]],[tR+.75,[-.02,-.88,.46, .35,-.70,.60, .4,-.4,-.7]],[D,[-.16,-.96,.22, .10,-.70,.70, .8,-.1,-.2]]]);
  const bG=voie([[0,[.80,-.22,.58,.05,-.02,1]],[tD,[.86,-.02,.52,.30,.05,.95]],[tB-.03,[.97,.05,.25,.72,.10,.65]],[tB+.06,[.86,-.35,.05,.20,.05,.95]],[tR,[.62,-.78,-.20,-.20,.05,.98]],[tR+.35,[.62,-.68,-.45,.25,-.40,.88]],[D,[.40,-.90,-.10,.12,-.42,.90]]]);
  const ang=voie([[0,27],[tB,30],[tR,34]]),axe=t=>V(0,Math.sin(ang(t)*D2R),Math.cos(ang(t)*D2R));
  let KR=null;const lanc=(T,t)=>{const v=bR(t);return bras(s,'R',T,{U:dirDos(T,v.slice(0,3)),F:v.slice(3,6),N:v.slice(6),H:dirDos(T,[-.6,.5,-.3])})};
  const buste=(q,t)=>{const ro=0;q.pr=eu(qx(lean(t)).multiply(qy(psi(t))));q.sp=[fl(t),tw(t),0];return torse(s,q.p,euler(...q.pr),q.sp)};
  epreuve('lancer-de-javelot',{nom:'Lancer du javelot, derniers appuis',famille:'Athlétisme',sexe:s,D,fondu:1,lent:.32,objets:{s7_engin:{type:'javelot'}},fort:['épaules','dorsaux','obliques'],aide:['quadriceps','fessiers','pectoraux','triceps','abdos'],cam:{c:[0,1.2,.0],h:2.7,l:3.9,az:-66,el:6,suit:[0,1,0],fs:[0,0,.92]},debut:tD+.03,
   etapes:[[0,'Course de profil','Bras lanceur tendu derrière, pointe à hauteur des yeux.',.12],[.42,'Pas croisé','La jambe droite passe devant, le buste reste en arrière.',tD],[tB-.03,'Blocage','Plante la jambe gauche tendue. Les hanches tournent.',tB+.03],[tB+.06,'Lâcher','Le coude passe haut près de la tête, puis la main fouette.',tR],[tR+.22,'Freinage','Rattrape-toi sur le pied droit.',tR+.62]]},
   {Z,Y,psi,lean:t=>lean(t),pas:{L,R},off:[()=>0,()=>0],gain:.3},
   (q,t)=>{const T=buste(q,t),yc=psi(t)+tw(t),l=bG(t);q.hd=[-lean(t)*.5+mix(0,-6,ss(tB,tR,t)),cl(-yc*.72,-12,66),0];metB(q,'R',lanc(T,t));metB(q,'L',bras(s,'L',T,{C:1,U:l.slice(0,3),F:l.slice(3),N:[-.5,-.8,.1],H:[1,-.2,-.5]}));
    if(!KR){const r={p:[0,Y(tR),Z(tR)]},TR=buste(r,tR);KR=V(...lanc(TR,tR).h)}
    q.cR=[mix(.30,.2,ss(tR-.02,tR+.1,t))];q.cL=[.3];const vv=axe(tR).multiplyScalar(15);q.X7.K=t<=tR?[V(...q.hR),axe(t)]:[vol(KR,vv,t-tR),axe(tR)]});
}
}
