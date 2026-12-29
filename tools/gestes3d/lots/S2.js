// ---------- LOT S2 : frappes (boxe, muay-thaï, MMA, karaté) ----------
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
const technique=(id,o)=>{const s=o.sexe,ec=EC[s],cyc=!!o.boucle;let cur={p:[0,.9,0],pr:[0,0,0],sp:[0,0,0],rg:[0,0,0],L:NUL,R:NUL,l:null,r:null};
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
  };
  const{K:_,choc,...r}=o;ajoute(id,{T:[.5,1,.5,1],n:[[],[],[],[]],...r,pre,k:T.map(t=>[t,{}])})};
// Sac long accroché en haut : B[0] et B[2] = balancement, B[1] = rotation. Il devient transparent quand il cache le geste.
OBJ.s2_sac=o=>{const g=new THREE.Group(),m=NOIR.clone(),b=BLANC.clone();m.transparent=b.transparent=true;const l=(o.l||1.2)/2,R=.165,H=2.75-o.y,sw=new THREE.Group();sw.position.set(o.x,2.75,o.z);
  const c=tour([[0,-l],[R-.04,-l],[R-.006,-l+.03],[R,-l+.09],[R,l-.09],[R-.006,l-.03],[R-.04,l],[0,l]],m);c.position.y=-H;sw.add(c);for(const y of[-.55,.55]){const t=mesh(new THREE.TorusGeometry(R,.007,8,48),b,0,-H+y*l,0);t.rotation.x=Math.PI/2;sw.add(t)}
  for(let a=0;a<4;a++){const t=a*Math.PI/2+.4,q=tige(.005,ACIER,8);q.relie(V(Math.cos(t)*.13,-H+l,Math.sin(t)*.13),V(0,-H+l+.38,0));sw.add(q)}const q=tige(.01,ACIER,10);q.relie(V(0,-H+l+.38,0),V(0,.6,0));sw.add(q);g.add(sw);
  g.userData.maj=(p,P,an)=>{sw.rotation.set(P.B[0]*D2R,P.B[1]*D2R,P.B[2]*D2R);const a=Math.atan2(o.x,o.z)/D2R,d=Math.abs(((an-a)%360+540)%360-180),v=.13+.87*ss(22,40,d);m.opacity=b.opacity=v;m.depthWrite=v>.99};return g};

// ---------- Garde de boxe, droitier ----------
const GL=H('t',[.07,-.07,.33],[.28,-1,.1],[-.35,.2,-.9]),GR=H('t',[-.085,-.075,.15],[-.35,-1,.0],[.3,.2,-.9]);
const garde={p:[0,.9,.05],pr:[6,-36,0],sp:[8,-6,0],rg:[7,0,0],L:S(.13,.40,-20),R:S(-.17,-.26,-48,22),l:GL,r:GR};

