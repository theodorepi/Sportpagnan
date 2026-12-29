// ---------- Lot M2 : épaules et bras ----------
// barre EZ : prise inclinée de 20°, disques légers
OBJ.m2_ez=(o={})=>{const g=new THREE.Group(),P=[[0,0],[.05,0],[.08,-.026],[.22,.026],[.28,0],[.55,0]],r=o.r||.115;for(const s of[-1,1]){for(let i=0;i<P.length-1;i++){g.add(tige(.014,ACIER,20).relie(V(s*P[i][0],P[i][1],0),V(s*P[i+1][0],P[i+1][1],0)));if(i)g.add(mesh(new THREE.SphereGeometry(.014,16,12),ACIER,s*P[i][0],P[i][1],0))}
  const c=cyl(.02,.06,ACIER);c.position.x=s*.39;const d=tour([[.02,-.024],[r-.008,-.024],[r,-.016],[r,.016],[r-.008,.024],[.02,.024]],NOIR);d.rotation.z=Math.PI/2;d.position.x=s*.445;const e=cyl(.021,.15,ACIER);e.position.x=s*.48;g.add(c,d,e)}
  g.userData.maj=p=>{const x=p.mainL.clone().sub(p.mainR).normalize(),y=p.r.L.ax.clone().applyQuaternion(p.qmL);y.addScaledVector(x,-y.dot(x)).normalize();g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,x.clone().cross(y)));g.position.copy(p.mainL).add(p.mainR).multiplyScalar(.5)};return g};
// pupitre : a = point haut du plan (y,z), i = pente en degrés, l = longueur ; assise à part (banc)
OBJ.m2_pupitre=o=>{const g=new THREE.Group(),i=o.i*D2R,n=V(0,Math.cos(i),Math.sin(i)),d=V(0,-Math.sin(i),Math.cos(i)),A=V(0,o.y,o.z),b=bloc(.52,.06,o.l,COUS);b.rotation.x=i;b.position.copy(A).addScaledVector(d,o.l/2).addScaledVector(n,-.03);const m=A.clone().addScaledVector(d,o.l*.55).addScaledVector(n,-.06);g.add(b,tige(.028,GRIS).relie(m,V(0,.03,m.z)),mesh(new THREE.BoxGeometry(.45,.035,.05),GRIS,0,.018,m.z),mesh(new THREE.BoxGeometry(.05,.035,m.z-o.zs),GRIS,0,.018,(m.z+o.zs)/2));return g};
// câble à une main : de = sortie du câble, col = [x,z] du montant
OBJ.m2_cable=o=>{const g=new THREE.Group(),A=V(...o.de),[x,z]=o.col,H=o.haut||2,c=tige(.004,NOIR,8),r=cyl(.045,.025,GRIS,'z'),q=axe(cyl(.014,.13,ACIER)),a=tige(.006,ACIER),b=tige(.006,ACIER);r.position.copy(A);g.add(post(x,0,H,z,NOIR,.08),mesh(new THREE.BoxGeometry(.4,.03,.6),NOIR,x,.015,z),tige(.022,NOIR).relie(V(x,A.y+.03,z),V(A.x,A.y+.03,z)),c,r,q,a,b);
  g.userData.maj=p=>{const m=p.mainL,ax=p.r.L.ax.clone().applyQuaternion(p.qmL),d=A.clone().sub(m).normalize(),n=m.clone().addScaledVector(d,.12);q.position.copy(m);q.quaternion.setFromUnitVectors(V(1,0,0),ax);a.relie(m.clone().addScaledVector(ax,.06),n);b.relie(m.clone().addScaledVector(ax,-.06),n);c.relie(A,n)};return g};
// leviers de machine guidés par les mains : x = écart, piv = [y,z] de l'axe, axe 'x' (poignée transversale) ou 'z' (poignée dans l'axe du levier)
OBJ.m2_leviers=o=>{const g=new THREE.Group(),[y,z]=o.piv,H=o.haut||y+.12,L=[];for(const s of[1,-1]){const x=s*(o.x+(o.axe==='x'?.10:0)),t=tige(.02,GRIS),q=tige(.017,NOIR),a=cyl(.045,.06,NOIR);a.position.set(x,y,z);g.add(t,q,a,mesh(new THREE.BoxGeometry(.06,H,.07),NOIR,s*.24,H/2,z),mesh(new THREE.BoxGeometry(.06,.03,.6),NOIR,s*.24,.015,z+.1),tige(.02,GRIS).relie(V(s*.24,y,z),V(x,y,z)));L.push([s,x,t,q])}
  g.add(mesh(new THREE.BoxGeometry(.54,.06,.06),NOIR,0,H-.03,z));for(let i=0;i<9;i++)g.add(mesh(new THREE.BoxGeometry(.30,.042,.12),i<4?GRIS:NOIR,0,.52-i*.05,z));for(const s of[-1,1])g.add(tige(.01,ACIER).relie(V(s*.1,.05,z),V(s*.1,H-.05,z)));
  g.userData.maj=p=>{for(const[s,x,t,q]of L){const m=p[s>0?'mainL':'mainR'],A=V(x,y,z);if(o.axe==='x'){const B=V(x,m.y,m.z);t.relie(A,B);q.relie(V(m.x-s*.06,m.y,m.z),B)}else{const d=V(m.x,m.y,m.z).sub(A).normalize();t.relie(A,m.clone().addScaledVector(d,-.06));q.relie(m.clone().addScaledVector(d,-.07),m.clone().addScaledVector(d,.07))}}};return g};
