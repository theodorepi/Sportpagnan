// ---------- LOT T1 : frappes de boxe, pieds-poings et karaté, suite ----------
// Moteur de placement repris du lot S2 (blocs privés), avec partenaire, fragments et miroir.
{
// Fantôme : même squelette que le personnage, sans dessin. Il sert à placer les mains par rapport à la tête ou au buste,
// à garder le regard sur la cible et le poignet droit, à chaque image.
const FAN={},fantome=s=>FAN[s]??=(()=>{const g=Object.create(Perso.prototype);g.h={};for(const k of OS)g.h[k]=V(...C[s].h[k]);g.bones=OS.map(()=>({matrixWorld:{compose(){}}}));g.repos();return g})();
const EC={m:1,f:.914},QE=new THREE.Euler(),eul=q=>{QE.setFromQuaternion(q,'YXZ');return[QE.x/D2R,QE.y/D2R,QE.z/D2R]};
const pente=(a,v,b,h0,h1)=>{const p=(v-a)/h0,q=(b-v)/h1;return p*q<=0?0:3*(h0+h1)/((2*h1+h0)/p+(h1+2*h0)/q)};
// courbe lissée entre les clés i et i+1 ; f(j) = liste de nombres de la clé j ; nul(j) = vitesse nulle à cette clé
const lisse=(T,i,t,f,cyc,nul=()=>false)=>{const n=T.length,D=T[n-1],A=f(i),B=f(i+1),h=T[i+1]-T[i],u=(t-T[i])/h,u2=u*u,u3=u2*u;
  const av=i>0?[f(i-1),T[i]-T[i-1]]:cyc?[f(n-2),D-T[n-2]]:null,ap=i<n-2?[f(i+2),T[i+2]-T[i+1]]:cyc?[f(1),T[1]]:null;
  return A.map((v,j)=>{const g0=av&&!nul(i)?pente(av[0][j],v,B[j],av[1],h):0,g1=ap&&!nul(i+1)?pente(v,B[j],ap[0][j],h,ap[1]):0;return(2*u3-3*u2+1)*v+(u3-2*u2+u)*h*g0+(3*u2-2*u3)*B[j]+(u3-u2)*h*g1})};
// appui au sol [x,y,z,talon levé,ouverture,roulis] : le genou suit l’orteil. Jambe libre : direction de cuisse
// (az : 0 devant, 90 à gauche ; el : -90 en bas, 0 à l’horizontale), tw = rotule tournée (90 = vers sa gauche), fl = flexion du genou, pf = pointe tendue
const S=(x,z,yaw=0,ta=0,y=0,k)=>({f:[x,y,z,ta,yaw,0],k:k||[s_(yaw),0,c_(yaw)]});
const J=(az,el,tw,fl,pf=0)=>({j:[az,el,tw,fl,pf]});
// main : repère (t tête, b buste, m monde), position du poing, coude, pouce ; c fermeture, w poignet, g épaule
const H=(r,v,e,t,o={})=>({r,v,e,t,c:o.c??1,w:o.w||[0,0,0,0,1],g:o.g||[0,0]});
const etatJ=(g,s,ec,q)=>{const r=g.r[s],hp=g.p['upperleg01.'+s],L1=r.th.length(),L2=r.sh.length();let an,kd,qf;
  if(q.j){const[az,el,tw,fl,pf]=q.j,A=V(s_(az),0,c_(az)),d=A.clone().multiplyScalar(c_(el)).add(V(0,s_(el),0)),up=A.clone().multiplyScalar(-s_(el)).add(V(0,c_(el),0)),co=V(c_(az),0,-s_(az));
    const kv=up.multiplyScalar(c_(tw)).addScaledVector(co,s_(tw)),sh=d.clone().multiplyScalar(c_(fl)).addScaledVector(kv,-s_(fl)),sf=kv.clone().multiplyScalar(c_(fl)).addScaledVector(d,s_(fl));
    an=d.clone().multiplyScalar(L1).addScaledVector(sh,L2);const z=sf.clone().multiplyScalar(c_(pf)).addScaledVector(sh,s_(pf)),y=sh.clone().multiplyScalar(-c_(pf)).addScaledVector(sf,s_(pf)),x=y.clone().cross(z);
    qf=Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z));kd=kv}
  else{qf=euler(q.f[3],q.f[4],q.f[5]);an=V(q.f[0]*ec,q.f[1]*ec,q.f[2]*ec).sub(r.ball.clone().applyQuaternion(qf)).sub(hp);kd=V(...q.k)}
  const l=an.length();return[...an.divideScalar(l).toArray(),l,...kd.toArray(),qf.x,qf.y,qf.z,qf.w]};
const NUL=S(0,0);
// calcul(o) rend la fonction qui remplit la pose à l’instant t ; o.K = images clés, o.B = objet en fonction du temps
const calcul=o=>{const s=o.sexe,ec=EC[s],cyc=!!o.boucle;let cur={p:[0,.9,0],pr:[0,0,0],sp:[0,0,0],rg:[0,0,0],L:NUL,R:NUL,l:null,r:null};
  const K=o.K.map(([t,x])=>{cur={...cur,...x};for(const c of['p','pr','sp','rg']){cur[c]=[...cur[c]];while(cur[c].length<3)cur[c].push(0)}return cur}),T=o.K.map(k=>k[0]),n=T.length;
  const pre=(P,t)=>{const D=T[n-1];t=cyc?((t%D)+D)%D:cl(t,0,D);let i=0;while(i<n-2&&t>=T[i+1])i++;const g=fantome(s),num=c=>lisse(T,i,t,j=>K[j][c],cyc);
    P.p=num('p').map(v=>v*ec);P.pr=num('pr');P.sp=num('sp');const rg=num('rg');
    { // bassin, colonne, tête : le regard est donné dans le monde
      g.q={};g.p={};const qp=euler(...P.pr);g.put('root',qp,g.r.root.clone().applyQuaternion(qp).add(V(...P.p)));let par='root',q=qp;[['spine05',.16],['spine04',.2],['spine03',.22],['spine02',.22],['spine01',.2]].forEach(([k,w])=>{q=q.clone().multiply(euler(P.sp[0]*w,P.sp[1]*w,P.sp[2]*w));g.child(k,par,q);par=k});g.chest=q;
      const hq=euler(...rg);P.hd=eul(q.clone().invert().multiply(hq));g.child('neck01','spine01',q.clone().slerp(hq,.5));g.child('head','neck01',hq);for(const a of'LR')g.child('upperleg01.'+a,'root')}
    for(const a of'LR'){const A=j=>K[j][a];
      if(A(i).f&&A(i+1).f){const y=lisse(T,i,t,j=>[...(A(j).f||A(j<=i?i:i+1).f),...(A(j).k||A(j<=i?i:i+1).k)],cyc);P['f'+a]=[y[0]*ec,y[1]*ec,y[2]*ec,y[3],y[4],y[5]];P['k'+a]=y.slice(6)}
      else{let pr=null;const E={},f=j=>E[j]??=etatJ(g,a,ec,A(j)),ref=f(i),al=j=>{const v=[...f(j)];let d=0;for(let m=7;m<11;m++)d+=v[m]*ref[m];if(d<0)for(let m=7;m<11;m++)v[m]*=-1;return v};
        const y=lisse(T,i,t,al,cyc,j=>!!A(j).f),q=new THREE.Quaternion(y[7],y[8],y[9],y[10]).normalize(),d=V(y[0],y[1],y[2]).normalize(),b=g.p['upperleg01.'+a].clone().addScaledVector(d,y[3]).add(g.r[a].ball.clone().applyQuaternion(q));
        {const ta=V(0,-g.h['foot.'+a].y,-.075*ec).applyQuaternion(q).add(b).sub(g.r[a].ball.clone().applyQuaternion(q)).y,m=Math.min(b.y,ta);b.y+=Math.log(1+Math.exp(-(m-.004)/.004))*.004}P['f'+a]=[...b.toArray(),...eul(q)];P['k'+a]=[y[4],y[5],y[6]]}}
    const org=V().addVectors(g.h['upperarm01.L'],g.h['upperarm01.R']).multiplyScalar(.5).sub(g.h.spine01).applyQuaternion(g.chest).add(g.p.spine01),ma={t:[g.q.head,g.p.head],b:[g.chest,org],m:[Q(),V()]};
    for(const a of'LR'){const c=a==='L'?'l':'r',f=j=>{const m=K[j][c],[q,o0]=ma[m.r],v=(x,k=1)=>V(...x).multiplyScalar(k).applyQuaternion(q);return[...v(m.v,ec).add(o0).toArray(),...v(m.e).toArray(),...v(m.t).toArray(),m.c,...m.w.slice(0,2),...(m.w[1]?v(m.w.slice(2)).toArray():m.w.slice(2)),...m.g]};
      const y=lisse(T,i,t,f,cyc);let h=V(y[0],y[1],y[2]),e=y.slice(3,6),th=V(y[6],y[7],y[8]).normalize(),w=y.slice(10,15),gg=y.slice(15);
      for(let k=0;k<4;k++){const er={};g.arm(a,h.toArray(),e,th.toArray(),w,y[9],gg,g.chest,er);const S0=g.p['upperarm01.'+a],W=g.p['wrist.'+a];if(er['main'+a])h.addScaledVector(h.clone().sub(S0).normalize(),-er['main'+a]-.001);if(w[1]<.5){const fa=W.clone().sub(g.p['lowerarm01.'+a]).normalize();th.addScaledVector(fa,-fa.dot(th)).normalize()}}
      P['h'+a]=h.toArray();P['e'+a]=e;P['t'+a]=th.toArray();P['w'+a]=w;P['c'+a]=[cl(y[9])];P['g'+a]=gg}
    if(o.choc){const u=t-o.choc[0],[,ax,az,tw]=o.choc,f=u<=0?0:Math.exp(-1.5*u)*Math.sin(4.2*u)*(1-ss(D-.6,D-.02,t));P.B=[ax*f,(tw||0)*f,az*f,0,0,0]}
    if(o.B)P.B=o.B(t)
  };
  return pre};
// demi-tour et placement du partenaire : pose décrite face à +z, ramenée face à −z à la distance d
const enFace=(P,d,x=0,ya=180)=>{const c=c_(ya),s=s_(ya),R=v=>[v[0]*c+v[2]*s,v[1],-v[0]*s+v[2]*c],T=v=>{const r=R(v);return[r[0]+x,r[1],r[2]+d]};P.p=T(P.p);P.pr=[P.pr[0],P.pr[1]+ya,P.pr[2]];
  for(const a of'LR'){P['f'+a]=[...T(P['f'+a]),P['f'+a][3],P['f'+a][4]+ya,P['f'+a][5]];P['k'+a]=R(P['k'+a]);P['h'+a]=T(P['h'+a]);P['e'+a]=R(P['e'+a]);P['t'+a]=R(P['t'+a]);const w=P['w'+a];P['w'+a]=[w[0],w[1],...R(w.slice(2))]}};
const technique=(id,o)=>{const{K,choc,duo,...r}=o,tt=K.map(k=>[k[0],{}]);if(duo){const f=calcul({...duo,boucle:o.boucle});r.duo={sexe:duo.sexe,k:tt,pre(o2,t,p){f(o2,t);enFace(o2,duo.d,duo.x,duo.ya);duo.apres?.(o2,t,p)}}}
  const f=calcul(o);ajoute(id,{T:[.5,1,.5,1],n:[[],[],[],[]],...r,pre:o.apres?(P,t)=>{f(P,t);o.apres(P,t)}:f,k:tt})};