{ // JAB
  technique('jab',{sexe:'f',nom:'Jab, direct du bras avant',objets:{},lent:.35,fort:['épaules','triceps'],aide:['pectoraux','obliques','mollets'],cam:{c:[0,.85,.35],h:1.95,l:1.9,az:-58,el:7},debut:.62,
   etapes:[[0,'Garde','Menton rentré, coudes contre le corps, poids au milieu.',0],[.42,'Détente','Le pied avant glisse et l’épaule part avec le poing.',.55],[.62,'Impact','Bras tendu, paume vers le sol, épaule contre le menton.',.66],[.74,'Retour','Le poing revient par le même chemin, à hauteur du visage.',.85]],
   K:[[0,garde],[.25,{p:[0,.892,.045]}],[.45,{p:[0,.89,.06],L:S(.13,.42,-20,-3,.012)}],
    [.55,{p:[0,.888,.09],pr:[7,-40,0],sp:[8,-12,0],L:S(.13,.47,-20,-3,.012),l:H('m',[.05,1.49,.72],[.6,-.9,.1],[-.8,.1,-.5],{g:[2,6]})}],
    [.63,{p:[0,.884,.12],pr:[8,-46,0],sp:[8,-18,0],L:S(.13,.49,-20),R:S(-.17,-.26,-46,30),l:H('m',[.01,1.5,1.12],[.8,-.6,0],[-1,0,0],{g:[6,12]})}],
    [.68,{p:[0,.884,.122]}],
    [.82,{p:[0,.887,.115],pr:[7,-40,0],sp:[8,-10,0],l:H('m',[.05,1.49,.72],[.6,-.9,.1],[-.8,.1,-.5],{g:[2,6]}),R:S(-.17,-.26,-48,26)}],
    [1.05,{...garde,p:[0,.892,.10],L:S(.13,.49,-20)}],[1.3,{p:[0,.895,.09]}],
    [1.45,{p:[0,.892,.07],L:S(.13,.49,-20,8)}],[1.6,{p:[0,.892,.055],L:S(.13,.44,-20,4,.015)}],[1.75,{...garde}],[2.1,{}]]});
}
{ // CROSS
  technique('cross',{sexe:'m',nom:'Cross, direct du bras arrière',objets:{s2_sac:{x:.0,y:1.22,z:1.345}},choc:[.76,-9,0],lent:.35,fort:['fessiers','obliques','épaules'],aide:['mollets','quadriceps','pectoraux','triceps'],cam:{c:[0,.98,.5],h:2.2,l:2.35,az:-62,el:7},debut:.77,
   etapes:[[0,'Garde','Poids au milieu, les deux poings hauts. Ici, un droitier.',0],[.45,'Pivot','Le talon arrière tourne vers l’extérieur, la hanche part en premier.',.62],[.7,'Impact','Bras tendu, épaule contre le menton, l’autre main au visage.',.77],[.86,'Retour','Le poing revient droit au menton, la hanche se replace.',.98]],
   K:[[0,garde],[.25,{p:[0,.89,.045]}],[.42,{p:[0,.885,.04],pr:[7,-39,0]}],
    [.58,{p:[0,.875,.11],pr:[8,-12,0],sp:[8,-12,0],R:S(-.17,-.255,-26,36)}],
    [.68,{p:[0,.87,.165],pr:[9,14,0],sp:[8,8,0],R:S(-.17,-.25,-8,45),r:H('m',[-.06,1.5,.76],[-.7,-.8,.1],[.8,.1,-.5],{g:[3,7]})}],
    [.76,{p:[0,.868,.19],pr:[10,26,0],sp:[8,20,0],R:S(-.17,-.245,0,50),r:H('m',[-.01,1.5,1.185],[-.75,-.65,0],[1,0,0],{g:[6,12]})}],
    [.80,{p:[0,.868,.192]}],
    [.97,{p:[0,.875,.15],pr:[8,4,0],sp:[8,4,0],R:S(-.17,-.25,-20,38),r:H('m',[-.06,1.5,.72],[-.7,-.8,.1],[.8,.1,-.5],{g:[3,7]})}],
    [1.22,{...garde,p:[0,.888,.07],pr:[6,-32,0]}],[1.5,garde],[2.2,{p:[0,.893,.045]}],[2.7,garde]]});
}
{ // CROCHET DU BRAS AVANT
  technique('crochet',{sexe:'f',nom:'Crochet du bras avant',objets:{},lent:.35,fort:['obliques','épaules','pectoraux'],aide:['fessiers','mollets','biceps','dorsaux'],cam:{c:[0,.85,.2],h:1.95,l:1.75,az:-48,el:10},debut:.74,
   etapes:[[0,'Garde','Poings hauts, regard sur la cible.',0],[.35,'Charge','Le poids passe un instant sur la jambe avant.',.5],[.62,'Impact','Pied, hanche et épaule tournent ensemble. Coude à hauteur du poing, plié à angle droit.',.74],[.9,'Retour','Ramène le poing au visage, le talon redescend.',1.05]],
   K:[[0,garde],[.22,{p:[0,.89,.06]}],
    [.5,{p:[.02,.868,.10],pr:[8,-22,0],sp:[8,6,0],l:H('b',[.27,-.05,.27],[1,-.8,-.1],[-.5,.6,-.6])}],
    [.63,{p:[.015,.872,.09],pr:[7,-36,0],sp:[7,2,0],L:S(.13,.40,-34,16),l:H('b',[.36,.11,.33],[1,.08,-.3],[-.3,.9,-.3],{g:[3,2]})}],
    [.73,{p:[.01,.876,.07],pr:[6,-54,0],sp:[7,-9,0],L:S(.13,.40,-54,32),R:S(-.17,-.26,-52,14),l:H('b',[.39,.19,.34],[1,.38,-.2],[-.1,1,0],{g:[4,3]})}],
    [.81,{p:[.005,.878,.065],pr:[6,-61,0],sp:[7,-13,0],L:S(.13,.40,-60,34),l:H('b',[.34,.18,.38],[1,.3,-.1],[-.1,1,0],{g:[4,3]})}],
    [1.05,{p:[0,.885,.055],pr:[6,-50,0],sp:[7,-10,0],L:S(.13,.40,-40,16),R:S(-.17,-.26,-50,18),l:H('b',[.2,.07,.33],[.7,-.8,0],[-.4,.6,-.6])}],
    [1.4,garde],[1.9,{p:[0,.893,.05]}],[2.3,garde]]});
}
{ // UPPERCUT DU BRAS ARRIÈRE
  technique('uppercut',{sexe:'m',nom:'Uppercut du bras arrière',objets:{},lent:.35,fort:['quadriceps','fessiers','épaules'],aide:['obliques','biceps','mollets','pectoraux'],cam:{c:[0,.95,.2],h:2.1,l:1.85,az:-52,el:7},debut:.85,
   etapes:[[0,'Garde','Coudes serrés, menton rentré.',0],[.3,'Chargement','Plie les jambes, l’épaule droite descend. Le poing reste près du corps.',.58],[.66,'Impact','Pousse dans la jambe arrière. Paume vers toi, le poing monte dans l’axe.',.84],[1.0,'Retour','Le coude redescend contre les côtes, la main au menton.',1.15]],
   K:[[0,garde],[.25,{p:[0,.89,.05]}],
    [.58,{p:[-.02,.80,.04],pr:[12,-40,0],sp:[12,-10,6],L:S(.13,.40,-20),R:S(-.17,-.26,-48,20),r:H('b',[-.13,-.15,.25],[-.3,-1,-.4],[-.8,.1,-.5])}],
    [.72,{p:[0,.85,.11],pr:[7,-2,0],sp:[8,2,0],R:S(-.17,-.25,-18,40),r:H('b',[-.08,-.13,.37],[-.3,-1,-.3],[-1,0,-.1],{g:[0,6]})}],
    [.84,{p:[.01,.905,.15],pr:[1,24,0],sp:[2,14,0],rg:[4,0,0],R:S(-.17,-.245,4,50),r:H('m',[.01,1.51,.65],[-.5,-1,.1],[-1,0,-.2],{g:[4,8]})}],
    [.90,{p:[.01,.907,.15]}],
    [1.12,{p:[0,.89,.10],pr:[5,-8,0],sp:[7,0,0],rg:[6,0,0],R:S(-.17,-.25,-26,34),r:H('b',[-.11,-.02,.28],[-.4,-1,-.1],[-.4,.1,-.8])}],
    [1.45,garde],[1.95,{p:[0,.893,.05]}],[2.3,garde]]});
}
{ // GARDE ET DÉPLACEMENTS
  const pas=(z,o)=>({p:[0,.9,.05+z],...o}),A=(z,ta=0,y=0)=>S(.13,.40+z,-20,ta,y),B=(z,ta=22,y=0)=>S(-.17,-.26+z,-48,ta,y),d=.2;
  technique('garde-boxe',{sexe:'m',boucle:1,nom:'Garde et petits déplacements',objets:{},lent:.6,fort:['mollets','quadriceps'],aide:['épaules','abdos','fessiers'],cam:{c:[0,.95,.12],h:2.1,l:1.9,az:-48,el:7},debut:.1,
   etapes:[[0,'Garde','Pied gauche devant pour un droitier. Genoux souples, talon arrière léger, poings au menton.',.1],[.6,'Avancer','Le pied avant part en premier, le pied arrière suit de la même distance.',.95],[1.5,'Rester en garde','Garde le même écart entre les pieds et les coudes contre les côtes.',1.6],[1.9,'Reculer','Le pied arrière part en premier, le pied avant suit.',2.2]],
   K:[[0,garde],[.3,{p:[0,.885,.05]}],[.6,{p:[0,.897,.05]}],
    [.72,{p:[0,.892,.09],L:A(.1,-5,.025),R:B(0,30)}],[.84,{p:[0,.885,.15],L:A(d),R:B(0,38)}],[.95,{p:[0,.89,.2],R:B(.1,24,.022)}],[1.08,{p:[0,.888,.245],R:B(d)}],[1.3,{p:[0,.897,.25]}],[1.6,{p:[0,.885,.25]}],[1.9,{p:[0,.897,.25]}],
    [2.02,{p:[0,.892,.21],R:B(d/2,20,.022),L:A(d,5)}],[2.14,{p:[0,.887,.15],R:B(0,24),L:A(d,10)}],[2.25,{p:[0,.89,.1],L:A(.1,4,.022)}],[2.38,{p:[0,.888,.055],L:A(0)}],[2.7,garde]]});
}
{ // ROTATION SOUS LA CORDE
  OBJ.s2_corde=()=>{const g=new THREE.Group(),y=1.52,c=tige(.009,BLEU,10);c.relie(V(0,y,-1.0),V(0,y,1.35));g.add(c);for(const z of[-1.0,1.35])g.add(post(0,0,y+.05,z,NOIR,.05),mesh(new THREE.BoxGeometry(.45,.03,.3),NOIR,0,.015,z));return g};
  const L=S(.33,.26,-6,3),R=S(-.27,-.20,-30,14),cote=(k,o)=>({p:[k>0?.22:-.13,.87,k>0?.03:-.05],pr:[8,-18,k>0?-5:6],sp:[9,-3,k>0?-7:8],rg:[7,0,k>0?-8:8],...o}),bas=()=>({p:[.09,.62,-.06],pr:[28,-18,0],sp:[20,-3,0],rg:[6,0,0]}),mi=(k,s)=>({p:[k>0?.17:-.03,.715,k>0?-.01:-.07],pr:[19,-18,k*-3],sp:[15,-3,k*-4],rg:[6,0,k*-4]});
  technique('esquive-rotation',{sexe:'m',boucle:1,nom:'Rotation sous la corde',objets:{s2_corde:1},lent:.6,fort:['quadriceps','fessiers'],aide:['obliques','abdos','lombaires','mollets'],cam:{c:[0,.92,.15],h:2.1,l:2.1,az:-32,el:7},debut:.7,
   etapes:[[0,'D’un côté','Tête à gauche de la corde, poids sur la jambe gauche, garde haute.',.05],[.35,'Passage dessous','Plie les jambes, le regard reste devant. La tête dessine un U.',.72],[1.0,'De l’autre côté','Remonte sur la jambe droite, garde toujours haute.',1.25],[1.55,'Retour','Même chemin dans l’autre sens.',1.92]],
   K:[[0,{...garde,L,R,...cote(1)}],[.2,cote(1,{p:[.222,.862,.03]})],[.5,mi(1)],[.72,bas(1)],[.94,mi(-1)],[1.2,cote(-1)],[1.4,cote(-1,{p:[-.132,.862,-.05]})],[1.7,mi(-1)],[1.92,bas()],[2.14,mi(1)],[2.4,cote(1)]]});
}
// ---------- Muay-thaï ----------
const TL=H('t',[.09,-.04,.34],[.35,-1,.1],[-.35,.2,-.9]),TR=H('t',[-.10,-.045,.17],[-.45,-1,.0],[.3,.2,-.9]);
const thai={p:[0,.93,.0],pr:[4,-28,0],sp:[7,-5,0],rg:[5,0,0],L:S(.13,.27,-10,3),R:S(-.15,-.24,-40,14),l:TL,r:TR};
const RB=H('b',[-.35,-.43,-.10],[-.7,0,-1],[.1,-.1,1],{c:.8}),RM=H('b',[-.32,-.22,.18],[-1,-.6,-.3],[.6,.8,0],{c:.9});
// coup de pied circulaire de la jambe arrière ; v = réglages de la hauteur
const circulaire=(id,v,o)=>technique(id,{lent:.35,fort:['fessiers','obliques','quadriceps'],aide:['fléchisseurs','abdos','mollets','adducteurs'],debut:.93,...o,
  K:[[0,thai],[.3,{p:[0,.922,-.01]}],
   [.42,{p:[.05,.915,.06],pr:[4,-26,0],L:S(.20,.33,18,-6,.022)}],
   [.55,{p:[.14,v.y0,.19],pr:[5,-10,0],sp:[6,-6,0],L:S(.26,.37,44),R:S(-.15,-.23,-18,42)}],
   [.66,{p:[.18,v.y0+.01,.26],pr:[v.pi*.4,16,v.ro*.25],sp:[5,-10,0],L:S(.26,.37,58,6),R:S(-.145,-.205,4,64,.02),r:RM}],
   [.76,{p:[.2,v.y*.5+v.y0*.5,v.z*.6+.12],pr:[v.pi*.8,45,v.ro*.7],sp:[4,-14,v.sl*.6],L:S(.26,.37,82,v.ta*.6),R:J(...v.ch)}],
   [0.91,{p:[v.x,v.y,v.z],pr:[v.pi,v.ya,v.ro],sp:[4,-20,v.sl],L:S(.26,.37,v.ap,v.ta),R:J(...v.im),r:RB}],
   [0.96,{p:[v.x,v.y,v.z]}],
   [1.1,{p:[.19,v.y*.5+v.y0*.5,v.z*.6+.11],pr:[v.pi*.7,42,v.ro*.6],sp:[5,-12,v.sl*.5],L:S(.26,.37,80,v.ta*.5),R:J(...v.ch),r:RM}],
   [1.29,{p:[.15,.92,.17],pr:[4,4,0],sp:[6,-6,0],L:S(.26,.37,46),R:S(-.13,-.14,-10,40),r:TR}],
   [1.47,{p:[.07,.92,.05],pr:[4,-18,0],L:S(.2,.33,16,4,.02),R:S(-.14,-.2,-28,26)}],[1.65,{...thai,p:[.01,.92,.0]}],[2.15,{p:[0,.932,0]}],[2.65,thai]]});
