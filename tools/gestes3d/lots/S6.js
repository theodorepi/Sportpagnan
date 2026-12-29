{ // ---------- LOT S6 : gestes techniques, yoga, pilates, danse, gymnastique ----------
// Squelette sans image (mêmes calculs que le personnage) : place le corps à partir de ses appuis
const SK={},sk=s=>SK[s]??=(()=>{const q=Object.create(Perso.prototype);q.h={};for(const k of OS)q.h[k]=V(...C[s].h[k]);q.bones=OS.map(()=>({matrixWorld:{compose(){}}}));q.repos();return q})();
const calc=(s,o)=>{const q=sk(s);q.err=q.pose(piste([[0,o],[1,o]]).K[0].o);return q};
const masse=q=>{const p=q.p,c=V();let W=0;const a=(k,w)=>{c.addScaledVector(p[k],w);W+=w},m=(i,j,w,t=.5)=>{a(i,w*(1-t));a(j,w*t)};m('root','spine02',26);m('spine03','spine01',17);a('head',8);for(const s of'LR'){const g=k=>k+'.'+s;m(g('upperleg01'),g('lowerleg01'),10,.43);m(g('lowerleg01'),g('foot'),4.5,.43);m(g('foot'),g('toe1-1'),1.5);m(g('upperarm01'),g('lowerarm01'),2.7);m(g('lowerarm01'),g('wrist'),1.6);a(g('finger3-1'),.6)}return c.divideScalar(W)};
const nv=v=>Array.isArray(v)?V(...v):v.clone(),sg=c=>c==='L'?1:-1,PLAT=[0,1,0,0,1],E3=a=>[0,1,2].map(i=>[].concat(a||[0])[i]||0);
const pt=(q,os,v)=>V(...v).applyQuaternion(q.q[os]).add(q.p[os]).toArray(),dr=(q,os,v)=>V(...v).applyQuaternion(q.q[os]).toArray();
const angles=(qf,r=[0,0,0])=>{const E=new THREE.Euler().setFromQuaternion(qf,'YXZ'),n=(v,z)=>{while(v-z>180)v-=360;while(v-z<-180)v+=360;return v},e=[E.x/D2R,E.y/D2R,E.z/D2R],A=[e,[180-e[0],e[1]+180,e[2]+180]].map(a=>a.map((v,i)=>n(v,r[i]))),d=a=>Math.hypot(...a.map((v,i)=>v-r[i]));return d(A[0])<=d(A[1])?A[0]:A[1]};
const LJ=(s,k=175)=>{const D=sk(s).r.L,a=D.th.length(),b=D.sh.length();return Math.sqrt(a*a+b*b-2*a*b*c_(k))}; // hanche à cheville pour un genou ouvert à k degrés
const hj=(s,o,c)=>V(sk(s).h['upperleg01.'+c].x,0,0).applyQuaternion(euler(...E3(o.pr))).add(V(...o.p));
// pied : appui (avant-pied) à partir de la cheville A et de la rotation F ; et l'inverse
const appuiPied=(s,c,A,F)=>[...sk(s).r[c].ball.clone().applyQuaternion(euler(...F)).add(nv(A)).toArray(),...F];
const cheville=(s,c,f)=>V(...f.slice(0,3)).sub(sk(s).r[c].ball.clone().applyQuaternion(euler(f[3]||0,f[4]||0,f[5]||0)));
// hauteur du bassin pour que la jambe c, pied fixe, ait le genou ouvert à k degrés
const haut=(s,o,c,k=175)=>{const A=cheville(s,c,o['f'+c]),H=hj(s,o,c),L=LJ(s,k);return[o.p[0],A.y+Math.sqrt(Math.max(.01,L*L-(A.x-H.x)**2-(A.z-H.z)**2))-(H.y-o.p[1]),o.p[2]]};
// jambe libre : A = direction de la cuisse, B = direction du tibia (repère du monde), pf = pointe, z = devant du tibia si la jambe est tendue
const patte=(s,o,c,A,B,{pf=0,inv=0,ref,z,oz}={})=>{const q=euler(...E3(o.pr)),D=sk(s).r[c];A=nv(A).normalize();B=nv(B||A).normalize();const hip=hj(s,o,c);
  let x=A.clone().cross(B);if(x.length()<.06||z){const w=z?nv(z):V(0,0,1).applyQuaternion(q);x=B.clone().negate().cross(w)}x.normalize();
  const y=B.clone().negate(),zz=x.clone().cross(y).normalize(),qf=Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,zz)).multiply(euler(pf,0,0)).multiply(euler(0,0,sg(c)*inv)),an=hip.clone().addScaledVector(A,D.th.length()*.998).addScaledVector(B,D.sh.length()*.998),b=an.clone().add(D.ball.clone().applyQuaternion(qf)),k=A.clone().sub(B).addScaledVector(zz,.12);
  return{['f'+c]:[b.x,b.y,b.z,...angles(qf,ref)],['k'+c]:[k.x,k.y,k.z]}};
// bras libre : A = direction du bras, B = direction de l'avant-bras
const bras=(s,o,c,A,B,x={})=>{A=nv(A).normalize();B=nv(B||A).normalize();const[l1,l2]=BR[s],e=x.e?nv(x.e):A.clone().sub(B),r={['e'+c]:e.toArray(),['t'+c]:x.t||[0,0,1],['w'+c]:x.w||[0],['c'+c]:[x.c??.12],['g'+c]:x.g||[0,0]};let H=V(0,1,0),d=A.clone().multiplyScalar(l1).addScaledVector(B,l2*.985);for(let i=0;i<6;i++){const q=calc(s,{...o,...r,['h'+c]:H.toArray()});H=q.p['upperarm01.'+c].clone().add(d)}return{...r,['h'+c]:H.toArray()}};
// les deux bras en miroir dans le repère du buste (x vers l'extérieur, y vers la tête, z devant)
const bras2=(s,o,A,B,x={})=>{const q=calc(s,{...o,h:[.4,1,.3]}).chest.clone(),f=(v,c)=>v&&V(sg(c)*v[0],v[1],v[2]).applyQuaternion(q).toArray(),r={};for(const c of'LR'){const w=x.w&&x.w[1]?[x.w[0],x.w[1],...f(x.w.slice(2),c)]:x.w;Object.assign(r,bras(s,o,c,f(A,c),f(B||A,c),{...x,e:f(x.e,c),t:f(x.t||[0,0,1],c),w}))}return r};
const priere=(s,o,y=-.10,z=.30,W=[0,1,.45])=>{const q=calc(s,{...o,h:[.4,1,.3]}),r={};for(const c of'LR'){const k=sg(c);r['h'+c]=pt(q,'spine01',[k*.022,y,z]);r['e'+c]=dr(q,'spine01',[k,-.75,-.25]);r['t'+c]=dr(q,'spine01',[0,.35,-1]);r['w'+c]=[0,1,...dr(q,'spine01',W)];r['c'+c]=[.03];r['g'+c]=[0,0]}return r};
// inconnues x telles que les écarts F(x) s'annulent (Gauss-Newton amorti)
const resous=(F,x,n=14,h=.4,mx=15)=>{x=[...x];let f=F(x);for(let it=0;it<n&&Math.hypot(...f)>4e-4;it++){const m=x.length,J=x.map((_,j)=>{const y=[...x],hh=Array.isArray(h)?h[j]:h;y[j]+=hh;return F(y).map((v,i)=>(v-f[i])/hh)}),A=Array.from({length:m},(_,a)=>[...Array.from({length:m},(_,b)=>J[a].reduce((t,v,i)=>t+v*J[b][i],a===b?1e-9:0)),-J[a].reduce((t,v,i)=>t+v*f[i],0)]);
  for(let i=0;i<m;i++){let q=i;for(let k=i+1;k<m;k++)if(Math.abs(A[k][i])>Math.abs(A[q][i]))q=k;[A[i],A[q]]=[A[q],A[i]];for(let k=0;k<m;k++)if(k!==i){const g=A[k][i]/A[i][i];for(let c=i;c<=m;c++)A[k][c]-=g*A[i][c]}}
  const d=A.map((l,i)=>cl(l[m]/l[i],-(mx[i]??mx),mx[i]??mx));let t=1;for(;t>.05;t/=2){const y=x.map((v,i)=>v+t*d[i]),g=F(y);if(Math.hypot(...g)<Math.hypot(...f)){x=y;f=g;break}}if(t<=.05)break}return x};
// les angles de pied restent continus d'une clé à l'autre
const lisse=k=>{for(let i=1;i<k.length;i++)for(const c of['fL','fR']){const a=k[i-1][1][c],b=k[i][1][c];if(a&&b&&b.length>3){const[x,y,z]=[b[3]||0,b[4]||0,b[5]||0];k[i][1][c]=[b[0],b[1],b[2],...angles(euler(x,y,z),[a[3]||0,a[4]||0,a[5]||0])]}}return k};
// f:… devient fL et fR, pour que lisse et patte s'y retrouvent
const deux=o=>{const r={};for(const k in o){if(mir[k]&&!CH[k]){const v=[].concat(o[k]);r[k+'L']=v;r[k+'R']=mir[k](v.concat(k==='f'?[0,0,0].slice(0,6-v.length):[]))}}return{...r,...Object.fromEntries(Object.entries(o).filter(([k])=>!(mir[k]&&!CH[k])))}};
const pret=(id,o,f)=>{ajoute(id,{T:[.5,1,.5,1],n:[[],[],[],[]],...o,k:[[0,{}],[1,{}]]});Object.defineProperty(EX[EX.length-1],'k',{configurable:true,enumerable:true,get(){const v=lisse(f());Object.defineProperty(this,'k',{value:v,writable:true,configurable:true,enumerable:true});return v}})};
const pas=(n,f)=>Array.from({length:n+1},(_,i)=>{const u=i/n;return[u,f(u*u*(3-2*u))]}),aller=(id,o,f,n=12)=>pret(id,o,()=>cycle(pas(n,f()),o.T));
const courbe=L=>{const n=L.length,f=(j,t)=>{const v=i=>L[i][1][j]??L[i][1],T=i=>L[i][0],m=i=>{if(i<1||i>n-2)return 0;const a=(v(i)-v(i-1))/(T(i)-T(i-1)),b=(v(i+1)-v(i))/(T(i+1)-T(i));return a*b<=0?0:2*a*b/(a+b)};t=cl(t,T(0),T(n-1));let i=0;while(i<n-2&&t>=T(i+1))i++;const h=T(i+1)-T(i),u=(t-T(i))/h,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*v(i)+(u3-2*u2+u)*h*m(i)+(3*u2-2*u3)*v(i+1)+(u3-u2)*h*m(i+1)};return Array.isArray(L[0][1])?t=>L[0][1].map((_,j)=>f(j,t)):t=>f(0,t)};
const film=(D,pas,f)=>{const n=Math.round(D/pas);return Array.from({length:n+1},(_,i)=>[i*D/n,f(i*D/n)])};
// fait glisser le bassin en x et z pour amener le centre de masse à l'aplomb de [cx,cz] (null = libre)
const aplomb=(s,B,[cx,cz],p=[0,.9,0],n=10)=>{let o=B(p);for(let i=0;i<n;i++){const m=masse(calc(s,o));p=[cx==null?p[0]:p[0]+(cx-m.x),p[1],cz==null?p[2]:p[2]+(cz-m.z)];o=B(p)}return o};
// tapis très mince : les appuis calculés au sol restent visibles dessus
OBJ.s6_tapis=o=>mesh(new THREE.BoxGeometry(o.w,.004,o.l),TAPIS,o.x||0,.002,o.z||0);
const TAP=(w=.8,l=1.9,z=0,x=0)=>({s6_tapis:{w,l,z,x}});