// fragments : décalage dans le temps et au sol, coupe [de, a]
const dep_=(o,x,z)=>{const r={...o};if(o.p)r.p=[o.p[0]+x,o.p[1],o.p[2]+z];for(const a of'LR')if(o[a]?.f)r[a]={...o[a],f:[o[a].f[0]+x,o[a].f[1],o[a].f[2]+z,...o[a].f.slice(3)]};for(const a of'lr')if(o[a]?.r==='m')r[a]={...o[a],v:[o[a].v[0]+x,o[a].v[1],o[a].v[2]+z]};return r};
const fr=(L,t0,{x=0,z=0,de=-9,a=9}={})=>L.filter(k=>k[0]>=de-1e-6&&k[0]<=a+1e-6).map(([t,o])=>[t0+t,dep_(o,x,z)]);
// miroir gauche-droite et rotation de lacet d’une suite d’images clés
const mn=(k,q)=>k.f?{f:[-k.f[0],k.f[1],k.f[2],k.f[3],-k.f[4],-k.f[5]],k:[-k.k[0],k.k[1],k.k[2]]}:{j:[-k.j[0],k.j[1],-k.j[2],k.j[3],k.j[4]]},mh=h=>({...h,v:[-h.v[0],h.v[1],h.v[2]],e:[-h.e[0],h.e[1],h.e[2]],t:[-h.t[0],h.t[1],h.t[2]],w:[h.w[0],h.w[1],-h.w[2],h.w[3],h.w[4]]});
const mirK=L=>L.map(([t,o])=>{const r={};if(o.p)r.p=[-o.p[0],o.p[1],o.p[2]];for(const c of['pr','sp','rg'])if(o[c])r[c]=[o[c][0],-(o[c][1]||0),-(o[c][2]||0)];if(o.L)r.R=mn(o.L);if(o.R)r.L=mn(o.R);if(o.l)r.r=mh(o.l);if(o.r)r.l=mh(o.r);return[t,r]});
const trie=L=>L.map((k,i)=>[k,i]).sort((a,b)=>a[0][0]-b[0][0]||a[1]-b[1]).map(k=>k[0]).reduce((r,k)=>{const d=r[r.length-1];if(d&&Math.abs(d[0]-k[0])<.004)Object.assign(d[1],k[1]);else r.push([k[0],{...k[1]}]);return r},[]);
// Sac long accroché en haut : B[0] et B[2] = balancement, B[1] = rotation. Il devient transparent quand il cache le geste.
OBJ.t1_sac=o=>{const g=new THREE.Group(),m=NOIR.clone(),b=BLANC.clone();m.transparent=b.transparent=true;const l=(o.l||1.2)/2,R=.165,H=2.75-o.y,sw=new THREE.Group();sw.position.set(o.x,2.75,o.z);
  const c=tour([[0,-l],[R-.04,-l],[R-.006,-l+.03],[R,-l+.09],[R,l-.09],[R-.006,l-.03],[R-.04,l],[0,l]],m);c.position.y=-H;sw.add(c);for(const y of[-.55,.55]){const t=mesh(new THREE.TorusGeometry(R,.007,8,48),b,0,-H+y*l,0);t.rotation.x=Math.PI/2;sw.add(t)}
  for(let a=0;a<4;a++){const t=a*Math.PI/2+.4,q=tige(.005,ACIER,8);q.relie(V(Math.cos(t)*.13,-H+l,Math.sin(t)*.13),V(0,-H+l+.38,0));sw.add(q)}const q=tige(.01,ACIER,10);q.relie(V(0,-H+l+.38,0),V(0,.6,0));sw.add(q);g.add(sw);
  g.userData.maj=(p,P,an)=>{sw.rotation.set(P.B[0]*D2R,P.B[1]*D2R,P.B[2]*D2R);const a=Math.atan2(o.x,o.z)/D2R,d=Math.abs(((an-a)%360+540)%360-180),v=.13+.87*ss(22,40,d);m.opacity=b.opacity=v;m.depthWrite=v>.99};return g};

// ---------- Garde de boxe, droitier ----------
const GL=H('t',[.07,-.07,.33],[.28,-1,.1],[-.35,.2,-.9]),GR=H('t',[-.085,-.075,.15],[-.35,-1,.0],[.3,.2,-.9]);
const garde={p:[0,.9,.05],pr:[6,-36,0],sp:[8,-6,0],rg:[7,0,0],L:S(.13,.40,-20),R:S(-.17,-.26,-48,22),l:GL,r:GR};

// balancement du sac : une impulsion [instant, avant-arrière, latérale, torsion] par coup, amortie
const chocs=(...L)=>t=>{let a=[0,0,0];for(const[t0,x,z,w]of L){const u=t-t0;if(u<=0)continue;const f=Math.exp(-1.7*u)*Math.sin(4.4*u);a=[a[0]+x*f,a[1]+w*f,a[2]+z*f]}return[...a,0,0,0]};
// ---------- Fragments de boxe : temps 0 = impact, pieds de départ en garde ----------
const JAB=[[-.18,{p:[0,.89,.06],pr:[6,-36,0],sp:[8,-6,0],L:S(.13,.42,-20,-3,.012),R:S(-.17,-.26,-48,24)}],
  [-.08,{p:[0,.888,.09],pr:[7,-40,0],sp:[8,-12,0],L:S(.13,.47,-20,-3,.012),l:H('m',[.05,1.49,.72],[.6,-.9,.1],[-.8,.1,-.5],{g:[2,6]})}],
  [0,{p:[0,.884,.12],pr:[8,-46,0],sp:[8,-18,0],L:S(.13,.49,-20),R:S(-.17,-.26,-46,30),l:H('m',[.01,1.5,1.12],[.8,-.6,0],[-1,0,0],{g:[6,12]})}],[.05,{p:[0,.884,.122]}],
  [.19,{p:[0,.887,.13],pr:[7,-40,0],sp:[8,-10,0],l:H('m',[.05,1.49,.74],[.6,-.9,.1],[-.8,.1,-.5],{g:[2,6]}),R:S(-.17,-.22,-48,26,.014)}],
  [.32,{p:[0,.89,.14],pr:[6,-36,0],sp:[8,-6,0],l:GL,R:S(-.17,-.17,-48,22)}]];
const CROSS=[[-.18,{p:[0,.875,.11],pr:[8,-12,0],sp:[8,-12,0],R:S(-.17,-.255,-26,36)}],
  [-.08,{p:[0,.87,.165],pr:[9,14,0],sp:[8,8,0],R:S(-.17,-.25,-8,45),r:H('m',[-.06,1.5,.76],[-.7,-.8,.1],[.8,.1,-.5],{g:[3,7]})}],
  [0,{p:[0,.868,.19],pr:[10,26,0],sp:[8,20,0],R:S(-.17,-.245,0,50),r:H('m',[-.01,1.5,1.185],[-.75,-.65,0],[1,0,0],{g:[6,12]})}],[.04,{p:[0,.868,.192]}],
  [.21,{p:[0,.875,.15],pr:[8,4,0],sp:[8,4,0],R:S(-.17,-.25,-20,38),r:H('m',[-.06,1.5,.72],[-.7,-.8,.1],[.8,.1,-.5],{g:[3,7]})}],
  [.46,{...garde,p:[0,.888,.07],pr:[6,-32,0]}]];
const HOOK=[[-.23,{p:[.02,.868,.10],pr:[8,-18,0],sp:[8,6,0],l:H('b',[.27,-.05,.27],[1,-.8,-.1],[-.5,.6,-.6]),R:S(-.17,-.26,-26,34)}],
  [-.10,{p:[.015,.872,.09],pr:[7,-36,0],sp:[7,2,0],L:S(.13,.40,-34,16),R:S(-.17,-.26,-40,24),r:GR,l:H('b',[.36,.11,.33],[1,.08,-.3],[-.3,.9,-.3],{g:[3,2]})}],
  [0,{p:[.01,.876,.07],pr:[6,-54,0],sp:[7,-9,0],L:S(.13,.40,-54,32),R:S(-.17,-.26,-52,14),l:H('b',[.39,.19,.34],[1,.38,-.2],[-.1,1,0],{g:[4,3]})}],
  [.08,{p:[.005,.878,.065],pr:[6,-61,0],sp:[7,-13,0],L:S(.13,.40,-60,34),l:H('b',[.34,.18,.38],[1,.3,-.1],[-.1,1,0],{g:[4,3]})}],
  [.32,{p:[0,.885,.055],pr:[6,-50,0],sp:[7,-10,0],L:S(.13,.40,-40,16),R:S(-.17,-.26,-50,18),l:H('b',[.2,.07,.33],[.7,-.8,0],[-.4,.6,-.6])}],[.62,garde]];
// chargement du crochet : le bras du cross revient en même temps que le corps
const charge=(L,z)=>L.map(([t,o],i)=>i?[t,o]:[t,{...o,r:H('m',[-.06,1.5,.75+z],[-.7,-.8,.1],[.8,.1,-.5],{g:[3,7]})}]);
// pas en arrière de z mètres pour revenir en garde : le pied arrière part en premier
const RECUL=z=>[[0,{...garde,p:[0,.892,.05+z],L:S(.13,.40+z,-20),R:S(-.17,-.26+z,-48,22)}],[.11,{p:[0,.888,.05+z*.72],R:S(-.17,-.26+z*.45,-48,24,.02)}],[.21,{p:[0,.886,.05+z*.42],R:S(-.17,-.26,-48,24),L:S(.13,.40+z,-20,9)}],[.32,{p:[0,.888,.05+z*.14],L:S(.13,.40+z*.5,-20,4,.018)}],[.42,garde]];
const B_=(t0,...x)=>[t0,...x];