const et=(a,b,c)=>[[0,'Garde','Pied gauche devant, mains hautes. Ici, un droitier.',0],[.4,'Pas et pivot',a,.62],[.8,'Impact',b,.93],[1.03,'Retour',c,1.17]];
circulaire('middle-kick',{y0:.92,y:.955,x:.235,z:.355,pi:-6,ya:66,ro:-26,sl:-6,ap:104,ta:20,ch:[-40,-14,62,82,35],im:[3,15,88,12,42]},{sexe:'m',nom:'Middle kick de la jambe arrière',objets:{s2_sac:{x:.385,z:1.10,y:1.06,l:1.75}},choc:[.905,-3,-9,8],cam:{c:[.05,1.0,.35],h:2.2,l:2.35,az:-58,el:8},
  etapes:et('Pose le pied gauche en diagonale, pointe ouverte, puis pivote sur l’avant du pied.','La hanche tourne à fond. Frappe avec le tibia, le bras droit balance vers l’arrière.','Replie le genou et repose le pied derrière, mains hautes.')});
circulaire('low-kick',{y0:.88,y:.875,x:.205,z:.27,pi:9,ya:70,ro:-3,sl:2,ap:92,ta:14,ch:[-42,-38,62,72,35],im:[4,-31,104,10,42]},{sexe:'f',nom:'Low kick de la jambe arrière',objets:{s2_sac:{x:.345,z:.94,y:1.0,l:1.7}},choc:[.905,-2,-6,6],cam:{c:[.05,.88,.3],h:2.0,l:2.15,az:-58,el:9},
  etapes:et('Pose le pied gauche en diagonale, pointe ouverte, genou souple.','Le tibia frappe à hauteur de cuisse, de haut en bas. La hanche passe au-dessus.','Ramène le pied derrière et retrouve la garde.')});
