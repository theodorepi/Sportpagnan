{ // ---------- LOT P2 : prévention, hanches, chevilles, tronc et cou ----------
// Squelette sans image : mêmes calculs que le personnage, pour placer le corps à partir de ses appuis (repris du lot C3)
const SK={},sk=s=>SK[s]??=(()=>{const q=Object.create(Perso.prototype);q.h={};for(const k of OS)q.h[k]=V(...C[s].h[k]);q.bones=OS.map(()=>({matrixWorld:{compose(){}}}));q.repos();return q})();
const calc=(s,o)=>{const q=sk(s),k=piste([[0,o],[1,o]]).K[0].o;q.pose(k);q.o=k;return q};
// centre de masse (segments pondérés)
const masse=q=>{const p=q.p,c=V();let W=0;const a=(k,w)=>{c.addScaledVector(p[k],w);W+=w},m=(i,j,w,t=.5)=>{a(i,w*(1-t));a(j,w*t)};m('root','spine02',26);m('spine03','spine01',17);a('head',8);for(const s of'LR'){const g=k=>k+'.'+s;m(g('upperleg01'),g('lowerleg01'),10,.43);m(g('lowerleg01'),g('foot'),4.5,.43);m(g('foot'),g('toe1-1'),1.5);m(g('upperarm01'),g('lowerarm01'),2.7);m(g('lowerarm01'),g('wrist'),1.6);a(g('finger3-1'),.6)}return c.divideScalar(W)};
const LB={m:0,f:0};for(const s of'mf'){const h=C[s].h,d=(a,b)=>V(...h[a]).distanceTo(V(...h[b]));LB[s]=d('upperarm01.L','lowerarm01.L')+d('lowerarm01.L','wrist.L')}
const JB={m:.9142,f:.8371}; // jambe tendue, hanche à cheville
const sgn=c=>c==='L'?1:-1,liss=u=>u*u*(3-2*u);
// bassin déplacé pour amener le centre de masse à la verticale de [x,z] (null = libre) ; y : hauteur ou fonction du bassin
const aplomb=(s,B,y,[cx,cz],p=[0,1,0])=>{const Y=q=>typeof y==='function'?y(q):y;p=[p[0],Y(p),p[2]];for(let i=0;i<12;i++){const m=masse(calc(s,B(p)));p=[cx==null?p[0]:p[0]+(cx-m.x)*1.1,p[1],cz==null?p[2]:p[2]+(cz-m.z)*1.1];p[1]=Y(p)}return B(p)};
const cale=(s,B,os,[y,z],p=[0,1,0])=>{for(let i=0;i<4;i++){const v=calc(s,B(p)).p[os];p=[p[0],p[1]+y-v.y,p[2]+z-v.z]}return B(p)};
// appui de l'avant-pied pour une cheville et une orientation données ; ref évite les tours complets
const pres=(v,r)=>{v/=D2R;while(v-r>180)v-=360;while(v-r<-180)v+=360;return v};
const fq=(s,c,an,q,ref=[0,0,0])=>{const b=V(...an).add(sk(s).r[c].ball.clone().applyQuaternion(q)),E=new THREE.Euler().setFromQuaternion(q,'YXZ');return[b.x,b.y,b.z,pres(E.x,ref[0]),pres(E.y,ref[1]),pres(E.z,ref[2])]};
const chevf=(s,c,f)=>V(f[0],f[1],f[2]).sub(sk(s).r[c].ball.clone().applyQuaternion(euler(f[3],f[4],f[5]||0)));
// pied posé sur l'arrière du talon : point de contact [x,z], pointe relevée de P (négatif)
const talon=(s,c,[x,z],P,ou=0,y=0)=>{const h=C[s].h['foot.L'],k=(C[s].h['toe1-1.L'][2]-h[2])/.155,q=euler(P,ou,0);return fq(s,c,V(x,y+.03,z).sub(V(0,-h[1]+.03,-.045*k).applyQuaternion(q)).toArray(),q,[P,ou,0])};
// bras presque tendu dans une direction, à partir de l'épaule réelle ; o contient déjà e, t et w
const bras=(s,o,c,dir,ext=.993)=>{const d=V(...dir).normalize(),h='h'+c;let q=calc(s,o),H=q.p['upperarm01.'+c].clone().addScaledVector(d,LB[s]*1.1);for(let i=0;i<9;i++){q=calc(s,{...o,[h]:H.toArray()});const r=q.r[c],W=H.clone().sub(r.grip.clone().lerp(r.palm,cl(q.o['w'+c][1])).applyQuaternion(q['qm'+c]));H.add(q.p['upperarm01.'+c].clone().addScaledVector(d,ext*LB[s]).sub(W))}return{[h]:H.toArray()}};
// les deux bras, posture naturelle le long du corps ou un peu écartés : th vers l'avant, ec vers le côté (degrés)
const ballants=(s,o,L,R=L,ext=.982)=>{const e={};for(const[c,[th,ec,x=ext]]of[['L',L],['R',R]]){const g=sgn(c),d=[g*s_(ec),-c_(ec)*c_(th),c_(ec)*s_(th)];Object.assign(e,{['e'+c]:[g*.35,-s_(th),-c_(th)],['t'+c]:[-g*.12,s_(th),c_(th)],['w'+c]:[0],['c'+c]:[.2]});e['d'+c]=[d,x]}const{dL,dR,...a}=e,b={...o,...a};return{...b,...bras(s,b,'L',...dL),...bras(s,b,'R',...dR)}};
// deux mains superposées sur une poignée : centre C0, axe de la poignée, épaules écartées lat
const paire=(C0,ax,lat=[1,0,0])=>{const A=V(...ax).normalize(),l=V(...lat).normalize(),P=V(...C0),e=g=>l.clone().multiplyScalar(g*.9).addScaledVector(A,-.65).toArray();return{hL:P.clone().addScaledVector(A,.043).toArray(),hR:P.clone().addScaledVector(A,-.043).toArray(),tL:A.toArray(),tR:A.toArray(),eL:e(1),eR:e(-1),w:[0],c:[1]}};
// idem, bras presque tendus dans la direction d depuis le milieu des épaules
const devant=(s,o,d,ext=.975)=>{const D=V(...d).normalize(),q0=calc(s,o),lat=V(1,0,0).applyQuaternion(q0.chest);D.addScaledVector(lat,-lat.dot(D)).normalize();lat.addScaledVector(D,-lat.dot(D)).normalize();const ax=D.clone().cross(lat).normalize();if(ax.y<0)ax.negate();let R=LB[s]*1.05,r;for(let i=0;i<9;i++){const q=calc(s,r?{...o,...r}:o),m=q.p['upperarm01.L'].clone().add(q.p['upperarm01.R']).multiplyScalar(.5);if(r){let mx_=0;for(const c of'LR'){const H=V(...r['h'+c]),W=H.sub(q.r[c].grip.clone().applyQuaternion(q['qm'+c]));mx_=Math.max(mx_,W.distanceTo(q.p['upperarm01.'+c]))}R+=ext*LB[s]-mx_}r=paire(m.addScaledVector(D,R).toArray(),ax.toArray(),lat.toArray())}return{...o,...r}};
// les poses se calculent à l'ouverture du geste
const pret=(id,o,f)=>{ajoute(id,{T:[.5,1,.5,1],n:[[],[],[],[]],...o,k:[[0,{}],[1,{}]]});Object.defineProperty(EX[EX.length-1],'k',{configurable:true,enumerable:true,get(){const v=f();Object.defineProperty(this,'k',{value:v,writable:true,configurable:true,enumerable:true});return v}})},aller=(id,o,f)=>pret(id,o,()=>cycle(f(),o.T));
const tenue=(id,o,f,{D=3.2}={})=>pret(id,{debut:1,...o,n:[...o.n,[],[]],etapes:[[0,...o.n[0],.4],[D/2,...o.n[1],D/2+.4]]},()=>{const a=f(0),b=f(1);return[[0,a],[D/2,b],[D,a]]});
const PLAT=[0,1,0,0,1];

// ---- Matériel ----
// câble ou élastique tenu à deux mains, montant sur le côté : {de:[x,y,z], col:[x,z,h], bande:1}
OBJ.p2_cable=o=>{const g=new THREE.Group(),A=V(...o.de),[x,z,H]=o.col,b=o.bande;g.add(post(x,0,H,z,NOIR,.08),mesh(new THREE.BoxGeometry(.4,.03,.5),NOIR,x,.015,z));
  if(b){const r=axe(cyl(.05,.05,ACIER,'y'));r.position.set(x,A.y,z);g.add(r)}else{const r=cyl(.045,.025,GRIS,'z');r.position.copy(A);g.add(r,tige(.022,NOIR).relie(V(x,A.y+.03,z),V(A.x,A.y+.03,A.z)))}
  const h=tige(.014,b?BLEU:ACIER),s1=tige(b?.008:.006,b?BLEU:ACIER),s2=tige(b?.008:.006,b?BLEU:ACIER),c=tige(b?.010:.004,b?BLEU:NOIR,10);g.add(h,s1,s2,c);
  g.userData.maj=p=>{const m=p.mainL.clone().add(p.mainR).multiplyScalar(.5),u=p.mainL.clone().sub(p.mainR).normalize(),E=b?V(x+Math.sign(m.x-x)*.045,A.y,z):A,d=E.clone().sub(m).normalize(),n=m.clone().addScaledVector(d,.17),a=m.clone().addScaledVector(u,.095),q=m.clone().addScaledVector(u,-.095);h.relie(a,q);s1.relie(a,n);s2.relie(q,n);c.relie(n,E)};return g};
// banc étroit placé en travers sous une cheville : {x,z,y,w,l}
OBJ.p2_banc=o=>{const g=new THREE.Group(),w=o.w||.28,l=o.l||1.05,z=o.z||0,a=bloc(w,.07,l,COUS);a.position.set(o.x,o.y-.035,z);g.add(a);for(const q of[z-l/2+.1,z+l/2-.1])g.add(mesh(new THREE.BoxGeometry(.4,.035,.05),GRIS,o.x,.018,q),post(o.x,.03,o.y-.07,q));return g};
// étoile au sol : lignes partant du pied d'appui, dans les directions données (degrés, 0 = devant, 90 = à gauche)
OBJ.p2_etoile=o=>{const g=new THREE.Group();for(const a of o.dir){const l=o.l||.9,m=mesh(new THREE.PlaneGeometry(.022,l),BLANC),q=axe(m);m.rotation.x=-Math.PI/2;m.position.set(0,0,l/2);m.castShadow=false;q.position.set(o.x,.003,o.z);q.rotation.y=a*D2R;g.add(q)}return g};
// bande autour de l'avant-pied gauche, attachée à un plot au sol
OBJ.p2_bandepied=o=>{const g=new THREE.Group(),A=V(...o.de),n=22,L=Array.from({length:n},()=>{const t=tige(.008,BLEU,8);g.add(t);return t}),c=tige(.010,BLEU,10);g.add(c,post(A.x,0,A.y+.12,A.z,NOIR,.07),mesh(new THREE.BoxGeometry(.34,.03,.34),NOIR,A.x,.015,A.z));
  g.userData.maj=p=>{const q=p.q['foot.L'],P=p.p['foot.L'],f=a=>V(-.010+.050*Math.cos(a),-.050+.038*Math.sin(a),.108).applyQuaternion(q).add(P);let a=f(0),B=a;L.forEach((t,i)=>{const b=f((i+1)/n*2*Math.PI);t.relie(a,b);if(b.distanceTo(A)<B.distanceTo(A))B=b;a=b});c.relie(B,A)};return g};

{ // PLANCHE COPENHAGUE
  const s='m',r=86,yb=.42,O={x:.86,y:yb,w:.28,l:1.05,z:.06};
  tenue('planche-copenhague',{sexe:s,objets:{p2_banc:O,tapis:{w:1.0,l:.8,x:-.42,z:.1}},fort:['adducteurs','obliques'],aide:['abdos','épaules','fessiers'],cam:{c:[.1,.42,.05],h:1.25,l:2.2,az:24,el:10},
   n:[['Position','Coude sous l’épaule, cheville du haut sur le banc, corps droit.'],['Maintien','Appuie la jambe du haut dans le banc, bassin haut et aligné, respire.']]},b=>{
    const hp=(p,g)=>V(p[0]+g*.1094*c_(r),p[1]+g*.1094*s_(r),p[2]-.0),L=JB[s]*.9955;
    const B=p=>{const J=(c,y,z)=>{const h=hp(p,sgn(c)),dy=h.y-y,be=Math.asin(dy/L)/D2R,an=[h.x+Math.sqrt(L*L-dy*dy-z*z),y,p[2]+z];return{['f'+c]:fq(s,c,an,euler(0,0,90-be).multiply(euler(6,0,0)),[0,0,80]),['k'+c]:[0,0,1]}};
      const o={p,pr:[0,0,r],sp:[0,0,0],hd:[0,0,0],...J('L',yb+.05,.03),...J('R',.262,.06),eR:[0,-1,-.4],tR:[0,1,0],wR:[0],cR:[1],hL:[p[0]+.13,p[1]+.235,.02],eL:[.1,.4,-1],tL:[.3,.2,1],wL:[0],cL:[.15]},S=calc(s,o).p['upperarm01.R'];
      return{...o,hR:[S.x+.02,.058,S.z+.30],hL:[S.x+.60,S.y+.36,.03]}};
    let p=[0,.52,0];for(let i=0;i<6;i++){const E=calc(s,B(p)).p['lowerarm01.R'];p=[p[0],p[1]+.060-E.y,0]}
    return B([p[0],p[1]+.003*b,0])});
}
{ // PONT ISCHIOS TALONS ÉLOIGNÉS
  const s='f',Z=-.48,H=talon(s,'L',[.10,.765],-34,4,.021),F=u=>{const a=mix(-91,-114,u),B=p=>({p,pr:[a],sp:[mix(1,-2,u)],hd:[mix(3,29,u)],f:H,k:[.12,1,.3],h:[.30,.047,Z+.56],e:[1,.25,0],t:IN,w:PLAT,c:[.02]});return cale(s,B,'neck01',[mix(.115,.122,u),Z])};
  aller('pont-ischios-talons-eloignes',{sexe:s,objets:{tapis:{w:.8,l:2.05,z:.03}},fort:['ischios'],aide:['fessiers','lombaires','mollets'],cam:{c:[0,.24,.08],h:.95,l:1.95,az:66,el:10},T:[.5,1.2,1.0,1.6],
   n:[['Départ','Talons loin des fessiers, pointes relevées, genoux à peine pliés.'],['Montée','Enfonce les talons dans le sol et monte le bassin.'],['Haut','Bassin haut, corps en ligne, tiens une seconde.'],['Descente','Redescends lentement sans rapprocher les talons.']]},()=>F);
}
{ // ÉQUILIBRE SUR UNE JAMBE
  const s='f',X=.07,fL=[X,0,.1,0,5,0];
  pret('equilibre-sur-une-jambe',{sexe:s,objets:{},fort:['mollets','fessiers'],aide:['quadriceps','abdos','obliques'],cam:{c:[0,.86,.05],h:1.95,l:1.4,az:32,el:6},debut:3,
   etapes:[[0,'Départ','Pieds sous les hanches, regard droit devant.',.3],[.7,'Transfert','Passe le poids sur un pied, puis lève l’autre genou.',1.5],[2.1,'Équilibre','Reste grand, bassin horizontal. Ferme les yeux pour corriger davantage.',3.2],[5.4,'Retour','Repose le pied sans bruit, puis change de jambe.',6.1]]},()=>{
    const P=({cx,u=0,fR,a=0,k=0,rl=0,br=12,y=.910,kR=[-.08,0,1],br2=br})=>{const B=p=>{const q=fR||jambe(F_,p,-.093,a,k,12);const o={p,pr:[1,0,rl],sp:[0,0,-rl*1.5],hd:[-1,0,rl*.6],fL:[X,0,.1,0,5,0],kL:[.06,0,1],fR:q,kR};return ballants(s,o,[8,br],[8,br2])};return aplomb(s,B,y,[cx,.045])};
    const S=[-.07,0,.1,0,-5,0],T=(x,rl,b1,b2,d=0)=>P({cx:x,a:58+d,k:86+d,rl,br:b1,br2:b2,y:.910,kR:[-.05,.7,1]});
    return[[0,P({cx:0,fR:S})],[.7,P({cx:0,fR:S})],[1.15,P({cx:.05,fR:[-.07,0,.1,8,-5,0],br:16})],[1.5,P({cx:.066,a:24,k:52,br:24,kR:[-.05,.2,1]})],[2.1,T(.070,0,28,28)],[2.7,T(.073,-.8,27,30,1)],[3.3,T(.067,.9,31,26,-1)],[3.9,T(.072,-.5,28,29,.5)],[4.5,T(.069,.5,29,27)],[5.3,T(.070,0,28,28)],[5.85,P({cx:.066,a:24,k:52,br:22,kR:[-.05,.2,1]})],[6.25,P({cx:.05,fR:[-.07,0,.1,8,-5,0],br:16})],[6.8,P({cx:0,fR:S})],[7.2,P({cx:0,fR:S})]]});
}
{ // ÉQUILIBRE EN ÉTOILE
  const s='m',C0=[0,.045],DR=[0,-90,-135,135];
  pret('equilibre-en-etoile',{sexe:s,objets:{p2_etoile:{x:0,z:.045,l:.95,dir:[0,45,90,135,180,-135,-90,-45]}},fort:['fessiers','quadriceps'],aide:['mollets','ischios','abdos'],cam:{c:[-.03,.74,0],h:2.25,l:2.1,az:-34,el:20},debut:1.35,
   etapes:[[0,'Départ','En appui sur un pied au centre, mains sur les hanches.',.25],[.5,'Devant','Fléchis le genou d’appui et effleure la ligne le plus loin possible.',1.35],[2.2,'Côté','Reviens au centre, puis touche sur le côté.',3.1],[3.95,'Derrière','Penche un peu le buste, talon d’appui au sol.',4.85],[5.7,'Croisé derrière','Passe la jambe derrière l’appui, genou dans l’axe du pied.',6.6]]},()=>{
    const pose=(y,a,fR,kR,rl=0,yw=0)=>{const B=p=>{const q=euler(a,yw,rl),m=v=>V(...v).applyQuaternion(q),o={p,pr:[a,yw,rl],sp:[a*.12,0,-rl*.5],hd:[-a*.55,0,0],fL:[0,0,.1,0,3,0],kL:[.04,0,1],fR,kR};for(const c of'LR'){const g=sgn(c);o['h'+c]=m([g*.193,.105,.055]).add(V(...p)).toArray();o['e'+c]=m([g,.12,-.55]).toArray();o['t'+c]=m([0,1,-.25]).toArray();o['w'+c]=[0,1,...m([-g*.42,-.42,.8]).toArray()];o['c'+c]=[.12]}return o};return aplomb(s,B,y,C0)};
    // plus longue portée possible, jambe libre presque tendue
    const touche=(dir,y,a,P,ou,rl,yw,kR)=>{let r=.6,o;for(let i=0;i<8;i++){const x=r*s_(dir),z=C0[1]+r*c_(dir);o=pose(y,a,[x,.012,z,P,ou,0],kR,rl,yw);const q=calc(s,o),h=q.p['upperleg01.R'],an=chevf(s,'R',o.fR),d=h.distanceTo(an);r+=(.985*JB[s]-d)*1.0;r=cl(r,.3,1.1)}return o};
    const haut=pose(.945,3,[-.115,.05,.05,18,-4,0],[-.1,0,1]),K=[[0,haut],[.45,haut]],A=[touche(DR[0],.80,4,26,-2,0,0,[-.05,.6,1]),touche(DR[1],.80,24,34,-14,4,0,[-.5,.2,1]),touche(DR[2],.79,36,52,-10,3,-6,[-.35,-.1,1]),touche(DR[3],.80,34,56,8,-2,6,[.1,-.2,1])];
    A.forEach((o,i)=>{const t=.45+1.75*i,f=o.fR,v=f.map((x,j)=>j===1?.045:j<3?mix(haut.fR[j],x,.62):mix(haut.fR[j],x,.7));if(i===3){v[0]=-.06;v[2]=-.36}const m=pose(mix(.945,o.p[1],.55),mix(3,o.pr[0],.55),v,mx(haut.kR,o.kR,.6),(o.pr[2])*.5,o.pr[1]*.5);
      K.push([t+.42,m],[t+.86,o],[t+1.02,o],[t+1.42,m],[t+1.75,haut])});K.push([7.8,haut]);return K});
}
{ // MOLLETS EXCENTRIQUES
  const s='f',y=.14,zf=.14,fx=.07;
  pret('mollets-excentriques',{sexe:s,objets:{box:{w:.6,h:y,l:.3,z:.235},barrebasse:{y:1.12,z:.38,l:1.1}},fort:['mollets'],aide:[],cam:{c:[0,.95,.18],h:2.2,l:1.5,az:118,el:5},debut:4.2,
   etapes:[[0,'Départ','Avant des pieds sur la marche, talons sous le bord.',.2],[.4,'Montée à deux pieds','Monte vite sur la pointe des deux pieds.',1.4],[1.7,'Transfert','Tout le poids sur un seul pied, l’autre se décolle.',2.3],[2.4,'Descente','Freine pendant 4 secondes, genou tendu, jusqu’à l’étirement.',4.6],[6.5,'Retour','Repose l’autre pied pour remonter à deux.',7.1]]},()=>{
    const P=(pl,cx,R)=>{const fL=[fx,y,zf,pl,4,0],an=chevf(s,'L',fL),yh=p=>an.y+Math.sqrt((JB[s]*.994)**2-(p[0]+.0932-an.x)**2-(p[2]-an.z)**2);const B=p=>{const o={p,pr:[2],hd:[0],fL,kL:[.03,0,1],...(R?{fR:jambe(F_,p,-.095,R[0],R[1],R[2]),kR:[-.05,0,1]}:{fR:[-fx,y,zf,pl,-4,0],kR:[-.03,0,1]}),h:[.2,1.12,.38],e:[.6,-.8,-.7],t:IN,w:[0],c:[.9]};return o};return aplomb(s,B,yh,[cx,mix(.085,.125,ss(-17,40,pl))])};
    const K=[[0,P(-17,0)],[.4,P(-17,0)],[.75,P(2,0)],[1.15,P(32,0)],[1.4,P(40,0)],[1.7,P(40,0)],[2.0,P(40,.045,[8,34,20])],[2.4,P(40,.062,[6,58,22])]];
    for(let i=1;i<=8;i++)K.push([2.4+i*.5,P(mix(40,-17,ss(-.18,1.18,i/8)),.064,[6,60,22])]);
    K.push([6.6,P(-17,.062,[6,58,18])],[6.95,P(-17,.045,[14,36,-6])],[7.3,P(-17,0)],[7.6,P(-17,0)]);return K});
}
{ // RELEVÉS DE POINTE AU MUR
  const s='m',zw=-.30,pz=zw+.10,dz=.27,F=u=>{const P=mix(0,-27,u),fp=talon(s,'L',[.10,pz+dz-.045],P,5,-.0004*P),an=chevf(s,'L',fp),y=an.y+Math.sqrt((JB[s]*.993)**2-(an.z-pz)**2);return ballants(s,{p:[0,y,pz],pr:[-1],hd:[1],f:fp,k:[.04,.2,1]},[3,9])};
  aller('releves-de-pointe-au-mur',{sexe:s,objets:{mur:{z:zw}},fort:['tibial'],aide:[],cam:{c:[0,.86,.0],h:2.1,l:1.4,az:66,el:6},T:[.5,.9,.7,1.3],
   n:[['Départ','Dos et fessiers au mur, talons un pas devant, jambes tendues.'],['Montée','Lève les avant-pieds vers les tibias, talons au sol.'],['Haut','Une seconde de pause, pointes le plus haut possible.'],['Descente','Repose les pointes lentement, sans les laisser claquer.']]},()=>F);
}
{ // ÉVERSION À L'ÉLASTIQUE
  const s='f',p=[0,.097,-.12],an=[.115,.098,p[2]+.829],de=[-.62,.17,an[2]+.07];
  aller('eversion-a-l-elastique',{sexe:s,objets:{tapis:{w:.75,l:1.7,x:.05,z:.05},p2_bandepied:{de}},fort:['fibulaires'],aide:[],cam:{c:[-.13,.36,.24],h:1.15,l:1.65,az:22,el:20},T:[.6,1.3,.6,1.9],
   n:[['Départ','Assis, jambe tendue, élastique autour de l’avant-pied, tendu vers l’intérieur.'],['Rotation','Tourne la plante du pied vers l’extérieur, lentement.'],['Fin','Tiens une seconde, le genou et la hanche ne bougent pas.'],['Retour','Freine l’élastique jusqu’au départ.']]},()=>u=>{
    const q=euler(0,0,-mix(-9,16,u)).multiply(euler(-68,0,0)).multiply(euler(0,0,mix(-12,24,u)));
    return{p,pr:[-20],sp:[6],hd:[14],fL:fq(s,'L',an,q,[-68,0,0]),kL:[.02,1,.1],fR:[-.15,.012,.36,0,-10,0],kR:[-.2,1,.5],h:[.23,.047,-.46],e:[.5,.1,-1],t:[1,0,.35],w:[0,1,.35,0,-1],c:[.04]}});
}

{ // SAUT ET RÉCEPTION SUR UNE JAMBE
  const s='m',Z0=-.42,Z1=.42,t0=1.22,v=1.62,g=9.81,TV=.37,y0=1.045,X=.05;
  pret('saut-et-reception-sur-une-jambe',{sexe:s,fondu:1,lent:.65,objets:{},fort:['quadriceps','fessiers','mollets'],aide:['ischios','abdos'],cam:{c:[0,.95,.02],h:2.35,l:2.2,az:66,el:6},debut:2.6,
   etapes:[[0,'Appel','Sur une jambe, fléchis et ramène les bras derrière toi.',.85],[1.0,'Saut','Saute vers l’avant avec la même jambe.',t0+.17],[t0+TV-.02,'Réception','Amortis sans bruit, genou dans l’axe des orteils.',t0+TV+.22],[2.3,'Fige','Reste immobile 3 secondes, bassin horizontal.',3.2],[4.5,'Retour','Redresse-toi, puis repose l’autre pied.',5.2]]},()=>{
    const P=({z,y,x=X-.02,a,sp=0,f,fr,arms,dz=0,bal=1,hd})=>{const B=p=>{const o={p,pr:[a,0,0],sp:[sp],hd:[hd??-a*.6],fL:f,kL:[.05,0,1],fR:jambe(M_,p,-.10,fr[0],fr[1],fr[2]??15),kR:[-.05,s_(fr[0]-fr[1]*.5),c_(fr[0]-fr[1]*.5)]};return ballants(s,o,arms,arms,arms[2]||.93)};return bal?aplomb(s,B,y,[x,z]):B([x,y,z])},
      f=(z,P_=0,y=0)=>[X,y,z,P_,4,0],air=(t,o)=>{const p=[X-.02,y0+v*t-g*t*t/2,-.165+1.30*t];return P({y:p[1],z:p[2],bal:0,...o})};
    const pat=(t,P_,dz,y)=>{const p=air(t,{a:0,f:f(0),fr:[0,0],arms:[0,10]}).p;return[X,y,p[2]+dz,P_,4,0]};
    const m0=Z0-.055,m1=Z1-.055,sway=[[0,.0,0],[.45,.004,.8],[.9,-.004,-.7],[1.35,.003,.5],[1.8,0,0]],tl=t0+TV;
    const K=[[0,P({z:m0,y:.965,a:4,f:f(Z0),fr:[14,60],arms:[8,14]})],[.3,P({z:m0,y:.965,a:4,f:f(Z0),fr:[14,60],arms:[8,14]})],
      [.62,P({z:m0+.02,y:.87,a:20,sp:4,f:f(Z0),fr:[8,80],arms:[-22,14]})],[.86,P({z:m0+.05,y:.80,a:33,sp:6,f:f(Z0),fr:[2,90],arms:[-46,14]})],
      [1.02,P({z:-.35,y:.845,a:27,sp:4,f:f(Z0,10),fr:[16,86],arms:[-18,14],bal:0})],[1.13,P({z:-.262,y:.925,a:15,sp:2,f:f(Z0,30),fr:[36,84],arms:[26,14],bal:0})],
      [t0,air(0,{a:6,f:f(Z0,54),fr:[54,80],arms:[64,14]})],
      [t0+.045,air(.045,{a:5.5,f:pat(.045,52,-.235,.055),fr:[53,82],arms:[69,16]})],[t0+.10,air(.10,{a:5,f:pat(.10,44,-.18,.125),fr:[50,82],arms:[72,18]})],[t0+.20,air(.20,{a:6,f:pat(.20,24,-.03,.165),fr:[36,76],arms:[66,26]})],[t0+.30,air(.30,{a:9,f:pat(.30,12,.12,.095),fr:[22,80],arms:[54,32]})],
      [tl,air(TV,{a:13,f:f(Z1,10,.003),fr:[14,82],arms:[44,36]})],
      [tl+.07,P({z:.375,y:.893,a:19,sp:2,f:f(Z1),fr:[8,86],arms:[40,38],bal:0})],[tl+.24,P({z:m1+.03,y:.775,a:34,sp:5,f:f(Z1),fr:[2,92],arms:[44,42]})],
      [tl+.50,P({z:m1+.005,y:.80,a:28,sp:4,f:f(Z1),fr:[4,90],arms:[36,40]})],
      ...sway.map(([t,x,r])=>[tl+.75+t,P({z:m1,x:X-.02+x,y:.806+x,a:27+r,sp:4,f:f(Z1),fr:[5+r,88],arms:[34+r,40+r]})]),
      [5.0,P({z:m1,y:.93,a:9,f:f(Z1),fr:[10,64],arms:[14,20]})],[5.35,P({z:m1,y:.965,a:4,f:f(Z1),fr:[14,60],arms:[8,14]})],[5.7,P({z:m1,y:.965,a:4,f:f(Z1),fr:[14,60],arms:[8,14]})]];return K});
}
{ // PALLOF PRESS, À LA POULIE ET À L'ÉLASTIQUE
  const n=[['Départ','De profil à l’attache, mains contre le sternum.'],['Poussée','Tends les bras droit devant toi, sans laisser le buste tourner.'],['Maintien','Bras tendus, épaules et bassin de face, expire.'],['Retour','Ramène les mains au sternum en contrôlant.']];
  const F=(s,p,f,k,y,z0)=>{const o={p,pr:[2],hd:[-2],f,k,g:[-4,0]},d=devant(s,o,[0,.0,1],.985),z1=(d.hL[2]+d.hR[2])/2,y1=(d.hL[1]+d.hR[1])/2;return u=>({...o,...paire([0,mix(y,y1,u),mix(z0,z1,u)],[0,1,0]),e:[1,mix(-.75,-.6,u),mix(-.35,-.1,u)],g:[-4,mix(-6,4,u)]})};
  aller('pallof-press',{sexe:'m',objets:{p2_cable:{de:[-1.02,1.30,.42],col:[-1.2,.42,2.1]}},fort:['obliques','abdos'],aide:['fessiers','épaules'],cam:{c:[-.34,1.06,.2],h:2.4,l:2.15,az:34,el:9},T:[.5,1.2,1.1,1.3],n},()=>F('m',[0,.965,-.02],[.19,0,.1,0,8,0],[.2,0,1],1.305,.215));
  aller('pallof-press-elastique',{sexe:'f',objets:{p2_cable:{de:[1.1,1.18,.36],col:[1.15,.36,1.9],bande:1}},fort:['obliques','abdos'],aide:['fessiers','épaules'],cam:{c:[.36,.96,.18],h:2.15,l:2.05,az:-34,el:9},T:[.5,1.2,1.1,1.3],n},()=>F('f',[0,.888,-.02],[.18,0,.1,0,8,0],[.2,0,1],1.19,.175));
}
{ // DEAD BUG
  const s='f',p=[0,.113,0],lg=(c,a,k,pf)=>({['f'+c]:jambe(F_,p,sgn(c)*.085,a,k,pf),['k'+c]:[sgn(c)*.03,s_(a-k*.5),c_(a-k*.5)]}),br=(c,th)=>({['e'+c]:[sgn(c),0,0],['t'+c]:[0,-s_(th),-c_(th)],['w'+c]:[0],['c'+c]:[.12]}),dir=(c,th)=>[sgn(c)*-.03,c_(th),-s_(th)];
  const F=u=>{const th=mix(1,83,u),o={p,pr:[-90],sp:[2],hd:[4],...lg('L',180,90,4),...lg('R',mix(180,97,u),mix(90,6,u),mix(4,10,u)),...br('L',th),...br('R',1)};return{...o,...bras(s,o,'L',dir('L',th)),...bras(s,o,'R',dir('R',1))}};
  aller('dead-bug',{sexe:s,objets:{tapis:{w:.8,l:1.95,z:.04}},fort:['abdos'],aide:['fléchisseurs','obliques'],cam:{c:[0,.36,.02],h:1.15,l:2.35,az:58,el:13},T:[.6,1.6,.5,1.5],
   n:[['Départ','Sur le dos, bras vers le plafond, hanches et genoux à 90°.'],['Extension','Allonge un bras et la jambe opposée, lentement, en soufflant.'],['Bas','Bras et talon juste au-dessus du sol, bas du dos plaqué.'],['Retour','Reviens au départ, puis change de côté.']]},()=>F);
}
// quatre pattes : bras presque tendus et verticaux ; hy = hauteur des hanches, hx = écart des mains
const quatre=(s,hy,hx,ext=.985)=>{const B=(a,z)=>({p:[0,hy,0],pr:[a],h:[hx,.040,z],e:[.5,0,-1],t:IN,w:PLAT,c:[.02]});let z=.45,a=80;const m=(a)=>{let S,W;for(let i=0;i<5;i++){const q=calc(s,B(a,z)),H=V(hx,.040,z);S=q.p['upperarm01.L'];W=H.sub(q.r.L.palm.clone().applyQuaternion(q.qmL));z+=S.z-W.z}return S.distanceTo(W)-ext*LB[s]};let lo=62,hi=96;for(let i=0;i<16;i++){a=(lo+hi)/2;m(a)>0?lo=a:hi=a}return{a,z}};
{ // BIRD DOG
  const s='m',X=.08,Y=.060,hy=Y+.446,k0=93,f0=c=>jambe(M_,[0,hy,0],c*X,0,k0,56);
  aller('bird-dog',{sexe:s,objets:{tapis:{w:.8,l:1.35,z:.0}},fort:['lombaires','fessiers'],aide:['abdos','obliques','épaules','ischios'],cam:{c:[0,.42,.06],h:1.2,l:2.55,az:-62,el:10},T:[.6,1.5,.9,1.5],
   n:[['Départ','À quatre pattes, mains sous les épaules, genoux sous les hanches.'],['Extension','Allonge un bras et la jambe opposée en même temps.'],['Haut','Bras, dos et jambe en ligne, bassin parallèle au sol.'],['Retour','Repose doucement, sans basculer d’un côté.']]},()=>{
    const Q0=quatre(s,hy,.175,.97);
    const at=u=>{const p=[.034*ss(0,.35,u),hy,.012*ss(0,.4,u)],a=-86*u,kn=mix(k0,4,Math.pow(u,1.15)),v=ss(0,.45,u),th=101*u,o={p,pr:[Q0.a],sp:[0],hd:[mix(-14,-8,u)],fR:f0(-1),kR:[0,-1,.25],hL:[.175,.047,Q0.z],eL:[.5,0,-1],tL:IN,wL:PLAT,cL:[.02]};
      if(u<.001)return{...o,fL:f0(1),kL:[0,-1,.25],hR:[-.175,.047,Q0.z],eR:[-.5,0,-1],tR:[1,0,0],wR:PLAT,cR:[.02]};
      o.fL=jambe(M_,p,mix(X,.105,u),a,kn,mix(56,22,u));
      // genou vers l'avant et le bas : perpendiculaire à la ligne hanche, cheville
      const m=a-kn*.5;o.kL=[.02,s_(m),c_(m)];
      const d=[-.02,-c_(th),s_(th)],m2=1-v;Object.assign(o,{eR:[-.6,-.8*s_(th),-.8*c_(th)],tR:mx([1,0,.05],[.12,s_(th),c_(th)],ss(.1,.8,u)),wR:[0,m2,0,.12*v,1],cR:[mix(.02,.1,v)]});
      return{...o,...bras(s,o,'R',d,mix(.985,.90,ss(0,.18,u))+.093*ss(.35,.9,u))}};
    return[0,.08,.18,.3,.42,.55,.68,.8,.9,1].map(x=>[x,at(liss(x))])});
}
{ // ROTATION À LA POULIE ET BÛCHERON
  const pieds=(x,z,t)=>{ // t de 0 (tourné vers la poulie, à droite) à 1 (à l'opposé)
    const gL=1-t,yR=mix(-34,38,t),yL=mix(-42,24,t);return{fR:[-x,0,z,38*ss(.35,1,t),yR,0],fL:[x,0,z,30*ss(.35,1,gL),yL,0],kR:[s_(yR),0,c_(yR)],kL:[s_(yL),0,c_(yL)]}};
  const tour=(s,{y,cx,...o},d,cz)=>aplomb(s,p=>devant(s,{...o,p},d,.985),y,[cx,cz]);
  aller('rotation-a-la-poulie',{sexe:'m',objets:{p2_cable:{de:[-1.34,1.28,.86],col:[-1.52,.86,2.1]}},fort:['obliques'],aide:['abdos','fessiers','épaules'],cam:{c:[-.55,1.02,.3],h:2.45,l:2.95,az:30,el:12},T:[.6,1.1,.4,1.7],
   n:[['Départ','De profil à la poulie, bras tendus vers elle, genoux souples.'],['Rotation','Tourne les hanches puis le tronc, le pied arrière pivote.'],['Fin','Bras tendus devant le sternum, bassin tourné.'],['Retour','Freine le retour, bras toujours tendus.']]},()=>u=>{const h=mix(-38,34,ss(0,.92,u)),c=mix(-24,17,ss(.08,1,u)),az=h+c;return tour('m',{y:mix(.915,.925,u),cx:mix(-.06,.06,u),pr:[5,h],sp:[2,c,0],hd:[-5,0],g:[-3,2],...pieds(.29,.08,u)},[s_(az),-.03,c_(az)],.05)});
  aller('bucheron-a-la-poulie',{sexe:'f',objets:{p2_cable:{de:[-1.05,1.98,.74],col:[-1.23,.74,2.15]}},fort:['obliques','abdos'],aide:['fessiers','dorsaux','épaules'],cam:{c:[-.42,1.06,.25],h:2.55,l:2.8,az:26,el:9},T:[.6,1.0,.35,1.7],
   n:[['Départ','De profil à la poulie, mains en haut du côté de la charge.'],['Tirage','Descends les mains en diagonale, bras presque tendus.'],['Bas','Mains devant la hanche opposée, genoux fléchis, pied arrière pivoté.'],['Retour','Remonte lentement en contrôlant la charge.']]},()=>u=>{const h=mix(-34,34,ss(0,.95,u)),c=mix(-20,22,u),az=mix(-62,52,u),el=mix(36,-52,u);return tour('f',{y:mix(.868,.775,ss(.1,1,u)),cx:mix(-.05,.06,u),pr:[mix(2,20,u),h],sp:[mix(-4,14,u),c,0],hd:[mix(-10,-4,u),0],g:[mix(4,-2,u),2],...pieds(.26,.08,u)},[s_(az)*c_(el),s_(el),c_(az)*c_(el)],.05)});
}
{ // SUPERMAN
  const s='f',F=u=>{const p=[0,mix(.124,.130,u),0],a=mix(-88,-107,u),th=mix(86,113,u),o={p,pr:[mix(90,96,u)],sp:[mix(-2,-32,u)],hd:[mix(-6,-4,u)],f:jambe(F_,p,.09,a,5,58),k:[.03,s_(a-2),c_(a-2)],e:[1,0,0],t:IN,w:[mix(6,0,u)],c:[.06]};return{...o,...bras(s,o,'L',[.06,-c_(th),s_(th)]),...bras(s,o,'R',[-.06,-c_(th),s_(th)])}};
  aller('superman',{sexe:s,objets:{tapis:{w:.8,l:2.3,z:.12}},fort:['lombaires','fessiers'],aide:['ischios','trapèzes','épaules'],cam:{c:[0,.22,.12],h:1.0,l:2.45,az:62,el:12},T:[.5,1.1,1.1,1.4],
   n:[['Départ','À plat ventre, bras et jambes allongés, front près du sol.'],['Montée','Décolle ensemble les bras, la poitrine et les cuisses.'],['Haut','Regard vers le sol, nuque longue, fessiers serrés.'],['Descente','Repose lentement, sans relâcher d’un coup.']]},()=>F);
}
{ // MARCHE DE L'OURS : main et pied opposés avancent ensemble
  const s='m',S=.32,T=1.35,A=.64,E=S*A,vit=S/T,hy=.56,X=.10;let Q0;
  const pas=u=>{u=((u%1)+1)%1;if(u<=A)return[0,E*(.5-u/A),u/A,0];const w=(u-A)/(1-A),w2=w*w,w3=w2*w,m=-S*(1-A);return[Math.sin(Math.PI*w)**1.4,(2*w3-3*w2+1)*-E/2+(w3-2*w2+w)*m+(3*w2-2*w3)*E/2+(w3-w2)*m,1-liss(w),Math.sin(Math.PI*w)]};
  ajoute('marche-de-l-ours',{sexe:s,T:[.5,1,.5,1],n:[[],[],[],[]],objets:{piste:1},boucle:1,vit,fort:['abdos','épaules'],aide:['quadriceps','obliques','triceps'],cam:{c:[0,.42,.02],h:1.25,l:1.95,az:58,el:11},debut:.82*T,
   etapes:[[0,'Appuis','Mains sous les épaules, genoux à quelques centimètres du sol.',.3*T],[.62*T,'Pas croisé','Avance une main et le pied opposé en même temps, à petits pas.',.82*T],[1.12*T,'Autre côté','Le dos reste plat, le bassin ne se balance pas.',1.32*T],[1.62*T,'Rythme','Garde les genoux bas et respire régulièrement.',2.82*T]],
   k:[[0,{p:[0,hy,0],pr:[80],hd:[-22],t:IN,w:PLAT,e:[.5,0,-1],c:[.02]}],[5*T,{}]],
   pre(o,t){Q0??=quatre(s,hy,.19,.93);const u=t/T,l=Math.sin(2*Math.PI*(u-.07));o.p=[.012*l,hy+.004*Math.cos(4*Math.PI*u),0];o.pr=[Q0.a,1.2*l,.8*l];o.sp=[0,-1.2*l,0];
    for(const[c,g,v]of[['L',1,u],['R',-1,u+.5]]){const h=pas(v),q=pas(v+.5);o['h'+c]=[g*.19,.046+.05*h[0],Q0.z+h[1]];o['w'+c]=[0,1,0,-.35*h[3],1];o['f'+c]=[g*X,.046+.045*q[0],-.52+q[1],mix(60,74,q[2])+4*q[3],0,0];o['k'+c]=[g*.06,-.35,1]}}});
}
{ // PORT DE VALISE
  const s='m',T=1.08,S=.8,A=.61,DZ=S*A,vit=S/T,TL=.221,z1=.30,pf=.35;
  const pas=(x,u)=>{u=((u%1)+1)%1;const z2=z1-DZ,yw=x>0?5:-5;if(u<=A){const P=u<.09?-14*(1-ss(0,.09,u)):38*ss(pf,A+.04,u),z=z1-S*u,n=Math.max(0,-P);return[x,TL*s_(n),z-TL*(1-c_(n)),P,yw,0]}
    const q=(u-A)/(1-A),q2=q*q,q3=q2*q,m=-S*(1-A),z=(2*q3-3*q2+1)*z2+(q3-2*q2+q)*m+(3*q2-2*q3)*z1+(q3-q2)*m,Pi=38*ss(pf,A+.04,A),P=mix(Pi+14*Math.sin(Math.PI*Math.min(1,q*1.6))*(q<.625?1:0),-14,ss(.12,.95,q)),n=14*ss(.6,1,q);return[x,.034*Math.sin(Math.PI*q)**1.2+TL*s_(n),z-TL*(1-c_(n)),P,yw,0]};
  ajoute('port-de-valise',{sexe:s,T:[.5,1,.5,1],n:[[],[],[],[]],objets:{halteres:{seul:'L'},piste:1},boucle:1,vit,lent:.75,fort:['obliques','avant-bras'],aide:['trapèzes','abdos','fessiers'],cam:{c:[0,.95,0],h:2.1,l:1.55,az:32,el:7},debut:.27*T,
   etapes:[[0,'Pose','Une seule charge, le long du corps, sans t’appuyer dessus.',.02],[.12*T,'Appui','Reste parfaitement droit, épaules à la même hauteur.',.27*T],[.62*T,'Autre pas','Petits pas réguliers, abdos serrés.',.77*T],[1.12*T,'Avancée','Regarde loin devant, puis change de main.',1.27*T]],
   k:[[0,{p:[0,.978,0],pr:[1],hd:[-1],c:1}],[2*T,{}]],
   pre(o,t){const u=t/T,l=Math.cos(2*Math.PI*u),r=Math.sin(2*Math.PI*u),y=.977+.009*Math.cos(4*Math.PI*(u-.3));o.p=[.014*r,y,0];o.pr=[1,-4*l,.8*r];o.sp=[0,5*l,-.8*r];o.hd=[-1,-1*l,0];o.fL=pas(.08,u);o.fR=pas(-.08,u+.5);o.kL=[.05,0,1];o.kR=[-.05,0,1];
    o.hL=[.315,y+.464-.618,.05-.012*l];o.eL=[.35,0,-1];o.tL=[-.05,0,1];o.wL=[0,0,0,0,1];o.cL=[1];o.gL=[-5,-3];
    const a=6+15*l,d=.60;o.hR=[-.31,y+.45-d*c_(a),.03+d*s_(a)];o.eR=[-.35,-s_(a),-c_(a)];o.tR=[.15,s_(a),c_(a)];o.wR=[0,0,0,0,1];o.cR=[.25];o.gR=[-5,0]}});
}
{ // FLEXIONS DU COU ALLONGÉ
  const s='f',p=[0,.113,0];
  aller('flexions-du-cou-allonge',{sexe:s,objets:{tapis:{w:.8,l:1.85,z:-.12}},fort:[],aide:['abdos'],cam:{c:[0,.24,-.16],h:.95,l:1.85,az:66,el:9},T:[.6,1.1,.9,1.4],
   n:[['Départ','Sur le dos, genoux pliés, tête posée, bras le long du corps.'],['Montée','Rentre le menton, puis décolle à peine la tête.'],['Haut','Tiens une seconde, épaules au sol, sans pousser le menton.'],['Descente','Repose la tête lentement, vertèbre après vertèbre.']]},()=>u=>({p,pr:[-90],sp:[mix(0,3,u)],hd:[mix(6,22,u)],f:[.12,.012,.44,0,6,0],k:[.1,1,.2],h:[.30,.047,.03],e:[1,.25,0],t:IN,w:PLAT,c:[.02]}));
}
}