{ // JAB, CROSS, CROCHET
  technique('enchainement-poings',{sexe:'m',nom:'Enchaînement jab, cross, crochet',objets:{},lent:.35,fort:['épaules','obliques','fessiers'],aide:['pectoraux','triceps','mollets','quadriceps'],cam:{c:[0,.97,.38],h:2.15,l:2.1,az:-56,el:8},debut:1.13,
   etapes:[[0,'Garde','Menton rentré, poids au milieu, les deux poings au visage.',0],[.42,'Jab','Petit pas du pied avant, le bras avant se tend droit devant.',.63],[.9,'Cross','Le jab revient pendant que la hanche arrière tourne. Le talon arrière pivote.',1.13],[1.3,'Crochet','Le poids revient, le coude avant monte à l’horizontale et tout le corps tourne.',1.6],[1.95,'Retour','Ramène la main au visage et recule d’un petit pas.',2.35]],
   K:trie([[0,garde],[.25,{p:[0,.892,.045]}],...fr(JAB,.63),...fr(CROSS,1.13,{z:.09,a:.05}),...charge(fr(HOOK,1.6,{z:.09}),.09),...fr(RECUL(.09),2.24),[2.95,garde]])});
}
{ // JAB DOUBLÉ
  const mi=z=>H('m',[.05,1.5,.90+z],[.65,-.85,.1],[-.85,.1,-.4],{g:[3,8]});
  technique('jab-double',{sexe:'f',nom:'Jab doublé',objets:{},lent:.35,fort:['épaules','triceps'],aide:['pectoraux','obliques','mollets'],cam:{c:[0,.86,.42],h:1.95,l:2.0,az:-58,el:7},debut:.62,
   etapes:[[0,'Garde','Poids au milieu, main arrière au menton.',0],[.42,'Premier jab','Petit pas, le bras se tend sans élan. Il cache le second.',.63],[.76,'Second jab','Le poing revient à moitié et repart aussitôt, avec un deuxième petit pas.',1.0],[1.12,'Retour','Le poing revient au visage, puis recule en gardant les appuis.',1.5]],
   K:trie([[0,garde],[.25,{p:[0,.892,.045]}],...fr(JAB,.63,{a:.05}),
    [.80,{p:[0,.888,.14],pr:[7,-41,0],sp:[8,-13,0],l:mi(0),L:S(.13,.495,-20,-3,.012),R:S(-.17,-.22,-48,26,.014)}],[.89,{p:[0,.886,.18],pr:[7,-43,0],sp:[8,-15,0],L:S(.13,.545,-20,-3,.012),R:S(-.17,-.17,-48,24)}],
    ...fr(JAB,1.0,{z:.09,de:0}),...fr(RECUL(.18),1.62),[2.4,garde]])});
}
{ // CROCHET AU FOIE
  const f=(x,z)=>H('m',[x,1.0,z],[1,-.55,-.25],[-.25,.95,0],{g:[2,6]});
  technique('coup-au-corps',{sexe:'m',nom:'Crochet au foie',objets:{t1_sac:{x:-.10,y:1.15,z:.755,l:1.4}},lent:.35,fort:['obliques','quadriceps','fessiers'],aide:['épaules','biceps','pectoraux','mollets'],cam:{c:[0,.95,.3],h:2.15,l:2.1,az:58,el:10},debut:.88,
   B:chocs([.86,-3.5,-3,14]),
   etapes:[[0,'Garde','À distance courte, coudes contre les côtes.',0],[.3,'Descente','Plie les jambes, dos droit. Le poids passe sur la jambe avant.',.6],[.74,'Impact','Pousse dans la jambe avant et tourne la hanche. Le poing remonte sous les côtes, coude plié.',.87],[1.05,'Retour','La main remonte au visage, les jambes se déplient.',1.3]],
   K:[[0,garde],[.22,{p:[0,.885,.06]}],
    [.6,{p:[.035,.80,.12],pr:[10,-20,-2],sp:[9,8,-3],l:H('b',[.25,-.23,.22],[.7,-1,-.5],[-.5,.8,-.4])}],
    [.75,{p:[.03,.805,.11],pr:[9,-34,0],sp:[8,2,-2],L:S(.13,.40,-34,14),R:S(-.17,-.26,-50,18),l:H('b',[.34,-.24,.30],[1,-.7,-.5],[-.3,.9,-.2],{g:[0,2]})}],
    [.86,{p:[.02,.83,.10],pr:[7,-50,0],sp:[7,-9,0],L:S(.13,.40,-54,30),R:S(-.17,-.26,-52,14),l:f(.105,.735)}],
    [.93,{p:[.018,.832,.098],pr:[7,-54,0],sp:[7,-11,0],l:f(.065,.735)}],
    [1.12,{p:[.01,.85,.07],pr:[7,-50,0],sp:[7,-9,0],L:S(.13,.40,-40,14),l:H('b',[.22,-.10,.32],[.7,-.9,-.2],[-.4,.8,-.4])}],
    [1.42,garde],[1.9,{p:[0,.893,.05]}],[2.3,garde]]});
}
{ // ROUND AU SAC
  const lh=(x,z)=>H('m',[x,1.5,z],[1,.12,-.45],[-.1,1,0],{g:[4,8]}),h1=H('m',[-.06,1.5,.72],[-.7,-.8,.1],[.8,.1,-.5],{g:[3,7]});
  technique('round-au-sac',{sexe:'f',nom:'Travail au sac : jab, cross, crochet, sortie',objets:{t1_sac:{x:0,y:1.13,z:1.09,l:1.3}},lent:.4,fort:['épaules','obliques','fessiers'],aide:['pectoraux','triceps','mollets','quadriceps'],cam:{c:[0,.95,.38],h:2.15,l:2.4,az:-64,el:7},debut:.63,
   B:chocs([.63,-3.5,0,0],[1.13,-6,0,0],[1.75,-1.5,-4,14]),
   etapes:[[0,'Distance','Reste à une longueur de bras du sac, garde haute.',0],[.42,'Jab','Entre avec un petit pas et touche le sac bras tendu.',.63],[.92,'Cross','La hanche arrière tourne, le poing touche au même endroit.',1.13],[1.32,'Crochet','Avance le pied d’appui et frappe le côté du sac, coude plié.',1.75],[2.12,'Sortie','Recule hors de portée, la garde reste haute.',2.72]],
   K:trie([[0,{...garde}],[.25,{p:[0,.892,.045]}],...fr(JAB,.63),...fr(CROSS,1.13,{z:-.045,a:.05}).map(([t,o])=>[t,{...o,...(t<1.1?{p:[0,.873,.135]}:{}),...(o.R?{R:{...o.R,f:[-.17,o.R.f[1],o.R.f[2]+.09,...o.R.f.slice(3)]}}:{})}]),
    [1.31,{p:[0,.88,.20],pr:[8,12,0],r:h1,L:S(.13,.58,-20,-4,.018)}],[1.40,{p:[0,.876,.28],L:S(.13,.71,-20),R:S(-.17,-.16,-14,42,.016)}],...fr(HOOK,1.75,{z:.31}).map(([t,o])=>[t,t<1.53?{...o,R:S(-.17,-.03,-24,34,.016)}:Math.abs(t-1.75)<.001?{...o,l:lh(.165,1.05)}:Math.abs(t-1.83)<.001?{...o,pr:[6,-58,0],l:lh(.12,1.045)}:o]),...fr(RECUL(.31),2.41).map(([t,o])=>[2.41+(t-2.41)*1.5,o]),[3.35,garde]])});
}
// ---------- Boxe à deux et accessoires ----------
{ // ESQUIVE ET CONTRE : la partenaire lance un jab, il sort la tête à droite et répond du bras arrière
  const re=(t,o)=>[t,o],jh=(z,o)=>H('m',[.0,1.60,z],[.75,-.65,0],[-1,0,0],{g:[6,12],...o});
  technique('esquive-contre',{sexe:'m',nom:'Esquive et contre du bras arrière',objets:{},lent:.35,fort:['obliques','fessiers','épaules'],aide:['quadriceps','pectoraux','triceps','mollets'],cam:{c:[0,.92,.62],h:2.2,l:2.55,az:-62,el:10},debut:1.24,
   duo:{sexe:'f',d:1.36,K:trie([[0,garde],[.3,{p:[0,.892,.045]}],...fr(JAB,.72,{a:.05}).map(([t,o])=>[t,Math.abs(t-.72)<.001?{...o,l:jh(1.12)}:o]),
     [.95,{p:[0,.89,.06],pr:[2,-40,0],sp:[4,-10,0],rg:[2,0,0],l:H('m',[.06,1.52,.66],[.6,-.9,.1],[-.8,.1,-.5],{g:[2,6]}),L:S(.13,.49,-20)}],[1.10,{p:[0,.89,-.02],pr:[-3,-37,0],sp:[1,-6,0],rg:[-3,0,0],l:GL,L:S(.13,.44,-20,4,.016)}],[1.22,{p:[0,.892,-.04],pr:[-5,-36,0],rg:[-5,0,0],L:S(.13,.40,-20)}],[1.3,{}],[1.75,garde],[2.3,{p:[0,.893,.045]}],[2.6,garde]])},
   etapes:[[0,'Garde','Les yeux restent sur l’autre, menton rentré.',0],[.45,'Esquive','Son jab part. Plie un peu les jambes et sors la tête de quelques centimètres à droite.',.72],[.95,'Contre','La jambe arrière est chargée : tourne la hanche et réponds aussitôt.',1.24],[1.35,'Retour','La main revient au visage, reprends ta garde.',1.75]],
   K:[[0,garde],[.42,{p:[0,.89,.05]}],
    [.70,{p:[-.075,.845,.055],pr:[9,-28,7],sp:[10,0,8],rg:[7,0,6],L:S(.13,.40,-18),R:S(-.17,-.26,-46,18)}],
    [.84,{p:[-.078,.842,.055]}],
    [1.02,{p:[-.06,.85,.09],pr:[8,-10,4],sp:[9,-6,6],rg:[7,0,4],R:S(-.17,-.255,-26,34)}],
    [1.14,{p:[-.035,.86,.13],pr:[9,12,1],sp:[8,10,3],R:S(-.17,-.25,-8,44),r:H('m',[-.10,1.49,.66],[-.7,-.8,.1],[.8,.1,-.5],{g:[3,7]})}],
    [1.24,{p:[-.025,.86,.145],pr:[10,24,0],sp:[8,18,2],rg:[7,0,2],R:S(-.17,-.245,0,50),r:H('m',[-.02,1.53,1.02],[-.75,-.65,0],[1,0,0],{g:[6,12]})}],[1.29,{p:[-.025,.86,.146]}],
    [1.48,{p:[-.02,.872,.12],pr:[8,2,0],sp:[8,2,0],rg:[7,0,0],R:S(-.17,-.25,-22,36),r:H('m',[-.08,1.5,.68],[-.7,-.8,.1],[.8,.1,-.5],{g:[3,7]})}],[1.75,garde],[2.2,{p:[0,.893,.045]}],[2.6,garde]]});
}
{ // PARADE : petite tape de la main arrière sur le jab, puis jab
  const jh=(x,y,z)=>H('m',[x,y,z],[.75,-.65,0],[-1,0,0],{g:[6,12]}),pa=(x,y,z)=>H('m',[x,y,z],[-.6,-1,0],[0,.35,-1],{c:.12,w:[4,0,0,0,1]});
  technique('parade-boxe',{sexe:'f',nom:'Parade du jab et réponse',objets:{},lent:.35,fort:['épaules','avant-bras'],aide:['triceps','pectoraux','obliques'],cam:{c:[0,.9,.62],h:2.2,l:2.6,az:-52,el:12},debut:.7,
   duo:{sexe:'m',d:1.40,K:trie([[0,garde],[.3,{p:[0,.892,.045]}],...fr(JAB,.70,{a:.0}).map(([t,o])=>[t,Math.abs(t-.70)<.001?{...o,l:jh(-.03,1.42,1.06)}:o]),[.80,{l:jh(-.13,1.36,1.0)}],
     [.98,{p:[0,.887,.09],pr:[6,-40,0],sp:[7,-10,0],l:H('m',[.0,1.44,.62],[.6,-.9,.1],[-.8,.1,-.5],{g:[2,6]}),L:S(.13,.49,-20)}],[1.12,{p:[0,.89,.02],pr:[1,-37,0],sp:[3,-6,0],rg:[1,0,0],l:GL,L:S(.13,.44,-20,4,.016)}],[1.24,{p:[0,.892,-.03],pr:[-4,-36,0],rg:[-4,0,0],L:S(.13,.40,-20)}],[1.35,{}],[1.8,garde],[2.3,{p:[0,.893,.045]}],[2.6,garde]])},
   etapes:[[0,'Garde','Regard sur l’autre, main arrière près du menton.',0],[.42,'Parade','Petite tape de la paume, juste devant ton visage. Le coude reste bas.',.70],[1.0,'Réponse','Le bras avant part aussitôt en jab.',1.28],[1.5,'Retour','Les deux mains reviennent au visage.',1.8]],
   K:trie([[0,garde],[.42,{p:[0,.89,.05]}],[.58,{p:[0,.888,.05],r:pa(-.10,1.60,.36)}],[.70,{p:[0,.886,.055],pr:[6,-32,0],sp:[8,-2,0],r:pa(-.045,1.585,.425)}],[.80,{r:pa(.05,1.53,.425),pr:[6,-30,0]}],[.95,{r:pa(-.02,1.55,.33)}],[1.10,{r:GR}],
    ...fr(JAB,1.28,{z:-.045}).map(([t,o])=>{const q={...o};delete q.R;if(q.L)delete q.L;return[t,q]}),[1.65,garde],[2.2,{p:[0,.893,.045]}],[2.6,garde]])});
}
{ // PAS DE CÔTÉ ET ANGLE
  const Y=-42,c=c_(Y),s=s_(Y),O=[.74,.24],ro=([x,z])=>[x*c+z*s+O[0],-x*s+z*c+O[1]],A=(x,z,ya,ta=0,y=0)=>{const q=ro([x,z]);return S(q[0],q[1],ya+Y,ta,y)},P0=ro([0,.05]);
  const fin={p:[P0[0],.9,P0[1]],pr:[6,-36+Y,0],rg:[7,Y,0],L:A(.13,.40,-20),R:A(-.17,-.26,-48,22)};
  technique('pas-de-cote',{sexe:'f',nom:'Pas de côté et angle',objets:{},lent:.45,fort:['mollets','quadriceps','fessiers'],aide:['obliques','adducteurs'],cam:{c:[.2,.84,.55],h:2.5,l:2.5,az:-120,el:28},debut:1.15,
   duo:{sexe:'m',d:1.42,K:[[0,garde],[.6,{p:[0,.888,.045]}],[1.2,{p:[0,.9,.05]}],[1.8,{p:[0,.888,.045]}],[2.5,garde],[3.1,{}]]},
   etapes:[[0,'Face à face','Tu es dans l’axe des coups de l’autre.',0],[.35,'Pas de côté','Le pied avant sort en premier, vers l’extérieur.',.62],[.7,'Pivot','Tourne sur le pied avant, le pied arrière passe derrière toi.',.92],[1.1,'Angle','Tu es face à son flanc, garde haute, prête à frapper.',1.4],[1.75,'Retour','Refais le chemin à l’envers.',2.15]],
   K:[[0,garde],[.3,{p:[.0,.885,.05]}],
    [.46,{p:[.14,.885,.10],L:S(.30,.52,-24,-4,.03),R:S(-.17,-.26,-50,32),pr:[6,-38,0]}],
    [.62,{p:[.31,.872,.16],pr:[6,-46,0],rg:[7,-14,0],L:A(.13,.40,18),R:S(-.17,-.26,-56,46)}],
    [.78,{p:[.49,.88,.235],pr:[6,-60,0],rg:[7,-28,0],L:A(.13,.40,2,8),R:S(.27,-.26,-66,30,.03)}],
    [.95,{p:[.66,.885,.27],pr:[6,-73,0],rg:[7,-38,0],L:A(.13,.40,-14,6),R:S(.62,-.13,-82,24,.012)}],
    [1.1,{...fin,p:[P0[0],.886,P0[1]]}],[1.35,fin],[1.7,{p:[P0[0],.888,P0[1]]}],
    [1.86,{p:[.62,.884,.24],pr:[6,-72,0],rg:[7,-34,0],R:S(.48,-.22,-76,26,.03),L:A(.13,.40,-16,6)}],
    [2.04,{p:[.46,.88,.18],pr:[6,-56,0],rg:[7,-20,0],R:S(-.02,-.29,-60,32,.02),L:A(.13,.40,-2,8)}],
    [2.16,{p:[.30,.88,.13],pr:[6,-46,0],rg:[7,-10,0],R:S(-.17,-.26,-52,30),L:A(.13,.40,10,12)}],
    [2.34,{p:[.12,.885,.08],pr:[6,-38,0],rg:[7,-3,0],L:S(.32,.50,-22,4,.028),R:S(-.17,-.26,-48,24)}],
    [2.5,{...garde,p:[.02,.888,.05]}],[2.7,garde],[3.1,{}]]});
}
// Double attache : balle tenue par deux élastiques, plafond et sol. B[0..2] = écart de la balle
OBJ.t1_double=o=>{const g=new THREE.Group(),b=mesh(new THREE.SphereGeometry(o.r||.105,40,28),NOIR);b.scale.set(1,1.12,1);const c=mesh(new THREE.TorusGeometry((o.r||.105)*1.003,.004,8,48),BLANC);c.rotation.x=Math.PI/2;b.add(c);const h=tige(.006,BLEU,10),q=tige(.006,BLEU,10);g.add(b,h,q,mesh(new THREE.CylinderGeometry(.05,.05,.02,24),ACIER,o.x||0,.01,o.z),mesh(new THREE.CylinderGeometry(.05,.05,.02,24),ACIER,o.x||0,2.59,o.z));
  g.userData.maj=(p,P)=>{const m=V((o.x||0)+P.B[0],o.y+P.B[1],o.z+P.B[2]);b.position.copy(m);h.relie(V(o.x||0,2.58,o.z),m.clone().add(V(0,.1,0)));q.relie(V(o.x||0,.02,o.z),m.clone().add(V(0,-.1,0)))};return g};
{ // DOUBLE ATTACHE
  const t1=.63,t2=1.50,w=2*Math.PI/(t2-t1),f=(u,a)=>u<=0?0:a*Math.exp(-1.1*u)*Math.sin(w*u);
  technique('double-attache',{sexe:'m',nom:'Balle à double attache',objets:{t1_double:{y:1.53,z:1.185}},lent:.4,fort:['épaules','obliques'],aide:['triceps','quadriceps','pectoraux','mollets'],cam:{c:[0,1.22,.5],h:2.75,l:2.2,az:-60,el:5},debut:.63,
   B:t=>{const z=f(t-t1,.30)*(t<t2?1:0)+f(t-t2,.32)*(1-ss(2.5,3.05,t));return[0,0,z,0,0,0]},
   etapes:[[0,'Garde','La balle est à hauteur de visage, à une longueur de bras.',0],[.42,'Touche','Jab au centre de la balle, sans forcer.',.63],[.95,'Esquive','La balle revient vers toi : sors la tête de peu, les yeux restent dessus.',1.18],[1.35,'Reprise','Frappe du bras arrière quand la balle repart.',1.5],[1.7,'Retour','Reprends ta garde et recommence.',2.1]],
   K:trie([[0,garde],[.25,{p:[0,.892,.045]}],...fr(JAB,t1,{a:.19}).map(([t,o])=>{const q={...o};if(t>.7)delete q.R;return[t,q]}),
    [1.0,{p:[-.03,.875,.10],pr:[7,-34,3],sp:[8,-4,3],rg:[7,0,3],l:GL,R:S(-.17,-.26,-48,20)}],[1.17,{p:[-.075,.85,.08],pr:[9,-28,7],sp:[10,0,8],rg:[7,0,6]}],[1.25,{p:[-.075,.85,.085]}],
    ...fr(CROSS,t2,{z:-.155,a:.05}).map(([t,o])=>[t,o.R?{...o,R:{...o.R,f:[o.R.f[0],0,o.R.f[2]+.155,...o.R.f.slice(3)]}}:o]).map(([t,o])=>[t,t<1.35?{...o,p:[-.05,.858,.10],pr:[8,-10,4],sp:[9,-6,5],rg:[7,0,4]}:t<1.45?{...o,p:[-.025,.862,.14],pr:[9,12,2],sp:[8,8,2],rg:[7,0,2]}:t<1.51?{...o,p:[-.01,.866,.14],rg:[7,0,0]}:{...o,p:[-.01,.866,.142]}]),
    [1.72,{p:[0,.875,.14],pr:[8,4,0],sp:[8,4,0],R:S(-.17,-.25,-20,38),r:H('m',[-.06,1.5,.72],[-.7,-.8,.1],[.8,.1,-.5],{g:[3,7]})}],[1.95,{...garde,p:[0,.888,.13],L:S(.13,.49,-20)}],[2.2,{p:[0,.89,.10],L:S(.13,.49,-20,8)}],[2.35,{p:[0,.89,.06],L:S(.13,.44,-20,4,.015)}],[2.5,garde],[3.1,{}]])});
}
// Poire de vitesse : plateau, crochet et poire. B[0] = angle de la poire (+ = loin du boxeur)
OBJ.t1_poire=o=>{const g=new THREE.Group(),y=o.y,z=o.z,pl=cyl(.33,.04,NOIR,'y',56);pl.position.set(0,y+.05,z);g.add(pl);g.add(post(0,0,y+.42,z+.62,NOIR,.08),mesh(new THREE.BoxGeometry(.6,.03,.4),NOIR,0,.015,z+.62));for(const s of[-1,1]){const t=tige(.016,GRIS);t.relie(V(s*.26,y+.08,z),V(s*.03,y+.34,z+.62));const q=tige(.016,GRIS);q.relie(V(s*.26,y+.06,z+.1),V(s*.03,y-.0,z+.62));g.add(t,q)}
  const s=new THREE.Group();s.position.set(0,y+.02,z);const b=tour([[0,-.335],[.03,-.332],[.062,-.315],[.085,-.28],[.092,-.24],[.083,-.195],[.06,-.14],[.036,-.09],[.022,-.05],[.018,-.02],[0,-.015]],BLEU);s.add(b);g.add(s);g.userData.maj=(p,P)=>{s.rotation.x=-P.B[0]*D2R};return g};
{ // POIRE DE VITESSE
  const P=.5,b0=[-.10,1.60,.40],G=.62,Z=.615,y0=1.88,an=u=>{u=((u%1)+1)%1*360;const x=u<72?-20+u:u<176?52-(u-72):u<280?-52+(u-176):52-(u-280)*.9;return x};
  const m=(s,x,y,z)=>H('m',[s*x,y,z],[s*1,-.35,-.15],[-s*.9,.45,0],{g:[4,4]});
  // cercle d’une main : contact, suivi, descente, retour bas, remontée
  const ce=(s,t0)=>[[0,.03,1.60,.40],[.07,.035,1.585,.435],[.2,.09,1.50,.40],[.38,.13,1.45,.32],[.6,.13,1.48,.27],[.8,.08,1.56,.30],[.92,.045,1.60,.345]].map(([u,x,y,z])=>[t0+u*2*P,m(s,x,y,z)]);
  const D=2*P,tL=ce(1,0),tR=ce(-1,P),K={};const at=(L,t)=>{const q=[];for(const k of[-1,0,1])for(const[a,h]of L)q.push([a+k*D,h]);let i=0;while(q[i+1][0]<=t+1e-9)i++;const u=(t-q[i][0])/(q[i+1][0]-q[i][0]);return{...q[i][1],v:mx(q[i][1].v,q[i+1][1].v,u)}};
  const TT=[0,.07,.2,.38,.5,.57,.7,.88].map(x=>x*1);
  technique('poire-de-vitesse',{sexe:'m',boucle:1,nom:'Poire de vitesse',objets:{t1_poire:{y:y0,z:Z}},lent:.45,fort:['épaules'],aide:['trapèzes','avant-bras','biceps','triceps'],cam:{c:[0,1.12,.28],h:2.5,l:1.9,az:-62,el:6},debut:0,
   B:t=>[an(t/P),0,0,0,0,0],
   etapes:[[0,'Frappe','Touche la poire de face, avec le bas du poing, sans la pousser.',.03],[.12,'Trois rebonds','Elle touche le plateau devant, derrière, puis encore devant.',.25],[.5,'Autre main','Coudes hauts, chaque poing dessine un petit cercle. Garde le même rythme.',.53]],
   K:[...new Set([0,.07,.14,.2,.29,.38,.44,.5,.57,.64,.7,.79,.88,.94,1])].map(t=>{const k=Math.sin(t*2*Math.PI);return[t,{p:[0,.955,.0],pr:[2,-8+4*k*0,0],sp:[3,0,0],rg:[-6,0,0],L:S(.15,.16,6),R:S(-.16,-.06,-20,6),l:at(tL,t),r:at(tR,t)}]})});
}
// ---------- Pieds-poings, muay-thaï, savate ----------
const TL=H('t',[.09,-.04,.34],[.35,-1,.1],[-.35,.2,-.9]),TR=H('t',[-.10,-.045,.17],[-.45,-1,.0],[.3,.2,-.9]);
const thai={p:[0,.93,.0],pr:[4,-28,0],sp:[7,-5,0],rg:[5,0,0],L:S(.13,.27,-10,3),R:S(-.15,-.24,-40,14),l:TL,r:TR};
const RB=H('b',[-.35,-.43,-.10],[-.7,0,-1],[.1,-.1,1],{c:.8}),RM=H('b',[-.32,-.22,.18],[-1,-.6,-.3],[.6,.8,0],{c:.9});
// coup de pied circulaire de la jambe arrière droite, impact au temps 0
const CIRC=v=>[[-.49,{p:[.05,.915,.06],pr:[4,-26,0],L:S(.20,.33,18,-6,.022)}],
   [-.36,{p:[.14,v.y0,.19],pr:[5,-10,0],sp:[6,-6,0],L:S(.26,.37,44),R:S(-.15,-.23,-18,42)}],
   [-.25,{p:[.18,v.y0+.01,.26],pr:[v.pi*.4,16,v.ro*.25],sp:[5,-10,0],L:S(.26,.37,58,6),R:S(-.145,-.205,4,64,.02),r:RM}],
   [-.15,{p:[.2,v.y*.5+v.y0*.5,v.z*.6+.12],pr:[v.pi*.8,45,v.ro*.7],sp:[4,-14,v.sl*.6],L:S(.26,.37,82,v.ta*.6),R:J(...v.ch)}],
   [0,{p:[v.x,v.y,v.z],pr:[v.pi,v.ya,v.ro],sp:[4,-20,v.sl],L:S(.26,.37,v.ap,v.ta),R:J(...v.im),r:RB}],[.05,{p:[v.x,v.y,v.z]}],
   [.19,{p:[.19,v.y*.5+v.y0*.5,v.z*.6+.11],pr:[v.pi*.7,42,v.ro*.6],sp:[5,-12,v.sl*.5],L:S(.26,.37,80,v.ta*.5),R:J(...v.ch),r:RM}],
   [.38,{p:[.15,.92,.17],pr:[4,4,0],sp:[6,-6,0],L:S(.26,.37,46),R:S(-.13,-.14,-10,40),r:TR}],
   [.56,{p:[.07,.92,.05],pr:[4,-18,0],L:S(.2,.33,16,4,.02),R:S(-.14,-.2,-28,26)}]];