circulaire('high-kick',{y0:.905,y:.975,x:.205,z:.40,pi:-8,ya:62,ro:-44,sl:-10,ap:116,ta:30,ch:[-34,14,58,100,35],im:[3,47,84,10,42]},{sexe:'m',nom:'High kick de la jambe arrière',objets:{s2_sac:{x:.335,z:1.03,y:1.2,l:1.75}},choc:[.905,-2,-6,8],cam:{c:[.05,1.08,.3],h:2.35,l:2.4,az:-58,el:7},
  etapes:et('Pose le pied gauche en diagonale et monte haut le genou droit.','Monte sur l’avant du pied, bascule le buste et fais claquer la jambe à hauteur de tête.','Replie le genou avant de reposer le pied derrière.')});
{ // TEEP
  technique('teep',{sexe:'f',nom:'Teep, coup de pied de face',objets:{s2_sac:{x:.02,z:1.415,y:1.06,l:1.75}},choc:[.86,-9,0],lent:.35,fort:['fléchisseurs','quadriceps','fessiers'],aide:['abdos','mollets'],cam:{c:[0,.92,.5],h:2.05,l:2.4,az:-66,el:7},debut:.87,
   etapes:[[0,'Garde','Garde haute, poids équilibré.',0],[.45,'Armé','Monte le genou droit devant toi, pied relevé.',.7],[.78,'Poussée','La hanche avance et la jambe se tend. Pousse avec l’avant du pied, buste légèrement en arrière.',.87],[1.0,'Retour','Replie le genou, puis repose le pied derrière.',1.08]],
   K:[[0,thai],[.3,{p:[0,.922,.02]}],[.48,{p:[.06,.93,.16],pr:[5,-14,0],sp:[7,-4,0],L:S(.13,.27,6),R:S(-.15,-.24,-20,46)}],
    [.53,{p:[.075,.938,.19],R:S(-.14,-.17,-12,58,.03)}],[.59,{p:[.09,.945,.22],pr:[2,-4,0],R:J(-6,-30,6,95,12)}],
    [.70,{p:[.105,.955,.235],pr:[-4,2,0],sp:[10,0,0],L:S(.13,.27,14),R:J(-3,26,6,122,-2)}],
    [.80,{p:[.10,.955,.29],pr:[-14,8,0],sp:[12,2,0],L:S(.13,.27,24,8),R:J(-2,16,4,52,4),r:RM}],
    [.87,{p:[.095,.955,.345],pr:[-24,14,0],sp:[14,2,0],rg:[2,0,0],L:S(.13,.27,32,16),R:J(-1,9,0,8,4),r:RB}],
    [.93,{p:[.095,.955,.35]}],
    [1.08,{p:[.10,.95,.26],pr:[-8,4,0],sp:[10,0,0],rg:[5,0,0],L:S(.13,.27,20,4),R:J(-3,18,6,115,4),r:RM}],
    [1.22,{p:[.08,.935,.18],pr:[2,-6,0],sp:[7,-2,0],L:S(.13,.27,6),R:J(-8,-36,6,82,20),r:TR}],
    [1.34,{p:[.06,.928,.11],R:S(-.14,-.12,-28,34,.04)}],[1.46,{p:[.04,.92,.06],pr:[4,-20,0],R:S(-.15,-.24,-34,34)}],[1.65,{...thai,p:[0,.922,.0]}],[2.1,{p:[0,.932,0]}],[2.6,thai]]});
}
{ // GENOU DIRECT
  technique('genou-direct',{sexe:'m',nom:'Genou direct',objets:{},lent:.35,fort:['fléchisseurs','fessiers','abdos'],aide:['quadriceps','mollets','ischios'],cam:{c:[0,1.0,.22],h:2.15,l:1.7,az:-66,el:7},debut:.84,
   etapes:[[0,'Garde','Garde haute, regard devant.',0],[.42,'Appui','Le poids passe sur la jambe gauche.',.56],[.72,'Impact','Pousse la hanche vers l’avant, talon contre la fesse. Monte sur l’avant du pied gauche.',.84],[1.0,'Retour','Repose le pied droit derrière et remonte la main.',1.15]],
   K:[[0,thai],[.3,{p:[0,.92,.02]}],[.52,{p:[.07,.925,.18],pr:[5,-14,0],L:S(.13,.27,4),R:S(-.15,-.24,-20,48)}],
    [.64,{p:[.10,.955,.23],pr:[-2,0,0],sp:[6,0,0],L:S(.13,.27,12,6),R:J(-10,-38,4,100,40),r:H('m',[-.12,1.62,.62],[-.7,-.8,0],[.7,.3,-.5],{c:.7})}],
    [.82,{p:[.11,1.0,.32],pr:[-24,14,0],sp:[10,4,0],rg:[3,0,0],L:S(.13,.27,24,30),R:J(2,24,8,132,50),r:RB}],
    [.90,{p:[.11,1.0,.325]}],
    [1.1,{p:[.09,.95,.22],pr:[-4,0,0],sp:[7,0,0],L:S(.13,.27,12,8),R:J(-8,-28,4,100,35),r:RM}],
    [1.21,{p:[.07,.935,.15],R:S(-.14,-.08,-24,34,.05)}],[1.33,{p:[.05,.925,.08],pr:[4,-14,0],sp:[7,-4,0],rg:[5,0,0],L:S(.13,.27,0),R:S(-.15,-.24,-32,36)}],[1.58,{...thai,p:[0,.922,0]}],[2.0,{p:[0,.932,0]}],[2.4,thai]]});
}
{ // BLOCAGE DU TIBIA
  const le={p:[-.135,.94,-.29],pr:[2,-24,8],sp:[20,2,4],L:J(20,15,4,106,14),R:S(-.15,-.24,-32,0),l:H('t',[.12,-.11,.27],[.35,-1,.35],[-.35,.2,-.9])};
  technique('check-tibia',{sexe:'m',nom:'Check, blocage du tibia',objets:{},lent:.45,fort:['fléchisseurs','abdos'],aide:['quadriceps','fessiers','obliques'],cam:{c:[0,.95,.0],h:2.05,l:1.6,az:-24,el:7},debut:.72,
   etapes:[[0,'Garde','Garde haute, poids équilibré.',0],[.35,'Transfert','Le poids passe sur la jambe arrière.',.48],[.6,'Blocage','Monte le genou gauche vers l’extérieur, à hauteur du coude. Le tibia reste vertical.',.75],[1.05,'Reprise d’appui','Repose le pied devant, prêt à répondre.',1.22]],
   K:[[0,thai],[.3,{p:[-.02,.922,-.03]}],[.48,{p:[-.10,.93,-.17],pr:[2,-27,3],sp:[10,-3,1],L:S(.13,.27,-8,34),R:S(-.15,-.24,-36,4)}],
    [.68,le],[.95,{...le,p:[-.135,.937,-.29]}],[1.18,{p:[-.10,.925,-.17],pr:[3,-27,2],sp:[9,-4,1],L:S(.13,.27,-8,14),R:S(-.15,-.24,-38,8),l:TL}],[1.45,thai],[1.9,{p:[0,.922,0]}],[2.3,thai]]});
}
{ // COUDE HORIZONTAL
  technique('coude-horizontal',{sexe:'f',nom:'Coude horizontal du bras arrière',objets:{},lent:.35,fort:['obliques','épaules','pectoraux'],aide:['fessiers','mollets','dorsaux'],cam:{c:[0,.92,.2],h:2.0,l:1.6,az:-48,el:10},debut:.78,
   etapes:[[0,'Garde','Garde haute, coudes devant les côtes.',0],[.42,'Armé','Le coude monte à hauteur d’épaule, la main reste près du menton.',.6],[.7,'Impact','Pied, hanche et épaule tournent. Le coude passe devant le visage, avant-bras horizontal.',.78],[.92,'Retour','Ramène le coude contre les côtes.',1.08]],
   K:[[0,thai],[.25,{p:[0,.922,.0]}],[.45,{p:[.02,.92,.06],L:S(.13,.33,-10,-3,.012),R:S(-.15,-.24,-38,26)}],
    [.60,{p:[.04,.912,.15],pr:[6,-10,0],sp:[7,-8,0],L:S(.13,.38,-8),R:S(-.15,-.235,-18,42),r:H('b',[-.13,-.01,.23],[-1,-.12,.1],[.1,.3,-1],{c:.8,g:[2,0]})}],
    [.76,{p:[.05,.915,.20],pr:[5,24,0],sp:[6,16,0],R:S(-.15,-.23,2,52),r:H('b',[.12,.06,.17],[-.2,.55,1],[0,-.2,-1],{c:.7,g:[4,8]})}],
    [.83,{p:[.05,.915,.20],pr:[5,29,0],sp:[6,19,0],r:H('b',[.155,.05,.14],[-.05,.5,1],[0,-.2,-1],{c:.7,g:[4,8]})}],
    [1.05,{p:[.04,.918,.16],pr:[5,2,0],sp:[7,2,0],R:S(-.15,-.235,-20,38),r:H('b',[-.05,.0,.24],[-.7,-.7,.3],[.2,.2,-1],{c:.9})}],
    [1.3,{...thai,p:[0,.92,.09],L:S(.13,.38,-10)}],[1.45,{p:[0,.922,.05],L:S(.13,.33,-10,6,.014)}],[1.6,{...thai,p:[0,.924,.01]}],[2.2,thai]]});
}
{ // COUDE REMONTANT
  technique('coude-remontant',{sexe:'m',nom:'Coude remontant du bras arrière',objets:{},lent:.35,fort:['épaules','quadriceps','fessiers'],aide:['obliques','mollets','pectoraux'],cam:{c:[0,1.0,.2],h:2.15,l:1.7,az:-60,el:7},debut:.8,
   etapes:[[0,'Garde','Garde haute, coudes vers le bas.',0],[.35,'Chargement','Plie un peu les jambes, le coude reste bas.',.55],[.7,'Impact','Pousse dans la jambe arrière. La main glisse le long de l’oreille, le coude monte dans l’axe.',.8],[.96,'Retour','Le coude redescend, la main protège la joue.',1.12]],
   K:[[0,thai],[.25,{p:[0,.92,.0]}],[.53,{p:[.02,.85,.07],pr:[9,-22,0],sp:[10,-6,0],L:S(.13,.27,-6),R:S(-.15,-.24,-34,28)}],
    [.67,{p:[.04,.89,.14],pr:[4,0,0],sp:[6,0,0],R:S(-.15,-.235,-14,42),r:H('b',[-.19,.12,.13],[-.3,-.5,1],[.2,-.4,-1],{c:.7})}],
    [.735,{r:H('b',[-.21,.24,.0],[-.12,.1,1],[.25,-.6,-1],{c:.65,g:[6,4]})}],
    [.80,{p:[.055,.95,.18],pr:[-3,18,0],sp:[2,10,0],rg:[2,0,0],L:S(.13,.27,-2,6),R:S(-.15,-.23,4,52),r:H('b',[-.20,.19,-.15],[0,.6,1],[.25,-1,-.3],{c:.6,g:[10,6]})}],
    [.87,{p:[.055,.952,.18]}],[.97,{r:H('b',[-.21,.24,.0],[-.12,.1,1],[.25,-.6,-1],{c:.65,g:[6,4]})}],
    [1.1,{p:[.03,.92,.11],pr:[3,-6,0],sp:[6,0,0],rg:[5,0,0],L:S(.13,.27,-8),R:S(-.15,-.235,-22,32),r:H('b',[-.19,.12,.14],[-.3,-.5,1],[.2,-.4,-1],{c:.8})}],
    [1.35,{...thai,p:[0,.922,.01]}],[1.9,{p:[0,.932,0]}],[2.3,thai]]});
}
// ---------- Karaté ----------
const G=(r,v,e,t,o)=>H(r,v,e,t,o),HL=H('b',[.19,-.33,.09],[.12,.15,-1],[1,0,0]),HR=H('b',[-.19,-.33,.09],[-.12,.15,-1],[-1,0,0]);
// zenkutsu-dachi gauche : genou avant au-dessus du pied, jambe arrière tendue, talon au sol
const ZL=S(.15,.49,0),ZR=S(-.22,-.385,-38),zen={p:[0,.828,.0],pr:[0,0,0],sp:[0,0,0],rg:[2,0,0],L:ZL,R:ZR};
const YL=H('b',[.17,-.50,.17],[1,.1,-.5],[-1,0,.35]),YR=H('b',[-.17,-.50,.17],[-1,.1,-.5],[1,0,.35]);
const parade=(id,v,o)=>{const yoi={p:[-.055,.972,-.455],pr:[0,0,0],sp:[0,0,0],rg:[2,0,0],L:S(.10,-.37,14),R:S(v.R[0],v.R[1],-20),l:YL,r:YR},fin={...zen,p:v.p||[0,.825,.055],pr:[0,v.ya??-34,0],sp:[0,-8,0],L:v.L||ZL,R:S(...v.R),l:v.l,r:v.r};
  technique(id,{lent:.4,debut:1.0,...o,etapes:[[0,'Yoi','Debout, pieds écartés à la largeur des hanches, poings devant les cuisses.',.1],[.4,'Préparation',v.tx[0],.68],[.82,v.nom,v.tx[1],1.15],[1.75,'Retour','Ramène le pied avant et reviens en position de départ.',2.6]],
   K:[[0,yoi],[.35,{}],...(v.av||[]).map(([t,x])=>{const u=ss(.33,.74,t)*1.06;return[t,{p:mx(yoi.p,[-.02,v.ym||.85,-.24],u),pr:[0,(v.yp||0)*u,0],L:S(.10,mix(-.37,.0,u),mix(14,0,u),-3*u,.02*Math.min(1,u*2.5)),R:S(v.R[0],v.R[1],mix(-20,mix(-20,v.R[2],.4),u)),...x}]}),[.68,{p:[-.02,v.ym||.85,-.24],pr:[0,v.yp||0,0],L:S(.10,.0,0,-4,.02),R:S(v.R[0],v.R[1],mix(-20,v.R[2],.4)),l:v.pl,r:v.pr}],...(v.mi?[[.80,v.mi]]:[]),[.92,fin],[1.7,{}],...(v.rv?[v.rv]:[]),
    [2.12,{p:[-.03,.89,-.26],pr:[0,-10,0],sp:[0,0,0],L:S(.10,.02,2,0,.022),R:S(v.R[0],v.R[1],mix(-20,v.R[2],.5)),l:H('b',[.2,-.40,.22],[1,-.3,-.5],[-.8,.2,.5]),r:H('b',[-.2,-.42,.17],[-1,-.2,-.6],[.6,.6,.4])}],[2.5,yoi],[2.9,{}]]})};
