// ---------- LOT M1 : pectoraux et dos ----------
// épaule gauche réelle (la ceinture scapulaire suit la main) et main placée à distance constante D de cette épaule
OBJ.m1_=()=>null;
OBJ.m1_.epaule=(s,p,a,H,g=[0,0])=>{const h=C[s].h,hip=V(...h['upperleg01.L']).add(V(...h['upperleg01.R'])).multiplyScalar(.5),q=euler(a,0,0),v=k=>V(...h[k]),W=k=>v(k).sub(hip).applyQuaternion(q).add(V(...p)),L=v('lowerarm01.L').distanceTo(v('upperarm01.L'))+v('wrist.L').distanceTo(v('lowerarm01.L')),dl=V(...H).sub(W('upperarm01.L')),re=cl(dl.length()/L);dl.normalize().applyQuaternion(q.clone().invert());
  const el=ss(-.2,1,dl.y)*30*re+g[0],av=cl(dl.z,-.6,1)*16*re+g[1],r=(i,j)=>q.clone().multiply(Q().setFromAxisAngle(V(0,0,1),i*D2R)).multiply(Q().setFromAxisAngle(V(0,1,0),-j*D2R));
  return W('clavicle.L').add(v('shoulder01.L').sub(v('clavicle.L')).applyQuaternion(r(el*.62,av*.8))).add(v('upperarm01.L').sub(v('shoulder01.L')).applyQuaternion(r(el,av))).toArray()};
