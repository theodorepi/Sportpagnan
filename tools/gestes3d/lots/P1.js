// ---------- LOT P1 : prévention, épaules, genoux, hanches ----------
{
// ---- squelette sans image (mêmes calculs que le personnage) pour placer le corps et les bras
const SK={},sk=s=>SK[s]??=(()=>{const q=Object.create(Perso.prototype);q.h={};for(const k of OS)q.h[k]=V(...C[s].h[k]);q.bones=OS.map(()=>({matrixWorld:{compose(){}}}));q.repos();return q})();
const calc=(s,o)=>{const q=sk(s);q.pose(piste([[0,o],[1,o]]).K[0].o);return q};
const masse=q=>{const p=q.p,c=V();let W=0;const a=(k,w)=>{c.addScaledVector(p[k],w);W+=w},m=(i,j,w,t=.5)=>{a(i,w*(1-t));a(j,w*t)};m('root','spine02',26);m('spine03','spine01',17);a('head',8);for(const s of'LR'){const g=k=>k+'.'+s;m(g('upperleg01'),g('lowerleg01'),10,.43);m(g('lowerleg01'),g('foot'),4.5,.43);m(g('foot'),g('toe1-1'),1.5);m(g('upperarm01'),g('lowerarm01'),2.7);m(g('lowerarm01'),g('wrist'),1.6);a(g('finger3-1'),.6)}return c.divideScalar(W)};
const pret=(id,o,f)=>{ajoute(id,{...o,k:[[0,{}],[1,{}]]});Object.defineProperty(EX[EX.length-1],'k',{configurable:true,enumerable:true,get(){const v=f();Object.defineProperty(this,'k',{value:v,writable:true,configurable:true,enumerable:true});return v}})};
// aller-retour finement échantillonné : la main reste sur son arc, le coude reste fixe
const aller=(id,o,f,n=16)=>pret(id,o,()=>{const ch=f();return cycle(typeof ch==='function'?Array.from({length:n+1},(_,i)=>{const u=i/n;return[u,ch(u*u*(3-2*u))]}):ch,o.T)});
const sl=(a,b,u)=>{const A=V(...a).normalize(),B=V(...b).normalize(),q=Q().setFromUnitVectors(A,B),r=Q().slerp(q,u);return A.applyQuaternion(r).toArray()};
// Bras décrit par ses segments : u = direction du bras, f = de l'avant-bras, th = pouce, dans le repère du buste (x vers l'extérieur) ou du monde (m:1).
// el, av : position réelle de l'épaule [élévation, avancée], tenue constante quel que soit le geste de la main.
const bras=(s,o,c,{u,f,th,m,w=[0],cl:fe=1,el=0,av=0})=>{const q=calc(s,o),h=q.h,r=q.r[c],sg=r.sg,ch=q.chest,S=n=>n+'.'+c,D=v=>{const x=V(sg*v[0],v[1],v[2]).normalize();return m?x:x.applyQuaternion(ch)};
  const rot=(E,A)=>ch.clone().multiply(Q().setFromAxisAngle(V(0,0,1),sg*E*D2R)).multiply(Q().setFromAxisAngle(V(0,1,0),-sg*A*D2R)),at=(k,p,qq,P)=>h[k].clone().sub(h[p]).applyQuaternion(qq).add(P);
  const p1=q.p.spine01,pc=at(S('clavicle'),'spine01',ch,p1),ps=at(S('shoulder01'),S('clavicle'),rot(el*.62,av*.8),pc),a=at(S('upperarm01'),S('shoulder01'),rot(el,av),ps);
  const U=D(u),F=D(f),T=D(th);T.addScaledVector(F,-F.dot(T)).normalize();const E=a.clone().addScaledVector(U,r.ua.length()),W=E.clone().addScaledVector(F,r.fa.length());
  const pal=r.pn.clone().applyQuaternion(between(frame(F,T),r.qh)),ax=F.clone().cross(pal).normalize();let fd=F.clone();if(w[1]>0)fd.lerp(V(...w.slice(2)).normalize(),cl(w[1])).normalize();else fd.applyAxisAngle(ax,w[0]*D2R);
  const H=W.clone().add(r.grip.clone().lerp(r.palm,cl(w[1]||0)).applyQuaternion(between(frame(fd,T),r.qh)));
  const d=W.clone().sub(a).normalize(),e=E.clone().sub(a);e.addScaledVector(d,-d.dot(e));if(e.length()<.004)e.copy(T).negate();e.normalize();
  const g=H.clone().sub(at(S('upperarm01'),'spine01',ch,p1)),re=cl(g.length()/(r.ua.length()+r.fa.length()));g.normalize().applyQuaternion(ch.clone().invert());
  return{['h'+c]:H.toArray(),['e'+c]:e.toArray(),['t'+c]:T.toArray(),['w'+c]:w,['c'+c]:[fe],['g'+c]:[el-ss(-.2,1,g.y)*30*re,av-cl(g.z,-.6,1)*16*re]}};
const deux=(s,o,x)=>({...o,...bras(s,o,'L',x),...bras(s,o,'R',x)}),un=(s,o,x,y)=>({...o,...bras(s,o,'L',x),...bras(s,o,'R',y)});
// bras presque tendu : le coude pointe vers ex (à l'opposé du pouce si rien n'est dit)
const tendu=(u,th,b=9,ex)=>{const U=V(...u).normalize(),E=ex?V(...ex):V(...th).negate();E.addScaledVector(U,-U.dot(E)).normalize();const f=q=>U.clone().multiplyScalar(c_(q)).addScaledVector(E,s_(q)).toArray();return{u:f(b/2),f:f(-b/2),th}};
const pendu={...tendu([.16,-1,.05],[-.1,0,1],24),cl:.35};
// avant-bras qui tourne autour du bras : a = 0 vers l'avant, + vers l'extérieur ; coude à 90°
const tourne=(u,z,a)=>{const U=V(...u).normalize(),Z=V(...z);Z.addScaledVector(U,-U.dot(Z)).normalize();const q=x=>Z.clone().applyAxisAngle(U,-x*D2R).toArray();return q(a)};
// jambe décrite par ses segments (repère du monde) : a = direction de la cuisse, b = du tibia, pf = pointe du pied
const membre=(s,o,c,a,b,pf=0,ref=[0,0,0],an)=>{const q=calc(s,o),r=q.r[c],H=q.p['upperleg01.'+c],A=V(...a).normalize(),B=V(...b).normalize(),K=H.clone().addScaledVector(A,r.th.length()),N=an?V(...an):K.clone().addScaledVector(B,r.sh.length()),up=K.clone().sub(N).normalize(),k=A.clone().addScaledVector(up,-up.dot(A)).normalize();
  const x=up.clone().cross(k),qf=Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,up,k)).multiply(euler(pf,0,0)),b0=N.clone().add(r.ball.clone().applyQuaternion(qf)),E=new THREE.Euler().setFromQuaternion(qf,'YXZ'),near=(v,t)=>{v/=D2R;while(v-t>180)v-=360;while(v-t<-180)v+=360;return v};
  return{N:N.toArray(),H,K,o:{['f'+c]:[...b0.toArray(),near(E.x,ref[0]),near(E.y,ref[1]),near(E.z,ref[2])],['k'+c]:k.toArray()}}};