parade('gedan-barai',{nom:'Blocage',av:[[.53,{l:H('b',[.03,-.12,.35],[.8,-1,.2],[-.4,.8,-.5])}]],R:[-.22,-.385,-38],pl:H('b',[-.15,.08,.20],[.2,-1,.6],[.1,.25,-1]),pr:H('b',[.03,-.30,.42],[-.8,-.5,0],[1,0,0]),l:H('m',[.15,.80,.44],[.9,-.1,-.4],[-1,0,0]),r:HR,mi:{l:H('b',[.05,-.12,.36],[.8,-.5,.3],[-.2,.8,-.6]),r:H('b',[-.13,-.32,.25],[-.5,-.6,-.6],[.2,1,0]),pr:[0,-12,0],p:[-.005,.84,-.09],L:S(.14,.33,0,-4,.02)},tx:['Avance le pied gauche. Le poing gauche monte à l’oreille droite, le bras droit protège le bas.','L’avant-bras balaie vers le bas et s’arrête un poing au-dessus du genou. Zenkutsu-dachi, poing droit à la hanche.']},
 {sexe:'m',nom:'Gedan-barai, blocage vers le bas',objets:{},fort:['épaules','triceps','quadriceps'],aide:['fessiers','obliques','dorsaux','avant-bras'],cam:{c:[0,.87,.05],h:2.15,l:1.85,az:44,el:8}});
