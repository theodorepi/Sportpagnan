{ // ---------- LOT B2 : mobilité, hanches, chevilles, ischios, poignets ----------
// Squelette sans image (mêmes calculs que le personnage) : sert à placer mains, pieds et bassin sur de vrais appuis
const SK={},sk=s=>SK[s]??=(()=>{const q=Object.create(Perso.prototype);q.h={};for(const k of OS)q.h[k]=V(...C[s].h[k]);q.bones=OS.map(()=>({matrixWorld:{compose(){}}}));q.repos();return q})();
const calc=(s,o)=>{const q=sk(s);q.pose(piste([[0,o],[1,o]]).K[0].o);return q};
const masse=q=>{const p=q.p,c=V();let W=0;const a=(k,w)=>{c.addScaledVector(p[k],w);W+=w},m=(i,j,w,t=.5)=>{a(i,w*(1-t));a(j,w*t)};m('root','spine02',26);m('spine03','spine01',17);a('head',8);for(const s of'LR'){const g=k=>k+'.'+s;m(g('upperleg01'),g('lowerleg01'),10,.43);m(g('lowerleg01'),g('foot'),4.5,.43);m(g('foot'),g('toe1-1'),1.5);m(g('upperarm01'),g('lowerarm01'),2.7);m(g('lowerarm01'),g('wrist'),1.6);a(g('finger3-1'),.6)}return c.divideScalar(W)};
const nv=v=>Array.isArray(v)?V(...v):v.clone(),sg=c=>c==='L'?1:-1,PLAT=[0,1,0,0,1];
const pt=(q,os,v)=>V(...v).applyQuaternion(q.q[os]).add(q.p[os]).toArray(); // point lié à un os
// angles d'un pied à partir de sa rotation, au plus près d'une référence
const angles=(qf,r=[0,0,0])=>{const E=new THREE.Euler().setFromQuaternion(qf,'YXZ'),n=(v,z)=>{while(v-z>180)v-=360;while(v-z<-180)v+=360;return v},e=[E.x/D2R,E.y/D2R,E.z/D2R],A=[e,[180-e[0],e[1]+180,e[2]+180]].map(a=>a.map((v,i)=>n(v,r[i]))),d=a=>Math.hypot(...a.map((v,i)=>v-r[i]));return d(A[0])<=d(A[1])?A[0]:A[1]};
// bras tendu à quel point (1 = tendu) pour une main posée à plat en H
const tension=(s,q,c,H)=>{const a=q.r[c];return V(...H).sub(a.palm.clone().applyQuaternion(q['qm'+c])).sub(q.p['upperarm01.'+c]).length()/(a.ua.length()+a.fa.length())};
// jambe libre : A = direction de la cuisse, B = direction du tibia (repère du monde), pf = pointe, inv = pied tourné vers l'intérieur
const patte=(s,p,pr,c,A,B,{pf=0,inv=0,ref,z}={})=>{const q=euler(...[0,1,2].map(i=>pr[i]||0)),D=sk(s).r[c];A=nv(A).normalize();B=nv(B).normalize();const hip=V(sk(s).h['upperleg01.'+c].x,0,0).applyQuaternion(q).add(V(...p));
  let x=A.clone().cross(B);if(x.length()<.06||z){const w=z?nv(z):V(0,0,1).applyQuaternion(q);x=B.clone().negate().cross(w)}x.normalize();
  const y=B.clone().negate(),zz=x.clone().cross(y).normalize(),qf=Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,zz)).multiply(euler(pf,0,0)).multiply(euler(0,0,sg(c)*inv)),an=hip.clone().addScaledVector(A,D.th.length()*.998).addScaledVector(B,D.sh.length()*.998),b=an.clone().add(D.ball.clone().applyQuaternion(qf)),k=A.clone().sub(B).addScaledVector(zz,.12);
  return{['f'+c]:[b.x,b.y,b.z,...angles(qf,ref)],['k'+c]:[k.x,k.y,k.z]}};
// bras libre : A = direction du bras, B = direction de l'avant-bras
const bras=(s,o,c,A,B,x={})=>{A=nv(A).normalize();B=nv(B||A).normalize();const[l1,l2]=BR[s],e=x.e?nv(x.e):A.clone().sub(B),r={['e'+c]:e.toArray(),['t'+c]:x.t||[0,0,1],['w'+c]:x.w||[0],['c'+c]:[x.c??.2],['g'+c]:x.g||[0,0]};let H=V(0,1,0),d=A.clone().multiplyScalar(l1).addScaledVector(B,l2*.985);for(let i=0;i<6;i++){const q=calc(s,{...o,...r,['h'+c]:H.toArray()});H=q.p['upperarm01.'+c].clone().add(d)}return{...r,['h'+c]:H.toArray()}};
// main dans la direction D de l'épaule, à la distance R
const tendre=(s,o,c,D,R,x)=>{D=nv(D).normalize();let H=V(0,1,0),r;for(let i=0;i<7;i++){r={['e'+c]:x.e,['t'+c]:x.t,['w'+c]:x.w||[0],['c'+c]:[x.c??.1],['g'+c]:x.g||[0,0],['h'+c]:H.toArray()};H=calc(s,{...o,...r}).p['upperarm01.'+c].clone().addScaledVector(D,R)}return{...r,['h'+c]:H.toArray()}};
// main posée sur la hanche
const hanche=(o,c)=>{const a=o.pr[0]||0,H=V(sg(c)*(o.lh||.172),.105,.035).applyQuaternion(euler(...[0,1,2].map(i=>o.pr[i]||0))).add(V(...o.p));return{['h'+c]:H.toArray(),['e'+c]:[sg(c),-.1,-.55],['t'+c]:[sg(c)*.25,1,.25],['w'+c]:[0,.8,-sg(c)*.45,-.3,1],['c'+c]:[.25]}};
// les angles de pied restent continus d'une clé à l'autre
const lisse=k=>{for(let i=1;i<k.length;i++)for(const c of['fL','fR']){const a=k[i-1][1][c],b=k[i][1][c];if(a&&b&&b.length>3){const[x,y,z]=[b[3]||0,b[4]||0,b[5]||0];k[i][1][c]=[b[0],b[1],b[2],...angles(euler(x,y,z),[a[3]||0,a[4]||0,a[5]||0])]}}return k};
// les poses se calculent seulement à l'ouverture du geste
const pret=(id,o,f)=>{ajoute(id,{T:[.5,1,.5,1],n:[[],[],[],[]],...o,k:[[0,{}],[1,{}]]});Object.defineProperty(EX[EX.length-1],'k',{configurable:true,enumerable:true,get(){const v=lisse(f());Object.defineProperty(this,'k',{value:v,writable:true,configurable:true,enumerable:true});return v}})};
const pas=(n,f)=>Array.from({length:n+1},(_,i)=>{const u=i/n;return[u,f(u*u*(3-2*u))]}),aller=(id,o,f,n=10)=>pret(id,o,()=>cycle(pas(n,f()),o.T));
// valeur (nombre ou vecteur) sur une courbe lissée sans dépassement passant par [t, valeur]
const courbe=L=>{const n=L.length,f=(j,t)=>{const v=i=>L[i][1][j]??L[i][1],T=i=>L[i][0],m=i=>{if(i<1||i>n-2)return 0;const a=(v(i)-v(i-1))/(T(i)-T(i-1)),b=(v(i+1)-v(i))/(T(i+1)-T(i));return a*b<=0?0:2*a*b/(a+b)};t=cl(t,T(0),T(n-1));let i=0;while(i<n-2&&t>=T(i+1))i++;const h=T(i+1)-T(i),u=(t-T(i))/h,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*v(i)+(u3-2*u2+u)*h*m(i)+(3*u2-2*u3)*v(i+1)+(u3-u2)*h*m(i+1)};return Array.isArray(L[0][1])?t=>L[0][1].map((_,j)=>f(j,t)):t=>f(0,t)};
const film=(D,pas,f)=>{const n=Math.round(D/pas);return Array.from({length:n+1},(_,i)=>[i*D/n,f(i*D/n)])};

