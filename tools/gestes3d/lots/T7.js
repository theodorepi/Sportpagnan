// ---------- LOT T7 : natation, vélo, VTT, ski, escalade, trail, athlétisme, suite ----------
{
// Outils et matériel repris du lot S7 (préfixe t7_)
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
OBJ.t7_eau=(o={})=>{const g=new THREE.Group(),y=o.y||WY,L=o.l||4.6,W=o.w||2.1,z=o.z||0;const b=new THREE.Mesh(new THREE.BoxGeometry(W,y-.01,L),eauM(.15));b.position.set(0,y/2,z);const s=new THREE.Mesh(new THREE.PlaneGeometry(W,L),eauM(.20));s.rotation.x=-Math.PI/2;s.position.set(0,y,z);b.renderOrder=3;s.renderOrder=4;g.add(b,s);
  const F=[],n=Math.floor(L/.18);if(!o.nu)for(const x of[-1,1])for(let i=0;i<n;i++){const m=(i%8<4?BLANC:BLEU).clone();m.transparent=true;const c=cyl(.038,.13,m,'z',20);c.castShadow=false;g.add(c);F.push([c,x*(W/2-.10),i*.18,m])}
  const nu=piedsNus(g);g.userData.maj=(p,q,an)=>{nu(p);const D=n*.18;for(const[c,x,u,m]of F){const v=(((u-q.B[0])%D)+D)%D-D/2;c.position.set(x,y,z+v);m.opacity=(1-ss(D/2-.45,D/2-.02,Math.abs(v)))*(1-ss(.25,.6,Math.sin(an*D2R)*Math.sign(x)));c.visible=m.opacity>.02}};return g};
const V1=[0,0,1];
// bras de nage : clés [u, U, F, N, H], en repère bassin : x vers l'extérieur, y haut, z avant. lat = signe de l'extérieur pour ce bras
const nageBras=K=>{const f=cyc(K.map(([u,U,F,N,H,w])=>[u,[...uni(U),...uni(F),...N,...(H||[.4,1,0]),w||0]]));return(u,lat)=>{const v=f(u),x=i=>[v[i]*lat,v[i+1],v[i+2]];return{U:x(0),F:x(3),N:x(6),H:x(9),w:v[12]}}};
// battement : ph en tours, renvoie les angles de jambe ; dos = nage sur le dos (même angles dans le repère du corps)
const battement=(ph,A=8.5,K=24)=>{const x=2*Math.PI*ph,s=Math.sin(x),c=Math.max(0,Math.cos(x+.95));return{a:5+A*s,k:3+K*Math.pow(c,1.4),pf:50+8*Math.sin(x-1.2),ab:1.5,ro:-6,ev:-8}};
const CAMN=(o={})=>({c:[0,.90,.12],h:1.55,l:2.75,az:62,el:13,...o});
const ACR=nageBras([[0,[.10,.10,1],[-.02,-.24,1],[0,-1,-.1]],[.11,[.04,-.06,1],[.0,-.10,1],[0,-1,-.1]],[.22,[.10,-.10,1],[-.02,-.42,.9],[0,-1,-.5]],[.33,[.34,-.22,.88],[-.12,-1,.32],[0,-.3,-1]],[.43,[.55,-.55,.35],[-.42,-.95,-.05],[0,0,-1]],[.53,[.36,-.52,-.5],[-.22,-.78,-.55],[-.1,.4,-1]],[.61,[.20,-.16,-1],[.0,-.32,-1],[-.5,.6,-.3]],[.68,[.36,.40,-.85],[.10,-.30,-1],[-1,.2,-.2]],[.78,[.62,.75,-.28],[.15,-.85,-.05],[-.5,-.1,-1]],[.88,[.48,.62,.55],[.02,-.62,.72],[-.2,-.6,-.8]],[.95,[.24,.30,.95],[-.03,-.36,1],[0,-1,-.3]]]);
  OBJ.t7_planche=()=>{const g=new THREE.Group(),b=bloc(.29,.035,.44,COUS,.09);g.add(b);g.userData.maj=p=>g.position.set(0,WY+.012,(p.mainL.z+p.mainR.z)/2+.02);return g};
// coup de pieds joints : v en tours, 0 = fin de la frappe vers le bas
const dauphin=(K=1)=>cyc([[0,[4+17*K,5,54]],[.16,[4+6*K,4,50]],[.36,[4-10*K,5,46]],[.56,[4-8*K,4+20*K,52]],[.74,[4+4*K,4+40*K,58]],[.88,[4+13*K,4+28*K,60]]]),DJ=dauphin(1),jo=(v,D=DJ)=>{const[a,k,pf]=D(v);return{a,k,pf,ab:1.5,ro:-5,ev:-8}};
// bras de coulée : tendus dans l'axe du corps, une main sur l'autre
const fuse=(c,g=0)=>({C:1,U:[-SG[c]*.13,1,c==='L'?-.02:.03],F:[-SG[c]*.36,1,c==='L'?-.01:.055],N:[-SG[c]*.12,0,1],H:[SG[c],0,-.35],g:[10,0]});
OBJ.t7_bord=o=>{const g=new THREE.Group(),b=mesh(new THREE.BoxGeometry(2.1,o.h,.10),BLANC,0,o.h/2,o.z-.05);g.add(b);return g};
// ===== VÉLO =====
const VL={bb:[.275,0],r:.172,ar:[.34,-.41],av:[.34,.585],R:.335};
// vélo de route. B[0] = angle de la manivelle gauche (0 = haut), B[1] = angle des roues, B[2] = inclinaison
OBJ.t7_velo=o=>{const g=new THREE.Group(),[by]=VL.bb,T=(r,m,A,B)=>{const t=tige(r,m,16);t.relie(V(...A),V(...B));g.add(t);return t},ST=[0,o.selle-.10,o.sz+.035],TT=[0,.80,-.155],HT=[0,.86,.405],HB=[0,.70,.450];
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
OBJ.t7_route=o=>{const g=new THREE.Group(),L=[];for(let i=-6;i<=6;i++)for(const s of o.cotes||[-1,1]){const m=mesh(new THREE.PlaneGeometry(.045,o.pas*.5),new THREE.MeshBasicMaterial({color:PAL.filet,transparent:true}),s*(o.w||.42),.003,0);m.rotation.x=-Math.PI/2;m.castShadow=m.receiveShadow=false;g.add(m);L.push([i,m])}
  g.userData.maj=(p,q)=>{for(const[i,m]of L){m.position.z=i*o.pas-((q.X7?.D??q.B[3])%o.pas);m.material.opacity=.7*(1-ss(o.f0||1.2,o.f1||2.6,Math.abs(m.position.z)))}};return g};
const pedale=(th,s,til)=>{const sg=SG[s],a=(th+(s==='L'?0:180))*D2R,P=14+8*Math.cos(a-270*D2R),Z=qz(til),up=.021;// semelle posée sur la pédale
  const ax=V(sg*.115,VL.bb[0]+VL.r*Math.cos(a),VL.r*Math.sin(a)),b=ax.clone().add(V(0,up*c_(P),up*s_(P))).applyQuaternion(Z);return{P,j:jp(A3(b),Z.clone().multiply(qe(P,sg*3,0)),[sg*.03,.35,1])}};
const cocotte=(s,til)=>{const sg=SG[s],Z=qz(til),h=V(sg*.207,.952,.665).applyQuaternion(Z);return{h:A3(h),e:[sg*.62,-.8,-.35],t:A3(V(-sg*.18,.42,.9).applyQuaternion(Z)),w:[-6,0,0,0,1],g:[-2,6]}};
const CAMV={c:[0,.86,.08],h:1.95,l:2.05,az:64,el:7};
const velo=(id,o)=>{const{D,s,dev}=o,VR=dev/D;geste(id,{famille:'Vélo',sexe:s,D,boucle:1,objets:{t7_velo:{selle:o.selle,sz:o.sz},t7_route:{pas:dev/2}},cam:CAMV,...o.g},t=>{const u=t/D,th=360*u,b=o.corps(th),til=b.til||0,L=pedale(th,'L',til),R=pedale(th,'R',til);
  return{p:b.p,q:b.q,sp:b.sp,hd:b.hd,L:L.j,R:R.j,bL:cocotte('L',til),bR:cocotte('R',til),c:.72,B:[th,-0+VR*t/VL.R/D2R%360,til,VR*t],X:{PL:L.P,PR:R.P}}})};
// ===== SKI =====
// skis fixés sous l'avant-pied : X7.S = {L:[position, orientation]}, longueur o.l ; o.lg = largeur
OBJ.t7_skis=o=>{const g=new THREE.Group(),L={},l=o.l||1.8,w=o.w||.05,av=o.av||.56,ta=o.taille||0;for(const c of'LR'){const n=48,P=[],I=[];for(let i=0;i<=n;i++){const u=i/n,z=(u-(1-av))*l,sp=u>.9?((u-.9)/.1)**2*.09*(o.spat||1):u<.04?((.04-u)/.04)**2*.012:0,W=w/2*(1+ta*Math.abs(2*u-1)**2)*(u>.93?Math.sqrt(Math.max(.03,1-((u-.93)/.07)**2)):1),e=.007+.007*Math.sin(Math.PI*u);for(const[x,y]of[[-W,0],[W,0],[W,e],[-W,e]])P.push(x,sp+y,z)}
    for(let i=0;i<n;i++)for(let k=0;k<4;k++){const a=4*i+k,b=4*i+(k+1)%4;I.push(a,b,a+4,b,b+4,a+4)}I.push(0,2,1,0,3,2,4*n,4*n+1,4*n+2,4*n,4*n+2,4*n+3);const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setIndex(I);const G2=G.toNonIndexed();G2.computeVertexNormals();const m=mesh(G2,BLEU),q=new THREE.Group();q.add(m);const f=bloc(w*.95,.022,.10,NOIR,.01);f.position.y=.022;q.add(f);if(o.alpin){const h=bloc(w*.95,.03,.09,NOIR,.01);h.position.set(0,.024,-.20);q.add(h)}g.add(q);L[c]=q}
  g.userData.maj=(p,q)=>{for(const c of'LR'){const[P,R]=q.X7.S[c];L[c].position.copy(P);L[c].quaternion.copy(R)}};return g};
// bâtons : de la main jusqu'à la pointe X7.T = {L,R} ; dépassement court au-dessus de la main
OBJ.t7_batons=o=>{const g=new THREE.Group(),L={};for(const c of'LR'){const t=tige(.0075,GRIS),h=tige(.0145,NOIR),r=tour([[0,-.003],[o.r||.03,-.003],[o.r||.03,.003],[0,.004]],NOIR,24);g.add(t,h,r);L[c]=[t,h,r]}
  g.userData.maj=(p,q)=>{for(const c of'LR'){const[t,h,r]=L[c],A=p['main'+c],T=q.X7.T[c],d=T.clone().sub(A).normalize();t.relie(A,T);h.relie(A.clone().addScaledVector(d,-.045),A.clone().addScaledVector(d,.085));r.position.copy(T).addScaledVector(d,-.05);r.quaternion.setFromUnitVectors(V(0,-1,0),d)}};return g};
const neige=new Map();
// main qui tient un bâton : le pouce suit l'axe du bâton vers le haut
const mainB=(s,c,T,H,tip,o={})=>{const sg=SG[c],e=o.e||(()=>{const d=V(...H).sub(epaule(s,c,T,V(...H),o.g)).normalize(),n=V(1,0,0).cross(d);return[sg*(o.ec??.45),n.y,n.z]})(),F=avb(s,c,T,H,e,o.g).F,up=V(...H).sub(tip).normalize(),nat=V(-sg,0,0).cross(F).multiplyScalar(sg).normalize(),k=ss(.1,.85,Math.abs(F.dot(up)));return{h:H,e,t:A3(up.lerp(nat,mix(.12,1,k)).normalize()),w:[0,0,0,0,1],g:o.g||[0,0],ouv:k}};
// piste en pente : bandes de neige qui défilent
OBJ.t7_piste=o=>{const g=new THREE.Group(),L=[];g.quaternion.copy(qx(o.pente));const b=mesh(new THREE.BoxGeometry(o.w||3.6,.05,o.l||4.2),BLANC.clone(),0,-.026,0);b.material.transparent=true;b.material.opacity=.32;b.receiveShadow=true;b.castShadow=false;b.renderOrder=-2;g.add(b);const n=Math.round((o.l||4.2)/.42);for(let i=0;i<n;i++){const m=mesh(new THREE.PlaneGeometry(o.w||3.6,.018),new THREE.MeshBasicMaterial({color:PAL.filet,transparent:true}),0,.002,0);m.rotation.x=-Math.PI/2;m.castShadow=m.receiveShadow=false;g.add(m);L.push([i*.42,m])}
  g.position.y=o.y||0;g.userData.maj=(p,q)=>{const D=n*.42;for(const[z,m]of L){const v=(((z-q.X7.D)%D)+D)%D-D/2;m.position.z=v;m.material.opacity=.55*(1-ss(D/2-.5,D/2-.05,Math.abs(v)))}};return g};
// ===== ESCALADE =====
// panneau : z = plan, B[1] = défilement vers le bas ; prises [x,y,type,taille,période]
OBJ.t7_pan=o=>{const g=new THREE.Group(),Z=o.z,W=o.w||1.9,H=o.h||3.2,m=BLANC.clone();m.transparent=true;const b=mesh(new THREE.BoxGeometry(W,H,.06),m,0,H/2,Z+.031);b.castShadow=false;g.add(b);const L=[],per=o.per||0,pm=new THREE.MeshBasicMaterial({color:PAL.objet,transparent:true,opacity:.35});
  const pas=.2;if(!o.nu)for(let x=-W/2+.15;x<W/2;x+=pas)for(let i=0;i<H/pas;i++){const c=new THREE.Mesh(new THREE.CircleGeometry(.007,10),pm);c.rotation.y=Math.PI;g.add(c);L.push([c,x,i*pas,Z-.001,0])}
  for(const[x,y,ty,k=1]of o.prises){const G=new THREE.SphereGeometry(.07,24,16);const a=G.attributes.position;for(let i=0;i<a.count;i++){const X=a.getX(i),Y=a.getY(i);a.setXYZ(i,X*(1.15+.25*Math.sin(Y*30+x*9)),Y*(ty==='pied'?.45:.62)*(Y>0&&ty!=='pied'?.72:1),a.getZ(i)*(ty==='pied'?.85:.95))}G.computeVertexNormals();for(let n=per?-1:0;n<(per?H/per+1:1);n++){const q=mesh(G,ty==='pied'?NOIR:BLEU);q.scale.setScalar(k);g.add(q);L.push([q,x,y+n*per,Z-.005,1])}}
  if(o.inc)g.quaternion.copy(qx(o.inc));g.userData.maj=(p,q,an)=>{const D=q.B[1],v=1-.86*ss(-.2,.15,Math.cos(an*D2R));m.opacity=.55*v;m.depthWrite=false;for(const[c,x,y,z,t]of L){let Y=y-D;if(!t)Y=((Y%H)+H)%H;c.position.set(x,Y,z);c.visible=Y>.04&&Y<H-.04}};return g};
const prise=(sg,x,y,Z,o={})=>({h:[x,y,Z],e:o.e||[sg*.75,-.8,-.35],t:o.t||[-sg,.05,0],w:[0,1,...(o.d||[0,1,.12])],g:o.g||[4,0]});
  OBJ.t7_poutre=o=>{const g=new THREE.Group(),y=o.y,z=o.z;g.add(mesh(new THREE.BoxGeometry(.66,.05,.055),BLEU,0,y+.085,z+.0275),mesh(new THREE.BoxGeometry(.66,.06,.035),BLEU,0,y+.032,z+.0375),mesh(new THREE.BoxGeometry(.66,.028,.055),BLEU,0,y-.012,z+.0275));const m=BLANC.clone();m.transparent=true;const b=mesh(new THREE.BoxGeometry(1.1,.30,.05),m,0,y+.03,z+.081);g.add(b);for(const s of[-1,1])g.add(post(s*.5,0,y+.18,z+.13,NOIR,.06));g.add(mesh(new THREE.BoxGeometry(1.06,.05,.05),NOIR,0,y+.12,z+.13));return g};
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
OBJ.t7_orteils=()=>{const g=new THREE.Group();g.userData.maj=(p,q)=>{const O=q.X7?.O;if(O)for(const c of'LR')p.child('toe1-1.'+c,'foot.'+c,p.q['foot.'+c].clone().multiply(qx(-cl(O[c],0,62))))};return g};
const plie=q=>({L:Math.max(0,q.fL[3])*(1-ss(0,.07,q.fL[1])),R:Math.max(0,q.fR[3])*(1-ss(0,.07,q.fR[1]))});
const courir=(id,o,{T,V:v,Y,lean,av,tc,x,op,pente=0,...r})=>{const L=[],R=[];for(let n=-3;n<=4;n++){L.push([n*T,n*T+tc,x,v*n*T+av,2,op]);R.push([(n+.5)*T,(n+.5)*T+tc,-x,v*(n+.5)*T+av,-2,op])}
  const c=course({s:o.sexe,D:T,boucle:1,Z:t=>v*t,Y,lean,pas:{L,R},off:[()=>0,t=>v*t],...r}),Qi=qx(pente);
  ajoute(id,{T:[.5,1,.5,1],n:[[],[],[],[]],boucle:1,...o,objets:{...o.objets,t7_orteils:1},k:c.k,pre:(q,t)=>{c.pre(q,t);q.X7={D:v*((t%T)+T)%T,O:plie(q)};q.X7.D=v*(((t%T)+T)%T);if(pente)incline(q,Qi)}})};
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
// bâton de marche ou de ski planté au sol pendant une partie du cycle : renvoie main et pointe
const baton=({LB,Vc,uP,uF,zt0,Hy,xh,xt,lib,phi})=>{const zt=u=>zt0-Vc*(u-uP),Hz=u=>zt(u)+Math.sqrt(LB*LB-Hy(u)**2),zF=Hz(uF),an=(z,t)=>Math.asin((z-t)/LB)/D2R,lb=cyc([[uF-1,[xh,Hy(uF),zF]],...lib(zF),[uP,[xh,Hy(uP),Hz(uP)]]]),ph=cyc([[uF-1,an(zF,zt(uF))],...phi,[uP,an(Hz(uP),zt0)]]);
  return(u,c)=>{const sg=SG[c],m=mod1(u),v=m<uF-1?m+1:m;if(v>=uP&&v<=uF)return{H:[sg*xh,Hy(v),Hz(v)],T:V(sg*xt,0,zt(v))};const l=lb(m),a=ph(m);return{H:[sg*l[0],l[1],l[2]],T:V(sg*xt,l[1]-LB*c_(a),l[2]-LB*s_(a))}}};
// ===== ATHLÉTISME =====
const piste_=(o,D)=>({t7_route:{pas:1.4,w:.61,f0:1.6,f1:3.2}});
// course avec un trajet libre ; fin2 reçoit la pose, l'instant et le tronc pour remplacer une jambe ou un bras
const epreuve=(id,o,r,fin2)=>{const Lx=o.sexe==='m'?1.055:.962,X0=fn(r.X||0);for(const c of'LR')for(const a of r.pas[c])if(a[0]<o.D){const lim=t=>Math.hypot(a[3]-r.Z(t),r.Y(t),(a[2]-X0(t))*.8)>Lx;let t=Math.min(a[1],o.D);while(t>a[0]+.06&&lim(t))t-=.002;if(t<Math.min(a[1],o.D)-.001)a[1]=t}// le pied quitte le sol quand la jambe est tendue
  const c=course({s:o.sexe,D:o.D,...r,fin:(q,t)=>{q.X7={D:(r.off?r.off[1](t):0),t};r.fin?.(q,t);fin2?.(q,t,torse(o.sexe,q.p,euler(...q.pr),q.sp));q.X7.O=plie(q)}});
  ajoute(id,{T:[.5,1,.5,1],n:[[],[],[],[]],...o,objets:{...o.objets,t7_orteils:1},k:c.k,pre:c.pre});return c};
const metB=(q,c,b,w=1)=>{const A={h:q['h'+c],e:q['e'+c],t:q['t'+c],w:q['w'+c],g:q['g'+c]},B=mb(A,b,w);q['h'+c]=B.h;q['e'+c]=B.e;q['t'+c]=B.t;q['w'+c]=B.w||[0,0,0,0,1];q['g'+c]=B.g||[0,0]},metJ=(q,c,J,w=1)=>{const A=jp(q['f'+c].slice(0,3),euler(...q['f'+c].slice(3)),q['k'+c]),B=mj(A,J,w);q['f'+c]=B.f;q['k'+c]=B.k};
// position calculée par intégration d'une vitesse
const integre=(vq,D,x0=0)=>{const dt=.005,n=Math.ceil(D/dt)+2,I=[x0];for(let i=1;i<=n;i++)I.push(I[i-1]+vq((i-.5)*dt)*dt);return t=>{const u=cl(t/dt,0,n-.01),i=Math.floor(u);return I[i]+(I[i+1]-I[i])*(u-i)}};
OBJ.t7_sautoir=o=>{const g=new THREE.Group(),l=mesh(new THREE.BoxGeometry(1.22,.006,.20),BLANC,0,.003,-.07);g.add(l,mesh(new THREE.BoxGeometry(1.22,.007,.05),BLEU,0,.004,.055));const m=new THREE.MeshStandardMaterial({color:PAL.objet2,roughness:1,transparent:true,opacity:.55}),b=mesh(new THREE.BoxGeometry(2.4,.012,o.z1-o.z0),m,0,.0,(o.z0+o.z1)/2);b.castShadow=false;g.add(b);for(const s of[-1,1])g.add(mesh(new THREE.BoxGeometry(.05,.05,o.z1-o.z0+.05),NOIR,s*1.22,.025,(o.z0+o.z1)/2));g.add(mesh(new THREE.BoxGeometry(2.49,.05,.05),NOIR,0,.025,o.z0));for(let z=3;z<o.z1;z++){const q=mesh(new THREE.BoxGeometry(.12,.004,.025),NOIR,1.10,.010,z);g.add(q)}g.userData.maj=(p,q)=>{g.position.z=-q.X7.D};return g};
// point donné dans le repère du haut du dos
const auDos=(T,v)=>A3(V(...v).applyQuaternion(T.q).add(T.p)),dirDos=(T,v)=>A3(V(...v).applyQuaternion(T.q));
// main ouverte qui porte un engin : direction des doigts et de la paume
const paume=(s,c,T,b)=>{const F=avb(s,c,T,b.h,b.e,b.g).F,t=nv(b.t);F.addScaledVector(t,-F.dot(t)).normalize();const N=F.clone().cross(t).multiplyScalar(SG[c]),w=(b.w?.[0]||0)*D2R;return{F:F.clone().multiplyScalar(Math.cos(w)).addScaledVector(N,Math.sin(w)),N:N.clone().multiplyScalar(Math.cos(w)).addScaledVector(F,-Math.sin(w))}};
const vol=(P,v,t)=>P.clone().add(v.clone().multiplyScalar(t)).add(V(0,-4.905*t*t,0)); // parabole
// pied posé : [x,z], ouverture, talon levé
const pose_=(x,z,ou,tal,k)=>jp([x,0,z],qe(tal,ou,0),A3(V(0,.02,1).applyQuaternion(qy(k??ou))));
const integre2=integre;
// ===== NATATION, SUITE =====
{
// nage crawl générale : uL, uR phases des bras, roll roulis, br respiration (+ à gauche, − à droite), lev tête levée devant
const cr=o=>({p:[0,WY-.115+(o.dy||0),0],q:qx(88).multiply(qy(o.roll)),sp:[-2-7*(o.lev||0),o.roll*.16,0],hd:[-20+14*Math.abs(o.br||0)-40*(o.lev||0),-o.roll*1.1+(o.br||0)*88,-6*(o.br||0)],L:o.L,R:o.R,bL:o.bL||ACR(o.uL,1),bR:o.bR||ACR(o.uR,-1),c:o.c??.07,B:[o.dist],X:o.X});
const roulis=cyc([[.02,-32],[.14,-36],[.30,-20],[.42,8],[.52,32],[.64,36],[.80,20],[.92,-8]]),souffle=u=>ss(.50,.62,mod1(u))*(1-ss(.72,.86,mod1(u)));
const nage=(id,o,f)=>geste(id,{famille:'Natation',boucle:1,cam:CAMN(),...o,objets:{t7_eau:{},...o.objets}},f);
const FC=['dorsaux','épaules','triceps'],AC=['pectoraux','abdos','obliques','fessiers','quadriceps'];
{ // RATTRAPÉ : la main de devant attend l'autre
  const D=3.0,ph=voie([[0,0],[.12,.03],[1.36,.985],[1.5,1]]),bo=cyc([[.0,0],[.30,.10],[.42,.45],[.53,.92],[.64,1],[.78,.62],[.92,.10]]);
  nage('crawl-rattrape',{nom:'Crawl rattrapé',sexe:'f',D,lent:.7,fort:FC,aide:AC,debut:.62,
   etapes:[[0,'Attente','Les deux bras sont allongés devant.',.03],[.25,'Traction','Un seul bras tire, coude haut. L’autre reste devant.',.52],[.72,'Retour','Le coude sort en premier, respire sur le côté.',.98],[1.3,'Rattrapé','La main rejoint l’autre, et c’est seulement là que l’autre bras part.',1.5]]},t=>{
   const l=t<1.5,v=ph(l?t:t-1.5),uA=.08+v,b=bo(uA),roll=(l?1:-1)*36*b,br=souffle(uA)*(l?1:0);
   return cr({roll,br,uL:l?uA:.08,uR:l?.08:uA,L:battement(6*t/D+.05),R:battement(6*t/D+.55),dist:1.15*t})});
}
{ // UN SEUL BRAS
  const D=1.9,bo=cyc([[.0,-.25],[.14,-.35],[.30,-.10],[.42,.35],[.53,.92],[.64,1],[.78,.62],[.92,.0]]);
  nage('crawl-un-bras',{nom:'Crawl à un bras',sexe:'m',D,lent:.65,fort:['dorsaux','épaules','obliques'],aide:['triceps','pectoraux','abdos','quadriceps'],cam:CAMN({az:-62}),debut:.62*D,
   etapes:[[0,'Allonge','Un bras reste devant et ne bouge pas.',.08*D],[.18*D,'Appui','L’autre bras tire, coude haut.',.36*D],[.45*D,'Rotation','Tourne tout le corps avec le bras, respire de ce côté.',.60*D],[.68*D,'Retour','Le coude sort haut, la main repart loin devant.',.82*D]]},t=>{
   const u=t/D;return cr({roll:-38*bo(u),br:-souffle(u),uL:.09,uR:u,L:battement(3*u+.05),R:battement(3*u+.55),dist:1.2*t})});
}
const base=(D,o)=>t=>{const u=t/D;return cr({roll:roulis(u),br:souffle(u),uL:u,uR:u+.5,L:battement(3*u+.05),R:battement(3*u+.55),dist:1.4*t,...o?.(u,t)})};
const ET=(D,a)=>[[0,'Entrée',a[0],.06*D],[.2*D,'Appui',a[1],.36*D],[.45*D,'Poussée',a[2],.57*D],[.65*D,'Retour',a[3],.8*D]];
{ const D=1.7;nage('crawl-poings-fermes',{nom:'Crawl poings fermés',sexe:'f',D,lent:.6,fort:['dorsaux','avant-bras','épaules'],aide:AC,cam:CAMN({c:[0,.90,.30],h:1.35,l:2.35}),debut:.36*D,etapes:ET(D,['Le poing fermé entre devant l’épaule.','Coude haut : appuie sur l’eau avec tout l’avant-bras.','Pousse jusqu’à la cuisse, sans ouvrir la main.','Le coude sort en premier, le poing reste fermé.'])},base(D,()=>({c:1})));
}
// flotteur serré entre les cuisses
OBJ.t7_buoy=()=>{const g=new THREE.Group(),q=new THREE.Group();for(const s of[-1,1]){const b=mesh(new THREE.CapsuleGeometry(.052,.13,10,24),BLEU,0,0,s*.052);b.rotation.z=0;q.add(b)}g.add(q);g.userData.maj=p=>{const m=k=>p.p[k+'.L'].clone().add(p.p[k+'.R']).multiplyScalar(.5);q.position.copy(m('upperleg01')).lerp(m('lowerleg01'),.52);q.quaternion.copy(p.q['upperleg01.L']).slerp(p.q['upperleg01.R'],.5)};return g};
// plaquettes : plaque plate contre la paume
OBJ.t7_plaquettes=()=>{const g=new THREE.Group(),L=['L','R'].map(s=>{const b=bloc(.125,.008,.21,BLEU,.045),q=new THREE.Group();q.add(b);g.add(q);return[s,q]});g.userData.maj=p=>{for(const[s,q]of L){const r=p.r[s],Q_=p['qm'+s],f=r.fd.clone().applyQuaternion(Q_),n=r.pn.clone().applyQuaternion(Q_),x=n.clone().cross(f).normalize();q.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,n,x.clone().cross(n)));q.position.copy(p['main'+s]).addScaledVector(n,-.010).addScaledVector(f,.02)}};return g};
const jb={a:3,k:3,pf:54,ab:4.2,ro:-4,ev:-8};
{ const D=1.8;
  nage('crawl-pull-buoy',{nom:'Crawl avec pull-buoy',sexe:'m',D,lent:.6,objets:{t7_buoy:1},fort:FC,aide:['pectoraux','abdos','obliques'],debut:.36*D,etapes:ET(D,['Flotteur entre les cuisses, jambes immobiles.','Coude haut, main et avant-bras attrapent l’eau.','Pousse jusqu’à la cuisse, ventre gainé.','Le corps roule d’un bloc, le coude sort en premier.'])},base(D,()=>({L:jb,R:jb})));
  nage('crawl-plaquettes',{nom:'Crawl, pull et plaquettes',sexe:'f',D,lent:.6,objets:{t7_buoy:1,t7_plaquettes:1},fort:FC,aide:['pectoraux','abdos','avant-bras'],debut:.36*D,etapes:ET(D,['La plaquette entre à plat devant l’épaule.','Coude haut, prends l’appui en douceur.','Tire sans à-coup jusqu’à la cuisse.','Main relâchée, coude haut. Arrête si l’épaule fait mal.'])},base(D,()=>({L:jb,R:jb,c:.02})));
}
{ // TUBA FRONTAL
  OBJ.t7_tuba=()=>{const g=new THREE.Group(),n=14,T=Array.from({length:n},()=>{const t=tige(.0105,BLEU,14);g.add(t);return t}),e=mesh(new THREE.SphereGeometry(.0105,14,10),BLEU);g.add(e);const c=mesh(new THREE.SphereGeometry(.016,18,12),NOIR);g.add(c);const pts=new THREE.CatmullRomCurve3([[0,-.062,.100],[0,-.076,.122],[0,-.060,.142],[0,.0,.146],[0,.07,.132],[0,.15,.075],[0,.21,-.01],[0,.27,-.13]].map(v=>V(...v))).getPoints(n);
    g.userData.maj=p=>{const h=p.h.head,o=p.p.head,q=p.q.head,f=v=>v.clone().add(V(0,.075,.0)).applyQuaternion(q).add(o);const P=pts.map(f);T.forEach((t,i)=>t.relie(P[i],P[i+1]));e.position.copy(P[n]);c.position.copy(P[0])};return g};
  const D=1.6;nage('crawl-tuba',{nom:'Crawl avec tuba frontal',sexe:'m',D,lent:.6,objets:{t7_tuba:1},fort:FC,aide:AC,debut:.36*D,etapes:ET(D,['Tête fixe, regard vers le fond.','Coude haut, prends l’appui sous l’épaule.','Pousse jusqu’à la cuisse, bras symétriques.','Les épaules roulent, la tête ne bouge pas.'])},base(D,()=>({br:0})));
}
{ // SIX BATTEMENTS PAR BRAS
  const D=4.4,w=voie([[0,.10],[.10,.105],[1.42,.115],[1.52,.13],[2.10,.585],[2.2,.60]]),rl=cyc([[.0,-58],[.10,-64],[.14,-64],[.30,-40],[.42,0],[.50,40],[.60,64],[.64,64],[.80,40],[.92,0]]);
  nage('crawl-six-battements',{nom:'Six battements par bras',sexe:'f',D,lent:.75,fort:['obliques','quadriceps','dorsaux'],aide:['fessiers','abdos','épaules','fléchisseurs'],debut:.7,
   etapes:[[0,'Sur le côté','Un bras devant, l’autre le long du corps, regard vers le fond.',.35],[.75,'Six battements','Compte six battements sans bouger les bras.',1.1],[1.5,'Changement','Un seul mouvement de bras, le corps bascule d’un bloc.',1.85],[2.25,'Autre côté','Six battements, puis change encore.',2.9]]},t=>{
   const u=t<2.2?w(t):w(t-2.2)+.5,k=12*t/D,ha=(u,sg)=>{const b=ACR(u,sg),m=mod1(u),k=ss(.50,.59,m)*(1-ss(.61,.72,m));return{...b,U:add(b.U,[sg*.10,.13,0],k),F:add(b.F,[sg*.13,.20,0],k)}};return cr({bL:ha(u,1),bR:ha(u+.5,-1),roll:rl(u),uL:u,uR:u+.5,L:battement(k+.05,9,22),R:battement(k+.55,9,22),dist:1.0*t})});
}
{ // RESPIRATION TOUS LES CINQ TEMPS
  const C=1.45,D=5*C;nage('crawl-cinq-temps',{nom:'Respiration tous les 5 temps',sexe:'m',D,lent:.75,fort:FC,aide:AC,debut:.6*C,
   etapes:[[0,'Inspire','Tourne la tête avec les épaules, une lunette dans l’eau.',.60*C],[.95*C,'Souffle','Tête immobile, souffle longtemps dans l’eau pendant quatre bras.',1.6*C],[2.9*C,'Autre côté','Au cinquième bras, respire de l’autre côté.',3.1*C],[3.5*C,'Régularité','Garde le même rythme de bras et de jambes.',4.2*C]]},t=>{
   const u=t/C,br=(u<1?souffle(u):0)-(u>2.8&&u<3.95?souffle(u-.5):0);return cr({roll:roulis(u),br,uL:u,uR:u+.5,L:battement(3*u+.05),R:battement(3*u+.55),dist:1.5*t})});
}
{ // REPÉRAGE : les yeux juste au-dessus de l'eau, puis respiration sur le côté
  const C=1.45,D=2*C;nage('crawl-reperage',{nom:'Crawl, lever la tête pour s’orienter',sexe:'f',D,lent:.6,fort:FC,aide:['trapèzes','lombaires','abdos','quadriceps'],debut:C*1.34,cam:CAMN({az:48}),
   etapes:[[0,'Nage normale','Tête basse, regard vers le fond.',.1*C],[1.10*C,'Repérage','Pendant l’appui, lève juste les yeux hors de l’eau.',1.34*C],[1.46*C,'Respiration','Tourne aussitôt la tête sur le côté pour respirer.',1.64*C],[1.8*C,'Relance','La tête redescend, garde la même allure.',1.97*C]]},t=>{
   const u=t/C,lev=u>1?ss(.12,.29,u-1)*(1-ss(.40,.56,u-1)):0,r=roulis(u);return cr({roll:r*(1-.55*lev),br:souffle(u),lev,uL:u,uR:u+.5,L:battement(3*u+.05),R:battement(3*u+.55),dist:1.5*t})});
}
{ // GODILLE : balayage des paumes, avant-bras devant
  const D=1.1;nage('godille',{nom:'Godille',sexe:'m',D,lent:.7,fort:['avant-bras','épaules'],aide:['dorsaux','abdos','biceps'],cam:CAMN({c:[0,.86,.35],h:1.35,l:2.3,az:36,el:14}),debut:.02,
   etapes:[[0,'Vers l’extérieur','Coudes hauts, paumes tournées vers l’extérieur, écarte les mains.',.02],[.30*D,'Changement','Retourne les paumes sans arrêter le mouvement.',.27*D],[.5*D,'Vers l’intérieur','Paumes vers l’intérieur, rapproche les mains.',.52*D],[.78*D,'Appui','Garde toujours une légère pression sous les mains.',.78*D]]},t=>{
   const w=2*Math.PI*t/D,x=Math.sin(w),v=Math.cos(w),b=sg=>({U:[sg*(.30+.05*x),-.16,1],F:[sg*(.10+.34*x),-.62,.88],N:[sg*.62*v,-.75,-.55],H:[sg*.7,1,0],g:[4,4]});
   return{p:[0,WY-.115,0],q:qx(86),sp:[-6,0,0],hd:[-34,0,0],L:battement(2*t/D,5,14),R:battement(2*t/D+.5,5,14),bL:b(1),bR:b(-1),c:.06,B:[.35*t]}});
}
{ // BATTEMENTS AVEC PALMES
  OBJ.t7_palmes=()=>{const g=new THREE.Group(),L=['L','R'].map(s=>{const G=new THREE.BoxGeometry(1,.008,1,1,1,12),m=mesh(G,BLEU),c=bloc(.105,.055,.15,NOIR,.03);g.add(m,c);return[s,m,c,G.attributes.position.array.slice()]});
    g.userData.maj=(p,q)=>{for(const[s,m,c,P]of L){const Q_=p.q['foot.'+s],T=p.p['toe1-1.'+s],f=q.X7.F[s],a=m.geometry.attributes.position;m.position.copy(T);m.quaternion.copy(Q_);for(let i=0;i<a.count;i++){const u=P[3*i+2]+.5,w=.088+.10*u;a.setXYZ(i,P[3*i]*w,P[3*i+1]*(1-.4*u)-.012+f*u*u*.10,-.06+u*.42)}a.needsUpdate=true;m.geometry.computeVertexNormals();c.quaternion.copy(Q_);c.position.copy(T).add(V(0,.008,-.035).applyQuaternion(Q_))}};return g};
  const D=1.15,jp_=ph=>{const x=2*Math.PI*ph,c=Math.max(0,Math.cos(x+.95));return{a:6+15*Math.sin(x),k:3+24*Math.pow(c,1.4),pf:52+5*Math.sin(x-1.2),ab:2.5,ro:-4,ev:-6}};
  nage('battements-palmes',{nom:'Battements avec palmes',sexe:'m',D,lent:.7,objets:{t7_eau:{l:4.32},t7_planche:1,t7_palmes:1},fort:['quadriceps','fléchisseurs','fessiers'],aide:['ischios','mollets','abdos'],cam:CAMN({c:[0,.84,-.18],h:1.65,l:3.1}),debut:.1,
   etapes:[[0,'Position','Bras allongés sur la planche, corps étiré.',.05],[.25*D,'Battement','Ample et lent, le mouvement part de la hanche.',.30*D],[.6*D,'Retour','Genou peu plié, la palme fouette sans sortir de l’eau.',.78*D]]},t=>{
   const u=t/D,b=sg=>({h:[sg*.095,WY+.052,.98],e:[sg,-.45,0],t:[-sg,0,.35],w:[0,1,-sg*.05,0,1],g:[0,0]}),x=2*Math.PI*u;
   return{p:[0,WY-.19+.006*Math.sin(2*x),0],q:qx(80),sp:[-10,0,0],hd:[-46,0,0],L:jp_(u),R:jp_(u+.5),bL:b(1),bR:b(-1),c:.12,B:[1.15*t],X:{F:{L:Math.cos(x),R:-Math.cos(x)}}}});
}
{ // VIRAGE CULBUTE : le mur est en +z
  const s='m',W=1.05,D=3.1,zw=1.75,TF=.62,TA=1.36,TB=1.46,TO=1.74,yp=.60;
  const pit=voie([[0,88],[TF-.12,90],[TF+.10,112],[TF+.34,188],[TF+.58,256],[TA,268],[D,270]]),Z0=zw-.50,ZO=zw-.965;
  const P=voie([[0,[W-.13,zw-2.12]],[TF,[W-.14,zw-1.12]],[TF+.34,[W-.20,zw-.70]],[TA,[yp+.05,Z0+.01]],[TB,[yp+.02,Z0+.02]],[TO,[yp,ZO]]],[0,1.7],[0,-2.45]),tau=1.7,pos=t=>t<TO?P(t):[yp,ZO-2.45*tau*(1-Math.exp(-(t-TO)/tau))];
  const ro=t=>180*ss(TO+.02,TO+.75,t),sp=voie([[0,0],[TF-.1,6],[TF+.15,34],[TF+.42,40],[TA,20],[TO,-2],[D,-3]]),hd=voie([[0,-18],[TF-.15,-6],[TF+.1,34],[TF+.45,30],[TA,14],[TO,4],[D,4]]);
  const jl=voie([[0,[3,4,54]],[TF-.08,[6,8,52]],[TF+.14,[64,60,40]],[TF+.36,[112,118,24]],[TF+.52,[112,112,6]],[TA,[88,86,-4]],[TO,[4,4,40]],[TO+.2,[2,3,56]],[D,[2,3,56]]]);
  geste('virage-culbute',{nom:'Virage culbute',famille:'Natation',sexe:s,D,fondu:1,lent:.55,objets:{t7_eau:{y:W,l:4.4,z:zw-2.2},t7_mur:{z:zw,h:W+.16}},fort:['abdos','quadriceps','fessiers'],aide:['dorsaux','mollets','fléchisseurs'],cam:{c:[0,.72,.62],h:1.8,l:3.1,az:68,el:7,suit:[0,.6,zw-.8],fs:[0,0,.62]},debut:TF+.34,
   etapes:[[0,'Approche','Dernier bras jusqu’à la cuisse, regarde le bas du mur.',.3],[TF-.1,'Rotation','Rentre le menton, enroule le dos et roule serré.',TF+.30],[TA-.12,'Contact','Les deux pieds se posent sur le mur, bras déjà allongés.',TA+.03],[TB,'Poussée','Pousse fort à deux pieds, encore sur le dos.',TO-.05],[TO+.05,'Coulée','Tourne sur le ventre, corps étiré.',TO+.8]]},t=>{
   const[y,z]=pos(t),p=[0,y,z],r=ro(t),q=qx(pit(t)).multiply(qy(r)),S=[sp(t),0,0],T=torse(s,p,q,S),[a,k,pf]=jl(t);
   const J=c=>{const L=jbe(s,c,p,q,{a,k,pf,ab:1.5+6*ss(TF,TA,t)*(1-ss(TB,TO,t)),ro:-5,ev:-4});const w=ss(TA-.20,TA,t);if(!w||t>TO+.14)return L;const pt=52*ss(TB+.10,TO,t),A=jp([SG[c]*.10,yp+.12+.0*pt,zw-.004-Math.max(0,ZO-z)*(t>TO?1:0)],qx(-90+pt),[SG[c]*.16,1,-.35]);return t<TA?mj(L,A,w):mj(A,L,ss(TO-.01,TO+.14,t))};
   // bras : le droit finit sa traction, puis les deux restent pointés vers l'arrière pendant que le corps tourne autour
   const cote=sg=>({U:[sg*.16,-.05,-1],F:[sg*.02,-.14,-1],N:[-sg*.6,-.5,.0],H:[sg,.5,0]}),m=ss(TF+.02,TF+.40,t),mi=sg=>({U:[sg*.42,-.36,-.86],F:[-sg*.15,.30,-1],N:[-sg*.3,-1,-.2],H:[sg,-.4,0]});
   const br=c=>{const sg=SG[c],A=c==='R'?ACR(voie([[0,.13],[TF-.06,.60]],1.2,.2)(t),-1):cote(1);const B=bras(s,c,T,A),M=bras(s,c,T,mi(sg)),F=bras(s,c,T,fuse(c));return mb(mb(B,M,m),F,ss(TF+.42,TA+.16,t))};
   const rol=t<TF?-30*(1-ss(.1,TF-.05,t)):0;return{p,q:t<TF?q.clone().multiply(qy(rol)):q,sp:S,hd:[hd(t),-rol*.8,0],L:J('L'),R:J('R'),bL:br('L'),bR:br('R'),c:.05,B:[0]}});
}
OBJ.t7_mur=o=>mesh(new THREE.BoxGeometry(2.1,o.h,.10),BLANC,0,o.h/2,o.z+.05);
}
// ===== VÉLO DE ROUTE, SUITE =====
{
// comme velo() du lot S7, avec mains au choix, pied libre et déplacement variable
const route=(id,o)=>{const{D,s}=o;geste(id,{famille:'Vélo',sexe:s,D,boucle:1,cam:CAMV,...o.g,objets:{t7_velo:{selle:o.selle,sz:o.sz},...o.g.objets}},t=>{const b=o.corps(t),th=b.th,til=b.til||0,L=pedale(th,'L',til),R=pedale(th,'R',til);
  if(b.pp!=null)for(const[c,X]of[['L',L],['R',R]]){const sg=SG[c],a=(th+(c==='L'?0:180))*D2R,P=mix(X.P,b.pp,b.pk??1),Z=qz(til),ax=V(sg*.115,VL.bb[0]+VL.r*Math.cos(a),VL.r*Math.sin(a)),v=ax.add(V(0,.021*c_(P),.021*s_(P))).applyQuaternion(Z);X.P=P;X.j=jp(A3(v),Z.clone().multiply(qe(P,sg*3,0)),b.kn?b.kn[c]:[sg*.03,.35,1])}
  return{p:b.p,q:b.q,sp:b.sp,hd:b.hd,L:L.j,R:b.R||R.j,bL:o.bas?crosse('L',til):cocotte('L',til),bR:o.bas?crosse('R',til):cocotte('R',til),c:.78,B:[th,b.d/VL.R/D2R,til,b.d],X:{PL:L.P,PR:b.R?0:R.P}}})};
// mains en bas du cintre
const crosse=(s,til)=>{const sg=SG[s],Z=qz(til),h=V(sg*.212,.812,.607).applyQuaternion(Z);return{h:A3(h),e:[sg*.75,-.5,-.45],t:A3(V(-sg*.10,.30,1).applyQuaternion(Z)),w:[-4,0,0,0,1],g:[0,8]}};
{ const D=.555,dev=4.2;
  route('velocite',{s:'f',D,selle:.945,sz:-.165,corps:t=>{const th=360*t/D;return{th,d:dev/D*t,p:[.0025*s_(th),1.040,-.155],q:qe(42,0,.8*s_(th)),sp:[26,0,-.8*s_(th)],hd:[-44,0,0]}},g:{nom:'Vélocité',lent:.75,objets:{t7_route:{pas:dev/2}},fort:['quadriceps','fléchisseurs'],aide:['ischios','fessiers','mollets','abdos'],debut:.14,
   etapes:[[0,'Petit braquet','Très facile à tourner, plus de 100 tours par minute.',.03],[.14,'Rondeur','Pousse, ramène, remonte : le pied fait un cercle.',.20],[.30,'Buste calme','Bassin posé sur la selle, sans rebondir.',.34],[.44,'Relâchement','Épaules et mains souples.',.50]]}});
}
{ const D=1.12,dev=7.6;
  route('gros-braquet',{s:'m',D,selle:1.008,sz:-.215,corps:t=>{const th=360*t/D;return{th,d:dev/D*t,p:[.005*s_(th),1.108,-.20],q:qe(42,0,1.4*s_(th)),sp:[22,0,-1.4*s_(th)],hd:[-42,0,0]}},g:{nom:'Force, gros braquet',lent:.9,objets:{t7_route:{pas:dev/4}},fort:['quadriceps','fessiers'],aide:['ischios','mollets','lombaires','abdos'],debut:.28,
   etapes:[[0,'Assis','Grand braquet, 50 à 60 tours par minute.',.04],[.18,'Poussée','Pousse fort et régulier, genou dans l’axe du pied.',.28],[.48,'Bas de pédale','Ramène le pied vers l’arrière, sans à-coup.',.56],[.76,'Buste immobile','Gainé, bassin fixe. Arrête si les genoux tirent.',.86]]}});
}
{ // UNE JAMBE : vélo sur support, l'autre pied posé à côté
  OBJ.t7_support=()=>{const g=new THREE.Group(),[y,z]=VL.ar;for(const s of[-1,1]){const T=(r,A,B,m=NOIR)=>{const t=tige(r,m);t.relie(V(...A),V(...B));g.add(t)};T(.016,[s*.075,y,z],[s*.30,.02,z+.22]);T(.016,[s*.075,y,z],[s*.30,.02,z-.24]);T(.018,[s*.30,.02,z+.24],[s*.30,.02,z-.26]);T(.012,[s*.05,y,z],[s*.09,y,z],GRIS)}const r=cyl(.045,.34,GRIS);r.position.set(0,.045,z-.02);const b=mesh(new THREE.BoxGeometry(.60,.03,.05),NOIR,0,.015,z+.22);g.add(b);return g};
  const D=.95,H=.40,xF=-.40,zF=.02;
  route('pedalage-une-jambe',{s:'m',D,selle:1.008,sz:-.215,corps:t=>{const th=360*t/D;return{th,d:4.6/D*t,p:[.003*s_(th),1.108,-.205],q:qe(36,0,.8*s_(th)),sp:[22,0,-.8*s_(th)],hd:[-36,0,0],pp:14+15*Math.cos((th-275)*D2R),R:jp([xF,H,zF],qe(0,-12,0),[-.35,.25,1])}},g:{nom:'Pédalage sur une jambe',lent:.8,objets:{t7_support:1,box:{w:.30,h:H,l:.40,x:xF-.02,z:zF-.06}},fort:['quadriceps','fessiers','fléchisseurs'],aide:['ischios','mollets','tibial'],cam:{...CAMV,az:58,l:2.1},debut:.24,
   etapes:[[0,'Haut','Un pied pédale, l’autre est posé à côté. Pousse le pied vers l’avant.',.03],[.14,'Descente','Pousse vers le bas sans écraser la pédale.',.25],[.40,'Bas','Ramène le pied vers l’arrière, comme pour essuyer ta semelle.',.48],[.60,'Remontée','Tire vers le haut autant que tu as poussé.',.72]]}});
}
{ // DESCENTE : freinage en ligne, virage à gauche, sortie
  const D=5.2,W=voie([[0,0],[1.5,0],[2.35,1],[3.05,1],[4.0,0],[D,0]]),F=voie([[0,0],[.45,0],[.85,1],[1.45,1],[1.85,0],[D,0]]),vv=voie([[0,9.6],[.6,9.6],[1.6,7.0],[3.1,7.0],[4.6,9.6],[D,9.6]],[0],[0]),dd=integre2(vv,D),K=Math.round(dd(D)/1.6);
  route('descente-velo',{s:'m',D,selle:1.008,sz:-.215,bas:1,corps:t=>{const w=W(t),f=F(t),til=-21*w,Z=qz(til),b=.004*Math.sin(2*Math.PI*t*D/D*5/D),p=V(-.012*w,1.112+b,-.245-.035*f).applyQuaternion(Z);
    return{th:90-90*w,til,d:dd(t)*K*1.6/dd(D),p:A3(p),q:qz(til).multiply(qe(53-2*f,0,0)),sp:[25,0,0],hd:[-56,17*w,0],pp:mix(8,14,w),kn:{L:[mix(.06,.42,w),.35,1],R:[mix(-.03,.10,w),.35,1]}}},g:{nom:'Descente, mains en bas',lent:1,objets:{t7_route:{pas:1.6}},fort:['quadriceps','avant-bras','lombaires'],aide:['abdos','triceps','fessiers','trapèzes'],cam:{...CAMV,c:[.05,.80,.08],h:2.1,az:38,l:2.1},debut:2.7,
   etapes:[[0,'Position','Mains en bas, coudes souples, pédales à l’horizontale.',.3],[.5,'Freinage','Freine avant le virage, poids vers l’arrière.',1.1],[1.55,'Virage','Pied extérieur en bas, penche le vélo, regarde la sortie.',2.7],[3.2,'Sortie','Le vélo se redresse, relâche les freins.',3.9]]}});
}
}
// ===== VTT =====
{
const VT_={bb:.335,r:.172,ar:[.37,-.435],av:[.37,.76],R:.365,px:.135,wb:1.195},AX=V(0,.913,-.408),PV=V(0,.86,.455);
// X7.V = {P,Q (vélo), st (guidon), th (manivelle), d (distance), fL,fR (pédales)}
OBJ.t7_vtt=o=>{const g=new THREE.Group(),av=new THREE.Group(),T=(r,m,A,B,G=g)=>{const t=tige(r,m,16);t.relie(V(...A),V(...B));G.add(t);return t},by=VT_.bb,HT=[0,.845,.462],HB=[0,.735,.511],ST=[0,.60,-.125],sy=o.selle,sz=o.sz??-.215;
  T(.020,NOIR,[0,by,0],ST);T(.0145,GRIS,ST,[0,sy-.05,sz+.02]);T(.021,NOIR,[0,.585,-.12],[0,.825,.455]);T(.027,NOIR,[0,by,0],HB);T(.027,NOIR,HB,HT);
  for(const s of[-1,1]){T(.011,NOIR,[s*.025,by,-.03],[s*.068,...VT_.ar]);T(.010,NOIR,[s*.018,.575,-.12],[s*.068,...VT_.ar])}
  {const S=new THREE.Shape();S.moveTo(0,.145);S.bezierCurveTo(.022,.145,.022,.06,.03,.0);S.bezierCurveTo(.04,-.06,.072,-.07,.072,-.115);S.bezierCurveTo(.07,-.14,.03,-.135,0,-.125);S.bezierCurveTo(-.03,-.135,-.07,-.14,-.072,-.115);S.bezierCurveTo(-.072,-.07,-.04,-.06,-.03,0);S.bezierCurveTo(-.022,.06,-.022,.145,0,.145);const G=new THREE.ExtrudeGeometry(S,{depth:.02,bevelEnabled:true,bevelSize:.006,bevelThickness:.012,bevelSegments:4,curveSegments:14});G.rotateX(Math.PI/2);g.add(mesh(G,COUS,0,sy-.012,sz+.03));T(.006,GRIS,[0,sy-.035,sz-.05],[0,sy-.03,sz+.09])}
  // avant : fourche, potence, cintre plat ; tourne autour de l'axe de direction
  const L=(v)=>[v[0]-PV.x,v[1]-PV.y,v[2]-PV.z];g.add(av);av.position.copy(PV);const TA=(r,m,A,B)=>T(r,m,L(A),L(B),av);
  for(const s of[-1,1]){TA(.016,GRIS,[s*.066,.715,.535],[s*.066,.53,.62]);TA(.021,NOIR,[s*.066,.56,.605],[s*.066,...VT_.av])}TA(.019,NOIR,[-.07,.72,.532],[.07,.72,.532]);TA(.017,NOIR,HT,[0,.905,.435]);TA(.018,NOIR,[0,.90,.437],[0,.925,.478]);
  for(const s of[-1,1]){TA(.0125,NOIR,[0,.93,.482],[s*.10,.945,.480]);TA(.011,NOIR,[s*.10,.945,.480],[s*.36,.962,.448]);TA(.0165,COUS,[s*.225,.9535,.4646],[s*.365,.9623,.4474]);TA(.006,ACIER,[s*.20,.935,.495],[s*.275,.925,.525])}
  const roue=()=>{const w=new THREE.Group(),t=mesh(new THREE.TorusGeometry(VT_.R-.029,.029,18,80),NOIR),j=mesh(new THREE.TorusGeometry(VT_.R-.062,.010,10,80),GRIS);t.rotation.y=j.rotation.y=Math.PI/2;w.add(t,j,cyl(.024,.10,GRIS));for(let i=0;i<40;i++){const a=i*Math.PI/20,c=mesh(new THREE.BoxGeometry(.045,.008,.018),NOIR);c.position.set(0,Math.sin(a)*(VT_.R-.001),Math.cos(a)*(VT_.R-.001));c.rotation.x=Math.PI/2-a;w.add(c)}for(let i=0;i<18;i++){const a=i*Math.PI/9,r=tige(.0015,ACIER,6);r.relie(V((i%2?1:-1)*.022,0,0),V(0,Math.sin(a)*(VT_.R-.065),Math.cos(a)*(VT_.R-.065)));r.castShadow=false;w.add(r)}const d=mesh(new THREE.TorusGeometry(.08,.005,8,40),ACIER,.045,0,0);d.rotation.y=Math.PI/2;w.add(d);return w};
  const wr=roue(),wf=roue();wr.position.set(0,...VT_.ar);g.add(wr);wf.position.set(...L([0,...VT_.av]));av.add(wf);
  const P=new THREE.Group();P.position.set(0,by,0);const pl=mesh(new THREE.TorusGeometry(.066,.006,8,50),ACIER,-.05,0,0);pl.rotation.y=Math.PI/2;P.add(pl,cyl(.024,.13,GRIS));for(const s of[1,-1]){const c=tige(.0135,GRIS);c.relie(V(s*.068,0,0),V(s*.084,s*VT_.r,0));const x=cyl(.006,.10,ACIER);x.position.set(s*VT_.px,s*VT_.r,0);P.add(c,x)}g.add(P);for(const y of[.395,.275])T(.004,GRIS,[-.05,y,.0],[-.05,y>.33?.41:.33,VT_.ar[1]]);
  const pe=[1,-1].map(s=>{const b=bloc(.10,.018,.10,NOIR,.012);g.add(b);return[s,b]});
  g.userData.maj=(p,q)=>{const v=q.X7.V,a=v.th*D2R;g.position.copy(v.P);g.quaternion.copy(v.Q);av.quaternion.setFromAxisAngle(AX,v.st*D2R);P.rotation.x=a;wr.rotation.x=wf.rotation.x=v.d/VT_.R;const iv=v.Q.clone().invert();for(const[s,b]of pe){b.position.set(s*VT_.px,by+s*VT_.r*Math.cos(a),s*VT_.r*Math.sin(a));b.quaternion.copy(iv).multiply(s>0?v.fL:v.fR)}};return g};
// terrain : ruban qui suit la hauteur h(distance), recalculé à chaque image. X7.H = fonction z -> hauteur affichée
OBJ.t7_sol=o=>{const g=new THREE.Group(),n=o.n||110,W=o.w||1.0,z0=o.z0??-1.9,z1=o.z1??1.9,P=new Float32Array((n+1)*4*3),I=[];for(let i=0;i<n;i++)for(const[a,b]of[[0,1],[1,2],[3,0]]){const A=4*i+a,B=4*i+b;I.push(A,B,A+4,B,B+4,A+4)}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setIndex(I);const m=BLANC.clone();m.side=2;m.transparent=true;m.opacity=.75;m.flatShading=true;const q=mesh(G,m);q.frustumCulled=false;q.castShadow=false;q.renderOrder=-1;g.add(q);
  const L=[];for(let i=0;i<Math.ceil((z1-z0)/.5);i++){const l=mesh(new THREE.BoxGeometry(W*.98,.004,.02),new THREE.MeshBasicMaterial({color:PAL.filet,transparent:true}));l.castShadow=l.receiveShadow=false;g.add(l);L.push([i*.5,l])}const N_=L.length*.5;
  if(o.pente)g.quaternion.copy(qx(o.pente));g.userData.maj=(p,q)=>{const{H,D}=q.X7,bas=o.bas??-.02;for(let i=0;i<=n;i++){const z=z0+(z1-z0)*i/n,y=Math.max(H(z),.0)+.001;P.set([-W/2,bas,z,-W/2,y,z,W/2,y,z,W/2,bas,z],12*i)}G.attributes.position.needsUpdate=true;G.computeVertexNormals();for(const[z,l]of L){const v=(((z-D)%N_)+N_)%N_+z0,e=.03;l.position.set(0,H(v)+.003,v);l.rotation.x=-Math.atan2(H(v+e)-H(v-e),2*e);l.material.opacity=.6*(1-ss(.72*z1,z1-.05,Math.abs(v)))}};return g};
// hauteur du centre de la roue posée sur le terrain
const roue=(H,z)=>{let m=-9;for(let i=-9;i<=9;i++){const d=i/10*VT_.R;m=Math.max(m,H(z+d)+Math.sqrt(VT_.R**2-d*d))}return m};
// e : {d,H,yr,yf (centres des roues imposés), lean, yaw, st, th, x} ; h : bassin par rapport au boîtier de pédalier, dans le repère vertical
const vtt=(id,o,f)=>geste(id,{famille:'VTT',D:o.D,...o,objets:{t7_vtt:{selle:o.selle??.71},...o.objets}},t=>{const e=f(t),s=o.sexe,H=e.H||(()=>0);let zr=-.435,zf=.76,yr,yf,pi=0;for(let i=0;i<3;i++){yr=e.yr??roue(H,zr);yf=e.yf??roue(H,zf);pi=-Math.asin(cl((yf-yr)/VT_.wb,-.95,.95))/D2R;zr=-.435*c_(pi);zf=.76*c_(pi)}
  const yl=qy(e.yaw||0).multiply(qz(e.lean||0)),Q_=yl.clone().multiply(qx(pi)),up=V(0,VT_.ar[0],0),P=V(e.x||0,yr+(yf-yr)*.435/VT_.wb-VT_.ar[0]+(e.dy||0),0).add(up.clone().applyQuaternion(yl)).sub(up.clone().applyQuaternion(Q_)),M_=v=>v.applyQuaternion(Q_).add(P);
  const th=e.th??90,stq=Q().setFromAxisAngle(AX,(e.st||0)*D2R),BB=M_(V(0,VT_.bb,0)),yw=qy(e.yaw||0),hh=e.hy!=null?[e.h[0],e.hy-BB.y,e.h[2]]:e.h,p=BB.clone().add(V(...hh).applyQuaternion(yw)),q=yw.clone().multiply(qe(e.pit,e.lac||0,e.rol||0)),sp=e.sp||[14,0,0],T=torse(s,A3(p),q,sp),J={},B={},FQ={};
  for(const c of'LR'){const sg=SG[c],a=(th+(sg>0?0:180))*D2R,pa=typeof e.pa==='number'?e.pa:(e.pa?.[c]??4),qf=yl.clone().multiply(qe(pa+(e.suitP?pi*e.suitP:0),sg*7,0)),ax=M_(V(sg*VT_.px,VT_.bb+VT_.r*Math.cos(a),VT_.r*Math.sin(a)));FQ[c]=qf;const kn=e.kn?.[c]||[sg*.30,.25,1];J[c]=jp(A3(ax.add(V(0,.021,0).applyQuaternion(qf))),qf,A3(V(...kn).applyQuaternion(yw)));
    const hp=M_(V(sg*.300,.958+.012,.456-.004).sub(PV).applyQuaternion(stq).add(PV)),tx=V(-sg,-.06,.12).applyQuaternion(stq).applyQuaternion(Q_);B[c]={h:A3(hp),e:A3(V(...(e.co?.[c]||[sg*1,.35,-.55])).applyQuaternion(yw)),t:A3(tx),w:[e.po??-8,0,0,0,1],g:e.g||[0,4]}}
  return{p:A3(p),q,sp,hd:e.hd||[-48,0,0],L:J.L,R:J.R,bL:B.L,bR:B.R,c:.88,X:{V:{P,Q:Q_,st:e.st||0,th,d:e.d||0,fL:FQ.L,fR:FQ.R},H,D:e.d||0}}});
const CV={c:[0,.80,.12],h:1.85,l:2.35,az:58,el:7},FV=['quadriceps','fessiers','avant-bras'],AV_=['ischios','mollets','triceps','lombaires','abdos'];
// bassin de la position d'attaque : [avant-arrière, hauteur au-dessus du pédalier]
const AT={h:[0,.66,-.36],pit:56,sp:[14,0,0],hd:[-56,0,0]};
{ // POSITION D'ATTAQUE sur petites bosses
  const D=2.4,LG=1.6,v=2*LG/D,amp=.035,h=d=>amp*(1-Math.cos(2*Math.PI*d/LG));
  vtt('position-attaque-vtt',{nom:'Position d’attaque en VTT',sexe:'m',D,boucle:1,objets:{t7_sol:{bas:-.03}},fort:FV,aide:AV_,cam:CV,debut:.6,
   etapes:[[0,'Appuis','Debout, pédales à plat, manivelles à l’horizontale.',.2],[.6,'Posture','Hanches en arrière, genoux et coudes fléchis et ouverts.',.8],[1.2,'Souplesse','Bras et jambes absorbent, le buste reste calme.',1.4],[1.8,'Regard','Loin devant, un doigt sur chaque frein.',2.0]]},t=>{const d=v*t,H=z=>h(d+z),y=(h(d-.4)+h(d+.7))/2-amp;return{...AT,d,H,h:[0,.66-.75*y,-.36],pa:2}});
}
{ // RACINES : obstacles ronds, vélo debout et souple
  const D=2.0,LG=1.5,v=2*LG/D,R0=.055,h=d=>{const m=((d%LG)+LG)%LG;let y=0;for(const[c,r]of[[.45,R0],[.98,R0*.72]]){const x=m-c;if(Math.abs(x)<r)y=Math.max(y,Math.sqrt(r*r-x*x)*.9)}return y};
  vtt('racines-vtt',{nom:'Racines et pierriers',sexe:'f',D,boucle:1,lent:.8,objets:{t7_sol:{bas:-.03,n:260}},fort:FV,aide:AV_,cam:CV,debut:.5,
   etapes:[[0,'Approche','Debout, pédales à plat, lâche les freins.',.15],[.5,'Franchissement','Croise la racine bien droit.',.55],[1.0,'Amorti','Bras et jambes souples laissent bouger le vélo.',1.1],[1.5,'Regard','Regarde la suite, pas ta roue.',1.6]]},t=>{const d=v*t,H=z=>h(d+z),m=z=>{let a=0;for(let i=-6;i<=6;i++)a+=roue(H,z+i*.05);return a/13-VT_.R},yy=(roue(H,-.435)*.64+roue(H,.76)*.36)-VT_.R,moy=.03;
    // hauteur des roues adoucie par le pneu et la fourche
    return{...AT,d,H,yr:VT_.R+m(-.435)*.55+(roue(H,-.435)-VT_.R)*.45,yf:VT_.R+m(.76)*.55+(roue(H,.76)-VT_.R)*.45,h:[0,.60-.75*(yy-moy),-.34],pa:2}});
}
{ // MONTÉE RAIDE, assis sur l'avant de la selle
  const D=.86,dev=2.6,pe=13,k=Math.tan(pe*D2R);
  vtt('montee-raide-vtt',{nom:'Montée raide en VTT',sexe:'m',D,boucle:1,lent:.8,selle:1.05,objets:{t7_sol:{bas:-1,z0:-1.6,z1:1.9}},fort:['quadriceps','fessiers','mollets'],aide:['ischios','lombaires','abdos','biceps'],cam:{c:[0,1.18,.02],h:2.25,l:2.5,az:66,el:5},debut:.2,
   etapes:[[0,'Assis devant','Avance sur le bec de selle.',.04],[.22,'Buste baissé','Coudes fléchis vers le bas, poids au milieu du vélo.',.24],[.43,'Cadence','Pédale rond et souple pour garder l’adhérence.',.47],[.65,'Regard','Loin devant, sans tirer sur le guidon.',.7]]},t=>{const th=360*t/D,d=dev/D*t;return{d,H:z=>z*k+.40,th,h:[.004*s_(th),.757,-.340],pit:52,rol:1*s_(th),sp:[26,0,0],hd:[-46,0,0],pa:{L:10+10*Math.cos((th-275)*D2R)-pe*.4,R:10+10*Math.cos((th-95)*D2R)-pe*.4},kn:{L:[.05,.35,1],R:[-.05,.35,1]},co:{L:[.55,-1,-.4],R:[-.55,-1,-.4]}}});
}
{ // VIRAGE À GAUCHE : le vélo penche plus que le corps, pied extérieur en bas
  const D=4.0,W=voie([[0,0],[.75,0],[1.6,1],[2.35,1],[3.25,0],[D,0]]),v=16/3/ D*3;
  vtt('virage-vtt',{nom:'Virage en VTT',sexe:'m',D,boucle:1,objets:{t7_route:{pas:.8,w:.55}},fort:['quadriceps','obliques','avant-bras'],aide:['fessiers','triceps','mollets','abdos'],cam:{...CV,az:24,h:1.95,l:2.0,c:[.03,.74,.05],h:2.1},debut:2.0,
   etapes:[[0,'Avant','Freine avant le virage, position d’attaque.',.4],[.75,'Entrée','Descends le pied extérieur et regarde la sortie.',1.3],[1.6,'Appui','Penche le vélo plus que toi, pousse sur la main intérieure.',2.0],[2.4,'Sortie','Redresse le vélo et remets les pédales à plat.',3.0]]},t=>{const w=W(t);return{...AT,d:v*t,th:90-90*w,lean:-23*w,yaw:9*w,st:6*w,x:-.04*w,h:[mix(0,-.14,w),mix(.66,.645,w),mix(-.36,-.22,w)],pit:mix(56,58,w),co:{L:[1,.35,-.55],R:[-1,mix(.35,-.10,w),mix(-.55,-.9,w)]},rol:-7*w,lac:6*w,sp:[14,8*w,-6*w],hd:[mix(-56,-54,w),24*w,8*w],pa:2,kn:{L:[mix(.30,.75,w),.25,1],R:[mix(-.30,-.02,w),.25,1]}}});
}
{ // ÉQUILIBRE SUR PLACE
  const D=4,vtr=t=>Math.sin(2*Math.PI*t/2);
  vtt('equilibre-vtt',{nom:'Équilibre sur place en VTT',sexe:'m',D,boucle:1,fort:['quadriceps','mollets','abdos'],aide:['obliques','fessiers','avant-bras','épaules'],cam:{...CV,az:42,h:2.0,c:[0,.88,.1]},debut:.5,
   etapes:[[0,'Placement','Debout, pédales à plat, roue légèrement tournée.',.5],[1,'Micro-appuis','Avance et recule de quelques centimètres en dosant la pédale.',1.5],[2,'Regard','Fixe un point devant toi.',2.5],[3,'Calme','Genoux souples, respire.',3.4]]},t=>{const a=vtr(t),b=Math.sin(2*Math.PI*t/4+.6);return{d:.030*a,H:()=>0,th:88+2.2*a,st:24+3*a,lean:1.3*b,h:[-.020*b,.745+.006*a,-.20],pit:38,sp:[12,3,-1.5*b],hd:[-36,-4,0],rol:-1.2*b,pa:4,co:{L:[.9,-.25,-.6],R:[-.9,-.25,-.6]},kn:{L:[.22,.2,1],R:[-.22,.2,1]}}});
}
{ // PUMPTRACK
  const LG=2.7,D=1.7,v=2*LG/D/1,amp=.115,h=d=>amp*(1-Math.cos(2*Math.PI*d/LG)),per=D/2;
  vtt('pumptrack',{nom:'Pumptrack',sexe:'m',D:per*2,boucle:1,lent:.6,objets:{t7_sol:{bas:-.03,z0:-2.1,z1:2.1}},fort:['quadriceps','fessiers','triceps'],aide:['dorsaux','mollets','abdos','avant-bras','ischios'],cam:{...CV,az:76,l:3.0,h:1.95,c:[0,.86,.1]},debut:.42,
   etapes:[[0,'Creux','Pousse avec les jambes et les bras dans le creux.',.02],[per*.28,'Montée','Laisse remonter le vélo vers toi.',per*.32],[per*.5,'Bosse','Allège-toi, jambes et bras pliés sur le sommet.',per*.5],[per*.72,'Descente','Rallonge jambes et bras pour prendre de la vitesse.',per*.8]]},t=>{const d=v*t,H=z=>h(d+z),B0=.36*h(d+.70)+.64*h(d-.40)-amp;
    const c=Math.cos(2*Math.PI*(d+.05)/LG);return{...AT,d,H,h:[0,.665-.80*B0+.03*c,-.33-.03*c],pit:54-4*c,sp:[14-3*c,0,0],hd:[-53+3*c,0,0],pa:2}});
}
{ // FREINAGE
  const D=3.6,F=voie([[0,0],[.6,0],[1.05,1],[2.3,1],[3.0,0],[D,0]]),vv=voie([[0,5],[.7,5],[2.3,2],[3.3,5],[D,5]],[0],[0]),dd=integre2(vv,D),K=.8*Math.round(dd(D)/.8)/dd(D);
  vtt('freinage-vtt',{nom:'Freinage en VTT',sexe:'f',D,boucle:1,objets:{t7_route:{pas:.8,w:.55}},fort:['quadriceps','avant-bras','fessiers'],aide:['triceps','mollets','abdos','lombaires'],cam:{...CV,az:70},debut:1.7,
   etapes:[[0,'Position','Debout, un doigt sur chaque frein.',.3],[.65,'Transfert','Recule et baisse les hanches, talons bas.',.95],[1.1,'Freinage','Dose surtout l’avant, sans bloquer la roue.',1.7],[2.4,'Relâche','Lâche les freins et reviens au centre.',2.9]]},t=>{const w=F(t);return{...AT,d:dd(t)*K,h:[0,mix(.60,.535,w),mix(-.34,-.49,w)],pit:mix(56,60,w),sp:[14,0,0],hd:[mix(-56,-58,w),0,0],pa:mix(2,-14,w),dy:0,g:[0,mix(4,9,w)]}});
}
{ // BUNNY HOP
  const D=2.5,v=4.0,tD=1.0,F=.54,tL=tD+F,LG=v*D,dT=v*1.215,r0=.115,h=d=>{const m=((d%LG)+LG)%LG,x=m-dT;return Math.abs(x)<r0?Math.sqrt(r0*r0-x*x)+.09*(1-ss(r0*.98,r0,Math.abs(x))):0};
  const yf=voie([[0,0],[.70,0],[.86,.17],[1.0,.42],[1.14,.52],[1.29,.45],[1.42,.25],[tL,0],[D,0]]),yr=t=>t<tD||t>tL?0:4.905*(t-tD)*(tL-t);
  const hv=2.15,y1=1.22,hy=t=>t<tD?ha(t):t<tL?y1+hv*(t-tD)-4.905*(t-tD)**2:hb(t),ha=voie([[0,.995],[.25,.985],[.58,.875],[.68,.885],[.86,1.03],[tD,y1]],[0],[hv]),yL=y1+hv*F-4.905*F*F,hb=voie([[tL,yL],[tL+.15,.865],[tL+.30,.865],[tL+.72,.99],[D,.995]],[hv-9.81*F],[0]);
  const hz=voie([[0,-.36],[.30,-.35],[.60,-.36],[.86,-.56],[tD,-.43],[1.18,-.28],[1.38,-.32],[tL,-.36],[D,-.36]]),pit=voie([[0,56],[.25,57],[.58,66],[.86,30],[tD,24],[1.18,44],[1.40,56],[tL,57],[tL+.2,64],[D,56]]),pa=voie([[0,2],[.45,2],[.60,-10],[.84,2],[tD,34],[1.12,46],[1.30,38],[tL,6],[tL+.2,-6],[D,2]]);
  vtt('bunny-hop',{nom:'Bunny hop',sexe:'m',D,boucle:1,lent:.45,objets:{t7_sol:{bas:-.03,z0:-2.2,z1:2.2,n:300}},fort:['quadriceps','fessiers','mollets'],aide:['dorsaux','ischios','lombaires','triceps','abdos'],cam:{...CV,az:74,el:5,c:[0,1.02,.1],h:2.5,l:3.3},debut:1.14,
   etapes:[[0,'Compression','Plie bras et jambes, le vélo reste à plat.',.58],[.68,'Tirage','Hanches en arrière, bras tendus : la roue avant monte.',.90],[tD-.02,'Saut','Saute et pousse le guidon vers l’avant, les pieds remontent.',1.14],[1.24,'En l’air','Le vélo est à plat au-dessus de l’obstacle.',1.27],[tL,'Réception','Pose les deux roues, plie pour amortir.',tL+.16]]},t=>{const d=v*t;return{d,H:z=>h(d+z),yr:VT_.R+yr(t),yf:VT_.R+yf(t),h:[0,0,hz(t)],hy:hy(t),pit:pit(t),sp:[14,0,0],hd:[-pit(t)*.95,0,0],pa:pa(t),co:{L:[1,.1,-.6],R:[-1,.1,-.6]}}});
}
{ // MARCHE : la roue avant reste haute, les deux roues se posent ensemble
  const D=2.7,v=3.4,S=.35,tB=1.15,dE=v*tB,tr=tB+.435/v,F=Math.sqrt(2*S/9.81),tL=tr+F,h=d=>d<dE?S:0;
  const yr=t=>t<tr?S:t<tL?S-4.905*(t-tr)**2:0,yf=voie([[0,S],[tB-.76/v,S],[tr,S-.02],[tr+F*.5,S-.10],[tL+.03,0],[D,0]]);
  const hA=voie([[0,S+.99],[.45,S+.98],[tB-.25,S+.90],[tr,S+.95]],[0],[-.5]),y1=S+.95,yL=y1-.5*F-4.905*F*F,hB=voie([[tL,yL],[tL+.17,.85],[tL+.34,.855],[tL+.8,.985],[D,.99]],[-.5-9.81*F],[0]),hy=t=>t<tr?hA(t):t<tL?y1-.5*(t-tr)-4.905*(t-tr)**2:hB(t);
  const hz=voie([[0,-.36],[.5,-.36],[tB-.2,-.47],[tr,-.52],[tL,-.47],[tL+.25,-.40],[D,-.36]]),pit=voie([[0,56],[.5,57],[tr,58],[tL,54],[tL+.2,63],[tL+.8,56],[D,56]]);
  vtt('drop-vtt',{nom:'Passer une marche',sexe:'f',D,fondu:1,lent:.55,objets:{t7_sol:{bas:-.03,z0:-2.2,z1:2.2,n:320}},fort:['quadriceps','fessiers','avant-bras'],aide:['mollets','triceps','lombaires','abdos'],cam:{...CV,az:72,el:5,c:[0,.98,.1],h:2.35,l:3.3},debut:tr+.12,
   etapes:[[0,'Approche','Debout, pédales à plat, garde un peu de vitesse.',.4],[tB-.40,'Transfert','Recule les hanches et allonge les bras au bord.',tB],[tr-.02,'Chute','Le vélo reste presque à plat, la roue avant ne pique pas.',tr+.14],[tL,'Réception','Pose les deux roues ensemble, plie pour amortir.',tL+.18],[tL+.45,'Suite','Reviens au centre du vélo, regard devant.',tL+.8]]},t=>{const d=v*t,m=(roue(z=>h(d+z),.76)-VT_.R);return{d,H:z=>h(d+z),yr:VT_.R+yr(t),yf:VT_.R+yf(t),h:[0,0,hz(t)],hy:hy(t),pit:pit(t),sp:[14,0,0],hd:[-56,0,0],pa:mix(2,-6,ss(tB-.3,tr,t)*(1-ss(tL+.3,tL+.7,t))),co:{L:[1,.15,-.6],R:[-1,.15,-.6]}}});
}
{ // SAUT SUR TABLE
  const v=4.6,D=3.0,LG=v*D,sl=.36,Hk=.46,x0=3.2,Lr=2*Hk/sl,x1=x0+Lr,Lt=1.28,x2=x1+Lt,Lb=Hk/sl,h=d=>{const x=((d%LG)+LG)%LG;if(x<x0)return 0;if(x<x1){const u=(x-x0)/Lr;return Hk*u*u}if(x<x2)return Hk;const q=(x-x2),e=.5;if(q<Lb-e/2)return Hk-sl*q;if(q<Lb+e/2){const u=(Lb+e/2-q)/e;return sl*e/2*u*u}return 0};
  const c=.435/VT_.wb,wb=VT_.wb,H_=t=>z=>h(v*t+z),ax_=t=>{const H=H_(t);let zr=-.435,zf=.76,yr,yf;for(let i=0;i<3;i++){yr=roue(H,zr);yf=roue(H,zf);const p=Math.asin((yf-yr)/wb);zr=-.435*Math.cos(p);zf=.76*Math.cos(p)}return[yr,yf]};
  const tf=(x1-.72)/v,tr=(x1+.41)/v,pf=(()=>{const[a,b]=ax_(tf);return Math.asin((b-a)/wb)})(),ar=ax_(tr)[0],p1=Math.atan(sl)*1.0,cy=(a,p)=>a+c*wb*Math.sin(p),y0=cy(ar,p1),vy=v*sl*.93;
  let tL=tr+.2;for(;tL<tr+1;tL+=.002){const[a,b]=ax_(tL),y=y0+vy*(tL-tr)-4.905*(tL-tr)**2;if(y<=a+(b-a)*c&&tL>tr+.25)break}const E=ax_(tL),pL=Math.asin((E[1]-E[0])/wb),yE=y0+vy*(tL-tr)-4.905*(tL-tr)**2;
  const P_=voie([[tf,pf],[tr,p1],[tr+(tL-tr)*.5,.05],[tL,pL]]),ax2=t=>{if(t<tf||t>tL)return ax_(t);const p=P_(t);if(t<tr){const a=ax_(t)[0];return[a,a+wb*Math.sin(p)]}const y=y0+vy*(t-tr)-4.905*(t-tr)**2;return[y-c*wb*Math.sin(p),y+(1-c)*wb*Math.sin(p)]},bb=t=>{const[a,b]=ax2(t);return a+(b-a)*c-.035};
  const F=tL-tr,k0=.72,yb0=bb(tr)+k0,kL=.70,vh=(bb(tL)+kL-yb0+4.905*F*F)/F,rA=voie([[0,.66],[x0/v-.1,.64],[x0/v+.30,.52],[tf,.60],[tr,k0]]),rB=voie([[tL,kL],[tL+.16,.54],[tL+.32,.54],[tL+.75,.66],[D,.66]],[0]),hy=t=>t<tr?bb(t)+rA(t):t<tL?yb0+vh*(t-tr)-4.905*(t-tr)**2:bb(t)+rB(t);
  const hz=voie([[0,-.36],[tf,-.38],[tr,-.36],[tr+F*.5,-.32],[tL,-.44],[tL+.4,-.36],[D,-.36]]),pit=voie([[0,56],[x0/v+.3,60],[tf,48],[tr,40],[tr+F*.5,52],[tL,58],[tL+.2,64],[tL+.8,56],[D,56]]);
  vtt('saut-table-vtt',{nom:'Saut sur une table',sexe:'m',D,boucle:1,lent:.5,objets:{t7_sol:{bas:-.03,z0:-2.6,z1:2.6,n:200}},fort:['quadriceps','fessiers','mollets'],aide:['avant-bras','triceps','lombaires','abdos'],cam:{...CV,az:76,el:4,c:[0,1.15,.1],h:2.6,l:4.0,suit:[0,.995,-.36],fs:[0,.45,0]},debut:tr+F*.45,
   etapes:[[0,'Approche','Position d’attaque, regarde la réception.',.4],[x0/v,'Compression','Plie avant la lèvre, puis pousse sur les jambes.',x0/v+.34],[tf+.05,'Décollage','Laisse monter le vélo vers toi.',tr],[tr+.12,'En l’air','Reste au centre, vélo à plat puis tourné vers la réception.',tr+F*.5],[tL-.06,'Réception','Pose les deux roues dans la pente et amortis.',tL+.14]]},t=>{const[a,b]=ax2(t);return{d:v*t,H:H_(t),yr:a,yf:b,h:[0,0,hz(t)],hy:hy(t),pit:pit(t),sp:[14,0,0],hd:[-pit(t),0,0],pa:4,suitP:.5}});
}
}
// ===== SKI, SUITE =====
{
const skiA={l:1.62,w:.07,taille:.35,av:.52,spat:.8,alpin:1};
// virages : yc angle des skis, inc inclinaison des skis, fc part du corps dans l'inclinaison, fy part du buste qui suit les skis, pl planté du bâton
const virage=(id,o)=>{const{s,D,v,yc,pente}=o,ep=.055,LB=o.LB||1.12;geste(id,{famille:'Ski',sexe:s,D,boucle:1,...o.g,objets:{t7_skis:skiA,t7_batons:{r:.035},t7_piste:{pente,l:4.2,w:4.4}}},t=>{const w=2*Math.PI*t/D,yw=yc*Math.sin(w),X={S:{},T:{}},xx=-(v*D/(2*Math.PI))*s_(yc)*.92*o.lat*Math.cos(w),inc=-o.inc*Math.cos(w),flex=Math.abs(Math.cos(w)),Rs=qy(yw),h=o.h0-o.h1*flex,ctr=V(xx,0,0),cote=V(1,0,0).applyQuaternion(Rs),av=V(0,0,1).applyQuaternion(Rs),J={},car=inc*o.car,Rk=Rs.clone().multiply(qz(car));
    for(const c of'LR'){const sg=SG[c],b=ctr.clone().addScaledVector(cote,sg*o.ec).addScaledVector(av,.05*sg*inc/o.inc+.10);b.y=Math.abs(s_(car))*.034;X.S[c]=[b,Rk];J[c]=jp(A3(b.clone().add(V(0,ep,0).applyQuaternion(Rk))),Rk.clone(),A3(V(sg*.02,.25,1).applyQuaternion(Rk)))}
    const p=A3(ctr.clone().add(V(0,h,0).applyQuaternion(Rs.clone().multiply(qz(inc)))).addScaledVector(av,-.10)),yb=yw*o.fy,q=qy(yb).multiply(qz(inc*o.fc)).multiply(qx(o.pit+4*flex)),sp=[14,-yw*o.fy*.2,-inc*o.ang],T0=torse(s,p,q,sp),B={};
    for(const c of'LR'){const sg=SG[c],k=Math.pow(Math.max(0,Math.cos(w-(sg>0?-90:90)*D2R)),o.pp||4)*o.pl,base=V(sg*((o.bx||.40)+.03*k),.17,(o.bx||.40)+.06*k).applyQuaternion(T0.q.clone().slerp(qy(yb),.45)).add(T0.p);base.y+=-.20-.03*k+(o.bx?.08*k:0);const dir=V(sg*.16*(1-k),-1,-.62*(1-k)+.12*k).applyQuaternion(qy(yb*.8)).normalize(),lg=Math.min(LB,k>.5?9:9),T=base.clone().addScaledVector(dir,lg);if(T.y<0){/* la pointe s'arrête dans la neige */const y=base.y,l2=Math.sqrt(Math.max(0,LB*LB-y*y)),hd=V(dir.x,0,dir.z).normalize();T.copy(base).addScaledVector(hd,l2);T.y=0}X.T[c]=T;B[c]=mainB(s,c,T0,A3(base),T,{e:[sg*.8,-.6,-.6]})}
    X.D=v*.9*t;return{p,q,sp,hd:[-22,-yb*.5,-inc*(o.fc*.4)],L:J.L,R:J.R,bL:B.L,bR:B.R,cL:.92-.5*B.L.ouv,cR:.92-.5*B.R.ouv,X,I:qx(pente)}})};
virage('virage-court',{s:'f',LB:.98,bx:.36,D:1.55,v:4.6,yc:36,pente:16,inc:17,lat:.6,h0:.76,h1:.085,car:1.35,ec:.095,fc:.35,fy:.10,ang:.15,pit:28,pl:.85,pp:2,g:{nom:'Virages courts',lent:.8,fort:['quadriceps','obliques','fessiers'],aide:['adducteurs','abdos','mollets','ischios'],cam:{c:[0,.70,.05],h:2.1,l:2.9,az:14,el:9},debut:.40,
   etapes:[[0,'Courbe courte','Les jambes tournent, le buste reste face à la pente.',.03],[.30,'Planté','Plante le bâton, il donne le rythme.',.39],[.50,'Pivot','Les skis passent sous toi et changent de côté.',.62],[1.0,'Enchaîne','Même rythme de l’autre côté, mains devant.',1.16]]}});
virage('virage-coupe',{s:'m',D:3.8,v:5.6,yc:30,pente:11,inc:38,lat:.42,h0:.84,h1:.13,car:1.32,ec:.165,fc:.52,fy:.72,ang:.32,pit:32,pl:.0,g:{nom:'Virages coupés',lent:.8,fort:['quadriceps','fessiers','adducteurs'],aide:['obliques','ischios','abdos','mollets'],cam:{c:[0,.70,.05],h:1.95,l:3.0,az:16,el:8},debut:.02,
   etapes:[[0,'Carres','Skis écartés à la largeur du bassin, bien sur la tranche.',.04],[.6,'Transition','Les skis repassent à plat sous le corps.',.95],[1.2,'Inclinaison','Bascule les genoux et le bassin, sans pousser les talons.',1.45],[1.75,'Trace','Laisse les carres tourner, buste au-dessus du ski extérieur.',1.92]]}});
{ // BOSSES : le terrain ondule, les jambes plient et déplient, le buste reste calme
  const s='m',D=1.5,LG=2.7,v=2*LG/D,am=.13,pente=14,ep=.055,LB=1.06,h=d=>am*(1-Math.cos(2*Math.PI*d/LG)),yc=24;
  geste('bosses',{nom:'Bosses',famille:'Ski',sexe:s,D,boucle:1,lent:.7,objets:{t7_skis:skiA,t7_batons:{r:.035},t7_sol:{pente,w:1.7,bas:-.05,z0:-2.4,z1:2.4}},fort:['quadriceps','fessiers','abdos'],aide:['ischios','mollets','lombaires','obliques'],cam:{c:[0,.80,.05],h:2.3,l:3.0,az:56,el:7},debut:.375,
   etapes:[[0,'Creux','Déplie les jambes pour garder le contact.',.02],[.16,'Montée','Plie en montant, bâton devant toi.',.26],[.33,'Sommet','Jambes pliées, plante le bâton et tourne les skis.',.375],[.50,'Descente','Déplie à nouveau, spatules vers le bas.',.58]]},t=>{
   const d=v*t,H=z=>h(d+z),w=2*Math.PI*t/D,yw=yc*Math.sin(w+.25-Math.PI/2),Rs=qy(yw),sl=z=>(H(z+.40)-H(z-.32))/.72,X={S:{},T:{},H,D:d},J={},B={},inc=-9*Math.sin(w-.4);
   const base0=.055,pose1=(x,z)=>{const a=-Math.atan(sl(z))/D2R;let y=-9;for(let i=-6;i<=6;i++){const l=i*.11;y=Math.max(y,H(z+l*c_(a))+l*s_(a))}return{a,y}};
   for(const c of'LR'){const sg=SG[c],x=sg*.085*c_(yw),z=.10-sg*.085*s_(yw)*-1*-1,{a,y}=pose1(x,z),R=Rs.clone().multiply(qx(a)).multiply(qz(inc)),b=V(x,y+Math.abs(s_(inc))*.034,z);X.S[c]=[b,R];J[c]=jp(A3(b.clone().add(V(0,ep,0).applyQuaternion(R))),R.clone(),A3(V(sg*.03,.3,1).applyQuaternion(R)))}
   const y0=pose1(0,.1).y,fx=y0/(2*am),p=[0,.85+.05*y0+ep,-.17-.09*fx],q=qe(30+7*fx,yw*.08,0),sp=[14+4*fx,0,0],T0=torse(s,p,q,sp);
   for(const c of'LR'){const sg=SG[c],k=Math.pow(Math.max(0,Math.cos(w-(sg>0?90:270)*D2R)),4),b=V(sg*.37,.165+.02*k,.44+.09*k).applyQuaternion(T0.q.clone().slerp(qx(0),.5)).add(T0.p);b.y-=.17;const dir=V(sg*.14*(1-k),-1,-.55*(1-k)+.22*k).normalize(),T=b.clone().addScaledVector(dir,LB),g=H(T.z);if(T.y<g){T.y=g;const e=T.clone().sub(b).normalize();T.copy(b).addScaledVector(e,LB);if(T.y<g)T.y=g}X.T[c]=T;B[c]=mainB(s,c,T0,A3(b),T,{e:[sg*.8,-.6,-.6]})}
   return{p,q,sp,hd:[-30-5*fx,0,0],L:J.L,R:J.R,bL:B.L,bR:B.R,cL:.92-.5*B.L.ouv,cR:.92-.5*B.R.ouv,X,I:qx(pente)}});
}
{ // MONTÉE EN PEAUX : le ski glisse sans quitter la neige, talon libre
  const s='f',D=1.7,pa=.92,pente=-13,ep=.045,ap=.62,Vs=pa/D,zI=.12,zE=zI-pa*ap,Pz=cyc([[0,zI],[.2,zI-pa*.2],[.42,zI-pa*.42],[ap,zE],[.70,zE+.03],[.84,zE+.42],[.95,zI+.035]]),pz=u=>{const m=mod1(u);return m<=ap?zI-pa*m:Pz(m)},Pt=cyc([[0,0],[.34,0],[.50,12],[ap,30],[.70,36],[.84,14],[.95,0]]);
  const bt=baton({LB:1.16,Vc:pa,uP:.97,uF:1.52,zt0:.12,xh:.235,xt:.27,Hy:voie([[.97,1.10],[1.22,1.03],[1.52,.93]]),lib:z=>[[.60,[.25,.92,z-.02]],[.72,[.25,.93,.12]],[.86,[.24,1.05,.38]],[.94,[.235,1.12,.44]]],phi:[[.60,46],[.72,42],[.86,33],[.94,22]]});
  geste('montee-en-peaux',{nom:'Montée en peaux',famille:'Ski',sexe:s,D,boucle:1,lent:.9,objets:{t7_skis:{l:1.62,w:.078,av:.55,spat:.9},t7_batons:{r:.035},t7_piste:{pente,l:4.2,w:1.7}},fort:['fessiers','quadriceps','fléchisseurs'],aide:['mollets','triceps','ischios','abdos'],cam:{c:[0,.86,.05],h:2.1,l:2.6,az:72,el:5},debut:.03,
   etapes:[[0,'Appui','Poids sur le ski avant, buste droit.',.1],[.36*D,'Déroulé','Le talon se soulève, la fixation pivote.',.56*D],[.64*D,'Glisse','Fais glisser le ski vers l’avant, sans le lever.',.78*D],[.9*D,'Bâtons','Bâton et ski opposés, pas courts et réguliers.',.98*D]]},t=>{
   const u=t/D,co=Math.cos(2*Math.PI*u),X={S:{},T:{},D:Vs*t},J={},B={},p=[.028*Math.cos(2*Math.PI*(u-ap/2)),.855-.010*Math.cos(4*Math.PI*(u-.06))+0,-.03],q=qe(20,-4*co,1.5*Math.cos(2*Math.PI*(u-ap/2))),sp=[3,8*co,0],T0=torse(s,p,q,sp);
   for(const c of'LR'){const w=c==='L'?u:u+.5,sg=SG[c],b=V(sg*.105,ep,pz(w)),P=Pt(w);X.S[c]=[b.clone().sub(V(0,ep,0)),qx(0)];J[c]=jp(A3(b.clone().add(V(0,.010*ss(5,30,P),0))),qe(P,sg*2,0),[sg*.05,.1,1])}
   for(const c of'LR'){const{H,T}=bt(c==='L'?u+.5:u,c);X.T[c]=T;B[c]=mainB(s,c,T0,H,T,{ec:.3})}
   return{p,q,sp,hd:[-14,-4*co,0],L:J.L,R:J.R,bL:B.L,bR:B.R,cL:.9-.4*B.L.ouv,cR:.9-.4*B.R.ouv,X,I:qx(pente)}});
}
}
// ===== ESCALADE, SUITE =====
{
const mv=(u,a,b)=>{const m=mod1(u-a),d=b-a;return{n:Math.floor(u-a)+(m<d?ss(0,1,m/d):1),k:m<d?Math.sin(Math.PI*m/d):0}},M_G={RF:[.03,.20],RH:[.29,.46],LF:[.53,.70],LH:[.79,.96]};
// grimpe un appui à la fois, mur qui défile ; o : S avancée par cycle, dz distance du bassin, dy bassin, hy mains, pit buste, lac lacet
const grimpe=(id,o)=>{const{s,D,S}=o,Z=.42,hipY=u=>{const m=mod1(u*2);return .90+(o.dy||0)+S*(Math.floor(u*2)+ss(.38,.94,m))/2},yR=1.71+(o.hy||0),yL=yR+S/2,fR=o.f0||0,fL=fR+S/2;
  geste(id,{famille:'Escalade',sexe:s,D,boucle:1,...o.g,objets:{t7_pan:{z:Z,h:3.0,per:S,inc:o.inc||0,nu:0,prises:o.lisse?[[.215,mod1((yL-1.7)/S)*S-.0+.0,'main',.8],[-.215,mod1((yR-1.7)/S)*S,'main',.8]]:[[.215,yL-Math.floor(yL/S)*S-.02,'main'],[-.215,yR-Math.floor(yR/S)*S-.02,'main']]}}},t=>{const u=t/D,d=S*u,up=.12+(o.up||0),by=hipY(u)-d+up,sx=(o.sx||.075)*cyc([[.0,.9],[.20,1],[.42,-.2],[.52,-.95],[.70,-1],[.92,.2]])(u),p=[sx,by,Z-(o.dz||.32)],lac=(o.lac??1)*cyc([[0,0],[.40,7],[.55,2],[.90,-7]])(u),q=qe(o.pit??7,lac,0),sp=[o.sp??4,0,0],B={},J={},cc={};
    for(const c of'LR'){const sg=SG[c],h=mv(u,...M_G[c+'H']),k=mv(u,...M_G[c+'F']),yh=(c==='R'?yR:yL)+S*h.n-d+up,yf=(c==='R'?fR:fL)+S*k.n-d+up+.036,kh=h.k*(o.eh||1),kf=k.k*(o.ef||1);
      B[c]=prise(sg,sg*.22,yh+.01*h.k,Z-.075-.13*kh,{e:o.e?[sg*o.e[0],o.e[1],o.e[2]]:[sg*.45,-1,-.3],d:o.d});cc[c]=mix(.52,.12,ss(.1,.6,h.k));
      const ou=mix(o.ou??48,(o.ou??48)*.8,k.k);J[c]=jp([sg*((o.xf||.20)-.02*k.k),yf+.035*k.k,Z-(o.zf||.092)-.13*kf],qe(mix(o.tal??-4,24,k.k),sg*ou,0),[sg*(o.kx||1),.30,mix(o.kz||.45,.15,k.k)])}
    const r={p,q,sp,hd:[cyc([[0,2],[.10,22],[.28,-16],[.44,-20],[.60,22],[.78,-16],[.95,-20]])(u)+(o.hd||0),-lac+cyc([[0,0],[.10,-14],[.35,-12],[.60,14],[.86,12]])(u),0],L:J.L,R:J.R,bL:B.L,bR:B.R,cL:cc.L,cR:cc.R,B:[0,d-up]};if(o.inc)r.I=qx(o.inc);return r})};
const FG=['avant-bras','dorsaux','quadriceps'],AG=['biceps','fessiers','mollets','abdos'],CG={c:[0,1.28,.12],h:2.5,l:1.9,az:214,el:4};
// DALLE : mur incliné, bassin loin, poids sur les pieds
grimpe('dalle',{s:'f',D:4.6,S:.30,up:.16,inc:22,dz:.43,dy:-.115,hy:-.19,pit:-9,sp:6,tal:-52,ou:14,zf:.082,xf:.135,kx:.35,kz:1,sx:.06,lac:.5,ef:.7,hd:4,lisse:1,g:{nom:'Grimper en dalle',fort:['mollets','quadriceps'],aide:['fessiers','avant-bras','abdos'],cam:{c:[0,1.18,.55],h:2.45,l:2.2,az:240,el:5},debut:.36*4.6,
   etapes:[[0,'Pied','Petit pas, pose l’avant du pied, talon bas.',.12*4.6],[.24*4.6,'Équilibre','Hanches éloignées du mur, le poids reste sur les pieds.',.40*4.6],[.5*4.6,'Autre pied','Monte sans te coller au rocher.',.62*4.6],[.74*4.6,'Mains','Les mains gardent l’équilibre, elles tirent peu.',.90*4.6]]}});
// PIEDS SILENCIEUX : cadrage sur les pieds
grimpe('pieds-silencieux',{s:'m',D:5.2,S:.42,ef:.85,g:{nom:'Pieds silencieux',fort:['mollets','quadriceps','fléchisseurs'],aide:['fessiers','abdos','avant-bras'],cam:{c:[0,1.10,.10],h:2.35,l:1.7,az:226,el:8},debut:.12*5.2,
   etapes:[[0,'Regarde','Garde les yeux sur la prise jusqu’à la pose.',.08*5.2],[.13*5.2,'Pose','Pose la pointe doucement, un seul contact, sans bruit.',.19*5.2],[.24*5.2,'Charge','Mets ton poids sur le pied, puis monte.',.40*5.2],[.5*5.2,'Autre pied','Même précision de l’autre côté.',.62*5.2]]}});
{ // DÉVERS : bras tendus au repos, bassin contre le mur, extension d'une main
  const s='m',D=5.0,Z=.40,I=-28,W=voie([[0,0],[.6,0],[1.6,1],[3.1,1],[4.2,0],[D,0]]),M=voie([[0,0],[1.35,0],[2.05,1],[2.85,1],[3.6,0],[D,0]]);
  geste('devers',{nom:'Grimper en dévers',famille:'Escalade',sexe:s,D,objets:{t7_pan:{z:Z,h:2.75,inc:I,prises:[[.24,1.93,'main'],[-.24,1.93,'main'],[-.16,2.33,'main'],[.30,.60,'pied',1.2],[-.32,.44,'pied',1.2]]}},fort:['avant-bras','dorsaux','abdos'],aide:['fessiers','ischios','biceps','quadriceps'],cam:{c:[0,1.18,-.32],h:2.45,l:2.2,az:236,el:2},debut:2.4,
   etapes:[[0,'Repos','Bras tendus, pieds actifs, le corps suspendu sous les prises.',.3],[.6,'Bassin','Pousse sur les pieds et rapproche le bassin du mur.',1.3],[1.6,'Extension','Les pieds tirent et poussent, la main monte.',2.4],[3.2,'Retour','Reviens bras longs, sans relâcher les pieds.',4.2]]},t=>{
   let y0=.88;for(let i=0;i<14;i++){const T=torse(s,[0,y0,Z-.36],qe(6),[4,0,0]),H=V(.24,1.95,Z-.075);y0+=(H.clone().add(V(0,-.085,0)).distanceTo(epaule(s,'L',T,H,[4,0]))-.545)*.9}
   const w=W(t),m=M(t),k=Math.sin(Math.PI*m),q=qe(mix(6,3,w),mix(0,22,w),0),p=[mix(0,.05,w),mix(y0,1.17,w)+.02*m,Z-mix(.36,.205,w)],sp=[4-6*w,mix(0,6,w),0],h0=[-.24,1.95,Z-.075],h1=[-.16,2.35,Z-.075],hR=mx(h0,h1,m);hR[2]-=.11*k;
   return{p,q,sp,hd:[mix(-14,-24,w),mix(0,-20,w),0],L:jp([.30,.636,Z-.090],qe(4,44,0),[1,.2,mix(.35,.3,w)]),R:jp([-.32,.476,Z-.090],qe(4+8*w,mix(-44,-30,w),0),[mix(-1,-.75,w),.2,mix(.35,.45,w)]),bL:prise(1,.24,1.95,Z-.075,{e:[mix(.75,.85,w),-.8,-.35]}),bR:prise(-1,...hR,{e:[-.7,-.8,-.35]}),cL:.52,cR:mix(.52,.14,ss(.1,.6,k)),B:[0,0],I:qx(I)}});
}
{ // BRAS TENDUS : les mains ne bougent pas, les pieds montent et le bassin se déplace sous les prises
  const s='f',D=6.4,Z=.42,yh=1.93,xh=.20,A=voie([[0,0],[.7,0],[1.5,1],[3.9,1],[4.7,0],[D,0]]),B_=voie([[0,0],[1.9,0],[2.7,1],[5.0,1],[5.8,0],[D,0]]),X=voie([[0,0],[.6,.95],[1.5,.95],[1.95,-.95],[2.7,-.95],[3.3,0],[3.8,-.95],[4.7,-.95],[5.05,.95],[5.8,.95],[D,0]]),L=.468;
  geste('bras-tendus',{nom:'Grimper bras tendus',famille:'Escalade',sexe:s,D,objets:{t7_pan:{z:Z,h:2.6,prises:[[xh,yh-.02,'main'],[-xh,yh-.02,'main'],[.24,.12,'pied',1.2],[-.24,.12,'pied',1.2],[.30,.40,'pied',1.2],[-.30,.40,'pied',1.2]]}},fort:['avant-bras','fessiers','quadriceps'],aide:['obliques','dorsaux','fléchisseurs','mollets'],cam:{c:[0,1.12,.12],h:2.35,l:1.8,az:214,el:4},debut:3.3,
   etapes:[[0,'Suspension','Bras longs, épaules actives, genoux souples.',.1],[.6,'Transfert','Le bassin se déplace au-dessus d’un pied, l’autre monte.',1.1],[1.8,'Autre côté','Même chose de l’autre côté, les coudes ne plient pas.',2.3],[2.9,'Accroupi','Jambes chargées, bras toujours tendus : c’est là que tu te reposes.',3.3],[3.7,'Retour','Redescends les pieds un par un.',4.4]]},t=>{
   const a=A(t),b=B_(t),x=.075*X(t),lac=-7*X(t),q=qe(4,lac,-5*X(t)),sp=[4,0,0],zb=Z-.33;let y=.88;
   // hauteur du bassin telle que le bras le plus éloigné soit tendu
   for(let i=0;i<14;i++){const p=[x,y,zb],T=torse(s,p,q,sp);let m=0;for(const c of'LR'){const H=V(SG[c]*xh,yh,Z-.075);m=Math.max(m,H.clone().add(V(0,-.085,0)).distanceTo(epaule(s,c,T,H,[4,0])))}y+=(m-L+.004)*.9}
   const p=[x,y,zb],F=(c,u)=>{const sg=SG[c],k=Math.sin(Math.PI*u),f=mx([sg*.24,.152,Z-.09],[sg*.30,.432,Z-.09],u);f[2]-=.12*k;f[1]+=.03*k;return jp(f,qe(mix(-2,14,k),sg*mix(40,46,u),0),[sg*1,.25,.45])};
   return{p,q,sp,hd:[t<2.8||t>3.7?8:-10,-lac*.5,0],L:F('L',b),R:F('R',a),bL:prise(1,xh,yh,Z-.075,{e:[.7,-.6,-.4]}),bR:prise(-1,-xh,yh,Z-.075,{e:[-.7,-.6,-.4]}),c:.52,B:[0,0]}});
}
{ // CAMPUS : réglettes, sans les pieds
  OBJ.t7_campus=o=>{const g=new THREE.Group(),Z=o.z,W=.8,H=3.1,m=BLANC.clone();m.transparent=true;const b=mesh(new THREE.BoxGeometry(W,H,.05),m,0,H/2,Z+.026);b.castShadow=false;g.add(b);const L=[];for(let i=0;i<19;i++){const r=bloc(W*.92,.036,.034,BLEU,.006);g.add(r);L.push([i,r])}g.quaternion.copy(qx(o.inc));g.userData.maj=(p,q,an)=>{const v=1-.86*ss(-.2,.15,Math.cos(an*D2R));m.opacity=.55*v;m.depthWrite=false;const N_=19*o.e;for(const[i,r]of L){const y=(((i*o.e+o.y0-q.B[1])%N_)+N_)%N_;r.position.set(0,y,Z-.017);r.visible=y>.5&&y<H-.05}};return g};
  const s='m',D=2.8,e=.165,S=4*e,Z=.36,I=-14,mvC=(u,a,b)=>{const m=mod1(u-a),d=b-a;return{n:Math.floor(u-a)+(m<d?ss(0,1,m/d):1),k:m<d?Math.sin(Math.PI*m/d):0}},yR=13*e+.018,yL=11*e+.018;
  // le corps monte de façon continue, un peu plus vite avant chaque départ de main
  const mont=u=>{const m=mod1(u*2);return S*(Math.floor(u*2)+ss(.0,.86,m))/2};
  geste('campus',{nom:'Campus, sans les pieds',famille:'Escalade',sexe:s,D,boucle:1,lent:.8,objets:{t7_campus:{z:Z,inc:I,e,y0:0}},fort:['dorsaux','avant-bras','biceps'],aide:['abdos','épaules','trapèzes'],cam:{c:[0,1.48,-.20],h:2.6,l:1.9,az:218,el:0},debut:.34*D,
   etapes:[[0,'Traction','Sans les pieds, tire avec le dos. Réservé aux grimpeurs confirmés.',.10*D],[.22*D,'Main gauche','La main basse part vers la réglette du haut.',.34*D],[.5*D,'Reprise','Reprends la traction, les coudes ne se verrouillent jamais.',.60*D],[.72*D,'Main droite','Même mouvement de l’autre côté, corps gainé.',.84*D]]},t=>{
   const u=t/D,d=S*u,by=1.155+mont(u)-d,r2=2*Math.PI*u,p=[.030*Math.sin(r2+.3),by,Z-.45+.012*Math.cos(2*r2)],q=qe(12,-7*Math.sin(r2+.3),0),sp=[3,0,0],B={},cc={};
   for(const c of'LR'){const sg=SG[c],h=mvC(u,...(c==='L'?[.24,.43]:[.74,.93])),y=(c==='L'?yL:yR)+S*h.n-d;B[c]=prise(sg,sg*.17,y,Z-.050-.06*h.k,{e:[sg*1,-.8,-.30],d:[0,1,.0],g:[-2,0]});cc[c]=mix(.42,.10,ss(.1,.6,h.k))}
   const lg=sg=>({a:14+5*Math.cos(2*r2+.5)+sg*3*Math.sin(r2),k:46+6*Math.cos(2*r2+1.2),pf:26,ab:2});
   return{p,q,sp,hd:[-22,0,0],L:lg(1),R:lg(-1),bL:B.L,bR:B.R,cL:cc.L,cR:cc.R,B:[0,d],I:qx(I)}});
}
{ // BLOCAGE À 90°
  const s='m',Y=2.12,D=4;
  geste('blocage-90',{nom:'Blocage à 90 degrés',famille:'Escalade',sexe:s,D,boucle:1,objets:{t7_poutre:{y:Y+.012,z:.022}},fort:['biceps','dorsaux','avant-bras'],aide:['abdos','trapèzes','épaules'],cam:{c:[0,1.42,.02],h:2.35,l:1.55,az:222,el:1},debut:1,
   etapes:[[0,'Position','Coudes pliés à angle droit, épaules basses.',.4],[2,'Maintien','Corps gainé et immobile, respire calmement.',2.6]]},t=>{const r=Math.sin(2*Math.PI*t/D),b=sg=>({h:[sg*.225,Y-.012,.012],e:[sg*.42,-1,-.15],t:[-sg,0,0],w:[0,1,0,1,.0],g:[-8,0]});return{p:[0,1.168+.003*r,-.17],q:qx(4),sp:[3+1.2*r,0,0],hd:[-10,0,0],L:{a:26,k:58,pf:22,ab:1},R:{a:26,k:58,pf:22,ab:1},bL:b(1),bR:b(-1),c:.42}});
}
}
// ===== MARCHE EN MONTAGNE ET TRAIL, SUITE =====
{
// jambe résolue : hanche, genou, cheville pour un pied posé
const jambeK=(s,c,p,q,j)=>{const r=sq(s)[c],H=r.hip.clone().applyQuaternion(q).add(V(...p)),A=j.b.clone().sub(r.ball.clone().applyQuaternion(j.qf)),d=A.clone().sub(H),l=Math.min(d.length(),(r.l1+r.l2)*.9985);d.normalize();const co=cl((r.l1**2+l*l-r.l2**2)/(2*r.l1*l),-1,1),k=V(...j.k);k.addScaledVector(d,-k.dot(d)).normalize();return{H,k,K:H.clone().addScaledVector(d,r.l1*co).addScaledVector(k,r.l1*Math.sqrt(1-co*co))}};
const marche=(id,s,g,o,f)=>geste(id,{famille:'Trail',sexe:s,D:g.T,boucle:1,...o,objets:{t7_orteils:1,...(g.pe?{t7_piste:{pente:-g.pe,l:4.2,w:1.7}}:{t7_route:{pas:g.T*g.V/3,w:.5}}),...o.objets}},t=>{const m=marcher(s,t,g),r=f(m,t);if(g.pe)r.I=qx(-g.pe);r.X={D:g.V*t,O:m.O,...r.X};return r});
const EM=['fessiers','quadriceps','mollets'],AM=['ischios','lombaires','abdos'];
{ // MAINS SUR LES CUISSES
  const s='m',g={pe:17,T:1.24,V:.82,ap:.62,za:.23,y0:.845,dy:.012,pz:-.02,lean:52,sp:14,hd:-44,x:.085,lac:3,ro:1,dx:.02,ou:4,P:voie([[0,4],[.10,2],[.36,3],[.50,18],[.62,46]]),vol:[[.26,-.26,.085,44],[.52,.0,.10,18],[.80,.235,.055,4]]};
  marche('montee-marche',s,g,{nom:'Montée en marchant, mains sur les cuisses',lent:.85,fort:EM,aide:['triceps',...AM],cam:{c:[0,.80,.12],h:1.95,l:2.3,az:68,el:5},debut:.24*g.T,
   etapes:[[0,'Pose','Pied à plat, mains au-dessus des genoux.',.05*g.T],[.14*g.T,'Poussée','Grande poussée, la main appuie sur la cuisse.',.30*g.T],[.45*g.T,'Passage','Garde le dos long, regard quelques mètres devant.',.52*g.T],[.64*g.T,'Relais','L’autre jambe et l’autre main poussent à leur tour.',.80*g.T]]},m=>{
   const b=(c,j)=>{const{H,K,k}=jambeK(s,c,m.p,m.q,j),ax=K.clone().sub(H).normalize(),n=k.clone().addScaledVector(ax,-k.dot(ax)).normalize(),sg=SG[c],P=H.clone().lerp(K,.72).addScaledVector(n,.088).add(V(sg*.012,0,0)),f=ax.clone().multiplyScalar(.75).add(V(-sg*.55,0,0)).normalize();return{h:A3(P),e:[sg*1,.1,-.45],t:A3(V(-sg,0,0).addScaledVector(ax,-.7).normalize()),w:[0,1,...A3(f)],g:[2,6]}};
   return{p:m.p,q:m.q,sp:m.sp,hd:m.hd,L:m.L,R:m.R,bL:b('L',m.L),bR:b('R',m.R),c:.16}});
}
{ // MONTÉE AVEC BÂTONS
  const s='f',g={pe:15,T:1.16,V:.92,ap:.62,za:.235,y0:.79,dy:.012,pz:-.02,lean:28,sp:6,hd:-22,x:.075,lac:5,dx:.02,P:voie([[0,2],[.10,0],[.38,2],[.50,18],[.62,46]]),vol:[[.26,-.28,.08,44],[.52,.0,.09,16],[.80,.25,.05,2]]};
  const bt=baton({LB:1.06,Vc:g.V*g.T,uP:.98,uF:1.50,zt0:.10,xh:.245,xt:.275,Hy:voie([[.98,.975],[1.20,.90],[1.50,.80]]),lib:z=>[[.58,[.26,.82,z-.03]],[.70,[.26,.83,.12]],[.84,[.25,.93,.36]],[.94,[.245,.99,.47]]],phi:[[.58,48],[.70,47],[.84,38],[.94,28]]});
  marche('montee-batons',s,g,{nom:'Montée avec bâtons',lent:.8,objets:{t7_batons:{r:.022}},fort:EM,aide:['triceps','dorsaux','ischios','abdos'],cam:{c:[0,.80,.02],h:1.95,l:2.3,az:68,el:5},debut:.06*g.T,
   etapes:[[0,'Planté','Plante le bâton à côté du pied opposé.',.03*g.T],[.15*g.T,'Poussée','Pousse vers l’arrière avec le bras et la jambe.',.30*g.T],[.45*g.T,'Fin de poussée','Tends la jambe, main légère sur la poignée.',.50*g.T],[.62*g.T,'Retour','Le bâton revient devant sans être lancé.',.82*g.T]]},m=>{
   const X={T:{}},B={};for(const c of'LR'){const{H,T}=bt(c==='L'?m.u+.5:m.u,c);X.T[c]=T;B[c]=mainB(s,c,m.T,H,T,{ec:.3})}return{...m,bL:B.L,bR:B.R,cL:.88-.4*B.L.ouv,cR:.88-.4*B.R.ouv,X}});
}
{ // MONTÉE RAIDE EN RANDONNÉE : petits pas à plat
  const s='f',g={pe:18,T:1.45,V:.55,ap:.64,za:.10,y0:.79,dy:.010,pz:-.02,lean:32,sp:6,hd:-22,x:.085,lac:4,dx:.028,ou:10,P:voie([[0,2],[.10,0],[.46,0],[.56,8],[.64,22]]),vol:[[.28,-.24,.07,24],[.54,-.05,.09,8],[.80,.11,.05,2]]};
  marche('montee-raide-rando',s,g,{nom:'Montée raide, petits pas',famille:'Marche',lent:1,fort:EM,aide:AM,cam:{c:[0,.80,.05],h:1.95,l:2.2,az:66,el:5},debut:.25*g.T,
   etapes:[[0,'Pose','Petit pas, pied bien à plat.',.05*g.T],[.16*g.T,'Poussée','Monte sur la jambe avant, sans sauter.',.32*g.T],[.46*g.T,'Passage','L’autre pied avance bas et sans se presser.',.54*g.T],[.66*g.T,'Allure','Régulière : tu dois pouvoir parler.',.82*g.T]]},m=>{
   const o={a0:-8,am:16,fl:36,df:8,ec:.18,rc:.02};return{...m,bL:pendule(s,'L',m.T,-m.co,o),bR:pendule(s,'R',m.T,m.co,o),c:.3}});
}
// sac à dos fixé au haut du dos
OBJ.t7_sac=()=>{const g=new THREE.Group(),q=new THREE.Group(),b=bloc(.30,.50,.17,BLEU,.06),h=bloc(.29,.10,.19,NOIR,.05),f=bloc(.22,.24,.06,NOIR,.03);b.position.set(0,.015,-.190);h.position.set(0,.285,-.18);f.position.set(0,-.06,-.295);q.add(b,h,f);g.add(q);const br=[-1,1].map(()=>Array.from({length:27},()=>{const t=tige(.0165,NOIR,12);g.add(t);return t})),ce=Array.from({length:16},()=>{const t=tige(.0165,NOIR,12);g.add(t);return t});let R_=null;const v=V(),o_=V(),jo=[...br,ce].map(L=>L.map(()=>{const b=mesh(new THREE.SphereGeometry(.0166,12,8),NOIR,0,0,0);g.add(b);return b}));
  // sangles posées sur la peau : quelques sommets du corps choisis au repos, puis suivis avec le squelette
  const choisit=p=>{const G=p.mesh.geometry.attributes,P=G.position.array,h=p.h,S=h['upperarm01.L'],Hc=h['upperleg01.L'],bon=[];for(let i=0;i<N;i++){let w=0;for(let k=0;k<4;k++)if(/arm|wrist|finger|leg0|foot|toe|head/.test(OS[G.skinIndex.array[4*i+k]]))w+=G.skinWeight.array[4*i+k];if(w<150)bon.push(i)}
    const max=(f)=>{let b=-1,m=-1e9;for(const i of bon){const q=f(P[3*i],P[3*i+1],P[3*i+2]);if(q>m){m=q;b=i}}return b},dev=(s,x,y)=>max((X,Y,Z)=>Z-9*Math.hypot(X-s*x,Y-y)),der=(s,x,y)=>max((X,Y,Z)=>-Z-9*Math.hypot(X-s*x,Y-y)),haut=(s,x,z)=>max((X,Y,Z)=>Y-9*Math.hypot(X-s*x,Z-z)-(Y>S.y+.10?9:0)),k=S.x/.2,b=S.x*.56;
    const bre=s=>[der(s,b,S.y-.03),haut(s,b,S.z-.035),haut(s,b,S.z+.015),dev(s,b*1.0,S.y-.035),dev(s,b*1.05,S.y-.09),dev(s,b*1.15,S.y-.15),dev(s,b*1.32,S.y-.21),max((X,Y,Z)=>s*X-6*Math.hypot(Y-(S.y-.27),(Z-S.z-.02)))];
    const y0=Hc.y+.10,cei=Array.from({length:16},(_,i)=>{const a=(i+.5)/16*2*Math.PI-0,c=Math.cos(a),q=Math.sin(a);return max((X,Y,Z)=>{const z=Z-Hc.z,r=Math.hypot(X,z);return r-9*Math.abs(Y-y0)-3*r*(1-(X*q+z*c)/r)})});return[bre(-1),bre(1),cei]};
  g.userData.maj=p=>{if(!R_||R_.p!==p)R_={p,L:choisit(p)};const G=p.mesh.geometry.attributes,sk=p.mesh.skeleton,M_=new THREE.Matrix4(),n=V(),nn=V(),pt=i=>{o_.set(0,0,0);nn.set(0,0,0);for(let k=0;k<4;k++){const w=G.skinWeight.array[4*i+k]/255;if(!w)continue;const b=G.skinIndex.array[4*i+k];M_.copy(sk.bones[b].matrixWorld).multiply(sk.boneInverses[b]);o_.addScaledVector(v.fromArray(G.position.array,3*i).applyMatrix4(M_),w);nn.addScaledVector(n.fromArray(G.normal.array,3*i).transformDirection(M_),w)}return o_.clone().addScaledVector(nn.normalize(),.007)};
    const k=p.h['upperarm01.L'].x>.19?1:.88,Q_=p.q.spine02;q.position.copy(p.p.spine02).add(V(0,.06,0).applyQuaternion(Q_));q.quaternion.copy(Q_);q.scale.setScalar(k);const sa=v=>V(...v).multiplyScalar(k).applyQuaternion(Q_).add(q.position);
    [-1,1].forEach((s,j)=>{const L=[sa([s*.09,.20,-.15]),...R_.L[j].map(pt),sa([s*.13,-.17,-.16])];const C2=new THREE.CatmullRomCurve3(L).getPoints(27);br[j].forEach((t,i)=>{t.relie(C2[i],C2[i+1]);jo[j][i].position.copy(C2[i+1])})});const C_=R_.L[2].map(pt);ce.forEach((t,i)=>{t.relie(C_[i],C_[(i+1)%16]);jo[2][i].position.copy(C_[i])})};return g};
{ const s='m',g={T:1.10,V:1.32,ap:.63,za:.41,y0:.935,lean:9,sp:3,hd:-8,x:.07,lac:4,P:voie([[0,-17],[.10,0],[.36,0],[.50,16],[.63,48]]),vol:[[.28,-.32,.07,42],[.54,.06,.045,14],[.82,.43,.065,-12]]};
  marche('marche-sac',s,g,{nom:'Marche avec sac',famille:'Marche',lent:.75,objets:{t7_sac:1},fort:['mollets','fessiers','quadriceps'],aide:['lombaires','trapèzes','abdos','ischios'],cam:{c:[0,.93,-.03],h:2.1,l:1.8,az:66,el:6},debut:.28*g.T,
   etapes:[[0,'Pose','Talon en premier, pas court.',.03],[.14*g.T,'Appui','Sac haut et serré sur les hanches, buste droit.',.28*g.T],[.44*g.T,'Poussée','Déroule le pied, sans balancer le sac.',.52*g.T],[.64*g.T,'Rythme','Pas réguliers, épaules relâchées.',.80*g.T]]},m=>{
   const o={a0:-6,am:16,fl:22,df:6,ec:.24,rc:.0};return{...m,bL:pendule(s,'L',m.T,-m.co,o),bR:pendule(s,'R',m.T,m.co,o),c:.3}});
}
{ // RAQUETTES : pieds plus écartés, pose à plat, talon libre
  OBJ.t7_raquettes=()=>{const g=new THREE.Group(),L={};const pts=Array.from({length:49},(_,i)=>{const a=i/48*2*Math.PI,z=.30*Math.cos(a),w=.098*(z>0?1:1-.42*Math.pow(-z/.30,1.4));return V(w*Math.sign(Math.sin(a))*Math.pow(Math.abs(Math.sin(a)),.62),0,z)});
    for(const c of'LR'){const q=new THREE.Group(),cr=new THREE.CatmullRomCurve3(pts.slice(0,48),true);q.add(mesh(new THREE.TubeGeometry(cr,90,.0095,10,true),BLEU));const S=new THREE.Shape(pts.slice(0,48).map(v=>new THREE.Vector2(v.x*.96,-v.z*.97)));const m=NOIR.clone();m.side=2;m.transparent=true;m.opacity=.8;const f=mesh(new THREE.ShapeGeometry(S),m);f.rotation.x=-Math.PI/2;q.add(f);const b=bloc(.09,.02,.13,NOIR,.01);b.position.set(0,.012,.05);q.add(b);g.add(q);L[c]=q}
    g.userData.maj=(p,q)=>{for(const c of'LR'){const[P,R]=q.X7.S[c];L[c].position.copy(P);L[c].quaternion.copy(R)}};return g};
  const s='f',ep=.034,g={T:1.30,V:.84,ap:.63,za:.27,ya:0,y0:.835,lean:8,sp:3,hd:-6,x:.150,ou:3,lac:4,dx:.045,ro:3,dy:.012,P:voie([[0,0],[.10,0],[.38,0],[.52,14],[.63,34]]),vol:[[.28,-.27,.085,34],[.54,.02,.115,14],[.80,.265,.07,0]]};
  const bt=baton({LB:1.10,Vc:g.V*g.T,uP:.98,uF:1.50,zt0:.10,xh:.27,xt:.31,Hy:voie([[.98,1.06],[1.20,1.01],[1.50,.88]]),lib:z=>[[.58,[.28,.90,z-.02]],[.70,[.28,.89,.04]],[.84,[.27,1.0,.34]],[.94,[.27,1.08,.42]]],phi:[[.58,46],[.70,44],[.84,32],[.94,20]]});
  geste('marche-raquettes',{nom:'Marche en raquettes',famille:'Marche',sexe:s,D:g.T,boucle:1,lent:.85,objets:{t7_piste:{pente:0,l:4.2,w:1.9},t7_raquettes:1,t7_batons:{r:.035}},fort:['fléchisseurs','quadriceps','fessiers'],aide:['mollets','adducteurs','abdos','triceps'],cam:{c:[0,.88,.02],h:2.0,l:2.1,az:44,el:9},debut:.72*g.T,
   etapes:[[0,'Pose','La raquette se pose à plat, pieds un peu écartés.',.04*g.T],[.16*g.T,'Appui','Le corps passe au-dessus du pied, bâtons en soutien.',.30*g.T],[.44*g.T,'Talon','Le talon se lève, l’arrière de la raquette reste bas.',.60*g.T],[.68*g.T,'Passage','Lève juste assez pour ne pas marcher sur l’autre raquette.',.78*g.T]]},t=>{
   const m=marcher(s,t,g),X={T:{},S:{},D:g.V*t},B={},J={};for(const[c,j]of[['L',m.L],['R',m.R]]){const e=eu(j.qf),sg=SG[c],y=Math.max(0,j.b.y-.012*ss(10,50,e[0])),R=qe(y>.001?Math.min(e[0]*.45,Math.asin(cl(y/.30))/D2R):0,e[1],0),b=V(j.b.x,y+.012,j.b.z);X.S[c]=[b.clone().add(V(0,0,-.045).applyQuaternion(R)),R];J[c]=jp(A3(b.clone().add(V(0,.026-.004+.01*ss(10,40,e[0]),0).applyQuaternion(R))),j.qf,[sg*.08,.05,1])}
   for(const c of'LR'){const{H,T}=bt(c==='L'?m.u+.5:m.u,c);X.T[c]=T;B[c]=mainB(s,c,m.T,H,T,{ec:.3})}return{...m,L:J.L,R:J.R,bL:B.L,bR:B.R,cL:.88-.4*B.L.ouv,cR:.88-.4*B.R.ouv,X}});
}
{ // DESCENTE AVEC BÂTONS PLANTÉS DEVANT
  const s='m',g={pe:-12,T:1.08,V:.98,ap:.62,za:.37,y0:.865,lean:2,sp:8,hd:4,x:.085,lac:4,dy:.018,dx:.028,P:voie([[0,-4],[.08,0],[.42,0],[.53,12],[.62,34]]),vol:[[.28,-.14,.075,32],[.54,.12,.075,10],[.82,.40,.06,-4]]};
  const LB=1.04,Va=g.V*g.T,uF=.40,z0=.66,ha=cyc([[0,.40],[.2,.37],[.40,.35],[.62,.36],[.85,.41]]),zt=u=>z0-Va*u,an0=u=>Math.asin((ha(u)-zt(u))/LB)/D2R,ph=voie([[uF,an0(uF)],[.52,20],[.70,12],[.88,-8],[1,an0(0)]],[Va/LB/D2R*.7],[Va/LB/D2R*.5]),li=voie([[uF,0],[.55,.07],[.78,.09],[1,0]],[.2],[-.5]);
  const bt=(u,c)=>{const m=mod1(u),sg=SG[c],a=m<=uF?an0(m):ph(m),l=m<=uF?0:li(m),H=[sg*.265,LB*c_(a)+l,ha(m)];return{H,T:V(sg*.31,l,H[2]-LB*s_(a))}};
  marche('descente-batons',s,g,{nom:'Descente avec bâtons',famille:'Marche',lent:.85,objets:{t7_batons:{r:.022}},fort:['quadriceps','mollets'],aide:['fessiers','triceps','abdos','lombaires'],cam:{c:[0,.90,.06],h:2.1,l:2.4,az:58,el:6},debut:.02,
   etapes:[[0,'Planté','Plante le bâton devant toi, puis pose le pied.',.02],[.14*g.T,'Amorti','Genou souple, il freine la descente.',.26*g.T],[.44*g.T,'Passage','Petit pas, le corps reste au-dessus des pieds.',.52*g.T],[.64*g.T,'Suite','Le bâton opposé repart devant.',.82*g.T]]},m=>{
   const X={T:{}},B={};for(const c of'LR'){const{H,T}=bt((c==='L'?m.u+.5:m.u)+.03,c);X.T[c]=T;B[c]=mainB(s,c,m.T,H,T,{ec:.35})}return{...m,bL:B.L,bR:B.R,cL:.88-.4*B.L.ouv,cR:.88-.4*B.R.ouv,X}});
}
// ----- courses en pente -----
{ const T=.60,v=2.35,pe=12;
  courir('montee-courue',{nom:'Montée en courant',famille:'Trail',sexe:'m',lent:.45,objets:{t7_piste:{pente:-pe,l:4.62,w:1.7}},fort:['mollets','fessiers','quadriceps'],aide:['ischios','fléchisseurs','abdos'],cam:{c:[0,.90,.02],h:2.15,l:2.2,az:74,el:5},debut:.1,
   etapes:[[0,'Pose','Petits pas, pose l’avant du pied sous toi.',.02],[.09,'Poussée','Pousse court et léger vers l’avant.',.18],[.23,'Relance','Genou bas, cheville souple.',.26],[T/2,'Posture','Buste un peu penché, souffle régulier.',T/2+.1]]},
   {T,V:v,pente:-pe,Y:t=>.905-.013*c_(720*(t/T-.09/T)),lean:21,av:.10,tc:.215,x:.055,op:{P0:13,P1:56,lim:.968,n:2.2,A:56,K:80,h:.035},gain:.9});
}
{ const T=.70,v=2.35,pe=9;
  courir('descente-souple',{nom:'Descente souple',famille:'Trail',sexe:'f',lent:.45,objets:{t7_piste:{pente:pe,l:4.62,w:1.7}},fort:['quadriceps','mollets'],aide:['fessiers','ischios','abdos'],cam:{c:[0,.82,0],h:2.0,l:2.1,az:66,el:6},debut:.12,
   etapes:[[0,'Pose légère','Pied à plat sous le bassin, sans bruit.',.02],[.10,'Amorti','Genou fléchi, il absorbe chaque pas.',.13],[.24,'Relâchement','Épaules basses, bras libres.',.28],[T/2,'Rythme','Pas courts et réguliers.',T/2+.13]]},
   {T,V:v,pente:pe,Y:t=>.795-.020*c_(720*(t/T-.12/T)),lean:-3,av:.20,tc:.265,x:.07,op:{P0:1,P1:38,n:2.5,A:42,K:72,h:.035},gain:.6,hd:()=>[4,0,0]});
}
{ const T=.56,v=4.1,pe=11;
  courir('descente-rapide',{nom:'Descente rapide',famille:'Trail',sexe:'m',lent:.35,objets:{t7_piste:{pente:pe,l:4.62,w:1.7}},fort:['quadriceps','mollets','fessiers'],aide:['ischios','abdos','fléchisseurs'],cam:{c:[0,.92,0],h:2.2,l:2.3,az:60,el:6},debut:.08,
   etapes:[[0,'Pose','Pied sous le centre de gravité, jamais loin devant.',.02],[.07,'Appui','Contact très court, genou souple.',.08],[.15,'Laisse aller','Le corps suit la pente, ne freine pas.',.20],[T/2,'Équilibre','Bras ouverts, cadence élevée.',T/2+.08]]},
   {T,V:v,pente:pe,Y:t=>.885-.026*c_(720*(t/T-.075/T)),lean:0,av:.27,tc:.155,x:.075,op:{P0:3,P1:44,n:2.2,A:58,K:92,h:.05},gain:.8,large:()=>.06,hd:()=>[4,0,0]});
}
{ const T=.68,v=2.7,pe=5;
  courir('descente-trot',{nom:'Descente en trot',famille:'Course',sexe:'f',lent:.45,objets:{t7_piste:{pente:pe,l:4.62,w:1.5}},fort:['quadriceps','mollets'],aide:['ischios','fessiers','abdos'],cam:{c:[0,.84,0],h:2.0,l:2.1,az:76,el:5},debut:.1,
   etapes:[[0,'Pose','Pied à plat sous toi, pas de talon qui freine.',.02],[.10,'Appui','Genou souple.',.12],[.22,'Relance','Petits pas rapides.',.26],[T/2,'Posture','Corps dans l’axe de la pente, regard devant.',T/2+.12]]},
   {T,V:v,pente:pe,Y:t=>.812-.020*c_(720*(t/T-.11/T)),lean:3,av:.225,tc:.235,x:.055,op:{P0:2,P1:46,n:2.5,A:42,K:80,h:.03},gain:.85});
}
{ // VITESSE LANCÉE
  const T=.47,v=8.4;
  courir('vitesse-lancee',{nom:'Vitesse lancée',famille:'Athlétisme',sexe:'m',lent:.22,objets:{t7_route:{pas:v*T/3,w:.61,f0:1.6,f1:3}},fort:['ischios','fessiers','mollets'],aide:['quadriceps','fléchisseurs','abdos'],cam:{c:[0,.98,0],h:2.25,l:2.2,az:76,el:5},debut:.10,
   etapes:[[0,'Griffé','Le pied touche le sol sous le corps, sur l’avant.',.01],[.05,'Appui','Bassin haut, buste droit.',.05],[.09,'Poussée','Hanche ouverte, genou libre à l’horizontale.',.105],[.15,'Suspension','Visage et épaules relâchés.',.17]]},
   {T,V:v,Y:t=>.952-.018*c_(720*(t/T-.05/T)),lean:5,av:.33,tc:.103,x:.05,op:{P0:12,P1:60,n:1.8,A:76,K:122,h:.04,lim:.97},gain:1.2,hd:()=>[-4,0,0]});
}
{ // LIGNE DROITE : accélération progressive
  const s='f',D=3.6,vq=voie([[0,3.6],[3.0,6.6],[D+1,6.9]],[.9]),Z=integre(vq,D+1),P=[];let t=-.30,cote=1;while(t<D+.6){const v=vq(cl(t,0,9)),pas=mix(1.12,1.66,cl((v-3.6)/3)),d=pas/v;P.push([t,mix(.20,.135,cl((v-3.6)/3)),cote,d]);t+=d;cote=-cote}
  const zZ=t=>t<0?t*3.6:Z(t),ph=t=>{let i=0;while(i<P.length-2&&t>=P[i+1][0])i++;return i+(t-P[i][0])/P[i][3]},Y=t=>{const u=ph(t),v=vq(t);return mix(.830,.856,cl((v-3.6)/3))-.018*c_(360*(u-.24))},L=[],R=[];
  for(const[a,tc,c]of P){const k=cl((vq(cl(a,0,9))-3.6)/3),op={P0:mix(4,11,k),P1:58,A:mix(48,68,k),K:mix(84,112,k),h:.03,lim:.982};(c>0?L:R).push([a,a+tc,c*.05,zZ(a)+mix(.24,.265,k),c*2,op])}
  epreuve('ligne-droite',{nom:'Ligne droite, accélération progressive',famille:'Course',sexe:s,D,fondu:1,lent:.6,objets:{t7_route:{pas:1.4,w:.61,f0:1.6,f1:3}},fort:['ischios','fessiers','mollets'],aide:['quadriceps','fléchisseurs','abdos'],cam:{c:[0,.90,0],h:2.05,l:2.0,az:74,el:5},debut:2.6,
   etapes:[[0,'Départ souple','Commence en trottinant, foulée légère.',.4],[1.1,'Accélère','Allonge peu à peu, sans forcer.',1.6],[2.3,'Vite et relâché','Grande foulée, épaules et mâchoire détendues.',2.7],[3.1,'Contrôle','Ne sprinte pas : garde de la marge.',3.3]]},
   {Z,Y,lean:7,pas:{L,R},off:[()=>0,Z],gain:t=>mix(.95,1.15,t/D)});
}
}
// ===== ATHLÉTISME, SUITE =====
{
{ // PASSAGE DE TÉMOIN : elle donne de la main droite, il reçoit dans la main gauche
  const sg='f',sr='m',T=.50,v=6.5,D=2.3,tc=.13,t0=1.16,t1=1.25,xg=.16,xr=-.245,LT=.29;
  const dz=voie([[0,1.38],[1.05,1.06],[1.40,1.06],[D,1.42]]),Zg=t=>v*t,Zr=t=>v*t+dz(t),lib=(Z,x0,ph,av)=>{const L=[],R=[];for(let n=-3;n<=6;n++){const a=(n+ph)*T,b=a+T/2;L.push([a,a+tc,x0+.05,Z(a)+av,2,op]);R.push([b,b+tc,x0-.05,Z(b)+av,-2,op])}return{L,R}},court=(p,X0,Z,Y,Lx)=>{for(const c of'LR')for(const a of p[c]){const lim=t=>Math.hypot(a[3]-Z(t),Y(t),(a[2]-X0)*.8)>Lx;let t=a[1];while(t>a[0]+.06&&lim(t))t-=.002;a[1]=t}return p},op={P0:11,P1:58,A:66,K:110,h:.03,n:2};
  const osc=(t,ph)=>c_(720*(t/T-ph-.06/T)),off=[()=>0,t=>v*t+.55],Y1=t=>.856-.017*osc(t,.0),Y2=t=>.932-.018*osc(t,.12);
  const G=course({s:sg,D,X:()=>xg,Z:Zg,Y:Y1,lean:8,pas:court(lib(Zg,xg,0,.25),xg,Zg,Y1,.955),off,gain:1.1}),RR=course({s:sr,D,X:()=>xr,Z:Zr,Y:Y2,lean:9,pas:court(lib(Zr,xr,.12,.27),xr,Zr,Y2,1.045),off,gain:1.1});
  // point de rencontre : main du receveur, tenue stable derrière lui
  const HR=t=>[xr+.225,1.235,Zr(t)-off[1](t)-.515],wR=t=>ss(.42,.74,t)*(1-ss(1.36,1.68,t)),wG=t=>ss(.80,1.14,t)*(1-ss(1.31,1.58,t)),up=t=>.012+.0*t;
  const mel=(q,c,b,w)=>{if(w<=0)return;const A={h:q['h'+c],e:q['e'+c],t:q['t'+c],w:q['w'+c],g:q['g'+c]},B=mb(A,b,w),k=s_(180*w);q['h'+c]=B.h;q['e'+c]=B.e;q['t'+c]=B.t;q['w'+c]=B.w;q['g'+c]=B.g;return k};
  OBJ.t7_temoin=()=>{const g=new THREE.Group(),b=cyl(.019,LT,BLEU,'y',28),q=new THREE.Group();q.add(b);for(const y of[-1,1])q.add(cyl(.0165,.004,NOIR,'y',24));g.add(q);g.userData.maj=(p,o,an,p2)=>{const t=o.X7.t,A=p.r.R.ax.clone().applyQuaternion(p.qmR),a=p.mainR.clone().addScaledVector(A,.075),B=p2?p2.r.L.ax.clone().applyQuaternion(p2.qmL).negate():A,b2=p2?p2.mainL.clone().addScaledVector(B,-.060):a,u=ss(t0+.02,t1+.02,t);q.position.copy(a).lerp(b2,u);const d=A.clone().lerp(B,u).normalize();q.quaternion.setFromUnitVectors(V(0,1,0),d)};return g};
  ajoute('passage-temoin',{T:[.5,1,.5,1],n:[[],[],[],[]],nom:'Passage de témoin',famille:'Athlétisme',sexe:sg,fondu:1,lent:.42,objets:{t7_route:{pas:1.3,w:.80,f0:2,f1:3.4},t7_orteils:1,t7_temoin:1},fort:['ischios','fessiers','épaules'],aide:['quadriceps','mollets','triceps','abdos'],cam:{c:[-.02,.95,0],h:2.2,l:3.1,az:66,el:7},debut:t0+.04,
   etapes:[[0,'Approche','Les deux coureurs gardent leur vitesse.',.25],[.50,'Main arrière','Au signal, le receveur tend le bras derrière lui, main ouverte et stable.',.85],[.92,'Transmission','Tends le bras et pousse le témoin dans sa main.',t0+.05],[1.30,'Reprise','Lâche seulement quand il serre, puis il accélère sans se retourner.',1.7]],
   k:[[0,{c:.4,w:[0]}],[D,{}]],pre:(q,t)=>{G.pre(q,t);q.X7={D:v*t,O:plie(q),t};const h=HR(t),w=wG(t);mel(q,'R',{h:[h[0]-.012,h[1]-.135,h[2]-.012],e:[-.55,-1,-.2],t:[0,1,-.12],w:[0,0,0,0,1],g:[2,10]},w);q.cR=[mix(.92,.25,ss(1.29,1.36,t)*(1-ss(1.6,1.8,t)))]},
   duo:{sexe:sr,k:[[0,{c:.4,w:[0]}],[D,{}]],pre:(q,t)=>{RR.pre(q,t);const w=wR(t);mel(q,'L',{h:HR(t),e:[.75,.55,.1],t:[-.12,-1,.10],w:[0,0,0,0,1],g:[4,-6]},w);q.cL=[mix(mix(.4,.10,ss(.45,.7,t)),.92,ss(t0+.04,t1,t))]}}});
}
{ // TRIPLE SAUT : cloche-pied gauche, foulée, saut
  const s='m',G9=9.81,t1=.68,o1=.79,y1=1.02,vy1=2.15,F1=.46,l1=o1+F1,c1=.145,o2=l1+c1,y2=1.02,vy2=1.85,F2=.41,l2=o2+F2,c2=.155,o3=l2+c2,y3=1.03,vy3=2.35,F3=.565,tA=o3+F3,D=tA+1.0,par=(y,vy,t)=>y+vy*t-G9*t*t/2;
  const vq=voie([[0,7.2],[t1,7.1],[o1,6.5],[l1,6.5],[o2,5.9],[l2,5.9],[o3,5.2],[tA,5.2]]),zI=integre(vq,tA+.01,-7.2*.7-.29),zA=zI(tA),zP=zA+.70,Zr=voie([[tA,zA],[tA+.10,zA+.38],[tA+.24,zP-.16],[tA+.42,zP-.03],[D-.1,zP-.02],[D,zP-.02]],[5.2]),Z=t=>t<tA?zI(t):Zr(t);
  const yA=par(y3,vy3,F3),Ya=voie([[0,.950],[.06,.935],[.17,.958],[.28,.935],[.39,.955],[.52,.915],[t1,.905],[t1+.04,.925],[o1,y1]],null,[vy1]),st=(a,b,ya,va,yb,vb)=>voie([[a,ya],[a+(b-a)*.42,Math.min(ya,.895)],[b,yb]],[va],[vb]),S1=st(l1,o2,par(y1,vy1,F1),vy1-G9*F1,y2,vy2),S2=st(l2,o3,par(y2,vy2,F2),vy2-G9*F2,y3,vy3),Yr=voie([[tA,yA],[tA+.11,yA-.20],[tA+.26,.40],[tA+.45,.44],[D-.1,.80],[D,.81]],[vy3-G9*F3]);
  const Y=t=>t<o1?Ya(t):t<l1?par(y1,vy1,t-o1):t<o2?S1(t):t<l2?par(y2,vy2,t-o2):t<o3?S2(t):t<tA?par(y3,vy3,t-o3):Yr(t);
  const lean=voie([[0,6],[.4,5],[t1,0],[o1,3],[l1,3],[o2,6],[l2,3],[o3,4],[o3+.2,-3],[o3+.40,18],[tA,38],[tA+.2,48],[tA+.45,48],[D-.1,20],[D,19]]),op={P0:12,P1:60,A:72,K:112,h:.03},rel=(a,b,L)=>L.map(([t,x])=>[(t-a)/(b-a),x]);
  const L=[[-.24,-.10,.06,Z(0)-.24*7.2+.27,2,op],[.22,.345,.06,Z(.22)+.27,2,op],[t1,o1,.03,Z(t1)+.36,2,{...op,P0:-2,P1:62,n:1.8,A:58,K:96}],[l1,o2,.03,Z(l1)+.37,2,{...op,P0:-4,P1:60,n:1.8,cles:[[.13,[-22,44,34]],[.32,[14,112,10]],[.52,[66,106,-4]],[.70,[80,62,-10]],[.84,[50,34,-8]],[.95,[28,17,-3]]]}],[tA,D+1,.12,zP,4,{...op,P0:-20,cles:rel(o2,tA,[[o2+.12,[-26,44,34]],[o2+.26,[-24,72,28]],[l2+.0,[6,98,14]],[l2+.09,[56,108,2]],[o3,[80,92,0]],[o3+.13,[52,72,8]],[o3+.27,[24,70,18]],[o3+.38,[74,58,-4]],[tA-.12,[72,34,-6]],[tA-.045,[53,17,-14]]])}]];
  const R=[[0,.125,-.06,Z(0)+.27,-2,op],[.445,.565,-.055,Z(.445)+.31,-2,{...op,P1:54}],[l2,o3,-.03,Z(l2)+.36,-2,{...op,P0:-4,P1:62,n:1.8,cles:rel(.565,l2,[[t1-.02,[16,108,10]],[o1-.04,[70,104,0]],[o1+.04,[76,92,2]],[o1+.20,[14,58,20]],[o1+.33,[-20,58,28]],[l1,[-6,84,20]],[l1+.09,[46,104,4]],[o2,[74,94,0]],[o2+.15,[80,82,-4]],[l2-.11,[56,44,-8]],[l2-.03,[29,19,-4]]])}],[tA,D+1,-.12,zP,-4,{...op,P0:-20,cles:rel(o3,tA,[[o3+.12,[-26,44,34]],[o3+.27,[4,74,20]],[o3+.38,[74,60,-4]],[tA-.12,[72,34,-6]],[tA-.045,[53,17,-14]]])}]];
  const bU=voie([[o3-.08,[-20,70]],[o3+.06,[70,60]],[o3+.20,[140,26]],[o3+.32,[158,14]],[o3+.44,[116,12]],[tA,[72,14]],[tA+.12,[34,24]],[tA+.3,[58,34]],[D-.1,[22,34]],[D,[21,34]]]);
  epreuve('triple-saut',{nom:'Triple saut',famille:'Athlétisme',sexe:s,D,fondu:1,lent:.4,objets:{t7_sautoir:{z0:Z(o3)+2.0,z1:Z(o3)+7.2},t7_route:{pas:1.4,w:.61,f0:1.6,f1:3.2}},fort:['quadriceps','fessiers','mollets'],aide:['ischios','fléchisseurs','abdos','épaules'],cam:{c:[0,1.14,.10],h:2.8,l:2.7,az:72,el:6},debut:o2+.18,
   etapes:[[0,'Élan','Vitesse contrôlée, bassin haut.',.3],[t1,'Cloche-pied','Impulsion du pied gauche, et tu retombes sur le même pied.',o1+.22],[l1,'Foulée','Rebondis et tiens la cuisse haute, atterris sur le pied droit.',o2+.18],[l2,'Saut','Dernière impulsion, les bras montent.',o3+.16],[tA-.10,'Réception','Jambes devant, talons d’abord, plie les genoux.',tA+.25]]},
   {Z,Y,lean,pas:{L,R},off:[()=>0,Z],gain:1.1,sp:t=>[mix(2,-10,ss(o3+.05,o3+.26,t))+mix(0,26,ss(o3+.32,tA,t)),0,0],hd:t=>[-.5*lean(t)-4,0,0]},
   (q,t,T)=>{const dz=Z(t),pl=c=>{const P=mix(-24,0,ss(tA+.02,tA+.11,t)),b=[SG[c]*.13,.215*Math.max(0,-s_(P)),zP-dz-.215*(1-c_(P))];return jp(b,qe(P,SG[c]*6,0),[SG[c]*.25,.3,1])};
    if(t>tA-.008)for(const c of'LR')metJ(q,c,pl(c),ss(tA-.008,tA+.02,t));
    const w=ss(o3-.06,o3+.08,t);if(w>0){const[a,k]=bU(t),D_=voie([[o3,1],[o3+.18,.25],[o3+.34,0]])(t);for(const c of'LR'){const sg=SG[c],a2=a+(c==='L'?-55:0)*D_,b=a2+k;metB(q,c,bras(s,c,T,{U:[sg*.22,-c_(a2),s_(a2)],F:[sg*.10,-c_(b),s_(b)],N:[-sg,0,.05],H:[sg*.6,s_(a2-90)*.8,-c_(a2-90)*.8]}),w)}}});
}
{ // MÉDECINE-BALL : poussée vers l'avant et le haut depuis le squat
  const s='m',R=.165,tR=1.50,D=2.7,dir=V(0,.66,.75).normalize(),vv=dir.clone().multiplyScalar(6.6);OBJ.t7_ball=()=>{const g=OBJ.medball(),q=new THREE.Group();q.add(g);q.userData.maj=(p,o)=>{const[P,vis,ro]=o.X7.K;g.position.copy(P);g.rotation.x=ro;g.visible=vis!==0};return q};
  const Py=voie([[0,.955],[.3,.955],[1.02,.60],[1.12,.60],[1.40,.965],[tR,1.045],[tR+.16,1.02],[tR+.42,.90],[tR+.75,.945],[D,.955]]),Pz=voie([[0,-.03],[.3,-.03],[1.02,-.20],[1.12,-.20],[tR,.09],[tR+.2,.12],[tR+.5,.02],[D,-.03]]),pit=voie([[0,6],[.3,6],[1.02,38],[1.12,38],[1.38,12],[tR,0],[tR+.2,8],[tR+.45,18],[D,6]]),sp=voie([[0,3],[1.05,8],[1.36,-6],[tR,-10],[tR+.4,6],[D,3]]),tal=voie([[0,0],[1.18,0],[1.38,16],[tR,46],[tR+.14,44],[tR+.38,2],[tR+.5,0],[D,0]]),ex=voie([[0,0],[1.27,0],[tR,1],[tR+.12,1],[tR+.6,0],[D,0]],null,null),hd=voie([[0,-4],[1.05,-34],[tR,-14],[tR+.4,-12],[D,-4]]);
  const etat=t=>{const p=[0,Py(t),Pz(t)],q=qx(pit(t)),S=[sp(t),0,0],T=torse(s,p,q,S),u=ex(t),ch=auDos(T,[0,.02,.315]),mid=epaule(s,'L',T,V(.155,T.p.y+.6,T.p.z+.6),[4,10]),far=[0,mid.y+dir.y*.60,mid.z+dir.z*.60];return{p,q,S,T,u,C:mx(ch,far,u)}},E=etat(tR),PR=V(...E.C);
  geste('lancer-medecine-ball',{nom:'Lancer de médecine-ball, poussée complète',famille:'Athlétisme',sexe:s,D,fondu:1,lent:.6,objets:{t7_ball:1,t7_orteils:1},fort:['quadriceps','fessiers','pectoraux'],aide:['triceps','épaules','mollets','abdos'],cam:{c:[0,1.12,.35],h:2.6,l:2.6,az:62,el:5},debut:tR-.02,
   etapes:[[0,'Départ','Ballon contre la poitrine, pieds à la largeur des épaules.',.15],[.35,'Descente','Plie les jambes, dos plat, coudes sous le ballon.',1.06],[1.14,'Poussée','Pousse des jambes, puis étends les hanches.',1.36],[1.40,'Lâcher','Finis avec les bras, vers le haut et l’avant.',tR],[tR+.16,'Retour','Amortis sur les deux pieds.',tR+.42]]},t=>{
   const{p,q,S,T,u,C:C0}=etat(t),lib=t>tR?ss(tR,tR+.25,t):0,B={},c0=t>tR?C0:C0;for(const c of'LR'){const sg=SG[c],x=mix(.158,.175,lib),h=[sg*x,c0[1]-.030,c0[2]-.035];B[c]={h,e:[sg*mix(.55,.75,u),-1,-.25],t:A3(nv([-sg*.18,mix(1,.72,u),mix(-.25,-.62,u)])),w:[0,1,-sg*.10,mix(.25,.55,u),1],g:[4*u,10*u]}}
   const P=t<=tR?V(...c0):vol(PR,vv,t-tR),J=c=>{const sg=SG[c];return jp([sg*.17,0,.10],qe(tal(t),sg*10,0),[sg*.24,.05,1])};
   return{p,q,sp:S,hd:[hd(t),0,0],L:J('L'),R:J('R'),bL:B.L,bR:B.R,c:mix(.22,.12,lib),X:{K:[P,P.y>.1?1:0,t>tR?(t-tR)*3:0],O:{L:tal(t),R:tal(t)}}}});
}
}
}