parade('age-uke',{nom:'Blocage',rv:[1.92,{p:[-.015,.858,-.10],pr:[0,-22,0],sp:[0,-4,0],L:S(.125,.25,1,0,.02),R:S(-.22,-.385,-34),l:H('b',[.06,.0,.40],[1,-.7,.2],[-.7,-.5,-.5])}],R:[-.22,-.385,-38],pl:H('b',[.15,-.27,.17],[.3,-.2,-1],[.9,.4,0]),pr:H('b',[-.01,.10,.42],[-.7,-.7,0],[.4,.6,-.6]),l:H('t',[-.06,.16,.235],[1,-.25,.3],[0,-1,-.25]),r:HR,mi:{l:H('b',[-.0,.0,.33],[.7,-.9,.2],[.7,.1,-.7]),r:H('b',[-.12,-.18,.28],[-.6,-.8,-.4],[-.4,.9,0]),pr:[0,-12,0],p:[-.005,.84,-.09],L:S(.14,.33,0,-4,.02)},tx:['Avance le pied gauche. Le bras droit s’élève devant toi, le gauche passe devant.','L’avant-bras gauche monte au-dessus du front en tournant. Poing droit tiré à la hanche.']},
 {sexe:'f',nom:'Age-uke, blocage vers le haut',objets:{},fort:['épaules','quadriceps'],aide:['triceps','fessiers','obliques','dorsaux'],cam:{c:[0,.83,.05],h:2.0,l:1.75,az:40,el:7}});
parade('soto-uke',{nom:'Blocage',av:[[.5,{l:H('b',[.29,-.20,.25],[1,-.7,-.5],[-.4,1,0])}],[.59,{l:H('b',[.35,-.02,.19],[1,-.9,-.3],[-.4,.6,-.8])}]],R:[-.22,-.385,-38],yp:14,pl:H('b',[.36,.17,-.01],[1,-.9,-.3],[-1,.0,-.4]),pr:H('b',[-.03,-.05,.45],[-.8,-.6,0],[1,0,0]),l:H('m',[.03,1.34,.47],[.35,-1,-.1],[1,0,-.1]),r:HR,mi:{l:H('b',[.24,.08,.30],[.9,-.7,.2],[-.1,.1,-1]),r:H('b',[-.13,-.2,.3],[-.5,-.7,-.5],[.1,1,0]),pr:[0,-10,0],p:[-.005,.84,-.09],L:S(.14,.33,0,-4,.02)},tx:['Avance le pied gauche. Le poing gauche se place derrière l’oreille, coude haut.','L’avant-bras passe de l’extérieur vers le centre, vertical, poing à hauteur d’épaule. Poing droit à la hanche.']},
 {sexe:'m',nom:'Soto-uke, blocage vers l’intérieur',objets:{},fort:['épaules','pectoraux','obliques'],aide:['quadriceps','fessiers','biceps','dorsaux'],cam:{c:[0,.87,.05],h:2.15,l:1.85,az:40,el:8}});
{const O={c:.03};
parade('shuto-uke',{nom:'Blocage',av:[[.53,{l:H('b',[.03,-.12,.35],[.8,-1,.2],[-.4,.8,-.5],{c:.4})}]],R:[-.17,-.36,-82],L:S(.05,.40,0),p:[-.045,.80,-.19],ya:-50,ym:.85,pl:H('b',[-.13,.07,.23],[.2,-1,.6],[-.1,.5,-1],O),pr:H('b',[.0,-.12,.46],[-.8,-.6,0],[1,.2,0],O),l:H('m',[.09,1.25,.31],[.8,-1,.0],[-1,.45,-.35],O),r:H('b',[.02,-.17,.19],[-1,-.45,-.3],[-.3,.1,1],O),mi:{l:H('b',[.07,.02,.36],[.8,-.8,.3],[-.6,.8,-.6],O),r:H('b',[-.06,-.17,.30],[-1,-.6,-.2],[.3,.8,.5],O),pr:[0,-26,0],p:[-.03,.81,-.17],L:S(.07,.27,0,-4,.02)},tx:['Avance le pied gauche. La main gauche ouverte vient près de l’oreille droite, le bras droit pointe devant.','Le tranchant de la main coupe vers l’avant, coude plié. Kokutsu-dachi : le poids reste sur la jambe arrière.']},
 {sexe:'f',nom:'Shuto-uke, blocage du tranchant de la main',objets:{},fort:['épaules','quadriceps'],aide:['triceps','fessiers','obliques','avant-bras'],cam:{c:[-.02,.79,-.05],h:2.0,l:1.75,az:42,el:7}});}