{ // SQUAT PROFOND TENU
  const s='f',f=[.225,0,.115,0,28,0];
  const P=u=>{const p=[0,mix(.298,.288,u),-.115],pr=[mix(24,22,u)],sp=[mix(12,8,u)],o={p,pr,sp,hd:[-22],f,k:[mix(.95,1.08,u),0,1]};return{...o,h:loc(p,pr[0],[.022,.27,.30]),e:[1,-.62,-.1],t:[0,.3,-1],w:[0,1,0,1,.35],c:.03}};
  pret('squat-profond-tenu',{sexe:s,objets:{},fort:['fessiers'],aide:['mollets','quadriceps'],cam:{c:[0,.5,.02],h:1.3,l:1.25,az:38,el:9},debut:1,etapes:[[0,'Position','Pieds un peu ouverts, talons au sol, coudes contre l’intérieur des genoux.',.4],[1.8,'Maintien','Écarte doucement les genoux avec les coudes, grandis le dos et respire.',2.2]]},()=>[[0,P(0)],[1.8,P(1)],[3.6,P(0)]]);
}
{ // SQUAT PROFOND AVEC ROTATION
  const s='m',f=[.215,0,.12,0,24,0],HR=[-.03,.036,.36],P0={p:[0,.335,-.155],pr:[38],sp:[24],hd:[-26],f,k:[.62,0,1]};
  const P=u=>{const p=[mix(0,-.02,u),mix(.335,.345,u),-.155],pr=[mix(38,36,u),0,0],sp=[mix(24,2,u),mix(0,62,u),0],o={p,pr,sp,hd:[mix(-26,-6,u),mix(0,34,ss(.15,1,u)),0],f,k:[.62,0,1]};
    const b={hR:HR,eR:[-.7,.1,-.9],tR:[1,0,.1],wR:PLAT,cR:[.02]},q=calc(s,{...o,...b}).chest,X=V(1,0,0).applyQuaternion(q),Z=V(0,0,1).applyQuaternion(q);
    // la main quitte le sol, le bras s'ouvre sur le côté puis se dresse
    const h0=[.12,.036,.36],Y=V(0,1,0).applyQuaternion(q),S0=calc(s,{...P0,hL:h0}).p['upperarm01.L'],d0=V(...h0).sub(S0),R0=d0.length();d0.normalize();
    const D=courbe([[0,d0.toArray()],[.35,[.62,-.42,.6]],[.7,[.95,.3,.2]],[1,[.12,1,-.02]]])(u),T=courbe([[0,[-1,0,.1]],[.35,[-.3,.8,.6]],[1,Y.toArray()]])(u),k=1-ss(0,.2,u),e=courbe([[0,[.7,.1,-.9]],[.35,[.3,-.6,-.9]],[1,Z.clone().negate().toArray()]])(u);
    const B=tendre(s,{...o,...b},'L',D,mix(R0,.588,ss(0,.6,u)),{e,t:T,w:[0,k,0,0,1],c:.08});if(u===0)B.hL=h0;return{...o,...b,...B}};
  aller('squat-profond-avec-rotation',{sexe:s,objets:{},fort:['fessiers'],aide:['obliques','dorsaux','mollets'],cam:{c:[0,.75,.05],h:1.85,l:1.5,az:34,el:9},T:[.6,1.9,.9,1.7],n:[['Départ','En bas du squat, talons au sol, mains posées devant toi.'],['Ouverture','Garde une main au sol et ouvre l’autre bras vers le plafond.'],['Haut','Suis la main du regard, le bassin et les genoux ne bougent pas.'],['Retour','Repose la main, puis change de côté.']]},()=>P,16);
}
// balancier de la jambe gauche : amplitude qui grandit puis se calme. E = positions extrêmes successives, d = durée d'un demi-balancé
const balancier=(E,d,f)=>{const n=8,k=[[0,f(E[0],0,0)],[.4,f(E[0],0,0)]];let t=.4;for(let i=1;i<E.length;i++){const[a,b]=[E[i-1],E[i]];for(let j=1;j<=n;j++){const u=j/n,w=(1-Math.cos(Math.PI*u))/2;k.push([t+d*u,f(mix(a,b,w),i===1?ss(0,.5,u):i===E.length-1?1-ss(.6,1,u):1,Math.sin(Math.PI*u)*(b>a?1:-1))])}t+=d}k.push([t+.4,f(E[E.length-1],0,0)]);return k};
{ // BALANCÉS DE JAMBE AVANT-ARRIÈRE
  const s='m',X=-.66;
  // a = angle de la jambe, l = pied décollé (0 à 1), v = sens du mouvement
  const F=(a,l,v)=>{const p=[mix(0,-.045,l),mix(.985,.987,l),0],pr=[mix(1,a>0?1-a*.05:1-a*.28,l),0,3.5*l],o={p,pr,sp:[a>0?a*.1:a*.12],hd:[0],fR:[-.115,0,.1,0,-8,0],kR:[-.08,0,1]};
    const kn=mix(3,mix(24,a>0?9:28,ss(0,1,Math.abs(a)/45)),l),g=a+kn*.5,J=patte(s,p,pr,'L',[.03,-c_(g),s_(g)],[.0,-c_(g-kn),s_(g-kn)],{pf:mix(0,courbe([[-26,24],[0,-6],[40,0],[80,12]])(a),l)}),sol=[.115,0,.1,0,8,0],m=1-ss(0,.25,l);J.fL=J.fL.map((x,i)=>mix(x,sol[i],m));
    return{...o,...J,...hanche({...o,lh:.182},'L'),hR:[X+.036,1.3,.12],eR:[-.5,-1,-.35],tR:[0,.25,1],wR:[0,1,0,1,-.3],cR:[.03]}};
  pret('balances-de-jambe-avant-arriere',{sexe:s,objets:{mur:{x:X,l:2.2,h:1.9}},fort:['ischios','fléchisseurs'],aide:['fessiers'],cam:{c:[0,.93,.12],h:2.1,l:1.95,az:62,el:6},debut:5.65,etapes:[[0,'Départ','Une main au mur, appuyé sur la jambe extérieure tendue.',.2],[.4,'Balancé','Lance la jambe devant puis derrière, souple comme un pendule.',2.65],[3.4,'Amplitude','Monte un peu plus haut à chaque passage, buste stable.',5.65],[6.4,'Fin','Laisse la jambe ralentir et repose le pied.',7.2]]},()=>balancier([0,30,-14,48,-20,64,-26,74,-26,0],.75,F));
}
{ // BALANCÉS DE JAMBE LATÉRAUX
  const s='f',Z=.55;
  const F=(b,l,v)=>{const p=[mix(0,-.05,l),.9,-.04],r=mix(0,3+Math.max(0,b-20)*.25-Math.max(0,-b)*.1,l),pr=[6,0,r],o={p,pr,sp:[2,0,-r*.8],hd:[-4],fR:[-.1,0,.06,0,-8,0],kR:[-.08,0,1]};
    const kn=mix(2,mix(22,10,ss(5,35,Math.abs(b))),l),g=mix(4,mix(9,21,ss(12,-14,b)),l),D=x=>[s_(b)*c_(x),-c_(b)*c_(x),s_(x)],J=patte(s,p,pr,'L',D(g+kn*.5),D(g-kn*.5),{pf:mix(0,4,l)}),sol=[.1,0,.06,0,8,0],m=1-ss(0,.25,l);J.fL=J.fL.map((x,i)=>mix(x,sol[i],m));
    return{...o,...J,h:[.2,1.22,Z-.036],e:[.6,-1,-.1],t:[-1,0,0],w:[0,1,0,1,0],c:[.03]}};
  pret('balances-de-jambe-lateraux',{sexe:s,objets:{mur:{z:Z,l:2.0,h:1.9}},fort:['adducteurs','fessiers'],aide:['quadriceps'],cam:{c:[0,.85,.05],h:1.95,l:1.75,az:152,el:6},debut:3.9,etapes:[[0,'Départ','Face au mur, les deux mains en appui, sur une jambe.',.2],[.4,'Balancé','Balance l’autre jambe sur le côté puis devant la jambe d’appui.',2.5],[3.2,'Amplitude','Augmente peu à peu, pied d’appui et bassin stables.',3.9],[6.0,'Fin','Laisse la jambe ralentir et repose le pied.',6.7]]},()=>balancier([0,20,-10,32,-16,42,-20,42,-20,0],.7,F));
}
{ // ROTATIONS CONTRÔLÉES DE HANCHE
  const s='f',A=(e,a)=>[s_(e)*s_(a),-c_(e),s_(e)*c_(a)];
  const L=[[0,A(0,0),[0,-1,-.02],0],[.5,A(25,0),[0,-1,-.18],.6],[1.3,A(98,2),[0,-1,-.12],1],[2.1,A(94,42),[-.12,-1,-.08],1],[2.8,A(84,74),[-.05,-1,-.42],1],[3.4,A(72,96),[.05,-.62,-1],1],[4.0,A(50,122),[.12,-.42,-1],1],[4.7,A(24,168),[.02,-.55,-1],1],[5.4,A(6,30),[0,-1,-.55],.8],[6.0,A(0,0),[0,-1,-.02],0]];
  const T=courbe(L.map(l=>[l[0],l[1]])),B=courbe(L.map(l=>[l[0],l[2]])),D=courbe(L.map(l=>[l[0],l[3]]));
  const P=t=>{const l=D(t),a=T(t),p=[-.05*l,mix(.9,.902,l),-.005],pr=[mix(1,a[1]>-.5?-1:4,l),0,3*l],o={p,pr,sp:[0,0,-2*l],hd:[0],fR:[-.095,0,.1,0,-8,0],kR:[-.08,0,1]};
    const J=patte(s,p,pr,'L',a,B(t),{pf:14*l}),sol=[.095,0,.1,0,8,0],m=1-ss(0,.3,l);J.fL=J.fL.map((x,i)=>mix(x,sol[i],m));return{...o,...J,...hanche(o,'L'),...hanche(o,'R')}};
  pret('rotations-controlees-de-hanche',{sexe:s,objets:{},fort:['fessiers','fléchisseurs'],aide:['quadriceps','abdos','obliques'],cam:{c:[0,.85,0],h:1.9,l:1.45,az:38,el:7},debut:2.1,etapes:[[0,'Montée','Sur une jambe, gainé, monte le genou devant toi.',1.3],[1.7,'Ouverture','Ouvre le genou sur le côté sans tourner le bassin.',2.8],[3.1,'Rotation','Tourne la cuisse, le pied monte derrière, puis recule le genou.',4.0],[6.2,'Retour','Refais le même cercle dans l’autre sens, lentement.',9.0]]},()=>[...film(6,.2,P),...film(6,.2,t=>P(6-t)).map(([t,o])=>[t+6.3,o]),[12.6,P(0)]]);
}
{ // PAPILLON
  const s='m',F=[.004,.076,.44,0,4,-90];
  const P=u=>{const p=[0,.085,mix(0,.012,u)],a=mix(6,26,u),el=mix(30,13,u),o={p,pr:[a],sp:[mix(8,10,u)],hd:[mix(-4,-16,u)],f:F,k:[c_(el),s_(el),.12]};return{...o,h:[.112,.10,.45],e:[1,mix(.25,.5,u),-.7],t:[-.35,1,-.1],w:[0,1,-.12,-.55,1],c:.42,g:[0,mix(4,0,u)]}};
  aller('papillon',{sexe:s,objets:{tapis:{w:1.4,l:1.3,z:.12}},fort:['adducteurs'],aide:['fessiers'],cam:{c:[0,.42,.12],h:1.2,l:1.45,az:32,el:15},T:[.7,2.0,2.2,1.6],n:[['Position','Assis, plantes de pied jointes, mains sur les pieds, dos long.'],['Bascule','Bascule le bassin vers l’avant et laisse descendre les genoux.'],['Étirement','Respire lentement, sans appuyer sur les genoux.'],['Retour','Redresse le buste en douceur.']]},()=>P);
}
const miroir=o=>{const r={};for(const k in o){const v=[].concat(o[k]),b=k.slice(0,-1),c=k.slice(-1);if('LR'.includes(c)&&mir[b])r[b+(c==='L'?'R':'L')]=mir[b](v);else if(k==='p')r.p=[-v[0],v[1],v[2]];else if(['pr','sp','hd'].includes(k))r[k]=[v[0],-(v[1]||0),-(v[2]||0)];else r[k]=o[k]}return r};
const priere=(p,a,y,z,W=[0,1,.55])=>({hL:loc(p,a,[.022,y,z]),hR:loc(p,a,[-.022,y,z]),e:[1,-.8,-.25],t:[0,.35,-1],w:[0,1,...W],c:.03});
{ // FENTE LATÉRALE DYNAMIQUE
  const s='f',f0=[.1,0,.1,0,6,0],X=.80,b=(p,a,fL,kL=[.12,0,1])=>({p,pr:[a,0,0],sp:[a*.1],hd:[-a*.6],fL,kL,fR:[-.1,0,.1,0,-6,0],kR:[-.1,0,1],...priere(p,a,mix(.34,.33,a/36),mix(.27,.36,a/36))});
  const B=[.632,.49,-.17],L=[[0,b([0,.9,0],1,f0)],[.35,b([.015,.89,-.01],4,[.30,.075,.1,8,8,0])],[.62,b([.17,.845,-.035],10,[.70,.05,.1,-4,10,0])],[.78,b([.30,.79,-.06],16,[X,0,.1,0,10,0])],[1.45,b(B,36,[X,0,.1,0,10,0],[.12,0,1])],[1.75,b(B,36,[X,0,.1,0,10,0],[.12,0,1])],[2.3,b([.29,.80,-.055],14,[X,0,.1,3,10,0])],[2.5,b([.15,.86,-.03],9,[.68,.06,.1,14,10,0])],[2.78,b([.02,.89,-.01],4,[.27,.07,.1,6,8,0])],[3.1,b([0,.9,0],1,f0)]];
  pret('fente-laterale-dynamique',{sexe:s,objets:{},fort:['adducteurs','fessiers','quadriceps'],aide:['ischios'],cam:{c:[0,.78,0],h:1.8,l:2.35,az:18,el:8},debut:1.6,etapes:[[0,'Pas de côté','Debout, fais un grand pas sur le côté.',.62],[.8,'Descente','Recule les hanches, talon au sol, l’autre jambe reste tendue.',1.6],[1.8,'Poussée','Repousse le sol pour revenir au centre.',2.5],[3.3,'Autre côté','Enchaîne en alternant, à rythme régulier.',4.9]]},()=>[...L,...L.map(([t,o])=>[t+3.3,miroir(o)]).slice(0,-1),[6.4,L[0][1]],[6.6,L[0][1]]]);
}
// à genoux : genou droit posé en z=K, pied arrière allongé au sol ; q = avancée de la cuisse arrière en degrés
const KN={m:.058,f:.060},AY={m:.082,f:.077},chevalier=(s,K,q,x=DIM[s].hx,PF=147)=>{const D=DIM[s],p=[0,KN[s]+D.L1*c_(q),K+D.L1*s_(q)],dy=AY[s]-KN[s],az=K-Math.sqrt(D.L2**2-dy*dy);return{p,fR:pied(D,-x,AY[s],az,PF,0),kR:[0,-1,.75]}};
const zero=(f,a,b)=>{const s0=f(a)>0;for(let i=0;i<34;i++){const m=(a+b)/2;(f(m)>0)===s0?a=m:b=m}return(a+b)/2};
{ // GENOU AU MUR
  const s='m',za=0,Z=za+.217+.10,K=za-.29,fL=[.109,0,za+M_.bz,0,0,0];
  const P0=q=>{const c=chevalier(s,K,q);return{...c,pr:[mix(2,5,q/16)],sp:[2],hd:[-4],fL,kL:[0,.2,1]}};
  const P=(q0,q1)=>u=>({...P0(mix(q0,q1,u)),h:[.21,1.0,Z-.047],e:[.8,-1,-.35],t:[-1,.1,0],w:[0,1,0,1,0],c:.03});
  aller('genou-au-mur',{sexe:s,objets:{mur:{z:Z,l:1.7,h:1.5},tapis:{w:.7,l:1.0,z:-.60}},fort:['mollets'],aide:[],cam:{c:[0,.67,-.2],h:1.55,l:1.45,az:108,el:8},T:[.6,1.3,.8,1.2],n:[['Départ','Pied à une dizaine de centimètres du mur, bien à plat.'],['Avancée','Avance le genou dans l’axe des orteils.'],['Contact','Le genou touche le mur, le talon reste au sol.'],['Retour','Reviens, puis éloigne le pied si c’est trop facile.']]},()=>{const g=q=>calc(s,P0(q)).p['lowerleg01.L'].z-(Z-.031),q1=zero(g,-10,40);return P(q1-17,q1)});
}
// étirements face au mur : jambe gauche derrière
{ const n3=[['Position','Mains au mur, une jambe loin derrière, pied droit devant toi.'],['Avancée','Avance le bassin, jambe arrière tendue, talon au sol.'],['Étirement','Tiens, orteils vers le mur, sans creuser le dos.'],['Relâche','Recule un peu, puis change de côté.']];
  { const s='f',D=F_,Z=.82,P=u=>{const q=mix(13,27,u),L=(D.L1+D.L2)*.996,p=[0,-D.by+L*c_(q),L*s_(q)],a=mix(9,14,u);return{p,pr:[a],sp:[0],hd:[-a*.6],fL:[.1,0,D.bz,0,0,0],kL:[0,0,1],fR:[-.1,0,.53,0,-3,0],kR:[-.03,0,1],h:[.17,1.27,Z-.034],e:[.75,-1,-.2],t:[-1,0,0],w:[0,1,0,1,0],c:.03}};
    aller('etirement-des-mollets-jambe-tendue',{sexe:s,objets:{mur:{z:Z,l:1.8,h:1.85}},fort:['mollets'],aide:[],cam:{c:[0,.82,.33],h:1.85,l:1.65,az:110,el:7},T:[.6,1.5,2.2,1.2],n:n3},()=>P) }
  { const s='m',D=M_,Z=.70,P=u=>{const p=[0,mix(.955,.885,u),mix(.05,.14,u)],a=mix(5,8,u);return{p,pr:[a],sp:[0],hd:[-4],fL:[.11,0,D.bz,0,0,0],kL:[.02,0,1],fR:[-.11,0,.45,0,-3,0],kR:[-.03,0,1],h:[.2,1.32,Z-.047],e:[.75,-1,-.2],t:[-1,0,0],w:[0,1,0,1,0],c:.03}};
    aller('etirement-du-soleaire',{sexe:s,objets:{mur:{z:Z,l:1.8,h:1.95}},fort:['mollets'],aide:[],cam:{c:[0,.88,.22],h:1.98,l:1.6,az:110,el:7},T:[.6,1.5,2.2,1.2],n:[['Position','Mains au mur, pied arrière plus proche, orteils vers le mur.'],['Flexion','Plie le genou arrière et descends le bassin à la verticale.'],['Étirement','Talon arrière collé au sol, tu sens le bas du mollet.'],['Relâche','Remonte un peu, puis change de côté.']]},()=>P) }
}
// élastique autour de la cheville : deux brins depuis un point fixe, passage devant le cou-de-pied
OBJ.b2_bande=o=>{const g=new THREE.Group(),T=Array.from({length:8},()=>{const t=tige(.009,BLEU,10);g.add(t);return t}),A=V(...o.de);g.add(post(A.x,0,.55,A.z-.045,NOIR,.07),mesh(new THREE.BoxGeometry(.4,.03,.4),NOIR,A.x,.015,A.z-.045));
  g.userData.maj=p=>{const s=o.pied,f=v=>V(...v).applyQuaternion(p.q['foot.'+s]).add(p.p['foot.'+s]),P=[A.clone().add(V(-.03,0,0)),f([-.052,.012,-.01]),f([-.046,.008,.035]),f([-.022,.002,.063]),f([.022,.002,.063]),f([.046,.008,.035]),f([.052,.012,-.01]),A.clone().add(V(.03,0,0))];T.forEach((t,i)=>i<7?t.relie(P[i],P[i+1]):t.relie(P[7],P[0]))};return g};
{ // MOBILITÉ DE CHEVILLE À L'ÉLASTIQUE
  const s='f',K=-.27,fL=[.093,0,F_.bz,0,0,0];
  const P=q=>{const c=chevalier(s,K,q),o={...c,pr:[mix(4,14,(q+4)/18)],sp:[4],hd:[-6],fL,kL:[0,.2,1]},k=calc(s,o),m=x=>pt(k,'upperleg01.L',[x,-.34,.094]),d=V(0,-1,-.1).applyQuaternion(k.q['upperleg01.L']).toArray();
    return{...o,hL:m(.028),hR:m(-.03),eL:[.8,.1,-.7],eR:[-.8,-.1,-.7],tL:[-1,.2,0],tR:[1,.2,0],w:[0,1,...d],wR:[0,1,...d],c:.22}};
  aller('mobilite-de-cheville-a-l-elastique',{sexe:s,objets:{tapis:{w:.7,l:1.0,z:-.60},b2_bande:{de:[.093,.10,-1.15],pied:'L'}},fort:['mollets'],aide:[],cam:{c:[0,.52,-.36],h:1.3,l:1.75,az:60,el:9},T:[.6,1.3,.9,1.2],n:[['Départ','Élastique tendu, posé bas sur le devant de la cheville.'],['Avancée','Avance le genou devant les orteils, talon au sol.'],['Fin','L’élastique tire la cheville vers l’arrière, tiens deux secondes.'],['Retour','Reviens sans décoller le talon.']]},()=>u=>P(mix(-4,17,u)));
}
{ // CERCLES DE CHEVILLES
  const s='m',p=[0,.092,0],pr=[-12],A=[.0,.82,.57],B=[-.01,-.32,1],o={p,pr,sp:[16],hd:[6]};
  const P=f=>{const J=patte(s,p,pr,'L',A,B,{pf:14-28*c_(f),inv:4+20*s_(f)}),R=patte(s,p,pr,'R',[-.05,.012,1],[0,.012,1],{pf:14,z:[0,1,0]}),q=calc(s,{...o,...J,...R}),m=(x,y)=>pt(q,'lowerleg01.L',[x,y,.072]),d=V(...B).normalize().negate().toArray();return{...o,...J,...R,hL:m(.03,-.075),hR:m(-.03,-.13),eL:[1,-.45,-.3],eR:[-1,-.45,-.3],t:d,tR:d,wL:[0,1,-1,-.25,.05],wR:[0,1,1,-.25,.05],c:.3}};
  const F=courbe([[0,0],[.3,0],[4.9,720],[5.5,720],[10.1,0],[10.4,0]]);
  pret('cercles-de-chevilles',{sexe:s,objets:{tapis:{w:.8,l:1.75,z:.3}},fort:['mollets'],aide:[],cam:{c:[0,.40,.28],h:1.1,l:1.5,az:46,el:11},debut:1.6,etapes:[[0,'Position','Assis, un genou ramené vers toi, pied libre.',.1],[.3,'Cercles','Dessine de grands cercles avec les orteils, lentement.',2.0],[5.2,'Autre sens','Change de sens, la jambe ne bouge pas.',7.6]]},()=>film(10.4,.13,t=>P(F(t))));
}
// sangle élastique passée sous la plante du pied, un brin dans chaque main
OBJ.b2_sangle=o=>{const g=new THREE.Group(),T=Array.from({length:5},()=>{const t=tige(.008,BLEU,10);g.add(t);return t});g.userData.maj=p=>{const s=o.pied,k=s==='L'?1:-1,f=v=>V(...v).applyQuaternion(p.q['foot.'+s]).add(p.p['foot.'+s]),y=p.r[s].ball.y,P=[p['main'+(k>0?'R':'L')],f([-.05*k-.006*k,y+.035,.075]),f([-.036*k-.006*k,y-.008,.075]),f([.036*k-.006*k,y-.008,.075]),f([.05*k-.006*k,y+.035,.075]),p['main'+(k>0?'L':'R')]];T.forEach((t,i)=>t.relie(P[i],P[i+1]))};return g};
{ // ÉTIREMENT DES ISCHIOS À L'ÉLASTIQUE
  const s='m',p=[0,.104,0],pr=[-90],o={p,pr,sp:[0],hd:[-10]};
  const P=u=>{const a=mix(52,84,u),J=patte(s,p,pr,'L',[0,s_(a+2),c_(a+2)],[0,s_(a-3),c_(a-3)],{pf:mix(2,-6,u)}),R=patte(s,p,pr,'R',[-.03,-.004,1],[-.01,-.004,1],{pf:16,z:[0,1,0]}),q=calc(s,{...o,...J,...R}),F=q.p['foot.L'],h=(x,xf)=>{const H=V(x,mix(.44,.43,u),mix(-.05,-.13,u)),d=V(xf,F.y,F.z).sub(H).normalize();return H.toArray()},hL=h(.25,.16),hR=h(-.08,.05);
    return{...o,...J,...R,hL,hR,t:[-1,0,-.25],eL:[.9,-1,-.5],eR:[-.9,-1,-.5],w:[0],c:1}};
  aller('etirement-des-ischios-a-l-elastique',{sexe:s,objets:{tapis:{w:.8,l:2.0,z:0},b2_sangle:{pied:'L'}},fort:['ischios'],aide:['mollets'],cam:{c:[0,.45,.05],h:1.25,l:2.05,az:58,el:11},T:[.6,1.9,2.0,1.5],n:[['Départ','Sur le dos, élastique sous le pied, un brin dans chaque main.'],['Montée','Monte la jambe tendue en tirant doucement.'],['Étirement','Bassin et autre jambe au sol, épaules relâchées, respire.'],['Retour','Redescends lentement, puis change de jambe.']]},()=>P);
}
{ // PINCE ASSISE
  const s='f',p=[0,.095,0],A=courbe([[0,[-2,2,0]],[.45,[31,6,-6]],[1,[45,37,0]]]),H=courbe([[0,[.135,.185,.36]],[.45,[.145,.165,.60]],[1,[.155,.13,.865]]]);
  const P=u=>{const[a,b,c]=A(u),o={p:[0,mix(.09,.078,u),0],pr:[a],sp:[b],hd:[c]},f={};for(const c of'LR')Object.assign(f,patte(s,p,[a],c,[0,.006,1],[0,-.008,1],{pf:mix(10,2,u),z:[0,1,0]}));
    return{...o,...f,h:H(u),e:[1,mix(.1,.45,u),mix(-.8,-.2,u)],t:mx([-1,.35,0],[-.35,1,0],u),w:[0,1,-.1,mix(-.12,0,u),1],c:mix(.15,.35,u),g:[0,mix(0,8,u)]}};
  aller('pince-assise',{sexe:s,objets:{tapis:{w:.8,l:1.75,z:.35}},fort:['ischios'],aide:['lombaires','mollets'],cam:{c:[0,.42,.32],h:1.15,l:1.65,az:66,el:9},T:[.6,2.4,2.0,1.8],n:[['Départ','Assis, jambes tendues, dos grand.'],['Bascule','Bascule le bassin vers l’avant, dos long.'],['Étirement','Arrondis le dos en dernier, mains vers les pieds, respire.'],['Retour','Déroule le dos pour te redresser.']]},()=>P,14);
}
{ // JEFFERSON CURL
  const s='m',D=M_,f=[.1,0,.1,0,5,0],an=[-D.by,.1-D.bz],A=courbe([[0,[0,0,0]],[.18,[0,12,30]],[.45,[10,52,34]],[.75,[36,82,30]],[1,[62,88,24]]]);
  const base=(u,z)=>{const[a,b,c]=A(u),L=(D.L1+D.L2)*.9955,dz=z-an[1];return{p:[0,an[0]+Math.sqrt(L*L-dz*dz-.0001),z],pr:[a],sp:[b],hd:[c],f,k:[.05,0,1]}};
  const avec=(u,z)=>{const o=base(u,z);let R=.632,B;const jz=y=>an[1]+(z-an[1])*cl((y-an[0])/(o.p[1]-an[0]))+mix(.15,.21,ss(.1,.6,y)); // devant les jambes
    let d=[.03,-1,0];for(let i=0;i<5;i++){B=tendre(s,o,'L',d,R,{e:[.6,.1,-.8],t:[-1,0,0],w:[0],c:1});const S=calc(s,{...o,...B}).p['upperarm01.L'],zz=Math.max(S.z,jz(B.hL[1]))-S.z;d=[.02,-Math.sqrt(Math.max(.2,1-(zz/R)**2)),zz/R]}
    return{...o,h:B.hL,e:[.6,.1,-.8],t:IN,w:[0],c:1}};
  const P=u=>{let z=-.02;for(let i=0;i<7;i++)z-=1.1*(masse(calc(s,avec(u,z))).z-.035);return avec(u,z)};
  aller('jefferson-curl',{sexe:s,objets:{halteres:1},fort:['ischios','lombaires'],aide:['mollets'],cam:{c:[0,.88,.02],h:2.05,l:1.5,az:66,el:6},T:[.6,3.0,.8,2.8],n:[['Départ','Debout, haltères très légers, bras relâchés.'],['Enroulé','Rentre le menton, puis enroule une vertèbre après l’autre.'],['Bas','Jambes tendues, laisse le dos s’étirer sans forcer.'],['Déroulé','Remonte en partant du bassin, la tête en dernier.']]},()=>P,14);
}
{ // CHIEN TÊTE EN BAS
  const s='f',D=F_,zb=-.52,az=zb-D.bz,LA=57,L=(D.L1+D.L2)*.992,p0=[0,-D.by+L*s_(LA),az+L*c_(LA)],pr=140;
  const b=(p,r)=>({p,pr:[pr,0,r],sp:[-8],hd:[-4]}),bras_={e:[.75,.1,-.65],t:[-1,0,.1],w:PLAT,c:[.02],g:[8,0]};
  pret('chien-tete-en-bas',{sexe:s,objets:{tapis:{w:.8,l:1.9,z:0}},fort:['ischios','mollets'],aide:['épaules','dorsaux'],cam:{c:[0,.48,-.02],h:1.2,l:1.75,az:66,el:9},boucle:1,debut:.7,etapes:[[0,'Position','Mains au sol, fesses vers le haut, dos long.',.05],[.5,'Pédale','Plie un genou et pousse l’autre talon vers le sol.',1.0],[1.7,'Alterne','Change de jambe, repousse le sol avec les mains.',2.6]]},()=>{
    const S=o=>calc(s,o).p['upperarm01.L'],hz=(()=>{let z=.6;for(let i=0;i<12;i++){const q=calc(s,{...b(p0,0),...bras_,h:[.19,.048,z]}),A=q.p['upperarm01.L'],W=V(.19,.048,z).sub(q.r.L.palm.clone().applyQuaternion(q.qmL)),R=(q.r.L.ua.length()+q.r.L.fa.length())*.99;z+=A.z+Math.sqrt(Math.max(0,R*R-(W.x-A.x)**2-(W.y-A.y)**2))-W.z}return z})();
    const P=v=>{const l=Math.max(0,v),r=Math.max(0,-v),f=(x,k)=>[x,.012+.012*k,zb,mix(10,44,ss(0,1,k))-mix(0,10,ss(0,1,l+r-k)),0,0];return{...b([p0[0],p0[1]-.012*Math.abs(v),p0[2]],-4*v),...bras_,h:[.19,.048,hz],fL:f(.1,l),fR:f(-.1,r),kL:[.06,-.2,1],kR:[-.06,-.2,1]}};
    return film(3.4,.17,t=>P(Math.sin(2*Math.PI*t/3.4)))});
}
{ // INCHWORM
  const s='m',D=M_,zb=-.62,x=.21,Y=.044,W={w:PLAT,c:[.02]};
  // m = avancée moyenne des mains (0 = plié devant les pieds, 1 = planche)
  const LA=courbe([[0,93],[.2,77],[.35,66],[.6,47],[.85,29],[1,20.5]]),PI=courbe([[20.5,63.5],[34,44],[48,22],[62,3],[70,0],[100,0]]),SP=courbe([[0,72],[.2,46],[.35,30],[.6,12],[1,0]]),KN2=courbe([[0,20],[.3,10],[1,3]]),HD=courbe([[0,4],[.6,-4],[1,-12]]);
  const jambes=(la,P,kn)=>{const[ay,az]=chev(D,.022*ss(8,60,P),zb,P),q=kn*.5;return[0,ay+D.L2*s_(la-q)+D.L1*s_(la+q),az+D.L2*c_(la-q)+D.L1*c_(la+q)]};
  const f=P=>({f:[.1,.022*ss(8,60,P),zb,P,4,0],k:[.03,mix(0,-.9,P/64),1]});
  const Z0=zb+.24,ZT=1.0;
  const corps_=(m,h)=>{const la=LA(m),P=PI(la),p=jambes(la,P,KN2(m)),o=a=>({p,pr:[a],sp:[SP(m)],hd:[HD(m)],...f(P),h:[x,Y,Z0+m*zf()],e:[.7,.2,-1],t:IN,...W}),v=h||{hL:o(0).h,hR:[-x,Y,Z0+m*zf()]},g=a=>{const q=calc(s,{...o(a),...v});return Math.max(tension(s,q,'L',v.hL),tension(s,q,'R',v.hR))-.985};
    // le buste s'incline jusqu'à ce que les bras soient presque tendus
    let a=62,mn=9,am=62;for(let x=62;x<=150;x+=4){const v=g(x);if(v<mn){mn=v;am=x}if(v<=0)break}a=mn<=0?zero(g,am-4,am):am;return{...o(a),...h}};
  let zf_;const zf=()=>zf_??=(()=>{const p=jambes(20.5,63.5,3),S=calc(s,{p,pr:[69.5],hd:[-12],h:[x,Y,p[2]+.46]}).p['upperarm01.L'];return S.z+.03-Z0})();
  const debout=(o={})=>({p:[0,.985,zb-.10],pr:[1],sp:[0],hd:[0],...f(0),h:[.27,.80,zb-.05],e:[.4,0,-1],t:[0,0,1],w:[0],c:.2,...o});
  pret('inchworm',{sexe:s,objets:{},fort:['ischios','abdos'],aide:['épaules','mollets'],cam:{c:[0,.78,.06],h:1.95,l:2.3,az:66,el:8},debut:4.8,etapes:[[0,'Départ','Debout, puis enroule le dos et pose les mains au sol.',1.2],[1.9,'Marche','Avance une main après l’autre, jambes presque tendues.',3.0],[4.45,'Planche','Corps droit, épaules au-dessus des mains, abdos serrés.',4.8],[5.2,'Retour','Reviens avec les mains, puis redresse-toi.',6.6]]},()=>{
    const C0=corps_(0),K=[[0,debout()],[.35,debout()]];
    // enroulé vers le sol
    for(const u of[.2,.4,.6,.8,1]){const w=u,H=courbe([[0,[.27,.80,zb-.05]],[.4,[.24,.56,zb+.16]],[.8,[x,.16,Z0-.02]],[1,[x,Y,Z0]]])(w);const M=ss(.45,1,w);const q={...C0,p:courbe([[0,[0,.985,zb-.10]],[.5,[0,.965,zb-.17]],[1,C0.p]])(w),pr:[courbe([[0,1],[.5,48],[1,C0.pr[0]]])(w)],sp:[mix(0,SP(0),ss(0,1,w))],hd:[mix(0,HD(0),w)],h:H,e:mx([.4,0,-1],[.7,.2,-1],w),t:mx([0,0,1],IN,ss(.1,.8,w)),w:[0,M,0,mix(-.6,0,M),1],c:mix(.2,.02,M)};if(u<1)for(let i=0;i<3;i++){const S=calc(s,q).p['upperarm01.L'],v=V(...q.h).sub(S),l=v.length();if(l>.60)q.h=S.addScaledVector(v,.60/l).toArray()}K.push([.35+1.5*u,q])}
    // marche des mains : chaque main avance pendant que l'autre porte
    const E=[['L',0,.16],['R',0,.33],['L',.16,.5],['R',.33,.67],['L',.5,.84],['R',.67,1],['L',.84,1]],d=.36,t0=1.95,z={L:0,R:0},M=[];
    for(const[c,a,b]of E){for(const u of[0,.25,.5,.75,1]){if(u===0&&M.length)continue;const w=u*u*(3-2*u),v={...z,[c]:mix(a,b,w)},m=(v.L+v.R)/2,k=h=>[sg(h)*x,Y+(h===c?.055*Math.sin(Math.PI*u):0),Z0+v[h]*zf()];M.push([M.length/4*d,corps_(m,{hL:k('L'),hR:k('R')})])}z[c]=b}
    const Dm=E.length*d;for(const[t,o]of M)K.push([t0+t,o]);const t1=t0+Dm+.7;for(const[t,o]of[...M].reverse())K.push([t1+Dm-t,o]);
    const t2=t1+Dm+.1;for(const[t,o]of K.slice(1,7).reverse())K.push([t2+(1.85-t)*1.15,o]);K.push([t2+2.1,debout()]);return K});
}
{ // ÉTIREMENT DES QUADRICEPS DEBOUT
  const s='f';
  const P=u=>{const p=[-.05,.901,0],pr=[mix(1,-4,u),0,1.5],fl=mix(149,154,u),a=mix(1,-5,u),o={p,pr,sp:[mix(0,3,u),0,-1.5],hd:[0],fR:[-.09,0,.095,0,-6,0],kR:[-.05,0,1]},J=patte(s,p,pr,'L',[-.03,-c_(a),s_(a)],[-.01,-c_(a-fl),s_(a-fl)],{pf:mix(26,34,u)}),q=calc(s,{...o,...J}),H=pt(q,'foot.L',[.004,.008,.080]);
    const B=bras(s,{...o,...J},'R',[-1,-.42,.12],[-1,-.30,.32],{e:[.1,-.3,-1],t:[0,.35,1],w:[0],c:.15});
    return{...o,...J,...B,hL:H,eL:[.6,.35,-1],tL:[1,.1,0],wL:[mix(20,14,u)],cL:[.62],gL:[-8,-9]}};
  aller('etirement-des-quadriceps-debout',{sexe:s,objets:{},fort:['quadriceps'],aide:['fléchisseurs'],cam:{c:[0,.84,0],h:1.9,l:1.45,az:118,el:6},T:[.7,1.5,2.4,1.2],n:[['Position','Sur une jambe, attrape le dessus du pied derrière toi.'],['Traction','Amène le talon vers la fesse, genoux joints.'],['Étirement','Bassin rentré, buste droit, respire.'],['Relâche','Relâche doucement, puis change de jambe.']]},()=>P);
}
// rouleau qui roule : B[0] = position z du centre, r = rayon
OBJ.b2_rouleau=o=>{const g=new THREE.Group(),r=.07,q=cyl(r,o.l,COUS);g.add(q);for(let i=0;i<6;i++){const a=i*Math.PI/3,b=cyl(.004,o.l*.98,BLANC,'x',8);b.position.set(0,Math.cos(a)*r*.985,Math.sin(a)*r*.985);b.castShadow=false;g.add(b)}g.userData.maj=(p,P)=>{g.position.set(o.x||0,r,P.B[0]);g.rotation.x=P.B[0]/r};return g};
{ // ROULEAU QUADRICEPS
  const s='m',D=M_,x=D.hx,rho=.128,H=[.17,.05,.80];let pf_;const pied_=()=>pf_??=patte(s,[0,.272,0],[82],'R',[-.76,-.455,-.46],[.05,-.055,-1],{pf:8,z:[-1,.05,0],ref:[90,-90,0]}).fR; // bord intérieur du pied au sol
  const P=u=>{const d=mix(.11,-.11,u),z=d,zr=-.24+d/2,y=.272,al=[0,(.14+rho-y),zr-z],B=[zr,0,0,0,0,0];const fR=pied_();
    const o=a=>({p:[0,y,z],pr:[a],sp:[-6],hd:[-20],h:H,e:[.25,-1,-.55],t:[-.35,1,0],w:[0],c:.8,fR,kR:[-1,-.55,.15],B}),ey=a=>{const q=calc(s,{...o(a),...patte(s,[0,y,z],[a],'L',al,al,{pf:20,z:[0,-1,0]})});return q.p['lowerarm01.L'].y-.045};
    const a=zero(ey,68,96);return{...o(a),...patte(s,[0,y,z],[a],'L',al,al,{pf:20,z:[0,-1,0]})}};
  aller('rouleau-quadriceps',{sexe:s,objets:{b2_rouleau:{x:x+.02,l:.32}},fort:['quadriceps'],aide:[],cam:{c:[0,.22,-.08],h:.95,l:2.05,az:58,el:14},T:[.4,2.6,.4,2.6],n:[['Position','À plat ventre, sur les avant-bras, une cuisse sur le rouleau.'],['Roulé','Recule lentement, le rouleau remonte vers la hanche.'],['Pause','Arrête-toi sur les zones sensibles et respire.'],['Retour','Avance jusqu’au-dessus du genou, jamais dessus.']]},()=>P);
}
{ // ROULEAU MOLLETS
  const s='f',D=F_,rho=.055,H=[.23,.036,-.36];
  const P=u=>{const d=mix(-.09,.09,u),zr=.545+d/2,p=[0,.175,d],al=[.0,.14+rho-p[1],zr-p[2]],B=[zr,0,0,0,0,0];
    const o=a=>{const b={p,pr:[a],sp:[8],hd:[2],h:H,e:[.3,.1,-1],t:[0,0,1],w:[0,1,1,0,.35],c:.03,B},L=patte(s,p,[a],'L',al,al,{pf:20,z:[0,1,0]}),q=calc(s,{...b,...L}),A=q.p['foot.L'].clone().lerp(q.p['lowerleg01.L'],.22).add(V(-.035,.112,0)),f=pied(D,A.x,A.y,A.z,-68,-14);return{...b,...L,fR:f,kR:[-.35,1,.2]}};
    const g=a=>{const q=calc(s,o(a));return tension(s,q,'L',H)-.985},a=zero(g,-45,10);return o(a)};
  aller('rouleau-mollets',{sexe:s,objets:{b2_rouleau:{x:.04,l:.40}},fort:['mollets'],aide:[],cam:{c:[0,.36,.25],h:1.15,l:1.75,az:60,el:12},T:[.4,2.4,.4,2.4],n:[['Position','Assis, un mollet sur le rouleau, l’autre jambe croisée dessus.'],['Roulé','Soulève les fesses et avance lentement vers le genou.'],['Pause','Arrête-toi sur les zones sensibles et respire.'],['Retour','Recule jusqu’au-dessus de la cheville.']]},()=>P);
}
// à quatre pattes, bras tendus : le corps se déplace de (dx, dz) au-dessus des mains et des genoux fixes
const quatre=(s,H,K,R,x)=>{const D=DIM[s],dy=AY[s]-KN[s],az=K-Math.sqrt(D.L2**2-dy*dy);return(dx,dz)=>{const p=[dx,KN[s]+Math.sqrt(D.L1**2-dx*dx-dz*dz),K+dz],o=a=>({p,pr:[a],sp:[0],hd:[-10],f:pied(D,D.hx,AY[s],az,147,0),kL:[-dx,KN[s]-p[1],-dz],kR:[-dx,KN[s]-p[1],-dz],h:H,...x}),g=a=>{const q=calc(s,o(a)),d=c=>tension(s,q,c,[sg(c)*H[0],H[1],H[2]]);return Math.max(d('L'),d('R'))-R};return o(zero(g,60,110))}};
{ // MOBILITÉ DES POIGNETS
  const s='m',H=[.2,.058,.24],F=quatre(s,H,-.23,.988,{e:[.55,.1,-1],t:[-1,0,.1],w:PLAT,c:.02});
  pret('mobilite-des-poignets',{sexe:s,objets:{tapis:{w:.8,l:1.75,z:-.2}},fort:['avant-bras'],aide:[],boucle:1,cam:{c:[0,.38,-.02],h:1.1,l:1.65,az:52,el:11},debut:.6,etapes:[[0,'Avant','À quatre pattes, bras tendus, avance les épaules devant les mains.',.6],[1.2,'Côté','Glisse le poids vers une main, paumes collées au sol.',1.8],[2.4,'Arrière','Recule les épaules derrière les mains.',3.0],[3.6,'Autre côté','Termine le cercle, puis change de sens.',4.2]]},()=>film(4.8,.2,t=>{const a=2*Math.PI*(t-.6)/4.8;return F(.085*Math.sin(a),.02+.125*Math.cos(a))}));
}
{ // ÉTIREMENT DES FLÉCHISSEURS DES POIGNETS
  const s='f',H=[.17,.048,.22],F=quatre(s,H,-.23,.988,{e:[.5,.1,-1],t:[1,0,0],w:[0,1,0,0,-1],c:.02});
  aller('etirement-des-flechisseurs-des-poignets',{sexe:s,objets:{tapis:{w:.8,l:1.75,z:-.2}},fort:['avant-bras'],aide:[],cam:{c:[0,.36,-.1],h:1.0,l:1.5,az:52,el:11},T:[.7,1.8,2.2,1.4],n:[['Position','À quatre pattes, paumes au sol, doigts tournés vers les genoux.'],['Recul','Recule doucement le bassin, bras tendus.'],['Étirement','Paumes collées au sol, tu sens l’avant-bras s’étirer.'],['Retour','Avance pour relâcher, puis recommence.']]},()=>u=>F(0,mix(.03,-.15,u)));
}

}
