// ---------- LOT M3 : musculation, jambes et tronc ----------
{
// repères du buste et de la tête, colonne enroulée comprise. Points : [x, y au-dessus des hanches, z] au repos
const corps=(s,o)=>{const H=C[s].h,h=k=>V(...H[k]),hip=h('upperleg01.L').add(h('upperleg01.R')).multiplyScalar(.5),tri=a=>[].concat(a??0,0,0).slice(0,3),pr=tri(o.pr),sp=tri(o.sp),hd=tri(o.hd);
  let q=euler(...pr),P=h('root').sub(hip).applyQuaternion(q).add(V(...o.p)),par='root';const L=['spine05','spine04','spine03','spine02','spine01'],W=[.16,.2,.22,.22,.2];
  const suite=(k,q0)=>{P=h(k).sub(h(par)).applyQuaternion(q0).add(P);par=k};
  L.forEach((k,i)=>{const q0=q;q=q.clone().multiply(euler(sp[0]*W[i],sp[1]*W[i],sp[2]*W[i]));suite(k,q0)});
  const qb=q,Pb=P.clone();const hq=qb.clone().multiply(euler(...hd)),qn=qb.clone().slerp(hq,.5);suite('neck01',qb);suite('head',qn);const Pt=P.clone();
  const f=(k,Q0,P0)=>v=>V(...v).add(hip).sub(h(k)).applyQuaternion(Q0).add(P0).toArray(),d=Q0=>v=>V(...v).applyQuaternion(Q0).toArray();
  return{b:f('spine01',qb,Pb),bd:d(qb),t:f('head',hq,Pt),td:d(hq)}};
const pend=(s,p,a,dx=.095,r=null)=>{const S=ep(s,p,a);return{h:[S[0]+dx,S[1]-(r??(s==='m'?.605:.535)),S[2]],e:[.3,0,-1],t:[0,0,1],w:[0],c:1}};

const enchaine=(id,o)=>ajoute(id,{T:[.5,1,.5,1],n:[[],[],[],[]],...o});

// haltère vertical tenu contre la poitrine par sa tête haute
OBJ.m3_goblet=()=>{const g=new THREE.Group();g.add(cyl(.016,.2,ACIER,'y'));for(const q of[-1,1]){const d=tour([[0,-.045],[.062,-.045],[.075,-.033],[.075,.033],[.062,.045],[0,.045]],NOIR,40);d.position.y=q*.125;g.add(d)}
  g.userData.maj=p=>{const u=V(0,1,0).applyQuaternion(p.chest);g.position.copy(p.mainL).add(p.mainR).multiplyScalar(.5).addScaledVector(u,-.105);g.quaternion.copy(p.chest)};return g};
// hack squat : rails inclinés, plateau fixe, chariot qui suit le buste
OBJ.m3_hack=o=>{const g=new THREE.Group(),i=o.inc*D2R,u=V(0,Math.cos(i),-Math.sin(i)),ch=new THREE.Group(),pl=bloc(.62,.05,.42,NOIR,.02);pl.position.set(0,o.pl[0],o.pl[1]);pl.rotation.x=-o.pinc*D2R;g.add(pl,ch);
  const B=V(0,...o.hb),f=k=>B.clone().addScaledVector(u,k).add(V(0,-.21*Math.sin(-i)*-1,-.21*Math.cos(i))),lo=f(-.36),hi=f(1.42);
  for(const s of[-1,1]){const X=q=>q.clone().setX(s*.3),t=tige(.022,GRIS);t.relie(X(lo),X(hi));g.add(t,post(s*.3,0,hi.y,hi.z,NOIR,.06),mesh(new THREE.BoxGeometry(.06,.03,o.pl[1]-hi.z+.2),NOIR,s*.3,.015,(o.pl[1]+hi.z)/2+.05),post(s*.24,0,o.pl[0]-.02,o.pl[1]+.05,NOIR,.05),post(s*.24,0,o.pl[0]-.05,o.pl[1]-.1,NOIR,.05),post(s*.3,0,lo.y,lo.z,NOIR,.05))}
  g.add(mesh(new THREE.BoxGeometry(.66,.05,.05),NOIR,0,hi.y,hi.z));
  const dos=bloc(.36,.06,.74,COUS);dos.rotation.x=Math.PI/2;dos.position.set(0,.27,-.145);ch.add(dos);
  for(const s of[-1,1]){const e=bloc(.12,.06,.24,COUS);e.position.set(s*.155,.565,.0);ch.add(e);const c=cyl(.014,.14,ACIER,'y');c.position.set(s*.29,.50,.17);ch.add(c);const a=tige(.014,GRIS);a.relie(V(s*.29,.57,.17),V(s*.29,.57,-.14));ch.add(a);const b=tige(.018,GRIS);b.relie(V(s*.31,.57,-.16),V(s*.12,.57,-.16));ch.add(b);const r=tige(.02,GRIS);r.relie(V(s*.3,-.05,-.19),V(s*.3,.6,-.19));ch.add(r);const x=cyl(.02,.24,ACIER);x.position.set(s*.42,.08,-.2);ch.add(x);const d=tour([[.03,-.03],[.17,-.03],[.18,-.02],[.18,.02],[.17,.03],[.03,.03]],NOIR);d.rotation.z=Math.PI/2;d.position.set(s*.46,.08,-.2);ch.add(d)}
  const t2=tige(.02,GRIS);t2.relie(V(-.3,.1,-.19),V(.3,.1,-.19));ch.add(t2);
  g.userData.maj=(p,o2)=>{ch.position.set(0,o2.p[1],o2.p[2]);ch.rotation.x=o2.pr[0]*D2R};return g};
// repères au sol pour lire l'avancée
OBJ.m3_reperes=o=>{const g=new THREE.Group();for(let z=o.z0;z<=o.z1;z+=o.pas)for(const s of[-1,1]){const m=mesh(new THREE.PlaneGeometry(.05,o.pas*.55),BLANC,s*.48,.003,z);m.rotation.x=-Math.PI/2;m.castShadow=false;g.add(m)}return g};

{ // FRONT SQUAT
  const f=[.18,0,.147,0,18,0],k=[.40,0,1],P0=[0,.978,.003],P1=[0,.405,-.165],a1=21;
  ajoute('front-squat',{sexe:'m',objets:{barre:1},fort:['quadriceps','fessiers'],aide:['abdos','lombaires','ischios'],cam:{c:[0,.88,0],h:2.1,l:2.1,az:52,el:8},T:[.5,1.6,.3,1.3],
   n:[['Départ','Barre sur les épaules, coudes hauts, bouts des doigts sous la barre.'],['Descente','Descends entre tes hanches, buste droit.'],['Bas','Hanches sous les genoux, talons au sol, coudes toujours hauts.'],['Remontée','Pousse le sol en montant les coudes.']],
   ch:u=>{const a=mix(3,a1,u),p=mx(P0,P1,u),B=loc(p,a,[.35,mix(.510,.532,u),.106]);return{p,pr:[a],hd:[mix(-2,-14,u)],f,k,h:B,t:IN,e:[.03,-.03,.27],w:[0,1,0,.9,-.1],c:.6,g:[8,14]}}});
}
{ // GOBLET SQUAT
  const f=[.2,0,.13,0,22,0],k=[.46,0,1],P0=[0,.892,0],P1=[0,.36,-.15];
  ajoute('goblet-squat',{sexe:'f',objets:{m3_goblet:1},fort:['quadriceps','fessiers'],aide:['abdos','ischios'],cam:{c:[0,.78,0],h:1.9,l:1.5,az:46,el:8},T:[.5,1.6,.35,1.3],
   n:[['Départ','Haltère vertical contre la poitrine, mains sous la tête haute.'],['Descente','Descends à la verticale, genoux dans l’axe des orteils.'],['Bas','Les coudes passent entre les genoux, talons au sol.'],['Remontée','Pousse le sol, la charge reste contre la poitrine.']],
   ch:u=>{const a=mix(1,20,u),p=mx(P0,P1,u),H=loc(p,a,[.078,.375,mix(.19,.197,u)]),d=v=>loc([0,0,0],a,v);return{p,pr:[a],hd:[mix(0,-14,u)],f,k,h:H,e:d([mix(.32,.12,u),-1,-.1]),t:d([-.1,0,-1]),w:[0,1,...d([.05,1,.45])],c:.22}}});
}
{ // HACK SQUAT
  const i=34,A=[.36,.30],u_=[c_(i),-s_(i)],top=[A[0]+.895*c_(41),A[1]-.895*s_(41)],s1=.55,b=[top[0]-s1*u_[0],top[1]-s1*u_[1]],P=-24,f=pied(M_,.16,A[0],A[1],P,12);
  ajoute('hack-squat',{sexe:'m',objets:{m3_hack:{inc:i,hb:b,pinc:-P,pl:[A[0]-.0868-.005,A[1]+.09]}},fort:['quadriceps'],aide:['fessiers','ischios'],cam:{c:[0,.88,-.3],h:2.05,l:1.9,az:66,el:8},T:[.5,1.6,.3,1.2],
   n:[['Départ','Dos et tête contre le dossier, épaules sous les coussins.'],['Descente','Freine le chariot, genoux dans l’axe des pieds.'],['Bas','Cuisses sous la parallèle, talons et bassin plaqués.'],['Poussée','Pousse dans tout le pied sans claquer les genoux.']],
   ch:u=>{const p=[0,top[0]-s1*u*u_[0],top[1]-s1*u*u_[1]],a=-i;return{p,pr:[a],hd:[4],f,k:[.35,.8,.75],h:loc(p,a,[.29,.50,.17]),e:[.5,-1,-.1],t:loc([0,0,0],a,[0,1,0]),w:[0],c:1}}});
}
{ // FENTE AVANT
  const b=(p,a,fL,PR,kR=[-.04,0,1])=>({p,pr:[a],hd:[-a],fL,kL:[.06,0,1],fR:[-.1,0,.1,PR,-2,0],kR,...pend('f',p,a)});
  ajoute('fente-avant-halteres',{sexe:'f',objets:{halteres:1},fort:['quadriceps','fessiers'],aide:['ischios','mollets'],cam:{c:[0,.78,.42],h:1.85,l:1.75,az:58,el:8},T:[.5,1.6,.3,1.35],
   n:[['Départ','Debout, haltères le long du corps.'],['Pas','Avance d’un grand pas et pose le talon.'],['Bas','Genou arrière près du sol, tibia avant presque vertical.'],['Retour','Repousse le sol avec la jambe avant pour revenir debout.']],
   ch:[[0,b([0,.9,0],0,[.1,0,.1,0,4,0],0)],[.2,b([-.012,.887,.05],3,[.1,.07,.26,16,3,0],6)],[.42,b([-.02,.86,.26],5,[.1,.10,.72,-10,2,0],24)],[.56,b([0,.80,.385],7,[.1,.035,.935,-12,2,0],36)],[.66,b([0,.735,.45],8,[.1,0,.935,0,2,0],45,[-.03,-.3,1])],[1,b([0,.515,.55],8,[.1,0,.935,0,2,0],60,[-.02,-.7,.8])]]});
}
{ // FENTES MARCHÉES
  const s=.92,o=(p,a,fL,fR,kL=[.05,0,1],kR=[-.05,0,1])=>({p,pr:[a],hd:[-a],fL,kL,fR,kR,...pend('m',p,a)}),L=(y,z,P)=>[.1,y,z,P,2,0],R=(y,z,P)=>[-.1,y,z,P,-2,0],A=.1,B=A+s,E=B+s,gd=[-.03,-.7,.8],gg=[.03,-.7,.8];
  enchaine('fentes-marchees',{sexe:'m',fondu:1,objets:{halteres:1,m3_reperes:{z0:-.8,z1:3,pas:.46}},fort:['quadriceps','fessiers'],aide:['ischios','mollets'],cam:{c:[0,.85,.05],h:2.0,l:1.8,az:62,el:8,suit:[0,0,0],fs:[0,0,1]},debut:1.95,
   etapes:[[0,'Premier pas','Avance d’un grand pas, buste droit.',.75],[1.2,'Descente','Descends à la verticale, genou arrière près du sol.',1.95],[2.15,'Pas suivant','Pousse sur le pied avant et enchaîne sans te reposer.',2.75],[3.25,'Deuxième fente','Même longueur de pas, genou stable.',4.0],[4.2,'Fin','Ramène le pied arrière et redresse-toi.',4.9]],
   k:[[0,o([0,.985,0],0,L(0,A,0),R(0,A,0))],[.3,o([0,.985,0],0,L(0,A,0),R(0,A,0))],[.55,o([-.03,.975,.09],2,L(.09,A+.18,16),R(0,A,6))],[.9,o([-.02,.94,.30],3,L(.11,A+.66,-8),R(0,A,24))],[1.15,o([0,.87,.43],4,L(.035,B,-12),R(0,A,36))],[1.32,o([0,.79,.50],5,L(0,B,0),R(0,A,45),undefined,[-.03,-.3,1])],[1.85,o([0,.575,.60],5,L(0,B,0),R(0,A,60),undefined,gd)],[2.1,{}],
      [2.5,o([.02,.82,.77],7,L(0,B,0),R(.03,A+.12,62),undefined,[-.04,-.3,1])],[2.78,o([.035,.965,.95],3,L(0,B,0),R(.13,B-.12,24))],[3.02,o([.02,.94,1.21],3,L(0,B,22),R(.11,B+.62,-8))],[3.25,o([0,.87,1.35],4,L(0,B,36),R(.035,E,-12))],[3.42,o([0,.79,1.42],5,L(0,B,45),R(0,E,0),[.03,-.3,1])],[3.95,o([0,.575,1.52],5,L(0,B,60),R(0,E,0),gg)],[4.2,{}],
      [4.65,o([-.02,.83,1.69],7,L(.03,B+.12,60),R(0,E,0),[.04,-.3,1])],[4.95,o([-.015,.965,1.81],3,L(.11,E-.28,20),R(0,E,0))],[5.25,o([0,.985,1.84],0,L(0,E,0),R(0,E,0))],[5.8,{}]]});
}
{ // MONTÉE SUR BOX
  const y=.42,Z=.34,o=(p,a,fR,kR=[-.05,0,1])=>({p,pr:[a],hd:[-a*.8],fL:[.1,y,Z,0,4,0],kL:[.08,0,1],fR,kR,...pend('m',p,a)});
  ajoute('montee-sur-box-halteres',{sexe:'m',objets:{halteres:1,box:{w:.6,h:y,l:.5,z:.37}},fort:['quadriceps','fessiers'],aide:['ischios','mollets'],cam:{c:[0,1.12,.12],h:2.55,l:1.8,az:62,el:7},T:[.5,1.5,.45,1.6],
   n:[['Départ','Pied entier sur la box, haltères le long du corps.'],['Montée','Penche-toi un peu et pousse avec la jambe du haut.'],['Haut','Debout sur la box, hanche tendue.'],['Descente','Redescends en freinant avec la jambe du haut.']],
   ch:[[0,o([0,.975,-.09],8,[-.1,0,0,2,-4,0])],[.25,o([.02,1.0,.03],19,[-.1,0,0,28,-4,0])],[.5,o([.04,1.13,.13],20,[-.1,.16,-.08,50,-3,0])],[.72,o([.04,1.29,.175],12,[-.1,.42,-.02,36,-3,0])],[.86,o([.03,1.375,.19],6,[-.1,.50,.17,12,-4,0])],[1,o([0,1.405,.2],1,[-.1,y,Z,0,-4,0])]]});
}
{ // SOULEVÉ DE TERRE ROUMAIN HALTÈRES
  const b=(p,a,hd,h)=>({p,pr:[a],hd:[hd],f:[.12,0,.12,0,8,0],k:[.15,0,1],h,t:IN,w:[0],c:1,e:[.5,0,-1]});
  ajoute('souleve-de-terre-roumain-halteres',{sexe:'m',objets:{halteres:1},fort:['ischios','fessiers'],aide:['lombaires','avant-bras'],cam:{c:[0,.86,-.02],h:2.0,l:1.7,az:112,el:7},T:[.5,1.6,.35,1.2],
   n:[['Départ','Debout, haltères devant les cuisses, genoux déverrouillés.'],['Descente','Recule les hanches, dos plat, haltères près des jambes.'],['Bas','Arrête quand les ischios sont bien étirés, sous les genoux.'],['Remontée','Pousse les hanches vers l’avant, sans cambrer.']],
   ch:[[0,b([0,.985,.005],2,0,[.2,.845,.22])],[.5,b([0,.962,-.135],37,-14,[.2,.69,.205])],[1,b([0,.915,-.235],70,-28,[.2,.425,.19])]]});
}

// machine à cuisses : siège fourni par le banc, bras pivotants sous les hanches, coussins contre les genoux et repose-pieds. sens 1 = coussins dehors (abduction), -1 = dedans (adduction)
OBJ.m3_cuisses=o=>{const g=new THREE.Group(),L=['L','R'].map(k=>{const c=bloc(.055,.17,.2,COUS,.02),b=tige(.02,GRIS),d=tige(.02,GRIS),m=tige(.016,GRIS),r=bloc(.13,.025,.3,NOIR,.015),t=tige(.02,GRIS),q=cyl(.035,.06,NOIR,'y');g.add(c,b,d,m,r,t,q);return[k,c,b,d,m,r,t,q]});g.add(mesh(new THREE.BoxGeometry(.42,.04,.06),NOIR,0,o.y,o.z));
  g.userData.maj=p=>{for(const[k,c,b,d,m,r,t,q]of L){const sg=k==='L'?1:-1,H=p.p['upperleg01.'+k],K=p.p['lowerleg01.'+k],F=p.p['foot.'+k],T=p.p['toe1-1.'+k],v=K.clone().sub(H).setY(0).normalize(),n=V(v.z*sg,0,-v.x*sg).multiplyScalar(o.sens),yaw=Math.atan2(v.x,v.z);
    c.position.copy(K).addScaledVector(v,-.05).addScaledVector(n,.098).add(V(0,.01,0));c.rotation.y=yaw;const A=V(sg*.17,o.y,o.z),B=c.position.clone().addScaledVector(n,.045),C=B.clone().setY(o.y),A2=A.clone();q.position.copy(A);b.relie(A2,C);d.relie(C,B);
    const f=F.clone().lerp(T,.42);r.position.set(f.x,f.y<0?0:F.y-o.sem-.014,f.z);r.rotation.y=yaw;const R0=r.position.clone().addScaledVector(n,.09);m.relie(C.clone().addScaledVector(v,-.01),V(C.x,R0.y,C.z));t.relie(V(C.x,R0.y,C.z),r.position)}};return g};

{ // SOULEVÉ DE TERRE SUR UNE JAMBE
  const D=F_;
  ajoute('souleve-de-terre-jambes-tendues-sur-une-jambe',{sexe:'f',objets:{halteres:1},fort:['ischios','fessiers'],aide:['lombaires','avant-bras'],cam:{c:[0,.80,-.16],h:1.9,l:2.1,az:112,el:7},T:[.6,1.8,.45,1.5],
   n:[['Départ','Appui sur une jambe, genou à peine fléchi, haltères devant toi.'],['Bascule','Penche le buste, la jambe arrière monte en même temps.'],['Bas','Buste et jambe arrière alignés, bassin de face.'],['Remontée','Serre le fessier et reviens debout d’un bloc.']],
   ch:u=>{const a=mix(3,80,u),p=[0,mix(.893,.868,Math.pow(u,1.5)),mix(.0,-.10,u)],S=ep('f',p,a),kn=mix(24,5,ss(0,.6,u)),al=mix(4,-79,u),fw=.17*Math.sin(Math.min(1,u*1.2)*Math.PI*.5);
    return{p,pr:[a],hd:[mix(-2,-22,u)],fL:[.055,0,.1,0,4,0],kL:[.05,0,1],fR:jambe(D,p,-.09,al,kn,mix(-14,16,u)),kR:[-.02,-s_(-al)*1,c_(al)],h:[.178,S[1]-mix(.525,.55,u),mix(.185,.20,u)],t:IN,w:[0],c:1,e:[.5,0,-1]}}});
}
{ // HIP THRUST SUR UNE JAMBE
  const L=.36;
  ajoute('hip-thrust-sur-une-jambe',{sexe:'f',objets:{banc:{y:.40,w:1.3,l:.32,z:-.13,trans:1}},fort:['fessiers'],aide:['ischios','quadriceps','abdos'],cam:{c:[0,.45,.3],h:1.35,l:1.9,az:52,el:12},T:[.5,1.0,.6,1.3],
   n:[['Départ','Haut du dos contre le banc, un pied au sol, l’autre jambe levée.'],['Montée','Pousse dans le talon, le bassin reste horizontal.'],['Haut','Hanche tendue, tibia vertical, pause d’une seconde.'],['Descente','Redescends lentement sans tourner le bassin.']],
   ch:u=>{const b=mix(36,1,u),p=[0,.485-L*s_(b),L*c_(b)],a=-(90-b),F=mix(88,80,u),al=F-a,S=ep('f',p,a);
    return{p,pr:[a],hd:[mix(8,34,u)],fL:[.07,0,.84,0,6,0],kL:[.08,1,.2],fR:jambe(F_,p,-.105,al,92,8),kR:[-.03,s_(al),c_(al)],h:[.54,.425,-.16],e:[.3,.35,-1],t:[0,0,1],w:[0,1,1,0,.15],c:.05}}});
}
{ // PULL THROUGH
  const o=(p,a,th,hd,e,r=.612,x=.036)=>{const S=ep('m',p,a);return{p,pr:[a],hd:[hd],f:[.30,0,.12,0,20,0],k:[.55,0,1],h:[x,S[1]-r*c_(th),S[2]-r*s_(th)],e,t:[0,-s_(th)*.6,c_(th)],w:[0],c:1}};
  ajoute('pull-through-a-la-poulie',{sexe:'m',objets:{poulie:{de:[0,.17,-1.15],col:-1.4,prise:'corde',haut:2.1}},fort:['fessiers','ischios'],aide:['lombaires'],cam:{c:[0,.92,-.45],h:2.15,l:2.1,az:68,el:7},T:[.5,1.5,.35,1.1],
   n:[['Départ','Dos à la poulie, corde entre les jambes, debout.'],['Recul','Recule les hanches, dos plat, genoux à peine fléchis.'],['Bas','Les mains passent entre les cuisses, ischios étirés.'],['Extension','Avance les hanches et finis fessiers serrés, bras relâchés.']],
   ch:[[0,o([0,.963,.03],0,-17,0,[1,0,-.4],.614)],[.5,o([0,.915,-.12],34,-3,-14,[1,.1,-.4],.612)],[1,o([0,.862,-.228],61,19,-26,[1,.2,-.2],.632)]]});
}
{ // ABDUCTION ET ADDUCTION À LA MACHINE
  const jb=(D,p,hx,q,ay)=>{const Kx=hx+D.L1*c_(4)*s_(q),Kz=p[2]+.0+D.L1*c_(4)*c_(q),Ky=p[1]-D.L1*s_(4),dy=Ky-ay,v=Math.sqrt(D.L2*D.L2-dy*dy),ax=Kx+v*s_(q),az=Kz+v*c_(q);return[ax+D.bz*s_(q),ay+D.by,az+D.bz*c_(q),0,q,0]},
   pose=(D,s,p,a,q,ay,hy=.475)=>({p,pr:[a],hd:[6],f:jb(D,p,D.hx,q,ay),k:[s_(q)*1.2,1,c_(q)*.6],h:[.3,hy,.0],e:[.7,.2,-1],t:[0,0,1],w:[0,1,.2,-.95,.1],c:1});
  { const p=[0,.56,0],ay=.172;ajoute('abduction-machine',{sexe:'f',objets:{banc:{y:.46,l:.36,z:.08,w:.42,inc:76,dos:.62,dz:-.11,dy:.04,pieds:[-.02]},m3_cuisses:{sens:1,y:.33,z:.06,sem:.082},poignees:{x:.3,y:.495,z:-.0}},fort:['fessiers'],aide:[],cam:{c:[0,.62,.25],h:1.4,l:1.7,az:32,el:18},T:[.5,1.1,.5,1.6],
    n:[['Départ','Dos contre le dossier, coussins contre l’extérieur des genoux.'],['Ouverture','Pousse les genoux vers l’extérieur, sans élan.'],['Ouvert','Marque un temps d’arrêt, bassin immobile.'],['Retour','Freine le retour, sans laisser retomber la charge.']],
    ch:u=>pose(F_,'f',p,-13,mix(4,40,u),ay,.5)}) }
  { const p=[0,.56,0],ay=.147;ajoute('adduction-machine',{sexe:'m',objets:{banc:{y:.455,l:.36,z:.08,w:.42,inc:76,dos:.66,dz:-.11,dy:.04,pieds:[-.02]},m3_cuisses:{sens:-1,y:.33,z:.06,sem:.087},poignees:{x:.3,y:.47,z:-.0}},fort:['adducteurs'],aide:[],cam:{c:[0,.68,.28],h:1.5,l:1.8,az:30,el:18},T:[.6,1.5,.4,1.8],
    n:[['Départ','Jambes ouvertes sans forcer, coussins contre l’intérieur des genoux.'],['Fermeture','Rapproche les genoux lentement, dos plaqué.'],['Fermé','Serre une seconde quand les coussins se rejoignent.'],['Retour','Laisse les jambes s’ouvrir en freinant.']],
    ch:u=>pose(M_,'m',p,-13,mix(36,8,u),ay)}) }
}
{ // MOLLETS SUR UNE JAMBE
  const y=.14;
  ajoute('mollets-sur-une-jambe',{sexe:'m',objets:{box:{w:.6,h:y,l:.3,z:.235},barrebasse:{y:1.18,z:.37,l:1.1}},fort:['mollets'],aide:[],cam:{c:[0,1.0,.15],h:2.3,l:1.5,az:118,el:5},T:[.5,1.1,.6,1.4],
   n:[['Bas','Avant du pied sur la marche, talon sous le bord, une seule jambe.'],['Montée','Monte en appuyant sur le gros orteil.'],['Haut','Une seconde de pause, tout en haut.'],['Descente','Descends lentement jusqu’à l’étirement.']],
   ch:u=>{const P=mix(-17,40,u),[ay]=chev(M_,y,.14,P),p=[-.03,ay+.906,.02];return{p,pr:[0],hd:[0],fL:[.045,y,.14,P,3,0],kL:[.03,0,1],fR:jambe(M_,p,-.12,4,64,26),kR:[-.05,0,1],hL:[.19,1.18,.37],hR:[-.22,1.18,.37],e:[.6,-.8,-.7],t:IN,w:[0],c:.85}}});
}
{ // CRUNCH À LA POULIE
  const th=-14,p=[0,.105+.448*c_(th),.448*s_(th)];
  ajoute('crunch-a-la-poulie',{sexe:'m',objets:{poulie:{de:[0,2.1,.62],col:.95,prise:'corde',haut:2.2},tapis:{w:.7,l:.9,z:-.15}},fort:['abdos'],aide:['obliques'],cam:{c:[0,1.1,.17],h:2.5,l:1.7,az:66,el:7},T:[.5,1.2,.45,1.5],
   n:[['Départ','À genoux face à la poulie, mains devant le front.'],['Enroulement','Souffle et enroule la colonne, côtes vers le bassin.'],['Bas','Les hanches n’ont pas bougé, les bras non plus.'],['Retour','Déroule lentement en gardant la tension.']],
   ch:u=>{const o={p,pr:[14],sp:[mix(-6,72,u)],hd:[mix(2,14,u)]},B=corps('m',o);return{...o,f:[.11,0,-.508,75,0,0],k:[0,-.4,1],h:B.t([.095,mix(.75,.84,u),mix(.18,.13,u)]),e:B.bd([.6,-.9,.15]),t:B.td([-.15,1,0]),w:[0],c:1}}});
}

// roue abdominale entre les mains, qui tourne en avançant
OBJ.m3_roue=()=>{const g=new THREE.Group(),r=axe(cyl(.09,.045,NOIR)),h=axe(cyl(.014,.36,ACIER)),m=[-1,1].map(s=>{const t=mesh(new THREE.TorusGeometry(.055,.004,8,48),BLANC);t.rotation.y=Math.PI/2;t.position.x=s*.024;return t});for(const a of[0,1,2]){const b=mesh(new THREE.BoxGeometry(.05,.10,.008),BLANC);b.rotation.x=a*Math.PI/3;r.add(b)}r.add(...m);g.add(r,h);g.userData.maj=p=>{g.position.copy(p.mainL).add(p.mainR).multiplyScalar(.5);r.rotation.x=g.position.z/.09};return g};
// banc décliné : assise dans l'axe des cuisses, rouleaux sous les genoux et devant les chevilles
OBJ.m3_decline=o=>{const g=new THREE.Group(),i=o.inc*D2R,d=V(0,Math.sin(i),Math.cos(i)),n=V(0,Math.cos(i),-Math.sin(i)),P=V(0,...o.p),f=(a,b)=>P.clone().addScaledVector(d,a).addScaledVector(n,b),L=o.a1-o.a0,b=bloc(.32,.07,L,COUS);b.rotation.x=-i;b.position.copy(f((o.a0+o.a1)/2,-.14));g.add(b);const q=k=>{const c=cyl(.05,.5,COUS);c.position.copy(k);g.add(c)};q(f(o.a1+.015,-.135));q(V(0,...o.rl));
  const t=(A,B,m=GRIS,r=.022)=>{const c=tige(r,m);c.relie(A,B);g.add(c)};const h=f(o.a0+.12,-.17),k=f(o.a1-.12,-.17);t(h,V(0,.03,h.z));t(k,V(0,.03,k.z));t(f(o.a1-.02,-.17),V(0,o.rl[0]-.11,o.rl[1]+.09));t(V(0,o.rl[0]-.11,o.rl[1]+.09),V(0,...o.rl));for(const z of[h.z,k.z])g.add(mesh(new THREE.BoxGeometry(.5,.035,.05),GRIS,0,.018,z));g.add(mesh(new THREE.BoxGeometry(.05,.03,k.z-h.z),GRIS,0,.018,(k.z+h.z)/2));return g};
// kettlebell tenue bras verrouillé : la boule repose contre le dos de l'avant-bras gauche
OBJ.m3_kettle=()=>{const g=OBJ.kettlebell({mains:'L'}),q=g.children[0];g.userData.maj=p=>{const m=p.mainL,Qh=p.qmL,r=p.r.L,do_=r.pn.clone().applyQuaternion(Qh).negate(),av=p.wc?m.clone().sub(p.p['lowerarm01.L']).normalize():V(0,1,0);do_.addScaledVector(av,-do_.dot(av)).normalize();const d=do_.multiplyScalar(.80).addScaledVector(av,-.68).normalize();let x=r.ax.clone().applyQuaternion(Qh);x.addScaledVector(d,-x.dot(d)).normalize();const y=d.clone().negate(),z=x.clone().cross(y);q.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z));q.position.copy(m)};return g};
const tempes=(s,B)=>({h:B.t(s==='m'?[.128,.655,.035]:[.118,.64,.03]),e:B.td([1,-.1,.35]),t:B.td([0,-.8,-.6]),w:[0,1,...B.td([-.12,.6,-.8])],c:.22});