// avant-bras posé : coude en E, poignet en W
const avb=(s,o,c,E,W)=>{let h=o['h'+c]||W;o={...o,['h'+c]:h};for(let i=0;i<5;i++){const q=calc(s,o),S=q.p['upperarm01.'+c],m=nv(W).sub(S).normalize(),e=nv(E).sub(S);e.addScaledVector(m,-e.dot(m)).normalize();calc(s,o={...o,['e'+c]:e.toArray()});const w=sk(s).p['wrist.'+c];h=h.map((v,i)=>v+nv(W).getComponent(i)-w.getComponent(i));o['h'+c]=h}return o};
// amène une articulation à un endroit donné [y,z] en déplaçant le bassin
const cale=(s,B,os,[y,z],p=[0,1,0])=>{let o=B(p);for(let i=0;i<5;i++){const v=calc(s,o).p[os];p=[p[0],p[1]+y-v.y,z==null?p[2]:p[2]+z-v.z];o=B(p)}return o};
const dir=a=>[0,s_(a),c_(a)]; // direction dans le plan de profil : 0 = devant (+z), 90 = vers le haut
{ // GUERRIER 1, GUERRIER 2, TRIANGLE
  const n=(a,b,c,d)=>[['Position',a],['Flexion',b],['Maintien',c],['Retour',d]];
  { const s='f',fL=appuiPied(s,'L',[.10,.0818,.40],[0,0,0]),fR=appuiPied(s,'R',[-.12,.0818,-.60],[0,-48,0]);
    const f=u=>{let o={p:[0,.7,mix(-.115,-.005,u)],pr:[mix(3,-1,u),-5,0],sp:[mix(0,-12,u),3,0],hd:[mix(0,-10,u)],fL,fR,kL:[.05,.2,1],kR:[-.75,0,.75]};o={...o,p:haut(s,o,'R',175)};const a=mix(8,176,ss(0,.95,u));return{...o,...bras2(s,o,[.10,-c_(a),s_(a)],null,{t:[-.05,s_(a),c_(a)],c:.03,e:[.6,-s_(a),-c_(a)]})}};
    aller('guerrier-1',{nom:'Guerrier 1',sexe:s,objets:TAP(.75,1.95,-.05),fort:['quadriceps','fessiers'],aide:['épaules','fléchisseurs','mollets'],cam:{c:[0,.88,-.05],h:2.0,l:1.9,az:62,el:7},T:[.6,1.9,2.4,1.6],
      n:n('Grande fente, pied arrière tourné à 45°, talon au sol.','Plie le genou avant au-dessus de la cheville et monte les bras.','Hanches vers l’avant, jambe arrière tendue, respire.','Tends la jambe avant et baisse les bras.')},()=>f) }
  { const s='m',fL=appuiPied(s,'L',[.56,.0868,0],[0,90,0]),fR=appuiPied(s,'R',[-.62,.0868,-.02],[0,10,0]);
    const f=u=>{let o={p:[mix(-.03,.115,u),.7,0],pr:[2,mix(4,8,u),0],sp:[0,mix(-4,-8,u),0],hd:[0,mix(20,74,ss(0,.8,u)),0],fL,fR,kL:[1,.2,.08],kR:[-.25,0,1]};o={...o,p:haut(s,o,'R',175)};
      const B=(c,x)=>bras(s,o,c,x,null,{t:[0,0,1],e:[0,-.3,-1],c:.03}),a=mix(20,90,ss(0,.8,u));return{...o,...B('L',[s_(a),-c_(a),0]),...B('R',[-s_(a),-c_(a),0])}};
    aller('guerrier-2',{nom:'Guerrier 2',sexe:s,objets:TAP(1.95,.75,.03),fort:['quadriceps','fessiers'],aide:['adducteurs','épaules'],cam:{c:[.06,.82,0],h:1.85,l:2.3,az:16,el:7},T:[.6,1.9,2.4,1.6],
      n:n('Jambes très écartées, pied avant ouvert à 90°.','Plie le genou avant dans l’axe des orteils, bras à l’horizontale.','Buste droit au milieu, regard vers la main avant.','Tends la jambe avant et baisse les bras.')},()=>f) }
  { const s='f',fL=appuiPied(s,'L',[.46,.0818,0],[0,88,0]),fR=appuiPied(s,'R',[-.48,.0818,-.02],[0,8,0]);
    const f=u=>{const G=(r,y)=>{let o={p:[mix(0,-.09,u),.7,mix(0,-.02,u)],pr:[mix(1,3,u),2,-r],sp:[0,0,-y],hd:[0,mix(0,-52,ss(.35,1,u)),mix(0,-4,u)],fL,fR,kL:[1,.05,.1],kR:[-.2,0,1]};return o};
      const G2=()=>{const o=G(mix(0,52,u),mix(0,26,u));for(let i=0;i<30;i++){for(const[c,k]of[['R',1],['L',-1]]){const A=cheville(s,c,o['f'+c]),d=hj(s,o,c).sub(A),e=LJ(s,175)-d.length();d.normalize();o.p[0]+=d.x*e*.7;o.p[1]+=d.y*e*.7}}return o},o=G2();
      // les bras restent sur une même ligne, perpendiculaire au buste
      const B=(c,x)=>bras(s,o,c,x,null,{t:[0,0,1],e:[0,-.2,-1],c:.03}),a=mix(90,2,u);return{...o,...B('L',[s_(a),-c_(a),.10*u]),...B('R',[-s_(a),c_(a),0])}};
    aller('triangle-yoga',{nom:'Triangle',sexe:s,objets:TAP(1.8,.75,.03),fort:['ischios','obliques'],aide:['adducteurs','fessiers'],cam:{c:[.05,.82,0],h:1.85,l:1.95,az:14,el:7},T:[.6,2.0,2.4,1.7],
      n:[['Position','Jambes tendues et écartées, bras à l’horizontale.'],['Bascule','Allonge le buste sur le côté, à partir de la hanche.'],['Maintien','Main sur le tibia, autre bras vers le ciel, regard vers le haut.'],['Retour','Remonte en poussant dans les pieds.']]},()=>f) }
}
{ // GUERRIER 3
  const s='m',f0=[.05,0,.1,0,4,0];
  const f=u=>{const a=mix(1,86,u),B=p=>{let o={p,pr:[a,0,0],sp:[mix(0,-6,u)],hd:[mix(0,-16,u)],fL:f0,kL:[.05,0,1]};o={...o,p:haut(s,o,'L',mix(178,172,u))};const l=ss(0,.12,u),d=[mix(-.05,-.02,u),-c_(a),-s_(a)];
      const J=patte(s,o,'R',d,null,{pf:mix(0,6,l),z:[0,-s_(a),c_(a)],ref:[a,0,0]});return{...o,...J,...bras2(s,o,[.06,1,.03],null,{t:[0,0,-1],e:[.6,0,.5],c:.03})}};return aplomb(s,B,[mix(.0,.045,ss(0,.15,u)),mix(.04,.05,u)],[0,.95,0])};
  aller('guerrier-3',{nom:'Guerrier 3',sexe:s,objets:TAP(.7,1.9,0),fort:['ischios','fessiers'],aide:['lombaires','abdos','épaules'],cam:{c:[0,1.12,.1],h:2.6,l:2.45,az:66,el:7},T:[.7,2.2,2.2,1.9],
    n:[['Départ','Debout, bras tendus au-dessus de la tête.'],['Bascule','Penche le buste et lève la jambe arrière, comme une seule ligne.'],['Maintien','Bras, dos et jambe à l’horizontale, hanches face au sol.'],['Retour','Redresse-toi d’un bloc, sans perdre l’équilibre.']]},()=>f,14);
}
{ // CHAISE
  const s='f',ff=[.062,0,.1,0,1,0];
  const f=u=>{const B=p=>{let o={p:[p[0],mix(.90,.625,u),p[2]],pr:[mix(1,38,u)],sp:[mix(0,-8,u)],hd:[mix(0,-20,u)],f:ff,k:[.03,0,1]};const a=mix(6,174,ss(0,.9,u));return{...deux(o),...bras2(s,o,[.08,-c_(a),s_(a)],null,{t:[-.05,s_(a),c_(a)],c:.03,e:[.6,-s_(a),-c_(a)]})}};return aplomb(s,B,[null,mix(.03,.035,u)])};
  aller('chaise-yoga',{nom:'Posture de la chaise',sexe:s,objets:TAP(.7,1.6,0),fort:['quadriceps','fessiers'],aide:['lombaires','épaules'],cam:{c:[0,.86,.05],h:2.0,l:1.55,az:62,el:7},T:[.6,1.7,2.4,1.4],
    n:[['Départ','Debout, pieds joints, bras le long du corps.'],['Assise','Recule les hanches comme pour t’asseoir et monte les bras.'],['Maintien','Talons au sol, bras dans l’axe du dos, respire.'],['Retour','Pousse le sol pour te redresser.']]},()=>f);
}
{ // FENTE BASSE
  const s='m',D=DIM[s],KY=.058,AY=.082,fL=appuiPied(s,'L',[.11,.0868,.46],[0,0,0]);
  const f=u=>{const e=mix(8,38,u),x=-D.hx,K=[x,KY,-.12],o={p:[0,KY+D.L1*c_(e),K[2]+D.L1*s_(e)],pr:[mix(3,-2,u)],sp:[mix(0,-20,u)],hd:[mix(0,-12,u)],fL,kL:[.03,.3,1]};
    const az=-Math.sqrt(D.L2**2-(AY-KY)**2),fR=[x,...pied(D,x,AY,K[2]+az,147).slice(1)],a=mix(10,176,ss(0,.95,u));
    return{...o,fR,kR:[0,-1,.75],...bras2(s,o,[.10,-c_(a),s_(a)],null,{t:[-.05,s_(a),c_(a)],c:.03,e:[.6,-s_(a),-c_(a)]})}};
  aller('fente-basse-yoga',{nom:'Fente basse',sexe:s,objets:TAP(.75,1.95,0),fort:['fléchisseurs'],aide:['quadriceps','fessiers','épaules'],cam:{c:[0,.75,-.02],h:1.85,l:1.7,az:62,el:7},T:[.6,2.0,2.4,1.6],
    n:[['Départ','Genou arrière au sol, pied avant à plat, buste droit.'],['Descente','Avance les hanches vers le bas et monte les bras.'],['Maintien','Ouvre la poitrine, genou avant dans l’axe du pied, respire.'],['Retour','Recule les hanches et baisse les bras.']]},()=>f);
}
{ // ARBRE
  const s='f',fL=[.045,0,.1,0,4,0],q0=euler(0,-4,0),q1=Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0,.12,1).normalize(),V(-1,.0,0),V(0,-1,.12).normalize()));
  // l : montée du pied (0 au sol, 1 contre la cuisse), h : bras (0 le long du corps, 1 en prière, 2 au-dessus)
  const A=courbe([[0,[-.115,.0818,-.027]],[.3,[-.16,.27,-.03]],[.65,[-.17,.56,.07]],[.85,[-.10,.66,.06]],[1,[-.058,.665,.022]]]),K=courbe([[0,[-.05,0,1]],[.35,[-.25,.1,1]],[.7,[-.9,.1,.75]],[1,[-1,.05,.22]]]),W=courbe([[0,0],[.3,.12],[.7,.75],[1,1]]);
  const f=(l,h)=>{const B=p=>{let o={p,pr:[1,mix(0,-3,l),mix(0,-1.5,l)],sp:[0,mix(0,3,l),mix(0,1.5,l)],hd:[0],fL,kL:[.05,0,1]};o={...o,p:haut(s,o,'L',177)};const q=q0.clone().slerp(q1,W(l));let an=A(l);const F=angles(q);o={...o,fR:appuiPied(s,'R',an,F),kR:K(l)};
      const bas=bras2(s,o,[.18,-1,.06],[.10,-1,.16],{e:[.4,0,-1],t:[0,0,1]});if(h<=0)return{...o,...bas};const pr=priere(s,o),ht=bras2(s,o,[.03,1,.0],[-.05,1,.0],{t:[0,-.05,-1],e:[1,0,.1],c:.03});
      const m=(a,b,u,mid)=>{const r={};for(const c of'LR')for(const k of'hetwcg')r[k+c]=a[k+c].map((v,i)=>mix(v,b[k+c][i]??0,u));if(mid)for(const c of'LR')r['h'+c]=plus(r['h'+c],V(sg(c)*mid[0],mid[1],mid[2]).toArray(),Math.sin(Math.PI*u));return r};
      for(const z of[bas,ht])for(const c of'LR')z['w'+c]=[0,0,0,1,.4];
      const md=priere(s,o,.12,.27);if(h<=1)return{...o,...m(bas,pr,h,[.05,0,.08])};
      return{...o,...m(pr,ht,h-1,[0,0,.05])}};return aplomb(s,B,[mix(0,.045,ss(0,.12,l)),.04],[0,.88,0])};
  pret('arbre-yoga',{nom:'Posture de l’arbre',sexe:s,objets:TAP(.8,1.3,0),fort:['fessiers','mollets'],aide:['adducteurs','quadriceps','abdos'],cam:{c:[0,1.02,0],h:2.3,l:1.5,az:22,el:6},debut:5.6,
    etapes:[[0,'Appui','Debout, passe le poids sur une jambe.',.3],[.7,'Placement','Pose la plante du pied contre l’intérieur de la cuisse, jamais sur le genou.',2.3],[3.0,'Maintien','Mains jointes, puis bras vers le ciel, regard fixe devant toi.',5.6],[7.4,'Retour','Baisse les bras et repose le pied doucement.',9.0]]},
    ()=>{const l=courbe([[0,0],[1.0,0],[3.0,1],[7.8,1],[9.2,0],[10,0]]),h=courbe([[0,0],[.4,0],[1.9,1],[3.6,1],[4.8,2],[6.9,2],[7.9,1],[8.3,1],[9.8,0],[10,0]]);return film(10,.2,t=>f(l(t),h(t)))});
}
{ // SAVASANA
  const s='m',o0={p:[0,.088,0],pr:[-90],sp:[2],hd:[-13]};
  const f=u=>{const o={...o0,sp:[mix(1,3,u)]};const r={...o};for(const c of'LR'){const k=sg(c);Object.assign(r,patte(s,o,c,[k*.16,.0,1],[k*.13,-.012,1],{pf:32,z:[k*.75,1,0]}),bras(s,o,c,[k*.62,-.08,1],[k*.58,-.13,1],{e:[k,0,-.1],t:[k*.9,.1,-.5],c:.28}))}return r};
  pret('savasana',{nom:'Relaxation, savasana',sexe:s,objets:TAP(1.0,2.1,0),fort:[],aide:[],cam:{c:[0,.15,.0],h:1.25,l:2.2,az:56,el:26},debut:1,etapes:[[0,'Position','Sur le dos, bras et jambes écartés, paumes vers le ciel.',.4],[2.4,'Relâche','Ferme les yeux, relâche chaque muscle et respire doucement.',2.6]]},()=>film(4.8,.4,t=>f(.5-.5*Math.cos(2*Math.PI*t/4.8))));
}
{ // CHATURANGA
  const s='m',D=DIM[s],Hz=.36,x=.2,H=[x,.036,Hz];
  let zb=-.95;const by=P=>.012+.045*ss(72,104,P),B=([a,P])=>{const y=by(P),an=V(0,-D.by,-D.bz).applyQuaternion(euler(P,0,0)).add(V(0,y,zb)),L=D.L1+D.L2-.0025;return{p:[0,an.y+L*s_(a),an.z+L*c_(a)],pr:[90-a],sp:[0],f:[.09,y,zb,P,0,0],k:[0,-1,.02],h:H,t:IN,w:PLAT,c:.02}};
  const S=courbe([[0,[.603,.0]],[.35,[.56,.10]],[1,[.335,.215]]]);let x0;
  const G0=(u,v)=>({...B(v),e:mx([.35,.1,-1],[.16,1,-.75],ss(0,.9,u)),hd:[mix(-12,-20,u)],g:[0,mix(8,0,u)]});
  const ec=(u,v)=>{const q=calc(s,G0(u,v)).p['upperarm01.L'],[y,z]=S(u);return[q.y-y,q.z-Hz-z]};
  const f=u=>{const r=resous(v=>ec(u,v),x0,30);x0=r;return G0(u,r)};
  aller('chaturanga',{nom:'Chaturanga',sexe:s,objets:TAP(.8,2.1,-.1),fort:['triceps','pectoraux'],aide:['abdos','épaules'],cam:{c:[0,.32,-.1],h:1.15,l:2.1,az:66,el:9},T:[.6,1.9,1.3,1.4],
    n:[['Départ','Planche, bras tendus, corps droit.'],['Descente','Avance un peu les épaules, puis plie les coudes le long des côtes.'],['Maintien','Coudes à 90°, corps droit juste au-dessus du sol.'],['Retour','Repousse le sol sans creuser le dos.']]},()=>{const r=resous(v=>{zb=v[1];return ec(0,[v[0],54])},[19,-.95],20,[.4,.004],[8,.2]);zb=r[1];x0=[r[0],54];return f});
}
{ // ÉQUILIBRE SUR LA TÊTE
  const s='f',TOP=.148;
  const G=(pr,jb,sp=0,hd=0)=>{let o=cale(s,p=>({p,pr:[pr],sp:[sp],hd:[hd],h:[.03,.1,.2]}),'head',[TOP+.012,0]);for(let i=0;i<3;i++){const q=calc(s,o),v=pt(q,'head',[0,TOP,0]);o.p=[0,o.p[1]+.012-v[1],o.p[2]-v[2]]}
    return{...o,...jb(o)}};
  const br=o=>{for(let i=0;i<2;i++){const S=calc(s,o).p['upperarm01.L'],l=.2555,dy=S.y-.047,x=.185,r=Math.sqrt(Math.max(0,l*l-dy*dy-(x-S.x)**2)),E=[x,.047,S.z-r],W=[.028,.055,.0];W[2]=E[2]+Math.sqrt(sk(s).r.L.fa.length()**2-(E[0]-W[0])**2);o=avb(s,{...o,tL:[0,1,0],wL:[0,1,-.62,0,.7],cL:[.45],gL:[4,0]},'L',E,W)}for(const c of'hetwcg')o[c+'R']=mir[c](o[c+'L']);delete o.h;return o};
  const air=(a,k,pf=35)=>o=>{const r={};for(const c of'LR')Object.assign(r,patte(s,o,c,[sg(c)*-.035,c_(a),-s_(a)],[sg(c)*-.03,c_(a-k),-s_(a-k)],{pf,ref:[-180,0,0],z:[0,s_(a-k),-(-1)*-c_(a-k)]}));return r};
  const stab=(a,k,cz=.02,sp=0)=>{const F=t=>G(t,air(a,k),sp),r=resous(v=>[masse(calc(s,br(F(v[0])))).z-cz],[180],8,.6);return br(F(r[0]))};
  const bas=(pr,z,P,y=.012)=>br(G(pr,()=>deux({f:[.07,y,z,P,0,0],k:[.05,.35,1]}),16));
  pret('equilibre-sur-la-tete',{nom:'Équilibre sur la tête',sexe:s,objets:TAP(.8,1.7,-.25),fort:['épaules','abdos'],aide:['trapèzes','fessiers','lombaires'],cam:{c:[0,.86,-.12],h:2.1,l:1.7,az:68,el:7},debut:6,
    etapes:[[0,'Placement','Avant-bras au sol, mains croisées autour de la tête, hanches hautes.',.3],[.8,'Groupé','Pousse dans les avant-bras et ramène les genoux, sans élan.',2.6],[3.2,'Extension','Déplie les jambes lentement vers le ciel.',4.2],[5.0,'Maintien','Poids surtout sur les avant-bras, nuque longue.',6]]},
    ()=>{const A=[[0,bas(166,-.45,26)],[.8,bas(166,-.45,26)],[1.4,bas(174,-.42,46)]],Z=[[2.0,stab(136,80,.0,8)],[2.6,stab(112,128,.01,8)],[3.2,stab(104,130,.01,6)],[3.8,stab(62,112,.015,3)],[4.4,stab(24,62,.02,0)],[5.0,stab(2,4,.025)],[6.0,stab(0,3,.03)],[7.0,stab(2,4,.025)]],L=[...A,...Z];
      return[...L,[7.6,Z[4][1]],[8.2,Z[3][1]],[8.8,Z[2][1]],[9.3,Z[1][1]],[9.9,Z[0][1]],[10.5,A[2][1]],[11.1,A[0][1]],[11.5,A[0][1]]]});
}
{ // CHANDELLE
  const s='m',SH=.092; // épaules posées
  // r : tangage du bassin, a : direction des jambes (0 devant, 90 en haut, 180 vers la tête), m : bras (0 au sol, 1 mains dans le dos)
  const PZ=-.56,f=([r,sp,hd,a,k,ny,m])=>{let o=cale(s,p=>({p,pr:[r],sp:[sp],hd:[hd],h:[.3,.05,0]}),'neck01',[ny,PZ]);o={...o,g:[26*m,0]};delete o.h;
    for(const c of'LR')Object.assign(o,patte(s,o,c,dir(a+k*.5),dir(a-k*.5),{pf:mix(18,38,ss(30,90,a)),z:[0,c_(a),-s_(a)],ref:[-a,0,0]}));
    const q=calc(s,{...o,h:[.3,.05,0]}),S=q.p['upperarm01.L'],l1=.271;
    const x=mix(.27,.225,m),ey=.05,E=V(x,ey,S.z+Math.sqrt(Math.max(.02,l1*l1-(S.y-ey)**2-(x-S.x)**2)));
    const Mf=y=>V(...pt(q,'spine03',[.075,y,-.088])),M=(()=>{let a=-.2,b=.28;for(let i=0;i<20;i++){const c=(a+b)/2;Mf(c).distanceTo(E)>.335?a=c:b=c}return Mf(a)})();
    // l'avant-bras tourne autour du coude posé au sol, le pouce passe par le haut puis vers l'extérieur
    const d0=V(-.02,.012,.31),d1=M.clone().sub(E),w=ss(0,1,m),q01=Q().slerp(Q().setFromUnitVectors(d0.clone().normalize(),d1.clone().normalize()),w),d=d0.clone().normalize().applyQuaternion(q01).multiplyScalar(mix(d0.length(),d1.length(),w)),H=E.clone().add(d);
    const fe=dr(q,'spine03',[-.5,-1,-.05]),T=courbe([[0,[-1,.0,0]],[.3,[-.5,.9,-.1]],[.62,[.45,.5,-.75]],[1,dr(q,'spine03',[.9,-.35,.25])]])(m),fg=mx(d.clone().normalize().toArray(),fe,ss(.55,1,m)),dn=E.clone().sub(S);
    return{...o,...deux({h:H.toArray(),e:E.clone().sub(S.clone().lerp(H,.5)).addScaledVector(V(.05,-.01,0),1).toArray(),t:T,w:[0,1,...mx([0,0,1],fg,ss(0,.2,m))],c:mix(.03,.1,m)})}};
  const L=[[0,[-90,2,-10,1,3,.122,0]],[.7,[-90,2,-10,1,3,.122,0]],[1.4,[-94,8,4,52,8,.122,0]],[2.1,[-100,16,18,92,10,.128,0]],[2.8,[-126,30,44,120,8,.118,0]],[3.3,[-148,24,62,124,6,.110,0]],[4.3,[-160,10,78,110,4,.112,1]],[5.0,[-169,3,86,92,3,.128,1]],[6.2,[-170,2,87,91,3,.128,1]]],Pt=courbe(L);
  pret('chandelle',{nom:'Chandelle',sexe:s,objets:TAP(.85,2.2,-.05),fort:['abdos','fessiers'],aide:['lombaires','épaules','triceps'],cam:{c:[0,.72,-.05],h:1.8,l:2.15,az:66,el:9},debut:5.2,
    etapes:[[0,'Départ','Sur le dos, jambes tendues, bras le long du corps.',.3],[.7,'Montée','Lève les jambes, puis décolle le bassin.',2.6],[3.4,'Chandelle','Mains dans le dos, corps à la verticale sur les épaules, tête immobile.',5.2],[7.4,'Retour','Redescends lentement, vertèbre après vertèbre.',9.6]]},
    ()=>[...film(6.2,.155,t=>f(Pt(t))),...film(6.2,.155,t=>f(Pt(6.2-t))).slice(1).map(([t,o])=>[t+6.2,o])]);
}
const PY={m:.108,f:.110}; // hauteur du bassin couché sur le dos
{ // HUNDRED
  const s='f',D=2.5;
  const f=t=>{const w=.5-.5*Math.cos(2*Math.PI*t/(D/5)),b=.5-.5*Math.cos(2*Math.PI*t/(2*D)),o={p:[0,PY[s],0],pr:[-101],sp:[mix(42,44,b)],hd:[mix(16,18,b)]},l=dir(48);
    for(const c of'LR')Object.assign(o,patte(s,o,c,[sg(c)*-.03,l[1],l[2]],null,{pf:52,z:[0,c_(48),-s_(48)],ref:[-48,0,0]}));
    const a=mix(-13,-1,w),A=[.17,s_(a),c_(a)];for(const c of'LR')Object.assign(o,bras(s,o,c,[sg(c)*A[0],A[1],A[2]],null,{t:[-sg(c),0,0],e:[sg(c),.3,0],c:.03,g:[-6,0]}));return o};
  pret('hundred',{nom:'Hundred',sexe:s,objets:TAP(.8,1.9,.15),fort:['abdos'],aide:['fléchisseurs','quadriceps'],cam:{c:[0,.33,.12],h:1.15,l:1.85,az:66,el:9},boucle:1,debut:.25,
    etapes:[[0,'Inspire','Tête et épaules décollées, cinq petits battements de bras.',.25],[D,'Expire','Cinq battements de plus, ventre plat, bas du dos au sol.',D+.25]]},()=>film(2*D,.0625,f));
}
{ // ROLL-UP
  const s='m';
  // tangage, colonne, tête, hauteur, direction des bras (90 = vers le haut, 180 = vers l'arrière)
  const P=courbe([[0,[-90,2,-10,.108,171]],[.22,[-93,14,14,.108,92]],[.42,[-92,46,26,.106,52]],[.62,[-62,72,22,.104,30]],[.80,[-24,72,16,.100,14]],[1,[24,50,10,.094,-6]]]);
  const f=u=>{const[r,sp,hd,y,a]=P(u),o={p:[0,y,0],pr:[r],sp:[sp],hd:[hd]};for(const c of'LR')Object.assign(o,patte(s,o,c,[0,mix(-.012,-.002,u),1],null,{pf:6,z:[0,1,0],ref:[0,0,0]}));
    for(const c of'LR')Object.assign(o,bras(s,o,c,[sg(c)*-.02,s_(a),c_(a)],null,{t:[-sg(c)*.2,c_(a),-s_(a)].map((v,i)=>i?v:v),e:[sg(c),.0,0],c:.03}));return o};
  aller('roll-up',{nom:'Roll-up',sexe:s,objets:TAP(.8,2.4,.0),fort:['abdos'],aide:['fléchisseurs','ischios'],cam:{c:[0,.42,-.02],h:1.3,l:2.4,az:66,el:9},T:[.7,3.0,.8,3.0],
    n:[['Départ','Sur le dos, jambes tendues, bras derrière la tête.'],['Enroulé','Monte les bras, rentre le menton et décolle le dos vertèbre par vertèbre.'],['Assis','Étire-toi vers les pieds, ventre rentré.'],['Déroulé','Reviens lentement, le bas du dos se pose en premier.']]},()=>f,20);
}
{ // CERCLES DE JAMBE
  const s='f',D=3.2,o0={p:[0,PY[s],0],pr:[-90],sp:[2],hd:[-8]};
  const f=t=>{const a=2*Math.PI*t/D,o={...o0},x=.26*Math.sin(a),z=.10-.26*Math.cos(a);Object.assign(o,patte(s,o,'L',[-x,1,z],null,{pf:52,z:[0,-z,1].map((v,i)=>i===2?-1:i===1?z:0),ref:[-90,0,0]}),patte(s,o,'R',[-.03,-.02,1],null,{pf:20,z:[0,1,0]}));
    for(const c of'LR')Object.assign(o,bras(s,o,c,[sg(c)*.42,-.075,1],[sg(c)*.10,-.02,1],{t:[-sg(c),0,0],w:[0,1,0,0,1],e:[sg(c),0,-.2],c:.03}));return o};
  pret('cercles-de-jambe',{nom:'Cercles de jambe',sexe:s,objets:TAP(.85,1.95,0),fort:['fléchisseurs','abdos'],aide:['quadriceps','adducteurs'],cam:{c:[0,.45,.0],h:1.35,l:1.9,az:48,el:14},boucle:1,debut:D*.25,
    etapes:[[0,'Cercle','Jambe vers le plafond, croise un peu puis descends.',D*.3],[D*.5,'Remontée','Ouvre et remonte. Le bassin reste immobile, puis change de sens.',D*.8]]},()=>film(D,.1,f));
}
{ // SIDE KICK, couché sur le côté droit, tête vers -z, face vers -x
  const s='f';
  const f=(a,l,h)=>{ // a : jambe du dessus (0 dans l'axe, + devant), l : décollée
    const B=x=>({p:[0,.166,0],pr:[0,-90,90],sp:[0,0,x[0]],hd:[2,0,x[1]],gR:[10,0],hR:[0,.05,-1.1],eR:[-1,.1,0],tR:[-.3,1,0],wR:[0],cR:[.05],hL:[-.30,.036,-.36],eL:[-.2,1,.35],tL:[0,0,-1],wL:PLAT,cL:[.02]});
    const x=resous(v=>{const q=calc(s,B(v));return[q.p['upperarm01.R'].y-.106,(pt(q,'head',[0,TOPX,0])[1]-.135)]},[-6,-4],16,.5);let o=B(x);
    const S=calc(s,o).p['upperarm01.R'];o.hR=[S.x+.0,.062,S.z-.545];o={...o,...bras(s,o,'R',[.0,-(S.y-.060)/.27,-1],[-.02,-.02,-1],{e:[-1,.2,0],t:[-1,.1,0],c:.05})};o.wL=[0,1,-.55,0,-.85];
    // jambe d'appui un peu en avant
    Object.assign(o,patte(s,o,'R',[-s_(14),-.045,c_(14)],[-s_(12),.012,c_(12)],{pf:8,z:[-c_(12),0,-s_(12)]}),patte(s,o,'L',[-s_(a),mix(-.02,.02,l),c_(a)],[-s_(a-3),mix(-.02,.02,l),c_(a-3)],{pf:h,z:[-c_(a),0,-s_(a)]}));return o};
  const TOPX=.07,D=2.4;
  const A=courbe([[0,14],[.5,14],[1.4,66],[1.6,58],[1.85,70],[2.9,-14],[3.15,-16],[4.05,66],[4.25,58],[4.5,70],[5.55,-14],[5.8,-16],[6.7,14],[7.1,14]]),L=courbe([[0,0],[.5,.6],[.9,1],[6.2,1],[6.7,0],[7.1,0]]),H=courbe([[0,20],[.9,-2],[1.85,-6],[2.5,36],[3.15,40],[3.7,0],[4.5,-6],[5.1,36],[5.8,40],[6.7,20],[7.1,20]]);
  pret('side-kick',{nom:'Side kick',sexe:s,objets:TAP(1.3,2.1,-.05,-.12),fort:['fessiers','fléchisseurs'],aide:['obliques','ischios'],cam:{c:[-.2,.28,-.05],h:1.25,l:2.1,az:-52,el:26},debut:1.85,
    etapes:[[0,'Départ','Sur le côté, corps aligné, main devant toi, jambe du dessus à hauteur de hanche.',.4],[.8,'Devant','Lance la jambe tendue vers l’avant, deux petites poussées.',1.85],[2.1,'Derrière','Balance-la derrière toi, sans cambrer ni bouger le buste.',3.05],[4.9,'Retour','Reviens dans l’axe, puis change de côté.',7.0]]},()=>film(7.1,.1,t=>f(A(t),L(t),H(t))));
}
{ // SWIMMING
  const s='m',D=.8;
  const f=t=>{const v=Math.sin(2*Math.PI*t/D),o={p:[0,.164,0],pr:[96],sp:[-32,2.5*v,0],hd:[-4]},r={...o};
    for(const c of'LR'){const k=sg(c),b=7-k*-1*5.5*v*1,a=11+k*-8*v;Object.assign(r,patte(s,o,c,[k*.04,s_(b),-c_(b)],[k*.03,s_(b+2),-c_(b+2)],{pf:52,z:[0,-1,0],ref:[95,0,0]}));Object.assign(r,bras(s,{...o,...r},c,[k*.10,s_(a+4),c_(a+4)],[k*.0,s_(a),c_(a)],{t:[-k,0,0],e:[k,.3,0],c:.03}))}return r};
  pret('swimming-pilates',{nom:'Swimming',sexe:s,objets:TAP(.8,2.6,.1),fort:['lombaires','fessiers'],aide:['épaules','ischios','trapèzes'],cam:{c:[0,.27,.1],h:1.15,l:2.65,az:60,el:11},boucle:1,debut:D*.25,lent:.8,
    etapes:[[0,'D’un côté','À plat ventre, un bras et la jambe opposée montent.',D*.25],[D/2,'De l’autre','Petits battements rapides et réguliers, bassin au sol, regard vers le bas.',D*.75]]},()=>film(D,.05,f));
}
{ // SINGLE LEG STRETCH
  const s='f',D=2.8;
  const C=courbe([[0,0],[.45,0],[1.4,1],[1.85,1],[2.8,0]]); // 0 : genou gauche plié ; 1 : genou droit plié
  const Lg=courbe([[0,[117,133]],[.5,[97,98]],[1,[42,4]]]); // cuisse, genou
  const f=t=>{const v=C(t),o={p:[0,PY[s],0],pr:[-101],sp:[43,0,0],hd:[17]},r={...o};
    for(const c of'LR'){const u=c==='L'?v:1-v,[a,k]=Lg(u),k2=sg(c),d1=dir(a),d2=dir(a-k);Object.assign(r,patte(s,o,c,[k2*-.01,d1[1],d1[2]],[k2*-.02,d2[1],d2[2]],{pf:52,z:u>.8?[0,c_(a),-s_(a)]:undefined,ref:[-(a-k)+52,0,0]}))}
    const q0=calc(s,{...o,...patte(s,o,'L',dir(117),dir(117-133),{}),...patte(s,o,'R',dir(117),dir(117-133),{}),h:[.2,.5,.2]}),q=q0,M=(c,b,x,y,z)=>pt(q,'lowerleg01.'+b,[x,y,z]),w=ss(0,1,v),sh=Math.sin(Math.PI*v)**.8;
    // mains à plat sur l'avant du tibia, doigts en travers : une près de la cheville, l'autre sous le genou, elles s'échangent
    const hL=mx(M('L','L',.018,-.205,.050),M('L','R',.026,-.085,.062),w),hR=mx(M('R','L',-.026,-.085,.062),M('R','R',-.018,-.205,.050),w);hL[1]+=.10*sh;hR[1]+=.10*sh;hL[0]+=.05*sh;hR[0]-=.05*sh;
    const N=(b,v)=>dr(q,'lowerleg01.'+b,v),fL=mx(N('L',[-1,-.1,-.12]),N('R',[-1,-.35,-.05]),w),fR=mx(N('L',[1,-.35,-.05]),N('R',[1,-.1,-.12]),w),tt=N('L',[0,1,0]);
    return{...r,hL,hR,eL:[1,-.35,-.25],eR:[-1,-.35,-.25],tL:tt,tR:tt,wL:[0,1,...fL],wR:[0,1,...fR],c:.3}};
  pret('single-leg-stretch',{nom:'Single leg stretch',sexe:s,objets:TAP(.8,1.9,.15),fort:['abdos'],aide:['fléchisseurs','obliques'],cam:{c:[0,.34,.12],h:1.15,l:1.85,az:62,el:10},boucle:1,debut:.2,
    etapes:[[0,'Un genou','Épaules décollées, ramène un genou, allonge l’autre jambe.',.2],[.75,'Change','Croise les jambes sans bouger le bassin, ventre serré.',1.6]]},()=>film(D,.1,f));
}
{ // TEASER
  const s='m';
  const P=courbe([[0,[-92,6,-8,.108,168,38]],[.22,[-97,30,16,.108,112,42]],[.5,[-78,50,18,.106,66,46]],[.78,[-46,28,10,.106,50,48]],[1,[-31,8,6,.108,44,49]]]);
  const f=u=>{const[r,sp,hd,y,a,l]=P(u),o={p:[0,y,0],pr:[r],sp:[sp],hd:[hd]};for(const c of'LR')Object.assign(o,patte(s,o,c,[sg(c)*-.05,s_(l),c_(l)],null,{pf:52,z:[0,c_(l),-s_(l)],ref:[-l,0,0]}));
    for(const c of'LR')Object.assign(o,bras(s,o,c,[sg(c)*.02,s_(a),c_(a)],null,{t:[-sg(c)*.2,c_(a),-s_(a)],e:[sg(c),0,0],c:.03}));return o};
  aller('teaser',{nom:'Teaser',sexe:s,objets:TAP(.8,2.3,-.05),fort:['abdos','fléchisseurs'],aide:['quadriceps','lombaires'],cam:{c:[0,.55,-.02],h:1.45,l:2.4,az:66,el:8},T:[.7,2.4,1.6,2.4],
    n:[['Départ','Sur le dos, jambes tendues en l’air, bras derrière la tête.'],['Montée','Enroule le dos, les jambes ne bougent pas.'],['Équilibre','Assis en V, dos long, bras parallèles aux jambes.'],['Descente','Déroule le dos lentement, vertèbre par vertèbre.']]},()=>f,16);
}
// ---- DANSE : positions en dehors, bras arrondis, jambe tendue qui glisse au sol ----
const OU=54,TP=.022,YP=P=>.013*ss(8,45,P); // ouverture des pieds
const PORT={bas:[[.30,-1,.22],[-.42,-.85,.42],[.1,.2,1]],un:[[.55,-.62,.62],[-.80,-.05,.62],[0,1,.15]],deux:[[.93,-.36,.30],[.80,-.24,.62],[0,1,-.25]],cinq:[[.42,.90,.32],[-.52,.84,.06],[0,-.12,-1]],demi:[[.62,-.85,.30],[.30,-.75,.62],[0,.45,1]]};
const AR=n=>PORT[n].flat(); // vecteur de 9 nombres, à faire passer dans une courbe
const portL=(s,o,L,R=L)=>{const q=calc(s,{...o,h:[.4,1,.3]}).chest.clone(),r={};for(const[c,v]of[['L',L],['R',R]]){const f=i=>V(sg(c)*v[i],v[i+1],v[i+2]).applyQuaternion(q);Object.assign(r,bras(s,o,c,f(0),f(3),{t:f(6).toArray(),c:.10}))}return r};
// pied en première : cheville [x,z]
const prem=(s,c,x=.088,z=0,ou=OU,P=0)=>appuiPied(s,c,[sg(c)*x,-DIM[s].by,z],[P,sg(c)*ou,0]);
const genou=(c,ou=OU)=>[sg(c)*s_(ou),0,c_(ou)];
// jambe libre tendue : cheville à l'aplomb de la première + r dans la direction phi (0 devant, 90 côté, 180 derrière) ; le pied se déroule et la pointe reste au sol jusqu'à l'allonge max, puis décolle
const PFM=52,tendue=(s,o,c,phi,r,x={})=>{let j=tendue0(s,o,c,phi,r,x);if(!x.el&&j.haut>.0005&&r>.1){let a=r*.6,b=r;for(let i=0;i<12;i++){const m=(a+b)/2;tendue0(s,o,c,phi,m,x).haut>.0005?b=m:a=m}j=tendue0(s,o,c,phi,a,x)}return j};
const tendue0=(s,o,c,phi,r,{ou=OU,x0=.088,z0=0,el=0,kn=175}={})=>{const H=hj(s,o,c),k=sg(c),L=LJ(s,kn),ux=k*s_(phi),uz=c_(phi);let A=V(k*x0+ux*r,0,z0+uz*r);const h2=(A.x-H.x)**2+(A.z-H.z)**2;A.y=H.y-Math.sqrt(L*L-h2);
  if(el>0){const d=A.clone().sub(H).normalize(),ax=V(0,1,0).cross(V(ux,0,uz)).normalize();A=H.clone().add(d.applyAxisAngle(ax,-el*D2R).multiplyScalar(L))}
  const B=A.clone().sub(H).normalize(),z=V(k*s_(ou),0,c_(ou)),x=B.clone().negate().cross(z).normalize(),y=B.clone().negate(),zz=x.clone().cross(y),Q0=Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,zz)),bl=sk(s).r[c].ball;
  const F=pf=>bl.clone().applyQuaternion(Q0.clone().multiply(euler(pf,0,0))).add(A);
  // pointe : l'avant-pied monte quand la cheville est tendue, les orteils gardent le contact
  let pf=PFM;if(el<=0){let a=-30,b=PFM;const g=q=>F(q).y-TP*ss(18,48,q);if(g(b)<0){for(let i=0;i<24;i++){const m=(a+b)/2;g(m)>0?a=m:b=m}pf=(a+b)/2}}
  const f=F(pf),R=Object.defineProperty({['f'+c]:[f.x,f.y,f.z,...angles(Q0.clone().multiply(euler(pf,0,0)),[0,k*ou,0])],['k'+c]:zz.toArray()},'haut',{value:f.y-TP*ss(18,48,pf)});return R};
