// ---------- LOT C1 : calisthénie, pompes, dips et tractions ----------
// bande élastique passée sous les tibias (deux barres) ou sous un pied (barre fixe)
OBJ.c1_bande=o=>{const g=new THREE.Group(),n=o.pied?3:4,T=Array.from({length:n},()=>{const t=tige(.009,BLEU,10);g.add(t);return t});
  g.userData.maj=p=>{if(o.pied){const s=o.pied,q=p.q['foot.'+s],A=V(...o.de),f=x=>V(x,-.088,.055).applyQuaternion(q).add(p.p['foot.'+s]),a=f(-.05),b=f(.05);T[0].relie(A.clone().add(V(-.012,0,0)),a);T[1].relie(A.clone().add(V(.012,0,0)),b);T[2].relie(a,b)}
    else{const f=(s,x)=>{const K=p.p['lowerleg01.'+s],F=p.p['foot.'+s],d=F.clone().sub(K).normalize(),n=V(0,d.z,-d.y);if(n.y>0)n.negate();return K.clone().lerp(F,.3).addScaledVector(n,.06).add(V(x,0,0))},L=f('L',.05),R=f('R',-.05),a=V(...o.de),b=V(-o.de[0],o.de[1],o.de[2]);T[0].relie(a,L);T[1].relie(b,R);T[2].relie(L,R);T[3].visible=false}};return g};
