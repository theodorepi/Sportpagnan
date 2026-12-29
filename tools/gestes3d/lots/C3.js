{ // ---------- LOT C3 : calisthénie, équilibres, tronc et jambes ----------
// Squelette sans image : mêmes calculs que le personnage, pour placer le corps à partir de ses appuis
const SK={},sk=s=>SK[s]??=(()=>{const q=Object.create(Perso.prototype);q.h={};for(const k of OS)q.h[k]=V(...C[s].h[k]);q.bones=OS.map(()=>({matrixWorld:{compose(){}}}));q.repos();return q})();
const calc=(s,o)=>{const q=sk(s),k=piste([[0,o],[1,o]]).K[0].o;q.pose(k);q.H=k.hL;q.W=k.wL;return q};
// centre de masse (segments pondérés)
const masse=q=>{const p=q.p,c=V();let W=0;const a=(k,w)=>{c.addScaledVector(p[k],w);W+=w},m=(i,j,w,t=.5)=>{a(i,w*(1-t));a(j,w*t)};m('root','spine02',26);m('spine03','spine01',17);a('head',8);for(const s of'LR'){const g=k=>k+'.'+s;m(g('upperleg01'),g('lowerleg01'),10,.43);m(g('lowerleg01'),g('foot'),4.5,.43);m(g('foot'),g('toe1-1'),1.5);m(g('upperarm01'),g('lowerarm01'),2.7);m(g('lowerarm01'),g('wrist'),1.6);a(g('finger3-1'),.6)}return c.divideScalar(W)};
const LB={};for(const s of'mf'){const q=sk(s).r.L;LB[s]=q.ua.length()+q.fa.length()}
// bras presque tendus sur un appui fixe : th = angle de la ligne main vers épaule (0 = épaule au-dessus, 180 = dessous, + vers l'avant)
const appui=(s,B,th,ext=.9955,p=[0,1,0])=>{for(let i=0;i<40;i++){const q=calc(s,B(p)),A=q.p['upperarm01.L'],W=V(...q.H).sub(q.r.L.grip.clone().lerp(q.r.L.palm,cl(q.W[1])).applyQuaternion(q.qmL)),dx=W.x-A.x,r=Math.sqrt(Math.max(.01,(ext*LB[s])**2-dx*dx)),y=W.y+r*c_(th)-A.y,z=W.z+r*s_(th)-A.z;p=[p[0],p[1]+y,p[2]+z];if(Math.hypot(y,z)<2e-4)break}return p};
// même chose, en cherchant l'angle qui met le centre de masse à la verticale de cz
const stable=(s,B,cz=0,th=0,ext=.9955,p0)=>{const F=t=>{const p=appui(s,B,t,ext,p0);return[masse(calc(s,B(p))).z-cz,p]};let a=th,[fa,p]=F(a),b=th+6;for(let i=0;i<8&&Math.abs(fa)>.001;i++){const[fb,q]=F(b);p=q;const n=b-fb*(b-a)/((fb-fa)||1e-6);a=b;fa=fb;b=Math.max(th-50,Math.min(th+50,n))}stable.th=a;return B(p)};
// place une articulation centrale à un endroit donné [y,z]
const cale=(s,B,os,[y,z],p=[0,1,0])=>{for(let i=0;i<4;i++){const v=calc(s,B(p)).p[os];p=[p[0],p[1]+y-v.y,p[2]+z-v.z]}return B(p)};
const kd=(a,x=.05)=>[x,s_(a),c_(a)];
// jambes dans le plan du corps : cuisse a (0 vers le bas, 90 devant, -180 en haut), genou k, pied pf
const J=(s,p,a,k=7,pf=0,x=.09)=>({f:jambe(DIM[s],p,x,a,k,pf),k:kd(a-k*.5)});
// une jambe dans le repère du bassin tourné (torsions, drapeau) ; ref évite les tours complets d'angle
const Jl=(s,p,pr,c,a,k=7,pf=0,ab=0,ref=[0,0,0])=>{const q=euler(...pr),D=DIM[s],g=c==='L'?1:-1,d=t=>V(0,-c_(t),s_(t)).applyAxisAngle(V(0,0,1),g*ab*D2R),an=V(g*sk(s).h['upperleg01.L'].x,0,0).addScaledVector(d(a),D.L1).addScaledVector(d(a-k),D.L2),ql=euler(0,0,g*ab).multiply(euler(-(a-k)+pf,0,0)),qf=q.clone().multiply(ql),b=an.applyQuaternion(q).add(V(...p)).add(sk(s).r[c].ball.clone().applyQuaternion(qf)),E=new THREE.Euler().setFromQuaternion(qf,'YXZ'),near=(v,r)=>{v/=D2R;while(v-r>180)v-=360;while(v-r<-180)v+=360;return v},m=a-k*.5,K=V(0,s_(m),c_(m)).applyAxisAngle(V(0,0,1),g*ab*D2R).applyQuaternion(q);return{['f'+c]:[b.x,b.y,b.z,near(E.x,ref[0]),near(E.y,ref[1]),near(E.z,ref[2])],['k'+c]:[K.x,K.y,K.z]}};
const PLAT=[0,1,0,0,1],GR=[0,1,.65,-.75,0];
// les poses se calculent seulement à l'ouverture du geste (f renvoie les clés, ou les positions d'un aller-retour)
const pret=(id,o,f)=>{ajoute(id,{...o,k:[[0,{}],[1,{}]]});Object.defineProperty(EX[EX.length-1],'k',{configurable:true,enumerable:true,get(){const v=f();Object.defineProperty(this,'k',{value:v,writable:true,configurable:true,enumerable:true});return v}})},aller=(id,o,f)=>pret(id,o,()=>cycle(f(),o.T));
// tenue avec respiration : deux étapes
const tenue=(id,o,f,{am=-.004,D=3.2}={})=>{pret(id,{T:[.5,1,.5,1],debut:1,...o,etapes:[[0,...o.n[0],.4],[D/2,...o.n[1],D/2+.4]]},()=>{const pose=f(),q=typeof am==='function'?am(pose):{...pose,p:[pose.p[0],pose.p[1]+am,pose.p[2]]};return[[0,pose],[D/2,q],[D,pose]]})};

{ // ÉQUILIBRE LIBRE
  const s='m',x=.225,B=(d,sp=5)=>p=>({p,pr:[180-sp*.5+d],sp:[sp],hd:[-24],h:[x,.035,0],e:[.7,0,-1],t:IN,w:PLAT,c:[.02],...J(s,p,-180-d+2,7,58,.07)});
  const at=(d,th)=>B(d)(appui(s,B(d),th));
  pret('equilibre-libre',{sexe:s,objets:{},fort:['épaules'],aide:['trapèzes','triceps','avant-bras','abdos'],cam:{c:[0,1.08,0],h:2.6,l:1.5,az:62,el:5},boucle:1,debut:1,n:[[],[],[],[]],
   etapes:[[0,'Alignement','Mains à largeur d’épaules, regard entre les mains, corps aligné.',.2],[1.8,'Équilibre','Pousse le sol et corrige avec les doigts.',2.4]]},()=>{stable(s,B(0),.03,0);const th0=stable.th;return[[0,at(0,th0)],[.9,{...at(-.9,th0-.9),c:[.05]}],[1.9,at(.8,th0+.8)],[2.8,{...at(-.4,th0-.4),c:[.04]}],[3.6,at(0,th0)]]});
}
{ // MONTÉE EN ÉQUILIBRE GROUPÉE
  const s='f',x=.18,b=(a,sp,hd)=>({pr:[a],sp:[sp],hd:[hd],h:[x,.03,0],e:[.7,0,-1],t:IN,w:PLAT,c:[.02]});
  const sol=(a,sp,th,P,y=0,z=-.33)=>{const B=p=>({p,...b(a,sp,-34),f:[.085,y,z,P,4,0],k:[.12,.5,1]});return B(appui(s,B,th))},air=(a,sp,th,fl,k,pf=40)=>{const B=p=>({p,...b(a,sp,-30),...J(s,p,fl-a,k,pf,.085),k:kd(fl-a-k*.5,.1)});return B(appui(s,B,th))};
  const haut=()=>stable(s,p=>({p,...b(174,18,-26),...J(s,p,-174+126,130,40,.085),k:kd(-48-65,.1)}),.03,3);
  pret('montee-en-equilibre-groupee',{sexe:s,objets:{},fort:['épaules','abdos'],aide:['trapèzes','triceps','avant-bras','quadriceps'],cam:{c:[0,.63,-.15],h:1.7,l:1.5,az:68,el:8},debut:2.2,n:[[],[],[],[]],lent:.8,
   etapes:[[0,'Départ','Mains à plat, bras tendus, épaules au-dessus des mains.',.1],[.6,'Impulsion','Petite poussée des deux pieds, les hanches montent.',1.03],[1.45,'Équilibre','Genoux ramenés vers la poitrine, hanches au-dessus des épaules.',2.2],[2.8,'Retour','Repose les pieds sans bruit et recommence.',3.4]]},()=>{const H=haut();return[[0,sol(102,16,4,38)],[.6,sol(98,18,8,26)],[.85,sol(112,20,12,56)],[1.03,air(122,22,13,130,80,44)],[1.3,air(146,24,11,128,126)],[1.75,H],[2.75,H],[3.15,air(146,24,11,128,126)],[3.4,air(122,22,13,130,80,44)],[3.6,sol(111,20,11,54)],[3.9,sol(99,18,6,30)],[4.3,sol(102,16,4,38)],[4.6,sol(102,16,4,38)]]});
}
{ // L-SIT, L-SIT GROUPÉ, V-SIT
  const y=.24,x=.25,par={parallettes:{x,y,z:0}},b=(a,sp,hd)=>({pr:[a],sp:[sp],hd:[hd],h:[x,y+.012,0],e:[.25,.1,-1],t:[0,0,1],w:GR,c:1,g:[-6,0]}),F={fort:['abdos','fléchisseurs'],aide:['quadriceps','triceps','épaules']};
  const N=(a,c)=>[['Position',a],['Maintien',c],[],[]];
  { const s='m',B=p=>({p,...b(-2,8,-4),...J(s,p,92,7,42,.075)}),q=()=>stable(s,B,0,-8);
    tenue('l-sit-au-sol',{sexe:s,objets:par,...F,cam:{c:[0,.68,.28],h:1.5,l:1.65,az:58,el:9},n:N('Bras tendus, épaules basses, jambes à l’horizontale.','Pousse dans les poignées, genoux tendus, respire court.')},q) }
  { const s='f',B=p=>({p,...b(-6,22,-6),...J(s,p,122,124,30,.075)}),q=()=>stable(s,B,0,-4);
    tenue('l-sit-groupe',{sexe:s,objets:par,...F,cam:{c:[0,.62,.12],h:1.4,l:1.2,az:58,el:9},n:N('Bras verrouillés, genoux ramenés vers la poitrine.','Épaules loin des oreilles, pieds décollés du sol.')},q) }
  { const s='m',B=p=>({p,...b(-30,24,6),...J(s,p,138,7,42,.075)}),q=()=>stable(s,B,0,-20);
    tenue('v-sit',{sexe:s,objets:par,...F,cam:{c:[0,.8,.1],h:1.7,l:1.6,az:62,el:8},n:N('Hanches en avant des mains, bras tendus derrière.','Jambes tendues, bien au-dessus de l’horizontale.')},q) }
}
{ // SUSPENSIONS : genoux, jambes, pieds à la barre
  const b=(x,a,sp,hd)=>({pr:[a],sp:[sp],hd:[hd],h:[x,2.42,0],e:[1,-.15,.45],t:IN,w:[0],c:1,g:[4,0]}),O={fixe:1},A=['avant-bras','dorsaux','obliques'],F=['abdos','fléchisseurs'];
  const S=(s,x,L)=>L.map(([u,a,sp,hd,h,k,pf=35])=>[u,stable(s,p=>({p,...b(x,a,sp,hd),...J(s,p,h,k,pf,.07)}),0,180,.9955,[0,1.3,0])]);
  aller('releve-de-genoux-suspendu',{sexe:'f',objets:O,fort:F,aide:A,cam:{c:[0,1.42,.05],h:2.45,l:1.7,az:62,el:3},T:[.5,1.1,.4,1.6],
   n:[['Départ','Suspendu, bras tendus, épaules actives.'],['Montée','Monte les genoux et enroule le bassin.'],['Haut','Genoux vers la poitrine, sans partir en arrière.'],['Descente','Freine le retour pour ne pas balancer.']]},
   ()=>S('f',.23,[[0,0,0,0,3,6],[.2,-4,4,2,24,38],[.42,-10,12,5,56,78],[.65,-18,22,8,88,104],[.84,-28,33,11,112,116],[1,-34,40,13,124,120]]));
  aller('releve-de-jambes-suspendu',{sexe:'m',objets:O,fort:F,aide:[...A,'quadriceps'],cam:{c:[0,1.38,.15],h:2.65,l:1.9,az:64,el:3},T:[.5,1.3,.35,1.9],
   n:[['Départ','Bras tendus, jambes serrées, corps immobile.'],['Montée','Monte les jambes tendues, sans élan.'],['Haut','Jambes à l’horizontale ou plus haut, bassin enroulé.'],['Descente','Freine la descente jusqu’en bas.']]},
   ()=>S('m',.27,[[0,0,0,0,5,7],[.25,-5,5,2,28,7],[.5,-11,12,4,54,7],[.75,-19,20,7,80,7],[1,-28,29,10,102,7]]));
}
{ // PIEDS À LA BARRE
  const s='f',x=.27,b=(a,sp,hd)=>({pr:[a],sp:[sp],hd:[hd],h:[x,2.42,0],e:[1,-.15,.45],t:IN,w:[0],c:1,g:[4,0]});
  const L=()=>[[0,0,0,0,5,7],[.18,-8,6,2,28,7],[.36,-20,15,5,60,7],[.54,-36,26,10,94,7],[.72,-52,36,16,130,7],[.87,-65,42,20,163,8],[1,-73,46,22,186,10]].map(([u,a,sp,hd,h,k])=>[u,stable(s,p=>({p,...b(a,sp,hd),...J(s,p,h,k,mix(35,48,u),.07)}),0,180,.9955,[0,1.3,0])]);
  aller('pieds-a-la-barre',{sexe:s,objets:{fixe:1},fort:['abdos','fléchisseurs'],aide:['dorsaux','avant-bras','obliques','quadriceps'],cam:{c:[0,1.48,.1],h:2.55,l:1.9,az:64,el:3},T:[.5,1.3,.3,1.8],
   n:[['Départ','Bras tendus, corps gainé, sans balancer.'],['Montée','Monte les jambes tendues en enroulant le bassin.'],['Contact','Les deux pieds touchent la barre entre les mains.'],['Descente','Freine jusqu’à la suspension complète.']]},L);
}
{ // ESSUIE-GLACES
  const s='m',x=.30,al=58,hy=2.42;
  const P=(tw)=>{const C0=euler(-al,0,0),qp=C0.clone().multiply(euler(0,tw,0)),E=new THREE.Euler().setFromQuaternion(qp,'YXZ'),pr=[E.x/D2R,E.y/D2R,E.z/D2R];
    const B=p=>({p,pr,sp:[0,-tw,0],hd:[22,0,0],h:[x,hy,0],e:[1,-.15,.45],t:IN,w:[0],c:1,g:[0,0],...Jl(s,p,pr,'L',116,8,40,-4,[-55,180,180]),...Jl(s,p,pr,'R',116,8,40,-4,[-55,180,180])});return B};
  const cles=()=>{const c0=stable(s,P(0),.0,180,.9955,[0,1.6,0]),A0=calc(s,c0).p['upperarm01.L'].clone();
  const at=tw=>{let p=[...c0.p];for(let i=0;i<14;i++){const q=calc(s,P(tw)(p)),m=q.p['upperarm01.L'].clone().add(q.p['upperarm01.R']).multiplyScalar(.5);p=[p[0]-m.x,p[1]+A0.y-m.y,p[2]+A0.z-m.z]}return P(tw)(p)};
  const k=[[0,c0],[.4,c0]];let t=.4;const vers=(g,d,n)=>{const m=8;for(let i=1;i<=m;i++){const u=i/m;k.push([t+d*u,at(62*(g[0]+(g[1]-g[0])*u*u*(3-2*u)))])}t+=d;if(n)k.push([t+=n,at(62*g[1])])};
  vers([0,1],1.3,.25);vers([1,-1],2.4,.25);vers([-1,0],1.3,.3);return k};
  pret('essuie-glaces',{sexe:s,objets:{fixe:1},fort:['obliques','abdos'],aide:['dorsaux','avant-bras','fléchisseurs','quadriceps'],cam:{c:[0,1.75,.05],h:2.3,l:2.3,az:34,el:4},debut:2,n:[[],[],[],[]],
   etapes:[[0,'Départ','Buste incliné vers l’arrière, jambes hautes devant la barre.',.2],[.5,'Rotation','Tourne le bassin, les jambes descendent d’un côté.',1.75],[2.1,'Passage','Repasse par le haut et va de l’autre côté, lentement.',3.15],[4.6,'Retour','Reviens au centre, bras tendus et buste stable.',5.3]]},cles);
}
{ // DRAGON FLAG
  const s='m',yb=.43,zb=-.34,b={hd:[0],h:[.155,.415,zb-.21],e:[.55,.9,.5],t:[0,.15,-1],w:[0,.5,-.6,-.8,0],c:.85};
  // la nuque reste posée sur le banc, le corps se déroule depuis le haut du dos
  const at=(up,k=7,h=0)=>{const a=-90-up,sp=up*.36,B=p=>({p,pr:[a],sp:[sp],...b,hd:[(up-sp)*.95+up*.32],...J(s,p,-a+h,k,42,.07)});return cale(s,B,'neck01',[yb+mix(.104,.064,up/62),zb-.05])};
  const banc={banc:{y:yb,l:1.2,z:0}},cam={c:[0,.95,.3],h:2.1,l:2.35,az:70,el:9},F={fort:['abdos'],aide:['obliques','dorsaux','fléchisseurs','fessiers','triceps']};
  aller('dragon-flag',{sexe:s,objets:banc,...F,cam,T:[.5,2.0,.3,1.5],
   n:[['Départ','Mains agrippées au banc derrière la tête, corps en appui sur le haut du dos.'],['Descente','Descends d’un bloc, de la poitrine aux pieds.'],['Bas','Arrête juste au-dessus du banc, hanches ouvertes.'],['Remontée','Remonte sans plier les hanches.']]},
   ()=>u=>at(mix(62,7,u)));
  const cles=()=>{const K=[[0,at(62)],[.6,at(62)]];for(let i=1;i<=8;i++)K.push([.6+5*i/8,at(mix(62,4,ss(-.12,1.08,i/8)/1))]);
  K.push([6.0,{...at(1,40,30)}],[6.45,at(2,100,78)],[6.95,at(16,116,104)],[7.5,at(42,100,82)],[8.0,at(60,45,36)],[8.45,at(62)],[8.8,at(62)]);return K};
  pret('dragon-flag-negatif',{sexe:'m',objets:banc,...F,cam,debut:3,n:[[],[],[],[]],
   etapes:[[0,'Départ','Corps droit au-dessus des épaules, mains agrippées au banc.',.3],[.6,'Descente freinée','Freine pendant 5 secondes, corps d’un seul bloc.',3],[4.8,'Bas','Garde les hanches ouvertes jusqu’au bout.',5.5],[5.75,'Retour','Plie les genoux pour remonter sans forcer, puis recommence.',7]]},cles);
}
{ // MARCHE EN ÉQUILIBRE : le sol défile, chaque main reste posée sur la même ligne du sol
  const s='m',T=1.8,A=.62,pas=.32*A,x=.21,vit=.32/T,N=20;
  const main=u=>{u=((u%1)+1)%1;if(u<=A)return[pas*(.5-u/A),0];const w=(u-A)/(1-A);return[pas*(-.5+w*w*(3-2*w)),.09*Math.sin(Math.PI*w)**1.5]};
  const B=(p,r,u)=>{const L=main(u),R=main(u+.5);return{p,pr:[176,0,r],sp:[6,0,0],hd:[-26],hL:[x,.033+L[1],L[0]],hR:[-x,.033+R[1],R[0]],e:[.8,0,-1],t:IN,w:PLAT,c:[.02],f:jambe(DIM[s],p,.07,-176,8,58),k:kd(-180)}};
  const cles=()=>{const k=[],h=stable(s,p=>B(p,0,.31),.035,0,.992).p[1];
  for(let i=0;i<=5*N;i++){const u=i/N,c=Math.cos(2*Math.PI*(u-.31));const p=[.055*c,h,.015],r=3.2*c,o=B(p,r,u);
    // les jambes suivent l'inclinaison du bassin
    k.push([u*T,{...o,...Jl(s,p,[176,0,r],'L',0,8,58,-2,[-60,180,180]),...Jl(s,p,[176,0,r],'R',0,8,58,-2,[-60,180,180])}])}
    return k};
  pret('marche-en-equilibre',{sexe:s,objets:{piste:1},vit,boucle:1,debut:.55,fort:['épaules'],aide:['trapèzes','triceps','avant-bras','abdos'],cam:{c:[0,1.08,0],h:2.6,l:1.6,az:58,el:6},n:[[],[],[],[]],
   etapes:[[0,'Transfert','Déplace le poids sur une main avant de lever l’autre.',.56],[4.5,'Petits pas','Avance de quelques centimètres, bras tendus, corps gainé.',5.96]]},cles);
}
{ // HOLLOW HOLD ET HOLLOW ROCKS
  const forme=(s,y,z=0,phi=0,R=.62)=>{const l=s==='m'?.628:.555,r=phi*D2R,cy=R+.012,cz=z,tour=v=>{const dy=v[1]-cy,dz=v[2]-cz;return[v[0],cy+dy*Math.cos(r)-dz*Math.sin(r)-(phi>0?.022:.008)*(phi/13)**2,cz+R*r+dy*Math.sin(r)+dz*Math.cos(r)]};
    const p0=[0,y,z],p=tour(p0),S=calc(s,{p:p0,pr:[-104],sp:[46],h:[.17,.5,-1.3]}).p['upperarm01.L'],H=[.15,S.y+l*s_(24),S.z-l*c_(24)],a=108;
    return{p,pr:[-104+phi],sp:[46],hd:[8],h:tour(H),e:[1,.5,0],t:[-.8,-.5,-.1],w:[0],c:[.08],...J(s,p,a-phi,7,55,.06)}};
  const O={tapis:{w:.8,l:2.2,z:0}},F={fort:['abdos'],aide:['fléchisseurs','obliques','quadriceps']};
  tenue('hollow-hold',{sexe:'f',objets:O,...F,cam:{c:[0,.22,-.06],h:.95,l:2.35,az:64,el:9},n:[['Position','Bas du dos collé au sol, bras tendus derrière la tête.'],['Maintien','Épaules et jambes décollées, respire sans relâcher le ventre.'],[],[]]},()=>forme('f',.108),{am:o=>({...o,sp:[47],hd:[7]})});
  const D=1.5;
  pret('hollow-rocks',{sexe:'m',objets:O,...F,boucle:1,debut:.38,lent:.8,cam:{c:[0,.28,0],h:1.15,l:2.45,az:66,el:9},n:[[],[],[],[]],
   etapes:[[0,'Vers l’avant','Le corps garde la même forme, bas du dos arrondi.',.375],[D/2,'Vers l’arrière','Bascule jusqu’aux épaules, sans plier les hanches ni donner d’élan avec les jambes.',D*.75]]},()=>Array.from({length:13},(_,i)=>[D*i/12,forme('m',.108,0,13*Math.sin(2*Math.PI*i/12))]));
}
{ // ARCH HOLD
  const s='m',p=[0,.165,0],a=97,sp=-36;
  tenue('arch-hold',{sexe:s,objets:{tapis:{w:.8,l:2.2,z:0}},fort:['lombaires','fessiers'],aide:['ischios','trapèzes','épaules'],cam:{c:[0,.24,.13],h:1.05,l:2.6,az:62,el:10},n:[['Position','À plat ventre, décolle la poitrine et les cuisses.'],['Maintien','Fessiers serrés, bras et jambes longs, regard vers le sol.'],[],[]]},
   ()=>{const S=calc(s,{p,pr:[a],sp:[sp],h:[.2,.5,1.2]}).p['upperarm01.L'];return{p,pr:[a],sp:[sp],hd:[-2],h:[.17,S.y+.62*s_(24),S.z+.62*c_(24)],e:[1,-.4,0],t:[-.5,.8,0],w:[0],c:[.08],...J(s,p,-103,7,55,.08)}},{am:o=>({...o,sp:[sp-1.5],hL:[o.h[0],o.h[1]+.012,o.h[2]-.004],hR:[-o.h[0],o.h[1]+.012,o.h[2]-.004]})});
}
{ // DRAPEAUX
  OBJ.c3_poteau=o=>{const g=new THREE.Group(),q=cyl(.02,o.h||2.4,ACIER,'y');q.position.set(o.x,(o.h||2.4)/2,0);g.add(q,mesh(new THREE.CylinderGeometry(.26,.28,.03,48),NOIR,o.x,.015,0),mesh(new THREE.CylinderGeometry(.045,.045,.05,32),NOIR,o.x,.05,0));return g};
  const d=.45,y0=1.25,px=.12,pr=[0,0,90],axeX=s=>px-SH[s][1]-d;
  const pose=(s,a,k,pf,ab,sp=0)=>{const xp=axeX(s),p=[px,y0,0],o={p,pr,sp:[sp],hd:[0,0,0],eL:[.3,.4,-1],eR:[.3,-.4,-1],tL:[0,1,0],tR:[0,1,0],w:[0],c:1,...Jl(s,p,pr,'L',a,k,pf,ab),...Jl(s,p,pr,'R',a,k,pf,ab)};let yL=.6,yR=.6,q;
    for(let i=0;i<14;i++){q=calc(s,{...o,hL:[xp,y0+yL,0],hR:[xp,y0-yR,0]});for(const c of'LR'){const A=q.p['upperarm01.'+c],W=V(xp,c==='L'?y0+yL:y0-yR,0).sub(q.r[c].grip.clone().applyQuaternion(q['qm'+c])),e=.9955*LB[s],v=Math.sqrt(Math.max(.01,e*e-(W.x-A.x)**2-(W.z-A.z)**2))-Math.abs(W.y-A.y);if(c==='L')yL+=v;else yR+=v}}
    return{...o,hL:[xp,y0+yL,0],hR:[xp,y0-yR,0]}};
  const F={fort:['obliques','épaules','dorsaux'],aide:['abdos','avant-bras','fessiers','triceps']};
  { const x=axeX('f'),q=()=>pose('f',112,122,30,-1,14);tenue('drapeau-groupe',{sexe:'f',objets:{c3_poteau:{x}},...F,cam:{c:[-.25,1.2,.1],h:2.6,l:1.7,az:18,el:26},n:[['Position','Main du haut qui tire, main du bas qui pousse, bras tendus.'],['Maintien','Genoux vers la poitrine, buste à l’horizontale.'],[],[]]},q,{am:o=>({...o,hd:[1,0,1]})}) }
  { const x=axeX('m'),q=()=>pose('m',0,7,55,-3);tenue('drapeau',{sexe:'m',objets:{c3_poteau:{x}},...F,cam:{c:[.12,1.2,0],h:2.6,l:2.4,az:18,el:3},n:[['Position','Bras verrouillés, la main du haut tire, celle du bas pousse.'],['Maintien','Corps droit à l’horizontale, fessiers et flancs serrés.'],[],[]]},q,{am:o=>({...o,hd:[1,0,1]})}) }
}
{ // JAMBES AU POIDS DU CORPS
  // déplace le bassin pour amener le centre de masse à la verticale de [x,z] (null = libre)
  const aplomb=(s,B,y,[cx,cz],p=[0,y,0])=>{for(let i=0;i<10;i++){const m=masse(calc(s,B(p)));p=[cx==null?p[0]:p[0]+(cx-m.x)*1.15,y,cz==null?p[2]:p[2]+(cz-m.z)*1.15]}return B(p)};
  // bras tendu dirigé par th (0 vers le bas, 90 devant, 180 en haut)
  const bras=(s,o,th,{c='LR',x=0,l=s==='m'?.632:.555,ec=.3}={})=>{let r={},H=Object.fromEntries([...c].map(k=>['h'+k,[(k==='L'?1:-1)*.2,o.p[1]+.45-l*c_(th),o.p[2]+.1+l*s_(th)]]));for(let i=0;i<3;i++){const q=calc(s,{...o,...H});r={};for(const k of c){const g=k==='L'?1:-1,A=q.p['upperarm01.'+k];r['h'+k]=[A.x+g*x,A.y-Math.sqrt(l*l-x*x)*c_(th),A.z+Math.sqrt(l*l-x*x)*s_(th)];r['e'+k]=[g*ec,-s_(th),-c_(th)];r['t'+k]=[-g*.1,s_(th),c_(th)];r['w'+k]=[0];H['h'+k]=r['h'+k];r['c'+k]=[.18]}}return r};
  const pas9=f=>Array.from({length:9},(_,i)=>{const u=i/8;return[u,f(u*u*(3-2*u))]});
  { // SQUAT
    const s='f',F=u=>{const B=p=>{const o={p,pr:[mix(1,33,u)],sp:[mix(0,4,u)],hd:[mix(0,-24,u)],f:[.17,0,.1,0,15,0],k:[.36,0,1]};return{...o,...bras(s,o,mix(6,86,ss(0,.85,u)))}};return aplomb(s,B,mix(.904,.365,u),[null,mix(.02,.035,u)])};
    aller('squat-au-poids-du-corps',{sexe:s,objets:{},fort:['quadriceps','fessiers'],aide:['ischios','abdos','lombaires'],cam:{c:[0,.84,.05],h:2.0,l:1.5,az:54,el:8},T:[.5,1.4,.3,1.1],
     n:[['Départ','Pieds à largeur d’épaules, buste droit.'],['Descente','Hanches et genoux plient ensemble, genoux dans l’axe des pieds.'],['Bas','Hanches plus basses que les genoux, talons au sol.'],['Remontée','Pousse le sol jusqu’à tendre les jambes.']]},()=>pas9(F)) }
  { // PISTOL SQUATS
    const n=(a,b)=>[['Départ',a],['Descente','Recule les hanches et descends lentement, talon au sol.'],['Bas',b],['Remontée','Pousse dans le talon, genou dans l’axe du pied.']];
    const jl=(s,p,u)=>{const q=J(s,p,mix(29,91,ss(0,.75,u)),mix(12,7,u),mix(8,0,u),-.075);return{fL:[.055,0,.1,0,5,0],kL:[.08,0,1],fR:q.f,kR:[-.05,q.k[1],q.k[2]]}};
    { const s='m',F=u=>{const B=p=>{const o={p,pr:[mix(1,38,u)],sp:[mix(0,20,u)],hd:[mix(0,-30,u)],...jl(s,p,u)};return{...o,...bras(s,o,mix(14,88,ss(0,.6,u)))}};return aplomb(s,B,mix(.978,.35,u),[.045,mix(.03,.045,u)])};
      aller('pistol-squat',{sexe:s,objets:{},fort:['quadriceps','fessiers'],aide:['ischios','fléchisseurs','abdos','mollets'],cam:{c:[0,.86,.2],h:2.05,l:1.8,az:60,el:8},T:[.5,1.8,.3,1.4],n:n('Debout sur une jambe, l’autre tendue devant toi.','Cuisse contre le mollet, jambe libre tendue sans toucher le sol.')},()=>pas9(F)) }
    { const s='f',ya=2.75,za=.42,l=1.70,F=u=>{const z=mix(.30,.475,u),h=[.2,ya-Math.sqrt(l*l-(z-za)**2-.05**2),z],B=p=>({p,pr:[mix(-1,20,u)],sp:[mix(0,14,u)],hd:[mix(0,-14,u)],...jl(s,p,u),h,e:[.55,-1,mix(-.6,-.1,u)],t:IN,w:[0],c:1});return aplomb(s,B,mix(.89,.335,u),[.045,mix(.01,-.045,u)])};
      aller('pistol-squat-assiste',{sexe:s,objets:{anneaux:{y:ya,x:.25,z:za}},fort:['quadriceps','fessiers'],aide:['ischios','fléchisseurs','dorsaux','biceps'],cam:{c:[0,1.32,.2],h:3.0,l:2.0,az:34,el:4},T:[.5,1.8,.3,1.4],n:n('Tiens les anneaux sans tirer, une jambe tendue devant toi.','Garde le talon au sol, les mains servent surtout à l’équilibre.')},()=>pas9(F)) }
  }
  { // SHRIMP SQUAT
    const s='f',D=DIM[s],F=u=>{const a=mix(-6,-17,u),k=mix(145,153,u),pf=mix(58,66,u);
      const B=p=>{const r=jambe(D,p,-.085,a,k,pf),P=r[3],an=[r[1]-(D.by*c_(P)-D.bz*s_(P)),r[2]-(D.by*s_(P)+D.bz*c_(P))],m=[mix(an[0],r[1],.62),mix(an[1],r[2],.62)];
        const o={p,pr:[mix(3,31,u)],sp:[mix(0,6,u)],hd:[mix(0,-26,u)],fL:[.05,0,.1,0,4,0],kL:[.08,0,1],fR:r,kR:[-.05,s_(a-k*.5),c_(a-k*.5)],hR:[-.10,m[0]+.062*c_(P),m[1]+.062*s_(P)],eR:[-1,.1,-.2],tR:[1,0,0],wR:[0],cR:[.7]};return{...o,...bras(s,o,mix(20,84,ss(0,.6,u)),{c:'L'})}};return aplomb(s,B,mix(.894,.445,u),[.04,mix(.02,.03,u)])};
    aller('shrimp-squat',{sexe:s,objets:{},fort:['quadriceps','fessiers'],aide:['ischios','abdos','mollets'],cam:{c:[0,.82,-.05],h:2.0,l:1.7,az:62,el:8},T:[.5,1.7,.3,1.4],
     n:[['Départ','Debout sur une jambe, l’autre pied tenu derrière toi.'],['Descente','Penche le buste et descends le genou arrière vers le sol.'],['Bas','Le genou effleure le sol derrière le talon d’appui.'],['Remontée','Pousse le sol sans rebond, talon au sol.']]},()=>pas9(F));
  }
  { // SQUAT COSAQUE
    const s='m',D=DIM[s],W=.62,F=u=>{const v=ss(.25,1,u),P=-66*v,Y=mix(-18,-52,v),R=euler(P,Y,0),tal=V(0,0,-.216).applyQuaternion(euler(0,-18,0)).add(V(-W,0,.1)),b=V(0,0,.216).applyQuaternion(R).add(tal),y=mix(.845,.365,u);
      const B=p=>{const o={p,pr:[mix(2,30,u),mix(0,8,u),0],sp:[mix(0,8,u)],hd:[mix(0,-26,u)],fL:[W,0,.1,0,26,0],kL:[mix(.7,.62,u),0,1],fR:[b.x,b.y+.004*v,b.z,P,Y,0],kR:[-.1,mix(.05,1,v),mix(1,.55,v)]};return{...o,...bras(s,o,mix(10,80,ss(0,.7,u)),{x:-.1,l:.6})}};
      // jambe droite tendue : le bassin glisse vers la gauche juste assez
      const an=V(0,-D.by,-D.bz).applyQuaternion(R).add(b);let x=0,o;for(let i=0;i<8;i++){o=aplomb(s,B,y,[null,mix(.02,.0,u)],[x,y,0]);const H=calc(s,o).p['upperleg01.R'],d=Math.sqrt(Math.max(.01,(.996*.9142)**2-(H.y-an.y)**2-(H.z-an.z)**2));x+=(an.x+d-H.x)*ss(0,.12,u)}
      return aplomb(s,B,y,[null,mix(.02,.0,u)],[x,y,0])};
    aller('squat-cosaque',{sexe:s,objets:{},fort:['quadriceps','fessiers'],aide:['adducteurs','ischios','abdos'],cam:{c:[0,.78,0],h:1.95,l:2.1,az:26,el:9},T:[.5,1.7,.3,1.4],
     n:[['Départ','Pieds très écartés, buste droit.'],['Descente','Assieds-toi sur un côté, talon au sol.'],['Bas','L’autre jambe reste tendue, pointe de pied vers le haut.'],['Remontée','Pousse dans la jambe pliée pour revenir au centre.']]},()=>pas9(F));
  }
  { // SISSY SQUAT
    const s='m',D=DIM[s],F=u=>{const P=mix(0,54,ss(0,.8,u)),[ay,az]=chev(D,0,.1,P),th=mix(1,60,u);
      const G=ph=>{const p=[0,ay+D.L2*c_(th)+D.L1*c_(ph),az+D.L2*s_(th)-D.L1*s_(ph)],o={p,pr:[-ph],sp:[0],hd:[mix(0,24,u)],f:[.1,0,.1,P,4,0],k:[.05,-.4*u,1]};return{...o,...bras(s,o,mix(6,72,ss(0,.7,u)))}};
      const cz=mix(.03,.10,ss(0,.6,u));let a=mix(1,45,u),b=a+4,fa=masse(calc(s,G(a))).z-cz;for(let i=0;i<8;i++){const fb=masse(calc(s,G(b))).z-cz;if(Math.abs(fb)<5e-4)break;const n=b-fb*(b-a)/((fb-fa)||1e-6);a=b;fa=fb;b=n}return G(b)};
    aller('sissy-squat',{sexe:s,objets:{},fort:['quadriceps'],aide:['abdos','mollets','fléchisseurs'],cam:{c:[0,.86,.05],h:2.05,l:1.7,az:72,el:7},T:[.5,1.8,.3,1.4],
     n:[['Départ','Debout, pieds à largeur de hanches, hanches ouvertes.'],['Descente','Genoux vers l’avant, talons décollés, le buste recule en bloc.'],['Bas','Épaules, hanches et genoux restent alignés.'],['Remontée','Pousse sur l’avant des pieds sans casser les hanches.']]},()=>pas9(F));
  }
  { // CHAISE AU MUR
    const s='f',D=DIM[s],zw=-.32,p=[0,D.L2-D.by,zw+.105],o={p,pr:[-1],sp:[0],hd:[0],f:[.12,0,p[2]+D.L1+D.bz+.0,0,5,0],k:[.06,1,1]};
    tenue('chaise-au-mur',{sexe:s,objets:{mur:{z:zw}},fort:['quadriceps'],aide:['fessiers','mollets'],cam:{c:[0,.72,.05],h:1.75,l:1.6,az:58,el:8},n:[['Position','Dos plaqué au mur, cuisses à l’horizontale.'],['Maintien','Tibias verticaux, pieds à plat, respire régulièrement.'],[],[]]},
     ()=>{const A=calc(s,o).p['upperarm01.L'];return{...o,h:[A.x+.085,A.y-.535,zw+.10],e:[.5,-.1,-.3],t:[-.3,0,1],w:[0],c:[.2]}},{am:o=>({...o,sp:[-1],hd:[1]})});
  }
  { // PONT FESSIER
    const s='m',D=DIM[s],Z=-.38,F=u=>{const a=mix(-93,-119,u),B=p=>({p,pr:[a],sp:[mix(2,-2,u)],hd:[mix(2,27,u)],f:[.15,.012,.60,0,8,0],k:[.22,1,.5],h:[.33,.05,Z+.59],e:[1,.25,0],t:IN,w:PLAT,c:[.02]});return cale(s,B,'neck01',[mix(.13,.112,u),Z-.1])};
    aller('pont-fessier',{sexe:s,objets:{tapis:{w:.85,l:2.0,z:-.05}},fort:['fessiers'],aide:['ischios','lombaires'],cam:{c:[0,.28,.0],h:1.0,l:1.85,az:66,el:11},T:[.5,1.0,.6,1.3],
     n:[['Départ','Sur le dos, genoux pliés, pieds à plat.'],['Montée','Pousse dans les talons et monte les hanches.'],['Haut','Fessiers serrés, épaules, hanches et genoux alignés.'],['Descente','Redescends lentement, vertèbre après vertèbre.']]},()=>pas9(F));
  }
}
{ // BURPEES
  const s='m',D=DIM[s],Hz=.42,HX=.27,y0=.035,sol={h:[HX,y0,Hz],t:IN,w:PLAT,c:[.02]};
  const t0=4.0,v=1.75,g=9.81,TV=2*v/g,yv=1.084;
  const cles=()=>{
  // planche et pompe : le corps tourne autour de l'avant des pieds, mains au même endroit que dans l'accroupi
  const pl0=(a,bz)=>{const P=84-a,[ay,az]=chev(D,.02,bz,P);return{p:[0,ay+.91*s_(a),az+.91*c_(a)],pr:[90-a],P}},zS=calc(s,{p:pl0(19.1,0).p,pr:pl0(19.1,0).pr,h:[HX,y0,1.3]}).p['upperarm01.L'].z,Bz=Hz-zS+.02;
  const pl=(a,o={})=>{const q=pl0(a,Bz);return{p:q.p,pr:q.pr,sp:[0],hd:[-12],f:[.13,.02,Bz,q.P,0,0],k:[0,-1,.02],e:[.85,.4,-1],...sol,...o}};
  const acc=(th,a,P,z,y=0,sp=22)=>{const B=p=>({p,pr:[a],sp:[sp],hd:[-34],f:[.15,y,z,P,8,0],k:[.45,.25,1],e:[.8,.2,-1],...sol});return B(appui(s,B,th,.99))};
  const deb_=(p,a,th,o={})=>{const q={p,pr:[a],sp:[0],hd:[-a*.6],f:[.15,0,.1,0,8,0],k:[.3,0,1],...o};return{...q,...bras(s,q,th)}};
  const bras=(s,o,th,l=.625)=>{let H=[.25,o.p[1]+.45-l*c_(th),o.p[2]+l*s_(th)];for(let i=0;i<3;i++){const A=calc(s,{...o,h:H}).p['upperarm01.L'];H=[A.x+.05,A.y-l*c_(th),A.z+l*s_(th)]}return{h:H,e:[.4,-s_(th),-c_(th)],t:[-.15,s_(th),c_(th)],w:[0],c:[.15]}};
  // saut : bassin en chute libre entre l'envol et la réception
  const vol=t=>{const p=[0,yv+v*t-g*t*t/2,.03];const q={p,pr:[0],sp:[-3],hd:[-6],...J(s,p,0,10,56,.13)};return{...q,...bras(s,q,mix(166,172,t/TV))}};
  // mains à plat juste au-dessus du sol, entre deux positions
  const entre=(A,B,u)=>{const o={};for(const c of['p','pr','sp','hd','f','k'])o[c]=mx(A[c],B[c],u);const S=calc(s,{...o,h:[HX,.12,Hz]}).p['upperarm01.L'],r=.60,y=S.y-.115,dz=Hz-S.z,l=Math.hypot(y,dz,HX-S.x),q=Math.min(1,r/l);return{...o,h:[HX,S.y-y*q,S.z+dz*q],e:[.7,.1,-1],t:[-1,.1,.25],w:[0,.85,0,-.25,1],c:[.06]}};
  const A1=deb_([0,.56,-.13],62,40,{sp:[14],hd:[-34],f:[.15,0,.1,8,8,0]}),A2=acc(-8,72,30,.1),R1=acc(-8,72,24,.1),R2=deb_([0,.60,-.12],56,30,{sp:[12],hd:[-30],f:[.15,0,.1,4,8,0]});
  const k=[[0,deb_([0,.99,.02],2,6)],[.3,deb_([0,.80,-.09],30,24)],[.5,A1],[.7,entre(A1,A2,.75)],[.84,A2],
    [.97,acc(-3,76,40,.1)],
    [1.08,acc(1,84,52,-.18,.07,16)],[1.2,acc(1,84,58,-.62,.09,8)],[1.34,pl(18.2)],[1.5,pl(19.1)],
    [2.0,pl(4.2)],[2.12,pl(4.2)],[2.55,pl(19.1)],[2.68,pl(19.1)],
    [2.81,acc(1,84,58,-.62,.09,8)],[2.94,acc(1,84,52,-.18,.07,16)],[3.08,acc(-3,76,34,.1)],[3.2,R1],[3.31,entre(R1,R2,.3)],[3.5,R2],[3.78,deb_([0,.86,-.03],18,100)]];
  k.push([t0,vol(0)]);for(let i=1;i<=6;i++)k.push([t0+TV*i/6,vol(TV*i/6)]);
  const t1=t0+TV;k.push([t1+.19,deb_([0,.87,-.045],15,132,{f:[.15,0,.1,4,8,0]})],[t1+.38,deb_([0,.88,-.045],13,88)],[t1+.58,deb_([0,.94,-.01],7,44)],[t1+.85,deb_([0,.99,.02],2,6)],[t1+1.15,deb_([0,.99,.02],2,6)]);return k};
  pret('burpees',{sexe:s,objets:{},lent:.6,fort:['pectoraux','quadriceps'],aide:['triceps','épaules','fessiers','abdos','mollets'],cam:{c:[0,1.14,-.1],h:2.95,l:2.5,az:66,el:7},debut:1.4,n:[[],[],[],[]],
   etapes:[[0,'Accroupi','Plie les jambes et pose les mains devant les pieds.',.9],[.98,'Planche et pompe','Jette les pieds derrière, corps gainé, et descends la poitrine près du sol.',2.05],[2.7,'Retour des pieds','Ramène les deux pieds près des mains d’un petit saut.',3.08],[3.4,'Saut','Redresse-toi et saute bras en l’air, réception souple.',t0+TV/2]]},cles);
}
}