const allure={fort:['mollets','quadriceps'],aide:['adducteurs','fessiers']};
OBJ.s6_sol=o=>mesh(new THREE.BoxGeometry(o.w||1.6,.004,o.l||1.6),TAPIS,o.x||0,.002,o.z||0);
{ // PLIÉ : demi-plié puis grand plié en première
  const s='f';
  // k : ouverture du genou, P : talon, b : bras
  const f=(k,P,b)=>{const B=p=>{const o={p,pr:[mix(1,3,(175-k)/110)],sp:[0],hd:[0,0,0],k:0};delete o.k;for(const c of'LR'){const f0=prem(s,c);o['f'+c]=[f0[0],YP(P),f0[2],P,f0[4],0];o['k'+c]=genou(c)}o.p=haut(s,o,'L',k);return{...o,h:[.3,.8,.2]}};let o=aplomb(s,B,[0,mix(.035,.07,P/40)],[0,.9,0]);o={...o};delete o.h;return{...o,...portL(s,o,b)}};
  const K=courbe([[0,175],[.6,175],[1.9,122],[2.2,122],[3.3,175],[4.1,175],[5.0,122],[6.0,72],[6.3,72],[7.3,122],[8.3,175],[8.8,175]]),P=courbe([[0,0],[4.95,0],[6.0,34],[6.3,34],[7.35,0],[8.8,0]]),B=courbe([[0,AR('bas')],[.4,AR('bas')],[1.1,AR('un')],[2.0,AR('deux')],[4.3,AR('deux')],[5.9,AR('bas')],[6.3,AR('bas')],[7.2,AR('un')],[7.9,AR('deux')],[8.8,AR('bas')]]);
  pret('plie-danse',{nom:'Pliés',sexe:s,objets:{s6_sol:{}},fort:['quadriceps','adducteurs'],aide:['fessiers','mollets'],cam:{c:[0,.86,.03],h:1.95,l:1.5,az:22,el:6},debut:2.05,
    etapes:[[0,'Première','Talons joints, pieds ouverts depuis les hanches, dos droit.',.2],[.6,'Demi-plié','Plie les genoux au-dessus des orteils, talons au sol.',2.05],[4.1,'Grand plié','Continue plus bas, les talons se lèvent en dernier.',6.15],[6.4,'Remontée','Repose les talons, puis tends les jambes.',7.6]]},()=>film(8.8,.16,t=>f(K(t),P(t),B(t))));
}
const appuiG=(s,o)=>({...o,fL:prem(s,'L'),kL:genou('L')});
{ // TENDU : devant, côté, derrière
  const s='m',R=.50;
  const f=(phi,r,w,arm)=>{const back=ss(110,170,phi)*r/R,B=p=>{let o=appuiG(s,{p,pr:[mix(0,9,back),0,0],sp:[mix(0,-7,back)],hd:[0],h:[.3,.9,.2]});o.p=haut(s,o,'L',177);Object.assign(o,tendue(s,o,'R',phi,r));return o};let o={...aplomb(s,B,[mix(.01,.062,w),.035],[0,.98,0])};delete o.h;return{...o,...portL(s,o,arm)}};
  const D=2.0,ph=[0,90,172],b2=AR('deux');
  const C=t=>{const i=Math.min(2,Math.floor(Math.max(0,t-1.1)/D)),u=cl((t-1.1-i*D)/D),r=t<1.1||t>1.1+3*D?0:R*(ss(0,.40,u)-ss(.58,.98,u));return[ph[i],r]};
  const W=courbe([[0,0],[.3,0],[1.1,1],[7.2,1],[8.0,0]]),A=courbe([[0,AR('bas')],[.2,AR('bas')],[.8,AR('un')],[1.5,b2],[7.0,b2],[8.1,AR('bas')],[8.3,AR('bas')]]);
  pret('tendu-danse',{nom:'Battements tendus',sexe:s,objets:{s6_sol:{}},fort:['mollets','quadriceps'],aide:['adducteurs','fessiers'],cam:{c:[0,.95,.02],h:2.15,l:1.85,az:-34,el:6},debut:2.05,
    etapes:[[0,'Première','Pieds en dehors, poids sur la jambe d’appui.',.3],[1.1,'Devant','Glisse le pied, le talon part en premier, pointe au sol.',2.05],[3.1,'Côté','Repasse par la première, puis tends la jambe sur le côté.',4.05],[5.1,'Derrière','Même trajet derrière, hanches de face, jambes tendues.',6.05]]},()=>film(8.3,.08,t=>{const[p,r]=C(t);return f(p,r,W(t),A(t))}));
}
{ // ROND DE JAMBE À TERRE
  const s='f',R=.46,D=4.0;
  const f=(phi,r)=>{const back=ss(105,172,phi)*r/R,B=p=>{let o=appuiG(s,{p,pr:[mix(0,9,back),0,0],sp:[mix(0,-7,back)],hd:[0],h:[.3,.9,.2]});o.p=haut(s,o,'L',177);Object.assign(o,tendue(s,o,'R',phi,r));return o};let o={...aplomb(s,B,[.058,.035],[0,.9,0])};delete o.h;return{...o,...portL(s,o,AR('deux'))}};
  const g=t=>{const u=t/D;if(u<.2)return f(0,R*ss(0,1,u/.2));if(u<.74)return f(172*ss(-.08,1.08,(u-.2)/.54),R);return f(172,R*(1-ss(0,1,(u-.74)/.26)))};
  pret('rond-de-jambe',{nom:'Rond de jambe à terre',sexe:s,objets:{s6_sol:{}},fort:['fessiers','adducteurs'],aide:['quadriceps','mollets'],cam:{c:[0,.88,.02],h:1.98,l:1.7,az:-34,el:9},boucle:1,debut:D*.45,
    etapes:[[0,'Devant','Dégage la jambe tendue vers l’avant, pointe au sol.',D*.2],[D*.24,'Côté','Dessine un demi-cercle au sol, bassin immobile.',D*.47],[D*.6,'Derrière','Continue jusque derrière, jambe en dehors.',D*.73],[D*.78,'Première','Ramène le pied à plat par la première et recommence.',D*.97]]},()=>film(D,.08,g));
}
{ // GRAND BATTEMENT
  const s='m',R=.50;
  const f=(r,el,w,arm)=>{const e=ss(20,85,el),B=p=>{let o=appuiG(s,{p,pr:[mix(0,-7,e),0,0],sp:[mix(0,5,e)],hd:[0],h:[.3,.9,.2]});o.p=haut(s,o,'L',177);Object.assign(o,tendue(s,o,'R',0,r,{el}));return o};let o={...aplomb(s,B,[mix(.01,.062,w),mix(.035,.05,e)],[0,.98,0])};delete o.h;return{...o,...portL(s,o,arm)}};
  const Rr=courbe([[0,0],[1.3,0],[1.62,R],[3.1,R],[3.6,0],[4.4,0]]),E=courbe([[0,0],[1.58,0],[2.05,66],[2.12,66],[3.12,0],[4.4,0]]),W=courbe([[0,0],[.3,0],[1.1,1],[3.6,1],[4.4,0]]),A=courbe([[0,AR('bas')],[.15,AR('bas')],[.65,AR('un')],[1.25,AR('deux')],[3.4,AR('deux')],[4.4,AR('bas')]]);
  pret('grand-battement',{nom:'Grand battement',sexe:s,objets:{s6_sol:{}},fort:['fléchisseurs','ischios'],aide:['quadriceps','abdos'],lent:.6,cam:{c:[0,1.02,.2],h:2.3,l:2.0,az:-62,el:5},debut:2.08,
    etapes:[[0,'Première','Buste haut, bras à la seconde, poids sur la jambe d’appui.',.4],[1.3,'Dégagé','Le pied glisse et passe par la pointe tendue.',1.6],[1.65,'Lancer','Lance la jambe tendue vers le haut, buste immobile.',2.08],[2.2,'Descente','Retiens la jambe et repasse par la pointe au sol.',2.9]]},()=>film(4.4,.05,t=>f(Rr(t),E(t),W(t),A(t))));
}
{ // RELEVÉ
  const s='f';
  const f=(P,arm,k=176)=>{const B=p=>{const o={p,pr:[0],sp:[0],hd:[0],h:[.3,.9,.2]};for(const c of'LR'){const f0=prem(s,c);o['f'+c]=[f0[0],YP(P),f0[2],P,f0[4],0];o['k'+c]=genou(c)}o.p=haut(s,o,'L',k);return o};const z=prem(s,'L')[2];let o={...aplomb(s,B,[0,mix(.04,z+.012,ss(0,28,P))],[0,.9,0])};delete o.h;return{...o,...portL(s,o,arm)}};
  const P=courbe([[0,0],[1.1,0],[2.1,50],[3.9,50],[5.2,0],[5.7,0]]),K=courbe([[0,175],[.4,175],[.95,150],[1.6,177],[4.6,177],[5.7,175]]),A=courbe([[0,AR('bas')],[.6,AR('bas')],[1.4,AR('un')],[2.3,AR('cinq')],[3.8,AR('cinq')],[5.0,AR('deux')],[5.7,AR('bas')]]);
  pret('releve-danse',{nom:'Relevés',sexe:s,objets:{s6_sol:{}},fort:['mollets'],aide:['quadriceps','fessiers','abdos'],cam:{c:[0,1.0,.03],h:2.25,l:1.5,az:24,el:5},debut:3,
    etapes:[[0,'Première','Pieds en dehors, petit plié pour préparer.',.9],[1.05,'Montée','Pousse le sol et monte sur demi-pointes, jambes tendues.',1.7],[2.2,'Équilibre','Chevilles droites, genoux tendus, bras en couronne.',3],[4.0,'Descente','Repose les talons lentement, sans t’affaisser.',4.7]]},()=>film(5.7,.1,t=>f(P(t),A(t),K(t))));
}
{ // PETIT SAUT : sauté en première
  const s='m',H=.20,g=9.81,TV=2*Math.sqrt(2*H/g),v=g*TV/2,D=1.15,t0=.40,t1=t0+TV,PJ=50;
  const f=(k,P,dy=0,fly=0)=>{const B=p=>{const o={p,pr:[mix(3,0,fly)],sp:[0],hd:[0],h:[.3,.9,.2]};for(const c of'LR'){const f0=prem(s,c);o['f'+c]=[f0[0],YP(P),f0[2],P,f0[4],0];o['k'+c]=genou(c)}o.p=haut(s,o,'L',k);return o};let o=aplomb(s,B,[0,mix(.04,prem(s,'L')[2]+.01,ss(0,35,P))],[0,.9,0]);o={...o};delete o.h;
    if(dy>0||fly){o.p=[0,o.p[1]+dy,o.p[2]];const z=genou('L'),z2=genou('R');for(const c of'LR'){const zz=c==='L'?z:z2,J=patte(s,o,c,[sg(c)*.02,-1,.0],null,{pf:52,z:zz,ref:[50,sg(c)*OU,0]}),w=ss(0,.05,dy);o['f'+c]=o['f'+c].map((x,i)=>mix(x+(i===1?dy:0),J['f'+c][i],w))}}
    return{...o,...portL(s,o,mx(AR('bas'),AR('demi'),.35+.4*ss(0,.15,dy)))}};
  const k0=128,sol=t=>{if(t<t0){const u=t/t0;return f(u<.35?k0:mix(k0,177,ss(.35,1,u)),PJ*ss(.62,1,u))}const u=(t-t1)/(D-t1);return f(mix(177,k0,ss(0,.72,u)),PJ*(1-ss(0,.45,u)))};
  pret('petit-saut-danse',{nom:'Petits sauts en première',sexe:s,objets:{s6_sol:{}},fort:['mollets','quadriceps'],aide:['fessiers','adducteurs','abdos'],lent:.5,boucle:1,cam:{c:[0,1.0,.03],h:2.3,l:1.5,az:26,el:5},debut:t0+TV/2,
    etapes:[[0,'Demi-plié','Talons au sol, genoux au-dessus des orteils.',.06],[.16,'Impulsion','Tends les genoux puis les chevilles, buste droit.',t0-.02],[t0+.04,'En l’air','Jambes tendues, pointes vers le sol.',t0+TV/2],[t1,'Réception','Déroule le pied : pointe, plante, talon, puis plie.',t1+.2]]},
    ()=>{const K=[];for(let i=0;i<=10;i++)K.push([t0*i/10,sol(t0*i/10)]);for(let i=1;i<10;i++){const t=TV*i/10;K.push([t0+t,f(177,PJ,v*t-g*t*t/2,1)])}for(let i=0;i<=12;i++){const t=t1+(D-t1)*i/12;K.push([t,sol(t)])}K[K.length-1][1]=K[0][1];return K});
}
// tourne toute la pose autour d'un axe vertical passant par [x,z]
const tourne=(o,a,[x,z])=>{const c=c_(a),q=s_(a),P=v=>[x+(v[0]-x)*c+(v[2]-z)*q,v[1],z-(v[0]-x)*q+(v[2]-z)*c],Dv=v=>[v[0]*c+v[2]*q,v[1],-v[0]*q+v[2]*c],r={...o};for(const k in o){const b=k.replace(/[LR]$/,'');if(b==='p'||b==='h')r[k]=P(o[k]);else if('ket'.includes(b)&&b.length===1)r[k]=Dv(o[k]);else if(b==='f')r[k]=[...P(o[k]),o[k][3],o[k][4]+a,o[k][5]];else if(b==='w'&&o[k].length>4)r[k]=[o[k][0],o[k][1],...Dv(o[k].slice(2))];else if(k==='pr')r[k]=[o[k][0],(o[k][1]||0)+a,o[k][2]||0]}return r};
{ // PIROUETTE EN DEHORS, à droite, sur la jambe gauche
  const s='f',AL=[.05,-DIM[s].by,.12],fL0=appuiPied(s,'L',AL,[0,46,0]),PV=[fL0[0],fL0[2]],AR0=[-.06,-DIM[s].by,-.19];
  // l : pied droit (0 au sol derrière, 1 au genou), kL : genou d'appui, P : demi-pointe, w : poids sur l'appui
  const f=({psi,l,k,P,w,L,R,hdy})=>{const B=p=>{let o={p,pr:[1,mix(-4,0,l),0],sp:[0],hd:[0,hdy,0],h:[.3,.9,.2],fL:[fL0[0],YP(P),fL0[2],P,46,0],kL:genou('L',46)};o.p=haut(s,o,'L',k);
      const K=calc(s,o),kn=K.p['lowerleg01.L'],pr=V(kn.x-.075,kn.y+.035,kn.z+.0),A0=V(...AR0);
      const A=courbe([[0,A0.toArray()],[.18,[-.085,.15,-.10]],[.55,[-.10,mix(.2,pr.y,.6),-.03]],[1,pr.toArray()]])(l);
      const kd=courbe([[0,genou('R',50)],[.4,[-.85,.2,.55]],[1,[-1,.10,.36]]])(l),H=hj(s,o,'R'),d=V(...A).sub(H);
      const q0=euler(0,-50,0),talon=ss(0,.18,l);
      // au sol le pied est à plat, ensuite pointé dans l'axe du tibia
      const u=d.clone(),ln=Math.min(u.length(),LJ(s,178));u.normalize();const D=sk(s).r.L,l1=D.th.length(),l2=D.sh.length(),c=cl((l1*l1+ln*ln-l2*l2)/(2*l1*ln),-1,1),kv=V(...kd);kv.addScaledVector(u,-kv.dot(u)).normalize();const kn2=H.clone().addScaledVector(u,l1*c).addScaledVector(kv,l1*Math.sqrt(1-c*c)),sh=V(...A).sub(kn2).normalize();
      const y=sh.clone().negate(),z=V(...kd).addScaledVector(sh,-V(...kd).dot(sh)).normalize(),x=y.clone().cross(z),q1=Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z)).multiply(euler(50,0,0));
      const F=angles(q0.slerp(q1,talon),[0,-50,0]);o.fR=appuiPied(s,'R',A,F);o.fR[1]=Math.max(o.fR[1],.075*talon);o.kR=kd;return o};
    let o={...aplomb(s,B,[mix(.0,fL0[0],w),mix(-.02,fL0[2]+.005,w)],[0,.9,0])};delete o.h;o={...o,...portL(s,o,L,R)};return psi?tourne(o,psi,PV):o};
  const un=AR('un'),dx=AR('deux'),bs=AR('bas'),tr=[[.40,-.55,.74],[-.70,-.02,.72],[0,1,.1]].flat();
  const T0=1.55,T1=2.55; // rotation
  const Ps=courbe([[0,0],[T0-.18,0],[T0,-28],[2.05,-205],[2.4,-330],[T1,-358],[T1+.12,-360],[4.6,-360]]),
    l=courbe([[0,0],[T0-.24,0],[T0-.06,.18],[T0+.24,1],[2.36,1],[2.66,.2],[2.8,0],[4.6,0]]),k=courbe([[0,176],[.5,176],[1.15,128],[T0-.18,128],[T0+.08,176],[2.42,176],[2.88,128],[3.2,128],[4.0,176],[4.6,176]]),
    P=courbe([[0,0],[T0-.12,0],[T0+.10,46],[2.4,46],[2.7,0],[4.6,0]]),w=courbe([[0,.12],[.6,.12],[1.15,.4],[T0-.15,.75],[T0+.05,1],[2.4,1],[2.8,.35],[3.5,.12],[4.6,.12]]),
    L=courbe([[0,bs],[.45,un],[1.0,dx],[T0-.1,dx],[T0+.2,un],[2.4,un],[2.85,dx],[3.6,dx],[4.6,bs]]),R=courbe([[0,bs],[.45,un],[1.0,tr],[T0-.18,tr],[T0-.02,mx(tr,dx,.35)],[T0+.2,un],[2.4,un],[2.85,dx],[3.6,dx],[4.6,bs]]);
  const tete=p=>{const a=-p;return a<=62?a:a<150?mix(62,-70,ss(62,150,a)):a<290?-70:mix(-70,0,ss(290,358,a))};
  const pose=t=>{const p=Ps(t);return f({psi:p,l:l(t),k:k(t),P:P(t),w:w(t),L:L(t),R:R(t),hdy:tete(p)})};
  pret('pirouette',{nom:'Pirouette en dehors',sexe:s,objets:{s6_sol:{}},fort:['mollets','fessiers','abdos'],aide:['quadriceps','obliques'],lent:.5,cam:{c:[0,.95,.02],h:2.15,l:1.75,az:20,el:6},debut:2.0,
    etapes:[[0,'Préparation','Quatrième position, plie, un bras devant, l’autre sur le côté.',1.25],[T0-.15,'Impulsion','Pousse dans les deux pieds et monte sur demi-pointe.',T0+.05],[T0+.15,'Tour','Pied au genou, bras arrondis devant, la tête part en dernier et revient en premier.',2.05],[2.5,'Arrivée','Repose le pied derrière en plié, bras ouverts, buste droit.',3.05]]},()=>{const K=[];for(let t=0;t<=4.6+1e-6;t+=(t<1.35||t>=3.0-1e-6)?.1:.05)K.push([+t.toFixed(3),pose(t)]);return K});
}
// ---- GYMNASTIQUE ----
const miroir=o=>{const r={};for(const k in o){const v=[].concat(o[k]),b=k.slice(0,-1),c=k.slice(-1);if('LR'.includes(c)&&mir[b]){const n=[...v];if(b==='w')while(n.length<5)n.push([0,0,0,0,1][n.length]);r[b+(c==='L'?'R':'L')]=mir[b](n)}else if(k==='p')r.p=[-v[0],v[1],v[2]];else if(['pr','sp','hd'].includes(k))r[k]=[v[0]||0,-(v[1]||0),-(v[2]||0)];else r[k]=o[k]}return r};
// bras tendus vers des mains posées : rapproche le bassin jusqu'à ce que la distance épaule-poignet soit bonne
const LB={};for(const s of'mf'){const q=sk(s).r.L;LB[s]=q.ua.length()+q.fa.length()}
const poignet=(q,c,H)=>V(...H).sub(q.r[c].palm.clone().applyQuaternion(q['qm'+c]));
{ // APPUI TENDU aux barres parallèles
  const s='f',y=1.18,x=.25,H=[x,y+.004,0];
  const f=u=>{const B=p=>{const o={p,pr:[mix(3,0,u)],sp:[mix(5,2,u)],hd:[mix(0,-2,u)],h:H,e:[.3,.1,-1],t:[0,0,1],w:[0,1,.55,-.83,0],c:1,g:[mix(6,-10,u),2]};for(const c of'LR')Object.assign(o,patte(s,o,c,[-sg(c)*.055,-1,.10],null,{pf:48,ref:[45,0,0]}));return o};
    let p=[0,y+.2,0],o;for(let i=0;i<12;i++){o=B(p);const q=calc(s,o),S=q.p['upperarm01.L'],W=poignet(q,'L',H),r=Math.sqrt((.992*LB[s])**2-(W.x-S.x)**2-(W.z-S.z)**2);p=[0,p[1]+W.y+r-S.y,p[2]-masse(q).z]}return B(p)};
  pret('appui-tendu',{nom:'Appui tendu',sexe:s,objets:{paralleles:{x,y}},fort:['triceps','épaules'],aide:['pectoraux','dorsaux','abdos'],cam:{c:[0,1.18,0],h:2.35,l:1.6,az:50,el:4},debut:2,
    etapes:[[0,'Position','Bras verrouillés, mains le long des hanches.',.3],[.7,'Maintien','Repousse les barres, épaules loin des oreilles, corps droit et jambes serrées.',2.4]]},
    ()=>{const g=courbe([[0,0],[.5,0],[1.5,1],[2.4,.92],[3.3,1],[4.2,.94],[5.4,0],[5.7,0]]);return film(5.7,.15,t=>f(g(t)))});
}
{ // GRAND ÉCART LATÉRAL : une jambe devant, une derrière
  const s='f',D=DIM[s],L=LJ(s,176);
  const HM=[.27,.036,.14],bs={h:HM,e:[.6,.1,-1],t:[-.8,0,.6],w:[0,1,.35,0,1],c:.03};
  const f=u=>{const h=mix(.34,.108,u),B=a=>({p:[0,h,mix(.0,.02,u)],pr:[a,0,0],sp:[mix(20,-24,u)],hd:[mix(-30,-2,u)]});
    const d=a=>{const q=calc(s,{...B(a),...bs});return poignet(q,'L',HM).distanceTo(q.p['upperarm01.L'])-mix(.985,.955,u)*(q.r.L.ua.length()+q.r.L.fa.length())};let a0=4,b0=70;if(d(a0)>0){for(let i=0;i<22;i++){const m=(a0+b0)/2;d(m)>0?a0=m:b0=m}}const o=B(Math.max(12,a0));
    const HL=hj(s,o,'L'),HR=hj(s,o,'R'),dy=y=>cl((y-h)/L,-.9,.9),a=dy(mix(.066,.060,u)),b=dy(.083);
    Object.assign(o,patte(s,o,'L',[0,a,Math.sqrt(1-a*a)],[0,a-.012,Math.sqrt(1-a*a)],{pf:mix(6,30,u),z:[0,1,0],ref:[0,0,0]}),patte(s,o,'R',[0,b,-Math.sqrt(1-b*b)],null,{pf:52,z:[0,-1,0],ref:[140,0,0]}));
    return{...o,...bs}};
  aller('grand-ecart-lateral',{nom:'Grand écart latéral',sexe:s,objets:TAP(.85,2.2,0),fort:['ischios','fléchisseurs'],aide:['adducteurs','fessiers'],cam:{c:[0,.42,0],h:1.25,l:2.15,az:62,el:10},T:[.7,3.0,2.4,2.2],
    n:[['Départ','Une jambe devant, l’autre derrière, mains au sol pour te soutenir.'],['Descente','Laisse glisser les talons lentement, hanches de face.'],['Maintien','Jambes tendues, buste droit, respire sans forcer.'],['Retour','Appuie dans les mains pour remonter.']]},()=>f,14);
}
{ // GRAND ÉCART FACIAL : jambes ouvertes de chaque côté
  const s='m';
  const f=u=>{const a=mix(38,82,u),o={p:[0,mix(.094,.098,u),0],pr:[mix(-4,20,u)],sp:[mix(14,2,u)],hd:[mix(-2,-12,u)]};
    for(const c of'LR')Object.assign(o,patte(s,o,c,[sg(c)*s_(a),-.012,c_(a)],null,{pf:mix(10,34,u),z:[0,1,0],ref:[0,sg(c)*a,0]}));
    return{...o,h:[.13,.036,mix(.425,.52,u)],e:[.2,.3,-1],t:[-1,0,.1],w:PLAT,c:.03}};
  aller('grand-ecart-facial',{nom:'Grand écart facial',sexe:s,objets:TAP(2.1,1.5,.3),fort:['adducteurs'],aide:['ischios'],cam:{c:[0,.42,.12],h:1.25,l:2.4,az:24,el:16},T:[.7,3.0,2.4,2.2],
    n:[['Départ','Assis, jambes écartées et tendues, mains devant toi.'],['Ouverture','Écarte doucement les jambes, genoux vers le plafond.'],['Maintien','Bascule le bassin vers l’avant, dos long, respire.'],['Retour','Referme les jambes avec douceur, aide-toi des mains.']]},()=>f,14);
}
// profil du dos (repos) : pour rouler sans glisser
const DOS={};const dos=s=>DOS[s]??=(()=>{const h=C[s].h,hy=h['upperleg01.L'][1],hz=h['upperleg01.L'][2],P=s==='m'?[[-.06,-.075],[0,-.092],[.08,-.082],[.16,-.062],[.24,-.08],[.32,-.09],[.40,-.09],[.47,-.082]]:[[-.06,-.085],[0,-.102],[.08,-.10],[.16,-.062],[.24,-.055],[.32,-.07],[.40,-.08],[.46,-.078]];
  const os=['root','spine05','spine04','spine03','spine02','spine01'];const r=[];for(let i=0;i<P.length-1;i++)for(let k=0;k<6;k++){const[a,b]=P[i],[c,d]=P[i+1],y=hy+mix(a,c,k/6),z=hz+mix(b,d,k/6);let o='root';for(const n of os)if(h[n][1]<=y)o=n;r.push([o,V(0,y,z).sub(V(...h[o]))])}
  r.push(['neck01',V(0,.045,-.062)]);for(let a=-90;a<=90;a+=10)r.push(['head',s==='m'?V(0,.075+.092*s_(a),.0-.095*c_(a)):V(0,.068+.08*s_(a),.005-.088*c_(a))]);return r})();