// allongé sur le côté droit : cuisse et tibia dirigés dans le plan du sol, genou et cheville à une hauteur donnée
const couche=(s,o,c,ha,hb,yk,ya,pf)=>{const q=calc(s,o),r=q.r[c],H=q.p['upperleg01.'+c],d=(h,dy,L)=>{const y=dy/L,k=Math.sqrt(1-y*y);return[k*c_(h),y,k*s_(h)]};return membre(s,o,c,d(ha,yk-H.y,r.th.length()),d(hb,ya-yk,r.sh.length()),pf,[0,90,0])};
// place le bassin (x et z) pour que le centre de masse soit à l'aplomb de [cx, cz]
const equil=(s,B,cx,cz,p)=>{for(let i=0;i<14;i++){const c=masse(calc(s,B(p)));p=[p[0]+(cx==null?0:(cx-c.x)*.9),p[1],p[2]+(cz-c.z)*.9]}return p};

// ---- matériel
const chaine=(n,r=.007)=>{const g=new THREE.Group(),T=Array.from({length:n},()=>{const t=tige(r,BLEU,10);g.add(t);return t}),J=Array.from({length:n+1},()=>{const m=mesh(new THREE.SphereGeometry(r,10,8),BLEU);g.add(m);return m});return{g,trace(P){T.forEach((t,i)=>{t.visible=i<P.length-1;if(t.visible)t.relie(P[i],P[i+1])});J.forEach((j,i)=>{j.visible=i<P.length;if(j.visible)j.position.copy(P[i])})}}};
const poteau=(g,x,z,h)=>g.add(post(x,0,h,z,NOIR,.07),mesh(new THREE.BoxGeometry(.4,.03,.4),NOIR,x,.015,z));
// élastique tenu entre les deux mains, qui s'arrondit sur la poitrine
OBJ.p1_bande=()=>{const c=chaine(24),PR=[[.15,.092],[.12,.106],[.09,.112],[.06,.117],[.03,.121],[0,.124]].map(([x,z])=>[x,z+.009]),X=[...PR,...PR.slice(0,5).reverse().map(([x,z])=>[-x,z])];c.g.userData.maj=p=>{const i=p.chest.clone().invert(),o=p.p.spine01,L=v=>v.clone().sub(o).applyQuaternion(i),A=L(p.mainL),B=L(p.mainR),h=[];
    // fil tendu : enveloppe convexe des deux mains et du devant de la poitrine, vue de dessus
    for(const q of[A,...X.map(([x,z])=>V(x,(A.y+B.y)/2,z)),B]){while(h.length>1){const k=h[h.length-2],m=h[h.length-1];if((m.x-k.x)*(q.z-k.z)-(m.z-k.z)*(q.x-k.x)<=0)h.pop();else break}h.push(q)}
    c.trace(h.map(v=>v.applyQuaternion(p.chest).add(o)))};return c.g};
// élastique passé derrière un ou deux genoux, accroché devant : {de, jambes:'L'|'LR'}
OBJ.p1_genou=o=>{const c=chaine(12,.008),A=V(...o.de);poteau(c.g,A.x,A.z+.035,o.h||1.1);c.g.userData.maj=p=>{const f=(s,x,e)=>{const K=p.p['lowerleg01.'+s],N=p.p['foot.'+s],d=N.clone().sub(K).normalize(),X=V(1,0,0),b=X.clone().cross(d).normalize();if(b.z>0)b.negate();return K.clone().addScaledVector(d,.035).addScaledVector(b,e).add(V(x,0,0))},r=o.r||.062,tour=(s,l)=>l.map(([x,e])=>f(s,x,e));
    const L=[[r,-.0],[r*.82,r*.7],[r*.3,r*1.02]],P=[A.clone().add(V(.02,0,0)),...tour('L',L)];if(o.jambes==='LR')P.push(...tour('R',L.slice().reverse().map(([x,e])=>[-x,e])));else P.push(...tour('L',L.slice().reverse().map(([x,e])=>[-x,e])));P.push(A.clone().add(V(-.02,0,0)));c.trace(P)};return c.g};
// boucle autour des deux jambes, tendue : {haut} près du genou (vers la hanche) ou {bas} (vers la cheville), r = rayon de la jambe
OBJ.p1_boucle=o=>{const c=chaine(22,.011);c.g.userData.maj=p=>{const f=s=>{const K=p.p['lowerleg01.'+s],E=p.p[(o.haut!=null?'upperleg01.':'foot.')+s],m=K.clone().lerp(E,o.haut??o.bas);return[m,E.clone().sub(K).normalize().multiplyScalar(o.haut!=null?-1:1)]},[A,a]=f('L'),[B,b]=f('R'),P=[],r=o.r;
    for(const[M,d,g]of[[A,a,1],[B,b,-1]]){const u=A.clone().sub(B);u.addScaledVector(d,-d.dot(u)).normalize();const v=d.clone().cross(u).normalize();for(let i=0;i<=9;i++){const t=(-90+20*i)*D2R;P.push(M.clone().addScaledVector(u,g*Math.cos(t)*r).addScaledVector(v,g*Math.sin(t)*r))}}P.push(P[0].clone());c.trace(P)};return c.g};