OBJ.m1_.main=(s,p,a,g,d,D)=>{let H=plus(ep(s,p,a),d,D);for(let i=0;i<8;i++)H=plus(OBJ.m1_.epaule(s,p,a,H,g),d,D);return H};
// bras pendant : x et z de la main imposés, hauteur calculée pour garder la distance D
OBJ.m1_.pend=(s,p,a,g,x,z,D)=>{let H=[x,ep(s,p,a)[1]-D,z];for(let i=0;i<8;i++){const S=OBJ.m1_.epaule(s,p,a,H,g);H=[x,S[1]-Math.sqrt(D*D-(x-S[0])**2-(z-S[2])**2),z]}return H};
{ // DÉVELOPPÉ COUCHÉ PRISE SERRÉE
  const p=[0,.53,0],S=ep('f',p,-90),x=.175;
  ajoute('developpe-couche-prise-serree',{sexe:'f',objets:{barre:1,banc:{y:.43,l:1.15,z:-.40}},fort:['triceps'],aide:['pectoraux','épaules'],cam:{c:[0,.62,-.1],h:1.55,l:2.2,az:56,el:16},T:[.6,1.5,.3,1.1],
   n:[['Départ','Mains à largeur d’épaules, bras tendus au-dessus de la poitrine.'],['Descente','Garde les coudes près du corps.'],['Bas','La barre touche le bas des pectoraux, avant-bras verticaux.'],['Poussée','Tends les bras sans écarter les coudes.']],
   ch:u=>({p,pr:[-90],hd:[4],f:[.24,0,.47,0,14,0],k:[.3,1,.3],h:[x,mix(S[1]+.600,.674,u),mix(S[2]+.01,-.30,Math.pow(u,.85))],e:[.38,-1,.6],t:IN,w:[-16],c:1})});
}
{ // DÉVELOPPÉ INCLINÉ BARRE
  const p=[0,.545,0],S=ep('m',p,-60),x=.36,B=loc(p,-60,[x,.367,.174]);
  ajoute('developpe-incline-barre',{sexe:'m',objets:{barre:1,banc:{y:.44,l:.36,z:.06,inc:30,dos:.82,dz:-.04,dy:0,pieds:[.1]}},fort:['pectoraux','épaules'],aide:['triceps'],cam:{c:[0,.80,-.08],h:1.95,l:2.2,az:58,el:12},T:[.6,1.5,.3,1.1],
   n:[['Départ','Banc à 30°, bras tendus au-dessus des épaules.'],['Descente','Coudes sous la barre, à 45° du buste.'],['Bas','La barre touche le haut des pectoraux.'],['Poussée','Pousse à la verticale, omoplates serrées.']],
   ch:u=>({p,pr:[-60],hd:[8],f:[.27,0,.52,0,14,0],k:[.3,1,.3],h:mx([x,S[1]+.680,S[2]+.01],B,u),e:[1,-.9,.3],t:IN,w:[-16],c:1})});
}
{ // DÉVELOPPÉ DÉCLINÉ BARRE
  // banc décliné : planche, rouleaux devant les chevilles
  OBJ.m1_decline=o=>{const g=new THREE.Group(),q=k=>V(...loc(o.p,o.a,[0,k,-.14])),b=bloc(.3,.07,1.26,COUS);b.position.copy(q(.27));b.quaternion.setFromUnitVectors(V(0,0,-1),q(1).sub(q(0)).normalize());g.add(b);
    const A=q(-.2),Z=q(.62);g.add(post(0,0,A.y-.02,A.z,GRIS),post(0,0,Z.y-.02,Z.z,GRIS),mesh(new THREE.BoxGeometry(.05,.03,A.z-Z.z),GRIS,0,.015,(A.z+Z.z)/2));for(const v of[A,Z])g.add(mesh(new THREE.BoxGeometry(.5,.035,.05),GRIS,0,.018,v.z));
    const r=cyl(.045,.44,COUS),t=tige(.02,GRIS);g.add(r,t);g.userData.maj=p=>{const f=p.p['foot.L'].clone().add(p.p['foot.R']).multiplyScalar(.5),c=f.clone().add(V(0,.075,.09));r.position.copy(c);t.relie(c,V(0,A.y-.06,A.z+.02))};return g};
  const p=[0,.60,0],a=-108,S=ep('m',p,a),x=.38,B=loc(p,a,[x,.315,.173]);
  ajoute('developpe-decline-barre',{sexe:'m',objets:{barre:1,m1_decline:{p,a}},fort:['pectoraux'],aide:['triceps','épaules'],cam:{c:[0,.64,-.12],h:1.65,l:2.2,az:58,el:14},T:[.6,1.5,.3,1.1],
   n:[['Départ','Chevilles calées, omoplates serrées, bras tendus.'],['Descente','Descends en contrôlant, coudes à 45° du buste.'],['Bas','La barre touche le bas des pectoraux.'],['Poussée','Pousse à la verticale, sans rebond.']],
   ch:u=>({p,pr:[a],hd:[4],f:jambe(M_,p,.13,110,100,0,4),k:[.1,1,.5],h:mx([x,S[1]+.662,S[2]+.01],B,u),e:[1,-.8,.5],t:IN,w:[-16],c:1})});
}
{ // DÉVELOPPÉ MACHINE CONVERGENTE
  // deux leviers indépendants, axe en bas : la poignée reste à distance constante de l'axe
  OBJ.m1_leviers=o=>{const g=new THREE.Group(),L=[];g.add(mesh(new THREE.BoxGeometry(2*o.P[0]+.06,.035,.06),NOIR,0,.018,o.P[2]),mesh(new THREE.BoxGeometry(.06,.035,o.P[2]+(o.zb||.3)),NOIR,0,.018,(o.P[2]-(o.zb||.3))/2));
    for(const s of'LR'){const k=s==='L'?1:-1,P=V(k*o.P[0],o.P[1],o.P[2]),ax=cyl(.045,.06,NOIR),t=tige(.02,GRIS),h=axe(cyl(.015,.15,ACIER)),j=mesh(new THREE.SphereGeometry(.02,16,12),GRIS);ax.position.copy(P);g.add(ax,post(P.x,0,P.y,P.z,NOIR),t,h,j);L.push([s,k,P,t,h,j])}
    g.userData.maj=p=>{for(const[s,k,P,t,h,j]of L){const x=p.r[s].ax.clone().applyQuaternion(p['qm'+s]),m=p['main'+s];h.position.copy(m);h.quaternion.setFromUnitVectors(V(1,0,0),x);const d=o.d?V(k*o.d[0],o.d[1],o.d[2]):x.clone().multiplyScalar(Math.sign(x.x)*k*.085);const e=m.clone().add(d);j.position.copy(e);t.relie(P,e)}};return g};
  const p=[0,.555,0],a=-8,S=ep('f',p,a),P=[.52,.14,.33],A=[.36,.12],Z=[.13,S[2]+.56],y0=loc(p,a,[0,.345,0])[1],r2=(A[0]+.085-P[0])**2+(y0-P[1])**2+(A[1]-P[2])**2;
  ajoute('developpe-machine-convergente',{sexe:'f',objets:{banc:{y:.45,l:.40,z:.07,inc:82,dos:.72,dz:-.1,dy:.04,pieds:[.08]},m1_leviers:{P}},fort:['pectoraux'],aide:['triceps','épaules'],cam:{c:[0,.68,.18],h:1.75,l:1.75,az:50,el:10},T:[.5,1.1,.4,1.5],
   n:[['Départ','Poignées à hauteur du milieu des pectoraux, dos collé au dossier.'],['Poussée','Pousse vers l’avant, les mains se rapprochent.'],['Fin','Bras presque tendus, épaules basses.'],['Retour','Freine le retour jusqu’à l’étirement.']],
   ch:u=>{const x=mix(A[0],Z[0],Math.pow(u,1.2)),z=mix(A[1],Z[1],u),y=P[1]+Math.sqrt(r2-(x+.085-P[0])**2-(z-P[2])**2);return{p,pr:[a],hd:[6],f:[.2,0,.47,0,12,0],k:[.3,1,.4],h:[x,y,z],e:[1,-.45,mix(-.9,-.4,u)],t:IN,w:[-10],c:1,g:[-4,0]}}});
}
{ // DÉVELOPPÉ AU SOL HALTÈRES
  const p=[0,.118,0],S=ep('m',p,-90);
  ajoute('developpe-au-sol-halteres',{sexe:'m',objets:{halteres:1,tapis:{w:.95,l:1.9,z:-.15}},fort:['pectoraux','triceps'],aide:['épaules'],cam:{c:[0,.34,-.12],h:1.3,l:2.1,az:56,el:16},T:[.5,1.4,.7,1.0],
   n:[['Départ','Allongé au sol, genoux pliés, bras tendus.'],['Descente','Avant-bras verticaux, coudes à 45° du buste.'],['Pause','Les coudes touchent le sol, marque un temps d’arrêt.'],['Poussée','Repousse à partir de l’arrêt, sans élan.']],
   ch:u=>({p,pr:[-90],hd:[4],f:[.17,.012,.50,0,8,0],k:[.1,1,0],...pousse('m',S,u,{dr:.095,ho:[.75,.66],haut:.688,ecart:.0})})});
}
{ // ÉCARTÉS À LA POULIE
  const{main}=OBJ.m1_;
  // poignées simples reliées à un câble : L ou R = sortie de poulie [x,y,z] ; col = [x,z,hauteur] des montants
  OBJ.m1_cables=o=>{const g=new THREE.Group(),K=[];for(const[x,z,h]of o.col||[]){const MT=NOIR.clone();MT.transparent=true;(g.userData.mats??=[]).push([MT,x,z]);g.add(post(x,0,h,z,MT,.08),mesh(new THREE.BoxGeometry(.4,.03,.5),NOIR,x,.015,z))}
    for(const s of'LR'){if(!o[s])continue;const A=V(...o[s]),h=axe(cyl(.014,.13,ACIER)),a=tige(.006,ACIER),b=tige(.006,ACIER),c=tige(.004,NOIR,8),r=cyl(.045,.025,GRIS,o.ax||'z');r.position.copy(A);g.add(h,a,b,c,r);if(o.col){const q=o.col.length>1?o.col[s==='L'?0:1]:o.col[0],t=tige(.02,NOIR);t.relie(V(q[0],A.y+.03,q[1]),A.clone().add(V(0,.03,0)));g.add(t)}K.push([s,A,h,a,b,c])}
    g.userData.maj=p=>{for(const[s,A,h,a,b,c]of K){const m=p['main'+s],x=p.r[s].ax.clone().applyQuaternion(p['qm'+s]);h.position.copy(m);h.quaternion.setFromUnitVectors(V(1,0,0),x);const d=A.clone().sub(m).normalize(),n=m.clone().addScaledVector(d,.13);a.relie(m.clone().addScaledVector(x,.062),n);b.relie(m.clone().addScaledVector(x,-.062),n);c.relie(n,A)}};return g};
  const dir=(az,el)=>[s_(az)*c_(el),s_(el),c_(az)*c_(el)]; // azimut : 90 = sur le côté, 0 = devant
  { const p=[0,.965,-.06],a=16;
    ajoute('ecarte-poulie-vis-a-vis',{sexe:'m',objets:{m1_cables:{L:[1.12,1.86,-.12],R:[-1.12,1.86,-.12],col:[[1.2,-.12,2.15],[-1.2,-.12,2.15]]}},fort:['pectoraux'],aide:['épaules'],cam:{c:[0,1.05,.05],h:2.45,l:2.9,az:28,el:8},T:[.5,1.3,.5,1.6],
     n:[['Départ','Un pied devant, buste penché, bras ouverts, coudes à peine fléchis.'],['Fermeture','Ramène les mains en arc de cercle, sans plier les coudes.'],['Fin','Mains devant le sternum, serre les pectoraux.'],['Retour','Ouvre lentement jusqu’à l’étirement.']],
     ch:u=>{const az=mix(84,-15,u),d=dir(az,mix(4,-24,u)),g=[-6,mix(-4,8,u)];return{p,pr:[a],hd:[-8],fL:[.12,0,.30,0,6,0],kL:[.1,0,1],fR:[-.12,.0,-.30,22,-8,0],kR:[-.1,0,1],h:main('m',p,a,g,d,.60),e:[c_(az)+.1,-.35,-s_(az)*1.1-.15],t:[0,1,.1],w:[-4],c:1,g}}}) }
  { const p=[0,.88,-.03],a=6;
    ajoute('ecarte-poulie-basse',{sexe:'f',objets:{m1_cables:{L:[1.05,.20,-.12],R:[-1.05,.20,-.12],col:[[1.13,-.12,1.95],[-1.13,-.12,1.95]]}},fort:['pectoraux'],aide:['épaules'],cam:{c:[0,.95,.05],h:2.2,l:2.75,az:28,el:8},T:[.5,1.3,.5,1.6],
     n:[['Départ','Un pied devant, bras ouverts vers le bas, paumes vers l’avant.'],['Montée','Monte les mains en arc, coudes à peine fléchis.'],['Haut','Les mains se rejoignent à hauteur du visage.'],['Retour','Redescends lentement par le même chemin.']],
     ch:u=>{const az=mix(78,-13,u),el=mix(-48,17,u),d=dir(az,el),g=[-4,mix(-4,6,u)];return{p,pr:[a],hd:[-4],fL:[.1,0,.24,0,6,0],kL:[.08,0,1],fR:[-.1,.0,-.27,20,-8,0],kR:[-.08,0,1],h:main('f',p,a,g,d,.53),e:[c_(az)+.15,-.5*c_(el),-s_(az)-.1],t:mx([.7,.72,.1],[.75,.65,-.1],u),w:[-4],c:1,g}}}) }
}
{ // PEC DECK
  // bras de machine tournant autour d'un axe vertical placé au-dessus de l'épaule
  OBJ.m1_pecdeck=o=>{const g=new THREE.Group(),K=[],MT=NOIR.clone();MT.transparent=true;const zc=o.zc,H=o.y+.05;g.add(post(0,0,H,zc,NOIR,.08),mesh(new THREE.BoxGeometry(.6,.03,.4),NOIR,0,.015,zc));
    for(const s of'LR'){const k=s==='L'?1:-1,P=V(k*o.P[0],o.y,o.P[1]);const f=tige(.03,NOIR);f.relie(V(0,o.y+.02,zc),P.clone().add(V(0,.02,0)));const ax=cyl(.035,.08,GRIS,'y'),t=tige(.02,GRIS),v=tige(.016,GRIS),h=tige(.02,ACIER);ax.position.copy(P);g.add(f,ax,t,v,h);K.push([s,P,t,v,h])}
    g.userData.maj=p=>{for(const[s,P,t,v,h]of K){const m=p['main'+s],q=V(m.x,o.y-.03,m.z);t.relie(P.clone().add(V(0,-.03,0)),q);v.relie(q,m.clone().add(V(0,.07,0)));h.relie(m.clone().add(V(0,.09,0)),m.clone().add(V(0,-.08,0)))}};return g};
  const p=[0,.555,0],a=-6,S=ep('m',p,a),P=[S[0],S[2]+.055],r=.592;
  ajoute('pec-deck',{sexe:'m',objets:{banc:{y:.45,l:.40,z:.07,inc:84,dos:.70,dz:-.1,dy:.04,pieds:[.08]},m1_pecdeck:{P,y:1.62,zc:-.42}},fort:['pectoraux'],aide:['épaules'],cam:{c:[0,.82,.05],h:2.15,l:1.95,az:32,el:12},T:[.5,1.2,.6,1.6],
   n:[['Départ','Dos collé au dossier, bras ouverts, coudes à peine fléchis.'],['Fermeture','Rapproche les poignées en arc de cercle, épaules basses.'],['Fin','Une seconde de contraction, mains devant le sternum.'],['Retour','Contrôle l’ouverture, sans dépasser la ligne des épaules.']],
   ch:u=>{const z=mix(80,-15,u);return{p,pr:[a],hd:[4],f:[.24,0,.50,0,12,0],k:[.3,1,.4],h:[P[0]+r*s_(z),S[1]-.10,P[1]+r*c_(z)],e:[c_(z)+.05,-.45,-s_(z)],t:[0,1,0],w:[0],c:1,g:[-8,mix(-4,6,u)]}}});
}
{ // PULL-OVER HALTÈRE
  // un seul haltère, disque du haut posé sur les deux paumes
  OBJ.m1_haltere=()=>{const g=new THREE.Group();g.add(cyl(.014,.16,ACIER,'y'));for(const q of[-1,1]){const d=tour([[0,-.04],[.058,-.04],[.068,-.03],[.068,.03],[.058,.04],[0,.04]],NOIR,40);d.position.y=q*.108;g.add(d)}
    g.userData.maj=p=>{const n=['L','R'].map(s=>p.r[s].pn.clone().applyQuaternion(p['qm'+s])),d=n[0].add(n[1]).normalize(),c=s=>p.r[s].palm.clone().applyQuaternion(p['qm'+s]).add(p.p['wrist.'+s]);const m=c('L').add(c('R')).multiplyScalar(.5);g.position.copy(m).addScaledVector(d,-.066);g.quaternion.setFromUnitVectors(V(0,1,0),d)};return g};
  const p=[0,.53,0],S=ep('f',p,-90);
  ajoute('pull-over-haltere',{sexe:'f',objets:{m1_haltere:1,banc:{y:.43,l:.98,z:-.30}},fort:['pectoraux','dorsaux'],aide:['triceps'],cam:{c:[0,.62,-.25],h:1.5,l:2.0,az:64,el:12},T:[.5,1.7,.3,1.4],
   n:[['Départ','Haltère au-dessus de la poitrine, bras presque tendus.'],['Descente','Descends l’haltère en arc derrière la tête, côtes basses.'],['Étirement','Arrête quand les bras arrivent dans l’axe du corps.'],['Remontée','Remonte par le même arc, sans plier les coudes.']],
   ch:u=>{const b=mix(-2,90,u),an=mix(66,98,u),d=uni([-.22,c_(b),-s_(b)]);return{p,pr:[-90],hd:[2],f:[.24,0,.47,0,14,0],k:[.3,1,.3],h:OBJ.m1_.main('f',p,-90,[4,0],d,mix(.497,.525,ss(0,.6,u))),e:[1,.45*s_(b),.45*c_(b)],t:[-1,0,0],w:[0,1,-.35,c_(an),-s_(an)],c:.05,g:[4,0]}}});
}
{ // SOULEVÉ DE TERRE SUMO
  const x=.17,b={f:[.44,0,.125,0,38,0],k:[.8,0,.75],t:IN,w:[0],c:1,e:[1,0,-.5]},P=(p,a,z,D=.634)=>({...b,p,pr:[a],hd:[-.5*a],h:OBJ.m1_.pend('m',p,a,[0,0],x,z,D)});
  ajoute('souleve-de-terre-sumo',{sexe:'m',objets:{barre:1},fort:['fessiers','quadriceps'],aide:['adducteurs','ischios','lombaires','trapèzes','dorsaux','avant-bras'],cam:{c:[0,.83,0],h:2.05,l:2.15,az:44,el:9},T:[.6,1.5,.5,1.5],debut:.1,
   n:[['Départ','Pieds larges, mains entre les genoux, buste droit.'],['Montée','Pousse les genoux vers l’extérieur, la barre reste contre toi.'],['Haut','Hanches et genoux tendus, sans te pencher en arrière.'],['Descente','Redescends par le même chemin, dos plat.']],
   ch:[[0,{...P([0,.562,-.2],44,.12)}],[.4,P([0,.725,-.17],39,.138)],[.72,P([0,.865,-.09],22,.155)],[1,P([0,.93,-.005],1,.174)]]});
}
{ // ROWING PENDLAY
  const p=[0,.717,-.30],a=79,x=.30,H0=OBJ.m1_.pend('f',p,a,[0,4],x,.135,.554),B=loc(p,a,[x,.345,.143]);
  ajoute('rowing-pendlay',{sexe:'f',objets:{barre:1},fort:['dorsaux','trapèzes'],aide:['biceps','lombaires','épaules'],cam:{c:[0,.54,.02],h:1.4,l:2.15,az:50,el:10},T:[.8,.6,.12,1.0],
   n:[['Départ','Barre au sol, buste à l’horizontale, dos plat, bras tendus.'],['Tirage','Tire d’un coup vers le bas des pectoraux.'],['Haut','La barre touche le buste, qui n’a pas bougé.'],['Retour','Repose la barre au sol avant chaque répétition.']],
   ch:u=>({p,pr:[a],hd:[-34],...deb('f',.14,.1,10),h:[x,mix(H0[1],B[1],u),mix(H0[2],B[2],u*u)],e:[.75,.35+.2*u,-.9],t:IN,w:[0],c:1,g:[0,mix(4,-10,u)]})});
}
{ // ROWING HALTÈRE À UN BRAS
  const p=[.15,.925,-.13],a=80,D=.632,fR=jambe(M_,p,.035,2,93,24,0),H0=plus(OBJ.m1_.pend('m',[0,p[1],p[2]],a,[0,8],.215,.36,D),[p[0],0,0]),B=loc(p,a,[.235,.19,.215]);
  ajoute('rowing-haltere-a-un-bras',{sexe:'m',objets:{halteres:{seul:'L'},banc:{y:.43,l:1.2,z:.07}},fort:['dorsaux','trapèzes'],aide:['biceps','épaules'],cam:{c:[.08,.66,.0],h:1.6,l:1.8,az:52,el:10},T:[.5,1.0,.35,1.5],
   n:[['Départ','Un genou et une main sur le banc, dos plat, bras tendu.'],['Tirage','Tire le coude vers la hanche, près du corps.'],['Haut','Haltère à côté du ventre, épaules face au sol.'],['Descente','Redescends lentement et laisse l’omoplate s’étirer.']],
   ch:u=>({p,pr:[a],hd:[-22],fL:[.36,0,-.02,0,10,0],kL:[.15,0,1],fR,kR:[0,-1,.3],hR:[-.03,.455,.55],eR:[-.7,.1,-.7],tR:[1,0,0],wR:[0,1,0,0,1],cR:[.03],gR:[0,6],hL:[mix(H0[0],B[0],u),mix(H0[1],B[1],u),mix(H0[2],B[2],Math.pow(u,1.15))],eL:[.2,.15+.6*u,-1],tL:[0,.0,1],wL:[0],cL:[1],gL:[0,mix(8,-12,u)]})});
}
{ // ROWING BUSTE APPUYÉ
  // planche inclinée sous la poitrine, tête vers l'avant
  OBJ.m1_appui=o=>{const g=new THREE.Group(),q=(k,e=0)=>V(...loc(o.p,o.a,[0,k,o.e+.035+e])),b=bloc(.28,.07,o.k[1]-o.k[0],COUS);b.position.copy(q((o.k[0]+o.k[1])/2));b.quaternion.setFromUnitVectors(V(0,0,1),q(1).sub(q(0)).normalize());g.add(b);const A=q(o.k[1]-.12,.04),Z=q(o.k[0]+.06,.04);g.add(post(0,0,A.y,A.z),post(0,0,Z.y,Z.z),mesh(new THREE.BoxGeometry(.05,.03,Math.abs(A.z-Z.z)),GRIS,0,.015,(A.z+Z.z)/2));for(const v of[A,Z])g.add(mesh(new THREE.BoxGeometry(.5,.035,.05),GRIS,0,.018,v.z));return g};
  const p=[0,.74,-.22],a=55,H0=OBJ.m1_.pend('f',p,a,[0,8],.19,.17,.553),B=loc(p,a,[.225,.13,.10]);
  ajoute('rowing-buste-appuye',{sexe:'f',objets:{halteres:1,m1_appui:{p,a,e:.115,k:[-.06,.47]}},fort:['dorsaux','trapèzes'],aide:['biceps','épaules'],cam:{c:[0,.62,-.1],h:1.55,l:1.6,az:56,el:10},T:[.5,1.0,.4,1.5],
   n:[['Départ','Poitrine sur le banc incliné, bras tendus sous les épaules.'],['Tirage','Tire les coudes vers les hanches, le buste reste collé.'],['Haut','Omoplates serrées, haltères à hauteur du ventre.'],['Descente','Redescends lentement jusqu’aux bras tendus.']],
   ch:u=>({p,pr:[a],hd:[-20],f:[.13,.0,-.72,38,4,0],k:[.05,0,1],h:mx(H0,B,u),e:[.25,.1+.5*u,-1],t:[0,0,1],w:[0],c:1,g:[0,mix(8,-12,u)]})});
}
{ // ROWING T-BAR
  // barre bloquée au sol derrière les pieds, disques devant, poignée en V
  OBJ.m1_tbar=o=>{const g=new THREE.Group(),P=V(...o.P),t=tige(.014,ACIER),m=tige(.025,ACIER),k=tour([[.025,-.05],[.165,-.05],[.175,-.04],[.175,.04],[.165,.05],[.025,.05]],NOIR),h=[0,1].map(()=>axe(cyl(.014,.13,ACIER))),v=[0,1].map(()=>tige(.008,ACIER));const s=mesh(new THREE.BoxGeometry(.16,.06,.16),NOIR,P.x,.03,P.z);g.add(t,m,k,s,...h,...v);
    g.userData.maj=p=>{const c=p.mainL.clone().add(p.mainR).multiplyScalar(.5),d=c.clone().sub(P).normalize(),E=c.clone().addScaledVector(d,.42);t.relie(P,E);m.relie(E,E.clone().addScaledVector(d,.22));k.position.copy(E).addScaledVector(d,.10);k.quaternion.setFromUnitVectors(V(0,1,0),d);['L','R'].forEach((s,i)=>{const x=p.r[s].ax.clone().applyQuaternion(p['qm'+s]);x.multiplyScalar(Math.sign(x.dot(d))||1);h[i].position.copy(p['main'+s]);h[i].quaternion.setFromUnitVectors(V(1,0,0),x);v[i].relie(p['main'+s].clone().addScaledVector(x,.062),c.clone().addScaledVector(d,.12))})};return g};
  const p=[0,.80,-.30],a=46,P=[0,.06,-1.62],x=.075,H0=OBJ.m1_.pend('m',p,a,[0,6],x,.12,.632),R=Math.hypot(H0[1]-P[1],H0[2]-P[2]),A0=Math.atan2(H0[1]-P[1],H0[2]-P[2])/D2R,B=loc(p,a,[x,.20,.195]),A1=Math.atan2(B[1]-P[1],B[2]-P[2])/D2R;
  ajoute('rowing-t-bar',{sexe:'m',objets:{m1_tbar:{P}},fort:['dorsaux','trapèzes'],aide:['biceps','lombaires','épaules'],cam:{c:[0,.70,-.38],h:1.75,l:2.5,az:62,el:10},T:[.5,1.0,.4,1.4],
   n:[['Départ','Barre entre les jambes, buste penché, dos plat, bras tendus.'],['Tirage','Tire les coudes vers l’arrière, près du corps.'],['Haut','La poignée arrive au ventre, omoplates serrées.'],['Descente','Contrôle le retour, le buste reste fixe.']],
   ch:u=>{const w=mix(A0,A1,u);return{p,pr:[a],hd:[-24],...deb('m',.22,.02,12),h:[x,P[1]+R*s_(w),P[2]+R*c_(w)],e:[.4,.1+.3*u,-1],t:[0,s_(w),c_(w)],w:[0],c:1,g:[0,mix(6,-10,u)]}}});
}
{ // ROWING MACHINE
  // appui de poitrine vertical, réglé sur le buste
  OBJ.m1_poitrine=o=>{const g=new THREE.Group(),b=bloc(.26,.07,.34,COUS);b.rotation.x=Math.PI/2+(o.a||0)*D2R;b.position.set(0,o.y,o.z+.035);const c=tige(.022,GRIS);c.relie(V(0,o.y-.02,o.z+.07),V(0,o.y-.02,o.z2));g.add(b,c,post(0,0,o.y+.0,o.z2,GRIS));return g};
  const p=[0,.555,0],a=5,S=ep('f',p,a),P=[.32,.14,.36],y0=.86,r2=(y0-.08-P[1])**2+(.10-P[2])**2;
  ajoute('rowing-machine',{sexe:'f',objets:{banc:{y:.45,l:.38,z:.03,pieds:[.0]},m1_poitrine:{y:.90,z:.165,z2:.36,a:5},m1_leviers:{P,d:[0,-.08,0],zb:.12}},fort:['dorsaux','trapèzes'],aide:['biceps','épaules'],cam:{c:[0,.68,.18],h:1.7,l:1.65,az:58,el:10},T:[.5,1.0,.4,1.5],
   n:[['Départ','Poitrine contre l’appui, bras tendus, omoplates relâchées.'],['Tirage','Tire avec les coudes, vers l’arrière.'],['Fin','Omoplates serrées, la poitrine reste contre l’appui.'],['Retour','Laisse les bras se tendre lentement.']],
   ch:u=>{const z=mix(.592,.10,u),y=P[1]+.08+Math.sqrt(r2-(z-P[2])**2);return{p,pr:[a],hd:[-2],f:[.2,0,.42,0,10,0],k:[.3,1,.4],h:[P[0],y,z],e:[.45,mix(-.8,-.3,u),mix(-.5,-1,u)],t:[0,1,.0],w:[0],c:1,g:[0,mix(8,-12,u)]}}});
}
{ // TIRAGE VERTICAL À UN BRAS
  const p=[0,.52,0],x0=.2;
  ajoute('tirage-vertical-a-un-bras',{sexe:'m',objets:{m1_cables:{L:[x0,2.16,.15],col:[[0,.80,2.25]],ax:'x'},banc:{y:.42,l:.4,z:.05,pieds:[.05]},cale:{t:.22,b:[.42,.76],fixe:1}},fort:['dorsaux'],aide:['biceps','trapèzes'],cam:{c:[0,1.09,.17],h:2.6,l:1.75,az:128,el:6},T:[.6,1.1,.35,1.6],
   n:[['Départ','Bras tendu, laisse l’omoplate monter.'],['Tirage','Descends l’épaule, puis tire le coude vers la hanche.'],['Bas','Coude près du corps, poignée à hauteur d’épaule.'],['Retour','Remonte lentement jusqu’à l’étirement.']],
   ch:u=>{const a=mix(-2,-9,u),S=ep('m',p,a),H=OBJ.m1_.main('m',p,-2,[14,0],uni([0,1,.13]),.634),v=mix(0,1,u);return{p,pr:[a],hd:[mix(0,2,u)],f:[.17,0,.50,0,10,0],k:[.15,1,.4],hL:mx(H,[S[0]+.03,S[1]+.0,S[2]+.20],v),eL:[.55,-1,mix(.45,-.3,u)],tL:[0,-.15*u,-1],wL:[0],cL:[1],gL:[mix(14,-8,u),0],hR:[-.17,.625,.27],eR:[-1,.1,-.5],tR:[1,.1,0],wR:[0,1,.12,-.12,1],cR:[.12],gR:[0,0]}}});
}
{ // PULL-OVER À LA POULIE
  const p=[0,.885,-.10],a=20;
  ajoute('pull-over-a-la-poulie',{sexe:'f',objets:{poulie:{de:[0,2.02,.66],col:.98,prise:'barre',haut:2.15}},fort:['dorsaux'],aide:['triceps','épaules','abdos'],cam:{c:[0,1.05,.2],h:2.5,l:1.75,az:62,el:6},T:[.5,1.2,.4,1.6],
   n:[['Départ','Buste légèrement penché, bras presque tendus devant toi.'],['Tirage','Descends la barre en arc, sans plier les coudes.'],['Bas','La barre arrive aux cuisses, épaules basses.'],['Retour','Remonte lentement jusqu’à l’étirement des dorsaux.']],
   ch:u=>{const w=mix(122,1.5,u),g=[mix(4,-6,u),mix(4,-4,u)];return{p,pr:[a],hd:[-12],...deb('f',.12),h:OBJ.m1_.main('f',p,a,g,uni([.12,-c_(w),s_(w)]),.546),e:[1,-.3*s_(w),-.3*c_(w)],t:IN,w:[0],c:1,g}}});
}
{ // SHRUGS HALTÈRES
  const p=[0,.988,0],a=2;
  ajoute('shrugs-halteres',{sexe:'m',objets:{halteres:1},fort:['trapèzes'],aide:['avant-bras'],cam:{c:[0,.98,0],h:2.1,l:1.5,az:144,el:7},T:[.5,.8,.7,1.2],
   n:[['Départ','Bras tendus le long du corps, épaules basses.'],['Montée','Monte les épaules vers les oreilles, tout droit.'],['Haut','Une seconde de pause, sans rouler les épaules.'],['Descente','Redescends lentement jusqu’en bas.']],
   ch:u=>{const g=[mix(-6,23,u),0];return{p,pr:[a],hd:[-2],...deb('m',.12),h:OBJ.m1_.main('m',p,a,g,uni([mix(.105,.115,u),-1,.02]),.63),e:[.35,0,-1],t:[0,0,1],w:[0],c:1,g}}});
}
{ // EXTENSION LOMBAIRE AU BANC
  // banc à 45° : appui de cuisses, plaque et rouleau derrière les chevilles
  const al=45,p=[0,.875,.10],D=M_,L=(D.L1+D.L2)*.997,an=[p[1]-L*c_(al),p[2]-L*s_(al)];
  OBJ.m1_lombaire=()=>{const g=new THREE.Group(),q=(k,e)=>V(0,p[1]-k*c_(al)-e*s_(al),p[2]-k*s_(al)+e*c_(al));
    const b=bloc(.40,.08,.26,COUS);b.position.copy(q(.25,.135));b.quaternion.setFromUnitVectors(V(0,0,1),q(0,0).sub(q(1,0)).normalize());g.add(b);
    const f=bloc(.46,.03,.32,NOIR,.02);f.position.copy(q(L+.095,.045));f.quaternion.setFromUnitVectors(V(0,1,0),q(0,0).sub(q(1,0)).normalize());g.add(f);
    const r=cyl(.045,.46,COUS);r.position.copy(q(L-.075,-.098));g.add(r);
    const A=q(.25,.18),B=q(L+.12,.18),R1=tige(.028,GRIS);R1.relie(q(.2,.19),q(L+.10,.19));g.add(R1,post(0,0,A.y,A.z,GRIS),mesh(new THREE.BoxGeometry(.6,.035,.06),GRIS,0,.018,A.z),mesh(new THREE.BoxGeometry(.6,.035,.06),GRIS,0,.018,an[1]-.05),mesh(new THREE.BoxGeometry(.05,.03,A.z-an[1]+.05),GRIS,0,.015,(A.z+an[1]-.05)/2));
    for(const s of[-1,1]){const t=tige(.014,GRIS);t.relie(q(L-.075,-.098).setX(s*.235),q(L+.095,.05).setX(s*.235));g.add(t)}return g};
  ajoute('extension-lombaire-au-banc',{sexe:'m',objets:{m1_lombaire:1},fort:['lombaires'],aide:['fessiers','ischios'],cam:{c:[0,.72,.10],h:1.75,l:1.9,az:66,el:9},T:[.5,1.7,.3,1.4],
   n:[['Haut','Corps aligné des talons à la tête, appui juste sous les hanches.'],['Descente','Penche le buste depuis les hanches, dos plat.'],['Bas','Arrête quand les ischios sont bien étirés.'],['Remontée','Remonte jusqu’à l’alignement, sans cambrer au-delà.']],
   ch:u=>{const a=mix(al,112,u),q=v=>loc(p,a,v);return{p,pr:[a],hd:[mix(-2,-8,u)],f:pied(D,.10,an[0],an[1],al,4),k:[.02,-.7,.7],hL:q([-.10,.385,.182]),eL:loc([0,0,0],a,[.7,-1,.5]),tL:loc([0,0,0],a,[.35,.9,.1]),wL:[0,1,...loc([0,0,0],a,[-1,.22,-.42])],cL:[.22],hR:q([.095,.315,.170]),eR:loc([0,0,0],a,[-.7,-1,.7]),tR:loc([0,0,0],a,[-.35,.9,.1]),wR:[0,1,...loc([0,0,0],a,[1,.12,-.42])],cR:[.22],g:[0,6]}}});
}
{ // GOOD MORNING
  const G=(p,a)=>({p,pr:[a],h:loc(p,a,[.40,.505,-.089]),e:loc([0,0,0],a,[.35,-1,-.5]),hd:[-.33*a]}),b={f:[.15,0,.11,0,10,0],k:[.2,0,1],t:IN,w:[-25],c:1};
  ajoute('good-morning',{sexe:'m',objets:{barre:1},fort:['ischios','fessiers'],aide:['lombaires'],cam:{c:[0,.95,0],h:2.15,l:2.1,az:58,el:9},T:[.5,1.8,.3,1.4],
   n:[['Départ','Barre sur le haut du dos, genoux déverrouillés.'],['Descente','Recule les hanches, dos plat, abdos serrés.'],['Bas','Arrête quand les ischios sont bien étirés.'],['Remontée','Pousse les hanches vers l’avant pour te redresser.']],
   ch:[[0,{...b,...G([0,.983,-.005],3)}],[.5,{...b,...G([0,.962,-.15],36)}],[1,{...b,...G([0,.915,-.285],68)}]]});
}
{ // DÉVELOPPÉ ARNOLD
  const p=[0,.565,0],S=ep('m',p,-10),L3=(a,b,c,u)=>a.map((v,i)=>v*(1-u)*(1-2*u)+b[i]*4*u*(1-u)+c[i]*u*(2*u-1));
  ajoute('developpe-arnold',{sexe:'m',objets:{halteres:1,banc:{y:.45,l:.36,z:.05,inc:80,dos:.66,dz:-.1,dy:.06,pieds:[.08]}},fort:['épaules'],aide:['triceps','trapèzes'],cam:{c:[0,.92,.08],h:2.2,l:1.6,az:36,el:7},T:[.6,1.5,.4,1.6],debut:.1,
   n:[['Départ','Haltères devant les épaules, paumes vers toi.'],['Montée','Ouvre les coudes et tourne les paumes vers l’avant en poussant.'],['Haut','Bras tendus au-dessus des épaules, paumes vers l’avant.'],['Descente','Reviens par le même chemin, en contrôlant.']],
   ch:u=>{const q=180*ss(-.02,.92,u);return{p,pr:[-10],hd:[6],f:[.22,0,.52,0,12,0],k:[.3,1,.4],h:L3([S[0]-.03,S[1]+.16,S[2]+.20],[S[0]+.20,S[1]+.345,S[2]+.12],[S[0]+.03,S[1]+.722,S[2]+.0],u),e:L3([.12,-1,.75],[.85,-.6,.2],[1,-.4,.2],u),t:[c_(q),0,-s_(q)],w:[0],c:1}}});
}