const LOW={y0:.88,y:.875,x:.205,z:.27,pi:9,ya:70,ro:-3,sl:2,ap:92,ta:14,ch:[-42,-38,62,72,35],im:[4,-31,104,10,42]},MID={y0:.92,y:.955,x:.235,z:.355,pi:-6,ya:66,ro:-26,sl:-6,ap:104,ta:20,ch:[-40,-14,62,82,35],im:[3,15,88,12,42]};
{ // POINGS PUIS LOW KICK
  const z=.12,k0=2.42;
  technique('enchainement-pieds-poings',{sexe:'f',nom:'Enchaînement poings puis low kick',objets:{},lent:.35,fort:['fessiers','obliques','épaules'],aide:['quadriceps','pectoraux','triceps','mollets','abdos'],cam:{c:[.05,.88,.42],h:2.0,l:2.1,az:-58,el:8},debut:2.42,
   etapes:[[0,'Garde','Poids au milieu, mains hautes.',0],[.42,'Jab, cross','Les deux directs partent l’un après l’autre, la hanche tourne.',1.13],[1.25,'Crochet avant','Il ramène ton poids à gauche et charge la hanche droite.',1.6],[1.85,'Low kick','La jambe opposée au dernier poing part toute seule : tibia à hauteur de cuisse.',2.42],[2.62,'Retour','Repose le pied derrière et retrouve la garde.',2.95]],
   K:trie([[0,garde],[.25,{p:[0,.892,.045]}],...fr(JAB,.63),...fr(CROSS,1.13,{z:.09,a:.05}),...charge(fr(HOOK,1.60,{z:.09,a:.08}),.09),
     [1.82,{l:H('b',[.2,.07,.33],[.7,-.8,0],[-.4,.6,-.6])}],...fr(CIRC(LOW),k0,{z}).map(([t,o])=>t<k0-.35?[t+.01,{...o,l:GL,rg:[6,0,0]}]:[t,o.r===TR?{...o,r:GR}:o]),
     [k0+.38,{p:[.13,.905,.27],R:S(-.13,-.02,-14,38)}],[k0+.56,{p:[.07,.895,.16],pr:[6,-24,0],L:S(.18,.44,8,4,.018),R:S(-.15,-.10,-34,26)}],[k0+.70,{p:[.01,.892,.10],pr:[6,-34,0],sp:[8,-6,0],L:S(.13,.42,-18),R:S(-.16,-.19,-46,24,.016)}],[k0+.84,garde],[3.6,{}]])});
}
{ // LOW KICK INTÉRIEUR DE LA JAMBE AVANT
  const gd={...thai,p:[0,.92,.0],pr:[5,-34,0],L:S(.13,.30,-14,5),R:S(-.16,-.24,-46,18)},im={p:[-.215,.915,-.045],pr:[-3,-66,5],sp:[8,8,3]};
  technique('low-kick-interieur',{sexe:'m',nom:'Low kick intérieur de la jambe avant',objets:{},lent:.35,fort:['fléchisseurs','quadriceps','adducteurs'],aide:['fessiers','obliques','abdos','mollets'],cam:{c:[.0,.9,.45],h:2.1,l:2.3,az:64,el:10},debut:.86,
   duo:{sexe:'f',d:1.02,K:[[0,garde],[.4,{p:[0,.892,.045]}],[.86,{p:[0,.9,.05]}],[.95,{p:[-.012,.893,.045],pr:[8,-37,0],L:S(.145,.40,-23,6)}],[1.3,garde],[2.0,{p:[0,.893,.045]}],[2.5,garde]]},
   etapes:[[0,'Garde','Son pied avant est devant, l’intérieur de sa cuisse est ouvert.',0],[.35,'Appui','Le poids passe sur la jambe arrière, qui sort un peu sur le côté.',.58],[.74,'Impact','La jambe avant fouette vers l’intérieur. Frappe avec le bas du tibia, mains hautes.',.86],[1.02,'Retour','Ramène la jambe et repose-la devant.',1.3]],
   K:[[0,gd],[.3,{p:[-.02,.912,-.01]}],[.45,{p:[-.09,.908,-.05],pr:[5,-42,0],R:S(-.24,-.18,-60,8,.018),L:S(.13,.30,-20,22)}],
    [.58,{p:[-.17,.91,-.055],pr:[3,-48,2],sp:[8,0,1],R:S(-.29,-.13,-72,3),L:S(.135,.27,-24,48,.01)}],
    [.72,{p:[-.205,.915,-.05],pr:[0,-54,4],R:S(-.29,-.13,-84,4),L:J(30,-26,-48,74,30)}],
    [.86,{...im,R:S(-.29,-.13,-100,6),L:J(9.5,-22,-92,14,40),l:H('t',[.16,-.09,.30],[.7,-1,.25],[-.35,.2,-.9])}],[.90,{}],
    [1.05,{p:[-.195,.915,-.05],pr:[1,-54,4],R:S(-.29,-.13,-86,4),L:J(28,-28,-44,72,30),l:TL}],
    [1.22,{p:[-.15,.91,-.05],pr:[4,-46,1],sp:[7,-3,0],R:S(-.29,-.13,-68,4),L:S(.12,.26,-16,24,.03)}],[1.34,{p:[-.10,.91,-.03],L:S(.13,.30,-14,8)}],[1.5,{p:[-.04,.915,-.01],R:S(-.22,-.19,-54,14,.018)}],[1.66,gd],[2.1,{p:[0,.913,0]}],[2.5,gd]]});
}
{ // GENOU SAUTÉ
  const z0=.62,zf=.42,t0=.98,T=.40,h=9.81*T*T/8,y0=.985,vol=u=>[.06-.02*u,y0+4*h*u*(1-u),z0+zf*u],z1=1.02;
  const Lv=J(-2,-97,4,22,45),Rv=J(-2,30,-4,130,45);
  technique('genou-saute',{sexe:'m',nom:'Genou sauté',objets:{},lent:.35,fort:['fléchisseurs','quadriceps','mollets'],aide:['fessiers','abdos','ischios'],cam:{c:[0,1.12,.25],h:2.5,l:2.0,az:-68,el:6,suit:[0,1.0,0],fs:[0,.15,.75]},debut:1.18,
   etapes:[[0,'Garde','Mains hautes, regard devant.',0],[.35,'Appel','Un grand pas du pied gauche, genou souple.',.72],[.86,'Impulsion','Pousse à fond sur la jambe gauche, le genou droit monte dans l’axe.',.97],[1.08,'Impact','Le genou est au plus haut en l’air, hanche en avant, talon contre la fesse.',1.18],[1.38,'Réception','Retombe sur le pied gauche en souplesse, garde haute.',1.46],[1.75,'Retour','Repose le pied droit derrière et recule en garde.',2.4]],
   K:trie([[0,thai],[.28,{p:[0,.92,.02]}],[.42,{p:[.02,.905,.14],pr:[7,-24,0],R:S(-.15,-.24,-34,32),L:S(.12,.40,-8,-6,.05)}],
    [.56,{p:[.03,.885,.32],pr:[9,-18,0],R:S(-.15,-.24,-22,52),L:S(.09,.62,-2,-10,.03)}],
    [.68,{p:[.05,.858,.47],pr:[8,-10,0],sp:[8,-2,0],L:S(.08,.68,2),R:S(-.13,-.10,-14,58,.10)}],
    [.82,{p:[.06,.885,.55],pr:[3,-2,0],sp:[6,0,0],L:S(.08,.68,4,14),R:J(-6,-62,0,84,40)}],
    [t0,{p:vol(0),pr:[-4,6,0],sp:[6,2,0],rg:[4,0,0],L:S(.08,.68,8,52),R:J(-4,6,0,122,45),r:RM}],
    ...[.12,.25].map(u=>[t0+u*T,{p:vol(u),...(u>.2?{L:J(0,-104,4,24,45),R:J(-2,24,-2,130,45)}:{})}]),
    [t0+.5*T,{p:vol(.5),pr:[-14,14,0],sp:[9,4,0],L:Lv,R:Rv,r:RB}],
    [t0+.75*T,{p:vol(.75),pr:[-8,10,0],sp:[8,2,0],L:J(-2,-92,2,18,30),R:J(-4,12,0,120,40)}],
    [t0+.9*T,{p:vol(.9)}],
    [t0+T,{p:vol(1),pr:[0,4,0],sp:[7,0,0],L:S(.07,z1+.04,4,26),R:J(-6,-22,0,104,35),r:RM}],
    [1.44,{p:[.045,.93,1.045],pr:[5,-2,0],L:S(.07,z1+.04,3,3)}],[1.54,{p:[.045,.888,1.05],pr:[8,-8,0],sp:[9,-2,0],R:J(-10,-56,0,82,30),r:H('b',[-.22,-.06,.24],[-.8,-1,-.2],[.4,.5,-.6])}],
    [1.70,{r:TR,p:[.03,.90,1.0],pr:[6,-16,0],L:S(.07,z1+.04,-2),R:S(-.13,.74,-22,40,.04)}],[1.84,{p:[.01,.912,.92],pr:[5,-24,0],R:S(-.15,.55,-36,28)}],[2.0,{p:[0,.92,.82],...{L:S(.10,z1+.04,-8,3)}}],
    [2.12,{p:[0,.917,.70],R:S(-.15,.32,-38,26,.03),L:S(.10,z1+.04,-8,12)}],[2.26,{p:[0,.913,.52],R:S(-.15,.06,-40,22),L:S(.115,.85,-9,8,.035)}],[2.40,{p:[0,.917,.40],L:S(.13,.60,-10,2),R:S(-.15,.06,-40,16)}],
    [2.54,{p:[0,.915,.27],R:S(-.15,-.10,-40,20,.03),L:S(.13,.60,-10,8)}],[2.68,{p:[0,.913,.13],R:S(-.15,-.24,-40,18),L:S(.13,.44,-10,5,.03)}],[2.82,{...thai,p:[0,.92,.03]}],[3.0,thai],[3.35,{}]])});
}
{ // COUDE RETOURNÉ
  const bk=H('b',[-.03,.02,.20],[-.85,.22,-.45],[.1,1,-.1],{c:.9,g:[8,-10]}),pre=H('b',[-.03,-.02,.22],[-1,-.1,.1],[.1,1,-.2],{c:.95});
  technique('coude-retourne',{sexe:'m',nom:'Coude retourné',objets:{},lent:.35,fort:['obliques','épaules','fessiers'],aide:['trapèzes','dorsaux','mollets','quadriceps'],cam:{c:[.05,.98,.28],h:2.15,l:1.9,az:88,el:9},debut:.86,
   etapes:[[0,'Garde','Garde haute, regard sur la cible.',0],[.32,'Pas croisé','Le pied avant se place en travers, vers l’extérieur.',.5],[.55,'Pivot','Tourne par l’arrière. Le regard passe en premier par-dessus l’épaule droite.',.68],[.8,'Impact','Le pied droit s’est posé devant. La pointe du coude arrive à hauteur de visage.',.87],[1.05,'Retour','Pivote dans l’autre sens et retrouve la garde.',1.45]],
   K:[[0,thai],[.28,{p:[0,.92,.0]}],
    [.40,{p:[-.01,.912,.09],pr:[5,-46,0],sp:[7,-6,0],L:S(.03,.36,-34,-4,.022),R:S(-.15,-.24,-48,26)}],
    [.52,{p:[-.02,.905,.18],pr:[5,-84,0],sp:[6,-14,0],rg:[5,-40,0],L:S(-.05,.42,-74,4),R:S(-.14,-.22,-78,46)}],
    [.64,{p:[-.01,.905,.28],pr:[5,-134,0],sp:[5,-26,0],rg:[6,-196,0],L:S(-.05,.42,-120,12),R:S(.07,.10,-124,40,.06),r:pre,l:H('b',[.13,.02,.27],[.6,-1,-.1],[-.4,.5,-.7])}],
    [.76,{p:[.02,.90,.40],pr:[5,-178,0],sp:[4,-34,0],rg:[7,-282,0],L:S(-.05,.42,-156,18),R:S(.14,.60,-178,14,.012),r:H('b',[-.03,-.03,.21],[-1,.0,-.15],[.1,1,-.2],{c:.9,g:[2,-4]})}],
    [.86,{p:[.035,.898,.455],pr:[5,-198,0],sp:[3,-38,0],rg:[7,-302,0],L:S(-.05,.42,-176,22),R:S(.15,.68,-204,4),r:bk}],
    [.93,{p:[.036,.898,.458],pr:[5,-203,0]}],
    [1.10,{p:[.02,.90,.40],pr:[5,-178,0],sp:[4,-26,0],rg:[7,-270,0],L:S(-.05,.42,-158,16),R:S(.13,.56,-184,14,.014),r:pre}],
    [1.24,{p:[-.01,.905,.28],pr:[5,-134,0],sp:[5,-16,0],rg:[6,-180,0],L:S(-.05,.42,-120,12),R:S(.05,.08,-128,34,.05)}],
    [1.38,{p:[-.02,.908,.17],pr:[5,-88,0],sp:[6,-8,0],rg:[5,-40,0],L:S(-.05,.42,-76,6),R:S(-.14,-.22,-80,30),r:TR,l:TL}],
    [1.52,{p:[-.01,.912,.08],pr:[5,-52,0],sp:[7,-6,0],rg:[5,-4,0],L:S(.05,.35,-36,2,.022),R:S(-.15,-.24,-54,22)}],[1.66,{...thai,p:[0,.922,.02]}],[2.1,thai],[2.4,{}]]});
}
{ // BLOCAGE DU TIBIA PUIS CROSS
  const le={p:[-.135,.94,-.29],pr:[2,-24,8],sp:[20,2,4],L:J(20,15,4,106,14),R:S(-.15,-.24,-32,0),l:H('t',[.12,-.11,.27],[.35,-1,.35],[-.35,.2,-.9])};
  technique('blocage-riposte',{sexe:'f',nom:'Blocage du tibia et riposte',objets:{},lent:.4,fort:['fléchisseurs','fessiers','obliques'],aide:['abdos','épaules','quadriceps','pectoraux','triceps'],cam:{c:[0,.87,.15],h:2.0,l:1.95,az:-46,el:7},debut:.62,
   etapes:[[0,'Garde','Garde haute, poids équilibré.',0],[.3,'Blocage','Monte le genou gauche vers l’extérieur, tibia vertical, coude au contact.',.62],[.85,'Appui','Repose le pied devant : il devient tout de suite ton appui.',1.0],[1.05,'Cross','Tourne la hanche arrière et tends le bras droit.',1.22],[1.35,'Retour','La main revient au visage, le pied avant se replace.',1.7]],
   K:trie([[0,thai],[.22,{p:[-.02,.922,-.03]}],[.40,{p:[-.10,.93,-.17],pr:[2,-27,3],sp:[10,-3,1],L:S(.13,.27,-8,34),R:S(-.15,-.24,-36,4)}],
    [.58,le],[.74,{...le,p:[-.135,.937,-.28]}],[.88,{p:[-.10,.93,-.16],pr:[4,-26,4],sp:[12,-3,2],L:J(10,-22,3,64,8),l:TL}],
    [1.0,{p:[-.03,.905,.02],pr:[6,-20,0],sp:[9,-8,0],L:S(.13,.38,-14,-2),R:S(-.15,-.24,-32,24)}],
    ...fr(CROSS,1.22,{de:-.08,a:.05}).map(([t,o])=>[t,{...o,R:o.R&&{...o.R,f:[-.15,0,-.235,...o.R.f.slice(3)]}}]).map(([t,o])=>{const q={...o};if(!q.R)delete q.R;return[t,q]}),
    [1.42,{p:[0,.885,.13],pr:[7,2,0],sp:[8,2,0],R:S(-.15,-.24,-20,34),r:H('m',[-.06,1.5,.70],[-.7,-.8,.1],[.8,.1,-.5],{g:[3,7]})}],[1.62,{p:[0,.90,.06],pr:[5,-24,0],sp:[7,-5,0],r:TR,R:S(-.15,-.24,-38,20),L:S(.13,.38,-12,6)}],[1.76,{p:[0,.915,.02],L:S(.13,.32,-10,4,.018)}],[1.9,thai],[2.4,{}]])});
}
{ // GENOU CIRCULAIRE EN CORPS À CORPS
  const d=.60,MN=(x,y,z)=>H('m',[x,y,z],[x>0?.35:-.35,-1,.15],[x>0?-.9:.9,.25,.35],{c:.35}),
   base={p:[0,.945,-.06],pr:[10,0,0],sp:[6,0,0],rg:[4,0,0],L:S(.15,.02,8),R:S(-.16,-.22,-22,10),l:MN(.055,1.46,.50),r:MN(-.055,1.40,.50)};
  const fm=(s,x,y,z)=>H('m',[s*x,y,z],[s*.8,-1,-.3],[-s*.15,1,.25],{c:.25}),fb={p:[0,.985,-.02],pr:[13,0,0],sp:[7,0,0],rg:[16,0,0],L:S(.14,.10,10),R:S(-.16,-.19,-22,10),l:fm(1,.275,1.33,.44),r:fm(-1,.275,1.33,.44)};
  technique('genou-circulaire',{sexe:'m',nom:'Genou circulaire en corps à corps',objets:{},lent:.4,fort:['fléchisseurs','fessiers','adducteurs'],aide:['abdos','obliques','dorsaux','mollets'],cam:{c:[-.05,.95,.25],h:2.05,l:1.75,az:-72,el:8},debut:.92,
   duo:{sexe:'f',d,apres(o,t,p){for(const[a,b,s]of[['L','R',-1],['R','L',1]]){const A=p.p['upperarm01.'+b],E=p.p['lowerarm01.'+b],q=A.clone().lerp(E,.74);o['h'+a]=[q.x+s*.062,q.y-.012,q.z+.012]}},K:[[0,fb],[.92,{}],[1.0,{p:[.02,.985,-.03],pr:[13,0,-3]}],[1.4,fb],[2.6,{}]]},
   etapes:[[0,'Saisie','Mains derrière la tête, coudes serrés, hanches proches.',0],[.4,'Armé','Recule le pied droit et ouvre la hanche, genou vers l’extérieur.',.66],[.8,'Impact','L’intérieur du genou frappe les côtes. Tire en même temps vers toi.',.92],[1.1,'Retour','Repose le pied derrière, garde la prise.',1.4]],
   K:[[0,base],[.3,{p:[0,.94,-.065]}],[.39,{R:S(-.17,-.27,-28,26,.02)}],[.48,{p:[.05,.94,-.07],pr:[12,4,0],R:S(-.18,-.32,-36,34),L:S(.15,.02,12)}],
    [.68,{p:[.10,.955,-.07],pr:[10,8,-9],sp:[7,-4,3],L:S(.15,.02,24,3),R:J(-78,-12,42,112,35)}],
    [.90,{p:[.12,.965,-.03],pr:[2,26,-16],sp:[10,-14,4],L:S(.15,.02,44,12),R:J(-14,4,74,122,45)}],[.95,{}],
    [1.14,{p:[.10,.95,-.07],pr:[9,6,-8],sp:[7,-4,3],L:S(.15,.02,24,3),R:J(-74,-20,40,104,35)}],
    [1.32,{p:[.05,.94,-.07],pr:[11,2,0],sp:[6,0,0],L:S(.15,.02,12),R:S(-.18,-.27,-32,30,.03)}],[1.5,base],[2.0,{p:[0,.94,-.062]}],[2.6,base]]});
}
{ // FOUETTÉ DE LA JAMBE AVANT
  const im={p:[-.115,.945,-.17],pr:[-8,-76,26],sp:[4,16,6]};
  technique('fouette',{sexe:'f',nom:'Fouetté de la jambe avant',objets:{t1_sac:{x:-.16,y:1.10,z:.90,l:1.6}},lent:.38,fort:['quadriceps','fléchisseurs','obliques'],aide:['fessiers','abdos','mollets'],cam:{c:[0,.93,.28],h:2.1,l:2.3,az:62,el:7},debut:.92,
   B:chocs([.92,-1.5,-4,8]),
   etapes:[[0,'Garde','Garde haute, poids équilibré.',0],[.4,'Armé','Monte le genou vers la cible, talon près de la fesse. Le pied arrière pivote.',.72],[.84,'Impact','Déplie la jambe comme un fouet et touche avec le dessus du pied, pointe tendue.',.92],[1.0,'Rappel','Replie la jambe avant de reposer le pied devant.',1.08]],
   K:[[0,garde],[.28,{p:[0,.892,.04]}],[.44,{p:[-.05,.90,-.04],pr:[5,-42,2],L:S(.13,.38,-22,26),R:S(-.17,-.26,-58,8)}],
    [.56,{p:[-.09,.925,-.13],pr:[2,-52,8],sp:[6,2,3],L:J(8,-22,-18,92,30),R:S(-.17,-.26,-74,4)}],
    [.74,{p:[-.115,.945,-.17],pr:[-4,-66,20],sp:[5,10,5],L:J(6,12,-66,122,48),R:S(-.17,-.26,-98,6)}],
    [.92,{...im,l:H('t',[.13,-.05,.32],[.8,-1,.35],[-.35,.2,-.9]),L:J(-1,13,-84,7,56),R:S(-.17,-.26,-112,10)}],[.96,{}],
    [1.10,{p:[-.115,.94,-.17],pr:[-3,-66,18],sp:[5,10,5],L:J(5,10,-62,118,46),R:S(-.17,-.26,-98,6)}],
    [1.28,{l:GL,p:[-.09,.92,-.12],pr:[3,-50,6],sp:[7,0,2],L:J(6,-26,-14,72,25),R:S(-.17,-.26,-72,5)}],
    [1.40,{p:[-.05,.90,-.05],pr:[5,-42,2],L:S(.13,.36,-20,6,.03),R:S(-.17,-.26,-58,12)}],[1.55,garde],[2.0,{p:[0,.893,.045]}],[2.4,garde]]});
}
{ // CHASSÉ LATÉRAL DE LA JAMBE AVANT
  const HF=(s,v)=>H('b',v,[s*.6,-1,-.2],[-s*.3,1,0]);
  technique('chasse',{sexe:'m',nom:'Chassé latéral de la jambe avant',objets:{t1_sac:{x:0,y:1.08,z:1.125,l:1.7}},lent:.4,fort:['fessiers','quadriceps'],aide:['obliques','abdos','adducteurs','mollets'],cam:{c:[0,.98,.3],h:2.2,l:2.35,az:-74,el:7},debut:.98,
   B:chocs([.97,-8,0,0]),
   etapes:[[0,'Garde','De profil, garde haute.',0],[.35,'Armé','Rapproche le pied arrière et ramène le genou contre le corps.',.76],[.9,'Poussée','Tourne la hanche et pousse droit avec le talon. Le pied d’appui pointe vers l’arrière.',.98],[1.1,'Retour','Ramène le genou, puis repose le pied devant.',1.2]],
   K:[[0,garde],[.26,{p:[0,.892,.05]}],[.42,{p:[-.01,.895,.06],pr:[5,-48,0],R:S(-.15,-.12,-70,16,.02),L:S(.13,.40,-26,10)}],
    [.54,{p:[-.03,.91,.03],pr:[4,-58,3],R:S(-.12,-.02,-88,4),L:S(.12,.38,-34,34)}],
    [.76,{p:[-.045,.95,-.02],pr:[2,-80,12],sp:[8,0,4],rg:[4,-6,2],R:S(-.12,-.02,-118,4),L:J(-14,24,-34,126,-6),l:HF(1,[.16,-.10,.27]),r:HF(-1,[-.13,-.10,.24])}],
    [.88,{p:[-.045,.957,-.03],pr:[5,-94,28],sp:[4,0,0],rg:[4,-16,8],R:S(-.12,-.02,-142,4),L:J(-8,12,-62,78,-8)}],
    [.97,{p:[-.04,.965,-.035],pr:[8,-106,42],sp:[0,0,-6],rg:[4,-28,14],R:S(-.12,-.02,-162,5),L:J(0,6,-94,5,-8),l:H('b',[.26,-.44,.16],[.6,-.3,-1],[-.3,.9,.3]),r:HF(-1,[-.10,-.10,.26])}],[1.03,{}],
    [1.20,{p:[-.045,.95,-.02],pr:[2,-82,12],sp:[7,0,3],rg:[4,-8,2],R:S(-.12,-.02,-122,4),L:J(-14,22,-34,122,-5),l:HF(1,[.17,-.12,.27]),r:HF(-1,[-.13,-.10,.24])}],
    [1.38,{p:[-.035,.92,.02],pr:[4,-60,2],sp:[8,-3,0],rg:[6,0,0],R:S(-.12,-.02,-88,5),L:J(6,-30,-14,74,10),l:GL,r:GR}],
    [1.50,{p:[-.02,.90,.05],pr:[5,-50,0],L:S(.12,.36,-28,4,.03),R:S(-.12,-.02,-74,12)}],[1.64,{p:[-.005,.892,.07],pr:[6,-42,0],L:S(.13,.40,-22),R:S(-.15,-.16,-58,18,.02)}],[1.78,garde],[2.4,{}]]});
}
{ // REVERS FRONTAL, JAMBE TENDUE
  technique('revers-boxe-francaise',{sexe:'f',nom:'Revers frontal, jambe tendue',objets:{},lent:.38,fort:['fléchisseurs','adducteurs','quadriceps'],aide:['abdos','obliques','fessiers','mollets'],cam:{c:[.0,.95,.25],h:2.15,l:2.0,az:-32,el:8},debut:.86,
   etapes:[[0,'Garde','Poids au milieu, mains hautes.',0],[.4,'Départ','Le poids passe sur la jambe avant, la jambe arrière part vers l’extérieur.',.62],[.76,'Impact','La jambe tendue revient de l’extérieur vers l’intérieur. Touche avec la semelle.',.87],[1.0,'Retour','Laisse redescendre la jambe, puis repose le pied derrière.',1.15]],
   K:[[0,garde],[.28,{p:[0,.892,.055]}],[.42,{p:[.05,.90,.14],pr:[5,-34,0],R:S(-.17,-.26,-44,40),L:S(.13,.40,-8)}],
    [.53,{p:[.085,.915,.22],pr:[3,-28,-1],sp:[8,-2,0],L:S(.13,.40,2),R:J(-48,-44,2,30,20)}],
    [.68,{p:[.105,.925,.26],pr:[-4,-16,-4],sp:[12,0,2],L:S(.13,.40,10,2),R:J(-46,14,10,8,-4)}],
    [.77,{p:[.11,.93,.27],pr:[-8,-2,-4],sp:[14,2,2],L:S(.13,.40,16,4),R:J(-22,31,14,4,-8)}],
    [.86,{p:[.11,.93,.27],pr:[-10,12,-3],sp:[15,4,2],L:S(.13,.40,22,5),R:J(6,32,14,4,-8)}],
    [.96,{p:[.105,.925,.265],pr:[-6,16,-2],sp:[12,2,1],L:S(.13,.40,20,3),R:J(18,14,8,14,0)}],
    [1.09,{p:[.09,.915,.22],pr:[0,4,0],sp:[8,0,0],L:S(.13,.40,12),R:J(-4,-26,2,54,10)}],
    [1.21,{p:[.07,.90,.16],pr:[4,-14,0],R:S(-.14,-.02,-24,32,.05),L:S(.13,.40,2)}],[1.34,{p:[.04,.892,.10],pr:[6,-26,0],R:S(-.17,-.22,-40,30)}],[1.5,garde],[2.0,{p:[0,.893,.045]}],[2.4,garde]]});
}
{ // SHADOW : pas, jab, esquive, cross, crochet, sortie
  const A=.14;
  technique('shadow-boxe',{sexe:'m',nom:'Shadow : bouge, frappe, esquive',objets:{},lent:.5,fort:['épaules','obliques','quadriceps'],aide:['mollets','fessiers','abdos','triceps'],cam:{c:[0,.97,.35],h:2.15,l:2.2,az:-50,el:8},debut:1.05,
   etapes:[[0,'Déplacement','Imagine un adversaire. Avance d’un petit pas, garde haute.',.35],[.86,'Jab','Le bras avant se tend, sans verrouiller le coude.',1.05],[1.2,'Esquive','Sors la tête sur le côté en pliant les jambes.',1.5],[1.7,'Cross, crochet','Réponds du bras arrière, puis du bras avant, en tournant les hanches.',1.86],[2.6,'Sortie','Recule en gardant les mains au visage.',3.0]],
   K:trie([[0,garde],[.18,{p:[0,.886,.05]}],[.30,{p:[0,.892,.09],L:S(.13,.40+A*.5,-20,-5,.02),R:S(-.17,-.26,-48,30)}],[.42,{p:[0,.886,.14],L:S(.13,.40+A,-20),R:S(-.17,-.26,-48,36)}],[.53,{p:[0,.89,.175],R:S(-.17,-.26+A*.5,-48,26,.02)}],[.64,{p:[0,.888,.05+A],R:S(-.17,-.26+A,-48,22)}],
    ...fr(JAB,1.05,{z:A,a:.19}).map(([t,o])=>[t,t>1.04&&t<1.06?{...o,l:H('m',[.01,1.5,1.09+A],[.8,-.6,0],[-1,0,0],{g:[6,10]})}:o]),
    [1.36,{p:[-.045,.868,.15+A],pr:[8,-32,4],sp:[9,-3,4],rg:[7,0,3],l:GL,R:S(-.17,-.17+A,-48,20)}],[1.50,{p:[-.075,.845,.14+A],pr:[9,-28,7],sp:[10,0,8],rg:[7,0,6]}],[1.57,{p:[-.075,.844,.145+A]}],
    ...fr(CROSS,1.86,{z:.09+A,a:.05}).map(([t,o])=>[t,t<1.72?{...o,p:[-.045,.858,.17+A],pr:[8,-10,3],sp:[9,-8,5],rg:[7,0,3]}:t<1.8?{...o,p:[-.02,.865,.24+A],pr:[9,14,1],sp:[8,8,2],rg:[7,0,1]}:{...o,rg:[7,0,0]}]),
    ...charge(fr(HOOK,2.33,{z:.09+A}),.09+A),...fr(RECUL(.09+A),3.0).map(([t,o])=>[3.0+(t-3.0)*1.35,o]),[3.75,garde],[4.0,{}]])});
}
// ---------- Karaté ----------
const HL=H('b',[.19,-.33,.09],[.12,.15,-1],[1,0,0]),HR=H('b',[-.19,-.33,.09],[-.12,.15,-1],[-1,0,0]);
const ZL=S(.15,.49,0),ZR=S(-.22,-.385,-38),zen={p:[0,.828,.0],pr:[0,0,0],sp:[0,0,0],rg:[2,0,0],L:ZL,R:ZR};
const YL=H('b',[.17,-.50,.17],[1,.1,-.5],[-1,0,.35]),YR=H('b',[-.17,-.50,.17],[-1,.1,-.5],[1,0,.35]);
const KL=H('b',[.17,-.14,.36],[.6,-1,-.1],[-.3,.9,-.3]),KR=H('b',[-.15,-.22,.22],[-.6,-1,-.3],[.3,.9,-.3]);
const kum={p:[0,.90,-.0],pr:[2,-40,0],sp:[3,-6,0],rg:[3,0,0],L:S(.09,.34,-12,3),R:S(-.16,-.31,-48,14),l:KL,r:KR};
{ // KIZAMI-ZUKI
  const ZG=z=>H('m',[.0,1.48,z],[.8,-.6,0],[-1,0,0],{g:[5,12]}),mi=z=>H('m',[.05,1.42,z],[.6,-.85,0],[-.6,.7,-.2],{g:[2,6]});
  technique('kizami-zuki',{sexe:'f',nom:'Kizami-zuki, poing du bras avant',objets:{},lent:.35,fort:['épaules','triceps','mollets'],aide:['pectoraux','quadriceps','fessiers','obliques'],cam:{c:[0,.87,.3],h:2.0,l:2.15,az:-60,el:7},debut:.72,
   etapes:[[0,'Garde','De trois quarts, pied gauche devant, talon arrière léger.',0],[.38,'Poussée','La jambe arrière pousse, le pied avant glisse au ras du sol.',.58],[.66,'Impact','Bras avant tendu à hauteur de visage, épaule allongée. L’autre poing se tire à la hanche.',.72],[.95,'Retour','Le poing revient par le même chemin, puis recule en garde.',1.2]],
   K:[[0,kum],[.3,{p:[0,.885,.0]}],[.46,{p:[0,.88,.06],R:S(-.16,-.31,-46,28),L:S(.09,.38,-12,-4,.016)}],
    [.60,{p:[0,.868,.19],pr:[3,-50,0],sp:[3,-12,0],L:S(.09,.54,-10,-5,.016),R:S(-.16,-.31,-42,40),l:mi(.78),r:H('b',[-.16,-.29,.18],[-.5,-.5,-1],[-.3,1,0])}],
    [.71,{p:[0,.858,.26],pr:[4,-62,0],sp:[3,-18,0],L:S(.09,.60,-8),R:S(-.16,-.31,-40,46),l:ZG(1.265),r:HR}],[.80,{p:[0,.858,.262]}],
    [.96,{p:[0,.866,.24],pr:[3,-52,0],sp:[3,-12,0],l:mi(.86),r:H('b',[-.17,-.29,.16],[-.4,-.4,-1],[-.3,1,0]),R:S(-.16,-.31,-42,40)}],
    [1.12,{p:[0,.878,.18],pr:[2,-44,0],sp:[3,-8,0],l:KL,r:KR,L:S(.09,.60,-10,10)}],[1.27,{p:[0,.885,.08],L:S(.09,.47,-12,4,.018),R:S(-.16,-.31,-46,22)}],[1.42,{...kum,p:[0,.89,.01]}],[1.75,kum],[2.2,{}]]});
}
{ // MOTEUR DES BLOCAGES : yoi, pas en avant, blocage, retour (repris de S2)
  const v={R:[-.22,-.385,-38],pl:H('b',[-.13,-.20,.25],[.35,-1,.35],[.5,.8,-.2]),pr:H('b',[-.02,-.02,.45],[-.8,-.6,0],[1,0,0]),
    l:H('m',[.23,1.36,.43],[.25,-1,-.1],[1,0,-.25]),mi:{l:H('b',[.03,-.05,.38],[.45,-1,.05],[.75,.35,-.5]),r:H('b',[-.13,-.2,.3],[-.5,-.7,-.5],[.1,1,0]),pr:[0,-10,0],p:[-.005,.84,-.09],L:S(.14,.33,0,-4,.02)}};
  const yoi={p:[-.055,.972,-.455],pr:[0,0,0],sp:[0,0,0],rg:[2,0,0],L:S(.10,-.37,14),R:S(-.22,-.385,-20),l:YL,r:YR},fin={...zen,p:[0,.825,.055],pr:[0,-30,0],sp:[0,-8,0],l:v.l,r:HR};
  technique('uchi-uke',{sexe:'m',nom:'Uchi-uke, blocage vers l’extérieur',objets:{},lent:.4,fort:['épaules','biceps','quadriceps'],aide:['obliques','fessiers','dorsaux','avant-bras'],cam:{c:[0,.87,.05],h:2.15,l:1.85,az:-22,el:8},debut:1.0,
   etapes:[[0,'Yoi','Debout, pieds écartés à la largeur des hanches, poings devant les cuisses.',.1],[.4,'Préparation','Avance le pied gauche. Le poing gauche passe sous le coude droit, le bras droit pointe devant.',.68],[.82,'Blocage','L’avant-bras pivote autour du coude, de l’intérieur vers l’extérieur. Poing à hauteur d’épaule.',1.15],[1.75,'Retour','Ramène le pied avant et reviens en position de départ.',2.6]],
   K:[[0,yoi],[.35,{}],[.53,{p:[-.038,.91,-.345],L:S(.10,-.17,7,-2,.02),R:S(-.22,-.385,-24),l:H('b',[.02,-.33,.30],[.7,-.8,-.2],[.0,.9,.2]),r:H('b',[-.11,-.24,.34],[-1,-.5,-.2],[.9,.3,.2])}],
    [.68,{p:[-.02,.85,-.24],L:S(.10,.0,0,-4,.02),R:S(-.22,-.385,-27),l:v.pl,r:v.pr}],[.80,v.mi],[.92,fin],[1.7,{}],
    [2.12,{p:[-.03,.89,-.26],pr:[0,-10,0],sp:[0,0,0],L:S(.10,.02,2,0,.022),R:S(-.22,-.385,-29),l:H('b',[.2,-.36,.24],[1,-.3,-.5],[-.4,.6,.5]),r:H('b',[-.2,-.42,.17],[-1,-.2,-.6],[.6,.6,.4])}],[2.5,yoi],[2.9,{}]]});
}
{ // POSITIONS : ZENKUTSU PUIS KOKUTSU
  const yoi={p:[-.055,.972,-.455],pr:[0,0,0],sp:[0,0,0],rg:[2,0,0],L:S(.10,-.37,14),R:S(-.22,-.385,-20),l:HL,r:HR},z={...zen,l:HL,r:HR},k={p:[-.095,.80,-.21],pr:[0,-50,0],sp:[0,-4,0],rg:[2,0,0],L:S(.0,.37,0,2),R:S(-.22,-.385,-82)};
  technique('positions-karate',{sexe:'f',nom:'Zenkutsu-dachi et kokutsu-dachi',objets:{},lent:1,fort:['quadriceps','fessiers'],aide:['adducteurs','mollets','lombaires'],cam:{c:[-.02,.8,-.02],h:2.0,l:1.95,az:58,el:8},debut:1.8,
   etapes:[[0,'Départ','Debout, pieds à la largeur des hanches, poings aux hanches.',.1],[.5,'Zenkutsu-dachi','Avance le pied gauche. Genou avant plié au-dessus du pied, jambe arrière tendue, poids devant.',1.9],[2.7,'Kokutsu-dachi','Recule les hanches. Le poids passe sur la jambe arrière pliée, dos droit.',4.0],[4.9,'Retour','Ramène le pied avant et redresse-toi.',5.6]],
   K:[[0,yoi],[.5,{}],[.85,{p:[-.035,.90,-.30],L:S(.10,-.08,5,-2,.02),R:S(-.22,-.385,-27)}],[1.15,{p:[-.02,.845,-.14],L:S(.13,.27,0,-3,.02),R:S(-.22,-.385,-34)}],[1.42,z],[2.0,{p:[0,.826,.002]}],[2.7,z],
    [3.05,{p:[-.05,.812,-.11],pr:[0,-26,0],L:S(.08,.45,0,8,.012),R:S(-.22,-.385,-62,0,.004)}],[3.4,k],[4.1,{p:[-.095,.798,-.211]}],[4.9,k],
    [5.25,{p:[-.075,.88,-.34],pr:[0,-24,0],L:S(.05,.02,6,4,.025),R:S(-.22,-.385,-48,0,.004)}],[5.6,yoi],[6.2,{}]]});
}
{ // MAWASHI-GERI
  technique('mawashi-geri',{sexe:'m',nom:'Mawashi-geri, coup de pied circulaire',objets:{},lent:.35,fort:['fessiers','quadriceps','obliques'],aide:['fléchisseurs','abdos','mollets'],cam:{c:[.05,.98,.35],h:2.2,l:2.3,az:-60,el:8},debut:.86,
   etapes:[[0,'Départ','Pied gauche devant, garde de karaté.',0],[.38,'Armé','Monte le genou sur le côté, talon près de la fesse, tibia presque horizontal.',.62],[.76,'Impact','Pivote sur l’appui et déplie en arc de cercle. Touche avec le dessus du pied.',.87],[.96,'Rappel','Replie d’abord la jambe, puis repose le pied derrière.',1.04]],
   K:[[0,kum],[.28,{p:[.0,.892,.03]}],[.42,{p:[.05,.90,.15],pr:[3,-28,0],R:S(-.16,-.30,-30,38),L:S(.09,.34,6)}],
    [.53,{p:[.085,.915,.225],pr:[2,-8,-6],sp:[4,-4,-2],L:S(.09,.34,28),R:J(-74,-34,46,88,35)}],
    [.68,{p:[.11,.935,.265],pr:[0,28,-18],sp:[4,-10,-5],L:S(.09,.34,62,6),R:J(-46,10,74,124,46)}],
    [.78,{p:[.115,.945,.275],pr:[-3,54,-24],sp:[4,-16,-7],L:S(.09,.34,88,8),R:J(-20,18,86,96,48)}],
    [.87,{p:[.115,.95,.28],pr:[-6,74,-28],sp:[4,-20,-8],L:S(.09,.34,104,9),R:J(1,20,94,7,52)}],[.91,{}],
    [1.04,{p:[.11,.94,.27],pr:[-2,46,-20],sp:[4,-12,-5],L:S(.09,.34,80,7),R:J(-26,14,80,122,46)}],
    [1.18,{p:[.09,.915,.21],pr:[2,10,-4],sp:[4,-6,-2],L:S(.09,.34,42,3),R:J(-34,-32,28,76,25)}],
    [1.31,{p:[.06,.90,.12],pr:[3,-16,0],sp:[3,-6,0],L:S(.09,.34,14),R:S(-.15,-.14,-26,30,.04)}],[1.44,{p:[.02,.892,.03],pr:[2,-34,0],L:S(.09,.34,-6),R:S(-.16,-.31,-44,18)}],[1.6,kum],[2.2,{}]]});
}
{ // URA-MAWASHI-GERI
  technique('ura-mawashi-geri',{sexe:'f',nom:'Ura-mawashi-geri, crochet du talon',objets:{},lent:.35,fort:['ischios','fessiers','quadriceps'],aide:['obliques','fléchisseurs','mollets','abdos'],cam:{c:[.05,.93,.3],h:2.15,l:2.2,az:-40,el:9},debut:.94,
   etapes:[[0,'Départ','Pied gauche devant, regard sur la cible.',0],[.38,'Armé','Monte le genou droit devant toi et pivote sur le pied gauche.',.64],[.78,'Passage','Tends la jambe juste à côté de la cible, sans la toucher.',.83],[.88,'Crochet','Plie le genou d’un coup : le talon revient et touche en arrière.',.97],[1.1,'Retour','Garde le genou haut, puis repose le pied derrière.',1.2]],
   K:[[0,kum],[.28,{p:[.0,.892,.03]}],[.42,{p:[.05,.90,.15],pr:[3,-26,0],R:S(-.16,-.30,-26,40),L:S(.09,.34,8)}],
    [.52,{p:[.085,.915,.225],pr:[2,-8,-4],sp:[4,-3,0],L:S(.09,.34,30),R:J(-28,-36,10,96,15)}],
    [.67,{p:[.105,.935,.25],pr:[1,24,-16],sp:[4,0,0],L:S(.09,.34,66,5),R:J(-2,18,40,122,0)}],
    [.82,{p:[.105,.95,.25],pr:[4,58,-36],sp:[2,-2,6],rg:[4,16,-10],L:S(.09,.34,100,7),R:J(27,20,82,12,4),r:H('b',[-.27,-.27,.22],[-.9,-.5,-.7],[.3,.9,.1])}],
    [.96,{p:[.105,.952,.255],pr:[5,64,-38],sp:[2,-2,6],rg:[4,18,-10],L:S(.09,.34,112,8),R:J(-6,20,92,42,24)}],
    [1.05,{p:[.105,.948,.25],pr:[4,56,-32],sp:[3,-2,4],rg:[4,12,-7],R:J(-20,18,88,104,24)}],
    [1.19,{p:[.10,.93,.22],pr:[2,20,-12],sp:[4,-3,0],rg:[3,0,0],L:S(.09,.34,60,4),R:J(-22,-6,40,108,15),r:KR}],
    [1.32,{p:[.08,.91,.16],pr:[2,-10,-1],L:S(.09,.34,24),R:J(-28,-48,8,64,15)}],[1.44,{p:[.05,.90,.09],pr:[2,-24,0],sp:[3,-6,0],L:S(.09,.34,6),R:S(-.16,-.22,-32,30,.02)}],[1.56,{p:[.01,.893,.02],pr:[2,-36,0],R:S(-.16,-.31,-46,18)}],[1.72,kum],[2.3,{}]]});
}
{ // YORI-ASHI
  const d=.30,A=(z,ta=3,y=0)=>S(.09,.34+z,-12,ta,y),B=(z,ta=14,y=0)=>S(-.16,-.31+z,-48,ta,y);
  technique('deplacement-karate',{sexe:'m',boucle:1,nom:'Yori-ashi, glisser en garde',objets:{},lent:.6,fort:['mollets','quadriceps'],aide:['fessiers','adducteurs','abdos'],cam:{c:[0,.95,.15],h:2.1,l:2.0,az:-62,el:8},debut:.1,
   etapes:[[0,'Garde souple','Talons légers, genoux souples, petits rebonds sans quitter le sol.',.1],[.75,'Entrer','La jambe arrière pousse, les deux pieds glissent sans se croiser.',.98],[1.3,'Distance','Garde le même écart entre les pieds et le buste droit.',1.45],[1.95,'Sortir','La jambe avant repousse, reviens à ta distance.',2.18]],
   K:[[0,kum],[.18,{p:[0,.884,.0],R:B(0,9)}],[.36,{p:[0,.904,.0],R:B(0,18)}],[.54,{p:[0,.884,0],R:B(0,9)}],[.74,{p:[0,.882,.03],R:B(0,24)}],
    [.86,{p:[0,.884,.13],L:A(.13,-3,.014),R:B(0,34)}],[.98,{p:[0,.886,.23],L:A(d,-1),R:B(.13,26,.014)}],[1.12,{p:[0,.884,.295],R:B(d,12)}],[1.3,{p:[0,.903,.30],R:B(d,18)}],[1.48,{p:[0,.884,.30],R:B(d,9)}],[1.66,{p:[0,.903,.30],R:B(d,17)}],[1.86,{p:[0,.882,.27],R:B(d,10),L:A(d,4)}],
    [1.98,{p:[0,.884,.17],R:B(d-.13,16,.014),L:A(d,14)}],[2.10,{p:[0,.886,.07],R:B(0,14),L:A(.13,10,.014)}],[2.24,{p:[0,.884,.005],L:A(0)}],[2.45,{p:[0,.902,.0]}],[2.7,kum]]});
}
}