// planche inclinée sous la poitrine (corps à plat ventre)
OBJ.p1_appui=o=>{const g=new THREE.Group(),q=(k,e=0)=>V(...loc(o.p,o.a,[0,k,o.e+.035+e])),b=bloc(o.w||.26,.07,o.k[1]-o.k[0],COUS);b.position.copy(q((o.k[0]+o.k[1])/2));b.quaternion.setFromUnitVectors(V(0,0,1),q(1).sub(q(0)).normalize());g.add(b);const A=q(o.k[1]-.12,.04),Z=q(o.k[0]+.06,.04);g.add(post(0,0,A.y,A.z),post(0,0,Z.y,Z.z),mesh(new THREE.BoxGeometry(.05,.03,Math.abs(A.z-Z.z)),GRIS,0,.015,(A.z+Z.z)/2));for(const v of[A,Z])g.add(mesh(new THREE.BoxGeometry(.5,.035,.05),GRIS,0,.018,v.z));return g};
// élastique d'assistance : boucle autour de la poitrine, accrochée en hauteur derrière
OBJ.p1_harnais=o=>{const c=chaine(28,.009),t=tige(.009,BLEU,10),A=V(...o.de);c.g.add(t);poteau(c.g,A.x,A.z-.035,A.y+.08);c.g.userData.maj=p=>{const P=[],F=(x,y,z)=>V(x,y,z).applyQuaternion(p.chest).add(p.p.spine01);for(let i=0;i<=26;i++){const a=i/26*2*Math.PI,C=Math.cos(a),S=Math.sin(a);P.push(F(Math.sign(S)*Math.abs(S)**.75*o.r[0],o.y-.035*C*0,o.r[1]*-Math.sign(C)*Math.abs(C)**.75+o.z))}c.trace(P);t.relie(P[0],A)};return c.g};
// cale en biais posée sur une box : {x,y,z0,z1,h,w} (haute derrière)
OBJ.p1_cale=o=>{const s=new THREE.Shape();s.moveTo(o.z0,0);s.lineTo(o.z1,0);s.lineTo(o.z1,.006);s.lineTo(o.z0,o.h);s.closePath();const G=new THREE.ExtrudeGeometry(s,{depth:o.w,bevelEnabled:false});G.translate(0,0,-o.w/2);G.rotateY(-Math.PI/2);const m=mesh(G,COUS);m.position.set(o.x,o.y,0);return m};
// repères au sol qui défilent sur le côté, un tous les « pas »
OBJ.p1_reperes=o=>{const g=new THREE.Group(),L=[];for(let i=-5;i<=5;i++){const m=mesh(new THREE.PlaneGeometry(.04,.5),new THREE.MeshBasicMaterial({color:PAL.filet,transparent:true,opacity:.7*Math.max(0,1-Math.abs(i)/4.5)}),0,.003,o.z||.05);m.rotation.x=-Math.PI/2;m.castShadow=m.receiveShadow=false;g.add(m);L.push([i,m])}g.userData.maj=(p,q)=>{const x=q.p[0],b=Math.round(x/o.pas);for(const[i,m]of L){m.position.x=(b+i+.5)*o.pas;m.material.opacity=.7*Math.max(0,1-Math.abs(m.position.x-x)/(4*o.pas))}};return g};

