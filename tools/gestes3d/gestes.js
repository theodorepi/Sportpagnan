// ---------- Exercices : un geste = un chemin entre deux positions, parcouru dans les deux sens ----------
const tete=(o,n)=>({...o,hd:n});
// chemin : fonction de 0 à 1, ou liste [[u, pose]…] ; T = [attente, aller, pause, retour]
const cycle=(ch,T=[.5,1.4,.4,1.1])=>{const L=typeof ch==='function'?Array.from({length:9},(_,i)=>{const u=i/8;return[u,ch(u*u*(3-2*u))]}):ch,[h,d,b,r]=T,k=[[0,L[0][1]]];for(const[u,o]of L)k.push([h+u*d,o]);for(const[u,o]of[...L].reverse())k.push([h+d+b+(1-u)*r,o]);k.push([h+d+b+r+.35,L[0][1]]);return k};
const temps=([h,d,b,r],n)=>[[0,...n[0],0],[h,...n[1],h+d*.5],[h+d-.06,...n[2],h+d+b*.5],[h+d+b,...n[3],h+d+b+r*.5]];
const SH={m:[.207,.464,.025],f:[.161,.449,.006]},BR={m:[.271,.375,.636],f:[.255,.31,.56]}; // épaule dans le repère du buste ; bras, avant-bras jusqu'à la prise, total
const ep=(s,p,a)=>loc(p,a,SH[s]),plus=(a,b,k=1)=>a.map((v,i)=>v+b[i]*k),uni=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)};
const deb=(s,x=.12,z=.1,o=8)=>({f:[x,0,z,0,o,0],k:[.2,0,1]}); // debout, pieds à plat
// pied dont la cheville est donnée : angle P du pied, retourne l'appui de l'avant-pied
const pied=(D,x,ay,az,P,ou=0)=>[x,ay+D.by*c_(P)-D.bz*s_(P),az+D.by*s_(P)+D.bz*c_(P),P,ou,0];
const chev=(D,by,bz,P)=>[by-(D.by*c_(P)-D.bz*s_(P)),bz-(D.by*s_(P)+D.bz*c_(P))]; // cheville pour un avant-pied fixe
const M_=DIM.m,F_=DIM.f,IN=[-1,0,0],mix=(a,b,u)=>a+(b-a)*u,mx=(a,b,u)=>a.map((v,i)=>mix(v,b[i],u));
const ajoute=(id,o)=>{const T=o.T||[.5,1.4,.4,1.1];EX.push({id,lent:1,nom:id,famille:'',cle:'',k:o.k||cycle(o.ch,T),etapes:temps(T,o.n),debut:T[0]+T[1]+T[2]/2,...o})};
// développé : coudes sous les mains, à partir de l'épaule. dr = descente du coude, ho = direction horizontale du bras
const pousse=(s,S,u,{dr,ho,haut,ecart=.0,t})=>{const[a,b]=BR[s],h=uni(ho),r=Math.sqrt(a*a-dr*dr),E=[S[0]+h[0]*r,S[1]-dr,S[2]+h[1]*r],B=[E[0]-.01,E[1]+b,E[2]],H=[S[0]+ecart,S[1]+haut,S[2]],q=Math.sin(u*Math.PI)*.03;const P=mx(H,B,u);P[0]+=q;return{h:P,e:[h[0],-.7,h[1]],t:t||[-h[0],0,-h[1]],w:[-14],c:1}};