const bas=(s,o)=>{const q=calc(s,o),R=dos(s).map(([k,v])=>v.clone().applyQuaternion(q.q[k]).add(q.p[k]));let i=0;R.forEach((p,j)=>{if(p.y<R[i].y)i=j});return[i,R]};
const ROUL=s=>{ // roulade avant complète ; renvoie t -> pose, plus les instants utiles
  const Hz=.46,HX=.19,zf=.08,f0=(y,P)=>[.075,y,zf,P,4,0],Y0=.014;
  const forme=courbe([[165,[52,58,84,104]],[205,[64,60,98,118]],[250,[66,52,112,126]],[300,[62,36,112,124]],[338,[56,20,104,118]]]); // colonne, tête, flexion de hanche, genou
  // phase de roulement : l'angle avance, le point du dos en contact reste fixe
  const A0=168,A1=338,N=60,T=[];let pz=0,prev=null;for(let i=0;i<=N;i++){const a=mix(A0,A1,i/N),[sp,hd]=forme(a),o={p:[0,.5,pz],pr:[a],sp:[sp],hd:[hd],h:[.2,.6,.6]};let[j,R]=bas(s,o);if(prev){pz+=prev[1]-R[prev[0]].z;o.p[2]=pz;R=R.map(v=>v.clone().add(V(0,0,0)));[j,R]=bas(s,o)}else{pz=Hz+.135-R[j].z;o.p[2]=pz;[j,R]=bas(s,o)}T.push([a,.5-R[j].y+Y0,pz]);prev=[j,R[j].z]}
  const pos=a=>{const u=cl((a-A0)/(A1-A0))*N,i=Math.min(N-1,Math.floor(u));return[0,mix(T[i][1],T[i+1][1],u-i),mix(T[i][2],T[i+1][2],u-i)]};
  const jambes=(o,hf,kn,pf=30)=>{const a=(o.pr[0]||0),r={};for(const c of'LR'){const th=hf-a,d=x=>[sg(c)*.05,-c_(x),s_(x)];Object.assign(r,patte(s,o,c,d(th),d(th-kn),{pf,z:undefined}))}return r};
  const pA=T[0],pB=T[N],ZF=pB[2]+.30; // pieds à l'arrivée
  // temps : 0 debout, 1.0 accroupi, 1.45 mains, 1.95 nuque, 2.75 assis, 3.15 accroupi, 3.9 debout
  const t0=2.0,t1=2.85,an=t=>mix(A0,A1,cl((t-t0)/(t1-t0)));
  const bP=courbe([[0,[haut(s,{p:[0,.9,.02],pr:[0],...deux({f:f0(0,0)})},'L',176)[1],.02,1,0,0]],[.35,[haut(s,{p:[0,.9,.02],pr:[0],...deux({f:f0(0,0)})},'L',176)[1],.02,1,0,0]],[1.05,[.36,-.02,46,20,0]],[1.45,[.50,.05,92,34,20]],[1.75,[mix(.5,pA[1],.75)+.04,mix(.05,pA[2],.62),140,46,46]],[t0,[pA[1],pA[2],A0,52,58]]]); // y,z,tangage,colonne,tête
  const zz=ZF,sq=ZF-.02,bC=courbe([[t1,[pB[1],pB[2],338,56,20]],[3.12,[.24,mix(pB[2],sq,.60),366,40,0]],[3.42,[.38,sq-.03,396,18,-18]],[4.2,[haut(s,{p:[0,.9,zz-.06],pr:[0],...deux({f:[.075,0,zz,0,4,0]})},'L',176)[1],zz-.06,361,0,0]],[4.8,[haut(s,{p:[0,.9,zz-.06],pr:[0],...deux({f:[.075,0,zz,0,4,0]})},'L',176)[1],zz-.06,360,0,0]]]);
  const TA=courbe([[0,0],[.7,0],[1.05,24],[1.45,42],[1.8,66]]),dec=1.74; // talon ; décollage des pieds
  const corps=t=>{let o;if(t<t0){const[y,z,a,sp,hd]=bP(t);o={p:[0,y,z],pr:[a],sp:[sp],hd:[hd]};if(a>80){const[j,R]=bas(s,o);o.p[1]+=Math.max(0,Y0+.012*(1-ss(1.8,t0,t))-R[j].y)}
      if(t<=dec){const P=TA(t);Object.assign(o,deux({f:f0(.013*ss(8,45,P),P),k:[.3,.2,1]}))}else{const fd=corps(dec),u=ss(0,1,(t-dec)/(t0+.30-dec));return vol(o,fd,u)}return o}
    if(t<=t1){const a=an(t),[sp,hd,hf,kn]=forme(a);o={p:pos(a),pr:[a],sp:[sp],hd:[hd]};if(t<t0+.30)return vol(o,corps(dec),ss(0,1,(t-dec)/(t0+.30-dec)));
      const w=ss(t1-.20,t1,t),j=jambes(o,hf,kn,mix(30,0,w));if(w>0){const g=deux({f:[.075,0,ZF,0,4,0],k:[.25,.6,1]}),r={};for(const c of'LR'){const e=angles(euler(...j['f'+c].slice(3)),[0,0,0]);r['f'+c]=[...j['f'+c].slice(0,3),...e].map((v,i)=>mix(v,g['f'+c][i],w));r['k'+c]=mx(uni(j['k'+c]),g['k'+c],w)}return{...o,...r}}return{...o,...j}}
    const[y,z,a,sp,hd]=bC(t);return{p:[0,y,z],pr:[a],sp:[sp],hd:[hd],...deux({f:[.075,0,ZF,0,4,0],k:[.25,.6,1]})}};
  // jambes entre l'impulsion et le groupé : le pied quitte le sol et rejoint sa place
  const vol=(o,fd,u)=>{const a=o.pr[0],hf=mix(62,96,ss(0,1,u)),kn=mix(14,116,ss(.1,1,u)),j=jambes(o,hf,kn,30),r={};const w=ss(0,.35,u);for(const c of'LR'){const e=angles(euler(...j['f'+c].slice(3)),fd['f'+c].slice(3));r['f'+c]=[...j['f'+c].slice(0,3),...e].map((v,i)=>mix(fd['f'+c][i],v,w));r['k'+c]=mx(uni(fd['k'+c]),uni(j['k'+c]),w)}return{...o,...r}};
  return{corps,Hz,HX,t0,t1,ZF,D:4.8,an,dec}};