{ // CRUNCH AU SOL
  const p=[0,.115,0];
  ajoute('crunch-au-sol',{sexe:'f',objets:{tapis:{w:.8,l:1.75,z:-.15}},fort:['abdos'],aide:['obliques'],cam:{c:[0,.27,-.1],h:1.0,l:1.95,az:58,el:13},T:[.5,1.0,.45,1.3],
   n:[['Départ','Sur le dos, genoux pliés, pieds à plat, mains aux tempes.'],['Montée','Souffle et décolle les omoplates en enroulant le haut du dos.'],['Haut','Le bas du dos reste au sol, coudes ouverts.'],['Descente','Repose vertèbre par vertèbre, sans tirer sur la nuque.']],
   ch:u=>{const o={p,pr:[-90],sp:[mix(0,36,u)],hd:[mix(2,12,u)]};return{...o,f:[.12,.012,.46,0,6,0],k:[.12,1,.2],...tempes('f',corps('f',o))}}});
}
{ // RELEVÉ DE JAMBES AU SOL
  const p=[0,.122,0],S=ep('m',p,-90);
  ajoute('releve-de-jambes-au-sol',{sexe:'m',objets:{tapis:{w:.8,l:1.95,z:0}},fort:['abdos','fléchisseurs'],aide:['obliques'],cam:{c:[0,.5,.12],h:1.4,l:2.2,az:62,el:12},T:[.5,1.2,.35,1.9],
   n:[['Départ','Sur le dos, jambes tendues juste au-dessus du sol.'],['Montée','Monte les jambes ensemble sans élan.'],['Haut','Jambes à la verticale, bas du dos plaqué.'],['Descente','Descends lentement, arrête avant que le dos se creuse.']],
   ch:u=>{const a=mix(98,175,u);return{p,pr:[-90],hd:[6],f:jambe(M_,p,.08,a,mix(4,8,u),22),k:[0,s_(a),c_(a)],h:[.30,.036,S[2]+.575],e:[1,.25,-.1],t:IN,w:[0,1,0,0,1],c:.03}}});
}
{ // ROUE ABDOMINALE
  const Y=.10;
  ajoute('roue-abdominale',{sexe:'f',objets:{m3_roue:1,tapis:{w:.7,l:.9,z:-.15}},fort:['abdos'],aide:['dorsaux','épaules','obliques'],cam:{c:[0,.42,.35],h:1.25,l:2.1,az:68,el:9},T:[.5,1.7,.3,1.5],
   n:[['Départ','À genoux, roue sous les épaules, dos légèrement rond.'],['Avancée','Avance hanches et bras ensemble, bassin rentré.'],['Loin','Arrête-toi avant que le bas du dos se creuse.'],['Retour','Ramène la roue avec les abdos, bras tendus.']],
   ch:u=>{const t=mix(-4,55,u),p=[0,Y+F_.L1*c_(t),F_.L1*s_(t)],o={p,pr:[mix(62,74,u)],sp:[mix(24,10,u)],hd:[mix(-22,-26,u)]},S=corps('f',o).b(SH.f),R=.60;return{...o,f:[.09,.012,-.484,75,0,0],k:[0,-1,.25],h:[.12,.09,S[2]+Math.sqrt(R*R-(S[1]-.09)**2)],e:[.5,.25,-.35],t:IN,w:[0],c:1}}});
}
{ // RUSSIAN TWIST
  const p=[0,.112,0],k=q=>{const o={p,pr:[-38],sp:[14,q,0],hd:[8,-q*.12,0]},B=corps('m',o),a=q*.28,R=v=>[v[0]*c_(a)+v[2]*s_(a),v[1],-v[0]*s_(a)+v[2]*c_(a)],r={...o,f:jambe(M_,p,.085,122,60,4),k:[.02,1,.5]};
    for(const[s,g]of[['L',1],['R',-1]]){r['h'+s]=B.b(R([g*.168,.33,.375]));r['e'+s]=B.bd(R([g*.7,-1,-.2]));r['t'+s]=B.bd([0,1,-.2]);r['w'+s]=[0,1,...B.bd(R([-g*.12,.1,1]))];r['c'+s]=[.12]}return r},m=52;
  const K=[];for(let i=0;i<=16;i++){const u=i/16,x=Math.sin(2*Math.PI*u),y=Math.sign(x)*Math.pow(Math.abs(x),.8);K.push([u*3.2,k(m*y)])}
  enchaine('russian-twist',{sexe:'m',boucle:1,objets:{medmain:1,tapis:{w:.9,l:1.3,z:.05}},fort:['obliques','abdos'],aide:['fléchisseurs'],cam:{c:[0,.45,.15],h:1.3,l:1.75,az:28,el:12},debut:.8,
   etapes:[[0,'Centre','Buste incliné, dos long, ballon devant la poitrine.',0],[.35,'Rotation','Tourne les épaules, le ballon suit le buste.',.8],[1.25,'Passage','Repasse au centre sans relâcher les abdos.',1.6],[2.0,'Autre côté','Même amplitude, genoux et bassin immobiles.',2.4]],k:K});
}
{ // SIT-UP DÉCLINÉ
  const i=20,p=[0,.54,0],D=F_,K=[p[1]+D.L1*s_(i),D.L1*c_(i)],b=12,A=[K[0]-D.L2*c_(b),K[1]+D.L2*s_(b)];
  ajoute('sit-up-decline',{sexe:'f',objets:{m3_decline:{inc:i,p:[p[1],0],a0:-.98,a1:.31,rl:[A[0]+.075,A[1]+.098]}},fort:['abdos'],aide:['fléchisseurs','obliques'],cam:{c:[0,.68,-.12],h:1.55,l:1.95,az:66,el:9},T:[.5,1.8,.35,2.2],
   n:[['Départ','Tête en bas, chevilles calées, mains aux tempes.'],['Enroulement','Décolle la tête, puis les épaules, puis le dos.'],['Haut','Buste redressé, abdos toujours serrés.'],['Descente','Déroule lentement, vertèbre par vertèbre.']],
   ch:u=>{const o={p,pr:[mix(-110,-14,Math.pow(Math.max(0,(u-.2)/.8),1.15))],sp:[56*Math.sin(Math.min(1,u*1.7)*Math.PI/2)-30*Math.pow(Math.max(0,(u-.5)/.5),1.4)],hd:[mix(2,8,u)]};return{...o,f:jambe(D,p,.09,90+i,90+i-b,14),k:[.02,1,.35],...tempes('f',corps('f',o))}}});
}
{ // SWING KETTLEBELL. th = angle du bras vers l'avant
  const o=(p,a,th,hd,g=0)=>{const S=ep('m',p,a),r=.602+.02*ss(10,60,th);return{p,pr:[a],hd:[hd],f:[.27,0,.12,0,18,0],k:[.46,0,1],h:[.034,S[1]-r*c_(th),S[2]+r*s_(th)],e:[1,-.3*s_(th),-.3*c_(th)],t:[-1,0,0],w:[0],c:1,g:[0,g]}};
  enchaine('swing-kettlebell',{sexe:'m',boucle:1,lent:.5,objets:{kettlebell:{mains:'deux',sens:'bras'}},fort:['fessiers','ischios'],aide:['lombaires','abdos','quadriceps'],cam:{c:[0,.92,.1],h:2.1,l:2.0,az:64,el:7},debut:.72,
   etapes:[[0,'Haut','Debout, fessiers serrés, kettlebell à hauteur de poitrine.',.02],[.22,'Retombée','Laisse-la redescendre, puis recule les hanches au dernier moment.',.5],[.62,'Charnière','Dos plat, avant-bras contre les cuisses.',.74],[.88,'Extension','Hanches vers l’avant d’un coup, les bras ne tirent pas.',1.08]],
   k:[[0,o([0,.978,.02],-2,84,0)],[.2,o([0,.978,.018],-1,68,0)],[.38,o([0,.978,-.01],6,36,-3)],[.5,o([0,.945,-.08],22,8,-9)],[.62,o([0,.90,-.175],46,-10,-18)],[.74,o([0,.865,-.225],62,-22,-24)],[.86,o([0,.89,-.18],49,-12,-19)],[.97,o([0,.945,-.075],22,6,-9)],[1.08,o([0,.978,.015],1,30,0)],[1.24,o([0,.978,.028],-3,60,1)],[1.42,o([0,.978,.024],-2.5,79,0)],[1.56,o([0,.978,.02],-2,84,0)]]});
}
{ // TURKISH GET-UP : bras gauche porteur, appui à droite
  const D=F_,so=SH.f,H=[-.50,.03,-.155],ph=Math.atan2(so[0],so[1]);
  // bassin P, épaule droite R, direction voulue de l'épaule gauche : rend les angles du buste, proches de ceux d'avant
  const vise=(P,R,X,av)=>{const T=V(...R).sub(V(...P)).normalize(),E=V(...X);E.addScaledVector(T,-E.dot(T)).normalize();const y=T.clone().multiplyScalar(Math.cos(ph)).addScaledVector(E,Math.sin(ph)),x=E.clone().multiplyScalar(Math.cos(ph)).addScaledVector(T,-Math.sin(ph)),z=x.clone().cross(y),e=new THREE.Euler().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z),'YXZ'),a=[e.x/D2R,e.y/D2R,e.z/D2R];if(!av)return a;const n=q=>q.map((v,i)=>v+360*Math.round((av[i]-v)/360)),d=q=>q.reduce((t,v,i)=>t+Math.abs(v-av[i]),0),A=n(a),B=n([180-a[0],a[1]+180,a[2]+180]);return d(A)<=d(B)?A:B};
  const fL=[.17,.0,.42,0,6,0],fr0=[-.39,.17,.865,-78,-20,0];
  const P0=[0,.108,0],P1=[0,.125,0],a1=vise(P1,[-.25,.265,-.38],[.75,.75,.1],[-60,0,0]),y0=(a1[1]-a1[2])/2,a0=[-90,y0,-y0];
  const P2=[0,.118,0],a2=vise(P2,[-.285,.48,-.10],[.8,.6,.1],a1),P3=[-.04,.29,.06],a3=vise(P3,[-.395,.525,-.145],[.5,1,.15],a2),P4=[-.035,.44,-.03],a4=vise(P4,[-.47,.53,-.165],[.3,1,.05],a3),P5=[-.04,.55,-.11],a5=vise(P5,[-.50,.53,-.165],[.2,1,0],a4);
  const haut=o=>{const B=corps('f',o),S=B.b(so),r=.55+.06*Math.max(0,B.bd([0,1,0])[1]);return{hL:[S[0],S[1]+r,S[2]],eL:[1,0,-.25],tL:[-.45,0,-1],wL:[0],cL:[1]}};
  const m=(p,pr,hd,x)=>{const o={p,pr,hd,sp:[0]};return{...o,fL,kL:[.12,1,.35],...haut(o),...x}};
  const app={hR:H,tR:[.75,0,.65],wR:[0,1,-.65,0,.75],cR:[.03]},gen=[-.09,.012,-.605,75,0,0];
  enchaine('turkish-get-up',{sexe:'f',fondu:1,lent:.8,objets:{m3_kettle:1,tapis:{w:1.4,l:1.9,z:.0,x:-.1}},fort:['épaules','abdos','fessiers'],aide:['obliques','quadriceps','triceps'],cam:{c:[-.05,1.02,.05],h:2.4,l:2.1,az:38,el:9},debut:6.1,
   etapes:[[0,'Départ','Sur le dos, bras gauche vertical, genou gauche plié, bras droit au sol.',.2],[.6,'Sur le coude','Pousse dans le pied gauche et roule sur le coude droit.',1.6],[2.0,'Sur la main','Tends le bras droit, buste redressé.',2.9],[3.3,'Pont','Décolle les hanches, en appui sur la main et le pied.',4.2],[4.5,'Genou au sol','Passe la jambe droite dessous et pose le genou derrière.',6.1],[6.4,'Fente','Redresse le buste, regard devant.',7.8],[8.1,'Debout','Lève-toi. Refais les étapes à l’envers pour redescendre.',9.7]],
   k:[[0,m(P0,a0,[0,0,0],{fR:fr0,kR:[-.1,1,.1],...app,eR:[-.7,.1,-.8]})],[.6,{}],
      [1.6,m(P1,a1,[4,18,0],{fR:fr0,kR:[-.1,1,.1],...app,eR:[.35,-.2,-1]})],[2.0,{}],
      [2.9,m(P2,a2,[-20,25,0],{fR:fr0,...app,eR:[.2,-.1,-1]})],[3.3,{}],
      [4.2,m(P3,a3,[-10,48,0],{fR:fr0,kR:[-.1,1,.35],...app})],[4.5,{}],
      [5.0,m([-.035,.36,.02],vise([-.035,.36,.02],[-.435,.528,-.155],[.4,1,.1],a3),[-6,54,0],{fR:[-.27,.10,.50,-5,-14,0],kR:[-.1,.8,1],...app})],
      [5.5,m(P4,a4,[-4,58,0],{fR:[-.16,.09,.02,35,-4,0],kR:[-.1,-.05,1],...app})],
      [6.1,m(P5,a5,[0,60,0],{fR:gen,kR:[-.03,-1,.7],...app})],[6.4,{}],
      [6.75,m([-.034,.543,-.112],[2,1,58],[-2,48,0],{hR:[-.53,.17,-.08],eR:[-.3,.1,-1],tR:[.75,.1,.7],wR:[0,1,-.55,-.5,.5],cR:[.06],fR:gen})],
      [7.15,m([-.015,.518,-.116],[2,1,30],[-4,26,0],{hR:[-.52,.40,.0],eR:[-.4,.1,-1],tR:[.6,.1,.8],wR:[0,1,-.3,-.9,.35],cR:[.15],fR:gen})],
      [7.8,m([0,.495,-.12],[2,0,0],[-6,0,0],{hR:[-.33,.46,-.03],eR:[-.4,0,-1],tR:[.2,.2,1],wR:[0,1,-.1,-1,.3],cR:[.25],fR:gen})],[8.1,{}],
      [8.6,m([.03,.60,.07],[14,0,0],[-14,0,0],{fR:[-.10,.0,-.50,48,0,0],kR:[-.03,-.4,1],hR:[-.35,.56,.17]})],
      [9.1,m([.03,.80,.25],[8,0,0],[-8,0,0],{kL:[.12,.3,1],fR:[-.12,.10,.10,24,-4,0],kR:[-.05,.1,1],hR:[-.31,.77,.28]})],
      [9.7,m([0,.908,.32],[0,0,0],[-4,0,0],{kL:[.1,0,1],fR:[-.13,0,.42,0,-6,0],kR:[-.06,0,1],hR:[-.29,.84,.34]})],[10.6,{}]]});
}
}