{ // DÉVELOPPÉ COUCHÉ BARRE
  const p=[0,.535,0],S=ep('m',p,-90),x=.40,pose={p,pr:[-90],hd:[4],f:[.27,0,.52,0,14,0],k:[.3,1,.3],t:IN,w:[-16],c:1};
  ajoute('developpe-couche-barre',{sexe:'m',objets:{barre:1,banc:{y:.43,l:1.2,z:-.42}},fort:['pectoraux'],aide:['triceps','épaules'],cam:{c:[0,.62,-.1],h:1.45,l:1.9,az:58,el:16},T:[.6,1.5,.3,1.1],
   n:[['Départ','Omoplates serrées, pieds au sol, bras tendus au-dessus des épaules.'],['Descente','Descends en contrôlant, coudes à mi-chemin entre le buste et les épaules.'],['Bas','La barre touche le bas des pectoraux.'],['Poussée','Pousse vers le haut et légèrement vers les épaules.']],
   ch:u=>({...pose,h:[x,mix(S[1]+.657,.535+.182,u),mix(S[2]+.01,-.325,Math.pow(u,.85))],e:[1,-.8,.45]})});
}
{ // DÉVELOPPÉ COUCHÉ HALTÈRES
  const p=[0,.53,0],S=ep('f',p,-90);
  ajoute('developpe-couche-halteres',{sexe:'f',objets:{halteres:1,banc:{y:.43,l:1.15,z:-.40}},fort:['pectoraux'],aide:['triceps','épaules'],cam:{c:[0,.6,-.1],h:1.4,l:1.7,az:58,el:16},T:[.6,1.5,.3,1.1],
   n:[['Départ','Haltères au-dessus des épaules, bras tendus.'],['Descente','Coudes à 45° du buste, avant-bras verticaux.'],['Bas','Descends jusqu’à l’étirement des pectoraux.'],['Poussée','Pousse en rapprochant les haltères sans les cogner.']],
   ch:u=>({p,pr:[-90],hd:[4],f:[.24,0,.47,0,14,0],k:[.3,1,.3],...pousse('f',S,u,{dr:.07,ho:[.8,.6],haut:.598,ecart:.02})})});
}
{ // DÉVELOPPÉ INCLINÉ HALTÈRES (banc à 30°)
  const p=[0,.545,0],S=ep('m',p,-60);
  ajoute('developpe-incline-halteres',{sexe:'m',objets:{halteres:1,banc:{y:.44,l:.36,z:.06,inc:30,dos:.82,dz:-.04,dy:0,pieds:[.1]}},fort:['pectoraux','épaules'],aide:['triceps'],cam:{c:[0,.75,-.05],h:1.65,l:1.75,az:60,el:12},T:[.6,1.5,.3,1.1],
   n:[['Départ','Banc à 30°, haltères au-dessus des épaules.'],['Descente','Avant-bras verticaux, coudes vers le bas et l’extérieur.'],['Bas','Haltères à hauteur du haut des pectoraux.'],['Poussée','Pousse en rapprochant légèrement les haltères.']],
   ch:u=>({p,pr:[-60],hd:[10],f:[.27,0,.52,0,14,0],k:[.3,1,.3],...pousse('m',S,u,{dr:.09,ho:[.8,.6],haut:.70,ecart:.0})})});
}
{ // ÉCARTÉ COUCHÉ HALTÈRES
  const p=[0,.53,0],S=ep('f',p,-90);
  ajoute('ecarte-couche-halteres',{sexe:'f',objets:{halteres:1,banc:{y:.43,l:1.15,z:-.40}},fort:['pectoraux'],aide:['épaules'],cam:{c:[0,.6,-.1],h:1.35,l:1.75,az:38,el:18},T:[.6,1.7,.3,1.3],
   n:[['Départ','Bras au-dessus des pectoraux, coudes à peine fléchis.'],['Ouverture','Ouvre en arc de cercle, sans plier davantage les coudes.'],['Étirement','Arrête quand les bras arrivent à hauteur du buste.'],['Fermeture','Referme en arc, comme pour enlacer un arbre.']],
   ch:u=>{const a=mix(4,82,u);return{p,pr:[-90],hd:[4],f:[.24,0,.47,0,14,0],k:[.3,1,.3],h:[S[0]+.525*s_(a)-.02,S[1]+.525*c_(a),S[2]+.03],e:[c_(a),-s_(a)-.3,.25],t:[0,0,-1],w:[-6],c:1}}});
}
{ // DÉVELOPPÉ MILITAIRE BARRE
  const p=[0,.988,0],x=.29;
  ajoute('developpe-militaire-barre',{sexe:'m',objets:{barre:1},fort:['épaules'],aide:['triceps','trapèzes','abdos'],cam:{c:[0,1.12,0],h:2.4,l:1.95,az:52,el:6},T:[.6,1.1,.5,1.3],debut:.1,
   n:[['Départ','Barre en haut des pectoraux, fessiers et abdos serrés.'],['Poussée','La barre monte tout droit, recule un peu la tête pour la laisser passer.'],['Haut','Bras tendus, tête sous la barre.'],['Descente','Ramène la barre en haut des pectoraux.']],
   k:cycle([[0,{p,pr:[-3],...deb('m',.15),h:[x,1.46,.165],e:[.55,-1,.45],t:IN,w:[-16],c:1,hd:[-6]}],[.35,{h:[x,1.66,.185],e:[.8,-1,.3],hd:[-12],p:[0,.988,.01],pr:[-5]}],[.62,{h:[x,1.86,.11],e:[1,-.6,.3],hd:[-4]}],[1,{h:[x,2.105,.02],pr:[1],p,e:[1,-.2,.2],hd:[4],g:[10,0]}]].map(([u,o],i,L)=>[u,Object.assign({},...L.slice(0,i+1).map(z=>z[1]),{g:o.g||[0,0]})]),[.6,1.1,.5,1.3])});
}
{ // DÉVELOPPÉ ÉPAULES HALTÈRES, assis
  const p=[0,.555,0],S=ep('f',p,-10);
  ajoute('developpe-epaules-halteres',{sexe:'f',objets:{halteres:1,banc:{y:.45,l:.36,z:.05,inc:80,dos:.62,dz:-.1,dy:.06,pieds:[.08]}},fort:['épaules'],aide:['triceps','trapèzes'],cam:{c:[0,.88,.05],h:1.85,l:1.5,az:36,el:7},T:[.6,1.1,.4,1.3],debut:.1,
   n:[['Départ','Avant-bras verticaux, haltères à hauteur des oreilles.'],['Poussée','Pousse vers le haut sans cambrer.'],['Haut','Bras tendus au-dessus des épaules.'],['Descente','Redescends lentement jusqu’au départ.']],
   ch:u=>({p,pr:[-10],hd:[8],f:[.2,0,.5,0,12,0],k:[.3,1,.4],...pousse('f',S,1-u,{dr:.05,ho:[.9,.42],haut:.60,ecart:.03})})});
}
{ // ÉLÉVATIONS LATÉRALES
  const p=[0,.903,0],S=ep('f',p,4);
  ajoute('elevations-laterales-halteres',{sexe:'f',objets:{halteres:1},fort:['épaules'],aide:['trapèzes'],cam:{c:[0,.86,0],h:1.9,l:1.75,az:26,el:6},T:[.5,1.1,.35,1.5],
   n:[['Départ','Bras le long du corps, coudes à peine fléchis.'],['Montée','Monte les coudes sur les côtés, sans élan.'],['Haut','Arrête à hauteur d’épaules.'],['Descente','Freine la descente.']],
   ch:u=>{const a=mix(9,86,u),r=.53;return{p,pr:[4],hd:[-3],...deb('f',.13),h:[S[0]+.01+r*s_(a),S[1]-r*c_(a),S[2]+.03+.11*s_(a)],e:[-.1*c_(a),.25*s_(a),-1],t:[0,-.12*s_(a),1],w:[0],c:1,g:[-8*u,0]}}});
}
{ // CURLS
  const C1=(s,p,x,psi)=>u=>{const a=mix(9,138,u),S=ep(s,p,0),[l1,l2]=BR[s],E=[S[0]+.035,S[1]-l1+.004,S[2]-.005+.05*u],d=[.17*(1-ss(0,.45,u)),-c_(a),s_(a)],q=psi*ss(.05,.5,u),T0=[0,s_(a),c_(a)];
    return{p,pr:[0],hd:[-2],...deb(s,.12),h:plus(E,d,l2-.012),e:[.12,-.6,-1],t:[s_(q),T0[1]*c_(q),T0[2]*c_(q)],w:[0],c:1}};
  const n=(a,b)=>[['Départ',a],['Montée','Coudes fixes le long du corps.'],['Haut',b],['Descente','Redescends lentement, bras presque tendus.']];
  ajoute('curl-halteres',{sexe:'m',objets:{halteres:1},fort:['biceps'],aide:['avant-bras'],cam:{c:[0,.95,.05],h:2.05,l:1.4,az:48,el:6},T:[.5,1.1,.35,1.5],n:n('Bras tendus, paumes vers les cuisses.','Paumes vers les épaules, sans avancer les coudes.'),ch:C1('m',[0,.99,0],0,90)});
  ajoute('curl-marteau',{sexe:'f',objets:{halteres:1},fort:['biceps','avant-bras'],aide:[],cam:{c:[0,.87,.05],h:1.9,l:1.35,az:48,el:6},T:[.5,1.1,.35,1.5],n:n('Bras tendus, paumes face à face.','Pouces vers les épaules, les paumes restent face à face.'),ch:C1('f',[0,.903,0],0,0)});
}
{ // EXTENSION TRICEPS À LA POULIE
  const p=[0,.985,-.02],a0=8,S=ep('m',p,a0),[l1,l2]=BR.m,E=[S[0]+.015,S[1]-l1+.006,S[2]+.03];
  ajoute('extension-triceps-a-la-poulie',{sexe:'m',objets:{poulie:{de:[0,2.12,.42],col:.72,prise:'courte'}},fort:['triceps'],aide:['avant-bras'],cam:{c:[0,1.1,.2],h:2.45,l:1.6,az:66,el:6},T:[.5,1.0,.4,1.4],
   n:[['Départ','Coudes collés au corps, avant-bras un peu au-dessus de l’horizontale.'],['Poussée','Seuls les avant-bras bougent.'],['Bas','Tends complètement les bras.'],['Retour','Laisse remonter sans décoller les coudes.']],
   ch:u=>{const a=mix(112,9,u);const H=[mix(.17,.17,u),E[1]-l2*c_(a)*.985,E[2]+l2*s_(a)*.985];return{p,pr:[a0],hd:[-4],...deb('m',.12),h:H,e:[.35,-.7,-1],t:IN,w:[mix(0,-8,u)],c:1}}});
}
{ // BARRE AU FRONT
  const p=[0,.53,0],S=ep('f',p,-90),[l1,l2]=BR.f;
  ajoute('barre-au-front',{sexe:'f',objets:{barre:{r:.13},banc:{y:.43,l:1.15,z:-.40}},fort:['triceps'],aide:['avant-bras'],cam:{c:[0,.62,-.2],h:1.35,l:1.85,az:62,el:14},T:[.6,1.5,.3,1.1],
   n:[['Départ','Bras tendus, légèrement inclinés vers l’arrière.'],['Descente','Plie les coudes, le haut des bras ne bouge pas.'],['Bas','La barre descend derrière le front.'],['Extension','Tends les bras sans écarter les coudes.']],
   ch:u=>{const b=mix(18,26,u),E=[S[0],S[1]+l1*c_(b),S[2]-l1*s_(b)],a=mix(24,112,u);return{p,pr:[-90],hd:[4],f:[.24,0,.47,0,14,0],k:[.3,1,.3],h:[.17,E[1]+l2*.98*c_(a),E[2]-l2*.98*s_(a)],e:[.12,.8,.75],t:IN,w:[-6],c:1,g:[6,0]}}});
}
{ // ROWING BARRE
  const p=[0,.885,-.2],a=52,S=ep('m',p,a),x=.33,B=loc(p,a,[x,.15,.20]);
  ajoute('rowing-barre',{sexe:'m',objets:{barre:1},fort:['dorsaux','trapèzes'],aide:['biceps','lombaires','épaules'],cam:{c:[0,.75,.05],h:1.75,l:2.0,az:48,el:9},T:[.5,1.0,.35,1.4],
   n:[['Départ','Buste penché, dos plat, bras tendus sous les épaules.'],['Tirage','Tire les coudes vers l’arrière, le buste reste fixe.'],['Haut','La barre arrive au nombril, omoplates serrées.'],['Descente','Contrôle le retour jusqu’aux bras tendus.']],
   ch:u=>({p,pr:[a],hd:[-28],...deb('m',.15,.1,10),h:mx([x,S[1]-.605,S[2]-.02],B,u),e:[.45,.55,-1],t:IN,w:[0],c:1,g:[0,mix(4,-10,u)]})});
}
{ // SOULEVÉ DE TERRE
  const x=.33,b={f:[.15,0,.12,0,10,0],k:[.25,0,1],t:IN,w:[0],c:1,e:[1,0,-.4]};
  ajoute('souleve-de-terre',{sexe:'m',objets:{barre:1},fort:['fessiers','ischios','lombaires'],aide:['quadriceps','trapèzes','dorsaux','avant-bras'],cam:{c:[0,.85,0],h:2.0,l:2.05,az:48,el:9},T:[.6,1.5,.5,1.5],debut:.1,
   n:[['Départ','Barre contre les tibias, dos plat, bras tendus.'],['Montée','Pousse le sol, la barre reste contre les jambes.'],['Haut','Debout, hanches et genoux tendus, sans te pencher en arrière.'],['Descente','Recule les hanches, puis plie les genoux une fois la barre passée.']],
   ch:[[0,{...b,p:[0,.62,-.25],pr:[55],hd:[-30],h:[x,.225,.125]}],[.45,{...b,p:[0,.87,-.21],pr:[48],hd:[-24],h:[x,.52,.14]}],[.72,{...b,p:[0,.945,-.12],pr:[27],hd:[-12],h:[x,.70,.155]}],[1,{...b,p:[0,.988,-.005],pr:[0],hd:[0],h:[x,.835,.168]}]]});
}
{ // SOULEVÉ DE TERRE ROUMAIN
  const x=.29,b={f:[.12,0,.1,0,8,0],k:[.15,0,1],t:IN,w:[0],c:1,e:[1,0,-.4]};
  ajoute('souleve-de-terre-roumain',{sexe:'f',objets:{barre:1},fort:['ischios','fessiers'],aide:['lombaires','avant-bras'],cam:{c:[0,.78,0],h:1.85,l:2.0,az:48,el:8},T:[.5,1.6,.35,1.2],
   n:[['Départ','Debout, barre contre les cuisses, genoux déverrouillés.'],['Descente','Recule les hanches, dos plat, barre près des jambes.'],['Bas','Arrête quand les ischios sont bien étirés.'],['Remontée','Pousse les hanches vers l’avant.']],
   ch:[[0,{...b,p:[0,.9,0],pr:[2],hd:[0],h:[x,.80,.14]}],[.5,{...b,p:[0,.878,-.13],pr:[36],hd:[-14],h:[x,.665,.13]}],[1,{...b,p:[0,.835,-.225],pr:[69],hd:[-26],h:[x,.437,.135]}]]});
}
{ // HIP THRUST
  const L=.36,zb=0;
  ajoute('hip-thrust-barre',{sexe:'f',objets:{barre:{mousse:1},banc:{y:.40,w:1.05,l:.32,z:-.13,trans:1}},fort:['fessiers'],aide:['ischios','quadriceps'],cam:{c:[0,.42,.3],h:1.25,l:1.95,az:46,el:13},T:[.5,1.0,.6,1.3],
   n:[['Départ','Haut du dos contre le banc, barre au pli des hanches.'],['Montée','Pousse dans les talons, menton rentré.'],['Haut','Hanches tendues, tibias verticaux, pause d’une seconde.'],['Descente','Redescends sans poser les fesses.']],
   ch:u=>{const b=mix(38,1,u),p=[0,.485-L*s_(b),zb+L*c_(b)],a=-(90-b),H=loc(p,a,[.37,-.0,mix(.175,.165,u)]);return{p,pr:[a],hd:[mix(8,38,u)],f:[.17,0,.84,0,14,0],k:[.3,1,.2],h:H,e:[1,-.3,-.5],t:IN,w:[0],c:1}}});
}
{ // TIRAGES VERTICAUX
  const n=[['Départ','Bras tendus, épaules étirées, buste droit.'],['Tirage','Descends les épaules, puis tire les coudes vers le bas.'],['Bas',''],['Retour','Remonte lentement jusqu’aux bras tendus.']];
  { const p=[0,.52,0];ajoute('tirage-vertical-prise-large',{sexe:'m',objets:{poulie:{de:[0,2.16,.14],col:.78,prise:'barre',haut:2.25},banc:{y:.42,l:.4,z:.05,pieds:[.05]},cale:{t:.22,b:[.42,.74],fixe:1}},fort:['dorsaux'],aide:['biceps','trapèzes','épaules'],cam:{c:[0,1.05,.15],h:2.4,l:1.75,az:140,el:6},T:[.5,1.1,.35,1.5],
    n:n.map((q,i)=>i===2?['Bas','La barre arrive en haut de la poitrine, omoplates serrées.']:q),ch:u=>{const a=mix(-3,-17,u),S=ep('m',p,a);return{p,pr:[a],hd:[mix(-4,6,u)],f:[.16,0,.50,0,10,0],k:[.15,1,.4],h:mx([.43,S[1]+.635,.12],[.43,S[1]+.0,S[2]+.225],u),e:[1,-.9,mix(.15,-.25,u)],t:IN,w:[0],c:1,g:[mix(8,-6,u),0]}}}) }
  { const p=[0,.50,0];ajoute('tirage-vertical-prise-neutre',{sexe:'f',objets:{poulie:{de:[0,2.05,.2],col:.78,prise:'v',haut:2.15},banc:{y:.40,l:.4,z:.05,pieds:[.05]},cale:{t:.22,b:[.40,.74],fixe:1}},fort:['dorsaux'],aide:['biceps','trapèzes'],cam:{c:[0,.98,.15],h:2.25,l:1.6,az:128,el:6},T:[.5,1.1,.35,1.5],
    n:n.map((q,i)=>i===2?['Bas','La poignée arrive en haut de la poitrine, coudes vers les poches.']:q),ch:u=>{const a=mix(-2,-18,u),S=ep('f',p,a);return{p,pr:[a],hd:[mix(-4,6,u)],f:[.14,0,.45,0,10,0],k:[.15,1,.4],h:mx([.05,S[1]+.565,.16],[.05,S[1]-.03,S[2]+.2],u),e:[.55,-1,-.35],t:[0,-.2*u,-1],w:[0],c:1,g:[mix(8,-6,u),0]}}}) }
}
{ // ROWING ASSIS À LA POULIE
  const p=[0,.45,0];
  ajoute('rowing-assis-a-la-poulie',{sexe:'m',objets:{poulie:{de:[0,.62,1.12],col:1.3,prise:'v',haut:1.5},banc:{y:.35,l:.75,z:.05},plaque:{y:.322,z:.957,inc:-68}},fort:['dorsaux','trapèzes'],aide:['biceps','lombaires','épaules'],cam:{c:[0,.62,.45],h:1.45,l:1.9,az:62,el:10},T:[.5,1.1,.35,1.5],
   n:[['Départ','Bras tendus, épaules vers l’avant, dos droit.'],['Tirage','Redresse le buste et tire les coudes vers l’arrière.'],['Fin','La poignée arrive au nombril, omoplates serrées.'],['Retour','Laisse les bras se tendre et étire les dorsaux.']],
   ch:u=>{const a=mix(14,-4,u),S=ep('m',p,a),E=loc(p,a,[.05,.17,.215]);return{p,pr:[a],hd:[mix(-10,2,u)],f:pied(M_,.13,.32,.84,-68,6),k:[.15,1,0],h:mx([.05,S[1]-.17,S[2]+.575],E,u),e:[.35,-.9,-.7],t:[0,1,.1],w:[0],c:1,g:[0,mix(8,-10,u)]}}});
}
{ // LEG EXTENSION
  const p=[0,.56,0];
  ajoute('leg-extension',{sexe:'f',objets:{banc:{y:.46,l:.42,z:.12,w:.42,inc:76,dos:.62,dz:-.11,dy:.04,pieds:[.1]},levier:{sens:1},poignees:{x:.27,y:.47,z:.02}},fort:['quadriceps'],aide:[],cam:{c:[0,.68,.3],h:1.5,l:1.6,az:62,el:9},T:[.5,1.0,.7,1.4],
   n:[['Départ','Genoux dans l’axe de la machine, rouleau devant les chevilles.'],['Extension','Tends les jambes sans décoller le bassin.'],['Haut','Une seconde de pause, jambes tendues.'],['Descente','Freine le retour.']],
   ch:u=>({p,pr:[-13],hd:[8],f:jambe(F_,p,.1,87,mix(92,6,u),mix(5,0,u)),k:[.02,1,.35],h:[.27,.475,.02],e:[.7,.2,-1],t:[0,0,1],w:[0,1,.35,-.9,0],c:1})});
}
{ // LEG CURL ASSIS
  const p=[0,.56,0];
  ajoute('leg-curl-assis',{sexe:'m',objets:{banc:{y:.455,l:.42,z:.12,w:.42,inc:80,dos:.66,dz:-.14,dy:.04,pieds:[.1]},levier:{sens:-1,e:.09},cale:{t:.2,e:.12,b:[.5,.62],fixe:1},poignees:{x:.27,y:.47,z:.04}},fort:['ischios'],aide:['mollets'],cam:{c:[0,.7,.35],h:1.6,l:1.75,az:62,el:9},T:[.5,1.1,.4,1.5],
   n:[['Départ','Jambes presque tendues, cuisses calées, buste légèrement penché.'],['Flexion','Ramène les talons sous le siège.'],['Bas','Marque un temps d’arrêt, genoux bien fléchis.'],['Retour','Laisse les jambes se tendre lentement.']],
   ch:u=>({p,pr:[6],hd:[-4],f:jambe(M_,p,.11,87,mix(10,112,u),-4),k:[.02,1,.35],h:[.27,.475,.06],e:[.7,.2,-1],t:[0,0,1],w:[0,1,.35,-.9,0],c:1})});
}
{ // LEG CURL ALLONGÉ
  const p=[0,.63,0];
  ajoute('leg-curl-allonge',{sexe:'f',objets:{banc:{y:.52,l:1.2,z:.2,w:.36},levier:{sens:-1,e:.09},poignees:{x:.2,y:.44,z:.62,bx:.14,by:.47}},fort:['ischios'],aide:['mollets'],cam:{c:[0,.62,-.05],h:1.3,l:1.95,az:118,el:12},T:[.5,1.1,.4,1.6],
   n:[['Départ','À plat ventre, genoux juste au bord du banc.'],['Flexion','Ramène les talons vers les fesses.'],['Haut','Les hanches restent collées au banc.'],['Descente','Descends lentement, presque jusqu’aux jambes tendues.']],
   ch:u=>({p,pr:[90],hd:[-14],f:jambe(F_,p,.1,-91,mix(6,112,u),mix(18,0,u)),k:[.02,-1,0],h:[.2,.455,.62],e:[1,.1,-.3],t:[0,0,1],w:[0,1,.2,-1,0],c:1})});
}
{ // PRESSE À CUISSES
  const p=[0,.40,0],i=45;
  ajoute('presse-a-cuisses',{sexe:'m',objets:{banc:{y:.30,l:.34,z:.06,w:.44,inc:38,dos:.86,dz:-.05,dy:.03,pieds:[.05]},presse:{inc:i,r0:[.60,.32]},poignees:{x:.3,y:.33,z:.08,by:.2}},fort:['quadriceps','fessiers'],aide:['ischios'],cam:{c:[0,.72,.3],h:1.75,l:2.0,az:74,el:9},T:[.5,1.5,.35,1.2],
   n:[['Départ','Jambes presque tendues, pieds à largeur de hanches.'],['Descente','Plie les genoux dans l’axe des pieds.'],['Bas','Bassin collé au siège, talons à plat.'],['Poussée','Pousse avec tout le pied, sans verrouiller les genoux.']],
   ch:u=>{const r=mix(.875,.50,u),ay=p[1]+r*s_(i)+.0,az=p[2]+r*c_(i);return{p,pr:[-52],hd:[16],f:pied(M_,.17,ay,az,-(180-i),-10),k:[.28,.75,-.6],h:[.3,.335,.08],e:[.7,.3,-1],t:[0,0,1],w:[0,1,.35,-.9,0],c:1}}});
}
{ // MOLLETS
  const y=.12;
  ajoute('mollets-debout',{sexe:'m',objets:{marche:{y,l:.3,z:.235},epaulieres:{z:.62}},fort:['mollets'],aide:[],cam:{c:[0,1.0,.15],h:2.3,l:1.5,az:112,el:5},T:[.5,1.1,.6,1.3],
   n:[['Bas','Avant du pied sur la marche, talons sous le niveau de la marche.'],['Montée','Monte sur la pointe des pieds, jambes tendues.'],['Haut','Une seconde de pause, tout en haut.'],['Descente','Descends lentement jusqu’à l’étirement.']],
   ch:u=>{const P=mix(-17,40,u),[ay,az]=chev(M_,y,.14,P),p=[0,ay+.906,.02];return{p,pr:[0],hd:[0],f:[.1,y,.14,P,5,0],k:[.05,0,1],h:[.165,p[1]+.60,.30],e:[.6,-1,.1],t:IN,w:[0],c:1}}});
  ajoute('mollets-assis',{sexe:'f',objets:{marche:{y:.1,l:.24,z:.535},banc:{y:.42,l:.38,z:.02,w:.4,pieds:[.0]},cale:{t:.1,e:.105,b:[.1,.78]}},fort:['mollets'],aide:[],cam:{c:[0,.66,.25],h:1.5,l:1.4,az:64,el:9},T:[.5,1.0,.6,1.3],
   n:[['Bas','Talons sous le niveau de la marche, coussin sur les cuisses.'],['Montée','Monte les talons le plus haut possible.'],['Haut','Une seconde de pause, tout en haut.'],['Descente','Descends lentement, sans rebond.']],
   ch:u=>{const P=mix(-14,34,u);return{p:[0,.52,0],pr:[6],hd:[0],f:[.1,.1,.46,P,4,0],k:[.03,1,.6],h:[.13,mix(.70,.77,u),.33],e:[.8,-.5,-.6],t:IN,w:[0],c:.8}}});
}
{ // GAINAGES
  const respire=(o,am=.004)=>[[0,o],[1.6,{p:[o.p[0],o.p[1]+am,o.p[2]]}],[3.2,o]];
  const pose=(id,o)=>ajoute(id,{T:[.5,1,.5,1],n:[[],[],[],[]],...o});
  { const p=[0,.262,0],S=ep('f',p,82);pose('gainage-planche',{sexe:'f',objets:{tapis:{w:.75,l:1.9,z:-.1}},fort:['abdos'],aide:['obliques','épaules','fessiers','quadriceps'],cam:{c:[0,.2,-.1],h:.95,l:1.95,az:62,el:11},
     k:respire({p,pr:[82],hd:[-14],f:[.09,.012,-.87,74,0,0],k:[0,-1,0],h:[.15,.05,S[2]+.27],e:[.15,-1,-.5],t:[0,1,0],w:[0],c:1}),debut:1,
     etapes:[[0,'Position','Coudes sous les épaules, corps droit de la tête aux talons.',.4],[1.6,'Maintien','Bassin rentré, abdos et fessiers serrés, respire.',2]]}) }
  { const r=75,c=c_(r),s=s_(r),p=[0,.415,0],q=(x,y)=>[p[0]+x*c-y*s,p[1]+x*s+y*c],sR=q(-.207,.464),sL=q(.207,.464),aR=q(-.09,-.91),aL=q(.035,-.91);
    pose('gainage-lateral',{sexe:'m',objets:{tapis:{w:2.0,l:.8,z:.08}},fort:['obliques'],aide:['abdos','épaules','fessiers'],cam:{c:[.15,.32,0],h:1.05,l:2.05,az:20,el:9},
     k:respire({p,pr:[0,0,r],hd:[0],fR:[aR[0]+.084,aR[1]-.022,.12,0,0,r],fL:[aL[0]+.084,aL[1]-.022,.15,0,0,r],kL:[0,0,1],kR:[0,0,1],hR:[sR[0]+.02,.055,.32],eR:[0,-1,-.4],tR:[0,1,0],wR:[0],cR:[1],hL:[sL[0]+.60,sL[1]-.07,.02],eL:[-.1,.6,-1],tL:[0,0,1],wL:[0],cL:[.15]}),debut:1,
     etapes:[[0,'Position','Coude sous l’épaule, pieds superposés.',.4],[1.6,'Maintien','Bassin haut, corps aligné, respire.',2]]}) }
}
{ // POMPES
  const B=[.0,-.93],SOL=[0,1,0,0,1],pose=s=>{const P=84-s,[ay,az]=chev(M_,.012,B[1],P);return{p:[0,ay+.91*s_(s),az+.91*c_(s)],pr:[90-s],P}},h0=ep('m',pose(20.5).p,90-20.5);
  ajoute('pompes',{sexe:'m',objets:{tapis:{w:.9,l:2.1,z:-.1}},fort:['pectoraux','triceps'],aide:['épaules','abdos'],cam:{c:[0,.32,-.1],h:1.15,l:2.0,az:60,el:11},T:[.5,1.3,.25,1.0],
   n:[['Départ','Mains sous les épaules, corps gainé.'],['Descente','Coudes à 45° du buste, le corps descend d’un bloc.'],['Bas','La poitrine arrive près du sol.'],['Poussée','Pousse le sol sans creuser le dos.']],
   ch:u=>{const q=pose(mix(20.5,4.5,u));return{p:q.p,pr:q.pr,hd:[-12],f:[.1,.012,B[1],q.P,0,0],k:[0,-1,0],h:[.29,.036,h0[2]-.02],e:[.85,.4,-1],t:IN,w:SOL,c:.02}}});
}
{ // TRACTIONS
  ajoute('tractions-pronation',{sexe:'m',objets:{fixe:1},fort:['dorsaux'],aide:['biceps','trapèzes','avant-bras','épaules'],cam:{c:[0,1.55,-.05],h:2.45,l:1.9,az:146,el:0},T:[.5,1.1,.35,1.5],
   n:[['Départ','Bras tendus, corps gainé, épaules actives.'],['Montée','Tire les coudes vers le bas, sans balancer les jambes.'],['Haut','La poitrine monte vers la barre, menton au-dessus.'],['Descente','Descends lentement jusqu’aux bras tendus.']],
   ch:u=>{const a=mix(-1,-17,u),p=[0,mix(1.275,1.865,u),mix(-.005,-.075,u)-.0];return{p,pr:[a],hd:[mix(0,-2,u)],f:jambe(M_,p,.09,mix(4,2,u),mix(12,26,u),38),k:[.03,0,1],h:[.34,2.42,0],e:[1,-1,mix(.3,-.1,u)],t:IN,w:[0],c:1,g:[mix(6,-8,u),0]}}});
}
{ // DIPS
  const y=1.18,x=.27;
  ajoute('dips',{sexe:'m',objets:{paralleles:{x,y}},fort:['triceps','pectoraux'],aide:['épaules'],cam:{c:[0,1.12,0],h:2.2,l:1.6,az:52,el:4},T:[.5,1.3,.3,1.1],
   n:[['Départ','Bras tendus, épaules basses.'],['Descente','Penche un peu le buste, coudes vers l’arrière.'],['Bas','Descends jusqu’à avoir les coudes à 90°.'],['Poussée','Pousse jusqu’aux bras tendus.']],
   ch:u=>{const a=mix(8,30,u),S=[0,mix(y+.602,y+.325,u),mix(.02,.145,u)],p=[0,S[1]-.464*c_(a)+.025*s_(a),S[2]-.464*s_(a)-.025*c_(a)];return{p,pr:[a],hd:[mix(-4,-16,u)],f:jambe(M_,p,.09,mix(6,2,u),mix(62,82,u),30),k:[.03,0,1],h:[x,y,0],e:[.25,.15,-1],t:[0,0,1],w:[0,1,.65,-.75,0],c:1,g:[mix(-6,2,u),0]}}});
}
{ // FACE PULL
  const p=[0,.9,-.02];
  ajoute('face-pull',{sexe:'f',objets:{poulie:{de:[0,1.55,.92],col:1.05,prise:'corde',haut:2.0}},fort:['épaules','trapèzes'],aide:['dorsaux'],cam:{c:[0,.95,.3],h:2.15,l:1.75,az:60,el:7},T:[.5,1.1,.5,1.4],
   n:[['Départ','Bras tendus devant toi, poulie à hauteur du visage.'],['Tirage','Tire la corde vers le front, coudes hauts.'],['Fin','Mains de chaque côté de la tête, pouces vers l’arrière.'],['Retour','Tends les bras sans pencher le buste.']],
   ch:u=>{const S=ep('f',p,-3);return{p,pr:[-3],hd:[0],...deb('f',.13),h:mx([.05,1.455,S[2]+.52],[.27,1.555,.12],u),e:[1,mix(-.2,-.12,u),mix(-.4,-.35,u)],t:[0,mix(1,.35,u),mix(.1,-1,u)],w:[0],c:1,g:[0,mix(6,-10,u)]}}});
}
{ // SQUAT BULGARE
  const an=[.485,-.70],fr=pied(M_,-.1,an[0],an[1],168,0);
  ajoute('squat-bulgare-halteres',{sexe:'m',objets:{halteres:1,banc:{y:.42,w:.95,l:.32,z:-.78,trans:1}},fort:['quadriceps','fessiers'],aide:['ischios'],cam:{c:[0,.8,-.18],h:1.95,l:1.65,az:58,el:8},T:[.5,1.5,.3,1.2],
   n:[['Départ','Pied arrière posé sur le banc, appui sur la jambe avant.'],['Descente','Descends à la verticale, buste à peine penché.'],['Bas','Cuisse avant à l’horizontale, talon au sol.'],['Remontée','Pousse dans le talon avant.']],
   ch:u=>{const p=[.0,mix(.955,.565,u),mix(-.05,-.135,u)],a=mix(4,17,u),S=ep('m',p,a);return{p,pr:[a],hd:[mix(-2,-10,u)],fL:[.12,0,.32,0,6,0],kL:[.12,0,1],fR:fr,kR:[-.03,-1,.8],h:[S[0]+.055,S[1]-.605,S[2]],e:[.3,0,-1],t:[0,0,1],w:[0],c:1}}});
}
{ // FENTE ARRIÈRE
  const b=(p,a,fR,kR)=>{const S=ep('f',p,a);return{p,pr:[a],hd:[-a],fL:[.1,0,.1,0,4,0],kL:[.06,0,1],fR,kR,h:[S[0]+.06,S[1]-.535,S[2]],e:[.3,0,-1],t:[0,0,1],w:[0],c:1}};
  ajoute('fente-arriere-halteres',{sexe:'f',objets:{halteres:1},fort:['quadriceps','fessiers'],aide:['ischios','mollets'],cam:{c:[0,.78,-.2],h:1.85,l:1.65,az:58,el:8},T:[.5,1.5,.3,1.3],
   n:[['Départ','Debout, haltères le long du corps.'],['Recul','Recule une jambe et plie les deux genoux.'],['Bas','Genou arrière près du sol, appui sur le talon avant.'],['Retour','Pousse avec la jambe avant pour revenir debout.']],
   ch:[[0,b([0,.903,0],0,[-.1,0,.1,0,-4,0],[-.06,0,1])],[.28,b([.02,.885,-.03],3,[-.1,.07,-.18,28,-2,0],[-.05,0,1])],[.55,b([.01,.80,-.13],7,[-.1,.012,-.64,52,0,0],[-.03,-.3,1])],[1,b([0,.525,-.285],9,[-.1,0,-.735,60,0,0],[-.02,-.7,.8])]]});
}