const libre=(s,o,a,b,c=.1)=>bras2(s,o,a,b,{t:b[3]||[0,0,1],c});
// une main en approche ne vise jamais plus loin que la longueur du bras
const portee=(s,o,cs='LR',mx_=.985)=>{const q=calc(s,o),r={...o};for(const c of cs){if(!o['h'+c])continue;const S=q.p['upperarm01.'+c],W=poignet(q,c,o['h'+c]),d=W.clone().sub(S),L=LB[s]*mx_;if(d.length()>L){const e=S.clone().add(d.setLength(L)).sub(W);r['h'+c]=o['h'+c].map((v,i)=>v+e.getComponent(i))}}return r};
// aucune phalange sous le sol pendant un trajet
const auDessus=(s,o,m=.026)=>{const r={...o},q=calc(s,o);for(const c of'LR'){let y=9;for(const n in q.p)if(/^finger.*-3/.test(n)&&n.endsWith('.'+c))y=Math.min(y,q.p[n].y);if(y<m){r['h'+c]=[...r['h'+c]];r['h'+c][1]+=m-y}}return r};
const melange=(A,B,u)=>{const r={};for(const c of'LR')for(const k of'hetwcg'){const a=A[k+c],b=B[k+c];r[k+c]=(b||a).map((v,i)=>mix(a?.[i]??0,v,u))}return r};
{ // ROULADES
  const F={fort:['abdos'],aide:['quadriceps','épaules','fléchisseurs']};
  // bras : h = mains posées, sinon directions dans le repère du monde (angle th : 0 bas, 90 devant, 180 haut), relatif au buste
  const mains=(R)=>{const r={};for(const c of'LR'){const k=sg(c);r['h'+c]=[k*R.HX,.036,R.Hz];r['e'+c]=[k*.75,.35,-.75];r['t'+c]=[-k,0,.1];r['w'+c]=[0,1,k*-.1,0,1];r['c'+c]=[.03];r['g'+c]=[8,0]}return r};
  const dirB=(s,o,th,c=.08)=>{const r={};for(const k of'LR')Object.assign(r,bras(s,o,k,[sg(k)*.08,-c_(th),s_(th)],null,{t:[-sg(k)*.1,s_(th),c_(th)],e:[sg(k)*.5,-s_(th),-c_(th)],c}));for(const k of'LR')r['w'+k]=[0,0,0,-c_(th),s_(th)];return r};
  const tibia=(s,o)=>{const q=calc(s,{...o,h:[.3,.6,.5]}),r={};for(const c of'LR'){const k=sg(c);r['h'+c]=pt(q,'lowerleg01.'+c,[k*.03,-.17,.062]);r['e'+c]=dr(q,'spine01',[k,-.4,-.5]);r['t'+c]=dr(q,'lowerleg01.'+c,[0,1,0]);r['w'+c]=[0,1,...dr(q,'lowerleg01.'+c,[-k,-.6,-.1])];r['c'+c]=[.2];r['g'+c]=[0,8]}return r};
  { const s='f';let R;
    const f=t=>{const o=R.corps(t),M=mains(R);let b;const lev=R.t0+.22;
      if(t<1.42){const th=courbe([[0,172],[.35,172],[1.05,78],[1.42,60]])(t);b=dirB(s,o,th,.05);const u=ss(1.08,1.42,t);if(u>0)b=melange(b,M,u)}else if(t<=R.t0)b=M;else{const T=tibia(s,o),u=ss(R.t0,R.t0+.40,t);b=u<1?melange(M,T,u):T;for(const c of'LR'){b['h'+c][1]+=.10*Math.sin(Math.PI*u);b['h'+c][0]+=sg(c)*.14*Math.sin(Math.PI*u)}
        const v=ss(R.t1-.18,R.t1+.22,t);if(v>0){const th=courbe([[2.4,95],[3.42,88],[4.3,172],[4.8,172]])(t);b=melange(b,dirB(s,o,th,.05),v)}}return{...o,...b}};
    pret('roulade-avant-gym',{nom:'Roulade avant',sexe:s,fondu:1,lent:.7,objets:{s6_tapis:{w:1.1,l:3.4,z:1.05}},...F,cam:{c:[0,.9,1.1],h:2.25,l:3.75,az:70,el:8},debut:2.3,
      etapes:[[0,'Départ','Debout, bras en l’air, puis accroupis-toi.',.9],[1.1,'Appui','Mains à plat devant toi, menton rentré, pousse dans les jambes.',1.7],[1.9,'Roulade','Roule de la nuque aux fesses, dos rond, genoux serrés.',2.3],[2.75,'Retour debout','Pose les pieds près des fesses et relève-toi sans les mains.',3.2]]},()=>{R=ROUL(s);return film(R.D,.05,f)}) }
  { const s='m';let R;
    const f=t0=>{const t=R.D-t0,o=R.corps(t),M=mains(R);let b;
      const th=courbe([[0,20],[1.05,72],[1.42,60]])(t);
      if(t<1.42){b=dirB(s,o,th,.05);const u=ss(1.12,1.42,t);if(u>0)b=melange(b,M,u)}else if(t<=R.t0+.12)b=M;
      else{ // en roulant vers l'arrière, les mains vont se placer près des oreilles, paumes vers le ciel puis au sol
        // trajet dans le repère du buste : mains devant (0), devant le visage doigts vers le haut (.5), derrière les épaules paumes vers le sol (1)
        const q=calc(s,{...o,h:[.3,.6,.5]}),u=1-ss(R.t0+.40,R.t1+.30,t),E={},hp=courbe([[0,[.25,.02,.55]],[.4,[.20,.22,.36]],[.75,[.21,.30,.12]],[1,[.20,.20,-.04]]])(u),ps=mix(95,285,u);for(const c of'LR'){const k=sg(c);E['h'+c]=pt(q,'spine01',[k*hp[0],hp[1],hp[2]]);E['e'+c]=dr(q,'spine01',[k*mix(.6,.35,u),mix(-.6,.5,u),mix(-.4,1,u)]);E['t'+c]=dr(q,'spine01',[-k,0,0]);E['w'+c]=[0,1,...dr(q,'spine01',[0,-c_(ps),s_(ps)])];E['c'+c]=[.05];E['g'+c]=[8*u,0]}
        b=melange(M,E,ss(R.t0+.12,R.t0+.42,t));const v=ss(R.t1+.25,R.t1+.75,t);if(v>0){const th=courbe([[2.4,95],[3.42,88],[4.2,20],[4.8,8]])(t),d=dirB(s,o,th,.05);if(v<1){for(const c of'LR')d['w'+c][1]=mix(1,0,v)}b=melange(b,d,v)}}return auDessus(s,{...o,...b})};
    pret('roulade-arriere',{nom:'Roulade arrière',sexe:s,fondu:1,lent:.7,objets:{s6_tapis:{w:1.1,l:3.5,z:1.1}},...F,cam:{c:[0,.9,1.1],h:2.25,l:3.85,az:70,el:8},debut:2.5,
      etapes:[[0,'Départ','Accroupis-toi, dos rond, menton rentré.',1.2],[1.5,'Bascule','Assieds-toi près des talons et roule vers l’arrière.',2.05],[2.2,'Appui','Mains à plat près des oreilles, pousse fort pour libérer la tête.',2.6],[2.85,'Arrivée','Pose les pieds, puis redresse-toi.',3.4]]},()=>{R=ROUL(s);return film(R.D,.05,f)}) }
}
{ // SALTO ARRIÈRE GROUPÉ
  const s='m',G=9.81,TV=.70,v=G*TV/2,t0=1.12,t1=t0+TV,zf=.1;
  const sol=(P)=>deux({f:[.10,.013*ss(8,45,P),zf,P,4,0],k:[.12,0,1]});
  const bz=(s,o,th,w=.12,c=.1)=>{const r={};for(const k of'LR')Object.assign(r,bras(s,o,k,[sg(k)*w,-c_(th),s_(th)],[sg(k)*w*.6,-c_(th+8),s_(th+8)],{t:[-sg(k)*.1,s_(th),c_(th)],e:[sg(k)*.5,-s_(th),-c_(th)],c}));return r};
  // au sol : hauteur (ouverture du genou), tangage, colonne, bras, talon, aplomb
  const S1=courbe([[0,[176,0,0,8,0,.035]],[.25,[176,0,0,8,0,.035]],[.62,[112,34,6,-38,0,.045]],[.74,[104,38,8,-44,0,.045]],[.95,[140,14,2,80,8,.05]],[t0,[177,-6,-8,168,52,.06]]]);
  const S2=courbe([[t1,[160,14,6,60,16,.02]],[t1+.22,[108,34,10,72,0,.04]],[t1+.36,[106,34,10,74,0,.04]],[t1+.95,[176,0,0,20,0,.035]],[t1+1.3,[176,0,0,8,0,.035]]]);
  const pose=(X)=>{const[k,a,sp,th,P,cz]=X;const B=p=>{const o={p,pr:[a],sp:[sp],hd:[-a*.55],...sol(P),h:[.3,.8,.2]};o.p=haut(s,o,'L',k);return o};let o=aplomb(s,B,[0,cz],[0,.95,0]);o={...o};delete o.h;return{...o,...bz(s,o,th)}};
  pret('salto-arriere',{nom:'Salto arrière',sexe:s,lent:.35,objets:{},fort:['quadriceps','fessiers','abdos'],aide:['mollets','épaules','fléchisseurs'],cam:{c:[0,1.18,0],h:2.75,l:2.2,az:72,el:4},debut:t0+TV*.5,
    etapes:[[0,'Élan','Bras vers l’arrière, fléchis les jambes, buste droit.',.7],[.85,'Impulsion','Lance les bras vers le haut et saute droit, regard devant.',t0-.01],[t0+.1,'Groupé','En haut, ramène les genoux vers la poitrine et tourne.',t0+TV*.5],[t0+TV*.72,'Réception','Ouvre le corps, pose les pieds et amortis avec les genoux.',t1+.2]]},()=>{
    const A=pose(S1(t0)),B=pose(S2(t1)),m0=masse(calc(s,A)),m1=masse(calc(s,B)),K=[];for(let t=0;t<t0-1e-6;t+=.04)K.push([t,pose(S1(t))]);K.push([t0,A]);
    const rot=courbe([[0,-6],[.08,-22],[.2,-78],[.36,-192],[.5,-286],[.6,-326],[TV,-346]]),hf=courbe([[0,-7],[.08,6],[.24,112],[.42,116],[.56,50],[TV,-346+0+360+24]]),kn=courbe([[0,3],[.08,12],[.24,128],[.42,128],[.56,40],[TV,20]]),sp=courbe([[0,-8],[.22,26],[.44,26],[TV,6]]),th=courbe([[0,174],[.1,150],[.2,95]]);
    const vv=(m1.y-m0.y+G*TV*TV/2)/TV;
    for(let i=1;i<16;i++){const t=TV*i/16,a=rot(t),X=[m0.y+vv*t-G*t*t/2,mix(m0.z,m1.z,t/TV)];let o={p:[0,1.2,0],pr:[a],sp:[sp(t)],hd:[mix(3,14,ss(.05,.25,t))-26*ss(.42,.6,t)]};const C1=o=>{const r={...o};for(const c of'LR'){const x=hf(t)-a,d=y=>[sg(c)*.05,-c_(y),s_(y)];Object.assign(r,patte(s,o,c,d(x),d(x-kn(t)),{pf:mix(40,8,ss(.5,TV,t))}))}
        const q=calc(s,{...r,h:[.3,1.2,.4]}),T={},w=ss(.12,.24,t)*(1-ss(.42,.60,t));for(const c of'LR'){const k=sg(c);T['h'+c]=pt(q,'lowerleg01.'+c,[k*.05,-.13,.075]);T['e'+c]=dr(q,'spine01',[k,-.3,-.7]);T['t'+c]=dr(q,'lowerleg01.'+c,[-k*.3,1,0]);T['w'+c]=[0,1,...dr(q,'lowerleg01.'+c,[-k*.7,-.7,-.2])];T['c'+c]=[.25];T['g'+c]=[0,8]}
        const ang=t<.3?mix(174,100,ss(0,.2,t))-a-0:0;const bb=t<.33?mix(174,85,ss(.02,.22,t)):courbe([[.33,85],[TV,60+346-360]])(t);const Lr={};for(const c of'LR')Object.assign(Lr,bras(s,r,c,dr(q,'root',[sg(c)*.12,-c_(bb),s_(bb)]),null,{t:dr(q,'root',[-sg(c)*.1,s_(bb),c_(bb)]),e:dr(q,'root',[sg(c)*.5,-s_(bb),-c_(bb)]),c:.1}));
        return portee(s,{...r,...melange(Lr,T,w)})};
      let r;for(let j=0;j<4;j++){r=C1(o);const m=masse(calc(s,r));o.p=[0,o.p[1]+X[0]-m.y,o.p[2]+X[1]-m.z]}r=C1(o);K.push([t0+t,r])}
    for(let t=0;t<=1.3+1e-6;t+=.05){const o=pose(S2(t1+t));o.pr=[o.pr[0]-360];K.push([t1+t,o])}
    const fin=K[K.length-1],d=K[0][1];K.push([t1+1.9,{...d,pr:[-360]}],[t1+2.1,{...d,pr:[-360]}]);return K});
}
{ // ROUE, vers la gauche du personnage, dans un plan de face
  const s='f',xL=.52,xhL=1.14,xhR=1.53,XM=(xhL+xhR)/2,Hh=1.55; // pied gauche, mains, milieu ; durée d'une moitié
  const main=(c,x)=>({['h'+c]:[x,.036,.02],['e'+c]:[c==='L'?-.5:.5,.2,.8],['t'+c]:[c==='L'?1:-1,0,0],['w'+c]:[0,1,0,0,-1],['c'+c]:[.03],['g'+c]:[14,0]});
  // roulis, écart jambe gauche, écart jambe droite (degrés depuis l'axe du corps), centre du bassin
  const Ro=courbe([[0,3],[.30,3],[.55,-4],[.80,-48],[1.0,-102],[1.18,-142],[1.36,-167],[Hh,-180]]);
  const Px=courbe([[0,-.03],[.30,-.03],[.55,.17],[.80,.36],[1.0,.62],[1.18,1.00],[1.36,1.24],[Hh,XM]]),Py=courbe([[0,.90],[.30,.89],[.55,.79],[.80,.72],[1.0,.80],[1.18,.99],[1.36,1.06],[Hh,1.075]]);
  const aR=courbe([[0,3],[.45,6],[.80,42],[1.0,62],[1.25,66],[Hh,62]]),aL=courbe([[0,30],[.30,30],[1.05,30],[1.2,38],[Hh,62]]);
  const f=t=>{const ro=Ro(t),up=V(0,0,1),z=[0,0,1];let p=[Px(t),Py(t),0];const lh=.98,rh=1.34,lf=.42,lo=1.02; // pose main gauche, main droite, pose pied gauche, départ pied gauche
    const corps=p=>{const o={p,pr:[0,0,ro],sp:[0,0,mix(0,-20,ss(.55,.9,t)*(1-ss(1.05,Hh,t)))],hd:[mix(0,-14,ss(.7,1,t)),0,mix(0,-12,ss(.6,.9,t)*(1-ss(1.1,Hh,t)))]};
      const leg=(c,a)=>{const k=sg(c),d=ro+k*a;return[s_(d),-c_(d),0]};
      const jl=patte(s,o,'L',leg('L',aL(t)),null,{pf:48,z:[.55,0,1],ref:[45,30,0]}),jr=patte(s,o,'R',leg('R',aR(t)),null,{pf:48,z:[-.55,0,1],ref:[45,-30,0]});
      const FL=[xL,0,.03,mix(0,42,ss(.9,1.06,t)),62,0],w=ss(.24,lf,t)*(1-ss(lo,lo+.26,t)),KL=[.8,.1,.45];
      if(w>0){const e=angles(euler(...jl.fL.slice(3)),FL.slice(3));jl.fL=[...jl.fL.slice(0,3),...e].map((v,i)=>mix(v,FL[i],w));jl.kL=mx(uni(jl.kL),KL,Math.min(1,w*2))}
      const FR=[-.10,0,.08,mix(0,48,ss(.42,.62,t)),-34,0],wr=1-ss(.60,.76,t);if(wr>0){const e=angles(euler(...jr.fR.slice(3)),FR.slice(3));jr.fR=[...jr.fR.slice(0,3),...e].map((v,i)=>mix(v,FR[i],wr));jr.kR=mx(uni(jr.kR),[-.5,0,.85],wr)}
      return{...o,...jl,...jr}};
    const br=o=>{const r={},q=calc(s,{...o,h:[.3,1.6,.1]}).chest.clone(),d=(c)=>V(sg(c)*mix(.32,.16,ss(.5,.9,t)),1,.02).applyQuaternion(q);for(const c of'LR')Object.assign(r,bras(s,{...o,...r},c,d(c),null,{t:V(-sg(c),0,0).applyQuaternion(q).toArray(),e:V(sg(c),0,.35).applyQuaternion(q).toArray(),c:.05,g:[10,0]}));
      for(const[c,x,h]of[['L',xhL,lh],['R',xhR,rh]]){const w=ss(h-.42,h,t);if(w>0){const m=main(c,x);const a=Object.fromEntries('hetwcg'.split('').map(k=>[k+c,r[k+c]]));for(const k of'hetwcg')r[k+c]=m[k+c].map((v,i)=>mix(a[k+c][i]??0,v,w))}}return r};
    // les membres en appui gardent leur longueur : le bassin s'ajuste
    let o;for(let i=0;i<14;i++){o=corps(p);o={...o,...br(o)};const q=calc(s,o);let dx=0,dy=0;
      for(const[c,x,h]of[['L',xhL,lh],['R',xhR,rh]])if(t>=h-.001){const S=q.p['upperarm01.'+c],W=poignet(q,c,[x,.036,.02]),v=W.clone().sub(S),e=v.length()-.99*LB[s];v.normalize();const g=t>rh?.55:.8;const ee=c==='L'&&t<rh?e:Math.max(e,-.05);dx+=v.x*ee*g;dy+=v.y*ee*g}
      if(t>=lf&&t<lo){const A=cheville(s,'L',o.fL),H=hj(s,o,'L'),v=A.clone().sub(H),e=v.length()-LJ(s,176);if(e>0){v.normalize();dx+=v.x*e*.8;dy+=v.y*e*.8}}
      if(t<.62){const A=cheville(s,'R',o.fR),H=hj(s,o,'R'),v=A.clone().sub(H),e=v.length()-LJ(s,176);if(e>0){v.normalize();dx+=v.x*e*.8;dy+=v.y*e*.8}}
      p=[p[0]+dx,p[1]+dy,0]}
    o=corps(p);o={...o,...br(o)};return t<rh?portee(s,o,t<lh?'LR':'R'):o};
  pret('roue',{nom:'Roue',sexe:s,fondu:1,lent:.5,objets:{s6_tapis:{w:4.2,l:1.1,x:XM}},fort:['épaules','abdos'],aide:['obliques','triceps','fessiers','adducteurs'],cam:{c:[XM,.98,0],h:2.4,l:3.9,az:14,el:6},debut:Hh,
    etapes:[[0,'Départ','Debout de côté, bras en l’air, un grand pas vers la roue.',.45],[.7,'Mains','Pose une main, puis l’autre, sur la même ligne que les pieds.',1.05],[1.2,'Passage','Bras tendus, jambes écartées, hanches au-dessus des mains.',Hh],[2.0,'Arrivée','Pose un pied puis l’autre et redresse-toi, bras en l’air.',2.45]]},
    ()=>{const K=film(Hh,.05,f),R=[...K].reverse().slice(1).map(([t,o])=>{const m=miroir(o);m.p[0]+=2*XM;m.pr=[0,0,-360-o.pr[2]];for(const c of'LR'){m['f'+c][0]+=2*XM;m['h'+c][0]+=2*XM}return[2*Hh-t,m]});return[...K,...R,[2*Hh+.3,R[R.length-1][1]]]});
}
{ // SALUTATION AU SOLEIL A : pieds et mains fixes au sol, les changements d'appui se font pas à pas
  const s='f',D=DIM[s],zf=.10,xf=.075,Hz=.15,HX=.215,W={w:PLAT,c:.02},LBs=LB[s];
  const M=(o={})=>deux({h:[HX,.036,Hz],e:[.6,.15,-1],t:IN,...W,...o});
  let zb=-1.05;const yb=P=>.013*ss(8,45,P)+.032*ss(72,104,P)+.026*ss(108,147,P);
  // appuis arrière : a = pente des jambes, forme du corps donnée ; une seule inconnue, résolue par la longueur des bras
  const G=(a,{hf,sp,P,hd,k=175,e,g=0})=>{const y=yb(P),an=V(0,-D.by,-D.bz).applyQuaternion(euler(P,0,0)).add(V(0,y,zb)),L=LJ(s,k);return{p:[0,an.y+L*s_(a),an.z+L*c_(a)],pr:[90-a+hf],sp:[sp],hd:[hd],...deux({f:[xf,y,zb,P,0,0],k:[0,mix(-1,.2,ss(20,50,a)),mix(.05,1,ss(20,50,a))]}),...M({e:e||[.6,.15,-1],g:[g,4]})}};
  const dist=o=>{const q=calc(s,o);return poignet(q,'L',[HX,.036,Hz]).distanceTo(q.p['upperarm01.L'])/LBs};
  const arr=(X,a0)=>{let a=a0;for(let i=0;i<12;i++){const f=dist(G(a,X))-X.ext,h=.5,d=(dist(G(a+h,X))-X.ext-f)/h;if(Math.abs(f)<3e-4)break;a-=cl(f/(Math.abs(d)<.002?Math.sign(d||1)*.002:d),-4,4)}return[G(a,X),a]};
  // hf, colonne, pied, tête, extension du bras, coude (0 dehors, 1 le long des côtes)
  const T7=7.6,Ar=courbe([[T7,[0,0,52,-12,.985,0]],[8.0,[0,0,58,-12,.985,0]],[8.9,[0,0,108,-18,.715,1]],[9.25,[0,-2,110,-18,.715,1]],[10.1,[-14,-58,147,-14,.98,.2]],[10.7,[-14,-60,147,-16,.98,.2]],[11.3,[26,-22,104,-10,.97,0]],[12.0,[80,-6,44,0,.985,0]],[14.2,[84,-8,32,0,.985,0]]]);
  const X=t=>{const[hf,sp,P,hd,ext,c]=Ar(t);return{hf,sp,P,hd,ext,e:mx([.6,.15,-1],[.14,1,-.8],c),g:8*ss(11.4,12,t)}};
  // debout et pliée : bassin au-dessus des pieds, genou k, tangage, colonne
  const deb_=(k,a,sp,hd,cz)=>{const B=p=>{const o={p,pr:[a],sp:[sp],hd:[hd],...deux({f:[xf,0,zf,0,3,0],k:[.06,0,1]}),h:[.2,.6,.3]};o.p=haut(s,o,'L',k);return o};const o={...aplomb(s,B,[0,cz],[0,.88,0],7)};delete o.h;return o};
  const dirB=(o,th,x=.06)=>{const r={};for(const k of'LR')Object.assign(r,bras(s,o,k,[sg(k)*x,-c_(th),s_(th)],null,{t:[-sg(k)*.1,s_(th),c_(th)],e:[sg(k)*.5,-s_(th),-c_(th)],c:.03}));for(const k of'LR')r['w'+k]=[0,0,0,-c_(th),s_(th)];return r};
  // pliée, mains au sol : le tangage est réglé pour que les bras soient presque tendus
  let plF;const pli=(k,sp,ext=.93)=>{const f=a=>dist({...deb_(k,a,sp,8,.06),...M()})-ext;let a=60,b=150;for(let i=0;i<13;i++){const m=(a+b)/2;f(m)>0?a=m:b=m}return a};
  const tibia=o=>{const q=calc(s,{...o,h:[.2,.5,.3]}),r={};for(const c of'LR'){const k=sg(c);r['h'+c]=pt(q,'lowerleg01.'+c,[k*.01,-.13,.055]);r['e'+c]=[k,.1,-.5];r['t'+c]=[-k,.2,0];r['w'+c]=[0,1,...dr(q,'lowerleg01.'+c,[k*-.15,-1,.05])];r['c'+c]=[.12];r['g'+c]=[0,4]}return r};
  // pas vers l'arrière ou l'avant : bassin guidé, mains au sol, tangage réglé par la longueur des bras
  const pasA=(o0,o1,u,uL,uR,yl,sp1,ext0=.93)=>{const p=[0,courbe([[0,o0.p[1]],[.5,yl],[1,o1.p[1]]])(u),courbe([[0,o0.p[2]],[.5,mix(o0.p[2],o1.p[2],.56)],[1,o1.p[2]]])(u)],sp=courbe([[0,o0.sp[0]],[.5,sp1],[1,o1.sp[0]]])(u),hd=mix(o0.hd[0],o1.hd[0],u),r={};
    for(const[c,v]of[['L',uL],['R',uR]]){const a=o0['f'+c],b=o1['f'+c],w=v,m=Math.sin(Math.PI*w);r['f'+c]=a.map((x,i)=>mix(x,b[i]??0,w));r['f'+c][1]+=.085*m;r['f'+c][3]+=mix(16,10,w)*m;r['k'+c]=[sg(c)*mix(.12,.03,w),mix(.35,-.55,ss(.3,1,w)),mix(1,.5,w)]}
    for(let i=0;i<8;i++){let n=0;for(const c of'LR'){const v=cheville(s,c,r['f'+c]).clone().sub(hj(s,{p,pr:[mix(o0.pr[0],o1.pr[0],u)],sp:[sp],hd:[hd],...r},c)),e=v.length()-LJ(s,174);if(e>1e-4){v.setLength(e*.8);p[1]+=v.y;p[2]+=v.z;n=1}}if(!n)break}
    const ex=mix(dist(o0),dist(o1),u),O=a=>({p,pr:[a],sp:[sp],hd:[hd],...r,...M({g:[0,4]})});let a=mix(o0.pr[0],o1.pr[0],u);const f=x=>dist(O(x))-ex;for(let i=0;i<10;i++){const e=f(a);if(Math.abs(e)<3e-4)break;const d=(f(a+.6)-e)/.6;a-=cl(e/(Math.abs(d)<.002?-.002:d),-8,8)}return O(a)};
  const cles=()=>{
    // recul des pieds : épaules au-dessus des mains en planche
    {let a=-1.35,b=-.8;for(let i=0;i<16;i++){zb=(a+b)/2;const[o]=arr(X(T7),20);calc(s,o).p['upperarm01.L'].z>Hz+.01?b=zb:a=zb}}
    const K=[],spF=74,aF=pli(163,spF),fold=()=>({...deb_(163,aF,spF,8,.06),...M()}),F0=fold();
    // 1 : prière, bras levés, flexion avant, demi-redressement
    const A=courbe([[0,[176,0,0,0]],[1.0,[176,0,0,0]],[2.0,[176,-4,-10,-10]],[2.4,[176,-4,-10,-10]],[3.0,[172,38,20,-4]],[3.9,[163,aF,spF,8]],[4.3,[163,aF,spF,8]],[5.0,[170,86,8,-20]],[5.5,[170,86,8,-20]],[6.0,[163,aF,spF,8]]]);
    const av=t=>{const[k,a,sp,hd]=A(t),o=deb_(k,a,sp,hd,mix(.035,.06,ss(10,80,a)));let b;const th=courbe([[0,170],[2.0,176],[2.5,174],[3.0,112],[3.3,80],[3.95,50]])(t);
      if(t<1.7){const pr=priere(s,o,-.10,.27),u=ss(.7,1.7,t);if(u<=0)b=pr;else{const m=priere(s,o,.20,.30),z=dirB(o,176,.02);for(const c of'LR')z['w'+c]=[0,0,0,1,.1];const v=ss(0,.45,u),w=ss(.35,1,u);b=melange(melange(pr,m,v),z,w)}}
      else if(t<3.95){b=dirB(o,th);const u=ss(3.3,3.92,t);if(u>0)b=melange(b,M(),u)}else{const u=ss(4.35,4.9,t)*(1-ss(5.5,5.95,t));b=u>0?melange(M(),tibia(o),u):M();if(u>0&&u<1)for(const c of'LR')b['h'+c][2]+=.03*Math.sin(Math.PI*u)}return{...o,...b}};
    for(let t=0;t<6.0-1e-6;t+=.1)K.push([t,av(t)]);
    // 2 : un pied derrière puis l'autre
    let a=20,o;[o,a]=arr(X(T7),a);const PL=o,LF=(y)=>y;const n=16;for(let i=0;i<=n;i++){const u=i/n;K.push([6.0+1.6*u,pasA(F0,PL,u,ss(.5,1,u),ss(0,.5,u),.50,24)])}
    // 3 : chaturanga, chien tête en haut, chien tête en bas
    for(let t=7.7;t<=14.2+1e-6;t+=.1){[o,a]=arr(X(t),a);K.push([t,o])}
    // 4 : pas vers l'avant, puis retour
    const DG=o;for(let i=1;i<=n;i++){const u=1-i/n;K.push([14.3+1.8*(1-u),pasA(F0,DG,u,ss(.5,1,u),ss(0,.5,u),.60,30)])}
    const rt=t=>av(t);for(const[t0,x0,x1,d]of[[16.1,4.3,5.0,.7],[17.2,5.5,6.0,.5]])for(let i=1;i<=6;i++)K.push([t0+d*i/6,rt(mix(x0,x1,i/6))]);
    for(let i=1;i<=22;i++)K.push([18.0+2.0*i/22,rt(3.95-1.75*i/22)]);for(let i=1;i<=12;i++)K.push([20.3+1.3*i/12,rt(1.75-1.05*i/12)]);K.push([22.0,K[0][1]]);return K};
  pret('salutation-au-soleil-a',{nom:'Salutation au soleil A',sexe:s,objets:TAP(.75,2.0,-.45),fort:['épaules','ischios'],aide:['triceps','lombaires','quadriceps','abdos'],cam:{c:[0,.98,-.2],h:2.4,l:2.7,az:66,el:7},debut:12.8,
    etapes:[[0,'Montagne','Debout, mains jointes, puis monte les bras en inspirant.',2.1],[2.5,'Flexion avant','Expire et plie-toi vers le sol, puis redresse le dos à mi-hauteur.',4.1],[6.0,'Planche et chaturanga','Recule un pied puis l’autre, et descends coudes serrés.',9.0],[9.3,'Chien tête en haut','Inspire, bras tendus, poitrine ouverte, cuisses décollées.',10.5],[11.0,'Chien tête en bas','Expire, monte les hanches et respire cinq fois.',13],[14.3,'Retour','Avance un pied puis l’autre, déroule-toi et joins les mains.',19.8]]},cles);
}
{ // SOUPLESSE AVANT
  const s='f',z0=.10,zL=.62,Hz=1.18,zR=Hz+.74,HX=.17,D0=4.3;
  const M=()=>deux({h:[HX,.036,Hz],e:[.5,0,1],t:IN,w:PLAT,c:.02,g:[10,0]});
  const F=courbe([[0,[0,0,0]],[.35,[0,0,0]],[.9,[34,4,-18]],[1.3,[104,4,-26]],[1.55,[146,-4,-22]],[1.85,[184,-20,-14]],[2.15,[216,-62,-14]],[2.45,[256,-94,-10]],[2.68,[284,-98,-8]],[2.92,[306,-92,-8]],[3.12,[330,-68,-10]],[3.4,[352,-18,-6]],[3.75,[361,0,0]],[D0,[360,0,0]]]);
  const lean=courbe([[1.3,-34],[1.55,-14],[1.85,2],[2.15,8],[2.45,8],[2.68,19],[2.92,27]]); // inclinaison des bras (+ vers l'avant)
  const pH=t=>{const[a,sp,hd]=F(t),b=o=>({...o,...M()});let o=b({p:[0,.9,Hz],pr:[a],sp:[sp],hd:[hd]});for(let i=0;i<9;i++){const q=calc(s,o),S=q.p['upperarm01.L'],W=poignet(q,'L',[HX,.036,Hz]),th=lean(t),l=.988*LB[s],dx=W.x-S.x,r=Math.sqrt(l*l-dx*dx);o={...o,p:[0,o.p[1]+W.y+r*c_(th)-S.y,o.p[2]+W.z+r*s_(th)-S.z]}}return o};
  const tm=1.3,tq=2.90; // pose et départ des mains
  pret('souplesse-avant',{nom:'Souplesse avant',sexe:s,fondu:1,lent:.6,objets:{s6_tapis:{w:1.1,l:3.6,z:1.1}},fort:['épaules','lombaires'],aide:['ischios','fessiers','abdos','triceps'],cam:{c:[0,.95,1.12],h:2.3,l:3.5,az:70,el:7},debut:1.9,
    etapes:[[0,'Départ','Bras en l’air, grand pas devant, jambe avant fléchie.',.8],[1.15,'Passage','Mains au sol, lance la jambe arrière, puis l’autre suit.',1.85],[2.1,'Pont','Garde les bras tendus et pose le premier pied, dos cambré.',2.5],[2.85,'Redressement','Pousse le bassin vers l’avant et remonte, bras près des oreilles.',3.4]]},()=>{
    const P1=pH(tm),P2=pH(tq),yst=.905,Py=courbe([[0,[yst,z0-.06]],[.35,[yst-.01,z0-.02]],[.9,[.74,zL-.30]],[tm,[P1.p[1],P1.p[2]]]]),Pz=courbe([[tq,[P2.p[1],P2.p[2]]],[3.12,[.80,zR-.02]],[3.45,[.89,zR]],[3.75,[.903,zR-.05]],[D0,[.903,zR-.05]]]);
    // jambes en l'air : angles dans le plan de profil, mesurés comme le tangage (0 = pied en bas, 180 = pied en haut), genou
    const LA=courbe([[.35,[0,4]],[.62,[-24,30]],[.85,[-26,20]],[1.35,[40,30]],[1.6,[92,22]],[1.9,[126,8]],[2.2,[152,6]],[2.6,[196,6]],[2.95,[236,8]],[3.35,[292,10]],[3.7,[338,8]],[4.0,[358,6]],[D0,[360,4]]]),RA=courbe([[0,[0,3]],[.9,[46,6]],[1.3,[126,4]],[1.6,[178,4]],[1.9,[222,5]],[2.2,[262,14]],[2.45,[290,30]],[2.7,[322,40]]]);
    const jl=(o,c,[g,k],pf)=>{const d=x=>[sg(c)*.02,-c_(x),-s_(x)];return patte(s,o,c,d(g-k*.45),d(g+k*.55),{pf,z:k<5?[0,s_(g)*-1*-1*0+ -s_(g),c_(g)]:undefined,ref:[g,0,0]})};
    const f=t=>{let o;const[a,sp,hd]=F(t);if(t>=tm&&t<=tq)o=pH(t);else{const[y,z]=t<tm?Py(t):Pz(t);o={p:[0,y,z],pr:[a],sp:[sp],hd:[hd]}}
      // pied gauche : appui de fente de .85 à 1.45 ; pied droit : au sol jusqu'à .95, puis après 2.42
      const L0=[.07,0,z0,0,4,0],fix=(c,G,K,w,j)=>{const e=angles(euler(...j['f'+c].slice(3)),G.slice(3));return{['f'+c]:[...j['f'+c].slice(0,3),...e].map((v,i)=>mix(v,G[i],w)),['k'+c]:mx(uni(j['k'+c]),K,w)}};
      const l=LA(t),r=RA(t),pfL=courbe([[0,0],[.6,8],[.85,-4],[1.4,20],[1.65,48],[3.5,48],[4.05,4],[D0,2]])(t),pfR=courbe([[0,0],[.95,20],[1.25,48],[2.15,48],[2.68,8],[D0,0]])(t);
      let jL=jl(o,'L',l,pfL),jR=jl(o,'R',r,pfR);
      const w0=1-ss(.36,.52,t),P=mix(0,46,ss(1.1,1.42,t));if(w0>0)jL=fix('L',L0,[.05,0,1],w0,jL);const wL=ss(.70,.88,t)*(1-ss(1.42,1.60,t));if(wL>0)jL=fix('L',[.07,yb2(P),zL,P,4,0],[.05,.1,1],wL,jL);
      const Pr=mix(0,48,ss(.45,.95,t)),wR=1-ss(.95,1.15,t);if(wR>0)jR=fix('R',[-.07,yb2(Pr),z0,Pr,-4,0],[-.05,0,1],wR,jR);const wr=ss(2.45,2.70,t);if(wr>0){const G=[-.07,0,zR,360*0,-4,0];jR=fix('R',G,[-.05,.35,1],wr,jR)}
      const wf=ss(3.95,4.2,t);if(wf>0)jL=fix('L',[.07,0,zR,0,4,0],[.05,0,1],wf,jL);
      o={...o,...jL,...jR};if(o.h===undefined&&!(o.hL)){}
      if(t>=tm&&t<=tq)return{...o,...M()};
      const q=calc(s,{...o,h:[.3,1.4,.3]}),ar=courbe([[0,176],[1.0,170],[1.3,160],[2.7,190],[3.1,192],[3.5,180],[3.75,176],[D0,176]])(t),b={};for(const c of'LR')Object.assign(b,bras(s,o,c,dr(q,'spine01',[sg(c)*.03,-c_(ar),s_(ar)]),null,{t:dr(q,'spine01',[-sg(c),0,0]),e:dr(q,'spine01',[sg(c)*.8,0,.5]),c:.04,g:[8,0]}));
      const w=t<tm?ss(tm-.35,tm,t):1-ss(tq,tq+.26,t);return portee(s,{...o,...(w>0?melange(b,M(),w):b)})};
    const yb2=P=>.013*ss(8,45,P);
    return film(D0,.05,f)});
}
}