// poings chudan : bras tendu, paume vers le sol
const ZG=(z=0,x=.0)=>H('m',[x,1.20,.75+z],[.8,-.6,0],[-1,0,0],{g:[0,7]}),ZD=(z=0,x=-.0)=>H('m',[x,1.20,.75+z],[-.8,-.6,0],[1,0,0],{g:[0,7]});
{ // GYAKU-ZUKI
  const gar=H('b',[.27,-.12,.40],[.7,-1,0],[-.5,.8,-.2]),dep={...zen,p:[0,.825,.045],pr:[0,-36,0],sp:[0,-8,0],l:gar,r:HR};
  technique('gyaku-zuki',{sexe:'m',nom:'Gyaku-zuki, poing du bras arrière',objets:{},lent:.35,fort:['fessiers','obliques','pectoraux'],aide:['triceps','quadriceps','épaules','dorsaux'],cam:{c:[0,.88,.12],h:2.0,l:2.0,az:-58,el:7},debut:.75,
   etapes:[[0,'Départ','Zenkutsu-dachi gauche, hanche ouverte, poing droit à la hanche.',0],[.45,'Rotation','La hanche droite part en premier, talon arrière au sol.',.58],[.68,'Impact','Bras tendu au niveau du plexus. Le poing gauche revient à la hanche en même temps.',.76],[1.2,'Retour','Reprends la garde sans bouger les pieds.',1.6]],
   K:[[0,dep],[.4,{}],[.58,{pr:[0,-10,0],sp:[0,-12,0],r:H('b',[-.13,-.24,.26],[-.3,-.3,-1],[-.5,1,0]),l:H('b',[.2,-.18,.32],[.5,-.9,-.4],[-.1,1,0])}],
    [.74,{p:[0,.828,.012],pr:[0,4,0],sp:[0,8,0],r:ZD(.05),l:HL}],[1.2,{}],[1.42,{p:[0,.827,.025],pr:[0,-14,0],sp:[0,-4,0],r:H('b',[-.14,-.24,.27],[-.3,-.4,-1],[-.4,1,0]),l:H('b',[.21,-.2,.32],[.6,-.9,-.3],[-.1,1,0])}],[1.75,dep],[2.3,{}]]});
}
{ // OI-ZUKI
  const dep={...zen,l:ZG(.02),r:HR},Z=.86;
  technique('oi-zuki',{sexe:'f',nom:'Oi-zuki, coup de poing en avançant',objets:{},lent:.4,fort:['quadriceps','fessiers','pectoraux'],aide:['triceps','épaules','dorsaux','mollets'],cam:{c:[0,.86,.3],h:1.95,l:2.45,az:-62,el:7,suit:[0,0,0],fs:[0,0,.45]},debut:.95,
   etapes:[[0,'Départ','Zenkutsu-dachi gauche, poing droit à la hanche.',0],[.35,'Pas','Le pied droit passe près du gauche. Les hanches restent à la même hauteur.',.62],[.82,'Impact','Le poing droit arrive en même temps que le pied. Le gauche revient à la hanche.',.95],[1.5,'Retour','Recule d’un pas pour recommencer.',1.85]],
   K:[[0,dep],[.35,{}],[.62,{p:[.02,.832,.42],L:S(.15,.49,8),R:S(-.05,.40,-6,8,.014)}],
    [.80,{p:[.0,.834,.74],L:S(.17,.49,26,8),R:S(-.12,1.10,0,-5,.012),r:H('b',[-.15,-.29,.22],[-.2,-.2,-1],[-.6,1,0]),l:H('b',[.08,-.13,.50],[.8,-.7,0],[-.3,1,0])}],
    [.92,{p:[0,.835,Z],L:S(.20,.49,38),R:S(-.15,1.35,0),r:ZD(Z+.02),l:HL}],[1.5,{}],
    [1.85,{p:[.02,.832,.42],L:S(.17,.49,12),R:S(-.05,.40,-6,4,.02)}],
    [2.1,{p:[.0,.834,.12],L:S(.15,.49,2),R:S(-.19,-.18,-30,16,.014),l:H('b',[.15,-.29,.22],[.2,-.2,-1],[.6,1,0]),r:H('b',[-.08,-.13,.50],[-.8,-.7,0],[.3,1,0])}],[2.25,dep],[2.8,{}]]});
}
{ // URAKEN
  const gar=H('b',[.27,-.10,.38],[.7,-1,0],[-.4,.9,-.2]),dep={p:[-.01,.885,-.02],pr:[0,-48,0],sp:[2,-8,0],rg:[2,0,0],L:S(.10,.36,-12),R:S(-.18,-.31,-55),l:gar,r:HR};
  technique('uraken',{sexe:'m',nom:'Uraken, revers du poing',objets:{},lent:.35,fort:['épaules','triceps'],aide:['trapèzes','avant-bras','quadriceps','obliques'],cam:{c:[0,.98,.15],h:2.1,l:1.85,az:-28,el:8},debut:.76,
   etapes:[[0,'Garde','De profil, pied gauche devant, poing droit à la hanche.',0],[.35,'Armé','Le poing gauche vient devant l’épaule droite, le coude vise la cible.',.58],[.68,'Impact','L’avant-bras se déplie comme un fouet. Frappe avec le dos du poing, à hauteur de tempe.',.76],[.84,'Rappel','Le poing revient aussitôt par le même chemin.',.98]],
   K:[[0,dep],[.3,{}],[.56,{p:[-.015,.88,-.03],pr:[0,-54,0],sp:[2,-10,0],l:H('b',[-.05,.06,.27],[1,.05,.35],[-.1,1,-.2],{g:[2,8]})}],
    [.67,{p:[0,.88,.02],pr:[0,-50,0],l:H('m',[-.12,1.44,.53],[1,-.1,.4],[0,1,-.1],{g:[3,4]})}],
    [.75,{p:[0,.88,.03],pr:[0,-48,0],l:H('m',[.05,1.49,.80],[1,-.5,.1],[0,1,0],{g:[4,2]})}],[.79,{}],
    [.95,{p:[-.01,.88,.0],pr:[0,-52,0],l:H('b',[.0,.05,.30],[1,-.05,.4],[-.1,1,-.2],{g:[2,6]})}],[1.35,dep],[2.0,{}]]});
}
// garde de kumité pour les coups de pied
const KL=H('b',[.17,-.14,.36],[.6,-1,-.1],[-.3,.9,-.3]),KR=H('b',[-.15,-.22,.22],[-.6,-1,-.3],[.3,.9,-.3]);
{ // MAE-GERI
  const dep={...zen,p:[0,.827,.03],pr:[0,-22,0],sp:[0,-4,0],l:KL,r:H('b',[-.19,-.14,.23],[-.7,-1,-.4],[.3,.9,-.3])};
  technique('mae-geri',{sexe:'m',nom:'Mae-geri, coup de pied de face',objets:{},lent:.35,fort:['quadriceps','fléchisseurs'],aide:['abdos','fessiers','mollets'],cam:{c:[0,.92,.42],h:2.1,l:2.5,az:-66,el:6},debut:.83,
   etapes:[[0,'Départ','Zenkutsu-dachi gauche, buste droit.',0],[.4,'Armé','Monte le genou droit devant toi, talon près de la fesse, orteils relevés.',.69],[.74,'Impact','La jambe se détend en fouet, frappe avec l’avant du pied. Pied d’appui à plat.',.83],[.89,'Rappel','Ramène d’abord le talon à la fesse, puis repose le pied derrière.',.97]],
   K:[[0,dep],[.32,{}],[.44,{p:[.05,.85,.15],pr:[0,-12,0],R:S(-.21,-.36,-22,38)}],[.52,{p:[.09,.865,.26],pr:[0,-4,0],R:S(-.17,-.16,-6,58,.07)}],
    [0.69,{p:[.125,.875,.335],pr:[-3,2,0],sp:[5,0,0],L:S(.15,.49,8),R:J(-3,26,0,128,8)}],
    [0.82,{p:[.12,.88,.40],pr:[-14,10,0],sp:[9,0,0],L:S(.15,.49,14),R:J(-1,15,0,5,34)}],[0.85,{}],
    [0.97,{p:[.125,.875,.35],pr:[-4,3,0],sp:[6,0,0],R:J(-3,26,0,126,10)}],
    [1.15,{p:[.09,.865,.23],pr:[0,-6,0],sp:[0,-2,0],L:S(.15,.49,6),R:S(-.16,-.10,-10,40,.12)}],[1.35,{p:[.02,.835,.07],pr:[0,-18,0],L:ZL,R:S(-.22,-.385,-34,10)}],[1.5,dep],[2.15,{}]]});
}
{ // YOKO-GERI
  const dep={p:[0,.968,-.0],pr:[0,0,0],sp:[0,0,0],rg:[2,-68,0],L:S(.09,.10,10),R:S(-.09,.10,-10),l:H('b',[.17,-.20,.30],[.6,-1,-.3],[-.3,1,0]),r:H('b',[-.19,-.20,.30],[-.6,-1,-.3],[.3,1,0])};
  technique('yoko-geri',{sexe:'f',nom:'Yoko-geri, coup de pied latéral',objets:{},lent:.4,fort:['fessiers','quadriceps'],aide:['obliques','abdos','adducteurs','mollets'],cam:{c:[-.22,.88,.05],h:1.95,l:2.15,az:14,el:7},debut:.86,
   etapes:[[0,'Départ','De profil à la cible, regard par-dessus l’épaule.',0],[.35,'Armé','Monte le genou droit devant toi, le pied près du genou gauche.',.62],[.78,'Impact','Tends la jambe sur le côté. Frappe avec le tranchant du pied, talon en avant, pied d’appui pivoté.',.87],[.98,'Rappel','Replie le genou avant de reposer le pied.',1.08]],
   K:[[0,dep],[.3,{p:[.03,.965,0]}],[.42,{p:[.075,.955,.0],R:S(-.085,.10,-8,42)}],
    [.64,{p:[.085,.955,.0],pr:[0,8,-6],sp:[4,0,-2],L:S(.09,.10,34),R:J(-22,14,0,122,-5)}],
    [.76,{rg:[3,-54,-6],p:[.075,.955,.0],pr:[6,18,-26],sp:[2,0,2],L:S(.09,.10,62),R:J(-66,6,56,62,-5)}],
    [.86,{p:[.10,.966,.01],pr:[9,22,-44],sp:[0,0,6],rg:[4,-42,-14],L:S(.09,.10,84),R:J(-90,3,96,4,-8),r:H('b',[-.27,-.50,.15],[-.6,-.3,-1],[.3,.9,.3]),l:H('b',[.10,-.12,.27],[.6,-1,-.2],[-.3,1,0])}],[.91,{}],
    [1.08,{p:[.085,.955,.0],pr:[2,12,-12],sp:[3,0,0],rg:[2,-62,-2],L:S(.09,.10,50),R:J(-30,14,14,118,-5),l:dep.l,r:dep.r}],
    [1.3,{p:[.07,.955,.0],pr:[0,2,-2],sp:[0,0,0],L:S(.09,.10,22),R:S(-.088,.10,-8,34,.03)}],[1.5,{...dep,p:[.02,.966,0]}],[2.1,dep]]});
}
{ // USHIRO-GERI
  const dep={p:[0,.90,-.0],pr:[2,-36,0],sp:[3,-6,0],rg:[3,0,0],L:S(.08,.33,-14),R:S(-.15,-.30,-48,10),l:KL,r:KR};
  technique('ushiro-geri',{sexe:'m',nom:'Ushiro-geri, coup de pied arrière',objets:{},lent:.35,fort:['fessiers','ischios','quadriceps'],aide:['lombaires','obliques','mollets'],cam:{c:[.02,.95,.5],h:2.1,l:2.6,az:-74,el:7},debut:.95,
   etapes:[[0,'Garde','Pied gauche devant, regard sur la cible.',0],[.3,'Rotation','Pivote sur le pied gauche, dos à la cible. Regarde par-dessus l’épaule droite.',.55],[.6,'Armé','Genou droit replié, pied près du genou gauche.',.76],[.86,'Impact','Tends la jambe droit derrière toi, talon en avant, orteils vers le bas.',.95],[1.08,'Retour','Replie la jambe et reviens en garde.',1.4]],
   K:[[0,dep],[.28,{p:[.02,.895,.06]}],
    [.44,{p:[.06,.895,.19],pr:[6,-84,0],sp:[4,-6,0],rg:[4,-30,0],L:S(.08,.33,-62,10),R:S(-.14,-.27,-84,44)}],
    [.58,{p:[.10,.905,.32],pr:[14,-136,0],sp:[5,-18,0],rg:[8,-190,0],L:S(.08,.33,-118,12),R:S(-.05,-.05,-122,46,.10)}],
    [.76,{p:[.125,.93,.43],pr:[30,-166,0],sp:[6,-26,0],rg:[12,-262,0],L:S(.08,.33,-158,8),R:J(178,-34,0,118,5),l:H('b',[.13,-.14,.27],[.5,-1,-.3],[-.3,.9,-.3]),r:H('b',[-.15,-.18,.24],[-.5,-1,-.3],[.3,.9,-.3])}],
    [.94,{p:[.135,.945,.43],pr:[58,-172,0],sp:[-6,-26,0],rg:[14,-268,0],L:S(.08,.33,-166,8),R:J(-6,3,180,5,-6),r:H('b',[-.19,-.28,.14],[-.5,-.4,-1],[.0,.9,.4])}],[1.0,{}],
    [1.18,{p:[.125,.93,.43],pr:[30,-160,0],sp:[6,-22,0],rg:[12,-250,0],L:S(.08,.33,-152,8),R:J(182,-34,0,112,5),r:H('b',[-.15,-.18,.24],[-.5,-1,-.3],[.3,.9,-.3])}],
    [1.4,{p:[.09,.905,.30],pr:[12,-112,0],sp:[4,-10,0],rg:[6,-120,0],L:S(.08,.33,-96,10),R:S(-.06,-.06,-104,38,.09),l:KL,r:KR}],
    [1.6,{p:[.04,.895,.12],pr:[4,-62,0],sp:[3,-6,0],rg:[4,-10,0],L:S(.08,.33,-42,8),R:S(-.15,-.30,-62,20)}],[1.85,dep],[2.4,{}]]});
}
}