// oiseau machine : bras qui tournent autour d'un axe vertical au-dessus des épaules. yt = hauteur des bras, z = axe, x = écart des axes, col = montant, pad = [y,z] de l'appui de poitrine
OBJ.m2_ouverture=o=>{const g=new THREE.Group(),L=[],pad=bloc(.27,.06,.30,COUS);pad.rotation.x=Math.PI/2+(o.inc||0)*D2R;pad.position.set(0,o.pad[0],o.pad[1]);g.add(pad,tige(.025,GRIS).relie(V(0,o.pad[0]-.04,o.pad[1]+.03),V(0,o.pad[0]-.04,o.col)),post(0,0,o.yt+.04,o.col,NOIR,.07),mesh(new THREE.BoxGeometry(.6,.03,.4),NOIR,0,.015,o.col),tige(.026,NOIR).relie(V(0,o.yt+.05,o.col),V(0,o.yt+.05,o.z)),tige(.026,NOIR).relie(V(-o.x,o.yt+.05,o.z),V(o.x,o.yt+.05,o.z)));for(const s of[1,-1]){const a=cyl(.04,.07,NOIR,'y'),t=tige(.018,GRIS),v=tige(.014,GRIS),q=tige(.018,NOIR);a.position.set(s*o.x,o.yt+.02,o.z);g.add(a,t,v,q);L.push([s,t,v,q])}
  g.userData.maj=p=>{for(const[s,t,v,q]of L){const m=p[s>0?'mainL':'mainR'],B=V(m.x,o.yt,m.z);t.relie(V(s*o.x,o.yt,o.z),B);v.relie(B,V(m.x,m.y+.05,m.z));q.relie(V(m.x,m.y+.065,m.z),V(m.x,m.y-.065,m.z))}};return g};