// poignées parallèles soudées à une barre de traction placée en avant
OBJ.c1_neutre=o=>{const g=new THREE.Group(),y=o.y,z=o.z,b=cyl(.015,2.3,ACIER);b.position.set(0,y,z);g.add(b);for(const s of[-1,1]){g.add(post(s*1.15,0,y+.08,z,NOIR,.06),mesh(new THREE.BoxGeometry(.08,.03,.7),NOIR,s*1.15,.015,z));const c=cyl(.015,z+.09,ACIER,'z');c.position.set(s*o.x,y,(z-.09)/2);g.add(c)}return g};
{
const sol=(f,a,b)=>{const s=f(a)>0;for(let i=0;i<40;i++){const m=(a+b)/2;(f(m)>0)===s?a=m:b=m}return(a+b)/2};
const ecart=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
const parE=(S,s,a)=>{const v=loc([0,0,0],a,SH[s]);return[0,S[0]-v[1],S[1]-v[2]]}; // bassin à partir de l'épaule [y,z]
const parB=(H,a,y,z)=>{const v=loc([0,0,0],a,[0,y,z]);return[0,H[0]-v[1],H[1]-v[2]]}; // bassin pour que le point [y,z] du buste soit en H
const LG={m:.91,f:.833};
// ---- pompes : corps rigide qui tourne autour des orteils ; i = inclinaison du corps
// appui de l'avant-pied ; haut = 1 : pied sur un support, posé sur le bout de la chaussure
const appui=(yF,zF,P,haut)=>haut?[yF-.012*c_(P)+.067*s_(P),zF-.012*s_(P)-.067*c_(P)]:[yF,zF];
const corps=(s,yF,L=LG[s],zF=-.93,ht)=>(i,la=0)=>{const P=84-i,b=appui(yF,zF,P,ht),[ay,az]=chev(DIM[s],b[0],b[1],P);return{p:[L*c_(i)*s_(la),ay+L*s_(i),az+L*c_(i)*c_(la)],pr:[90-i,la,0],P,b}};
// by, bz : où se trouvent les mains par rapport au buste en bas ; R : longueur du bras tendu
const pompe=({s,yF=.012,hy,hx,by,bz,R,L,xF=.1,ht})=>{const C=corps(s,yF,L,-.93,ht),bas=sol(i=>loc(C(i).p,90-i,[0,by,bz])[1]-hy,-35,60),hz=loc(C(bas).p,90-bas,[0,by,bz])[2],haut=sol(i=>ecart(ep(s,C(i).p,90-i),[hx,hy,hz])-R,bas,70);
  return{hz,bas,haut,C,pose(u,la=0){const q=C(mix(haut,bas,u),la);return{p:q.p,pr:q.pr,hd:[-12],f:[xF,...q.b,q.P,0,0],k:[0,-1,0]}}}};
const main=t=>({t:[-c_(t),0,s_(t)],w:[0,1,s_(t),0,c_(t)],c:.02}); // paume à plat, doigts ouverts de t degrés
const PAR={t:[0,0,1],w:[0,1,.65,-.75,0],c:1}; // main posée sur une poignée dirigée vers l'avant
const TP=[.5,1.3,.25,1.0];

{ // POMPES INCLINÉES
  const s='f',Q0=pompe({s,yF:0,hy:.454,hx:.25,by:.38,bz:.165,R:.565});
  ajoute('pompes-inclinees',{sexe:s,objets:{banc:{y:.43,w:.95,l:.32,z:Q0.hz+.09,trans:1}},fort:['pectoraux','triceps'],aide:['épaules','abdos'],cam:{c:[0,.5,-.25],h:1.4,l:1.95,az:62,el:9},T:TP,
   n:[['Départ','Mains sur le banc, un peu plus larges que les épaules, corps droit.'],['Descente','Coudes à 45° du buste, le corps descend d’un bloc.'],['Bas','La poitrine frôle le bord du banc.'],['Poussée','Pousse dans le banc en gardant les abdos serrés.']],
   ch:u=>({...Q0.pose(u),h:[.25,.454,Q0.hz],e:[.85,.4,-1],...main(0)})});
}
{ // POMPES DÉCLINÉES
  const s='m',Q0=pompe({s,yF:.43,ht:1,hy:.036,hx:.29,by:.43,bz:.20,R:.59});
  ajoute('pompes-declinees',{sexe:s,objets:{banc:{y:.43,w:.95,l:.32,z:-.98,trans:1},tapis:{w:.9,l:1.2,z:.45}},fort:['pectoraux','épaules'],aide:['triceps','abdos'],cam:{c:[0,.38,-.02],h:1.25,l:2.2,az:62,el:10},T:TP,
   n:[['Départ','Pieds sur le banc, mains sous les épaules, bassin aligné.'],['Descente','Coudes à 45° du buste, sans creuser le dos.'],['Bas','La poitrine arrive près du sol.'],['Poussée','Repousse le sol, le bassin reste dans l’axe.']],
   ch:u=>({...Q0.pose(u),hd:[-18],h:[.29,.036,Q0.hz],e:[.85,.4,-1],...main(0)})});
}
{ // POMPES DIAMANT
  const s='f',Q0=pompe({s,hy:.036,hx:.07,by:.33,bz:.175,R:.53});
  ajoute('pompes-diamant',{sexe:s,objets:{tapis:{w:.9,l:2.0,z:-.12}},fort:['triceps','pectoraux'],aide:['épaules','abdos'],cam:{c:[0,.3,-.12],h:1.1,l:1.9,az:42,el:15},T:TP,
   n:[['Départ','Pouces et index se touchent, mains sous le sternum.'],['Descente','Les coudes reculent, proches du corps.'],['Bas','La poitrine vient toucher les mains.'],['Poussée','Tends les bras, corps gainé.']],
   ch:u=>({...Q0.pose(u),h:[.07,.036,Q0.hz],e:[.75,.3,-1],...main(-20)})});
}
{ // POMPES ARCHER
  const s='m',d=.55,Y=.036,Q0=pompe({s,hy:Y,hx:d,by:.38,bz:.195,R:.60,xF:.13,L:.90}),dec=.205,L=1.36;
  ajoute('pompes-archer',{sexe:s,objets:{tapis:{w:1.5,l:2.1,z:-.1}},fort:['pectoraux','triceps'],aide:['épaules','abdos'],cam:{c:[.05,.3,-.05],h:1.25,l:2.1,az:32,el:15},T:[.5,1.5,.3,1.2],
   n:[['Départ','Mains très écartées, doigts tournés vers l’extérieur.'],['Descente','Déplace le corps vers un bras, l’autre reste presque tendu.'],['Bas','La poitrine arrive près de la main qui travaille.'],['Poussée','Repousse avec ce bras pour revenir au centre.']],
   ch:u=>{const v=u;return{...Q0.pose(v,Math.asin(dec*v/L)/D2R),h:[d,Y,Q0.hz],eL:[mix(.85,.75,u),.5,-1],eR:[-.6,.9,-.9],...main(35)}}});
}
{ // POMPES SUR PARALLETTES
  const s='f',x=.25,y=.2,Q0=pompe({s,yF:0,hy:y+.012,hx:x,by:.28,bz:.105,R:.57});
  ajoute('pompes-sur-parallettes',{sexe:s,objets:{parallettes:{x,y,z:Q0.hz}},fort:['pectoraux','triceps'],aide:['épaules','abdos'],cam:{c:[0,.38,-.2],h:1.2,l:1.9,az:58,el:11},T:TP,
   n:[['Départ','Poignets droits, épaules au-dessus des poignées.'],['Descente','Coudes à 45° du buste, corps gainé.'],['Bas','La poitrine descend sous le niveau des mains.'],['Poussée','Pousse jusqu’aux bras tendus.']],
   ch:u=>({...Q0.pose(u),h:[x,y+.012,Q0.hz],e:[.6,.4,-1],...PAR})});
}
{ // POMPES AUX ANNEAUX
  const s='m',y=.26,Q0=pompe({s,yF:0,hy:y,hx:.27,by:.27,bz:.115,R:.655});
  ajoute('pompes-aux-anneaux',{sexe:s,objets:{anneaux:{y:2.1,x:.36,z:Q0.hz,poteau:1.02}},fort:['pectoraux','triceps'],aide:['épaules','abdos'],cam:{c:[0,.55,-.1],h:1.45,l:2.05,az:30,el:10},T:[.6,1.5,.3,1.3],
   n:[['Départ','Bras tendus, anneaux tournés vers l’extérieur.'],['Descente','Garde les anneaux près du corps, coudes à 45°.'],['Bas','La poitrine arrive au niveau des mains.'],['Poussée','Pousse et retourne les anneaux vers l’extérieur.']],
   ch:u=>{const q=mix(55,-5,ss(0,.75,u));return{...Q0.pose(u),h:[mix(.25,.30,u),y,Q0.hz],e:[.6,.4,-1],t:[s_(q),0,c_(q)],w:[0,1,.65*c_(q),-.75,-.65*s_(q)],c:1}}});
}
{ // POMPES À UN BRAS
  const s='m',xF=.36,L=.848,x0=.10,Q0=pompe({s,hy:.036,hx:.23,by:.33,bz:.205,R:.60,L,xF});
  ajoute('pompes-a-un-bras',{sexe:s,objets:{tapis:{w:1.1,l:2.1,z:-.1}},fort:['pectoraux','triceps'],aide:['épaules','abdos','obliques'],cam:{c:[0,.32,-.1],h:1.2,l:2.0,az:40,el:14},T:[.6,1.6,.25,1.3],
   n:[['Départ','Pieds larges, une main sous l’épaule, l’autre dans le dos.'],['Descente','Coude près du corps, épaules parallèles au sol.'],['Bas','Descends bas sans laisser tourner le bassin.'],['Poussée','Pousse d’un bloc, abdos et fessiers serrés.']],
   ch:u=>{const q=Q0.pose(u,-Math.asin(x0/1.32)/D2R),a=q.pr[0],H=loc([0,q.p[1],q.p[2]],a,[-.03,.16,-.098]);return{...q,hL:[.15,.036,Q0.hz],eL:[.55,.4,-1],tL:[-1,0,0],wL:[0,1,0,0,1],cL:.02,hR:[H[0]+q.p[0],H[1],H[2]],eR:[-1,.35,0],tR:[0,.1,1],wR:[0,1,1,0,0],cR:.2}}});
}
{ // POMPES PSEUDO-PLANCHE
  const s='f',Q0=pompe({s,hy:.036,hx:.22,by:.14,bz:.17,R:.53});
  ajoute('pompes-pseudo-planche',{sexe:s,objets:{tapis:{w:.9,l:2.0,z:-.12}},fort:['épaules','pectoraux'],aide:['triceps','abdos'],cam:{c:[0,.28,-.12],h:1.05,l:1.9,az:66,el:11},T:TP,
   n:[['Départ','Mains au niveau des hanches, épaules loin devant les mains.'],['Descente','Garde les épaules en avant, coudes vers l’arrière.'],['Bas','Le corps arrive près du sol, bien gainé.'],['Poussée','Tends les bras sans reculer les épaules.']],
   ch:u=>({...Q0.pose(u),h:[.22,.036,Q0.hz],e:[.5,.6,-1],...main(55)})});
}
// ---- pompes piquées : jambes tendues autour des orteils, hanches hautes
const pique=({s,yF,zF=0,ht,xF=.09,a0,a1,hx,R,tete,av})=>{const D=DIM[s],L=LG[s],
  // l = inclinaison des jambes
  H=(l)=>{const P=84-l,b=appui(yF,zF,P,ht),[ay,az]=chev(D,b[0],b[1],P);return{p:[0,ay+L*s_(l),az+L*c_(l)],P,b}},
  l1=sol(l=>loc(H(l).p,a1,[0,tete,0])[1]-.03,0,80),hz=loc(H(l1).p,a1,[0,tete,0])[2]-av,
  l0=sol(l=>ecart(ep(s,H(l).p,a0),[hx,.036,hz])-R,l1,88);
  return{hz,l0,l1,pose(u){const l=mix(l0,l1,u),q=H(l);return{p:q.p,pr:[mix(a0,a1,u)],f:[xF,...q.b,q.P,0,0],k:[0,0,1],h:[hx,.036,hz],e:[.45,.35,-1],...main(0)}}}};
{ // POMPES PIQUÉES
  const s='m',Q0=pique({s,yF:.012,a0:152,a1:146,hx:.27,R:.695,tete:.81,av:.17});
  ajoute('pompes-piquees',{sexe:s,objets:{tapis:{w:.9,l:1.9,z:.55}},fort:['épaules','triceps'],aide:['pectoraux','trapèzes','abdos'],cam:{c:[0,.5,.6],h:1.4,l:1.75,az:66,el:9},T:TP,
   n:[['Départ','Hanches hautes, corps en V à l’envers, bras tendus.'],['Descente','Les épaules avancent, coudes vers l’arrière.'],['Bas','La tête descend devant les mains.'],['Poussée','Repousse le sol vers le haut et l’arrière.']],
   ch:u=>({...Q0.pose(u),hd:[mix(6,0,u)]})});
}
{ // POMPES PIQUÉES PIEDS SURÉLEVÉS
  const s='f',h=.5,Q0=pique({s,yF:h,ht:1,a0:172,a1:160,hx:.23,R:.59,tete:.77,av:.17});
  ajoute('pompes-piquees-pieds-sureleves',{sexe:s,objets:{box:{w:.6,h,l:.5,z:-.13}},fort:['épaules','triceps'],aide:['pectoraux','trapèzes','abdos'],cam:{c:[0,.6,.45],h:1.55,l:1.75,az:66,el:8},T:TP,
   n:[['Départ','Pieds sur la box, hanches au-dessus des épaules, bras tendus.'],['Descente','Buste presque vertical, coudes vers l’arrière.'],['Bas','Le haut du crâne arrive juste devant les mains.'],['Poussée','Repousse le sol jusqu’aux bras tendus.']],
   ch:u=>({...Q0.pose(u),hd:[mix(6,0,u)]})});
}
{ // POMPES EN ÉQUILIBRE AU MUR
  const s='m',D=M_,W=.30,pf=22,talon=(p,A)=>{const P=A+pf,az=p[2]-LG.m*s_(A);return az+Math.max(...[-.03,-.075].map(y=>y*s_(P)-.078*c_(P)))};
  const pose=(S,u)=>{const A=sol(a=>talon(parE(S,s,a),a)-(W-.004),150,215),p=parE(S,s,A);return{p,pr:[A],f:jambe(D,p,.09,-A,2,pf),k:[.02,0,-1],h:[.29,.036,0],e:[.45,.35,-1],...main(0)}};
  ajoute('pompes-en-equilibre-au-mur',{sexe:s,objets:{mur:{z:W,l:1.8,h:2.3},tapis:{w:1,l:.8,z:-.1}},fort:['épaules','triceps'],aide:['trapèzes','pectoraux','abdos'],cam:{c:[0,1.05,.05],h:2.5,l:1.5,az:122,el:5},T:[.6,1.5,.35,1.3],
   n:[['Départ','Dos au mur, talons en appui, bras tendus, corps gainé.'],['Descente','La tête avance devant les mains, coudes vers l’arrière.'],['Bas','Tête et mains forment un trépied au sol.'],['Poussée','Pousse fort, les talons glissent le long du mur.']],
   ch:u=>({...pose([mix(.68,.385,u),mix(.0,.155,Math.pow(u,.8))],u),hd:[mix(-6,0,u)]})});
}
{ // POMPES EN ÉQUILIBRE LIBRES
  const s='f',D=F_,x=.22,y=.2;
  ajoute('pompes-en-equilibre-libres',{sexe:s,objets:{parallettes:{x,y,z:0}},fort:['épaules','triceps'],aide:['trapèzes','pectoraux','abdos'],cam:{c:[0,1.12,-.08],h:2.5,l:1.6,az:62,el:5},T:[.6,1.7,.35,1.5],
   n:[['Départ','En équilibre, corps aligné au-dessus des poignées.'],['Descente','Les épaules avancent, les jambes partent un peu en arrière.'],['Bas','La tête arrive devant les mains, corps toujours gainé.'],['Poussée','Repousse et ramène les épaules au-dessus des mains.']],
   ch:u=>{const A=mix(181,155,u),p=parE([y+.012+mix(.605,.25,u),mix(0,.165,Math.pow(u,.85))],s,A);return{p,pr:[A],hd:[mix(-10,-14,u)],f:jambe(D,p,.05,-A,2,48),k:[.02,0,-1],h:[x,y+.012,0],e:[.4,.35,-1],...PAR}}});
}
// ---- dips : épaule descendue verticalement, buste penché
const DR={m:[.622,.325,.02,.145],f:[.546,.29,.015,.125]};
const dip=(s,u,y,a0=8,a1=30)=>{const a=mix(a0,a1,u),[h0,h1,z0,z1]=DR[s],p=parE([y+mix(h0,h1,u),mix(z0,z1,u)],s,a);return{p,pr:[a],hd:[mix(-4,-16,u)],k:[.03,0,1],h:[s==='m'?.27:.235,y,0],e:[.25,.15,-1],...PAR,g:[mix(-6,2,u),0]}};
{ // DIPS ASSISTÉS À L'ÉLASTIQUE
  const s='f',y=1.18,x=.235;
  ajoute('dips-assistes-a-l-elastique',{sexe:s,objets:{paralleles:{x,y},c1_bande:{de:[x,y,-.09]}},fort:['triceps','pectoraux'],aide:['épaules'],cam:{c:[0,1.1,0],h:2.3,l:1.6,az:54,el:4},T:[.5,1.3,.3,1.1],
   n:[['Départ','Tibias sur l’élastique tendu entre les barres, bras tendus.'],['Descente','L’élastique se tend et t’aide, coudes vers l’arrière.'],['Bas','Coudes à 90°, sans rebondir sur l’élastique.'],['Poussée','Pousse jusqu’aux bras tendus.']],
   ch:u=>{const q=dip(s,u,y);return{...q,f:jambe(F_,q.p,.075,mix(12,10,u),mix(92,94,u),30)}}});
}
{ // DIPS NÉGATIFS
  const s='m',y=1.18,h=.348,zf=.09,pied0=(P=0)=>[.1,h,zf,P,5,0];
  const D=(u,o)=>{const q=dip(s,u,y);return{...q,...(typeof o==='function'?o(q):o)}},air=(a,k)=>q=>({f:jambe(M_,q.p,.09,a,k,28)});
  const des=[.15,.3,.45,.6,.75,.9,1].map(u=>[1.5+5*u,D(u,air(mix(8,6,u),mix(76,84,u)))]);
  ajoute('dips-negatifs',{sexe:s,objets:{paralleles:{x:.27,y},box:{w:.42,h,l:.42,z:.08}},fort:['triceps','pectoraux'],aide:['épaules'],cam:{c:[0,1.05,0],h:2.4,l:1.65,az:58,el:5},debut:3.5,
   n:[[],[],[],[]],etapes:[[0,'Départ','Debout sur la box, bras tendus sur les barres.',.2],[1.0,'Descente lente','Décolle les pieds et descends en 5 secondes.',4.2],[6.5,'Bas','Coudes à 90°, repose les pieds sur la box.',7.4],[7.4,'Remontée','Remonte avec les jambes, sans forcer sur les bras.',8.2]],
   k:[[0,D(0,{f:pied0(0)})],[.6,D(0,{f:pied0(0)})],[.85,D(0,{f:[.1,h+.05,zf-.03,22,3,0]})],[1.15,D(0,{f:[.095,h+.11,-.2,58,2,0]})],[1.5,D(0,air(8,72))],...des,
     [6.75,D(1,air(6,84))],[7.05,D(1,{f:[.095,h+.15,-.16,45,2,0]})],[7.3,D(1,{f:[.1,h+.05,zf-.03,18,4,0]})],[7.5,D(1,{f:pied0(0)})],[8.05,D(.5,{f:pied0(0)})],[8.6,D(0,{f:pied0(0)})],[9.0,D(0,{f:pied0(0)})]]});
}
{ // DIPS AUX ANNEAUX
  const s='m',y=1.1;
  ajoute('dips-aux-anneaux',{sexe:s,objets:{anneaux:{y:2.6,x:.33,z:0,poteau:.95}},fort:['triceps','pectoraux'],aide:['épaules','abdos'],cam:{c:[0,1.18,0],h:2.45,l:1.75,az:38,el:4},T:[.6,1.5,.3,1.4],
   n:[['Départ','Bras tendus, anneaux près du corps, paumes vers l’avant.'],['Descente','Ramène les paumes face à face, coudes vers l’arrière.'],['Bas','Coudes à 90°, anneaux près du buste.'],['Poussée','Pousse et finis paumes vers l’avant.']],
   ch:u=>{const q=dip(s,u,y,4,28),r=mix(68,0,ss(0,.7,u));return{...q,h:[mix(.295,.28,u),y,mix(.03,0,u)],t:[s_(r),0,c_(r)],w:[0,1,.65*c_(r),-.75,-.65*s_(r)],f:jambe(M_,q.p,.08,mix(6,4,u),mix(8,40,u),34)}}});
}
{ // DIPS BARRE DROITE
  const s='f',y=1.25,x=.24;
  ajoute('dips-barre-droite',{sexe:s,objets:{barrebasse:{y,l:1.7}},fort:['triceps','pectoraux'],aide:['épaules','abdos'],cam:{c:[0,1.15,-.02],h:2.25,l:1.8,az:58,el:5},T:[.5,1.4,.3,1.2],
   n:[['Départ','Bras tendus, barre contre les hanches, épaules au-dessus.'],['Descente','Penche le buste au-dessus de la barre, coudes vers l’arrière.'],['Bas','La barre arrive en haut du ventre, coudes bien fléchis.'],['Poussée','Pousse la barre vers le bas jusqu’aux bras tendus.']],
   ch:u=>{const a=mix(17,47,u),p=parB([y,0],a,mix(-.068,.235,u),mix(.147,.139,u));return{p,pr:[a],hd:[mix(-8,-24,u)],f:jambe(F_,p,.07,mix(-3,24,u),mix(3,6,u),36),k:[.03,0,1],h:[x,y+.012,0],e:[.3,.25,-1],t:IN,w:[0,1,0,-.35,1],c:1}}});
}
{ // DIPS CORÉENS
  const s='m',y=1.25,x=.27;
  ajoute('dips-coreens',{sexe:s,objets:{barrebasse:{y,l:1.7}},fort:['épaules','triceps'],aide:['pectoraux','dorsaux','abdos'],cam:{c:[0,1.12,.05],h:2.35,l:1.85,az:66,el:5},T:[.6,1.7,.3,1.5],
   n:[['Départ','Barre derrière les hanches, bras tendus.'],['Descente','Le buste se penche, la barre glisse le long du dos.'],['Bas','Arrête avant toute gêne à l’épaule.'],['Poussée','Pousse la barre vers le bas pour remonter.']],
   ch:u=>{const a=mix(-8,32,u),p=parB([y,0],a,mix(-.114,.2,u),mix(-.118,-.115,u));return{p,pr:[a],hd:[mix(0,-20,u)],f:jambe(M_,p,.08,mix(-6,-20,u),mix(3,8,u),36),k:[.03,0,1],h:[x,y+.012,0],e:[.3,mix(.1,.9,u),mix(-1,-.7,u)],t:IN,w:[0,1,0,-.35,1],c:1}}});
}
// ---- tractions : épaule sous la barre en bas, menton au-dessus en haut
const HA={m:[.722,.10],f:[.622,.085]}; // distance barre / épaule en bas et en haut
const trac=(s,u,{y=2.42,a0=-1,a1=-17,z1=-.055,haut,th=[4,10],kn=[6,14],x=.09,bas})=>{const a=mix(a0,a1,u),p0=parE([y-(bas??HA[s][0]),.02],s,a0),p1=parE([y-(haut??HA[s][1]),0],s,a1);p1[2]=z1;const p=mx(p0,p1,u);return{p,pr:[a],hd:[mix(0,-2,u)],f:jambe(DIM[s],p,x,mix(...th,u),mix(...kn,u),38),k:[.03,0,1],h:[.34,y,0],c:1,w:[0],t:IN,g:[mix(6,-8,u),0],e:[1,-1,mix(.3,-.1,u)]}};
const TT=[.5,1.1,.35,1.5],CT={c:[0,1.55,-.05],h:2.45,l:1.9,az:146,el:0};
{ // TRACTIONS SUPINATION
  ajoute('tractions-supination',{sexe:'f',objets:{fixe:1},fort:['dorsaux','biceps'],aide:['avant-bras','trapèzes'],cam:{...CT,az:40},T:TT,
   n:[['Départ','Paumes vers toi, bras tendus, épaules actives.'],['Montée','Tire les coudes vers le bas, devant le corps.'],['Haut','Menton au-dessus de la barre, coudes près des côtes.'],['Descente','Descends lentement jusqu’aux bras tendus.']],
   ch:u=>({...trac('f',u,{}),h:[.19,2.42,0],t:[1,0,0],e:[.3,-1,mix(.7,.45,u)]})});
}
{ // TRACTIONS PRISE NEUTRE
  const x=.22,y=2.42;
  ajoute('tractions-prise-neutre',{sexe:'m',objets:{c1_neutre:{x,y,z:.2}},fort:['dorsaux'],aide:['biceps','trapèzes','avant-bras'],cam:{...CT,c:[0,1.42,-.05],h:2.75,az:128},T:TT,
   n:[['Départ','Paumes face à face, bras tendus, corps gainé.'],['Montée','Tire les coudes vers les côtes.'],['Haut','Menton au-dessus des poignées, omoplates basses.'],['Descente','Descends lentement jusqu’aux bras tendus.']],
   ch:u=>({...trac('m',u,{y,bas:.735}),h:[x,y,0],t:[0,0,-1],e:[mix(.6,.45,u),-1,mix(.6,.2,u)]})});
}
{ // TRACTIONS ASSISTÉES À L'ÉLASTIQUE
  ajoute('tractions-assistees-a-l-elastique',{sexe:'f',objets:{fixe:1,c1_bande:{pied:'L',de:[.12,2.42,.02]}},fort:['dorsaux'],aide:['biceps','trapèzes','avant-bras'],cam:{...CT,az:38},T:TT,
   n:[['Départ','Un pied dans l’élastique, bras tendus.'],['Montée','Tire les coudes vers le bas, sans t’élancer.'],['Haut','Menton au-dessus de la barre.'],['Descente','Freine jusqu’aux bras tendus, sans rebond.']],
   ch:u=>{const q=trac('f',u,{th:[14,20],kn:[6,8]}),z=mix(-.075,0,u);q.p[2]+=z;const f=jambe(F_,q.p,.095,mix(16,22,u),mix(5,6,u),6);return{...q,fL:f,fR:mir.f(jambe(F_,q.p,.085,mix(8,14,u),mix(14,16,u),30)),kL:[.03,0,1],kR:[-.03,0,1],h:[.28,2.42,0]}}});
}
{ // TRACTIONS NÉGATIVES
  const s='m',h=.45,zf=.09,X=(u,o={})=>{const q=trac(s,u,{th:[2,2],kn:[70,70]});return{...q,...(typeof o==='function'?o(q):o)}},air=(a,k)=>q=>({f:jambe(M_,q.p,.09,a,k,32)}),B=(P=0,dy=0,dz=0)=>({f:[.11,h+dy,zf+dz,P,6,0],k:[.12,0,1]});
  ajoute('tractions-negatives',{sexe:s,objets:{fixe:1,box:{w:.6,h,l:.42,z:.09}},fort:['dorsaux'],aide:['biceps','trapèzes','avant-bras'],cam:{c:[0,1.5,-.05],h:2.65,l:1.9,az:118,el:3},debut:4,
   n:[[],[],[],[]],etapes:[[0,'Départ','Pieds sur la box, genoux fléchis, mains en pronation sur la barre.',.3],[.5,'Saut','Saute pour amener le menton au-dessus de la barre.',1.2],[1.75,'Descente lente','Freine pendant 5 secondes, sans à-coup.',4.4],[6.8,'Bas','Bras tendus, repose les pieds et recommence.',8.0]],
   k:[[0,X(0,B())],[.55,X(0,B())],[.85,X(.34,B(38))],[.92,X(.45,B(50,.02))],[1.05,X(.68,q=>({f:jambe(M_,q.p,.095,8,14,40)}))],[1.35,X(1,air(6,40))],[1.75,X(1,air(4,60))],
     ...[.1,.25,.4,.55,.7,.85,1].map(v=>[1.75+5*v,X(1-v,air(mix(4,2,v),mix(60,74,v)))]),[7.1,X(0,air(2,74))],[7.45,X(0,{f:[.1,h+.14,-.18,40,2,0],k:[.08,0,1]})],[7.75,X(0,B(14,.05,-.03))],[7.95,X(0,B())],[8.5,X(0,B())]]});
}
{ // TRACTIONS SCAPULAIRES
  ajoute('tractions-scapulaires',{sexe:'f',objets:{fixe:1},fort:['trapèzes','dorsaux'],aide:['avant-bras'],cam:{c:[0,1.55,-.05],h:2.4,l:1.7,az:158,el:0},T:[.5,.9,.7,1.1],
   n:[['Départ','Suspendu bras tendus, épaules relâchées vers les oreilles.'],['Montée','Abaisse et serre les omoplates, coudes verrouillés.'],['Haut','Le corps monte de quelques centimètres, pause.'],['Descente','Relâche lentement les épaules.']],
   ch:u=>{const a=mix(0,-9,u),p=parE([2.42-mix(.638,.576,u),mix(.02,-.02,u)],'f',a);return{p,pr:[a],hd:[mix(0,-4,u)],f:jambe(F_,p,.08,mix(3,8,u),6,38),k:[.03,0,1],h:[.28,2.42,0],t:IN,w:[0],c:1,e:[1,-.3,.2],g:[mix(17,-18,u),0]}}});
}
const monte=(s,u,{x,a1,by,bz,th,kn,bas})=>{const q=trac(s,u,{a1}),p0=trac(s,0,{a1,bas}).p,p1=parB([2.42,0],a1,by,bz),p=mx(p0,p1,u);p[2]=mix(p0[2],p1[2],Math.pow(u,1.3))-.03*Math.sin(Math.PI*u);return{...q,p,f:jambe(DIM[s],p,.09,mix(...th,u),mix(...kn,u),38),h:[x,2.42,0],e:[mix(1,.6,u),-1,mix(.3,-.55,u)],g:[mix(6,-10,u),0]}};
{ // TRACTIONS EXPLOSIVES
  ajoute('tractions-explosives',{sexe:'m',objets:{fixe:1},lent:.5,fort:['dorsaux'],aide:['biceps','trapèzes','avant-bras','épaules'],cam:{c:[0,1.55,-.05],h:3.05,l:2.0,az:124,el:0},T:[.4,.55,.08,1.1],
   n:[['Départ','Bras tendus, corps gainé, épaules actives.'],['Montée','Tire le plus vite et le plus haut possible.'],['Haut','La barre arrive vers le bas de la poitrine.'],['Descente','Freine la descente avant de repartir.']],
   ch:u=>monte('m',u,{x:.31,bas:.735,a1:-20,by:.29,bz:.175,th:[3,14],kn:[6,16]})});
}
{ // TRACTIONS POITRINE À LA BARRE
  ajoute('tractions-poitrine-a-la-barre',{sexe:'f',objets:{fixe:1},fort:['dorsaux','trapèzes'],aide:['biceps','avant-bras','épaules'],cam:{...CT,c:[0,1.6,-.05],h:2.75,l:1.95,az:120},T:[.5,1.1,.35,1.5],
   n:[['Départ','Mains un peu plus larges que les épaules, bras tendus.'],['Montée','Tire les coudes vers l’arrière, ouvre la poitrine.'],['Haut','Le haut de la poitrine touche la barre.'],['Descente','Descends lentement jusqu’aux bras tendus.']],
   ch:u=>monte('f',u,{x:.27,a1:-24,by:.385,bz:.14,th:[3,14],kn:[6,18]})});
}
{ // TRACTIONS ARCHER
  const d=.56;
  ajoute('tractions-archer',{sexe:'m',objets:{fixe:1},fort:['dorsaux','biceps'],aide:['trapèzes','avant-bras','épaules'],cam:{c:[.05,1.45,-.05],h:2.75,l:2.1,az:158,el:0},T:[.5,1.3,.35,1.6],
   n:[['Départ','Prise très large, bras tendus, corps gainé.'],['Montée','Tire vers une main, l’autre bras reste presque tendu.'],['Haut','Menton au-dessus de la barre, près de la main qui tire.'],['Descente','Reviens lentement au centre.']],
   ch:u=>{const q=trac('m',u,{bas:.605,haut:.10}),X=.222*u,v=ss(.15,.85,u),f=jambe(M_,q.p,.09,mix(4,10,u),mix(6,14,u),38);q.p[0]=X;return{...q,fL:[f[0]+X,...f.slice(1)],fR:[X-.09,...f.slice(1)],h:[d,2.42,0],eL:[mix(1,.8,u),-1,mix(.3,-.1,u)],eR:[-.5,-1,mix(.3,-.2,u)],hR:[-d,2.42+.012*v,0],tR:[mix(1,.64,v),0,mix(0,.77,v)],wR:[0,v,mix(0,-.77,v),mix(1,-.1,v),mix(.1,.64,v)],cR:mix(1,.6,v)}}});
}
{ // TRACTIONS EN L
  ajoute('tractions-en-l',{sexe:'f',objets:{fixe:1},fort:['dorsaux','abdos','fléchisseurs'],aide:['biceps','quadriceps','avant-bras'],cam:{c:[0,1.75,.2],h:2.25,l:2.0,az:62,el:0},T:TT,
   n:[['Départ','Bras tendus, jambes tendues à l’horizontale.'],['Montée','Tire sans laisser descendre les pieds.'],['Haut','Menton au-dessus de la barre, jambes toujours à l’horizontale.'],['Descente','Descends lentement, jambes fixes.']],
   ch:u=>{const q=trac('f',u,{a0:4,a1:-14}),p=q.p;p[2]+=mix(-.12,-.045,u);return{...q,p,h:[.28,2.42,0],f:jambe(F_,p,.055,89,2,22),k:[.02,1,.1]}}});
}
{ // TRACTIONS AUX ANNEAUX
  const y=2.3;
  ajoute('tractions-aux-anneaux',{sexe:'m',objets:{anneaux:{y:2.95,x:.27,z:0,poteau:.95}},fort:['dorsaux'],aide:['biceps','trapèzes','avant-bras','épaules'],cam:{c:[0,1.55,-.05],h:3.1,l:2.0,az:132,el:0},T:TT,
   n:[['Départ','Bras tendus, paumes vers l’avant.'],['Montée','Tire et laisse les anneaux tourner librement.'],['Haut','Paumes face à face, menton au-dessus des mains.'],['Descente','Descends lentement, les paumes reviennent vers l’avant.']],
   ch:u=>{const r=mix(0,90,ss(.05,.85,u));return{...trac('m',u,{y,bas:.735}),h:[mix(.27,.25,u),y,0],t:[-c_(r),0,-s_(r)],e:[mix(1,.6,u),-1,mix(.45,.1,u)]}}});
}
}
