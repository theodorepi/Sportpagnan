// ---------- LOT E2 : corde, sprints, appuis, lancers, haltérophilie ----------
{
const enchaine=(id,o)=>ajoute(id,{T:[.5,1,.5,1],n:[[],[],[],[]],...o});
// courbe lissée sans dépassement : K = [[t, nombre ou liste]…], pentes de départ et d'arrivée facultatives
const voie=(K,d0=null,d1=null)=>{const S=typeof K[0][1]==='number',V_=K.map(k=>S?[k[1]]:k[1]),T=K.map(k=>k[0]),n=K.length,m=V_[0].length,G=V_.map((v,i)=>v.map((x,j)=>{
    if(i===0)return d0?d0[j]:0;if(i===n-1)return d1?d1[j]:0;const h0=T[i]-T[i-1],h1=T[i+1]-T[i],a=(x-V_[i-1][j])/h0,b=(V_[i+1][j]-x)/h1;return a*b<=0?0:3*(h0+h1)/((2*h1+h0)/a+(h1+2*h0)/b)}));
  return t=>{t=cl(t,T[0],T[n-1]);let i=0;while(i<n-2&&t>=T[i+1])i++;const h=T[i+1]-T[i],u=(t-T[i])/h,u2=u*u,u3=u2*u,r=V_[i].map((v,j)=>(2*u3-3*u2+1)*v+(u3-2*u2+u)*h*G[i][j]+(3*u2-2*u3)*V_[i+1][j]+(u3-u2)*h*G[i+1][j]);return S?r[0]:r}};
const fn=v=>typeof v==='function'?v:()=>v;
// repères au sol qui défilent sous le corps : B[0], B[1] = distance parcourue. lignes en travers, tirets sur les côtés, plots
OBJ.e2_sol=o=>{const g=new THREE.Group(),lat=o.axe==='x',P=(a,b)=>lat?[b,.003,a]:[a,.003,b],plan=(w,l,a,b,m)=>{const q=mesh(new THREE.PlaneGeometry(lat?l:w,lat?w:l),m);q.position.set(...P(a,b));q.rotation.x=-Math.PI/2;q.castShadow=false;g.add(q);return q},F=[];
  if(o.tirets)for(let b=o.de;b<=o.a;b+=o.tirets)for(const s of[-1,1]){const m=BLANC.clone();m.transparent=true;F.push([plan(.045,o.tirets*.5,s*(o.w||.55),b,m),b,m])}
  for(const b of o.lignes||[]){plan((o.w||.55)*2+.3,.06,0,b,BLEU);if(!o.sansplot)for(const s of[-1,1]){const c=tour([[0,0],[.09,0],[.09,.012],[.06,.016],[.018,.17],[0,.175]],BLEU,28);const q=P(s*((o.w||.55)+.24),b);c.position.set(q[0],0,q[2]);g.add(c)}}
  g.userData.maj=(p,q)=>{const x=o.per?q.B[0]%o.per:q.B[0],z=o.per?q.B[1]%o.per:q.B[1];g.position.set(-x,0,-z);for(const[a,b,m]of F){const d=Math.abs(b-(lat?x:z));m.opacity=.8*(1-ss(1.6,3.6,d));a.visible=m.opacity>.02}};return g};
// lampe de signal : s'allume entre deux instants (B[2] = 1 allumée)
OBJ.e2_signal=o=>{const g=new THREE.Group(),m=BLEU.clone(),b=mesh(new THREE.SphereGeometry(.085,32,20),m);b.position.y=.16;const c=tour([[0,0],[.13,0],[.13,.03],[.09,.05],[.075,.12],[0,.12]],NOIR,40);g.add(b,c);g.userData.maj=(p,q)=>{g.position.set(o.x-q.B[0],0,o.z-q.B[1]);const v=q.B[2];m.color.set(PAL.objet).lerp(new THREE.Color(PAL.chaud),v);m.emissive.set(PAL.chaud);m.emissiveIntensity=v*.9;b.scale.setScalar(1+.12*v)};return g};

// ----- Appuis posés au sol et jambes libres : chaque pied a une liste d'appuis [t0, t1, x, z, cap, réglages] -----
const EPX={m:.165,f:.15};
const course=o=>{const s=o.s,D=DIM[s],Lm=D.L1+D.L2,X=fn(o.X||0),Z=fn(o.Z||0),Y=fn(o.Y),psi=fn(o.psi||0),lean=fn(o.lean),R2=(t,x,z)=>{const c=c_(psi(t)),q=s_(psi(t));return[x*c+z*q,-x*q+z*c]};
  const chv=(P)=>[-D.by*c_(P)+D.bz*s_(P),D.by*s_(P)+D.bz*c_(P)]; // cheville au-dessus et derrière l'avant-pied
  // angles de la jambe pour un appui f à l'instant t, dans le repère du bassin
  const ang=(sg,t,f)=>{const[h,b]=chv(f[3]),wx=f[0]-b*s_(f[4])-X(t),wz=f[2]-b*c_(f[4])-Z(t),q=psi(t),x=wx*c_(q)-wz*s_(q)-sg*D.hx,z=wx*s_(q)+wz*c_(q),y=f[1]+h-Y(t),r=Math.hypot(x,y,z);const R=Math.min(r,Lm*.9995),k=Math.acos(cl((R*R-D.L1*D.L1-D.L2*D.L2)/(2*D.L1*D.L2),-1,1))/D2R,th=Math.atan2(z,-y)/D2R,be=Math.acos(cl((D.L1*D.L1+R*R-D.L2*D.L2)/(2*D.L1*R),-1,1))/D2R;return{r,k,th,a:th+be,x}};
  const appui=(sg,c,t)=>{const op=c[5]||{},u=cl((t-c[0])/(c[1]-c[0])),P0=op.P0??8,P1=op.P1??58,base=op.pose?P0*(1-ss(0,op.pose,t-c[0])):P0+(P1-P0)*Math.pow(u,op.n??2.6);const f=[c[2],op.y||0,c[3],base,c[4]+(op.pv||0)*ss(op.pv0??.2,1,u),0];
    const lim=op.lim??.982;if(ang(sg,t,f).r>Lm*lim){let lo=base,hi=88;for(let i=0;i<18;i++){const m=(lo+hi)/2;f[3]=m;ang(sg,t,f).r>Lm*lim?lo=m:hi=m}f[3]=hi}if(op.y)f[1]=op.y+.088*Math.max(0,s_(f[3]));return f};
  const memo=new Map();
  const vol=(sd,i)=>{const key=sd+i;if(memo.has(key))return memo.get(key);const sg=sd==='L'?1:-1,A=o.pas[sd][i],B=o.pas[sd][i+1],T0=A[1],T1=B[0],d=T1-T0,e=.004,op=B[5]||{};
    const st=(c,t)=>{const f=appui(sg,c,t),g=ang(sg,t,f);return[g.a,g.k,f[3]+g.a-g.k]};const p0=st(A,T0),p0b=st(A,T0-e),p1=st(B,T1),p1b=st(B,T1+e),m0=p0.map((v,j)=>cl((v-p0b[j])/e,-900,900)*d),m1=p1.map((v,j)=>cl((p1b[j]-v)/e,-900,900)*d);
    m0[2]=cl(m0[2],-60,60);m1[2]=cl(m1[2],-60,60);const PA=op.A??70,PK=op.K??112,W=(x,y,q)=>x+(y-x)*q;
    const f=voie(op.cles?[[0,p0],...op.cles,[1,p1]]:[[0,p0],[.147,[W(p0[0],PA,.08),W(p0[1],PK,.56),W(p0[2],2,.35)]],[.307,[W(p0[0],PA,.40),PK,4]],[.493,[W(p0[0],PA,.79),W(p0[1],PK,.92),-4]],[.667,[PA,W(p1[1],PK,.71),-6]],[.813,[W(p1[0],PA,.71),W(p1[1],PK,.33),W(p1[2],-6,.5)]],[.933,[W(p1[0],PA,.22),W(p1[1],PK,.05),W(p1[2],-6,.1)]],[1,p1]],m0,m1);
    const x0=ang(sg,T0,appui(sg,A,T0)).x,x1=ang(sg,T1,appui(sg,B,T1)).x,r={T0,d,f,x0,x1,y0:appui(sg,A,T0)[1],y1:appui(sg,B,T1)[1],c0:A[4]+(A[5]?.pv||0),c1:B[4],h:op.h??.035,ec:op.ec||0};memo.set(key,r);return r};
  const pied_=(sd,t)=>{const L=o.pas[sd],sg=sd==='L'?1:-1;let i=0;while(i<L.length-1&&t>=L[i+1][0])i++;const c=L[i];if(t<=c[1]||i===L.length-1){const f=appui(sg,c,t),g=ang(sg,t,f);return{f,a:g.a,th:g.th}}
    const v=vol(sd,i),u=(t-v.T0)/v.d,[a,k,pf]=v.f(u),q=ss(.05,.95,u),cap=mix(v.c0,v.c1,q),dx=mix(v.x0,v.x1,q)+sg*v.ec*s_(180*u),r=Math.sqrt(D.L1**2+D.L2**2+2*D.L1*D.L2*c_(k)),be=Math.acos(cl((D.L1**2+r*r-D.L2**2)/(2*D.L1*r),-1,1))/D2R,th=a-be,rp=Math.sqrt(Math.max(.01,r*r-dx*dx)),P=pf-a+k,[h,b]=chv(P);
    const[ex,ez]=R2(t,sg*D.hx+dx,rp*s_(th));let y=Y(t)-rp*c_(th)-h;const m=mix(v.y0,v.y1,ss(.2,.75,u))+v.h*ss(0,.16,u)*ss(1,.84,u),w=.012;if((y-m)/w<30)y=m+w*Math.log(1+Math.exp(Math.max((y-m)/w,-30)));const y00=v.y0,y11=v.y1;y=mix(y00,mix(y,y11,ss(.93,1,u)),ss(0,.05,u));
    return{f:[X(t)+ex+b*s_(cap),y,Z(t)+ez+b*c_(cap),P,cap,0],a,th}};
  const pre=(q,t)=>{const al=lean(t),ps=psi(t),px=X(t),pz=Z(t),L=pied_('L',t),R=pied_('R',t),am=fn(o.gain??1)(t),lead=cl((L.a-R.a)/85,-1.15,1.15)*am,ox=o.off?o.off[0](t):0,oz=o.off?o.off[1](t):0,sp=o.sp?o.sp(t):[2,0,0],bs=o.bras?.w?fn(o.bras.w)(t):0,ro=o.roulis?fn(o.roulis)(t):0;
    q.p=[px-ox,Y(t),pz-oz];const lac=o.lacet?fn(o.lacet)(t):0;q.pr=[al,ps-9*lead+lac,ro];q.sp=[sp[0],17*lead+sp[1],sp[2]];q.hd=o.hd?o.hd(t,lead):[-.62*al-2,-8*lead,0];
    for(const[S,sg,F,l]of[['L',1,L,-lead],['R',-1,R,lead]]){q['f'+S]=[F.f[0]-ox,F.f[1],F.f[2]-oz,F.f[3],F.f[4],0];const dy=cl(F.f[4]-ps,-70,70);{const kl=[s_(dy)+sg*.02,s_(F.th)*c_(dy),c_(F.th)*c_(dy)],w=R2(t,kl[0],kl[2]);q['k'+S]=[w[0],kl[1],w[1]]}
      const[L1,L2]=BR[s],sh=loc([0,0,0],al,[sg*EPX[s],SH[s][1],0]),k=s==='m'?1.06:1,a=-6+50*l-al*.55,c=92-10*l,b=a+c;let H=[sg*(EPX[s]+(s==='m'?.082:.06)-(s==='m'?.107:.085)*ss(-.2,1,l)),sh[1]-L1*c_(a)-L2*.94*c_(b),sh[2]-sg*EPX[s]*s_(8*lead)+L1*s_(a)+L2*.94*s_(b)],E=[sg*.35,-c_(a),s_(a)],T=[-sg*.2,c_(b-90),-s_(b-90)];
      if(bs>0){const B=fn(o.bras[S])(t),h=loc([0,0,0],al,B.h),e=loc([0,0,0],al,B.e),u=loc([0,0,0],al,B.t);H=mx(H,h,bs);H[0]+=sg*.055*s_(180*bs);E=mx(E,e,bs);T=mx(T,u,bs)}
      if(o.large)H[0]+=sg*o.large(t);
      const v=(w,p)=>{const r=R2(t,w[0],w[2]);return p?[px-ox+r[0],Y(t)+w[1],pz-oz+r[1]]:[r[0],w[1],r[1]]};q['h'+S]=v(H,1);q['e'+S]=v(E);q['t'+S]=v(T)}
    q.B=[ox,oz,o.sig?o.sig(t):0,0,0,0];o.fin?.(q,t)};
  return{k:[[0,{c:.4,w:[0]}],[o.D,{}]],pre:(q,t)=>pre(q,o.boucle?((t%o.D)+o.D)%o.D:Math.min(t,o.D))}};

// ----- Sprints depuis l'arrêt -----
// T0 = départ, dist = ligne à franchir, G/Dr = pieds de départ [x,z,cap,talon], y0/z0/a0 = bassin et buste de départ
const sprint=o=>{const f=o.s==='f',q=f?.905:1,Vm=o.Vm,ta=1.1,Zc=t=>t<=0?0:Vm*(t-ta*(1-Math.exp(-t/ta))),T0=o.T0,Z=t=>o.z0+Zc(t-T0)+(o.pre_z?o.pre_z(t):0),solve=z=>{let a=T0,b=T0+9;for(let i=0;i<40;i++){const m=(a+b)/2;Z(m)<z?a=m:b=m}return b};
  const lat=o.axe==='x',fin=solve(o.dist)+.34,avant=o.G,arr=o.Dr,t1=solve(avant[1]+.53*q);
  const L=[lat?[-9,t1,avant[1],avant[0],avant[2],{P0:avant[3],P1:62,n:60,pv:avant[4],pv0:.96}]:[-9,t1,avant[0],avant[1],avant[2],{P0:avant[3],P1:62,n:60}]],R=[lat?[-9,T0+o.lache,arr[1],arr[0],arr[2],{P0:arr[3],P1:58,n:60}]:[-9,T0+o.lache,arr[0],arr[1],arr[2],{P0:arr[3],P1:58,n:60}]];
  // le pied de départ garde son talon puis le déroule pendant la poussée
  const yk=[[0,o.y0],[T0,o.y0*.985]],T=[];let td=t1+.015,i=0;yk.push([t1,o.y1]);
  while(td<fin+1){const v=Vm*(1-Math.exp(-(td-T0)/ta)),j=Math.min(i/9,1),av=mix(.0,.27,Math.pow(j,.7))*q,tc=Math.min(mix(.215,.14,Math.pow(j,.6)),(av+mix(.56,.53,j)*q)/(Vm*(1-Math.exp(-(td+.08-T0)/ta)))),z=Z(td)+av;{const sg=i%2?1:-1,w=sg*mix(.11,.07,j);(i%2?L:R).push([td,td+tc,...(lat?[z,-w,90+sg*3]:[w,z,sg*3]),{P0:mix(16,9,j),P1:62,A:mix(74,72,j)-0,K:mix(96,116,j),h:.03}])}const y=mix(o.y1,o.y2,ss(0,1,(td-t1)/(o.monte||2.2)));yk.push([td+.004,y-.002],[td+tc*.45,y-.012*q],[td+tc,y+.004],[td+tc+(.232-tc)/2,y+.008]);T.push(td);td+=mix(.235,.222,j);i++}
  const lk=[[0,o.a0],[T0,o.a0],[T0+.32,o.a1],...o.buste.map(([a,b])=>[solve(a),b])];
  const c=course({s:o.s,D:fin,...(lat?{X:Z,Z:o.lat_z||0,psi:o.psi}:{Z}),Y:voie(yk),lean:voie(lk),pas:{L,R},off:lat?[t=>Z(t),()=>0]:[()=>0,t=>Z(t)],bras:{w:t=>1-ss(T0+.02,T0+.3,t),...o.bras},gain:t=>mix(1.18,1,ss(T0+.5,T0+1.6,t)),large:t=>(lat?.13:.02)*ss(T0+.08,T0+.25,t)*(1-ss(T0+.42,T0+.65,t)),sig:o.sig,sp:o.sp});
  return{...c,T,t1,fin,solve}};
const CAMS={c:[0,.86,.1],h:2.35,l:2.2,az:68,el:7};
const SOLS=(d,av=5)=>({de:-3.6,a:d+av,tirets:.8,lignes:[0,d]});
const garde=(s,z=.30)=>({L:{h:[.2,.30,z],e:[.35,-1,-.25],t:[-.55,.75,-.3]},R:{h:[-.2,.30,z],e:[-.35,-1,-.25],t:[.55,.75,-.3]}});
{ const S=sprint({s:'m',Vm:7.6,T0:.75,dist:5,G:[.24,.02,8,6],Dr:[-.24,.02,-8,6],lache:.16,z0:-.17,y0:.66,y1:.825,y2:.92,monte:2,a0:38,a1:47,buste:[[2.5,36],[5,25]],bras:garde('m',.38)});
  enchaine('sprint-5-metres',{sexe:'m',fondu:1,lent:.35,objets:{e2_sol:SOLS(5)},fort:['fessiers','quadriceps','mollets'],aide:['ischios','fléchisseurs','abdos'],cam:{...CAMS},debut:S.T[0]+.06,
   etapes:[[0,'Défense','Position de défense : pieds écartés, bassin bas, mains devant.',.2],[.75,'Départ','Penche le corps vers l’avant et pousse fort dans le sol.',S.t1-.05],[S.T[0]-.05,'Trois appuis','Trois appuis puissants, pied posé sous le corps.',S.T[1]+.03],[S.T[3],'Ligne','Franchis la ligne sans ralentir.',S.solve(5)]],k:S.k,pre:S.pre}) }
{ const S=sprint({s:'f',Vm:7.4,T0:.7,dist:10,G:[.1,.16,2,6],Dr:[-.1,-.36,-2,40],lache:.12,z0:0,y0:.80,y1:.77,y2:.845,monte:2.4,a0:24,a1:47,buste:[[3,38],[6,28],[10,17]],
   bras:{L:{h:[.19,.12,-.10],e:[.3,-.3,-1],t:[-.2,.6,.8]},R:{h:[-.17,.33,.33],e:[-.35,-1,-.2],t:[.2,.9,-.3]}}});
  enchaine('sprint-10-metres',{sexe:'f',fondu:1,lent:.35,objets:{e2_sol:SOLS(10)},fort:['fessiers','quadriceps','mollets'],aide:['ischios','fléchisseurs','abdos'],cam:{...CAMS,h:2.2,c:[0,.80,.1]},debut:S.T[2]+.05,
   etapes:[[0,'Départ','Un pied devant, buste incliné, poids sur la jambe avant.',.2],[.7,'Poussée','Pousse loin derrière toi, bras énergiques.',S.t1-.04],[S.T[1],'Accélération','Garde le corps incliné, allonge peu à peu la foulée.',S.T[2]+.05],[S.solve(8),'Arrivée','Franchis la ligne, puis récupère complètement avant de repartir.',S.solve(10)]],k:S.k,pre:S.pre}) }
{ const S=sprint({s:'m',Vm:8.4,T0:.7,dist:20,G:[.1,.18,2,6],Dr:[-.1,-.40,-2,40],lache:.12,z0:0,y0:.88,y1:.84,y2:.935,monte:2.2,a0:24,a1:46,buste:[[3,36],[7,22],[12,12],[20,7]],
   bras:{L:{h:[.21,.12,-.11],e:[.3,-.3,-1],t:[-.2,.6,.8]},R:{h:[-.18,.35,.36],e:[-.35,-1,-.2],t:[.2,.9,-.3]}}});
  enchaine('sprint-20-metres',{sexe:'m',fondu:1,lent:.4,objets:{e2_sol:SOLS(20)},fort:['ischios','fessiers','quadriceps'],aide:['mollets','fléchisseurs','abdos'],cam:{...CAMS},debut:S.T[8]+.05,
   etapes:[[0,'Départ','Un pied devant, buste incliné.',.2],[.7,'Mise en action','Corps incliné, pousse fort sur chaque appui.',S.T[1]+.05],[S.solve(5),'Redressement','Redresse-toi progressivement, sans casser la foulée.',S.solve(8)],[S.solve(12),'Pleine vitesse','Buste droit, genoux hauts, pied posé sous le corps.',S.solve(16)]],k:S.k,pre:S.pre}) }
{ const T0=1.15,S=sprint({s:'f',Vm:7.2,T0,dist:5,G:[.14,.14,3,14],Dr:[-.14,-.16,-3,26],lache:.13,z0:-.03,y0:.80,y1:.77,y2:.84,monte:2.2,a0:20,a1:46,buste:[[2.5,36],[5,26]],bras:garde('f',.33),sig:t=>ss(T0-.22,T0-.19,t)*(1-ss(T0+.5,T0+.8,t))});
  const pre=S.pre;enchaine('depart-au-signal',{sexe:'f',fondu:1,lent:.4,objets:{e2_sol:SOLS(5),e2_signal:{x:-.6,z:.8}},fort:['fessiers','quadriceps','mollets'],aide:['ischios','fléchisseurs','abdos'],cam:{...CAMS,h:2.2,l:2.3,c:[0,.78,.2],az:62},debut:T0+.1,
   etapes:[[0,'Attente','Appuis légers, genoux fléchis, regard sur le signal.',.4],[T0-.22,'Signal','Dès le signal, pousse au lieu de te redresser.',T0-.02],[T0+.08,'Départ','Premier appui sous le corps, buste incliné.',S.T[0]+.05],[S.T[2],'Sprint','Accélère jusqu’à la ligne des 5 mètres.',S.solve(5)]],k:S.k,pre}) }

{ // PAS CROISÉ PUIS SPRINT, vers la gauche du personnage
  const T0=.75,S=sprint({s:'m',axe:'x',Vm:7.6,T0,dist:5,G:[.17,.26,8,6,45],Dr:[.17,-.26,-8,6],lache:.12,z0:0,lat_z:voie([[0,-.02],[T0,-.02],[T0+.5,0]]),psi:voie([[0,0],[T0,0],[T0+.30,58],[T0+.55,86],[T0+.7,90]]),y0:.70,y1:.825,y2:.92,monte:2,a0:32,a1:44,buste:[[2.5,34],[5,24]],bras:garde('m',.36)});
  enchaine('pas-croises-et-sprint',{sexe:'m',fondu:1,lent:.35,objets:{e2_sol:{...SOLS(5),axe:'x'}},fort:['fessiers','quadriceps','mollets'],aide:['ischios','adducteurs','obliques'],cam:{c:[.1,.86,0],h:2.35,l:2.2,az:28,el:8},debut:T0+.33,
   etapes:[[0,'Départ','De face, pieds écartés, bassin bas.',.2],[T0,'Pas croisé','La jambe éloignée passe devant, les hanches tournent vers la course.',T0+.34],[S.T[0],'Poussée','Pousse fort sur ce premier appui, buste incliné.',S.T[0]+.12],[S.T[1]+.1,'Sprint','Accélère jusqu’à la ligne des 5 mètres.',S.solve(4)]],k:S.k,pre:S.pre});
}
{ // PAS CHASSÉS, vers la gauche du personnage : un cycle, le sol défile
  const T=.40,d=.55,v=d/T,L=[],R=[],op={P0:9,P1:26,n:3,A:50,K:82,h:.035};for(let n=-3;n<=4;n++){L.push([n*T,n*T+.22,.36+n*d,.20,8,op]);R.push([n*T+.18,n*T+.44,.10+n*d,.20,-10,{...op,P1:36}])}
  const c=course({s:'f',D:T,boucle:1,X:t=>v*t,Y:t=>.655+.012*c_(360*(t/T-.02)),lean:34,roulis:t=>1.5*s_(360*t/T),pas:{L,R},off:[t=>v*t,()=>0],gain:0,bras:{w:1,...garde('f',.35)},hd:()=>[-28,0,0]});
  enchaine('pas-chasses-rapides',{sexe:'f',boucle:1,lent:.35,objets:{e2_sol:{axe:'x',de:-4.8,a:4.8,tirets:.55,per:.55}},fort:['quadriceps','fessiers'],aide:['adducteurs','mollets','abdos'],cam:{c:[.08,.70,.05],h:1.8,l:1.9,az:24,el:8},debut:.38,
   etapes:[[0,'Pose','Le pied de tête se pose, pointe devant, bassin bas.',.02],[.08,'Rapproche','L’autre pied revient vite, sans croiser ni toucher.',.17],[.22,'Pousse','Pousse avec la jambe de derrière, sans sauter.',.33],[.33,'Déplacement','Buste stable, mains prêtes devant toi.',.38]],k:c.k,pre:c.pre});
}
{ // APPUIS RAPIDES SUR PLACE
  const T=.27,L=[],R=[],op={P0:20,P1:26,A:48,K:72,h:.055};for(let n=-3;n<=4;n++){L.push([n*T,n*T+.15,.14,.13,6,op]);R.push([(n+.5)*T,(n+.5)*T+.15,-.14,.13,-6,op])}
  const c=course({s:'m',D:T,boucle:1,Y:t=>.835+.006*c_(720*(t/T-.02)),lean:22,pas:{L,R},gain:3,hd:()=>[-14,0,0]});
  enchaine('appuis-rapides-sur-place',{sexe:'m',boucle:1,lent:.3,objets:{},fort:['mollets','quadriceps'],aide:['fléchisseurs','fessiers','abdos'],cam:{c:[0,.86,.05],h:2.0,l:1.6,az:40,el:7},debut:.2,
   etapes:[[0,'Appui','Avant du pied au sol, talons décollés, genoux fléchis.',.03],[T*.25,'Relance','Le pied repart aussitôt, à quelques centimètres du sol.',T*.35],[T*.5,'Alterne','Les pieds alternent à la fréquence maximale.',T*.53],[T*.75,'Bras','Les bras suivent le rythme, le buste reste stable.',T*.85]],k:c.k,pre:c.pre});
}
// échelle posée au sol, qui défile d'une case à l'autre
OBJ.e2_echelle=o=>{const g=new THREE.Group(),n=8;for(let i=-n;i<=n;i++){const m=BLANC.clone();m.transparent=true;m.opacity=1-ss(4,8.4,Math.abs(i));g.add(mesh(new THREE.BoxGeometry(.5,.008,.035),m,0,.004,(i+.5)*o.pas))}for(const s of[-1,1])for(let i=-n;i<=n;i++){const m=NOIR.clone();m.transparent=true;m.opacity=1-ss(4,8.4,Math.abs(i));const q=mesh(new THREE.BoxGeometry(.022,.007,o.pas),m,s*.25,.0035,i*o.pas);q.castShadow=false;g.add(q)}g.userData.maj=(p,q)=>{g.position.z=o.z-(q.B[1]%o.pas)};return g};
{ // ÉCHELLE DE RYTHME : deux appuis par case
  const T=.36,d=.42,v=d/T,L=[],R=[],op={P0:12,P1:40,n:2.2,A:56,K:86,h:.07},zc=.155;for(let n=-3;n<=4;n++){L.push([n*T,n*T+.19,.085,zc+n*d,2,op]);R.push([n*T+.18,n*T+.37,-.085,zc+n*d,-2,op])}
  const c=course({s:'f',D:T,boucle:1,Z:t=>v*(t-.0),Y:t=>.828+.007*c_(720*(t/T-.03)),lean:12,pas:{L,R},off:[()=>0,t=>v*t],gain:1.25,hd:()=>[-7,0,0]});
  enchaine('echelle-de-rythme',{sexe:'f',boucle:1,lent:.35,objets:{e2_echelle:{pas:d,z:zc-.045}},fort:['mollets','quadriceps'],aide:['fléchisseurs','fessiers'],cam:{c:[0,.78,.08],h:1.9,l:1.7,az:48,el:13},debut:.34,
   etapes:[[0,'Premier appui','Un pied se pose dans la case, sur l’avant du pied.',.03],[.1,'Deuxième appui','L’autre pied le rejoint dans la même case.',.19],[.22,'Case suivante','Passe à la case suivante sans toucher les barreaux.',.29],[.3,'Rythme','Appuis légers et réguliers, regard devant toi.',.35]],k:c.k,pre:c.pre});
}
{ // CORDE À SAUTER, DOUBLE TOUR : deux tours pendant le vol
  const D=F_,ta=.17,tv=.43,T=ta+tv,v0=9.81*tv/2,yb=.905+.045,bas=voie([[0,yb],[ta*.5,yb-.075],[ta,yb]]),segA=voie([[0,yb],[ta*.45,yb-.07]],[-v0]),segB=voie([[ta*.45,yb-.07],[ta,yb]],null,[v0]);
  const Y=t=>t<ta*.45?segA(t):t<ta?segB(t):yb+v0*(t-ta)-4.905*(t-ta)**2,L=[],R=[],op={P0:26,P1:42,n:2,lim:.99,h:0,cles:[[.25,[11,22,38]],[.5,[14,27,34]],[.78,[9,18,30]]]};for(let n=-2;n<=3;n++){L.push([n*T,n*T+ta,.055,.115,3,op]);R.push([n*T,n*T+ta,-.055,.115,-3,op])}
  // corde sous les pieds 0,14 s avant et après le sommet du saut
  const ap=ta+tv/2,ang=voie([[ap-.125-T*0-(T-.25)-.0,-360],[ap-.125,0],[ap+.125,360],[ap+.125+(T-.25),720]],[360/(T-.25)*1.1],[360/(T-.25)*1.1]);
  const angle=t=>{const u=t<ap-.125-(T-.25)?t+T:t;const w=ang(u);return w};
  const br=(sg)=>t=>{const a=angle(t);return{h:[sg*(.275+.0),.10+.018*c_(a),.115-.018*s_(a)],e:[sg*.25,-.35,-1],t:[sg*.35,.25,1]}};
  const c=course({s:'f',D:T,boucle:1,Y,lean:3,pas:{L,R},gain:0,bras:{w:1,L:br(1),R:br(-1)},hd:()=>[-1,0,0],fin:(q,t)=>{q.B=[angle(t),0,0,0,0,0];q.cL=q.cR=[1]}});
  enchaine('corde-a-sauter-double-tour',{sexe:'f',boucle:1,lent:.4,objets:{corde:1},fort:['mollets'],aide:['quadriceps','avant-bras','épaules'],cam:{c:[0,1.12,.05],h:2.75,l:1.9,az:42,el:5},debut:ap,
   etapes:[[0,'Appui','Contact bref sur l’avant du pied, genoux souples.',ta*.45],[ta,'Saut','Saute plus haut que d’habitude, corps droit.',ta+.08],[ap-.11,'Double tour','Les poignets font passer la corde deux fois sous tes pieds.',ap],[ap+.13,'Retour','Amorti sur l’avant du pied et repars aussitôt.',T-.02]],k:c.k,pre:c.pre});
}

{ // NAVETTE 5-10-5 : départ à cheval sur la ligne centrale, vers la gauche puis demi-tours
  const DL=4.57,T0=.6,ob=DL-.44,VK=[[0,0],[T0,0],[.9,2.9],[1.2,4.4],[1.5,4.9],[1.8,3.9],[2.1,1.9],[2.36,0],[2.58,-2.2],[2.95,-4.4],[3.4,-5.8],[3.75,-5.8],[4.05,-4.2],[4.35,-1.9],[4.6,0],[4.82,2.2],[5.15,4.2],[5.6,5.6],[6.4,6.3]],vq=voie(VK),dt=.005,I=[0];for(let i=1;i<=1280;i++)I.push(I[i-1]+vq((i-.5)*dt)*dt);
  const brut=t=>{const u=cl(t/dt,0,1279.99),i=Math.floor(u);return I[i]+(I[i+1]-I[i])*(u-i)},b1=brut(2.36),b2=brut(4.6),X=t=>{const b=brut(t);return t<2.36?ob*b/b1:t<4.6?ob-2*ob*(b-b1)/(b2-b1):-ob+(b-b2)*ob/b1};
  const acc=t=>(vq(t+.02)-vq(t-.02))/.04,vx=t=>(X(t+.01)-X(t-.01))/.02;
  const L=[[-9,1.09,.27,.13,8,{P0:6,P1:62,n:60,pv:50,pv0:.965}]],R=[[-9,T0+.12,-.27,.13,-8,{P0:6,P1:58,n:60}]];
  // appuis de course : cap, pied, instant ; position calculée depuis la vitesse et le freinage
  const pas=(sd,t,dir,o2={})=>{const v=Math.abs(vx(t+.06)),fr=-acc(t+.05)*dir,av=o2.av??cl(.12+fr*.035,.02,.46),tc=o2.tc??Math.min(.21,(av+.5)/v),sg=sd==='L'?1:-1;(sd==='L'?L:R).push([t,t+tc,X(t)+dir*av,-dir*sg*.09,dir*90+sg*3,{P0:fr>4?-4:14,P1:fr>4?30:60,A:o2.A??66,K:o2.K??100,h:.03}])};
  pas('R',1.10,1);pas('L',1.34,1);pas('R',1.57,1);
  L.push([1.80,2.03,X(1.80)+.44,.02,70,{P0:-4,P1:34,A:50,K:80}]);
  R.push([2.02,2.38,ob-.36,.12,22,{P0:-2,P1:30,n:4,A:46,K:80,pv:-20}],[2.52,2.80,ob-.30,.07,-72,{P0:14,P1:62,A:48,K:86,h:.03}]);
  L.push([2.20,2.60,DL,.17,4,{P0:0,P1:60,n:3,A:44,K:80,pv:-48,pv0:.5}],[2.79,2.96,X(2.79)-.05,.09,-88,{P0:14,P1:60,A:66,K:100,h:.03}]);
  pas('R',3.0,-1);pas('L',3.23,-1);pas('R',3.45,-1);pas('L',3.67,-1);pas('R',3.89,-1);
  R.push([4.44,4.84,-DL,.17,-4,{P0:0,P1:60,n:3,A:44,K:80,pv:48,pv0:.5}]);
  L.push([4.18,4.62,-ob+.38,.12,-26,{P0:-2,P1:30,n:4,A:46,K:80,pv:24}],[4.76,5.03,-ob+.30,.07,72,{P0:14,P1:62,A:48,K:86,h:.03}]);
  R.push([5.03,5.22,X(5.03)+.05,.09,88,{P0:14,P1:60,A:66,K:100,h:.03}]);pas('L',5.24,1);pas('R',5.47,1);pas('L',5.70,1);pas('R',5.92,1);pas('L',6.14,1);
  const hb=voie([[0,1],[T0,1],[T0+.35,0],[1.95,0],[2.2,.9],[2.42,.9],[2.75,0],[4.2,0],[4.45,.9],[4.66,.9],[5.0,0]]);
  const c=course({s:'f',D:6.05,X,Z:0,Y:voie([[0,.65],[T0,.64],[1.1,.76],[1.5,.80],[1.85,.72],[2.16,.605],[2.4,.585],[2.6,.65],[2.9,.76],[3.4,.82],[3.8,.80],[4.1,.72],[4.4,.605],[4.64,.585],[4.84,.65],[5.14,.76],[5.6,.83],[6.05,.84]]),
   psi:voie([[0,0],[T0,0],[.9,60],[1.12,86],[1.3,90],[1.8,88],[2.05,58],[2.3,12],[2.42,-14],[2.6,-62],[2.8,-88],[2.95,-90],[4.02,-88],[4.28,-58],[4.52,-12],[4.66,14],[4.84,62],[5.04,88],[5.2,90]]),
   lean:voie([[0,34],[T0,34],[1.0,42],[1.5,22],[1.85,8],[2.15,26],[2.4,38],[2.7,42],[3.3,20],[3.8,14],[4.08,8],[4.4,26],[4.64,38],[4.94,42],[5.6,22],[6.05,17]]),
   roulis:voie([[0,0],[1.8,0],[2.15,8],[2.4,14],[2.65,3],[2.8,0],[4.05,0],[4.4,-8],[4.64,-14],[4.89,-3],[5.05,0]]),
   pas:{L,R},off:[X,()=>0],bras:{...garde('f',.34),w:hb}});
  enchaine('navette-5-10-5',{sexe:'f',fondu:1,lent:.45,objets:{e2_sol:{axe:'x',de:-6.4,a:6.4,tirets:.8,w:.7,lignes:[-DL,0,DL]}},fort:['quadriceps','fessiers'],aide:['mollets','ischios','adducteurs','obliques'],cam:{c:[0,.78,.05],h:2.15,l:2.3,az:24,el:9},debut:2.38,
   etapes:[[0,'Départ','À cheval sur la ligne du milieu, pars d’un côté sur 5 mètres.',.3],[1.75,'Freinage','Raccourcis tes pas et abaisse le bassin avant la ligne.',2.0],[2.2,'Demi-tour','Pied extérieur sur la ligne, bassin bas, repousse fort.',2.42],[2.8,'10 mètres','Traverse jusqu’à la ligne opposée et abaisse-toi de nouveau.',3.4],[4.7,'Retour','Repars et franchis la ligne du milieu en pleine vitesse.',5.7]],k:c.k,pre:c.pre});
}
{ // MONTÉE SUR BOX EXPLOSIVE : jambe gauche sur la box, décollage et réception sur la même jambe
  const y=.40,Z0=.34,D=M_,t0=.5,td=.98,tv=.34,tr=td+tv,v0=9.81*tv/2,yd=y+.905+.110,ya=y+.905+.095,ts=2.45;
  const A=voie([[0,.955],[t0,.945],[t0+.20,1.02],[td,yd]],null,[v0]),B=voie([[tr,ya],[tr+.26,1.24],[tr+.55,1.17],[ts,.985],[ts+.3,.955],[3.2,.955]],[-(v0+.3)]);
  const Y=t=>t<td?A(t):t<tr?yd+v0*(t-td)-4.905*(t-td)**2+(ya-yd)*0:B(t);
  const jr=tr+1.02,L=[[-9,td,.10,Z0,4,{y,P0:0,P1:30,n:30}],[tr,99,.10,Z0,4,{y,P0:0,P1:0,lim:.985,h:0,cles:[[.3,[9,14,52]],[.6,[12,20,46]],[.85,[13,20,24]]]}]],R=[[-9,t0+.17,-.10,0,-4,{P0:4,P1:52,n:40}],[jr,99,-.10,-.02,-4,{P0:4,P1:4,h:.05,cles:[[.08,[-2,66,24]],[.16,[22,98,6]],[.27,[72,104,-4]],[.40,[80,100,-6]],[.50,[74,98,-6]],[.64,[24,102,4]],[.78,[-8,66,14]],[.90,[-12,38,24]]]}]];
  Object.assign(L[1][5],{P0:22,pose:.12});
  const c=course({s:'m',D:3.0,Y,Z:voie([[0,-.10],[t0,-.09],[t0+.25,.05],[td,.20],[tr,.215],[tr+.3,.17],[ts,-.06],[3.0,-.10]]),X:voie([[0,0],[t0,.01],[td,.05],[tr,.06],[tr+.5,.05],[ts,.01],[3,0]]),lean:voie([[0,12],[t0,16],[t0+.2,24],[td,3],[tr,4],[tr+.3,20],[tr+.8,18],[ts,12],[3.0,12]]),pas:{L,R},gain:voie([[0,.0],[t0,.3],[td,1],[tr,.9],[tr+.6,.3],[ts,0]])});
  enchaine('montee-sur-box-explosive',{sexe:'m',lent:.55,objets:{box:{w:.6,h:y,l:.5,z:.37}},fort:['quadriceps','fessiers'],aide:['mollets','ischios','fléchisseurs'],cam:{c:[0,1.2,.12],h:2.8,l:1.8,az:62,el:6},debut:td+tv/2,
   etapes:[[0,'Départ','Pied entier sur la box, buste légèrement penché.',.2],[t0,'Poussée','Pousse fort dans la jambe du haut, l’autre genou monte.',td-.06],[td,'Envol','Décolle en haut, corps grandi.',td+tv/2],[tr,'Réception','Reviens sur la même jambe, en souplesse.',tr+.3],[tr+.6,'Retour','Redescends en contrôlant.',ts-.1]],k:c.k,pre:c.pre});
}

// épaule réelle (la ceinture scapulaire suit la main), puis hauteur de main qui garde le bras tendu (repris du lot M1). haut:1 = au-dessus de la tête
const epr=(s,p,a,H,g)=>{const h=C[s].h,hip=V(...h['upperleg01.L']).add(V(...h['upperleg01.R'])).multiplyScalar(.5),q=euler(a,0,0),v=k=>V(...h[k]),W=k=>v(k).sub(hip).applyQuaternion(q).add(V(...p)),L=v('lowerarm01.L').distanceTo(v('upperarm01.L'))+v('wrist.L').distanceTo(v('lowerarm01.L')),dl=V(...H).sub(W('upperarm01.L')),re=cl(dl.length()/L);dl.normalize().applyQuaternion(q.clone().invert());
  const el=ss(-.2,1,dl.y)*30*re+g[0],av=cl(dl.z,-.6,1)*16*re+g[1],r=(i,j)=>q.clone().multiply(Q().setFromAxisAngle(V(0,0,1),i*D2R)).multiply(Q().setFromAxisAngle(V(0,1,0),-j*D2R));
  return W('clavicle.L').add(v('shoulder01.L').sub(v('clavicle.L')).applyQuaternion(r(el*.62,av*.8))).add(v('upperarm01.L').sub(v('shoulder01.L')).applyQuaternion(r(el,av))).toArray()};
// K = [[t, poids]…] : 1 = bras tendu vers le bas, -1 = tendu vers le haut
const tendre=(s,K,D,cotes='LR')=>{const w=voie(K),DD=[].concat(D);return(o,t)=>{const q=w(t),D=q>0?DD[0]:DD.at(-1),k=Math.abs(q);if(k<.001)return;let H=[...o.hL];const x=H[0],z=H[2],sg=q>0?-1:1;for(let i=0;i<9;i++){const S=epr(s,o.p,o.pr[0],H,o.gL);H=[x,S[1]+sg*Math.sqrt(Math.max(.01,D*D-(x-S[0])**2-(z-S[2])**2)),z]}for(const c of cotes)o['h'+c]=[o['h'+c][0],mix(o['h'+c][1],H[1],k),o['h'+c][2]]}};
{ // ÉPAULÉ SUSPENDU et TIRAGE D'ÉPAULÉ : mêmes clés que l'épaulé debout validé
  const base=EX.find(e=>e.id==='epaule-debout').k,plein=[];{let c={};for(const[t,o]of base){c={...c,...o};plein.push([t,c])}}
  const x=.34,de=(a,b,d)=>plein.filter(([t])=>t>=a-1e-6&&t<=b+1e-6).map(([t,o])=>[+(t+d).toFixed(3),o]),f=[.14,0,.145,0,12,0],dep=plein[0][1];
  const debout={...dep,p:[0,.988,.0],pr:[0],hd:[0],h:[x,.855,.165],e:[1,0,-.4],w:[0],c:1,g:[0,0],f},susp={...dep,p:[0,.925,-.165],pr:[39],hd:[-20],h:[x,.61,.155],e:[1,0,-.4],w:[0],c:1,g:[0,0],f};
  enchaine('epaule-suspendu',{sexe:'m',objets:{barre:1},lent:.4,fort:['fessiers','ischios','trapèzes'],aide:['quadriceps','lombaires','mollets','épaules','avant-bras'],cam:{c:[0,.96,.05],h:2.35,l:2.2,az:47,el:9},debut:1.25,
   etapes:[[0,'Départ','Debout, barre contre les cuisses, bras tendus.',.1],[.35,'Suspension','Recule les hanches : la barre descend juste au-dessus des genoux.',1.25],[1.38,'Extension','Chevilles, genoux et hanches s’ouvrent d’un coup, bras tendus.',1.70],[2.08,'Réception','Coudes hauts devant, barre posée sur les épaules.',2.43],[2.98,'Redressement','Remonte debout, puis ramène la barre aux cuisses.',3.48]],
   k:[[0,debout],[.35,debout],[1.15,susp],[1.35,susp],...de(1.42,5.2,.08),[5.75,debout],[6.1,debout]],pre:tendre('m',[[0,1],[1.62,1],[1.74,0],[5.2,0],[5.4,1],[6.1,1]],.645)});
  const k1=plein.filter(([t])=>t<1.5).map(([t,o])=>[t,o]),P=(o)=>({...dep,...o});
  const T_=tendre('m',[[0,1],[4.2,1]],.645);
  enchaine('tirage-d-epaule',{sexe:'m',objets:{barre:1},lent:.45,fort:['fessiers','quadriceps','trapèzes'],aide:['ischios','lombaires','mollets','avant-bras'],cam:{c:[0,.84,.05],h:2.4,l:2.2,az:47,el:9},debut:1.66,
   etapes:[[0,'Départ','Dos plat, épaules au-dessus de la barre, bras tendus.',.2],[.7,'Premier tirage','Pousse le sol, la barre longe les jambes.',1.15],[1.42,'Extension','Extension violente : chevilles, genoux et hanches, puis hausse les épaules.',1.66],[2.0,'Retour','Bras toujours tendus, repose les talons et redescends dos plat.',2.9]],
   k:[...k1,[1.62,P({p:[0,1.06,.012],pr:[-5],hd:[-2],f:[.14,0,.145,34,12,0],h:[x,.955,.17],g:[16,0]})],[1.72,P({p:[0,1.062,.012],pr:[-5],hd:[-2],f:[.14,0,.145,35,12,0],h:[x,.965,.17],g:[20,0]})],[1.98,P({p:[0,.965,-.02],pr:[5],hd:[-3],h:[x,.83,.17],g:[2,0]})],[2.2,P({p:[0,.958,-.045],pr:[10],hd:[-5],h:[x,.80,.17],g:[0,0]})],[2.9,P({p:[0,.89,-.2],pr:[47],hd:[-26],h:[x,.53,.14]})],[3.7,dep],[4.2,dep]],pre:(o,t)=>{o.hL[2]+=.012;o.hR[2]+=.012;T_(o,t)}});
}
{ // ARRACHÉ DEBOUT, prise large
  const x=.44,f=[.13,0,.12,0,12,0],o={k:[.3,0,1],t:IN,c:1};
  const M=[[{p:[0,.492,-.235],pr:[58],hd:[-32],f,...o,h:[x,.225,.145],e:[1,0,-.4],w:[0],g:[0,0]}],
   {p:[0,.735,-.215],pr:[51],hd:[-28],h:[x,.505,.166]},{p:[0,.825,-.055],pr:[19],hd:[-9],h:[x,.76,.158],e:[1,0,-.3]},
   {p:[0,.972,.008],pr:[-5],hd:[-2],f:[.13,0,.12,32,12,0],h:[x,.945,.145],e:[1,.15,-.3],g:[10,0]},
   {p:[0,.955,.0],pr:[-4],f:[.135,0,.12,26,13,0],h:[x,1.13,.165],e:[1,.4,-.4],g:[14,0]},
   {p:[0,.92,-.015],pr:[-1],f:[.145,0,.12,16,14,0],h:[x,1.30,.180],e:[.85,.45,-.6],g:[12,0]},
   {p:[0,.88,-.035],pr:[3],f:[.152,0,.12,7,15,0],h:[x,1.45,.175],e:[.85,.1,-.8],g:[8,0]},
   {p:[0,.838,-.055],pr:[7],f:[.155,0,.12,2,15,0],h:[x,1.585,.13],e:[1,-.25,-.7],g:[8,0]},
   {p:[0,.80,-.075],pr:[10],hd:[-6],f:[.155,0,.12,0,15,0],h:[x,1.685,.075],e:[1,-.35,-.4],w:[-10],g:[8,0]},
   {p:[0,.785,-.085],pr:[12],hd:[-8],h:[x,1.73,.04],e:[1,-.4,-.2],w:[-16],g:[8,0]}].map(v=>Array.isArray(v)?v[0]:v),pl=[];{let c={};for(const m of M){c={...c,...m};pl.push(c)}}
  const T1=[.55,1.15,1.42,1.60,1.71,1.80,1.88,1.96,2.05,2.16],haut={...pl[9],p:[0,.901,0],pr:[1],hd:[0],h:[x,1.875,.02]},desc=[[4.0,haut],[4.3,{...pl[7],p:[0,.9,-.0],pr:[1],hd:[0],h:[x,1.70,.10],w:[-10]}],[4.52,{...pl[6],p:[0,.9,-.005],pr:[1],hd:[0],h:[x,1.51,.175],f:pl[9].f,w:[0]}],[4.72,{...pl[5],p:[0,.9,-.005],pr:[2],hd:[0],h:[x,1.33,.19],f:pl[9].f}],[4.9,{...pl[4],p:[0,.895,-.01],pr:[4],hd:[-2],h:[x,1.13,.175],f:pl[9].f,g:[6,0]}],[5.15,{...pl[3],p:[0,.872,-.045],pr:[12],hd:[-6],h:[x,.82,.16],f:pl[9].f,e:[1,0,-.3],g:[0,0]}],[5.75,{...pl[1],f:pl[9].f}],[6.45,{...pl[0],f:pl[9].f}],[6.8,pl[0]]];
  enchaine('arrache-debout',{sexe:'f',objets:{barre:1},lent:.4,fort:['fessiers','quadriceps','trapèzes'],aide:['ischios','lombaires','mollets','épaules'],cam:{c:[0,.98,.05],h:2.65,l:2.2,az:47,el:8},debut:2.25,
   etapes:[[0,'Départ','Prise large, dos plat, épaules au-dessus de la barre.',.2],[.55,'Tirage','Pousse le sol, la barre longe les jambes jusqu’au pli de la hanche.',1.42],[1.45,'Extension','Étends tout le corps, puis tire les coudes vers le haut et les côtés.',1.71],[1.85,'Réception','Passe sous la barre et reçois-la bras tendus, genoux fléchis.',2.2],[2.6,'Redressement','Redresse-toi, barre au-dessus de la nuque.',3.4]],
   k:[[0,pl[0]],...pl.map((q,i)=>[T1[i],q]),[2.55,pl[9]],[3.3,haut],...desc],pre:tendre('f',[[0,1],[1.54,1],[1.67,0],[1.98,0],[2.2,-1],[3.95,-1],[4.2,0],[5.05,0],[5.3,1],[6.8,1]],[.551,.56])});
}
{ // ARRACHÉ HALTÈRE À UN BRAS (bras gauche)
  const f=[.24,0,.13,0,20,0],R=(h,e=[-.5,.1,-1])=>({hR:h,eR:e,tR:[.3,.2,1],wR:[0],cR:.25});
  const M=[{p:[0,.436,-.235],pr:[54],hd:[-34],f,k:[.42,0,1],hL:[0,.072,.14],eL:[1,.1,-.6],tL:[-1,0,0],wL:[0],cL:1,gL:[0,0],...R([-.40,.50,.13])},
   {p:[0,.76,-.17],pr:[42],hd:[-24],hL:[.02,.46,.218],...R([-.42,.64,.06])},
   {p:[0,.93,-.03],pr:[14],hd:[-6],hL:[.08,.75,.255],eL:[1,.1,-.5],...R([-.42,.82,-.02])},
   {p:[0,1.03,.01],pr:[-4],hd:[-2],f:[.24,0,.13,32,20,0],hL:[.15,.98,.22],eL:[1,.3,-.4],gL:[12,0],...R([-.44,.92,-.06])},
   {p:[0,1.0,.0],pr:[-3],f:[.24,0,.13,24,20,0],hL:[.21,1.21,.235],eL:[1,.35,-.35],gL:[14,0],...R([-.46,.93,-.04])},
   {p:[0,.95,-.02],pr:[0],f:[.24,0,.13,12,20,0],hL:[.245,1.42,.27],eL:[1,.15,-.3],gL:[10,2],...R([-.47,.92,-.0])},
   {p:[0,.905,-.04],pr:[3],f:[.24,0,.13,4,20,0],hL:[.255,1.60,.235],eL:[1,-.25,-.05],gL:[6,3],...R([-.48,.92,.03])},
   {p:[0,.88,-.055],pr:[5],f,hL:[.25,1.78,.15],eL:[1,-.35,.2],wL:[-6],gL:[6,2],...R([-.48,.91,.04])},
   {p:[0,.87,-.06],pr:[6],hd:[-4],hL:[.24,1.93,.075],eL:[1,-.3,.3],wL:[-10],gL:[8,0],...R([-.48,.91,.04])}],pl=[];{let c={};for(const m of M){c={...c,...m};pl.push(c)}}
  const haut={...pl[8],p:[0,.975,0],pr:[0],hd:[0],hL:[.225,2.09,.02],...R([-.42,.86,.04])},T1=[.5,.86,1.06,1.22,1.33,1.43,1.52,1.62,1.74];
  enchaine('arrache-haltere-a-un-bras',{sexe:'m',objets:{halteres:{seul:'L'}},lent:.45,fort:['fessiers','quadriceps','épaules'],aide:['ischios','trapèzes','lombaires','mollets'],cam:{c:[0,1.14,.02],h:2.7,l:1.7,az:42,el:7},debut:1.36,
   etapes:[[0,'Départ','Haltère au sol entre les pieds, dos plat, bras tendu.',.2],[.5,'Extension','Pousse le sol et étends les hanches d’un seul élan.',1.2],[1.26,'Tirage','Le coude monte haut, l’haltère reste près du corps.',1.38],[1.55,'Verrouillage','Glisse sous l’haltère et tends le bras.',1.78],[1.95,'Debout','Redresse-toi, haltère au-dessus de l’épaule.',2.6]],
   k:[[0,pl[0]],...pl.map((q,i)=>[T1[i],q]),[1.95,pl[8]],[2.5,haut],[3.0,haut],[3.3,{...pl[7],p:[0,.97,0],pr:[0],hd:[0],hL:[.25,1.80,.15]}],[3.55,{...pl[6],p:[0,.97,0],pr:[0],hd:[0],f,hL:[.255,1.60,.24]}],[3.78,{...pl[5],p:[0,.97,-.0],pr:[0],hd:[0],f,hL:[.25,1.40,.275],gL:[4,2]}],[4.0,{...pl[4],p:[0,.965,-.01],pr:[3],hd:[-1],f,hL:[.21,1.15,.25],gL:[2,0]}],[4.3,{...pl[2],p:[0,.93,-.05],pr:[15],hL:[.10,.78,.26]}],[4.75,{...pl[1],p:[0,.76,-.18],pr:[43]}],[5.2,pl[0]],[5.6,pl[0]]],pre:tendre('m',[[0,1],[1.12,1],[1.28,0],[1.6,0],[1.76,-1],[3.0,-1],[3.25,0],[4.15,0],[4.4,1],[5.6,1]],[.637,.645],'L')});
}
{ // JETÉ DEBOUT
  const x=.34,rk=(p,a,o={})=>({p,pr:[a],hd:[-3],h:loc(p,a,[x,.512,.108]),e:[.10,-.26,.26],w:[0,1,0,.9,-.15],c:.75,g:[8,13],t:IN,f:[.13,0,.13,0,10,0],k:[.25,0,1],...o}),f2=[.18,0,.13,0,14,0];
  const R0=rk([0,.988,0],0),hau={p:[0,.985,0],pr:[1],hd:[2],h:[x,2.10,.02],e:[1,-.3,.35],w:[0,1,0,.75,-.65],c:1,g:[10,0],f:f2};
  enchaine('jete-debout',{sexe:'m',objets:{barre:1},lent:.45,fort:['épaules','quadriceps','triceps'],aide:['fessiers','mollets','trapèzes','abdos'],cam:{c:[0,1.2,0],h:2.75,l:2.1,az:50,el:6},debut:1.42,
   etapes:[[0,'Départ','Barre posée sur les épaules, coudes devant, tronc gainé.',.2],[.5,'Flexion','Flexion courte et verticale, talons au sol.',.88],[.95,'Poussée','Tends les jambes d’un coup, la barre décolle des épaules.',1.1],[1.18,'Passage','Passe sous la barre, bras tendus, genoux fléchis.',1.42],[1.75,'Debout','Redresse-toi, barre au-dessus de la nuque.',2.5]],
   k:[[0,R0],[.5,R0],[.86,rk([0,.885,-.005],1)],[.92,rk([0,.885,-.005],1)],[1.08,rk([0,1.045,.012],-3,{f:[.13,0,.13,24,10,0],hd:[-9],g:[9,13]})],
      [1.19,{p:[0,1.05,.01],pr:[-4],hd:[-12],f:[.135,.004,.13,30,10,0],h:[x,1.70,.165],e:[.35,-.45,.4],w:[0,1,0,.9,-.25],c:.85,g:[10,8]}],
      [1.28,{p:[0,1.0,.0],pr:[-3],hd:[-10],f:[.155,.03,.13,18,12,0],h:[x,1.85,.12],e:[.7,-.5,.4],w:[0,1,0,.85,-.45],c:1,g:[10,3]}],
      [1.36,{p:[0,.925,-.02],pr:[1],hd:[-4],f:[.178,.012,.13,8,14,0],h:[x,1.935,.065],e:[.9,-.4,.4],w:[0,1,0,.78,-.6],g:[10,0]}],
      [1.45,{p:[0,.872,-.04],pr:[4],hd:[-2],f:f2,h:[x,1.965,.035],e:[1,-.3,.35],w:[0,1,0,.75,-.65]}],[1.6,{p:[0,.862,-.045],pr:[5],h:[x,1.955,.035]}],[1.75,{}],[2.4,hau],[3.0,hau],
      [3.3,{...hau,hd:[-7],p:[0,.985,.01],pr:[-3],h:[x,1.88,.12],e:[.7,-.5,.4],w:[0,1,0,.85,-.45],g:[10,3]}],[3.5,{...hau,hd:[-9],p:[0,.98,.01],pr:[-4],h:[x,1.70,.165],e:[.35,-.45,.4],w:[0,1,0,.9,-.25],c:.85,g:[10,8]}],[3.7,rk([0,.955,-.0],-1,{f:f2,hd:[-6]})],[3.82,rk([0,.945,-.002],0,{f:f2})],[4.3,rk([0,.985,0],0,{f:f2})],[4.7,R0]],pre:tendre('m',[[0,0],[1.32,0],[1.47,-1],[3.0,-1],[3.25,0],[4.7,0]],.607)});
}
{ // SWING EXPLOSIF : même mécanique que le swing, hanche plus rapide, pause nette en haut
  const o=(p,a,th,hd,g=0,P=0)=>{const S=ep('m',p,a),r=.602+.02*ss(10,60,th);return{p,pr:[a],hd:[hd],f:[.27,0,.12,P,18,0],k:[.46,0,1],h:[.034,S[1]-r*c_(th),S[2]+r*s_(th)],e:[1,-.3*s_(th),-.3*c_(th)],t:[-1,0,0],w:[0],c:1,g:[0,g]}};
  enchaine('swing-kettlebell-explosif',{sexe:'m',boucle:1,lent:.45,objets:{kettlebell:{mains:'deux',sens:'bras'}},fort:['fessiers','ischios'],aide:['lombaires','abdos','quadriceps','mollets'],cam:{c:[0,.93,.14],h:2.25,l:2.1,az:64,el:7},debut:.86,
   etapes:[[0,'Haut','Corps droit et gainé, la kettlebell flotte à hauteur d’épaules.',.02],[.16,'Descente','Renvoie la kettlebell vers le bas, hanches en arrière au dernier moment.',.42],[.5,'Charnière','Dos plat, avant-bras contre les cuisses.',.62],[.68,'Explosion','Claque les hanches vers l’avant, vitesse maximale, bras relâchés.',.86]],
   k:[[0,o([0,.982,.022],-3,92,1)],[.14,o([0,.98,.02],-1,72,0)],[.30,o([0,.978,-.01],6,36,-3)],[.40,o([0,.945,-.08],22,8,-9)],[.51,o([0,.90,-.18],48,-11,-19)],[.62,o([0,.862,-.232],64,-24,-25)],[.70,o([0,.89,-.18],49,-13,-19)],[.775,o([0,.945,-.07],22,5,-9)],[.85,o([0,.986,.022],-1,32,0)],[.98,o([0,.988,.034],-5,64,2)],[1.14,o([0,.985,.028],-4,86,1)],[1.28,o([0,.982,.022],-3,92,1)]]});
}
// supports de barre, derrière la tête
OBJ.e2_rack=o=>{const g=new THREE.Group();for(const s of[-1,1]){g.add(post(s*.56,0,o.y+.09,o.z,NOIR,.05),mesh(new THREE.BoxGeometry(.06,.03,.55),NOIR,s*.56,.015,o.z));const c=mesh(new THREE.BoxGeometry(.05,.025,.09),GRIS,s*.56,o.y-.03,o.z+.05),d=mesh(new THREE.BoxGeometry(.05,.06,.02),GRIS,s*.56,o.y,o.z+.09);g.add(c,d)}return g};
{ // DÉVELOPPÉ COUCHÉ VITESSE
  const p=[0,.535,0],S=ep('m',p,-90),x=.38,pose={p,pr:[-90],hd:[4],f:[.27,0,.52,0,14,0],k:[.3,1,.3],t:IN,w:[-16],c:1},P=u=>({...pose,h:[x,mix(S[1]+.660,.535+.182,u),mix(S[2]+.01,-.325,Math.pow(u,.85))],e:[1,-.8,.45]});
  const bas=.6+.85,des=Array.from({length:9},(_,i)=>{const u=i/8;return[.6+.85*u,P(u*u*(3-2*u))]}),mon=[[.05,.985],[.10,.90],[.15,.75],[.20,.55],[.25,.34],[.30,.16],[.36,.045],[.44,0]].map(([t,u])=>[bas+.03+t,P(u)]);
  enchaine('developpe-couche-vitesse',{sexe:'m',lent:.6,objets:{barre:{r:.19},banc:{y:.43,l:1.2,z:-.42},e2_rack:{y:1.02,z:-.86}},fort:['pectoraux','triceps'],aide:['épaules'],cam:{c:[0,.64,-.14],h:1.6,l:2.35,az:58,el:16},debut:.1,
   etapes:[[0,'Départ','Charge légère, environ la moitié de ton maximum. Omoplates serrées.',.2],[.6,'Descente','Descends vite mais en contrôlant, jusqu’au bas des pectoraux.',1.05],[bas,'Poussée','Pousse aussitôt, le plus vite possible.',bas+.18],[bas+.42,'Haut','Bras tendus, la barre reste dans les mains, dos sur le banc.',bas+.6]],
   k:[[0,P(0)],...des,[bas+.03,P(1)],...mon,[bas+.95,P(0)]]});
}

// ----- Médecine-ball : mains posées sur la balle. b = centre, ph = direction des doigts (0 devant, 90 haut), be = mains derrière (+) ou dessous (-), th = lacet
const RB=.163,tient=(b,ph,be,th=0,cv={})=>{const F=[0,s_(ph),c_(ph)],T=[0,c_(ph),-s_(ph)],ry=v=>[v[0]*c_(th)+v[2]*s_(th),v[1],-v[0]*s_(th)+v[2]*c_(th)],r={cL:.12,cR:.12,B:[...b,0,0,0]};for(const[S,sg]of[['L',1],['R',-1]]){const n=ry([sg*c_(be),T[1]*s_(be),T[2]*s_(be)]),t=ry([-sg*s_(be),T[1]*c_(be),T[2]*c_(be)]);r['h'+S]=plus(b,n,RB);r['t'+S]=t;r['w'+S]=[0,1,...ry(F)]}return r};
const vol3=(t0,A,t1,B_)=>{const d=t1-t0,vy=(B_[1]-A[1]+4.905*d*d)/d;return t=>{const u=t-t0;return[mix(A[0],B_[0],u/d),A[1]+vy*u-4.905*u*u,mix(A[2],B_[2],u/d)]}};
// ballon en l'air : [[t0, t1, trajectoire]…] ; sinon il reste entre les mains
const balle=L=>(o,t)=>{for(const[a,b,f]of L)if(t>=a&&t<=b){const q=f(t);o.B=[...q,-(t-a)*4*(q[2]>0?1:-1),0,0];return}const n=[0,1,2].map(i=>(o.hL[i]+o.hR[i])/2),u=[0,1,2].map(i=>o.hL[i]-o.hR[i]),T=[0,1,2].map(i=>o.tL[i]+o.tR[i]),l=Math.hypot(...T)||1,f=[0,1,2].map(i=>o.wL[i+2]+o.wR[i+2]);
  // centre de la balle : recule des mains le long de leur pouce commun quand elles sont derrière ou dessous
  const e=Math.sqrt(Math.max(0,RB*RB-Math.hypot(...u)**2/4)),V1=V(...u).normalize(),Fv=V(...f);Fv.addScaledVector(V1,-Fv.dot(V1)).normalize();const N=V1.clone().cross(Fv);const s0=o.be_??0;o.B=[...n.map((v,i)=>v+e*(s0)*N.toArray()[i]),0,0,0]};
{ // PASSE POITRINE
  const Zm=1.62,Zc=Zm-.165,T=1.7,f={fL:[.13,0,.13,0,7,0],fR:[-.13,0,.13,0,-7,0],k:[.2,0,1]},e=(x,y,z)=>({e:[x,y,z]});
  const q=(p,a,b,ph,be,o)=>({p,pr:[a],hd:[-a*.6],...f,...tient(b,ph,be),...o});
  const A=[0,1.21,.62],W=[0,1.27,Zc],Cc=[0,1.17,.57],t0=.40,t1=.53,t2=.83,go=vol3(t0,A,t1,W),re=vol3(t1,W,t2,Cc);
  enchaine('passe-poitrine-medecine-ball',{sexe:'f',boucle:1,lent:.5,objets:{medball:1,mur:{z:Zm,l:2.0,h:2.3}},fort:['pectoraux','triceps'],aide:['épaules','abdos'],cam:{c:[0,.95,.58],h:2.1,l:2.45,az:68,el:7},debut:.38,
   etapes:[[0,'Départ','Ballon contre la poitrine, genoux souples, face au mur.',.12],[.2,'Poussée','Tends les bras d’un coup, droit devant toi.',.38],[.5,'Rebond','Garde les mains prêtes devant toi.',.65],[.83,'Rattrape','Amortis le ballon jusqu’à la poitrine et enchaîne.',1.0]],
   k:[[0,q([0,.875,-.03],5,[0,1.17,.30],62,38,e(.8,-1,-.35))],[.17,q([0,.872,-.03],5,[0,1.17,.295],62,38,e(.8,-1,-.35))],[.30,q([0,.885,.01],7,[0,1.19,.46],66,42,e(.9,-.9,-.2))],[t0,q([0,.89,.035],9,A,70,48,e(.9,-.7,-.1))],[.47,{...q([0,.89,.04],9,[0,1.21,.66],70,48,e(.9,-.7,-.1)),h:[.13,1.24,.545]}],[.65,{...q([0,.885,.02],6,Cc,72,30,e(.9,-.8,-.2)),h:[.19,1.20,.50]}],[t2,q([0,.88,.0],5,Cc,72,30,e(.9,-.8,-.2))],[.98,q([0,.872,-.03],3,[0,1.15,.40],66,34,e(.85,-.9,-.3))],[1.2,q([0,.868,-.035],4,[0,1.16,.305],62,38,e(.8,-1,-.35))],[T,q([0,.875,-.03],5,[0,1.17,.30],62,38,e(.8,-1,-.35))]],
   pre:(o,t)=>{t=((t%T)+T)%T;o.be_=1;balle([[t0,t1,go],[t1,t2,re]])(o,t)}});
}
{ // LANCER AU-DESSUS DE LA TÊTE
  const Zm=1.85,Zc=Zm-.165,f={fL:[.12,0,.36,0,4,0],kL:[.08,0,1]},g=(P)=>({fR:[-.13,0,-.24,P,-10,0],kR:[-.12,0,1]});
  const q=(p,a,sp,hd,P,b,ph,be,e)=>({p,pr:[a],sp:[sp],hd:[hd],...f,...g(P),...tient(b,ph,be),e});
  const A=[0,2.02,.50],W=[0,1.78,Zc],Cc=[0,1.36,.60],t0=1.32,t1=1.47,t2=1.83,go=vol3(t0,A,t1,W),re=vol3(t1,W,t2,Cc),D0=q([0,.935,.03],4,0,-2,24,[0,1.29,.39],55,10,[.7,-1,-.3]);
  enchaine('lancer-de-medecine-ball-au-dessus-de-la-tete',{sexe:'m',lent:.5,objets:{medball:1,mur:{z:Zm,l:2.0,h:2.6}},fort:['dorsaux','abdos','épaules'],aide:['triceps','pectoraux','fléchisseurs'],cam:{c:[0,1.15,.55],h:2.6,l:2.8,az:70,el:5},debut:1.0,
   etapes:[[0,'Départ','Un pied devant, face au mur, ballon devant toi.',.1],[.35,'Armé','Monte le ballon derrière la tête, tronc gainé.',1.0],[1.12,'Lancer','Accélère comme sur une attaque : tronc, épaules, puis mains.',1.30],[1.5,'Rebond','Accompagne le geste, puis rattrape le ballon.',1.85]],
   k:[[0,D0],[.3,D0],[.62,q([0,.93,.0],0,-3,-2,24,[0,1.74,.36],80,12,[.9,-.8,.2])],[.85,q([0,.925,-.03],-5,-10,2,18,[0,1.96,.06],115,14,[.9,-.2,.7])],[1.02,q([0,.92,-.045],-8,-15,6,14,[0,1.905,-.18],145,14,[.55,.35,.9])],[1.10,q([0,.92,-.03],-8,-16,6,20,[0,1.905,-.19],145,16,[.55,.35,.9])],[1.21,q([0,.93,.05],-1,-6,2,34,[0,2.03,.16],105,24,[.7,-.1,.9])],[t0,q([0,.935,.12],8,6,-6,44,A,72,32,[.9,-.5,.4])],
     [1.42,{...q([0,.93,.15],14,14,-12,50,A,40,32,[.9,-.5,.2]),h:[.15,1.62,.66]}],[1.60,{...q([0,.925,.13],11,8,-10,44,Cc,40,20,[.9,-.7,-.1]),h:[.2,1.40,.58]}],[t2,q([0,.925,.10],7,3,-6,36,Cc,55,14,[.8,-.9,-.2])],[2.05,q([0,.915,.05],5,3,-3,26,[0,1.28,.43],55,10,[.7,-1,-.3])],[2.5,D0],[2.7,D0]],
   pre:(o,t)=>{o.be_=1;balle([[t0,t1,go],[t1,t2,re]])(o,t)}});
}
{ // LANCER AU SOL
  const f=P=>({f:[.17,0,.12,P,10,0],k:[.3,0,1]}),q=(p,a,sp,hd,P,b,ph,be,e)=>({p,pr:[a],sp:[sp],hd:[hd],...f(P),...tient(b,ph,be),e});
  const t0=1.14,A=[0,.80,.62],I=[0,.165,.62],ti=1.215,Cc=[0,.40,.50],tc=1.60,chute=vol3(t0,A,ti,I),reb=vol3(ti,I,tc,Cc),D0=q([0,.895,0],3,0,-3,0,[0,1.02,.33],20,-22,[.6,-.8,-.6]);
  enchaine('lancer-de-medecine-ball-au-sol',{sexe:'f',lent:.5,objets:{medball:1},fort:['dorsaux','abdos'],aide:['épaules','triceps','fessiers','mollets'],cam:{c:[0,1.02,.18],h:2.55,l:1.9,az:62,el:7},debut:.72,
   etapes:[[0,'Départ','Debout, ballon devant toi, pieds à largeur de hanches.',.1],[.3,'Montée','Monte le ballon au-dessus de la tête, sur la pointe des pieds.',.78],[.88,'Frappe','Frappe le sol de toutes tes forces, abdos serrés.',1.08],[1.25,'Ramasse','Hanches en arrière, dos plat, récupère le ballon et recommence.',1.75]],
   k:[[0,D0],[.25,D0],[.52,q([0,.925,.01],-1,-3,0,14,[0,1.55,.42],60,-10,[.8,-.7,.2])],[.74,q([0,.965,.02],-4,-8,2,32,[0,1.90,.09],95,0,[.8,-.4,.6])],[.86,q([0,.968,.02],-5,-10,3,34,[0,1.90,.05],100,5,[.8,-.4,.6])],[.97,q([0,.93,-.02],8,4,-4,18,[0,1.76,.42],65,20,[.6,-.7,.2])],[1.06,q([0,.85,-.09],28,16,-10,4,[0,1.30,.63],20,30,[.5,-.6,-.3])],[t0,q([0,.77,-.14],42,20,-16,0,A,-15,34,[.5,-.4,-.6])],
     [1.24,{...q([0,.68,-.18],50,18,-22,0,A,-45,20,[.7,.2,-.8]),h:[.19,.56,.40]}],[1.40,{...q([0,.585,-.21],52,10,-28,0,Cc,-45,0,[.8,.2,-.8]),h:[.21,.46,.44]}],[tc,q([0,.545,-.215],52,6,-30,0,Cc,-50,-14,[.8,.2,-.8])],[1.75,q([0,.53,-.215],52,4,-30,0,[0,.36,.46],-50,-20,[.8,.2,-.8])],[2.3,q([0,.76,-.12],32,2,-18,0,[0,.76,.40],-25,-24,[.7,-.2,-.8])],[2.8,D0],[3.0,D0]],
   pre:(o,t)=>{o.be_=t<.80?-1:t<t0+.3?1:-1;balle([[t0,ti,chute],[ti,tc,reb]])(o,t)}});
}
{ // LANCER EN ROTATION, mur à gauche
  const Xm=1.72,Xc=Xm-.165,q=(p,a,y1,y2,hy,fr,b,th,ph,be,e=[.6,-1,-.35])=>{const w=(v)=>[v[0]*c_(th)+v[2]*s_(th),v[1],-v[0]*s_(th)+v[2]*c_(th)];return{p,pr:[a,y1,0],sp:[4,y2,0],hd:[-6,hy,0],fL:[.30,0,.12,0,16,0],kL:[.35,0,1],fR:[-.30,0,.08,fr[0],fr[1],0],kR:[s_(fr[1])*1.0+(-.12),0,c_(fr[1])],...tient(b,ph,be,th),eL:w(e),eR:w([-e[0],e[1],e[2]])}},au=(th,r,y,x0=0,z0=0)=>[x0+r*s_(th),y,z0+r*c_(th)];
  const t0=1.13,t1=1.26,t2=1.58,A=[.66,1.13,.16],W=[Xc,1.20,.16],Cc=[.62,1.03,.18],go=vol3(t0,A,t1,W),re=vol3(t1,W,t2,Cc);
  const D0=q([0,.875,-.02],14,0,0,0,[0,-10],au(0,.45,1.03,0,.02),0,5,-14),CH=q([-.055,.845,-.03],18,-34,-34,46,[0,-10],au(-72,.43,.98,-.06,.04),-72,0,-14);
  enchaine('lancer-de-medecine-ball-en-rotation',{sexe:'m',lent:.5,objets:{medball:1,mur:{x:Xm,l:2.0,h:2.3}},fort:['obliques','fessiers'],aide:['abdos','épaules','pectoraux'],cam:{c:[.5,.95,.08],h:2.1,l:2.6,az:-22,el:9},debut:1.09,
   etapes:[[0,'Départ','De profil par rapport au mur, ballon devant toi, genoux fléchis.',.1],[.25,'Armé','Tourne le buste du côté opposé au mur, poids sur la jambe arrière.',.78],[.86,'Lancer','La hanche part d’abord, puis le buste, puis les bras.',1.09],[1.3,'Rebond','Pivote sur le pied arrière, rattrape et amortis.',1.6]],
   k:[[0,D0],[.25,D0],[.47,q([-.025,.86,-.025],16,-15,-15,20,[0,-10],au(-33,.485,1.0,-.03,.03),-33,3,-14)],[.70,CH],[.82,{...CH,pr:[18,-32,0]}],[.94,q([.0,.85,-.02],16,6,-44,24,[14,14],au(-44,.42,1.0,-.01,.02),-44,2,-10)],[1.04,q([.045,.865,-.01],13,42,-14,4,[32,42],au(26,.52,1.06,.03,.0),26,4,-8)],[t0,q([.075,.875,-.0],10,58,18,-8,[42,58],A,72,5,-6,[.6,-.9,-.2])],[1.24,q([.09,.875,.0],10,60,26,-14,[46,60],[.70,1.10,.13],78,5,0,[.6,-.9,-.2])],[1.42,q([.075,.87,.0],10,54,20,-10,[40,54],[.62,1.05,.17],72,5,-10)],[t2,q([.06,.865,-.0],11,48,16,-6,[34,48],Cc,70,2,-12)],[1.8,q([.02,.86,-.01],14,26,2,0,[14,20],au(28,.44,1.0,.02,.02),28,3,-14)],[2.15,D0],[2.4,D0]],
   pre:(o,t)=>{o.be_=-1;balle([[t0,t1,go],[t1,t2,re]])(o,t)}});
}
{ // LANCER VERS L'ARRIÈRE
  const q=(p,a,sp,hd,P,b,ph,be,e,o={})=>({p,pr:[a],sp:[sp],hd:[hd],f:[.27,0,.12,P,22,0],k:[.75,0,1],...tient(b,ph,be),e,...o}),t0=1.36,A=[0,2.17,.02],t1=2.1,fin=[0,1.75,-4.2],go=vol3(t0,A,t1,fin);
  const D0=q([0,.975,0],2,0,-2,0,[0,1.005,.325],5,-24,[.7,-.7,-.7]);
  enchaine('lancer-de-medecine-ball-vers-l-arriere',{sexe:'m',fondu:1,lent:.45,objets:{medball:1},fort:['fessiers','ischios','quadriceps'],aide:['lombaires','trapèzes','épaules','mollets'],cam:{c:[0,1.3,-.45],h:3.0,l:2.9,az:72,el:5},debut:1.31,
   etapes:[[0,'Départ','Dos à la zone de lancer, ballon tenu par-dessous, bras tendus.',.1],[.35,'Charge','Descends les hanches en arrière, dos plat, ballon entre les genoux.',.9],[1.0,'Extension','Étends chevilles, genoux et hanches, bras tendus.',1.2],[1.3,'Lâcher','Lâche le ballon au-dessus de la tête et note la distance.',1.42]],
   k:[[0,D0],[.35,D0],[.86,q([0,.62,-.23],48,2,-26,0,[0,.46,.27],-62,-34,[.1,.1,-1])],[.94,q([0,.62,-.23],48,2,-26,0,[0,.46,.27],-62,-34,[.1,.1,-1])],[1.06,q([0,.83,-.11],28,0,-16,0,[0,.72,.42],-35,-24,[.8,0,-.8])],[1.15,q([0,.98,.0],6,-3,-4,10,[0,1.15,.555],0,-22,[.8,-.3,-.6])],[1.24,q([0,1.035,.03],-6,-10,2,30,[0,1.62,.55],38,-18,[.8,-.7,-.2])],[1.31,q([0,1.045,.03],-10,-14,-4,40,[0,1.99,.32],72,-12,[.8,-.6,.4])],[t0,q([0,1.05,.025],-12,-16,-8,42,A,98,-8,[.8,-.4,.7])],
     [1.46,{...q([0,1.045,.015],-13,-17,-12,38,A,115,0,[.8,-.3,.8]),h:[.22,2.10,-.10]}],[1.75,{...q([0,.985,-.01],-6,-8,-8,8,A,95,0,[.8,-.5,.5]),h:[.28,2.02,.02]}],[2.3,{...q([0,.985,0],0,0,0,0,A,20,0,[.8,-.5,-.5]),h:[.33,1.22,.32],w:[0,1,0,.3,1]}],[2.75,{...q([0,.988,0],0,0,0,0,A,0,0,[.4,-.2,-1]),h:[.29,.87,.08],w:[0,1,0,-1,.25],t:[-.2,.2,1]}],[3.0,{}]],
   pre:(o,t)=>{o.be_=-1;balle([[t0,t1,go],[t1,9,()=>[0,-3,-4]]])(o,t)}});
}
{ // POMPES CLAQUÉES
  const B0=[0,-.93],pose=s=>{const P=84-s,[ay,az]=chev(M_,.012,B0[1],P);return{p:[0,ay+.91*s_(s),az+.91*c_(s)],pr:[90-s],P}},h0=ep('m',pose(20.5).p,69.5),hz=h0[2]-.02;
  const tv=.38,om=9.81*tv/2/1.36/D2R,s0=20.8,td=1.52,tr=td+tv,S1=voie([[0,20.5],[.4,20.5],[1.18,5]]),S2=voie([[1.18,5],[td,s0]],null,[om]),S3=voie([[tr,s0],[tr+.34,10],[tr+.95,20.5],[tr+1.3,20.5]],[-om]);
  const S=t=>t<1.18?S1(t):t<td?S2(t):t<tr?s0+om*(t-td)-9.81/1.36/D2R/2*(t-td)**2:S3(t),K=[];
  const pm=t=>{const q=pose(S(t)),u=(t-td)/tv,sol={h:[.27,.036,hz],e:[.85,.4,-1],t:IN,w:[0,1,0,0,1],c:.02};let H=sol;
    if(u>0&&u<1){const v=u<.42?ss(0,1,u/.42):u<.52?1:1-ss(0,1,(u-.52)/.48),c=mix(0,1,v),lh=.036+.27*Math.pow(v,.8)+.0;H={h:[mix(.27,.004,c),lh+.0,mix(hz,hz-.02,c)],e:mx([.85,.4,-1],[1,.35,-.45],c),t:uni(mx([-1,0,0],[-.05,.55,-.8],c)),w:[0,1,...uni(mx([0,0,1],[-.12,.72,.68].map((x,i)=>[0,.55,.8][i]),c))],c:.02}}
    if(H!==sol){const A=ep('m',q.p,q.pr[0]),d=plus(H.h,A,-1),l=Math.hypot(...d),m=mix(.592,.53,c_(180*(u-.47)*.9)**4);if(l>m)H.h=plus(A,d,mix(1,m/l,ss(0,.06,u)*ss(1,.94,u)))}
    return{p:q.p,pr:q.pr,hd:[-12],f:[.1,.012,B0[1],q.P,0,0],k:[0,-1,0],...H}};
  for(let i=0;i<=106;i++)K.push([i*.03,pm(Math.min(i*.03,tr+1.28))]);
  enchaine('pompes-claquees',{sexe:'m',lent:.55,objets:{tapis:{w:.9,l:2.1,z:-.1}},fort:['pectoraux','triceps'],aide:['épaules','abdos'],cam:{c:[0,.38,-.1],h:1.25,l:2.0,az:52,el:9},debut:td+tv*.47,
   etapes:[[0,'Départ','Mains sous les épaules, corps gainé.',.2],[.4,'Descente','Descends d’un bloc, poitrine près du sol.',1.18],[1.2,'Envol','Pousse si fort que les mains décollent, puis frappe-les.',td+tv*.47],[tr,'Réception','Pose les mains à plat, coudes souples, et amortis.',tr+.3]],k:K});
}
}