// landmine : barre articulée au sol, l'autre bout dans la main gauche
OBJ.m2_landmine=o=>{const g=new THREE.Group(),A=V(...o.piv),t=tige(.014,ACIER),m=tige(.022,ACIER,24),q=axe(tour([[.02,-.024],[.142,-.024],[.15,-.016],[.15,.016],[.142,.024],[.02,.024]],NOIR)),c=axe(cyl(.034,.03,ACIER,'y')),b=mesh(new THREE.BoxGeometry(.34,.02,.34),NOIR,A.x,.01,A.z),r=tige(.03,GRIS);g.add(t,m,q,c,b,r);
  g.userData.maj=p=>{const M=p.mainL,d=M.clone().sub(A).normalize(),P=k=>M.clone().addScaledVector(d,k);t.relie(A,P(-.32));m.relie(P(-.36),P(.055));r.relie(A.clone().addScaledVector(d,-.03),A.clone().addScaledVector(d,.2));q.quaternion.setFromUnitVectors(V(0,1,0),d);q.position.copy(P(-.30));c.quaternion.copy(q.quaternion);c.position.copy(P(-.36))};return g};
{
  // bras décrit par ses segments : u = direction du bras (ou E = coude imposé), v = direction de l'avant-bras ; donne la prise exacte, ceinture scapulaire comprise
  const RP={};for(const s of'mf'){const q={h:{}};for(const k of OS)q.h[k]=V(...C[s].h[k]);Perso.prototype.repos.call(q);RP[s]=q}
  const tronc=(s,o)=>{const{h,r}=RP[s],pr=o.pr||[0],sp=o.sp||[0],W=[.16,.2,.22,.22,.2];let q=euler(pr[0],pr[1]||0,pr[2]||0),P=r.root.clone().applyQuaternion(q).add(V(...o.p)),a='root';['spine05','spine04','spine03','spine02','spine01'].forEach((k,i)=>{P=h[k].clone().sub(h[a]).applyQuaternion(q).add(P);q=q.clone().multiply(euler(sp[0]*W[i],(sp[1]||0)*W[i],(sp[2]||0)*W[i]));a=k});return{ch:q,P}};
  const epaule=(s,T,H,g,S)=>{const{h,r}=RP[s],R=r[S],sg=R.sg,j=k=>h[k+'.'+S],L=R.ua.length()+R.fa.length(),d=H.clone().sub(j('upperarm01').clone().sub(h.spine01).applyQuaternion(T.ch).add(T.P)),re=cl(d.length()/L);d.normalize().applyQuaternion(T.ch.clone().invert());
    const el=ss(-.2,1,d.y)*30*re+g[0],av=cl(d.z,-.6,1)*16*re+g[1],Z=V(0,0,1),Y=V(0,1,0),f=k=>T.ch.clone().multiply(Q().setFromAxisAngle(Z,sg*el*k[0]*D2R)).multiply(Q().setFromAxisAngle(Y,-sg*av*k[1]*D2R)),q1=f([.62,.8]),q2=f([1,1]);
    return j('clavicle').clone().sub(h.spine01).applyQuaternion(T.ch).add(T.P).add(j('shoulder01').clone().sub(j('clavicle')).applyQuaternion(q1)).add(j('upperarm01').clone().sub(j('shoulder01')).applyQuaternion(q2))};
  const bras=(s,o,{u,E,v,t,w=[0],g=[0,0],c=1,e=[0,0,-1]},S='LR')=>{const S1=S==='LR'?'L':S,R=RP[s].r[S1],T=tronc(s,o),L1=R.ua.length(),L2=R.fa.length(),vv=V(...v).normalize(),th=V(...t).normalize();let H=V(...(E||o.p)).addScaledVector(vv,L2),A,B,wr;
    for(let i=0;i<25;i++){A=epaule(s,T,H,g,S1);const U=E?V(...E).sub(A).normalize():V(...u).normalize();B=A.clone().addScaledVector(U,L1);wr=B.clone().addScaledVector(vv,L2);
      const fd=vv.clone().addScaledVector(th,-vv.dot(th)).normalize(),pal=R.pn.clone().applyQuaternion(between(frame(fd,th),R.qh)),ax=fd.clone().cross(pal).normalize();fd.applyAxisAngle(ax,w[0]*D2R);
      H=wr.clone().add(R.grip.clone().applyQuaternion(between(frame(fd,th),R.qh)))}
    const d=wr.clone().sub(A).normalize(),pp=B.clone().sub(A);pp.addScaledVector(d,-pp.dot(d));const eb=V(...e);eb.addScaledVector(d,-eb.dot(d)).normalize();pp.addScaledVector(eb,Math.max(0,.05-pp.length())+1e-4).normalize();
    if(globalThis.M2DBG&&E)console.log('coude',s,(A.distanceTo(V(...E))-L1).toFixed(3));
    const r={h:H.toArray(),e:pp.toArray(),t,w,c,g};if(S==='LR')return r;const q={};for(const k in r)q[k+S]=r[k];return q};
  // os de la pose, sans affichage
  const pos=(s,o)=>{const g=Object.create(Perso.prototype);g.h=RP[s].h;g.r=RP[s].r;g.put=(k,q,p)=>{g.q[k]=q;g.p[k]=p};g.pose(piste([[0,o],[1,o]]).at(0));return g.p};
  const cuisse=(s,o,S,t,n)=>{const P=pos(s,o),A=P['upperleg01.'+S],B=P['lowerleg01.'+S],d=B.clone().sub(A).normalize(),N=V(...n);N.addScaledVector(d,-N.dot(d)).normalize();return{d:d.toArray(),n:N.toArray(),pt:(k,e)=>A.clone().lerp(B,k).addScaledVector(N,e).toArray()}};
  const av=(a,x=0)=>[x,-c_(a),s_(a)]; // angle depuis la verticale basse, vers l'avant
  const N4=(a,b,c,d)=>[a,b,c,d];

  // ----- Curls debout -----
  const tEZ=a=>[c_(20),s_(20)*s_(a),s_(20)*c_(a)]; // pouce : vers l'extérieur et le dessus
  const curlDebout=(s,p,{x,b0,b1,a0,a1,ez,pr=[0],w=0})=>u=>{const o={p,pr,hd:[-2]},b=mix(b0,b1,u),a=mix(a0,a1,u);return{...o,...deb(s,.13),...bras(s,o,{u:av(b,x),v:av(a),t:ez?tEZ(a):[1,0,0],w:[w],e:[.1,-.2,-1]})}};
  ajoute('curl-barre',{sexe:'m',objets:{barre:{r:.17}},fort:['biceps'],aide:['avant-bras'],cam:{c:[0,.95,.05],h:2.1,l:2.0,az:50,el:7},T:[.5,1.2,.35,1.7],
   n:N4(['Départ','Bras presque tendus, paumes vers l’avant, mains à largeur d’épaules.'],['Montée','Monte la barre en arc, coudes fixes le long du corps.'],['Haut','La barre arrive devant les épaules, buste immobile.'],['Descente','Freine la descente jusqu’en bas.']),
   ch:curlDebout('m',[0,.988,0],{x:.09,b0:4,b1:9,a0:23,a1:138})});
  ajoute('curl-barre-ez',{sexe:'f',objets:{m2_ez:1},fort:['biceps'],aide:['avant-bras'],cam:{c:[0,.88,.05],h:1.9,l:1.5,az:42,el:7},T:[.5,1.2,.35,1.7],
   n:N4(['Départ','Mains sur les parties inclinées de la barre, bras presque tendus.'],['Montée','Monte la barre, coudes fixes le long du corps.'],['Haut','Contracte sans avancer les coudes ni cambrer.'],['Descente','Freine la descente, poignets dans l’axe.']),
   ch:curlDebout('f',[0,.903,0],{x:.06,b0:4,b1:9,a0:24,a1:138,ez:1})});
  ajoute('curl-a-la-poulie',{sexe:'m',objets:{poulie:{de:[0,.12,.72],col:.95,prise:'courte',haut:1.9}},fort:['biceps'],aide:['avant-bras'],cam:{c:[0,.95,.3],h:2.1,l:1.7,az:62,el:7},T:[.5,1.2,.4,1.7],
   n:N4(['Départ','Un pas en arrière de la poulie, câble déjà tendu.'],['Montée','Plie les bras, coudes légèrement en avant.'],['Haut','Une seconde de contraction, buste immobile.'],['Descente','Retiens le câble jusqu’aux bras presque tendus.']),
   ch:curlDebout('m',[0,.988,0],{x:-.02,b0:12,b1:14,a0:26,a1:136})});
  { // incliné
    const p=[0,.545,0],o={p,pr:[-30],hd:[14]};
    ajoute('curl-incline-halteres',{sexe:'m',objets:{halteres:1,banc:{y:.44,l:.36,z:.06,inc:60,dos:.78,dz:-.04,dy:0,pieds:[.1]}},fort:['biceps'],aide:['avant-bras'],cam:{c:[0,.68,.05],h:1.6,l:1.6,az:62,el:9},T:[.6,1.2,.35,1.8],
     n:N4(['Départ','Banc à 60°, bras pendants derrière le buste.'],['Montée','Plie les coudes, le haut des bras reste vertical.'],['Haut','Paumes vers les épaules, sans avancer les coudes.'],['Descente','Descends lentement jusqu’à l’étirement.']),
     ch:u=>{const a=mix(7,130,u),q=88*ss(.64,1,u),x=.02+.2*ss(0,.5,u)*(1-ss(.7,1,u));return{...o,f:[.13,0,.50,0,6,0],k:[.05,1,.3],...bras('m',o,{u:[.24,-1,-.03],v:av(a,x),t:[s_(q),s_(a)*c_(q),c_(a)*c_(q)],e:[.1,-.2,-1]})}}});
  }
  { // pupitre
    const p=[0,.50,-.03],o={p,pr:[9],hd:[4]};
    ajoute('curl-pupitre',{sexe:'f',objets:{m2_ez:1,banc:{y:.40,l:.34,z:-.03,w:.34,pieds:[-.03]},m2_pupitre:{y:.80,z:.145,i:45,l:.34,zs:-.03}},fort:['biceps'],aide:['avant-bras'],cam:{c:[0,.68,.2],h:1.5,l:1.5,az:62,el:9},T:[.6,1.2,.35,1.8],
     n:N4(['Départ','Aisselles calées en haut du pupitre, bras posés, coudes à peine fléchis.'],['Montée','Plie les coudes sans décoller les bras.'],['Haut','Arrête avant que les avant-bras soient verticaux.'],['Descente','Freine jusqu’en bas, sans verrouiller brutalement.']),
     ch:u=>{const a=mix(59,160,u);return{...o,f:[.23,0,.33,0,16,0],k:[.4,1,.6],...bras('f',o,{u:av(45,.06),v:av(a),t:tEZ(a),e:[0,-1,-1]})}}});
  }

  // ----- Élévations -----
  { const p=[0,.903,0],S=ep('f',p,3);
    ajoute('elevations-laterales-poulie',{sexe:'f',objets:{m2_cable:{de:[-.70,.12,.20],col:[-.85,.20],haut:1.75}},fort:['épaules'],aide:['trapèzes'],cam:{c:[0,.86,.05],h:1.95,l:1.95,az:18,el:6},T:[.5,1.2,.35,1.7],
     n:N4(['Départ','La main opposée à la poulie tient la poignée, câble devant toi.'],['Montée','Monte le bras sur le côté, coude à peine fléchi.'],['Haut','Arrête à hauteur d’épaule, buste droit.'],['Descente','Freine le câble jusque devant la cuisse.']),
     ch:u=>{const a=mix(-14,86,u),r=.525;return{p,pr:[3],hd:[-2],...deb('f',.13),hR:[-.235,.815,.05],eR:[-.4,0,-1],tR:[.25,0,1],cR:[.3],hL:[S[0]+r*s_(a),S[1]-r*c_(a)+.012*u,S[2]+.165],eL:[-.1*c_(a),.3*s_(a),-1],tL:[0,-.1*s_(a),1],wL:[0],cL:[1],gL:[-8*u,0]}}}); }
  { const p=[0,.988,0];
    ajoute('elevations-frontales',{sexe:'m',objets:{halteres:1},fort:['épaules'],aide:['pectoraux','trapèzes'],cam:{c:[0,1.0,.2],h:2.15,l:1.7,az:58,el:6},T:[.5,1.1,.35,1.6],
     n:N4(['Départ','Haltères devant les cuisses, paumes vers toi.'],['Montée','Monte les bras devant toi, coudes à peine fléchis.'],['Haut','Arrête à hauteur des yeux, buste immobile.'],['Descente','Redescends lentement, sans élan.']),
     ch:u=>{const a=mix(17,102,u),o={p,pr:[0],hd:[0]};return{...o,...deb('m',.13),...bras('m',o,{u:av(a-3,.16),v:av(a+5,-.05),t:IN,g:[-7*u,0]})}}}); }
  { const p=[0,.825,-.225],a0=70,o={p,pr:[a0],hd:[-22]};
    ajoute('oiseau-halteres',{sexe:'f',objets:{halteres:1},fort:['épaules'],aide:['trapèzes','dorsaux'],cam:{c:[0,.68,.05],h:1.6,l:1.7,az:36,el:10},T:[.5,1.1,.35,1.6],
     n:N4(['Départ','Buste penché, dos plat, bras pendants sous les épaules.'],['Ouverture','Ouvre les bras sur les côtés, coudes à peine fléchis.'],['Haut','Arrête quand les bras arrivent à hauteur des épaules.'],['Retour','Referme lentement, le buste ne bouge pas.']),
     ch:u=>{const a=mix(12,84,u),d=q=>[s_(q),-c_(q),.02];return{...o,...deb('f',.12,.1,8),...bras('f',o,{u:d(a+7),v:d(a-9),t:[0,0,1],g:[0,mix(0,-10,u)]})}}}); }
  // ----- Un bras à la fois -----
  { const p=[0,.825,-.20],o={p,pr:[68],hd:[-24],fR:[-.11,0,.24,0,-6,0],kR:[-.1,0,1],fL:[.09,0,-.12,0,6,0],kL:[.1,0,1]},q=cuisse('f',o,'R',.8,[0,1,.6]),H=q.pt(.80,.074);
    ajoute('kickback-haltere',{sexe:'f',objets:{halteres:{seul:'L'}},fort:['triceps'],aide:['épaules'],cam:{c:[0,.66,-.05],h:1.5,l:1.6,az:72,el:9},T:[.5,1.0,.45,1.5],
     n:N4(['Départ','Buste penché, main libre sur la cuisse, coude à 90° contre le buste.'],['Extension','Tends l’avant-bras vers l’arrière, le bras ne bouge pas.'],['Haut','Bras tendu et parallèle au sol, une seconde de pause.'],['Retour','Laisse revenir l’avant-bras à la verticale.']),
     ch:u=>{const a=mix(-4,88,u);return{...o,hR:H,eR:[-1,.2,-.5],tR:[1,0,0],wR:[0,1,...q.d],cR:[.12],...bras('f',o,{u:[.20,.02,-1],v:[.22*c_(a),-c_(a),-s_(a)],t:[0,-s_(a),c_(a)],e:[.1,1,0]},'L')}}}); }
  { const p=[0,.52,0],o={p,pr:[44,0,0],sp:[14,0,-9],hd:[-8],f:[.30,0,.40,0,24,0],k:[.55,1,.8]},qL=cuisse('f',o,'L',.8,[-1,.35,0]),E=qL.pt(.86,.088),qR=cuisse('f',o,'R',.8,[0,1,0]),H=qR.pt(.82,.074);
    ajoute('curl-concentre',{sexe:'f',objets:{halteres:{seul:'L'},banc:{y:.42,l:.36,z:-.04,w:.5,pieds:[-.04]}},fort:['biceps'],aide:['avant-bras'],cam:{c:[0,.58,.15],h:1.35,l:1.3,az:28,el:10},T:[.5,1.2,.45,1.7],
     n:N4(['Départ','Assis, buste penché, coude calé contre l’intérieur de la cuisse.'],['Montée','Plie le bras, le coude ne quitte pas la cuisse.'],['Haut','Contracte une seconde, paume vers l’épaule.'],['Descente','Descends lentement, bras presque tendu.']),
     ch:u=>{const a=mix(10,127,u);return{...o,hR:H,eR:[-1,.3,-.6],tR:[1,0,.2],wR:[0,1,...qR.d],cR:[.12],...bras('f',o,{E,v:av(a,-.12),t:[1,0,0],e:[.1,-.3,-1]},'L')}}}); }
  // ----- Poignets : avant-bras posés sur les cuisses -----
  const poignets=(s,py,fz,w0,w1,pa)=>{const p=[0,py,0],o={p,pr:[36],sp:[16],hd:[-20],f:[s==='m'?.205:.165,0,fz,0,6,0],k:[.12,1,.5]},q=cuisse(s,o,'L',.5,[0,1,0]),E=q.pt(.56,.112),W=q.pt(1.02,.108),v=E.map((x,i)=>W[i]-x);
    // le buste s'incline juste assez pour que les coudes se posent
    let a=20,b=60;for(let i=0;i<24;i++){const m=(a+b)/2,oo={...o,pr:[m]},A=epaule(s,tronc(s,oo),V(...W),[0,0],'L');A.distanceTo(V(...E))>RP[s].r.L.ua.length()?a=m:b=m}o.pr=[a];
    return u=>({...o,...bras(s,o,{E,v,t:[pa,0,0],w:[mix(w0,w1,u)],c:mix(.82,1,u),e:[.4,-.2,-1]})})};
  ajoute('curl-poignets',{sexe:'m',objets:{halteres:1,banc:{y:.46,l:.36,z:-.04,w:.45,pieds:[-.04]}},fort:['avant-bras'],aide:[],cam:{c:[0,.62,.25],h:1.4,l:1.35,az:55,el:12},T:[.5,1.0,.4,1.4],
   n:N4(['Départ','Avant-bras posés sur les cuisses, paumes vers le haut, poignets au-delà des genoux.'],['Montée','Enroule les poignets vers toi.'],['Haut','Contracte sans décoller les avant-bras.'],['Descente','Laisse descendre les haltères sur toute l’amplitude.']),
   ch:poignets('m',.555,.42,-48,48,1)});
  ajoute('extension-des-poignets',{sexe:'f',objets:{halteres:1,banc:{y:.42,l:.36,z:-.04,w:.45,pieds:[-.04]}},fort:['avant-bras'],aide:[],cam:{c:[0,.58,.25],h:1.35,l:1.35,az:55,el:12},T:[.5,1.2,.4,1.6],
   n:N4(['Départ','Avant-bras posés sur les cuisses, paumes vers le sol.'],['Montée','Relève le dos des mains, mouvement lent.'],['Haut','Une courte pause, avant-bras immobiles.'],['Descente','Redescends lentement, haltères légers.']),
   ch:poignets('f',.52,.40,45,-42,-1)});

  // ----- Machines -----
  const arc=(py,pz,R,y)=>pz+Math.sqrt(R*R-(y-py)**2);
  { const p=[0,.555,0];
    ajoute('developpe-epaules-machine',{sexe:'m',objets:{banc:{y:.45,l:.38,z:.05,w:.36,inc:82,dos:.62,dz:-.105,dy:.06,pieds:[.08]},m2_leviers:{x:.39,piv:[1.42,-.72],axe:'x'}},fort:['épaules'],aide:['triceps','trapèzes'],cam:{c:[0,.90,-.15],h:2.05,l:1.8,az:42,el:8},T:[.6,1.1,.4,1.5],
     n:N4(['Départ','Dos plaqué, poignées à hauteur du menton, coudes sous les mains.'],['Poussée','Pousse vers le haut, abdos serrés.'],['Haut','Bras presque tendus, épaules basses.'],['Descente','Redescends lentement jusqu’au menton.']),
     ch:u=>{const y=mix(1.20,1.675,u);return{p,pr:[-8],hd:[8],f:[.2,0,.5,0,12,0],k:[.3,1,.4],h:[.39,y,arc(1.42,-.72,.83,y)],e:[1,-1,mix(.15,.35,u)],t:IN,w:[-8],c:1}}}); }
  { const p=[0,.555,0],a=5,py=.50,pz=-.78,R=.85;
    ajoute('dips-machine',{sexe:'m',objets:{banc:{y:.45,l:.38,z:.05,w:.30,inc:86,dos:.60,dz:-.10,dy:.08,pieds:[.08]},m2_leviers:{x:.305,piv:[py,pz],axe:'z',haut:1.25}},fort:['triceps'],aide:['pectoraux','épaules'],cam:{c:[0,.72,-.12],h:1.7,l:1.75,az:62,el:9},T:[.5,1.1,.4,1.5],
     n:N4(['Départ','Dos droit, poignées près des côtes, coudes vers l’arrière.'],['Poussée','Pousse les poignées vers le bas.'],['Bas','Bras tendus, épaules loin des oreilles.'],['Retour','Remonte en freinant, coudes serrés.']),
     ch:u=>{const y=mix(.625,.372,u),z=arc(py,pz,R,y);return{p,pr:[a],hd:[-3],f:[.12,0,.5,0,6,0],k:[.1,1,.4],h:[.305,y,z],e:[.22,.25,-1],t:uni([0,y-py,z-pz]),w:[mix(0,-12,u)],c:1,g:[-7,0]}}}); }
  { const p=[0,.52,0],o={p,pr:[5],hd:[-3]},S=ep('m',p,5);
    ajoute('oiseau-machine',{sexe:'m',objets:{banc:{y:.415,l:.36,z:-.03,w:.34,pieds:[-.03]},m2_ouverture:{yt:1.44,z:S[2],x:.17,col:.80,pad:[.80,.225],inc:5}},fort:['épaules'],aide:['trapèzes','dorsaux'],cam:{c:[0,.78,.15],h:1.75,l:1.9,az:146,el:12},T:[.5,1.1,.4,1.5],
     n:N4(['Départ','Poitrine contre l’appui, bras devant toi à hauteur d’épaules.'],['Ouverture','Ouvre les bras, coudes à peine fléchis.'],['Fin','Arrête quand les bras sont dans l’axe des épaules.'],['Retour','Retiens les poignées jusqu’à l’avant.']),
     ch:u=>{const a=mix(4,82,u),d=q=>[s_(q),-.02,c_(q)];return{...o,f:[.26,0,.30,0,18,0],k:[.6,1,.6],...bras('m',o,{u:d(a+8),v:d(a-7),t:[0,1,0],g:[-6,mix(0,-8,u)]})}}}); }
  // ----- Triceps au-dessus de la tête, corde -----
  { const p=[0,.965,.02],o={p,pr:[9],hd:[2]};
    ajoute('extension-triceps-au-dessus-de-la-tete',{sexe:'m',objets:{poulie:{de:[0,1.62,-.80],col:-1.08,prise:'corde',haut:2.05}},fort:['triceps'],aide:['épaules','abdos'],cam:{c:[0,1.08,-.25],h:2.4,l:1.95,az:68,el:6},T:[.6,1.1,.4,1.6],
     n:N4(['Départ','Dos à la poulie, coudes vers l’avant, mains derrière la tête.'],['Extension','Tends les bras, seuls les avant-bras bougent.'],['Haut','Bras tendus, abdos serrés, sans cambrer.'],['Retour','Redescends lentement jusqu’à l’étirement complet.']),
     ch:u=>{const a=mix(276,164,u);return{...o,fL:[.12,0,.30,0,6,0],fR:[-.12,0,-.12,16,-8,0],k:[.06,0,1],...bras('m',o,{u:[-.02,-c_(154),s_(154)],v:[mix(-.24,-.12,u),-c_(a),s_(a)],t:[0,s_(a),c_(a)],e:[.15,.4,1]})}}}); }
  // ----- Landmine -----
  { const piv=[.12,.06,1.72],L=2.0;
    ajoute('landmine-press-a-un-bras',{sexe:'f',objets:{m2_landmine:{piv}},fort:['épaules'],aide:['pectoraux','triceps','abdos'],cam:{c:[.03,.86,.76],h:1.95,l:2.45,az:66,el:8},T:[.6,1.1,.4,1.5],
     n:N4(['Départ','Bout de la barre devant l’épaule, coude dessous, côtes basses.'],['Poussée','Pousse vers l’avant et vers le haut.'],['Haut','Bras tendu, l’épaule accompagne la barre.'],['Retour','Ramène la main à l’épaule en contrôlant.']),
     ch:u=>{const z=mix(.235,.585,u),x=mix(.205,.165,u),y=piv[1]+Math.sqrt(L*L-(piv[2]-z)**2-(x-piv[0])**2),H=[x,y,z];return{p:[0,.885,mix(-.02,.02,u)],pr:[mix(3,9,u)],hd:[mix(-3,-8,u)],fR:[-.11,0,.26,0,-6,0],fL:[.11,0,-.12,mix(8,16,u),8,0],k:[.08,0,1],hR:[-.25,.81,.05],eR:[-.4,0,-1],tR:[.25,0,1],cR:[.3],hL:H,eL:[.35,-1,mix(.1,.5,u)],tL:uni(plus(H,piv,-1)),wL:[mix(0,-8,u)],cL:[.92],gL:[0,mix(-4,6,u)]}}}); }
  // ----- Barre : push press, tirage menton -----
  { const x=.29,q=(o,g=[0,0])=>({...o,g}),D=(y,z=0)=>[0,y,z],R={h:[x,1.46,.165],e:[.55,-1,.45]},t0=[.15,0,.1,0,8,0];
    ajoute('push-press',{sexe:'m',objets:{barre:1},lent:.5,fort:['épaules','quadriceps'],aide:['triceps','fessiers','mollets','abdos'],cam:{c:[0,1.19,0],h:2.72,l:2.1,az:52,el:6},debut:.95,T:[.5,1,.5,1],n:[[],[],[],[]],
     etapes:[[0,'Départ','Barre sur le haut des épaules, coudes légèrement devant.',.2],[.5,'Flexion','Fléchis un peu les genoux, buste vertical, talons au sol.',.95],[1.0,'Poussée','Étends les jambes d’un coup, la barre décolle des épaules.',1.27],[1.4,'Verrouillage','Finis avec les bras, barre au-dessus de la tête.',1.9],[2.4,'Descente','Ramène la barre sur les épaules, genoux souples.',3.2]],
     k:[[0,q({p:D(.988),pr:[-3],hd:[-6],f:t0,k:[.2,0,1],t:IN,w:[-16],c:1,...R})],[.5,{}],
      [.93,q({p:D(.875,-.035),pr:[1],hd:[-6],h:[x,1.347,.15]})],[.98,{}],
      [1.19,q({p:D(1.012,.0),pr:[-3],hd:[-10],f:[.15,0,.1,14,8,0],h:[x,1.51,.165]})],
      [1.27,q({p:D(1.035,.01),pr:[-5],hd:[-12],f:[.15,0,.1,24,8,0],h:[x,1.66,.185],e:[.8,-1,.3]})],
      [1.40,q({p:D(1.01,.008),pr:[-4],hd:[-6],f:[.15,0,.1,10,8,0],h:[x,1.88,.11],e:[1,-.6,.3]})],
      [1.62,q({p:D(.988),pr:[1],hd:[4],f:t0,h:[x,2.105,.02],e:[1,-.2,.2]},[10,0])],[2.4,{}],
      [2.85,q({p:D(.988,.01),pr:[-4],hd:[-6],h:[x,1.86,.11],e:[1,-.6,.3]},[4,0])],
      [3.15,q({p:D(.985,.01),pr:[-5],hd:[-12],h:[x,1.63,.185],e:[.8,-1,.3]})],
      [3.42,q({p:D(.955,-.012),pr:[-2],hd:[-8],h:[x,1.427,.165],e:[.55,-1,.45]})],
      [3.85,q({p:D(.988),pr:[-3],hd:[-6],...R})],[4.2,{}]]}); }
  { const p=[0,.903,0],S=ep('f',p,2),x=.37;
    ajoute('tirage-menton-prise-large',{sexe:'f',objets:{barre:{r:.16}},fort:['épaules','trapèzes'],aide:['biceps'],cam:{c:[0,.9,.05],h:1.95,l:1.95,az:46,el:7},T:[.5,1.1,.35,1.6],
     n:N4(['Départ','Mains plus larges que les épaules, bras tendus devant les cuisses.'],['Tirage','Monte les coudes sur les côtés, barre près du corps.'],['Haut','Arrête les coudes à hauteur d’épaules.'],['Descente','Redescends la barre lentement.']),
     ch:u=>({p,pr:[2],hd:[-2],...deb('f',.13),h:[x,mix(.852,1.115,u),mix(.165,.175,u)+.012*Math.sin(Math.PI*u)],e:[1,mix(.1,1,u),mix(-.3,-.12,u)],t:IN,w:[mix(0,-6,u)],c:1,g:[mix(0,3,u),0]})}); }
  // ----- Marche du fermier -----
  { const T=.9,A=.6,DZ=.42,vit=DZ/(A*T),TL=.22,pas=(x,u)=>{u=((u%1)+1)%1;const z1=.275,z2=z1-DZ;if(u<=A){const P=u<.09?-13*(1-ss(0,.09,u)):36*ss(.34,A+.04,u),z=z1-DZ*u/A,n=Math.max(0,-P);return[x,TL*s_(n),z-TL*(1-c_(n)),P,x>0?5:-5,0]}
      const s=(u-A)/(1-A),s2=s*s,s3=s2*s,m=-vit*T*(1-A),z=(2*s3-3*s2+1)*z2+(s3-2*s2+s)*m+(3*s2-2*s3)*z1+(s3-s2)*m,Pi=36*ss(.34,A+.04,A),P=mix(Pi+14*Math.sin(Math.PI*Math.min(1,s*1.6))*(s<.625?1:0),-13,ss(.12,.95,s)),n=13*ss(.6,1,s);return[x,.032*Math.sin(Math.PI*s)**1.2+TL*s_(n),z-TL*(1-c_(n)),P,x>0?5:-5,0]};
    EX.push({id:'marche-du-fermier',debut:.27,nom:'marche-du-fermier',famille:'',cle:'',sexe:'f',objets:{halteres:1,piste:1},boucle:1,vit:vit,lent:.7,fort:['avant-bras'],aide:['trapèzes','abdos','obliques','mollets'],cam:{c:[0,.88,0],h:1.95,l:1.5,az:48,el:7},
     etapes:[[0,'Pose','Petits pas rapides, le talon se pose en premier.',.02],[.12*T,'Appui','Grand, épaules basses, abdos serrés.',.27],[.5*T,'Autre pas','Les haltères restent immobiles le long du corps.',.5*T],[.62*T,'Appui','Regarde loin devant et respire.',.72]],
     k:[[0,{p:[0,.9,0],pr:[2],hd:[-2],c:1}],[T,{}]],
     pre(o,t){const u=t/T,y=.904+.008*Math.cos(4*Math.PI*(u-.3)),l=Math.cos(2*Math.PI*u),r=Math.sin(2*Math.PI*u);o.p=[.008*r,y,0];o.pr=[2,-4*l,1.2*r];o.sp=[0,5*l,-1.6*r];o.hd=[-2,-1*l,0];o.fL=pas(.075,u);o.fR=pas(-.075,u+.5);o.kL=[.04,0,1];o.kR=[-.04,0,1];
      for(const[S,g]of[['L',1],['R',-1]]){const z=-.012*g*l;o['h'+S]=[g*.262,y+.449-.551+.004*g*r,.045+z];o['e'+S]=[g*.35,0,-1];o['t'+S]=[g*-.05,0,1];o['w'+S]=[0,0,0,0,1];o['c'+S]=[1];o['g'+S]=[-6,-3]}}}); }
  // ----- Suspension -----
  { const x=.24,q=(y,g,o={})=>{const p=[0,y,-.01];return{p,pr:[0],hd:[0],f:jambe(M_,p,.075,3,9,34),k:[.03,0,1],h:[x,2.42,0],e:[1,-.2,-.5],t:IN,w:[0],c:1,g:[g,0],...o}},y0=1.222,y1=1.274;
    ajoute('suspension-a-la-barre',{sexe:'m',objets:{fixe:1},fort:['avant-bras'],aide:['dorsaux','trapèzes','épaules'],cam:{c:[0,1.38,0],h:2.75,l:2.0,az:36,el:2},T:[.5,1,.5,1],n:[[],[],[],[]],debut:2.6,
     etapes:[[0,'Suspension','Prise complète, pouces autour de la barre, bras tendus.',.2],[.8,'Épaules actives','Éloigne les épaules des oreilles sans plier les bras.',1.8],[2.0,'Maintien','Corps gainé et immobile, respire calmement.',3.2],[5.4,'Relâchement','Relâche doucement avant de recommencer.',6.2]],
     k:[[0,q(y0,8)],[.7,{}],[1.7,q(y1,-10)],[2.8,q(y1+.003,-10)],[4,q(y1,-10)],[5.2,q(y1+.003,-10)],[6.1,q(y0,8)],[6.6,{}]]}); }
}