const n4=(...a)=>a;
{ // ROTATIONS D'ÉPAULE, COUDE AU CORPS
  const B=(s,p)=>({p,pr:[0],hd:[0],...deb(s,.13)}),U=[.13,-1,.0],Z=[0,0,1],y={m:1.205,f:1.13};
  const pose=(s,p,a)=>un(s,B(s,p),{u:U,f:tourne(U,Z,a),th:[-.13,1,0],el:-3,av:0},pendu);
  { const s='f',p=[0,.912,-.012];
  aller('rotation-externe-a-l-elastique',{sexe:s,objets:{elastique:{liens:[['mainL',[-.86,y.f,.36]]],poteau:[-.895,.36,1.5]}},fort:['épaules'],aide:['trapèzes'],cam:{c:[-.17,.92,.05],h:1.95,l:2.15,az:18,el:12},T:[.5,1.1,.5,1.9],
   n:n4(['Départ','Coude plié à 90° et collé au corps, main devant le ventre.'],['Ouverture','Ouvre l’avant-bras vers l’extérieur, le coude ne bouge pas.'],['Fin','Arrête avant que l’épaule ou le buste ne tournent.'],['Retour','Freine le retour, deux secondes environ.'])},()=>u=>pose(s,p,mix(-46,52,u))) }
  { const s='m',p=[0,.994,-.012];
  aller('rotation-interne-a-l-elastique',{sexe:s,objets:{elastique:{liens:[['mainL',[1.02,y.m,.36]]],poteau:[1.055,.36,1.5]}},fort:['épaules'],aide:['pectoraux','dorsaux'],cam:{c:[.2,1.0,.05],h:2.1,l:2.1,az:-14,el:12},T:[.5,1.1,.5,1.9],
   n:n4(['Départ','Coude collé au corps à 90°, avant-bras ouvert vers l’élastique.'],['Fermeture','Ramène la main vers le ventre, le coude reste fixe.'],['Fin','La main arrive devant le ventre, poignet droit.'],['Retour','Laisse l’avant-bras s’ouvrir lentement.'])},()=>u=>pose(s,p,mix(48,-41,u))) }
}
{ // ROTATION EXTERNE BRAS À 90°
  const s='m',p=[0,.985,0],U=[.95,.0,.31],o={p,pr:[0],hd:[0],fL:[.13,0,.0,0,8,0],fR:[-.13,0,.2,0,-8,0],kL:[.2,0,1],kR:[-.2,0,1]};
  aller('rotation-externe-bras-a-90',{sexe:s,objets:{elastique:{liens:[['mainL',[.48,1.2,1.22]]],poteau:[.48,1.255,1.6]}},fort:['épaules'],aide:['trapèzes'],cam:{c:[.24,.99,.3],h:2.4,l:2.2,az:-22,el:9},T:[.5,1.1,.5,2.0],
   n:n4(['Départ','Coude à hauteur d’épaule et plié à 90°, avant-bras vers l’avant.'],['Rotation','Monte la main vers le plafond, le coude reste à la même place.'],['Haut','Avant-bras vertical, buste immobile.'],['Retour','Freine la descente jusqu’à l’horizontale.'])},()=>u=>{const a=mix(4,90,u),f=[-.31*c_(a),s_(a),.95*c_(a)];return un(s,o,{u:U,f,th:[-.95,0,-.31],el:8,av:3},pendu)});
}
{ // ROTATION EXTERNE HALTÈRE, ALLONGÉ SUR LE CÔTÉ
  const s='f',p=[.05,.157,0],b0={p,pr:[0,0,81],sp:[0,0,4],hd:[4,0,21]};
  const jam=o=>({...o,...couche(s,o,'R',50,-40,.066,.056,6).o,...couche(s,o,'L',44,-44,.175,.150,6).o});
  aller('rotation-externe-haltere-allonge',{sexe:s,objets:{halteres:{seul:'L'},tapis:{w:1.9,l:.95,x:-.05,z:.12}},fort:['épaules'],aide:['trapèzes'],cam:{c:[-.02,.3,.1],h:1.05,l:1.75,az:24,el:17},T:[.5,1.2,.5,2.0],
   n:n4(['Départ','Sur le côté, coude posé contre les côtes, haltère devant le ventre.'],['Montée','Tourne l’avant-bras vers le plafond, le coude reste collé.'],['Haut','Arrête avant que le buste ne bascule vers l’arrière.'],['Descente','Redescends très lentement, charge légère.'])},()=>{const o=jam(b0);return u=>un(s,o,{u:[.10,-1,.02],f:tourne([.10,-1,.02],[0,0,1],mix(-32,52,u)),th:[0,1,0],el:-3,av:0},{...tendu([-.02,1,.05],[0,.1,1],12,[.1,0,-1]),cl:.1,el:26,av:8})});
}
{ // ÉCARTÉS À L'ÉLASTIQUE
  const s='f',p=[0,.912,-.012],D=a=>[s_(a),-.03,c_(a)];
  aller('ecartes-a-l-elastique',{sexe:s,objets:{p1_bande:1},fort:['trapèzes','épaules'],aide:[],cam:{c:[0,.92,.12],h:1.95,l:1.75,az:32,el:13},T:[.5,1.1,.5,1.6],
   n:n4(['Départ','Bras tendus devant toi, élastique tendu à hauteur d’épaules.'],['Ouverture','Écarte les mains et serre les omoplates.'],['Fin','L’élastique touche la poitrine, épaules basses.'],['Retour','Reviens lentement sans plier les coudes.'])},()=>u=>{const a=mix(4,82,u);return deux(s,{p,pr:[mix(1,-1,u)],hd:[0],...deb(s,.13)},{...tendu(D(a),[-c_(a),0,s_(a)],10,[c_(a),-.75,-s_(a)]),el:mix(6,3,u),av:mix(16,-14,u)})});
}
{ // ÉLÉVATIONS EN Y, T ET W, buste sur banc incliné
  const a=57,dn=[0,-c_(a),s_(a)],P={m:[0,.79,-.26],f:[0,.715,-.24]},e={m:.158,f:.122};
  const base=(s)=>({p:P[s],pr:[a],hd:[-12],f:[.13,0,s==='m'?-.85:-.79,36,4,0],k:[.05,0,1]}),ob=s=>({p1_appui:{p:P[s],a,e:e[s],k:[-.08,s==='m'?.47:.45]}});
  const bas=[.2,dn[1],dn[2]],av=[0,s_(a),c_(a)];
  const cam2=(s)=>({c:[0,s==='m'?.82:.74,-.08],h:s==='m'?1.9:1.7,l:s==='m'?2.15:1.9,az:42,el:14});
  { const s='m';aller('elevations-en-y',{sexe:s,objets:ob(s),fort:['trapèzes','épaules'],aide:['lombaires'],cam:cam2(s),T:[.5,1.2,.6,1.6],
    n:n4(['Départ','Poitrine sur le banc incliné, bras tendus vers le sol.'],['Montée','Monte les bras en Y, pouces vers le haut.'],['Haut','Bras dans le prolongement du buste, nuque longue.'],['Descente','Redescends lentement, sans relâcher les épaules.'])},()=>{const o=base(s),Y=[.52,1,.04];return u=>{const d=sl(bas,Y,u),D=V(...d),w=u<.999?V(...sl(bas,Y,Math.min(1,u+.01))).sub(D):V(...d).sub(V(...sl(bas,Y,.99)));return deux(s,o,{...tendu(d,w.normalize().toArray(),9),cl:.7,el:mix(0,27,u),av:mix(9,-4,u)})}}) }
  { const s='f';aller('elevations-en-t',{sexe:s,objets:ob(s),fort:['trapèzes','épaules'],aide:['lombaires'],cam:cam2(s),T:[.5,1.1,.6,1.5],
    n:n4(['Départ','Poitrine sur le banc incliné, bras tendus vers le sol.'],['Ouverture','Ouvre les bras sur les côtés, pouces vers le haut.'],['Haut','Bras à l’horizontale, omoplates serrées.'],['Descente','Freine la descente sans arrondir le dos.'])},()=>{const o=base(s),T=[1,.06,-.02];return u=>{const d=sl(bas,T,u),t=sl(av,[0,.1,-1],u);return deux(s,o,{...tendu(d,t,9),cl:.7,el:mix(0,8,u),av:mix(9,-15,u)})}}) }
  { const s='m';aller('elevations-en-w',{sexe:s,objets:ob(s),fort:['épaules','trapèzes'],aide:['dorsaux'],cam:cam2(s),T:[.5,1.7,.6,1.8],
    n:n4(['Départ','Poitrine sur le banc incliné, bras vers le sol, coudes déverrouillés.'],['Montée','Monte les coudes pliés le long du buste.'],['Haut','Tourne les mains vers le plafond, bras en W.'],['Descente','Redescends lentement par le même chemin.'])},()=>{const o=base(s),W=[1,-.95,-.03],H=[.72,1,-.05];return u=>{const x=Math.sin(Math.PI/2*Math.min(1,u/.78)),y=ss(.25,1,u),d=sl([.24,dn[1],dn[2]],W,x);
      // avant-bras : pend sous le coude, puis tourne vers le haut autour du bras
      const f0=sl([.12,dn[1]+.25,dn[2]],[.0,dn[1],dn[2]],x),z=V(...f0),U=V(...d);z.addScaledVector(U,-.0*U.dot(z)).normalize();const f=sl(z.toArray(),H,y),t=sl(av,[.1,.1,-1],ss(.35,1,u));return deux(s,o,{u:d,f,th:t,cl:.7,el:mix(0,3,u),av:mix(9,-15,u)})}},20) }
}
{ // POMPES SCAPULAIRES
  const s='f',Z0=-.86,x=.19,b=(i,g)=>{const P=84-i,[ay,az]=chev(DIM[s],.012,Z0,P);return{p:[0,ay+.833*s_(i),az+.833*c_(i)],pr:[90-i],sp:[mix(-4,7,(g+16)/32)],hd:[-10],f:[.09,.012,Z0,P,0,0],k:[0,-1,0],h:[x,.034,hz],e:[.35,0,-1],t:IN,w:[0,1,0,0,1],c:.02,g:[0,g]}};let hz=0;
  const place=g=>{const R=(q=>q.r.L.ua.length()+q.r.L.fa.length())(sk(s))*.993;let a=8,c=34;for(let k=0;k<26;k++){const i=(a+c)/2,q=calc(s,b(i,g)),A=q.p['upperarm01.L'],w=q.r.L.palm.clone().applyQuaternion(q.qmL),W=V(x,.034,hz).sub(w);A.distanceTo(W)<R?a=i:c=i}return b((a+c)/2,g)};
  aller('pompes-scapulaires',{sexe:s,objets:{tapis:{w:.9,l:1.95,z:-.1}},fort:['trapèzes','pectoraux'],aide:['abdos','épaules'],cam:{c:[0,.32,-.1],h:1.05,l:1.85,az:64,el:11},T:[.5,1.0,.4,1.0],
   n:n4(['Départ','Position de pompe, mains sous les épaules, bras tendus.'],['Rapproche','Laisse descendre la poitrine en serrant les omoplates.'],['Bas','Les coudes restent tendus, le bassin ne creuse pas.'],['Écarte','Repousse le sol pour écarter les omoplates.'])},()=>{hz=ep(s,[0,.36,-.03],67)[2]-.02;for(let k=0;k<3;k++)hz=calc(s,place(1)).p['upperarm01.L'].z+.01;return u=>place(mix(16,-16,u))},10);
}
{ // DÉCÉLÉRATION D'ÉPAULE
  const s='m',J={fL:[.13,0,-.22,26,16,0],fR:[-.11,0,.36,0,-4,0],kL:[.2,0,1],kR:[-.08,0,1]},R0={...tendu([.12,-1,.12],[-.1,0,1],46),cl:.4};
  const P=(p,pr,sp,hd,x)=>un(s,{p,pr,sp,hd,...J},x,R0);
  pret('deceleration-d-epaule-a-l-elastique',{sexe:s,lent:.8,objets:{elastique:{liens:[['mainL',[-.05,1.0,1.42]]],poteau:[-.05,1.455,1.5]}},fort:['épaules'],aide:['trapèzes','dorsaux','obliques'],cam:{c:[.02,1.1,.45],h:2.5,l:2.4,az:62,el:7},T:[.5,1,.5,1],n:[[],[],[],[]],debut:2.2,
   etapes:[[0,'Départ','Face à l’élastique, bras devant toi, buste gainé.',.1],[.5,'Armé','Ramène le coude haut et en arrière, main derrière la tête.',1.55],[1.9,'Passage haut','Laisse l’élastique emmener le bras vers l’avant.',2.35],[2.5,'Freinage','Freine le bras tout le long, jusqu’à la hanche opposée.',3.3],[4.4,'Fin','Main vers la hanche opposée, dos plat, puis recommence.',4.6]]},()=>{
   const D=P([0,.955,.09],[13,-8],[8,-14,0],[-12,20],{...tendu([-.32,-.62,.72],[-.75,.35,-.3],26,[.9,-.3,.2]),el:0,av:14}),
     M=P([0,.96,.06],[6,2],[2,-2,0],[-4,0],{u:[.35,-.1,.93],f:[-.15,.32,.93],th:[-1,.1,.1],el:6,av:8}),
     N=P([0,.962,.04],[2,8],[-2,4,0],[-1,-12],{u:[.85,.05,.52],f:[-.05,.55,.83],th:[-1,.0,.0],el:10,av:2}),
     A=P([0,.96,.0],[-3,14],[-6,8,0],[2,-20],{u:[1,.12,-.02],f:[.12,.98,-.1],th:[-1,.12,.0],el:12,av:-8}),
     B=P([0,.965,.04],[2,4],[-1,2,0],[-2,-6],{u:[.62,.66,.42],f:[.1,.92,.40],th:[-1,.1,.1],el:24,av:3}),
     F=P([0,.965,.07],[7,-3],[3,-5,0],[-7,8],{u:[.3,.36,.88],f:[.06,.28,.96],th:[-1,.1,.05],el:16,av:10}),
     G=P([0,.96,.085],[10,-6],[6,-10,0],[-10,15],{u:[.05,-.22,.97],f:[-.14,-.22,.96],th:[-.95,.25,.0],el:6,av:13});
   return[[0,D],[.35,D],[.85,M],[1.15,N],[1.5,A],[1.85,A],[2.35,B],[2.85,F],[3.5,G],[4.4,D],[4.8,D]]});
}
{ // PORT DE KETTLEBELL RETOURNÉE
  const s='f',T=1.15,A=.62,DZ=.36,vit=DZ/(A*T),TL=.22,pas=(x,u)=>{u=((u%1)+1)%1;const z1=.245,z2=z1-DZ;if(u<=A){const P=u<.09?-11*(1-ss(0,.09,u)):32*ss(.34,A+.04,u),z=z1-DZ*u/A,n=Math.max(0,-P);return[x,TL*s_(n),z-TL*(1-c_(n)),P,x>0?5:-5,0]}
    const q=(u-A)/(1-A),q2=q*q,q3=q2*q,m=-vit*T*(1-A),z=(2*q3-3*q2+1)*z2+(q3-2*q2+q)*m+(3*q2-2*q3)*z1+(q3-q2)*m,Pi=32*ss(.34,A+.04,A),P=mix(Pi+12*Math.sin(Math.PI*Math.min(1,q*1.6))*(q<.625?1:0),-11,ss(.12,.95,q)),n=11*ss(.6,1,q);return[x,.03*Math.sin(Math.PI*q)**1.2+TL*s_(n),z-TL*(1-c_(n)),P,x>0?5:-5,0]};
  const bra=o=>{const l=o._l;return un(s,{p:o.p,pr:o.pr,sp:o.sp},{m:1,u:[.72,.0,.70],f:[-.03,1,.02],th:[-.70,0,.72],el:6,av:4},{...tendu([.15,-1,.05+.16*l],[-.1,0,1],24),m:1,cl:.35})};
  EX.push({id:'port-de-kettlebell-retournee',debut:.33,nom:'port-de-kettlebell-retournee',famille:'',cle:'',sexe:s,objets:{kettlebell:{mains:'L',sens:'haut'},piste:1},boucle:1,vit,lent:.8,fort:['épaules','avant-bras'],aide:['trapèzes','abdos','obliques'],cam:{c:[.05,1.06,.05],h:2.35,l:1.6,az:40,el:7},
   etapes:[[0,'Pose','Kettlebell à l’envers, coude à 90°, poignet droit.',.02],[.14*T,'Appui','Serre la poignée, le bras reste immobile.',.3],[.5*T,'Autre pas','Petits pas lents, épaules de niveau.',.5*T],[.64*T,'Appui','Regarde devant, respire et garde les côtes basses.',.9]],
   k:[[0,{p:[0,.9,0],pr:[1],hd:[0],c:1}],[T,{}]],
   pre(o,t){const u=t/T,l=Math.cos(2*Math.PI*u),r=Math.sin(2*Math.PI*u);o.p=[.010*r,.9055+.007*Math.cos(4*Math.PI*(u-.3)),0];o.pr=[1,-3*l,1*r];o.sp=[0,3.5*l,-1.4*r];o.hd=[0,-.5*l,0];o.fL=pas(.075,u);o.fR=pas(-.075,u+.5);o.kL=[.04,0,1];o.kR=[-.04,0,1];const b=bra({p:o.p,pr:o.pr,sp:o.sp,_l:l});for(const k in b)if(/^[hetwcg][LR]$/.test(k)){const q=[].concat(b[k]);while(q.length<CH[k])q.push(BASE[k][q.length]);o[k]=q}}});
}
{ // NORDIC CURL ASSISTÉ
  const s='m',g=a=>[0,.105+.448*c_(a),.448*s_(a)],N_=(a,o={})=>({p:g(a),pr:[a],...o}),ch=(a,v)=>loc(g(a),a,v),pre=a=>({h:ch(a,[.17,.36,.27])});
  pret('nordic-curl-assiste',{sexe:s,lent:.7,objets:{coussin:{z:0},rouleaux:{y:.262,z:-.425},p1_harnais:{de:[0,2.05,-.98],r:[.185,.128],y:-.02,z:.032}},fort:['ischios'],aide:['mollets','fessiers','abdos','lombaires'],cam:{c:[0,1.05,-.02],h:2.5,l:2.35,az:70,el:8},T:[.5,1,.5,1],n:[[],[],[],[]],debut:2.8,
   etapes:[[0,'Départ','À genoux, chevilles bloquées, élastique autour de la poitrine.',0],[.6,'Descente','Penche-toi d’un seul bloc, hanches ouvertes.',2.0],[2.6,'Aide de l’élastique','Il se tend et te soutient en fin de descente.',3.3],[4.1,'Retour','Effleure le sol, puis remonte avec son aide.',5.0]]},()=>[[0,N_(0,{f:[.11,0,-.508,75,0,0],k:[0,-.4,1],...pre(0),e:[.6,-.8,-.2],t:[-.6,.7,0],c:.1,hd:[0]})],[.5,{}],
   [1.2,N_(12,pre(12))],[2.0,N_(29,pre(29))],[2.8,N_(46,pre(46))],[3.3,N_(57,{h:ch(57,[.2,.42,.34]),t:[-1,.2,0],hd:[-6]})],
   [3.65,N_(65,{h:[.24,.03,.98],e:[.8,.3,-1],t:[-1,0,0],w:[0,1,0,0,1],c:.02})],[4.0,N_(73,{h:[.24,.03,.98],hd:[-12]})],[4.2,N_(73.5)],
   [4.6,N_(64,{h:[.24,.03,.98]})],[4.95,N_(54,{h:ch(54,[.2,.42,.38]),e:[.7,-.6,-.4],t:[-.8,.4,0],w:[0,0,0,0,1],c:.1,hd:[0]})],[5.6,N_(37,pre(37))],[6.3,N_(16,pre(16))],[7.0,N_(0,pre(0))],[7.4,{}]]);
}
{ // NORDIC INVERSÉ
  const s='f',L=DIM.f.L1,g=a=>[0,.071+L*c_(a),-L*s_(a)];
  aller('nordic-inverse',{sexe:s,objets:{tapis:{w:.8,l:1.5,z:-.2}},fort:['quadriceps'],aide:['abdos','fléchisseurs'],cam:{c:[0,.6,-.08],h:1.55,l:1.85,az:66,el:9},T:[.5,2.4,.4,1.7],
   n:n4(['Départ','À genoux, dessus des pieds au sol, hanches ouvertes.'],['Descente','Penche-toi en arrière, genoux, hanches et épaules alignés.'],['Bas','Arrête avant de perdre l’alignement, fessiers serrés.'],['Remontée','Tends les genoux pour revenir, sans casser les hanches.'])},()=>u=>{const a=mix(0,43,u),w=c_(a);return deux(s,{p:g(a),pr:[-a],hd:[mix(0,16,u)],f:[.095,.068,-.612,150,0,0],k:[0,-1,.35]},{m:1,...tendu([.10,-.12,1],[-.1,1,.12],12),cl:.15,el:4,av:6})});
}
{ // SQUAT ESPAGNOL
  const s='m',D=DIM.m,az=.1-D.bz,ay=-D.by;
  aller('squat-espagnol',{sexe:s,objets:{p1_genou:{de:[0,.5,1.02],jambes:'LR',r:.066}},fort:['quadriceps'],aide:['fessiers'],cam:{c:[0,.88,.16],h:2.15,l:2.2,az:68,el:8},T:[.5,1.6,.5,1.3],
   n:n4(['Départ','Élastique derrière les genoux, recule jusqu’à bien le tendre.'],['Descente','Assieds-toi vers l’arrière, tibias verticaux.'],['Bas','Cuisses à l’horizontale, buste droit, pieds à plat.'],['Remontée','Pousse le sol, les tibias ne bougent pas.'])},()=>u=>{const a=mix(9,87,u),p=[0,ay+D.L2*.999+D.L1*c_(a),az-D.L1*s_(a)+.012];return deux(s,{p,pr:[mix(3,14,u)],hd:[mix(-2,-10,u)],f:[.135,0,.1,0,4,0],k:[.04,0,1]},{m:1,...tendu(sl([.14,-1,.12],[.06,-.06,1],u),sl([-.1,.1,1],[-.2,1,.06],u),mix(18,10,u)),cl:.2,el:mix(0,4,u),av:mix(0,8,u)})});
}
{ // DESCENTE DE MARCHE CONTRÔLÉE
  const s='f',D=DIM.f,h=.18,lg=D.L1+D.L2,fL=[.055,h,0,0,3,0];
  const B=(u,fR,kf=.965)=>{const a=mix(1,22,u);let y=1.0;const at=p=>{const o={p,pr:[a],hd:[mix(0,-12,u)],fL,kL:[.1,0,1],fR,kR:[-.06,.0,1]};return deux(s,o,{m:1,...tendu(sl([.16,-1,.08],[.10,-.12,1],u),sl([-.1,0,1],[-.2,1,.1],u),mix(20,12,u)),cl:.2,el:mix(0,3,u),av:mix(0,7,u)})};return{at}};
  const haut={fR:[-.10,h+.035,.10,-4,-3,0]};
  aller('descente-de-marche-controlee',{sexe:s,objets:{box:{w:.62,h,l:.44,z:-.13}},fort:['quadriceps'],aide:['fessiers','mollets'],cam:{c:[0,.93,.08],h:2.1,l:1.6,az:60,el:8},T:[.5,1.8,.25,1.3],
   n:n4(['Départ','Debout sur la box, tout le poids sur la jambe d’appui.'],['Descente','Plie le genou dans l’axe du pied, bassin de niveau.'],['Bas','Le talon effleure le sol, sans prendre appui.'],['Remontée','Pousse dans le pied d’appui pour te redresser.'])},()=>{
     const R1=[-.10,.044,.345,-12,-3,0],an=(D.by*-1),hy=q=>{const f=B(1,R1);let p=[0,.9,-.1];for(let i=0;i<10;i++){p=equil(s,f.at,.03,-.015,p);const H=calc(s,f.at(p)).p,A=H['foot.R'],P=H['upperleg01.R'];p=[p[0],p[1]+(A.y+Math.sqrt((.978*lg)**2-(A.z-P.z)**2-(A.x-P.x)**2)-P.y),p[2]]}return p},p1=hy(),y0=h+.908;
     return [0,.12,.25,.38,.5,.62,.75,.88,1].map(t=>{const u=t*t*(3-2*t),v=ss(0,.45,u),fR=[-.10,mix(haut.fR[1],R1[1],Math.pow(u,1.25)),mix(.10,R1[2],v),mix(-4,-12,u),-3,0],f=B(u,fR);let p=equil(s,f.at,mix(.035,.03,u),mix(-.02,-.015,u),[.02,mix(y0,p1[1],u),-.05]);return[t,f.at(p)]})});
}
{ // MONTÉE POLIQUIN
  const s='m',D=DIM.m,h=.15,P=18,zf=.10,wy=h+.012,X=.095,fL=[X,wy,zf,P,3,0],ank=chev(D,wy,zf,P),lg=D.L1+D.L2,pl=.33;
  aller('montee-poliquin',{sexe:s,objets:{box:{w:.30,h,l:.44,x:X+.01,z:.0},p1_cale:{x:X+.01,y:h,z0:-.19,z1:.135,h:.012+.29*Math.tan(P*D2R),w:.2}},fort:['quadriceps'],aide:['fessiers','mollets'],cam:{c:[0,1.03,.05],h:2.4,l:1.6,az:58,el:8},T:[.5,1.3,.4,1.8],
   n:n4(['Départ','Talon surélevé sur la cale, l’autre pied au sol à côté.'],['Montée','Pousse avec la jambe du haut, buste droit.'],['Haut','Tends le genou sans le claquer, hanche ouverte.'],['Descente','Laisse le genou avancer au-dessus des orteils, freine jusqu’au sol.'])},()=>u=>{
     const y0=.965,y1=ank[0]+lg*.992-.0,v=ss(.0,.35,u),fR=[-.135,mix(0,wy+.0,Math.pow(ss(.02,1,u),1)),mix(.03,.055,u),mix(0,16,Math.sin(Math.PI*Math.min(1,u*1.0)*.5)),-4,0];
     const o={p:[mix(-.005,X-.055,ss(0,.6,u)),mix(y0,y1,u),mix(-.015,ank[1]+.015,u)],pr:[mix(5,1,u)],hd:[mix(-3,0,u)],fL,kL:[.05,0,1],fR,kR:[-.05,0,1]};return deux(s,o,{m:1,...tendu([.17,-1,.06],[-.1,0,1],20),cl:.35})});
}
{ // EXTENSION TERMINALE DU GENOU
  const s='f';
  aller('extension-terminale-du-genou',{sexe:s,objets:{p1_genou:{de:[.095,.50,1.0],jambes:'L',r:.058}},fort:['quadriceps'],aide:['fessiers'],cam:{c:[.03,.86,.2],h:2.0,l:2.1,az:66,el:8},T:[.5,.9,.7,1.4],
   n:n4(['Départ','Élastique derrière le genou, talon décollé, genou fléchi.'],['Extension','Pousse le talon au sol et tends le genou.'],['Fin','Genou tendu, quadriceps bien serré.'],['Retour','Laisse le genou avancer lentement.'])},()=>u=>{const p=[-.012,mix(.908,.914,u),mix(-.03,-.024,u)];return deux(s,{p,pr:[1],hd:[0],fL:[.10,0,.10,mix(34,0,u),4,0],kL:[.03,0,1],fR:[-.10,0,.10,0,-6,0],kR:[-.1,0,1]},{m:1,...tendu([.17,-1,.06],[-.1,0,1],22),cl:.35})});
}
{ // MARCHE LATÉRALE À L'ÉLASTIQUE
  const s='m',S=.34,D=1.5,w=.15,y=.905,F=(x,h=0,P=0)=>[x,h,.1,P,0,0];let pi;
  const base=(p,r)=>{const o={p,pr:[20,0,r],hd:[-12,0,-r*.6],sp:[0,0,-r*.6]};return o};
  const pose=(x,yy,L,R,r=0)=>{const o={...base([x,yy,-.125],r),fL:L,fR:R,kL:[.03,0,1],kR:[-.03,0,1]};return deux(s,o,{u:[.32,-.9,.42],f:[-.42,.42,.80],th:[-.35,.85,-.2],cl:.6,el:0,av:6})};
  const cy=k=>{const d=k*S,q=(x,yy,l,lh,r,rh,ro,lp=0,rp=0)=>pose(d+x,yy,F(d+l,lh,lp),F(d+r,rh,rp),ro),t=k*D;return[[t,q(0,y,w,0,-w,0,0)],[t+.2,q(-.03,y,w+.03,.022,-w,0,1.5,8)],[t+.42,q(.05,y-.004,w+S*.62,.045,-w,0,1.5,2)],[t+.62,q(.15,y-.012,w+S,0,-w,0,0)],[t+.86,q(.245,y-.006,w+S,0,-w+.03,.022,-1.5,0,8)],[t+1.1,q(.32,y,w+S,0,-w+S*.62,.045,-1.5,0,2)],[t+1.32,q(S,y,w+S,0,-w+S,0,0)]]};
  const e={sexe:s,objets:{p1_boucle:{bas:.8,r:.058},p1_reperes:{pas:S,z:.06}},boucle:1,lent:.8,fort:['fessiers'],aide:['quadriceps'],cam:{c:[0,.82,0],h:1.95,l:1.7,az:22,el:9,suit:[0,.905,-.125],fs:[1,0,0]},T:[.5,1,.5,1],n:[[],[],[],[]],debut:.62,
   etapes:[[0,'Départ','Genoux légèrement fléchis, pieds parallèles, élastique déjà tendu.',0],[.2,'Pas','Écarte un pied sur le côté, sans basculer le buste.',.62],[.75,'Retour','Ramène l’autre pied lentement, contre l’élastique.',1.0],[1.3,'Écart gardé','Garde les pieds à largeur de bassin, puis repars.',1.4]]};
  ajoute('marche-laterale-a-l-elastique',{...e,k:[[0,{p:[0,y,-.125]}],[D,{}]],pre(o,t){pi??=piste([...cy(-1),...cy(0),...cy(1),...cy(2)]);const q=pi.at(t+D);
    // le temps de la piste interne commence à la première clé (un cycle avant)
    for(const k in CH)o[k]=q[k]}});
}
{ // CLAMSHELL
  const s='f',p=[.12,.157,0],b0={p,pr:[0,0,81],sp:[0,0,4],hd:[4,0,21]};
  aller('clamshell',{sexe:s,objets:{tapis:{w:1.9,l:1.05,x:.0,z:.14},p1_boucle:{haut:.17,r:.068}},fort:['fessiers'],aide:[],cam:{c:[.02,.27,.14],h:1.0,l:1.65,az:22,el:19},T:[.5,1.1,.6,1.5],
   n:n4(['Départ','Sur le côté, genoux pliés, pieds joints, élastique au-dessus des genoux.'],['Ouverture','Ouvre le genou du dessus, les pieds restent collés.'],['Haut','Arrête avant que le bassin ne bascule en arrière.'],['Descente','Referme lentement, l’élastique toujours tendu.'])},()=>{
     const R=couche(s,b0,'R',48,-42,.066,.056,4),L0=couche(s,b0,'L',48,-42,.180,.146,4);
     return u=>{const q=mix(3,46,u),H=L0.H,N=V(...L0.N),ax=N.clone().sub(H).normalize(),t=v=>v.clone().applyAxisAngle(ax,-q*D2R),A=t(L0.K.clone().sub(H)),K=H.clone().add(A),L=membre(s,b0,'L',A.toArray(),N.clone().sub(K).toArray(),4,[0,90,0],L0.N);
       const o={...b0,...R.o,...L.o};return un(s,o,{m:1,u:[.72,-.10,.80],f:[-.12,-.78,.65],th:[-1,-.0,.1],cl:.05,el:0,av:10},{...tendu([-.02,1,.05],[0,.1,1],12,[.1,0,-1]),cl:.1,el:26,av:8})}});
}
}
