// ---------- LOT T6 : CrossFit, corde à sauter, rameur, elliptique, gymnastique, yoga, danse ----------
{ // ===== outils repris de S1 =====
// ----- Outils repris des lots C3, E2 et E1 -----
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

// courbe lissée sans dépassement : K = [[t, nombre ou liste]…], pentes de départ et d'arrivée facultatives
const voie=(K,d0=null,d1=null)=>{const S=typeof K[0][1]==='number',V_=K.map(k=>S?[k[1]]:k[1]),T=K.map(k=>k[0]),n=K.length,m=V_[0].length,G=V_.map((v,i)=>v.map((x,j)=>{
    if(i===0)return d0?d0[j]:0;if(i===n-1)return d1?d1[j]:0;const h0=T[i]-T[i-1],h1=T[i+1]-T[i],a=(x-V_[i-1][j])/h0,b=(V_[i+1][j]-x)/h1;return a*b<=0?0:3*(h0+h1)/((2*h1+h0)/a+(h1+2*h0)/b)}));
  return t=>{t=cl(t,T[0],T[n-1]);let i=0;while(i<n-2&&t>=T[i+1])i++;const h=T[i+1]-T[i],u=(t-T[i])/h,u2=u*u,u3=u2*u,r=V_[i].map((v,j)=>(2*u3-3*u2+1)*v+(u3-2*u2+u)*h*G[i][j]+(3*u2-2*u3)*V_[i+1][j]+(u3-u2)*h*G[i+1][j]);return S?r[0]:r}};
const fn=v=>typeof v==='function'?v:()=>v;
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

// épaule réelle (la ceinture scapulaire suit la main), puis hauteur de main qui garde le bras tendu (repris du lot M1). haut:1 = au-dessus de la tête
const epr=(s,p,a,H,g)=>{const h=C[s].h,hip=V(...h['upperleg01.L']).add(V(...h['upperleg01.R'])).multiplyScalar(.5),q=euler(a,0,0),v=k=>V(...h[k]),W=k=>v(k).sub(hip).applyQuaternion(q).add(V(...p)),L=v('lowerarm01.L').distanceTo(v('upperarm01.L'))+v('wrist.L').distanceTo(v('lowerarm01.L')),dl=V(...H).sub(W('upperarm01.L')),re=cl(dl.length()/L);dl.normalize().applyQuaternion(q.clone().invert());
  const el=ss(-.2,1,dl.y)*30*re+g[0],av=cl(dl.z,-.6,1)*16*re+g[1],r=(i,j)=>q.clone().multiply(Q().setFromAxisAngle(V(0,0,1),i*D2R)).multiply(Q().setFromAxisAngle(V(0,1,0),-j*D2R));
  return W('clavicle.L').add(v('shoulder01.L').sub(v('clavicle.L')).applyQuaternion(r(el*.62,av*.8))).add(v('upperarm01.L').sub(v('shoulder01.L')).applyQuaternion(r(el,av))).toArray()};
// K = [[t, poids]…] : 1 = bras tendu vers le bas, -1 = tendu vers le haut
const tendre=(s,K,D,cotes='LR')=>{const w=voie(K),DD=[].concat(D);return(o,t)=>{const q=w(t),D=q>0?DD[0]:DD.at(-1),k=Math.abs(q);if(k<.001)return;let H=[...o.hL];const x=H[0],z=H[2],sg=q>0?-1:1;for(let i=0;i<9;i++){const S=epr(s,o.p,o.pr[0],H,o.gL);H=[x,S[1]+sg*Math.sqrt(Math.max(.01,D*D-(x-S[0])**2-(z-S[2])**2)),z]}for(const c of cotes)o['h'+c]=[o['h'+c][0],mix(o['h'+c][1],H[1],k),o['h'+c][2]]}};
// ----- Médecine-ball : mains posées sur la balle. b = centre, ph = direction des doigts (0 devant, 90 haut), be = mains derrière (+) ou dessous (-), th = lacet
const RB=.163,tient=(b,ph,be,th=0,cv={})=>{const F=[0,s_(ph),c_(ph)],T=[0,c_(ph),-s_(ph)],ry=v=>[v[0]*c_(th)+v[2]*s_(th),v[1],-v[0]*s_(th)+v[2]*c_(th)],r={cL:.12,cR:.12,B:[...b,0,0,0]};for(const[S,sg]of[['L',1],['R',-1]]){const n=ry([sg*c_(be),T[1]*s_(be),T[2]*s_(be)]),t=ry([-sg*s_(be),T[1]*c_(be),T[2]*c_(be)]);r['h'+S]=plus(b,n,RB);r['t'+S]=t;r['w'+S]=[0,1,...ry(F)]}return r};
const vol3=(t0,A,t1,B_)=>{const d=t1-t0,vy=(B_[1]-A[1]+4.905*d*d)/d;return t=>{const u=t-t0;return[mix(A[0],B_[0],u/d),A[1]+vy*u-4.905*u*u,mix(A[2],B_[2],u/d)]}};
// ballon en l'air : [[t0, t1, trajectoire]…] ; sinon il reste entre les mains
const balle=L=>(o,t)=>{for(const[a,b,f]of L)if(t>=a&&t<=b){const q=f(t);o.B=[...q,-(t-a)*4*(q[2]>0?1:-1),0,0];return}const n=[0,1,2].map(i=>(o.hL[i]+o.hR[i])/2),u=[0,1,2].map(i=>o.hL[i]-o.hR[i]),T=[0,1,2].map(i=>o.tL[i]+o.tR[i]),l=Math.hypot(...T)||1,f=[0,1,2].map(i=>o.wL[i+2]+o.wR[i+2]);
  // centre de la balle : recule des mains le long de leur pouce commun quand elles sont derrière ou dessous
  const e=Math.sqrt(Math.max(0,RB*RB-Math.hypot(...u)**2/4)),V1=V(...u).normalize(),Fv=V(...f);Fv.addScaledVector(V1,-Fv.dot(V1)).normalize();const N=V1.clone().cross(Fv);const s0=o.be_??0;o.B=[...n.map((v,i)=>v+e*(s0)*N.toArray()[i]),0,0,0]};
// moteur de saut du lot E1
const E1=(()=>{
// et à la réception ; les pieds en appui sont fixes ; le reste (buste, bras, jambes en l'air) passe d'un instant à l'autre par une courbe lissée.
const G9=9.81,lerp=(a,b,u)=>a+(b-a)*u,h3=(a,va,b,vb,h,u)=>{const u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*a+(u3-2*u2+u)*h*va+(3*u2-2*u3)*b+(u3-u2)*h*vb};
const pente=(k,i,j)=>{if(!i||i>k.length-1-1)return 0;const h0=k[i][0]-k[i-1][0],h1=k[i+1][0]-k[i][0],s0=(k[i][1][j]-k[i-1][1][j])/h0,s1=(k[i+1][1][j]-k[i][1][j])/h1;return s0*s1<=0?0:3*(h0+h1)/((2*h1+h0)/s0+(h1+2*h0)/s1)};
const courbe=k=>t=>{const n=k.length;if(t<=k[0][0])return[...k[0][1]];if(t>=k[n-1][0])return[...k[n-1][1]];let i=0;while(t>=k[i+1][0])i++;const h=k[i+1][0]-k[i][0],u=(t-k[i][0])/h;return k[i][1].map((v,j)=>h3(v,pente(k,i,j),k[i+1][1][j],pente(k,i+1,j),h,u))};
const SG={L:1,R:-1},R2=180/Math.PI,BALL={};
const balle=(s,c)=>BALL[s+c]??=(()=>{const h=C[s].h,f=h['foot.'+c],o=h['toe1-1.'+c];return V(o[0]*.55+f[0]*.45-f[0],-f[1],o[2]-.005-f[2])})();
// pied en appui : f = [x,y,z,ouverture] sous l'avant-pied à plat, P = talon levé (+) ou pointe levée (−)
const plante=(s,c,f,P)=>{const[x,y,z,ou]=f;let dy=y<.05&&!f[4]?.014*ss(15,50,P):0,dz=0;if(f[4]);else if(P>0&&y>.05){dy=Math.max(0,.067*s_(P)-.012*c_(P));dz=.067*(1-c_(P))}else if(P<0){dy=-.215*s_(P);dz=-.215*(1-c_(P))}
  const b=V(x+dz*s_(ou),y+dy,z+dz*c_(ou));return{f:[b.x,b.y,b.z,P,ou,0],an:b.clone().sub(balle(s,c).clone().applyQuaternion(euler(P,ou,0)))}};
const hanche=(s,c,p,pr)=>V(SG[c]*DIM[s].hx,0,0).applyQuaternion(euler(...pr)).add(V(...p));
// angles d'une jambe à partir de la cheville, dans le repère du bassin
const angles=(s,H,an,yw)=>{const{L1,L2}=DIM[s],r=an.clone().sub(H).applyQuaternion(euler(0,-yw,0)),lam=Math.atan2(r.x,-r.y)*R2,q=Math.hypot(r.x,r.y),l=Math.min(Math.hypot(q,r.z),(L1+L2)*.9985),fi=Math.atan2(r.z,q)*R2,k=180-Math.acos(cl((L1*L1+L2*L2-l*l)/(2*L1*L2),-1,1))*R2,al=Math.acos(cl((L1*L1+l*l-L2*L2)/(2*L1*l),-1,1))*R2;return{a:fi+al,k,lam,fi,l}};
const libre=(s,c,H,yw,[a,k,pf,lam,ou],rl)=>{const{L1,L2}=DIM[s],b=a-k,q=L1*c_(a)+L2*c_(b),z=L1*s_(a)+L2*s_(b),Y=euler(0,yw,0),an=V(q*s_(lam),-q*c_(lam),z).applyQuaternion(Y).add(H),P=pf-b,r=lam*rl,x=balle(s,c).clone().applyQuaternion(euler(P,yw+ou,r)).add(an);return{f:[x.x,x.y,x.z,P,yw+ou,r],an}};
const genou=(s,H,an,yw,ou)=>{const{fi}=angles(s,H,an,yw),o=ou-yw,v=V(c_(fi)*s_(o)*1.05,s_(fi),c_(fi)*c_(o)).applyQuaternion(euler(0,yw,0));return[v.x,v.y,v.z]};
// plus petit lever de talon qui garde le genou un peu fléchi
const LMAX={m:.912,f:.8352},talon=(s,c,H,f,P)=>{const d=q=>plante(s,c,f,q).an.distanceTo(H);if(d(P)<=LMAX[s])return P;let a=P,b=58;if(d(b)>LMAX[s])return b;for(let i=0;i<22;i++){const m=(a+b)/2;d(m)>LMAX[s]?a=m:b=m}return b};
// bras : [angle du bras, flexion du coude, écart, écart de l'avant-bras], angles dans l'espace (0 = pend, 90 = devant, 180 = au ciel)
const bras=(s,c,S,yb)=>([th,cf,ec,ef])=>{const[a,b]=BR[s],Y=euler(0,yb,0),sg=SG[c],d=(t,e)=>V(sg*s_(e),-c_(t)*c_(e),s_(t)*c_(e)),ps=th+cf,E=d(th,ec).multiplyScalar(a),H=E.clone().addScaledVector(d(ps,ef),b*.985),fi=Math.atan2(H.z,-H.y)*R2,e=d(fi-90,0);e.x=sg*.28;const t=d(ps+90,0);t.x=-sg*.22;
  const w=v=>{v.applyQuaternion(Y);return[v.x,v.y,v.z]};return{E:E.applyQuaternion(Y).add(S),h:w(H).map((v,i)=>v+[S.x,S.y,S.z][i]),e:w(e),t:w(t)}};
const epaule=(s,c,p,pr,sp,sy,th)=>{const q=euler(pr[0]+sp*.6,pr[1]+sy,pr[2]);return V(SG[c]*SH[s][0],SH[s][1]+.04*ss(60,165,th),SH[s][2]).applyQuaternion(q).add(V(...p))};
const MIR={f:f=>[-f[0],f[1],f[2],-f[3]],c:f=>[-f[0],f[1],f[2],f[3],-f[4]]};
// centre de masse (proportions usuelles) : sert à placer le bassin au-dessus des appuis
const masse=(s,p,pr,sp,an,B,ch=0)=>{const g=V(),T=V(0,.27,.01).applyQuaternion(euler(pr[0]+sp*.4,pr[1],pr[2])).add(V(...p));g.addScaledVector(T,.578);let m=.578;
  for(const c of'LR'){const H=hanche(s,c,p,pr),A=an[c],{a,lam}=angles(s,H,A,pr[1]),K=V(DIM[s].L1*c_(a)*s_(lam),-DIM[s].L1*c_(a)*c_(lam),DIM[s].L1*s_(a)).applyQuaternion(euler(0,pr[1],0)).add(H);g.addScaledVector(H.clone().lerp(K,.43),.1).addScaledVector(K.clone().lerp(A,.43),.0465).addScaledVector(A,.0145);
    const S=epaule(s,c,p,pr,sp,0,B[c][0]),b=bras(s,c,S,pr[1])(B[c]),h=V(...b.h);g.addScaledVector(S.clone().lerp(b.E,.45),.028).addScaledVector(b.E.clone().lerp(h,.6),.022+ch);m+=.211+ch}return g.divideScalar(m)};
class Suite{
  // f0 : pieds de départ, en miroir ([x,y,z,ouv]) ou {L,R} ; e : état de départ
  constructor(s,f0,e,o={}){this.s=s;this.o=o;this.t=0;this.P=[];this.K={a:[],yw:[],ro:[],sp:[],sy:[],hd:[],hy:[],bL:[],bR:[]};const F=Array.isArray(f0)?{L:f0,R:MIR.f(f0)}:f0;this.F={};
    for(const c of'LR')this.F[c]=[{t0:0,t1:1e9,f:F[c],P:[],av:null}];this.et={a:0,yw:0,ro:0,sp:0,sy:0,bL:[4,12,7,3],bR:[4,12,7,3],PL:0,PR:0};this.n(0,{yw:0,ro:0,sp:0,sy:0,hy:0,P:0,b:this.et.bL,...e})}
  // instant suivant : dt après le précédent
  n(dt,q){const T=this.t=+(this.t+dt).toFixed(5),K=this.K,E=this.et;const V1=v=>[].concat(v);
    for(const k of['a','yw','ro','sp','sy','hd','hy'])if(q[k]!=null){K[k].push([T,V1(q[k])]);E[k]=q[k]}
    for(const c of'LR'){const b=q['b'+c]||q.b;if(b){const v=[...b];if(v.length<3)v.push(E['b'+c][2]);if(v.length<4)v.push(v[2]*.4);K['b'+c].push([T,v]);E['b'+c]=v}
      const ph=()=>this.F[c][this.F[c].length-1];
      const po=q.pose&&(Array.isArray(q.pose)?(c==='L'?q.pose:MIR.f(q.pose)):q.pose[c]);if(po){this.F[c].push({t0:T,t1:1e9,f:po,P:[],av:this.lib?.[c]||[]});}
      const P=q['P'+c]??q.P;if(P!=null&&ph().t1>T-1e-9){ph().P.push([T,[P]]);E['P'+c]=P}
      if(q.dec?.includes(c)){ph().t1=T;(this.lib??={})[c]=[]}
      const l=q['l'+c]||q.l,cc=q['c'+c]||(q.c&&(c==='L'?q.c:MIR.c(q.c)));if(l)this.lib[c].push([T,l,'l']);if(cc)this.lib[c].push([T,cc,'c'])}
    if(q.y!=null){let z=q.z,x=q.x??this.P.at(-1)?.p[0]??0;if(z==null){const A={},zs=[];for(const c of'LR'){const f=this.F[c].at(-1);if(f.t1>=T-1e-9){const pp=plante(this.s,c,f.f,E['P'+c]);A[c]=pp.an;zs.push(f.f[2]-.055*(1-ss(5,40,E['P'+c])))}}for(const c of'LR')A[c]??=V(0,q.y-.75,(this.P.at(-1)?.p[2]??0)-.1);
        const cible=(q.sur&&this.F[q.sur].at(-1).f[2]-.05)??0,g=q.sur?cible+(q.cz||0):zs.reduce((a,b)=>a+b,0)/zs.length+(q.cz||0);z=g;for(let i=0;i<14;i++)z+=g-masse(this.s,[x,q.y,z],[E.a,E.yw,E.ro],E.sp,A,{L:E.bL,R:E.bR},this.o.charge||0).z}
      this.P.push({t:T,p:[x,q.y,z],vol:!!q.vol,v:q.v})}
    return this}
  // vitesse du bassin à chaque instant
  prepare(){const P=this.P,n=P.length;for(let i=1;i<n;i++)if(P[i].vol){const h=P[i].t-P[i-1].t,d=P[i].p.map((v,j)=>(v-P[i-1].p[j])/h);P[i-1].w=[d[0],d[1]+G9*h/2,d[2]];P[i].w=[d[0],d[1]-G9*h/2,d[2]]}
    const k=P.map(q=>[q.t,q.p]);P.forEach((q,i)=>{q.w??=[0,1,2].map(j=>q.v?.[j]??pente(k,i,j))});this.C={};for(const c in this.K)if(this.K[c].length)this.C[c]=courbe(this.K[c]);
    for(const c of'LR')for(const f of this.F[c])f.C=f.P.length?courbe(f.P):()=>[0];return this}
  bassin(t){const P=this.P;let i=0;while(i<P.length-2&&t>=P[i+1].t)i++;const A=P[i],B=P[i+1],h=B.t-A.t,u=cl((t-A.t)/h);if(B.vol){const d=u*h;return[A.p[0]+A.w[0]*d,A.p[1]+A.w[1]*d-G9*d*d/2,A.p[2]+A.w[2]*d]}return A.p.map((v,j)=>h3(v,A.w[j],B.p[j],B.w[j],h,u))}
  haut(t){const g=k=>this.C[k]?.(t)[0]??0,pr=[g('a'),g('yw'),g('ro')];return{p:this.bassin(t),pr,sp:g('sp'),sy:g('sy')}}
  appui(c,f,t){const u=this.haut(t),H=hanche(this.s,c,u.p,u.pr),P=f.f[4]?f.f[4]:talon(this.s,c,H,f.f,f.C(t)[0]),q=plante(this.s,c,f.f,P);return{...q,H,yw:u.pr[1],P}}
  pied(c,t,u){const L=this.F[c];let i=L.findIndex(f=>t>=f.t0-1e-9&&t<=f.t1+1e-9);if(i>=0){const f=L[i],q=this.appui(c,f,t);return{f:q.f,k:genou(this.s,q.H,q.an,u.pr[1],q.f[4]),an:q.an}}
    i=L.findIndex(f=>f.t0>t);const B=L[i],A=L[i-1],H=hanche(this.s,c,u.p,u.pr);
    if(B.av.some(x=>x[2]==='c')){B.lib??=(()=>{const a=this.appui(c,A,A.t1),b=this.appui(c,B,B.t0),w=q=>[q.f[0],q.f[1],q.f[2],q.P,q.f[4]];return courbe([[A.t1,w(a)],...B.av.map(([T,v])=>[T,[...v,v[4]??B.f[3]].slice(0,5)]),[B.t0,w(b)]])})();const f=[...B.lib(t),0],an=V(f[0],f[1],f[2]).sub(balle(this.s,c).clone().applyQuaternion(euler(f[3],f[4],0)));return{f,k:genou(this.s,H,an,u.pr[1],f[4]),an}}
    B.lib??=(()=>{const w=(f,T)=>{const q=this.appui(c,f,T),g=angles(this.s,q.H,q.an,q.yw);return[g.a,g.k,q.P+g.a-g.k,g.lam,q.f[4]-q.yw]},a=w(A,A.t1),b=w(B,B.t0);return courbe([[A.t1,a],...B.av.map(([T,v])=>{const m=(T-A.t1)/(B.t0-A.t1);return[T,[v[0],v[1],v[2]??25,v[3]??lerp(a[3],b[3],m),v[4]??lerp(a[4],b[4],m)]]}),[B.t0,b]])})();
    const rl=ss(0,.07,t-A.t1)*ss(0,.07,B.t0-t),v=B.lib(t),q=libre(this.s,c,H,u.pr[1],v,rl);return{f:q.f,k:genou(this.s,H,q.an,u.pr[1],q.f[4]),an:q.an}}
  pose(t){const u=this.haut(t),o={p:u.p,pr:u.pr,sp:[u.sp,u.sy,0],w:[this.o.w??0],c:this.o.c??.3};const hd=this.C.hd?this.C.hd(t)[0]:-.6*u.pr[0]-.5*u.sp;o.hd=[hd,this.C.hy(t)[0],0];
    for(const c of'LR'){const q=this.pied(c,t,u);o['f'+c]=q.f;o['k'+c]=q.k;const B=this.C['b'+c](t),b=bras(this.s,c,epaule(this.s,c,u.p,u.pr,u.sp,u.sy,B[0]),u.pr[1]+u.sy)(B);o['h'+c]=b.h;o['e'+c]=b.e;o['t'+c]=b.t}
    if(this.o.main)this.o.main(o,t,this);return o}
  // images clés serrées entre t0 et t1 ; V = vitesse du sol (le personnage reste sur place, le décor défile)
  cles(t0=0,t1=this.t,V0=0){this.prepare();const T=new Set([t0,t1]);for(let t=t0;t<t1;t+=.02)T.add(+t.toFixed(5));for(const c of'LR')for(const f of this.F[c])for(const x of[f.t0,f.t1])if(x>t0&&x<t1)T.add(x);let L=[...T].sort((a,b)=>a-b);L=L.filter((t,i)=>!i||t-L[i-1]>.003||t===t1);
    return L.map(t=>{const o=this.pose(t),d=V0*(t-t0);if(V0){for(const k of['p','fL','fR','hL','hR']){o[k]=[...o[k]];o[k][2]-=d}}return[+(t-t0).toFixed(5),o]})}
}
// S : fonction qui construit la suite ; les images clés ne sont calculées qu'à l'ouverture du geste
const saut=(id,o,S)=>{ajoute(id,{T:[.5,1,.5,1],n:[[],[],[],[]],lent:.4,objets:{},k:[[0,{}],[1,{}]],...o});const e=EX.at(-1);let k;Object.defineProperty(e,'k',{enumerable:true,configurable:true,get:()=>k??=S()})};
const Y0={m:.988,f:.903},YT={m:1.068,f:.974},YR={m:1.03,f:.94}; // bassin debout, au décollage (jambes et chevilles tendues), au premier contact
const chute=(d,v)=>(-v+Math.sqrt(v*v+2*G9*d))/G9; // durée pour descendre de d avec une vitesse initiale v vers le bas
const amorti=(d,v)=>2*d/v; // durée d'un freinage régulier sur la hauteur d
const AR=[-48,14,12],HA=[166,12,8],AV=[62,30,12],BA=[4,12,7]; // bras en arrière, en haut, devant, le long du corps
// descente en marchant à reculons : le pied droit d'abord, puis le gauche. h = hauteur, zb = appui sur la box, z0 = appui au sol
const recule=(S,s,h,zb,z0,x,ou,fin={})=>{const Y=Y0[s];
  S.n(.5,{y:h+Y,x:0,a:1,b:BA,P:0}).n(.3,{y:h+Y-.01,x:.05,a:3,PR:12}).n(.01,{dec:'R'}).n(.25,{cR:[-x,h+.10,zb-.12,28],a:12}).n(.25,{y:h+Y*.80,x:.05,z:zb-.24,a:24,b:[8,24,24,16]}).n(.05,{cR:[-x,h+.03,zb-.52,36]})
   .n(.32,{y:Y-.005+.02,x:.02,z:z0+.20,a:23,b:[4,28,27,18],PR:38,PL:22,pose:{R:[-x,0,z0,-ou]}}).n(.12,{PL:38,PR:22}).n(.14,{dec:'L',PL:46}).n(.09,{y:Y-.045,x:-.04,z:z0+.02,a:14,PR:4,b:[4,26,25,16]}).n(.12,{cL:[x,h+.09,zb-.24,40],PR:0}).n(.22,{cL:[x,h*.8+.05,z0+.08,34]})
   .n(.24,{y:Y-.015,x:-.02,z:z0-.09,a:5,b:BA,PL:20,pose:{L:[x,0,z0,ou]}}).n(.2,{PL:0}).n(.25,{y:Y,x:0,a:1,...fin})};
// chute depuis une box : le pied gauche s'avance, le droit quitte le bord sans pousser. zf = appui au sol
const tombe=(S,s,h,z0,zf,x,q)=>{const Y=Y0[s],yl=h+Y-.03,T=chute(yl-YR[s],.25);
  S.n(.45,{y:h+Y,a:1,b:BA}).n(.25,{y:h+Y-.004,x:-.04,a:3,PL:10}).n(.03,{dec:'L',PL:18}).n(.2,{cL:[x,h+.07,z0+.16,8]}).n(.13,{b:[-14,20,14],cL:[x,h+.03,z0+.34,6]}).n(.12,{y:yl,x:-.01,z:z0+.13,v:[0,-.25,(zf-.07-z0-.13)/T],a:4,PR:34,dec:'R'})
   .n(T*.28,{cR:[-x,h+.045,z0+.17,32]}).n(T*.26,{cL:[x,h*.64,lerp(z0+.34,zf,.55),14],cR:[-x,h*.80,z0+.40,28],b:[-34,20,16]}).n(T*.46,{y:YR[s],x:0,z:zf-.07,vol:1,a:q.a??10,b:q.b||[-40,20,14],P:q.P??30,pose:[x,0,zf,8]});return h=>S};
return{Suite,saut,Y0,YT,YR,AR,HA,AV,BA,recule,tombe,MIR,SG,chute}})();
// ----- Outils du lot -----
const LG={m:.91,f:.833};
// corps rigide posé sur l'avant des pieds, i = inclinaison du corps au-dessus de l'horizontale
const planche=(s,i,zF=-.93,yF=.012,L=LG[s],xF=.1)=>{const P=84-i,[ay,az]=chev(DIM[s],yF,zF,P);return{p:[0,ay+L*s_(i),az+L*c_(i)],pr:[90-i],sp:[0],hd:[-12],f:[xF,yF,zF,P,0,0],k:[0,-1,.02]}};
const cherche=(f,a,b)=>{const s=f(a)>0;for(let i=0;i<30;i++){const m=(a+b)/2;(f(m)>0)===s?a=m:b=m}return(a+b)/2};
const epv=(s,o,c='L')=>calc(s,o).p['upperarm01.'+c].toArray();
// courbe périodique : K = [[u, nombre ou liste]…], u de 0 à 1 (1 exclu)
const per=K=>{const n=K.length,E=[-2,-1,0,1,2].flatMap(d=>K.map(([u,v])=>[u+d,v])),f=voie(E);return u=>f(((u%1)+1)%1)};
const enchaine=(id,o)=>ajoute(id,{T:[.5,1,.5,1],n:[[],[],[],[]],...o});
// bras dirigé par th dans le plan de marche (0 = pend, 90 = devant, 180 = en haut), longueur l
// ----- CORDE À SAUTER -----
// B[0] = angle de la corde (0 = sous les pieds, 90 = derrière, 180 = au-dessus, 270 = devant). La boucle part du bout des poignées et se retourne quand les mains se croisent
OBJ.t6_corde=(o={})=>{const g=new THREE.Group(),n=40,T=Array.from({length:n},()=>{const t=tige(.005,BLANC,8);g.add(t);return t}),P=['L','R'].map(s=>{const t=tige(.011,BLEU,14);g.add(t);return[s,t]});
  g.userData.maj=(p,q)=>{const a=q.B[0]*D2R,E={};for(const[s,t]of P){const x=p.r[s].ax.clone().applyQuaternion(p['qm'+s]),m=p['main'+s];E[s]=m.clone().addScaledVector(x,.10);t.relie(m.clone().addScaledVector(x,-.045),E[s])}
    const A=E.L,B=E.R,m=A.clone().add(B).multiplyScalar(.5),R=Math.cos(a)>0?mix(.92,Math.max(.3,m.y-.012),Math.cos(a)**2):mix(.92,1.02,Math.cos(a)**2),d=V(0,-Math.cos(a),-Math.sin(a)),tg=V(0,-Math.sin(a),Math.cos(a)),fi=Math.acos(cl((A.x-B.x)/.40,-1,1)),W=o.W||.30;
    const f=u=>{const r=A.clone().lerp(B,u),w=Math.sin(Math.PI*u),c=W*Math.sin(2*Math.PI*u)*.62;r.x+=c*Math.cos(fi);r.addScaledVector(tg,c*Math.sin(fi));return r.addScaledVector(d,R*Math.pow(w,.62))};let r=f(0);T.forEach((t,i)=>{const z=f((i+1)/n);t.relie(r,z);r=z})};return g};
OBJ.t6_ligne=(o={})=>{const m=mesh(new THREE.BoxGeometry(o.w||.9,.004,o.l||.05),BLEU,o.x||0,.002,o.z||0);m.castShadow=false;return m};
{
  const rond=(q,a,k=.012)=>{for(const[S,g]of[['L',1],['R',-1]]){q['h'+S]=[q['h'+S][0],q['h'+S][1]+k*c_(a),q['h'+S][2]-k*s_(a)]}};
  // mains tenues près des hanches, poignées vers l'extérieur
  const CAM={c:[0,.98,0],h:2.4,l:1.75,az:36,el:6},pouce=(q,a,r=.16)=>{for(const[S,g]of[['L',1],['R',-1]])q['t'+S]=[g*.85,.30+r*c_(a),.10-r*s_(a)]};
  const BR_=(x=.285,y=.12,z=.135)=>({L:()=>({h:[x,y,z],e:[.25,-.35,-1],t:[1,0,0]}),R:()=>({h:[-x,y,z],e:[-.25,-.35,-1],t:[1,0,0]})});
  const fin=an=>(q,t)=>{const a=an(t);rond(q,a);pouce(q,a);q.B=[a,0,0,0,0,0];q.cL=q.cR=[1]};
  const obj={t6_corde:1};
  { // PIEDS ALTERNÉS : course sur place, un tour de corde par appui
    const s='m',T=.64,tc=.235,L=[],R=[],op={P0:24,P1:44,n:2.2,h:.04,lim:.985,cles:[[.14,[4,38,26]],[.34,[24,66,20]],[.54,[36,70,14]],[.74,[36,56,14]],[.90,[24,36,20]]]};for(let n=-3;n<=4;n++){L.push([n*T,n*T+tc,.075,.10,4,op]);R.push([(n+.5)*T,(n+.5)*T+tc,-.075,.10,-4,op])}
    const an=t=>720*(t/T-.434),c=course({s,D:T,boucle:1,Y:t=>1.004+.019*c_(720*(t/T-.434)),X:t=>.014*c_(360*(t/T-.184)),lean:2,pas:{L,R},gain:0,bras:{w:1,...BR_(.33,.12,.15)},sp:()=>[2,0,0],hd:()=>[-2,0,0],fin:fin(an)});
    enchaine('corde-pieds-alternes',{nom:'Corde, pieds alternés',sexe:s,boucle:1,lent:.45,objets:obj,fort:['mollets'],aide:['quadriceps','fléchisseurs','avant-bras'],cam:{...CAM,c:[0,1.04,0],h:2.55},debut:.1,
      etapes:[[0,'Appui','Avant du pied au sol, l’autre pied décolle à peine.',.1],[.2,'Passage','La corde passe entre deux appuis.',.278],[.32,'Autre pied','Un tour de corde par appui, genoux bas.',.42],[.52,'Rythme','Comme une course sur place, buste droit, coudes près du corps.',.60]],k:c.k,pre:c.pre}) }
  { // MONTÉES DE GENOUX À LA CORDE
    const s='f',T=.68,tc=.24,L=[],R=[],op={P0:24,P1:44,n:2.2,h:.05,lim:.985,cles:[[.10,[10,38,24]],[.28,[62,104,14]],[.50,[100,114,6]],[.68,[84,98,10]],[.86,[32,46,22]]]};for(let n=-3;n<=4;n++){L.push([n*T,n*T+tc,.08,.10,3,op]);R.push([(n+.5)*T,(n+.5)*T+tc,-.08,.10,-3,op])}
    const an=t=>720*(t/T-.4265),c=course({s,D:T,boucle:1,Y:t=>.915+.024*c_(720*(t/T-.4265)),lean:1,pas:{L,R},gain:0,bras:{w:1,...BR_(.30,.14,.13)},sp:()=>[1,0,0],hd:()=>[-1,0,0],fin:fin(an)});
    enchaine('corde-genoux',{nom:'Corde, montées de genoux',sexe:s,boucle:1,lent:.45,objets:obj,fort:['fléchisseurs','quadriceps','mollets'],aide:['abdos','avant-bras'],cam:{...CAM,az:44},debut:.33,
      etapes:[[0,'Appui','Avant du pied au sol, grandis-toi.',.10],[.17,'Montée','Un genou monte à hauteur de hanche.',.33],[.34,'Échange','La corde passe quand les pieds changent.',.45],[.53,'Rythme','Un tour par appui, buste droit, épaules basses.',.62]],k:c.k,pre:c.pre}) }
  { // SAUTS SUR UN PIED : trois sauts à gauche, trois sauts à droite
    const s='f',H=.46,tc=.225,T=6*H,L=[],R=[],op={P0:22,P1:44,n:2,h:.0,lim:.985,cles:[[.3,[8,16,36]],[.62,[13,24,30]]]},lg={...op,h:.05,cles:[[.045,[16,46,26]],[.12,[34,76,14]],[.5,[36,80,12]],[.88,[34,74,14]],[.955,[20,42,24]]]};
    for(let m=-1;m<=1;m++)for(let j=0;j<3;j++){const a=m*T+j*H,b=a+3*H;L.push([a,a+tc,.04,.10,2,j?op:lg]);R.push([b,b+tc,-.04,.10,-2,j?op:lg])}
    const ap=(tc+H)/2,an=t=>360*(t-ap)/H,X=per([[0,.022],[.02,.035],[.34,.035],[.42,.028],[.52,-.035],[.84,-.035],[.92,-.028]]);
    const c=course({s,D:T,boucle:1,Y:t=>{const u=((t%H)+H)%H;return u<tc?.905-.036*s_(180*u/tc):.905+4.905*(u-tc)*(H-u)},X:t=>X(t/T),lean:2,pas:{L,R},gain:0,bras:{w:1,...BR_()},sp:()=>[1,0,0],hd:()=>[-1,0,0],fin:fin(an)});
    enchaine('corde-un-pied',{nom:'Corde, sauts sur un pied',sexe:s,boucle:1,lent:.5,objets:obj,fort:['mollets'],aide:['quadriceps','fessiers','avant-bras'],cam:CAM,debut:H+.1,
      etapes:[[0,'Sur un pied','Petits sauts, genou souple, l’autre pied reste décollé.',H+.1],[3*H-.24,'Change','Change de jambe pendant que la corde passe.',3*H+.02],[3*H+.24,'Autre pied','Même hauteur, même rythme, hanches de niveau.',4*H+.1]],k:c.k,pre:c.pre}) }
  // ----- sauts à deux pieds : la suite d'appuis vient du moteur de saut du lot E1 -----
  const deuxP=(id,o,{T,ap,main,rope},S)=>E1.saut(id,{boucle:1,lent:.45,objets:obj,cam:CAM,fort:['mollets'],aide:['quadriceps','avant-bras','épaules'],pre:(q,t)=>{const a=rope?rope(t):360*(t-ap)/T;if(main)main(q,t,a);else{for(const[k,g]of[['L',1],['R',-1]]){q['h'+k]=[q.p[0]+g*(o.x??.285),q.p[1]+(o.y??.12),q.p[2]+(o.z??.135)];q['e'+k]=[g*.25,-.35,-1]}rond(q,a);pouce(q,a)}q.B=[a,0,0,0,0,0];q.cL=q.cR=[1];q.wL=q.wR=[0,0,0,0,1]},...o},S);
  { // BOXER STEP : le poids passe d'un pied sur l'autre, l'autre pied effleure le sol
    const s='m',TC=.27,TV=.13,H=TC+TV,x=.115,z=.10;
    deuxP('corde-boxer-step',{nom:'Corde, boxer step',sexe:s,x:.33,cam:{...CAM,az:24,c:[0,1.04,0],h:2.55},debut:.03,etapes:[[0,'Pied gauche','Le poids est à gauche, l’autre avant-pied touche à peine le sol.',.03],[.18,'Rebond','Décolle à peine, la corde glisse sous les pieds.',TC/2+TV/2],[.29,'Pied droit','Passe le poids sur l’autre pied.',H+.03],[H+.18,'Rythme','Un tour par appui, épaules relâchées.',2*H-.06]]},{T:H,ap:TC/2+TV/2},
     ()=>{const S=new E1.Suite(s,[x,0,z,8],{y:.940,x:.052,z:.03,a:3,ro:1.2,b:[-13,66,13,33],PL:9,PR:33});
      const c=(A,B,g)=>{const n={['P'+A]:9,['P'+B]:33};S.n(TC/2,{y:.992,x:g*.030,z:.05,a:2,ro:g*.6,['P'+A]:42,['P'+B]:46,dec:'LR'}).n(TV/2,{l:[6,18,32]}).n(TV/2,{y:.985,x:-g*.018,z:.05,vol:1,a:2,ro:-g*.4,['P'+B]:32,['P'+A]:42,pose:[x,0,z,8]}).n(TC/2,{y:.940,x:-g*.052,z:.03,a:3,ro:-g*1.2,['P'+B]:9,['P'+A]:33})};
      c('L','R',1);c('R','L',-1);const t0=S.t;c('L','R',1);c('R','L',-1);const t1=S.t;c('L','R',1);return S.cles(t0,t1)}) }
  const saute=(S,{y0,y1,TC,TV,de=[0,.1],a=[0,.1],x=.07,ou=3,la=2,z0=-.08,z1=-.04,xp=1,b0})=>{const p=([X,Z])=>({L:[X+x,0,Z,ou],R:[X-x,0,Z,-ou]});S.n(TC/2,{y:y1,x:de[0]*xp+(a[0]-de[0])*xp*.12,z:de[1]+z1+(a[1]-de[1])*.12,a:la-1,P:46,dec:'LR'}).n(TV/2,{l:[4,10,28]}).n(TV/2,{y:y1-.012,x:a[0]*xp-(a[0]-de[0])*xp*.12,z:a[1]+z1-.003-(a[1]-de[1])*.12,vol:1,a:la-1,P:34,pose:p(a)}).n(TC/2,{y:y0,x:a[0]*xp,z:a[1]+z0,a:la,P:12})};
  { // CROISÉS : un tour simple, un tour bras croisés
    const s='m',TC=.23,TV=.26,H=TC+TV,T=2*H,w=per([[.16,0],[.46,0],[.66,1],[.96,1]]);
    // le croisement se fait quand la corde passe devant, jamais au-dessus de la tête ; les poignées tournent en passant par le haut
    const main=(q,t,a)=>{const k=w(t/T),p=q.p,o=[.32,.12,.155],c=[-.155,.045,0];for(const[S,g]of[['L',1],['R',-1]]){const zc=S==='L'?.34:.272;q['h'+S]=[p[0]+g*mix(o[0],c[0],k),p[1]+mix(o[1],c[1],k),p[2]+mix(o[2],zc,k)+(S==='L'?.08:.07)*s_(180*k)];q['e'+S]=mx([g*.25,-.35,-1],[g*1,-.35,-.25],ss(0,.7,k));const T0=[g*.85,.30,.10],Tm=[g*.05,1,.1],T1=[-g*.95,.15,.15];q['t'+S]=k<.5?mx(T0,Tm,2*k):mx(Tm,T1,2*k-1)}
      rond(q,a,.012*(1-k))};
    deuxP('corde-croisee',{nom:'Corde, croisés',sexe:s,cam:{...CAM,az:22,c:[0,1.04,0],h:2.6,l:1.9},debut:H+TC/2+TV/2,etapes:[[0,'Tour simple','Mains près des hanches, un saut normal.',TC/2+TV/2],[H*.95,'Croise','Quand la corde descend, croise les avant-bras devant le ventre.',H+.12],[H+TC/2+.02,'Saute','Mains basses et larges, saute dans la boucle.',H+TC/2+TV/2],[H+TC/2+TV,'Ouvre','Décroise quand la corde redescend devant toi.',T-.03]]},{T:H,ap:TC/2+TV/2,main,rope:t=>360*(t-TC/2-TV/2)/H+10*w(t/T)},
     ()=>{const S=new E1.Suite(s,[.07,0,.1,3],{y:.955,z:.02,a:2,b:[-13,66,13,33],P:12});const c=()=>saute(S,{y0:.955,y1:1.045,TC,TV});c();const t0=S.t;c();c();const t1=S.t;c();return S.cles(t0,t1)}) }
  { // AVANT, ARRIÈRE
    const s='f',TC=.24,TV=.24,H=TC+TV,d=.14;
    deuxP('corde-avant-arriere',{nom:'Corde, avant arrière',sexe:s,x:.285,objets:{...obj,t6_ligne:{w:.8}},cam:{...CAM,az:62,l:1.9},debut:H,etapes:[[0,'Derrière la ligne','Pieds joints, genoux souples.',.02],[.1,'Vers l’avant','Petit saut par-dessus la ligne.',TC/2+TV/2],[H-.06,'Devant','Pose l’avant du pied et repars aussitôt.',H],[H+.1,'Vers l’arrière','Reviens derrière la ligne, buste droit.',H+TC/2+TV/2]]},{T:H,ap:TC/2+TV/2},
     ()=>{const S=new E1.Suite(s,[.06,0,-d+.09,3],{y:.872,z:-d+.01,a:3,b:[-13,66,13,33],P:12}),A=[0,-d+.09],B=[0,d+.09],q={y0:.872,y1:.958,TC,TV,x:.06};const c=()=>{saute(S,{...q,de:A,a:B});saute(S,{...q,de:B,a:A})};c();const t0=S.t;c();const t1=S.t;c();return S.cles(t0,t1)}) }
  { // CÔTÉ, CÔTÉ
    const s='m',TC=.24,TV=.24,H=TC+TV,d=.13;
    deuxP('corde-cote',{nom:'Corde, côté côté',sexe:s,x:.33,objets:{...obj,t6_ligne:{w:.05,l:.8,z:.08}},cam:{...CAM,az:14,c:[0,1.04,0],h:2.55,l:1.9},debut:H,etapes:[[0,'À droite','Pieds joints d’un côté de la ligne.',.02],[.1,'Saut','Petit saut latéral, la corde passe dessous.',TC/2+TV/2],[H-.06,'À gauche','Les jambes bougent, le buste reste au milieu.',H],[H+.1,'Retour','Repars tout de suite de l’autre côté.',H+TC/2+TV/2]]},{T:H,ap:TC/2+TV/2},
     ()=>{const S=new E1.Suite(s,{L:[-d+.055,0,.1,2],R:[-d-.055,0,.1,-2]},{y:.955,x:-d*.55,z:.02,a:3,b:[-13,66,13,33],P:12}),A=[-d,.1],B=[d,.1],q={y0:.955,y1:1.042,TC,TV,x:.055,ou:2,xp:.55};const c=()=>{saute(S,{...q,de:A,a:B});saute(S,{...q,de:B,a:A})};c();const t0=S.t;c();const t1=S.t;c();return S.cles(t0,t1)}) }
  { // CORDE EN ARRIÈRE
    const s='f',TC=.24,TV=.26,H=TC+TV;
    deuxP('corde-arriere',{nom:'Corde en arrière',sexe:s,x:.30,y:.14,z:.075,cam:{...CAM,az:48},debut:.02,etapes:[[0,'Appui','Corde au-dessus de la tête, elle part vers l’arrière.',.02],[.1,'Saut','Elle arrive sous les pieds par derrière.',TC/2+TV/2-.05],[.27,'Passage','Saute au moment où elle touche le sol derrière toi.',TC/2+TV/2],[.40,'Remontée','Tourne les poignets vers l’arrière, épaules ouvertes.',H-.06]]},{rope:t=>-360*(t-TC/2-TV/2)/H},
     ()=>{const S=new E1.Suite(s,[.065,0,.1,3],{y:.872,z:.02,a:1,b:[-18,66,13,33],P:12});const c=()=>saute(S,{y0:.872,y1:.960,TC,TV,x:.065,la:1});c();const t0=S.t;c();const t1=S.t;c();return S.cles(t0,t1)}) }
  { // TRIPLE-UNDERS : trois passages pendant le vol
    const s='m',D=M_,ta=.20,tv=.55,T=ta+tv,v0=9.81*tv/2,yb=.988+.028,segA=voie([[0,yb],[ta*.45,yb-.10]],[-v0]),segB=voie([[ta*.45,yb-.10],[ta,yb]],null,[v0]),Y=t=>t<ta*.45?segA(t):t<ta?segB(t):yb+v0*(t-ta)-4.905*(t-ta)**2;
    const L=[],R=[],op={P0:26,P1:42,n:2,lim:.99,h:0,cles:[[.2,[8,18,40]],[.5,[17,30,34]],[.8,[9,18,30]]]};for(let n=-2;n<=3;n++){L.push([n*T,n*T+ta,.055,.115,3,op]);R.push([n*T,n*T+ta,-.055,.115,-3,op])}
    const ap=ta+tv/2,e=.205,vv=720/(2*e),A=voie([[ap+e-T,-360],[ap-e,0],[ap,360],[ap+e,720]],[1500],[1500]),an=t=>{const u=t>ap+e?t-T:t;return A(u)};
    const main=g=>t=>{const a=an(t);return{h:[g*.325,.12,.135],e:[g*.25,-.35,-1],t:[1,0,0]}},c=course({s,D:T,boucle:1,Y,lean:3,pas:{L,R},gain:0,bras:{w:1,L:main(1),R:main(-1)},hd:()=>[-1,0,0],sp:()=>[2,0,0],fin:fin(an)});
    enchaine('triple-unders',{nom:'Triple-unders',sexe:s,boucle:1,lent:.3,objets:obj,fort:['mollets','quadriceps'],aide:['avant-bras','épaules','abdos'],cam:{c:[0,1.22,.03],h:2.95,l:1.95,az:40,el:5},debut:ap,
      etapes:[[0,'Appui','Contact bref sur l’avant du pied, genoux souples.',ta*.45],[ta,'Saut','Saute plus haut, corps gainé, bras le long du corps.',ta+.07],[ap-e-.02,'Trois tours','Les poignets font passer la corde trois fois.',ap],[ap+e+.01,'Réception','Amortis sur l’avant du pied. Maîtrise d’abord les double-unders.',T-.02]],k:c.k,pre:c.pre}) }
}

const tendZ=(s,o,x,y,l=s==='m'?.628:.553)=>{let z=o.p[2]+.6;for(let i=0;i<5;i++){const A=calc(s,{...o,h:[x,y,z]}).p['upperarm01.L'];z=A.z+Math.sqrt(Math.max(.01,l*l-(A.y-y)**2-(A.x-x)**2))}return z};
// ----- RAMEUR -----
{ // RAMEUR
  const s='f',D=F_,ys=.36,yp=ys+.098,b=[.27,.65],T=2.3;
  OBJ.t6_rameur=()=>{const g=new THREE.Group(),r=mesh(new THREE.BoxGeometry(.055,.07,1.75),NOIR,0,.27,-.28);g.add(r);const l=mesh(new THREE.BoxGeometry(.03,.012,1.7),GRIS,0,.31,-.28);g.add(l);
    const a=tige(.022,NOIR);a.relie(V(0,.27,-1.12),V(0,.03,-1.16));g.add(a,mesh(new THREE.BoxGeometry(.5,.035,.06),NOIR,0,.018,-1.16));const c=tige(.028,NOIR);c.relie(V(0,.27,.55),V(0,.12,1.05));g.add(c);
    const f=cyl(.27,.10,GRIS,'x',56);f.position.set(0,.36,1.18);const f2=cyl(.20,.105,NOIR,'x',48);f2.position.copy(f.position);g.add(f,f2,mesh(new THREE.BoxGeometry(.56,.03,.06),NOIR,0,.015,1.0),mesh(new THREE.BoxGeometry(.56,.03,.06),NOIR,0,.015,1.36));for(const z of[1.0,1.36])g.add(post(0,.02,.2,z,NOIR,.05));
    for(const x of[-1,1]){const p=bloc(.13,.02,.31,NOIR,.02);p.rotation.x=-45*D2R;p.position.set(x*.125,.262,.605);g.add(p);const m=mesh(new THREE.TorusGeometry(.055,.009,8,24,Math.PI),GRIS,x*.125,.27,.60);m.rotation.x=45*D2R;g.add(m)}
    const m=tige(.016,NOIR);m.relie(V(0,.5,1.1),V(0,.92,1.0));const e=mesh(new THREE.BoxGeometry(.2,.14,.03),NOIR,0,.96,.98);e.rotation.x=.15;g.add(m,e,mesh(new THREE.BoxGeometry(.16,.1,.034),BLANC,0,.96,.978));
    const S=bloc(.30,.045,.24,COUS,.05),S2=mesh(new THREE.BoxGeometry(.1,.045,.14),GRIS),h=axe(cyl(.015,.46,BLEU)),ch=tige(.005,ACIER,8);g.add(S,S2,h,ch);
    g.userData.maj=(p,o)=>{S.position.set(0,ys-.0225,o.p[2]-.02);S2.position.set(0,ys-.055,o.p[2]-.02);const q=p.mainL.clone().add(p.mainR).multiplyScalar(.5);h.position.copy(q);ch.relie(q,V(0,.52,1.10))};return g};
  const q=(z,a,sp,hd,P,m,e)=>{const o={p:[0,yp,z],pr:[a],sp:[sp],hd:[hd],f:[.125,b[0],b[1],P,3,0],k:[.03,1,.25],t:IN,w:[0],c:.95,g:[0,m>.6?6:mix(-8,6,m)],e};const y=.735,Z=tendZ(s,{...o,e:[.6,-.6,-.3]},.18,y),B=loc(o.p,a,[0,.245,.165])[2];return{...o,h:[.18,y+.0*m,mix(B,Z,m)]}};
  const d=[.6,-.7,-.3],f=[.62,-.35,-1],zf=-.292,cam={c:[0,.60,.09],h:1.5,l:2.95,az:70,el:9},obj={t6_rameur:1};
  const tir=(a,m)=>q(zf,a,mix(2,5,cl(a/22)),mix(8,-9,ss(-17,22,a)),-42,m,mx(f,d,m));
  // d'une position à l'autre, assez d'images pour que la poignée reste à hauteur
  const suite=L=>{const K=[],F=voie(L);for(let i=0;i<L.length-1;i++){const[t0]=L[i],[t1]=L[i+1],n=Math.max(1,Math.round((t1-t0)/.09));for(let j=0;j<n;j++){const t=t0+(t1-t0)*j/n;K.push([t,tir(...F(t))])}}K.push([L.at(-1)[0],K[0][1]]);return K};
  pret('rameur-bras-seuls',{nom:'Rameur, bras seuls',sexe:s,boucle:1,lent:.8,objets:obj,fort:['dorsaux','biceps'],aide:['trapèzes','avant-bras'],cam,debut:.75,n:[[],[],[],[]],
   etapes:[[0,'Bras longs','Jambes tendues, buste légèrement en arrière, bras tendus.',.05],[.2,'Tirage','Tire la poignée vers les côtes, coudes près du corps.',.5],[.66,'Fin','Poignets plats, épaules basses.',.78],[.9,'Retour','Tends les bras sans bouger le dos.',1.4]]},()=>suite([[0,[-13,1]],[.12,[-13,1]],[.68,[-13,0]],[.82,[-13,0]],[1.7,[-13,1]],[1.95,[-13,1]]]));
  pret('rameur-dos-bras',{nom:'Rameur, dos et bras',sexe:s,boucle:1,lent:.8,objets:obj,fort:['dorsaux','lombaires'],aide:['ischios','biceps','trapèzes'],cam,debut:.05,n:[[],[],[],[]],
   etapes:[[0,'Départ','Jambes tendues, buste penché depuis les hanches, bras longs.',.05],[.15,'Bascule','Ouvre le dos en premier, les bras restent tendus.',.5],[.7,'Tirage','Puis tire les bras vers les côtes.',.98],[1.1,'Retour','Tends les bras, puis penche le buste.',1.75]]},()=>suite([[0,[20,1]],[.12,[20,1]],[.42,[4,1]],[.62,[-8,.94]],[.76,[-13,.55]],[.94,[-15,0]],[1.04,[-15,0]],[1.26,[-14,.6]],[1.46,[-11,1]],[1.66,[-3,1]],[2.2,[20,1]],[2.4,[20,1]]]));
  pret('rameur-pause-avant',{nom:'Rameur, pause en avant',sexe:s,boucle:1,lent:.8,objets:obj,fort:['quadriceps','dorsaux','fessiers'],aide:['ischios','lombaires','trapèzes','biceps'],cam,debut:.6,n:[[],[],[],[]],
   etapes:[[0,'Pause','Tibias verticaux, bras longs, dos long. Compte deux secondes.',.6],[1.4,'Poussée','Pousse d’abord les jambes, le buste reste penché.',1.78],[1.92,'Finition','Ouvre le dos, puis tire les bras.',2.3],[2.4,'Retour','Bras, buste, puis jambes, jusqu’à la pause suivante.',2.9]]},()=>{const P=1.4,A=q(.185,30,6,-14,-26,1,d);
   return[[0,A],[P/2,{...A,sp:[4.5]}],[P,A],[P+.22,q(.06,30,6,-14,-34,1,d)],[P+.42,q(-.11,23,5,-11,-41,1,d)],[P+.60,q(-.245,4,3,-2,-42,1,d)],[P+.72,q(-.285,-9,2,4,-42,.55,mx(d,f,.6))],[P+.84,q(zf,-17,2,8,-42,.04,f)],[P+.95,q(zf,-18,2,8,-42,.0,f)],[P+1.12,q(zf,-14,2,6,-42,.60,mx(d,f,.6))],[P+1.26,q(-.291,-4,3,2,-42,1,d)],[P+1.46,q(-.27,17,5,-8,-42,1,d)],[P+1.75,q(-.11,27,6,-13,-40,1,d)],[P+2.05,q(.10,30,6,-14,-31,1,d)],[P+2.35,A]]});
}// ----- VÉLO ELLIPTIQUE -----
{
  // manivelle à l'arrière (cy, cz, r), barre rigide de longueur LB, levier oscillant devant (pivot pv, bas l) ; la pédale est à la fraction fr de la barre
  const cy=.40,cz=-.64,r=.20,LB=1.18,fr=.63,pv=[.96,.60],l=.56,xp=.125,xl=.31,GH=.45,GB=.20;
  const meca=f=>{const C_=[cy+r*c_(f),cz+r*s_(f)];let a=-40,b=40;const E=t=>[pv[0]-l*c_(t),pv[1]+l*s_(t)],d=t=>Math.hypot(E(t)[0]-C_[0],E(t)[1]-C_[1])-LB;for(let i=0;i<30;i++){const m=(a+b)/2;d(m)>0?b=m:a=m}const th=(a+b)/2,e=E(th),P=[mix(C_[0],e[0],fr),mix(C_[1],e[1],fr)],in_=Math.atan2(C_[0]-e[0],e[1]-C_[1])/D2R;
    const u=[c_(th),-s_(th)],v=[-s_(th),-c_(th)],K=[pv[0]+GH*u[0],pv[1]+GH*u[1]],H=[K[0]+GB*(v[0]*.9+u[0]*.25),K[1]+GB*(v[1]*.9+u[1]*.25)];return{C_,E:e,P,in_,th,K,H,u}};
  OBJ.t6_elliptique=()=>{const g=new THREE.Group(),add=(A,B,q,m)=>{const t=tige(q,m);t.relie(V(...A),V(...B));g.add(t);return t};
    const w=cyl(.30,.07,GRIS,'x',64);w.position.set(0,cy,cz);const w2=cyl(.22,.075,NOIR,'x',56);w2.position.copy(w.position);g.add(w,w2);
    add([0,.06,cz-.1],[0,.06,.80],.030,NOIR);add([0,.06,.80],[0,1.36,.80],.030,NOIR);for(const x of[-.055,.055])add([x,.06,cz],[x,cy,cz],.018,NOIR);for(const z of[cz-.12,.82])g.add(mesh(new THREE.BoxGeometry(.60,.045,.07),NOIR,0,.028,z));
    add([-xl,pv[0],pv[1]],[xl,pv[0],pv[1]],.018,NOIR);add([0,pv[0],pv[1]],[0,pv[0],.80],.022,NOIR);
    const e=mesh(new THREE.BoxGeometry(.24,.16,.035),NOIR,0,1.40,.775);e.rotation.x=-.35;const e2=mesh(new THREE.BoxGeometry(.19,.11,.038),BLANC,0,1.40,.772);e2.rotation.x=-.35;g.add(e,e2);
    add([-.15,1.20,.48],[.15,1.20,.48],.015,GRIS);add([0,1.20,.48],[0,1.14,.80],.018,NOIR);for(const x of[-.15,.15])add([x,1.20,.48],[x,1.30,.43],.015,GRIS);
    const L=['L','R'].map(c=>{const s=c==='L'?1:-1,m=tige(.018,GRIS),b=tige(.020,NOIR),lv=tige(.017,GRIS),k=tige(.017,GRIS),h=tige(.020,BLEU),t=tige(.014,GRIS),p=bloc(.14,.03,.36,NOIR,.03),a=cyl(.035,.05,NOIR);a.position.set(s*xl,...pv);g.add(m,b,lv,k,h,t,p,a);return[s,m,b,lv,k,h,t,p]});
    g.userData.maj=(p,o)=>{const f0=o.B[0];w2.rotation.x=f0*D2R;for(const[s,m,b,lv,k,h,t,pd]of L){const q=meca(f0+(s>0?0:180)),x=s*xp;m.relie(V(s*.075,cy,cz),V(s*.075,...q.C_));b.relie(V(x,...q.C_),V(x,...q.E));t.relie(V(x,...q.E),V(s*xl,...q.E));lv.relie(V(s*xl,...q.E),V(s*xl,...q.K));const d=[q.H[0]-q.K[0],q.H[1]-q.K[1]];k.relie(V(s*xl,...q.K),V(s*xl,q.K[0]+d[0]*.75,q.K[1]+d[1]*.75));const G=V(0,q.u[0],q.u[1]);h.relie(V(s*xl,...q.H).addScaledVector(G,-.09),V(s*xl,...q.H).addScaledVector(G,.10));
      pd.position.set(x,q.P[0]+.033,q.P[1]-.075);pd.rotation.x=q.in_*D2R}};return g};
  // f : angle de la manivelle gauche ; sol = hauteur de la semelle au-dessus de la barre
  const pose=(s,f,{y,a=4,tr=6,fixe=0,sp=3})=>{const D=DIM[s],o={p:[0,y+.012*c_(2*f+20),-.02],pr:[a,1.5*s_(f),1.2*c_(f)],sp:[sp,-tr*s_(f),0],hd:[-a-sp*.4,(tr-1.5)*s_(f)*.8,0],B:[f],c:1,w:[0]};
    for(const[c,g,q0]of[['L',1,f],['R',-1,f+180]]){const q=meca(q0),P=q.in_;o['f'+c]=[g*xp,q.P[0]+.052*c_(P)-.055*s_(P)+.0,q.P[1]+.052*s_(P)+.055*c_(P)-.02,P,g*2,0];o['k'+c]=[g*.06,.25,1];
      if(fixe){o['h'+c]=[g*.15,1.255,.445];o['e'+c]=[g*.35,-1,-.5];o['t'+c]=[0,.9,-.45]}else{o['h'+c]=[g*xl,...q.H];o['e'+c]=[g*.6,-1,-.45];o['t'+c]=[0,q.u[0],q.u[1]]}}return o};
  const cles=(s,T,sens,x)=>()=>{const n=24;return Array.from({length:n+1},(_,i)=>[T*i/n,pose(s,sens*360*i/n,x)])};
  const o=(s,nom,x)=>({nom,sexe:s,boucle:1,lent:.7,objets:{t6_elliptique:1},cam:{c:[0,s==='m'?1.04:.98,-.02],h:s==='m'?2.4:2.25,l:2.4,az:62,el:7},n:[[],[],[],[]],...x});
  pret('elliptique',o('m','Vélo elliptique',{debut:.3,fort:['quadriceps','fessiers'],aide:['ischios','mollets','dorsaux','triceps'],etapes:[[0,'Position','Buste droit, pieds bien à plat sur les pédales, regard devant.',.02],[.28,'Pousse','Pousse une jambe vers le bas et l’arrière, genou souple.',.38],[.55,'Bras','La main opposée au pied avant tire, l’autre pousse.',.68],[.85,'Rythme','Mouvement rond et continu, épaules basses.',.95]]}),cles('m',1.1,1,{y:1.265}));
  pret('elliptique-arriere',o('m','Elliptique en arrière',{debut:.3,fort:['quadriceps','fessiers'],aide:['ischios','mollets'],etapes:[[0,'Position','Buste droit, genoux un peu plus fléchis, bassin plus bas.',.02],[.3,'Recule','Les pédales tournent dans l’autre sens, pousse avec les talons.',.42],[.62,'Alterne','Une jambe se tend devant, l’autre remonte derrière.',.74],[.9,'Contrôle','Garde le buste au-dessus du bassin.',1.05]]}),cles('m',1.2,-1,{y:1.205,a:4,sp:2}));
  pret('elliptique-jambes',o('f','Elliptique, jambes seules',{debut:.3,fort:['quadriceps','fessiers'],aide:['ischios','mollets','abdos'],etapes:[[0,'Position','Lâche les poignées mobiles, mains légères sur les poignées fixes.',.02],[.3,'Pousse','Les jambes font tout le travail, pieds à plat.',.4],[.6,'Gainage','Ventre serré, buste droit, sans te balancer.',.8]]}),cles('f',1.1,1,{y:1.165,a:5,tr:1.5,fixe:1}));
  pret('elliptique-bras',o('m','Elliptique, bras seuls',{debut:.4,lent:.7,fort:['dorsaux','pectoraux'],aide:['biceps','triceps','épaules','obliques'],etapes:[[0,'Position','Pieds posés sur les pédales, sans pousser.',.02],[.3,'Tire','Une main tire vers toi, l’épaule recule.',.42],[.75,'Pousse','L’autre main pousse, le dos accompagne.',.95],[1.05,'Rythme','Les jambes suivent, elles ne travaillent pas.',1.25]]}),cles('m',1.4,1,{y:1.255,a:7,tr:15,sp:4}));
}
// ----- HALTÉROPHILIE -----
{
  // replace les pieds l'un après l'autre, à petits pas, sans glisser : de A vers B
  const replace=(t,o,A,B)=>{const m=(a,c)=>c==='L'?a:mir.f(a),mi=(a,b)=>a.map((v,i)=>i===1?.028:i===3?10:(v+b[i])/2),s=(fL,fR)=>({...o,f:undefined,fL,fR}),nt=q=>{const r={...q};delete r.f;return r};
    return[[t,s(m(A,'L'),m(A,'R'))],[t+.14,s(m(mi(A,B),'L'),m(A,'R'))],[t+.28,s(m(B,'L'),m(A,'R'))],[t+.36,s(m(B,'L'),m(A,'R'))],[t+.50,s(m(B,'L'),m(mi(A,B),'R'))],[t+.64,s(m(B,'L'),m(B,'R'))]].map(([a,q])=>[a,nt(q)])};
  { // ÉPAULÉ-JETÉ : l'épaulé complet du lot S1, puis le jeté debout du lot E2
    const base=EX.find(e=>e.id==='epaule-debout').k,pl=[];{let c={};for(const[t,o]of base){c={...c,...o};pl.push([t,c])}}
    const en=t=>pl.find(q=>Math.abs(q[0]-t)<1e-6)[1],rot=(v,a)=>[v[0],v[1]*c_(a)-v[2]*s_(a),v[1]*s_(a)+v[2]*c_(a)];
    const refait=(o,p,a,plus_={})=>{const l=rot(plus(o.h,o.p,-1),-o.pr[0]),d=a-o.pr[0],w=o.w?.[1]?[o.w[0],o.w[1],...rot(o.w.slice(2),d)]:o.w;return{...o,p,pr:[a],h:plus(rot(l,a),p),e:rot(o.e,d),w:w||[0],...plus_}};
    const f1=[.18,0,.147,0,18,0],f0=pl[0][1].f,k=[.40,0,1],rk1=en(2.35),P1=[0,.405,-.165],sq=(u,o={})=>refait(rk1,mx([0,.985,.0],P1,u),mix(3,21,u),{f:f1,k,hd:[mix(-2,-14,u)],...o});
    const T0=pl.filter(q=>q[0]<=1.62),rec=[[1.78,1.0,-.01,-1,[.15,0,.146,18,14,0]],[1.86,.93,-.035,3,[.162,.022,.147,10,16,0]],[1.92,.86,-.06,6,[.172,.022,.147,4,17,0]],[1.98,.775,-.085,10,[.18,.004,.147,0,18,0]],[2.04,.69,-.108,13,f1],[2.11,.60,-.130,16,f1],[2.18,.525,-.148,18.5,f1]].map(([t,y,z,a,f])=>[t,refait(en(t),[0,y,z],a,{f,k,hd:[-8]})]);
    const up=[[2.62,1],[2.8,.93],[3.0,.78],[3.2,.56],[3.4,.33],[3.6,.14],[3.85,0]].map(([t,u])=>[t,sq(u)]);
    // jeté
    const x=.34,rk=(p,a,o={})=>({p,pr:[a],hd:[-3],h:loc(p,a,[x,.512,.108]),e:[.10,-.26,.26],w:[0,1,0,.9,-.15],c:.75,g:[8,13],t:IN,f:f1,k,...o}),f2=[.205,0,.147,0,20,0],R0=rk([0,.984,0],0),hau={p:[0,.978,0],pr:[1],hd:[2],h:[x,2.10,.02],e:[1,-.3,.35],w:[0,1,0,.75,-.65],c:1,g:[10,0],f:f2,k,t:IN};
    const J=[[0,R0],[.36,rk([0,.878,-.005],1)],[.42,rk([0,.878,-.005],1)],[.58,rk([0,1.036,.012],-3,{f:[.18,0,.147,24,18,0],hd:[-9],g:[9,13]})],
      [.69,{...hau,p:[0,1.042,.01],pr:[-4],hd:[-12],f:[.183,.004,.147,30,18,0],h:[x,1.70,.165],e:[.35,-.45,.4],w:[0,1,0,.9,-.25],c:.85,g:[10,8]}],
      [.78,{...hau,p:[0,.995,.0],pr:[-3],hd:[-10],f:[.192,.03,.147,18,19,0],h:[x,1.85,.12],e:[.7,-.5,.4],w:[0,1,0,.85,-.45],g:[10,3]}],
      [.86,{...hau,p:[0,.918,-.02],pr:[1],hd:[-4],f:[.203,.012,.147,8,20,0],h:[x,1.935,.065],e:[.9,-.4,.4],w:[0,1,0,.78,-.6]}],
      [.95,{...hau,p:[0,.862,-.04],pr:[4],hd:[-2],h:[x,1.965,.035]}],[1.1,{...hau,p:[0,.850,-.045],pr:[5],h:[x,1.955,.035]}],[1.25,{...hau,p:[0,.850,-.045],pr:[5],h:[x,1.955,.035]}],[1.95,hau],[2.7,hau],
      [3.0,{...hau,hd:[-7],p:[0,.978,.01],pr:[-3],h:[x,1.88,.12],e:[.7,-.5,.4],w:[0,1,0,.85,-.45],g:[10,3]}],[3.2,{...hau,hd:[-9],p:[0,.973,.01],pr:[-4],h:[x,1.70,.165],e:[.35,-.45,.4],w:[0,1,0,.9,-.25],c:.85,g:[10,8]}],[3.4,rk([0,.948,0],-1,{f:f2,hd:[-6]})],[3.52,rk([0,.938,-.002],0,{f:f2})],[3.95,rk([0,.978,0],0,{f:f2})]];
    const dj=5.0,df=dj+4.3-4.0,fin=pl.filter(q=>q[0]>=4.0).map(([t,o])=>[+(t+df).toFixed(3),{...o,f:f2,k}]),tf=fin.at(-1)[0];
    enchaine('clean-and-jerk',{nom:'Épaulé-jeté (clean and jerk)',sexe:'m',lent:.45,objets:{barre:1},fort:['fessiers','quadriceps','épaules'],aide:['trapèzes','triceps','ischios','lombaires','mollets','abdos'],cam:{c:[0,1.16,0],h:2.75,l:2.2,az:48,el:7},debut:dj+1.05,
     etapes:[[0,'Tirage','Dos plat, pousse le sol, puis étends tout le corps d’un coup.',1.60],[1.74,'Épaulé','Passe sous la barre, coudes hauts, et remonte.',2.45],[3.9,'Souffle','Debout, barre sur les épaules, reprends ton souffle.',4.6],[dj,'Flexion','Plie droit, talons au sol, buste vertical.',dj+.39],[dj+.44,'Jeté','Tends les jambes et passe sous la barre, bras tendus.',dj+1.05],[dj+1.35,'Debout','Redresse-toi, stabilise, puis redescends la barre.',dj+2.3]],
     k:[...T0,...rec,[2.38,sq(1)],[2.5,sq(1.02)],...up,[4.2,sq(0)],[4.55,{...R0,p:[0,.987,0]}],[dj,R0],...J.slice(1).map(([t,o])=>[+(dj+t).toFixed(3),o]),...fin.slice(0,-1),...replace(tf,fin.at(-1)[1],f2,f0),[tf+.9,pl[0][1]]],
     pre:tendre('m',[[0,1],[1.6,1],[1.72,0],[dj+.82,0],[dj+.97,-1],[dj+2.7,-1],[dj+2.95,0],[df+5.05,0],[df+5.3,1],[tf+.9,1]],[.645,.607])});
  }
  { // ARRACHÉ COMPLET : tirage de l'arraché debout du lot E2, réception en squat bras tendus
    const s='f',x=.44,f=[.13,0,.12,0,12,0],f1=[.17,0,.12,0,18,0],k1=[.38,0,1],o={k:[.3,0,1],t:IN,c:1};
    const F=u=>{const a=mix(1,27,u);return{p:mx([0,.900,.0],[0,.37,-.165],u),pr:[a],sp:[mix(0,-5,u)],hd:[mix(0,-14,u)],f:f1,k:k1,h:[x,mix(1.875,1.30,u),mix(.02,.035,u)],e:[1,-.4,mix(-.2,-.45,u)],t:IN,w:[-14],c:1,g:[8,0]}};
    const M=[{p:[0,.492,-.235],pr:[58],sp:[0],hd:[-32],f,...o,h:[x,.225,.145],e:[1,0,-.4],w:[0],g:[0,0]},
     {p:[0,.735,-.215],pr:[51],hd:[-28],h:[x,.505,.166]},{p:[0,.825,-.055],pr:[19],hd:[-9],h:[x,.76,.158],e:[1,0,-.3]},
     {p:[0,.972,.008],pr:[-5],hd:[-2],f:[.13,0,.12,32,12,0],h:[x,.945,.145],e:[1,.15,-.3],g:[10,0]},
     {p:[0,.955,.0],pr:[-4],f:[.135,0,.12,26,13,0],h:[x,1.13,.165],e:[1,.4,-.4],g:[14,0]},
     {p:[0,.885,-.03],pr:[2],hd:[-4],f:[.150,.022,.12,14,15,0],k:[.34,0,1],h:[x,1.28,.182],e:[.85,.45,-.6],g:[12,0]},
     {p:[0,.79,-.065],pr:[9],hd:[-8],f:[.165,.018,.12,5,17,0],h:[x,1.375,.180],e:[.85,.1,-.8],g:[8,0]},
     {p:[0,.665,-.10],pr:[16],sp:[-2],hd:[-10],f:f1,k:k1,h:[x,1.425,.13],e:[1,-.25,-.7],g:[8,0]},
     {p:[0,.535,-.135],pr:[21.5],sp:[-4],hd:[-12],h:[x,1.41,.08],e:[1,-.35,-.5],w:[-10],g:[8,0]},
     {p:[0,.425,-.158],pr:[25],sp:[-5],hd:[-14],h:[x,1.35,.048],e:[1,-.4,-.45],w:[-14],g:[8,0]}],pl=[];{let c={};for(const m of M){c={...c,...m};pl.push(c)}}
    const T1=[.55,1.15,1.42,1.60,1.71,1.80,1.88,1.965,2.05,2.15],H0=F(0),d=.9,b={f:f1,k:k1,sp:[0]},up=[[2.75,1],[2.95,.92],[3.15,.77],[3.35,.56],[3.55,.34],[3.75,.15],[4.0,0]].map(([t,u])=>[t,F(u)]);
    const E0=M[6],desc=[[4.0,H0],[4.3,{...pl[7],...b,p:[0,.9,0],pr:[1],hd:[0],h:[x,1.70,.10],w:[-10]}],[4.52,{...pl[6],...b,p:[0,.9,-.005],pr:[1],hd:[0],h:[x,1.51,.175],w:[0]}],[4.72,{...pl[5],...b,p:[0,.9,-.005],pr:[2],hd:[0],h:[x,1.33,.19]}],[4.9,{...pl[4],...b,p:[0,.895,-.01],pr:[4],hd:[-2],h:[x,1.13,.175],g:[6,0]}],[5.15,{...pl[3],...b,p:[0,.872,-.045],pr:[12],hd:[-6],h:[x,.82,.16],e:[1,0,-.3],g:[0,0]}],[5.75,{...pl[1],...b}]].map(([t,o])=>[+(t+d).toFixed(3),o]),tf=6.45+d;
    enchaine('snatch-complet',{nom:'Arraché complet (snatch)',sexe:s,objets:{barre:1},lent:.4,fort:['fessiers','quadriceps','épaules'],aide:['trapèzes','ischios','lombaires','mollets','abdos'],cam:{c:[0,.98,.0],h:2.6,l:2.2,az:47,el:8},debut:2.35,
     etapes:[[0,'Départ','Prise large, dos plat, épaules au-dessus de la barre.',.2],[.55,'Tirage','Pousse le sol, la barre reste tout près du corps.',1.42],[1.45,'Extension','Étends les hanches, puis tire les coudes vers le haut.',1.71],[1.82,'Réception','Passe dessous en squat complet, bras tendus.',2.3],[2.75,'Remontée','Redresse-toi, barre au-dessus de la nuque.',3.7]],
     k:[[0,pl[0]],...pl.map((q,i)=>[T1[i],q]),[2.28,F(1)],...up,...desc,...replace(tf,{...pl[0],...b,k:k1},f1,f),[tf+.9,pl[0]]],
     pre:tendre(s,[[0,1],[1.54,1],[1.67,0],[1.98,0],[2.15,-1],[3.95+d,-1],[4.2+d,0],[5.05+d,0],[5.3+d,1],[tf+.9,1]],[.551,.558])});
  }
}
{ // FENTES ALTERNÉES : grand pas devant, genou arrière près du sol, retour en poussant du talon avant
  const s='f',Y=.898,zf=1.05,x=.088;
  E1.saut('fentes-alternees',{nom:'Fentes alternées',sexe:s,boucle:1,lent:.85,fort:['quadriceps','fessiers'],aide:['ischios','mollets','abdos'],cam:{c:[0,.80,.42],h:1.95,l:1.95,az:62,el:7},debut:1.32,
   etapes:[[0,'Départ','Debout, pieds à largeur de hanches, buste droit.',.1],[.3,'Grand pas','Avance une jambe, talon d’abord.',.74],[.9,'Descente','Genou arrière près du sol, genou avant au-dessus du pied.',1.32],[1.45,'Poussée','Repousse avec le talon avant pour revenir debout.',1.9],[2.35,'Change','Même geste avec l’autre jambe.',3.67]]},
   ()=>{const S=new E1.Suite(s,[x,0,.1,4],{y:Y,z:.03,a:1,b:[2,14,8],P:0}),W=c=>[c==='L'?x:-x,0,zf,c==='L'?4:-4],Z=c=>[c==='L'?x:-x,0,.1,c==='L'?4:-4],px=c=>c==='L'?1:-1;
    const c=(A,B)=>{const g=px(A);
     S.n(.18,{y:Y,x:0,z:.032,a:1,b:[2,14,8],P:0}).n(.14,{y:Y-.004,x:-g*.045,z:.045,a:2,['P'+A]:16,dec:A}).n(.22,{y:.878,x:-g*.045,z:.17,a:4,['c'+A]:[g*x,.10,.36,14],['b'+A]:[-6,16,8],['b'+B]:[14,24,8],['P'+B]:4})
      .n(.22,{y:.80,x:-g*.02,z:.36,a:5,['c'+A]:[g*x,.075,.84,-14],['P'+B]:22}).n(.12,{y:.725,x:0,z:.45,a:5,['P'+A]:-11,['P'+B]:36,pose:{[A]:W(A)}}).n(.10,{y:.645,z:.495,a:6,['P'+A]:0,['P'+B]:46,['b'+A]:[-14,22,8],['b'+B]:[24,34,8]})
      .n(.28,{y:.478,x:0,z:.548,a:7,['P'+B]:60}).n(.14,{y:.478,z:.548,a:7,['P'+B]:60}).n(.22,{y:.63,z:.50,a:7,['P'+B]:48,['b'+A]:[-10,20,8],['b'+B]:[18,30,8]}).n(.15,{y:.71,x:-g*.012,z:.455,a:6,['P'+A]:4,['P'+B]:32}).n(.05,{y:.742,z:.43,dec:A,['P'+A]:10})
      .n(.09,{['c'+A]:[g*x,.075,.84,4]}).n(.17,{y:.865,x:-g*.035,z:.165,a:4,['c'+A]:[g*x,.10,.53,4],['P'+B]:9}).n(.20,{y:Y-.006,x:-g*.03,z:.06,a:2,['c'+A]:[g*x,.045,.20,8],['P'+B]:0,b:[2,14,8]}).n(.12,{y:Y-.002,x:-g*.01,z:.035,a:1,['P'+A]:4,pose:{[A]:Z(A)}}).n(.10,{y:Y,x:0,z:.03,a:1,P:0})};
    c('L','R');const t0=S.t;c('R','L');c('L','R');const t1=S.t;c('R','L');return S.cles(t0,t1)});
}
{ // WALL WALK : ventre au mur, petits pas en diagonale (un pied, la main opposée), jambes presque tendues. Remplace celui du lot S1
  for(let i;(i=EX.findIndex(e=>e.id==='wall-walk'))>=0;)EX.splice(i,1);
  const s='f',D=F_,zw=-1.0,x=.17,xf=.09,LG_=.822,AR=th=>.504,T0=.7,T1=6.9,T2=8.0,T3=13.0,TT=13.6;
  const cles=()=>{
    const pf=th=>mix(-4,34,ss(-5,60,th)),mur=P=>P<90?Math.max(0,.215*c_(P)):-.078*c_(P),TH=voie([[0,-17],[T0,-17],[T1,78],[T2,78],[T3,-17],[TT,-17]]),le=th=>SH.f[1]+.058*ss(5,80,th);
    // géométrie idéale : épaules au-dessus des mains, corps droit d'inclinaison th
    const ideal=th=>{const P=90+th+pf(th),yS=.036+AR(th),L=le(th)+LG_,ay=yS+L*s_(th),b=ay+D.by*c_(P)-D.bz*s_(P),za=zw+mur(P)+.004-(D.by*s_(P)+D.bz*c_(P));return{P,yb:b,za,Hz:za+L*c_(th)+mix(0,.02,ss(20,75,th))}};
    const lo=[T0,T1],PA=.62,pal=(f,ph,n=.46)=>{const c=k=>(k+ph)*PA,val=k=>f(cl(c(k)+PA*(1+n)/2-PA*.25,0,TT));return t=>{const u=t/PA-ph,k=Math.floor(u),r=u-k;if(r<=n)return[val(k),0];const q=(r-n)/(1-n),a=val(k),b=val(k+1);return[a+(b-a)*ss(0,1,q),Math.sin(Math.PI*q)*Math.min(1,Math.abs(b-a)/.03)]}};
    const fy=t=>ideal(TH(t)).yb,hz=t=>ideal(TH(t)).Hz,G={fL:pal(fy,0),hR:pal(hz,.12),fR:pal(fy,.5),hL:pal(hz,.62)},K=[],N=340;
    // inclinaison du pied selon sa hauteur
    const Pt=(()=>{const T=[];for(let a=-20;a<=80;a+=1)T.push([ideal(a).yb,ideal(a).P]);return y=>{let i=0;while(i<T.length-2&&y>T[i+1][0])i++;return mix(T[i][1],T[i+1][1],cl((y-T[i][0])/(T[i+1][0]-T[i][0])))}})();
    let p=[0,.5,0];
    for(let i=0;i<=N;i++){const t=TT*i/N,g=Object.fromEntries(Object.entries(G).map(([k,f])=>[k,f(t)])),Hz=(g.hL[0]+g.hR[0])/2,an={};
      for(const c of'LR'){const y=g['f'+c][0],P=Pt(y),b=[y,zw+mur(P)+.004+.05*g['f'+c][1]];an[c]={P,b,a:[b[0]-(D.by*c_(P)-D.bz*s_(P)),b[1]-(D.by*s_(P)+D.bz*c_(P))]}}
      const A=[(an.L.a[0]+an.R.a[0])/2,(an.L.a[1]+an.R.a[1])/2]; // cheville moyenne [y, z]
      // épaule sur l'arc des bras, à la distance du corps droit
      let th=TH(t),S;const lib=.05*Math.max(g.fL[1],g.fR[1])*0;for(let j=0;j<3;j++){const L=le(th)+LG_,AR_=AR(TH(t));const S_=f=>[.036+AR_*c_(f),Hz+AR_*s_(f)],d=f=>Math.hypot(S_(f)[0]-A[0],S_(f)[1]-A[1])-L,f0=-mix(0,.02,ss(20,75,TH(t)))/AR_/D2R;let f=f0;for(let k=0;k<8;k++){const g_=(d(f+.2)-d(f))/.2;f-=.6*(d(f)*g_/(g_*g_+9e-6)+.12*(f-f0)*(9e-6/(g_*g_+9e-6)))}for(let k=0;k<40&&d(f)>.012;k++)f-=.25;S=S_(f);th=Math.atan2(A[0]-S[0],S[1]-A[1])/D2R}
      const u=[s_(th),-c_(th)],dl=((an.L.a[0]-A[0])*u[0]+(an.L.a[1]-A[1])*u[1]),ro=-cl(Math.asin(cl(dl/.093,-1,1))/D2R*.75,-11,11),X=.026*(g.hL[1]*-1+g.hR[1]);
      let o={pr:[90+th,0,ro],sp:[mix(0,-5,ss(40,78,th)),0,-ro],hd:[mix(-10,-22,ss(-10,60,th))],t:IN,w:PLAT,c:.02,g:[mix(0,8,ss(20,75,th)),0]};
      for(const[c,q]of[['L',1],['R',-1]]){o['h'+c]=[q*x,.036+.045*g['h'+c][1],g['h'+c][0]];o['e'+c]=[q*.8,mix(.45,.1,ss(-5,50,th)),mix(-1,-.8,ss(-5,50,th))]}
      p=[X,S[0]+.45*u[0],S[1]+.45*u[1]];for(let j=0;j<5;j++){const v=calc(s,{...o,p}).p,m=v['upperarm01.L'].clone().add(v['upperarm01.R']).multiplyScalar(.5);p=[p[0]+X-m.x,p[1]+S[0]-m.y,p[2]+S[1]-m.z]}
      o.p=p;for(const[c,q]of[['L',1],['R',-1]]){o['f'+c]=[q*xf,...an[c].b,an[c].P,0,0];o['k'+c]=[q*.12,-c_(th),-s_(th)]}
      K.push([t,o])}
    K[N][1]=K[0][1];return K};
  pret('wall-walk',{nom:'Wall walk, montée au mur',sexe:s,boucle:1,objets:{mur:{z:zw,l:2.0,h:2.3}},fort:['épaules','abdos'],aide:['triceps','trapèzes','fessiers','quadriceps'],cam:{c:[0,.95,-.3],h:2.35,l:2.35,az:66,el:7},debut:3.6,n:[[],[],[],[]],
   etapes:[[0,'Départ','Planche, pieds contre le mur, ventre serré.',.2],[.7,'Montée','Les pieds marchent sur le mur, les mains avancent par petits pas.',3.4],[6.6,'Haut','Ventre près du mur, bras tendus, fessiers serrés.',7.4],[8.0,'Descente','Redescends lentement, par petits pas.',10.6]]},cles);
}
}
{ // ===== outils repris de S6 =====
// Squelette sans image (mêmes calculs que le personnage) : place le corps à partir de ses appuis
const SK={},sk=s=>SK[s]??=(()=>{const q=Object.create(Perso.prototype);q.h={};for(const k of OS)q.h[k]=V(...C[s].h[k]);q.bones=OS.map(()=>({matrixWorld:{compose(){}}}));q.repos();return q})();
const calc=(s,o)=>{const q=sk(s);q.err=q.pose(piste([[0,o],[1,o]]).K[0].o);return q};
const masse=q=>{const p=q.p,c=V();let W=0;const a=(k,w)=>{c.addScaledVector(p[k],w);W+=w},m=(i,j,w,t=.5)=>{a(i,w*(1-t));a(j,w*t)};m('root','spine02',26);m('spine03','spine01',17);a('head',8);for(const s of'LR'){const g=k=>k+'.'+s;m(g('upperleg01'),g('lowerleg01'),10,.43);m(g('lowerleg01'),g('foot'),4.5,.43);m(g('foot'),g('toe1-1'),1.5);m(g('upperarm01'),g('lowerarm01'),2.7);m(g('lowerarm01'),g('wrist'),1.6);a(g('finger3-1'),.6)}return c.divideScalar(W)};
const nv=v=>Array.isArray(v)?V(...v):v.clone(),sg=c=>c==='L'?1:-1,PLAT=[0,1,0,0,1],E3=a=>[0,1,2].map(i=>[].concat(a||[0])[i]||0);
const pt=(q,os,v)=>V(...v).applyQuaternion(q.q[os]).add(q.p[os]).toArray(),dr=(q,os,v)=>V(...v).applyQuaternion(q.q[os]).toArray();
const angles=(qf,r=[0,0,0])=>{const E=new THREE.Euler().setFromQuaternion(qf,'YXZ'),n=(v,z)=>{while(v-z>180)v-=360;while(v-z<-180)v+=360;return v},e=[E.x/D2R,E.y/D2R,E.z/D2R],A=[e,[180-e[0],e[1]+180,e[2]+180]].map(a=>a.map((v,i)=>n(v,r[i]))),d=a=>Math.hypot(...a.map((v,i)=>v-r[i]));return d(A[0])<=d(A[1])?A[0]:A[1]};
const LJ=(s,k=175)=>{const D=sk(s).r.L,a=D.th.length(),b=D.sh.length();return Math.sqrt(a*a+b*b-2*a*b*c_(k))}; // hanche à cheville pour un genou ouvert à k degrés
const hj=(s,o,c)=>V(sk(s).h['upperleg01.'+c].x,0,0).applyQuaternion(euler(...E3(o.pr))).add(V(...o.p));
// pied : appui (avant-pied) à partir de la cheville A et de la rotation F ; et l'inverse
const appuiPied=(s,c,A,F)=>[...sk(s).r[c].ball.clone().applyQuaternion(euler(...F)).add(nv(A)).toArray(),...F];
const cheville=(s,c,f)=>V(...f.slice(0,3)).sub(sk(s).r[c].ball.clone().applyQuaternion(euler(f[3]||0,f[4]||0,f[5]||0)));
// hauteur du bassin pour que la jambe c, pied fixe, ait le genou ouvert à k degrés
const haut=(s,o,c,k=175)=>{const A=cheville(s,c,o['f'+c]),H=hj(s,o,c),L=LJ(s,k);return[o.p[0],A.y+Math.sqrt(Math.max(.01,L*L-(A.x-H.x)**2-(A.z-H.z)**2))-(H.y-o.p[1]),o.p[2]]};
// jambe libre : A = direction de la cuisse, B = direction du tibia (repère du monde), pf = pointe, z = devant du tibia si la jambe est tendue
const patte=(s,o,c,A,B,{pf=0,inv=0,ref,z,oz}={})=>{const q=euler(...E3(o.pr)),D=sk(s).r[c];A=nv(A).normalize();B=nv(B||A).normalize();const hip=hj(s,o,c);
  let x=A.clone().cross(B);if(x.length()<.06||z){const w=z?nv(z):V(0,0,1).applyQuaternion(q);x=B.clone().negate().cross(w)}x.normalize();
  const y=B.clone().negate(),zz=x.clone().cross(y).normalize(),qf=Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,zz)).multiply(euler(pf,0,0)).multiply(euler(0,0,sg(c)*inv)),an=hip.clone().addScaledVector(A,D.th.length()*.998).addScaledVector(B,D.sh.length()*.998),b=an.clone().add(D.ball.clone().applyQuaternion(qf)),k=A.clone().sub(B).addScaledVector(zz,.12);
  return{['f'+c]:[b.x,b.y,b.z,...angles(qf,ref)],['k'+c]:[k.x,k.y,k.z]}};
// bras libre : A = direction du bras, B = direction de l'avant-bras
const bras=(s,o,c,A,B,x={})=>{A=nv(A).normalize();B=nv(B||A).normalize();const[l1,l2]=BR[s],e=x.e?nv(x.e):A.clone().sub(B),r={['e'+c]:e.toArray(),['t'+c]:x.t||[0,0,1],['w'+c]:x.w||[0],['c'+c]:[x.c??.12],['g'+c]:x.g||[0,0]};let H=V(0,1,0),d=A.clone().multiplyScalar(l1).addScaledVector(B,l2*.985);for(let i=0;i<6;i++){const q=calc(s,{...o,...r,['h'+c]:H.toArray()});H=q.p['upperarm01.'+c].clone().add(d)}return{...r,['h'+c]:H.toArray()}};
// les deux bras en miroir dans le repère du buste (x vers l'extérieur, y vers la tête, z devant)
const bras2=(s,o,A,B,x={})=>{const q=calc(s,{...o,h:[.4,1,.3]}).chest.clone(),f=(v,c)=>v&&V(sg(c)*v[0],v[1],v[2]).applyQuaternion(q).toArray(),r={};for(const c of'LR'){const w=x.w&&x.w[1]?[x.w[0],x.w[1],...f(x.w.slice(2),c)]:x.w;Object.assign(r,bras(s,o,c,f(A,c),f(B||A,c),{...x,e:f(x.e,c),t:f(x.t||[0,0,1],c),w}))}return r};
const priere=(s,o,y=-.10,z=.30,W=[0,1,.45])=>{const q=calc(s,{...o,h:[.4,1,.3]}),r={};for(const c of'LR'){const k=sg(c);r['h'+c]=pt(q,'spine01',[k*.022,y,z]);r['e'+c]=dr(q,'spine01',[k,-.75,-.25]);r['t'+c]=dr(q,'spine01',[0,.35,-1]);r['w'+c]=[0,1,...dr(q,'spine01',W)];r['c'+c]=[.03];r['g'+c]=[0,0]}return r};
// inconnues x telles que les écarts F(x) s'annulent (Gauss-Newton amorti)
const resous=(F,x,n=14,h=.4,mx=15)=>{x=[...x];let f=F(x);for(let it=0;it<n&&Math.hypot(...f)>4e-4;it++){const m=x.length,J=x.map((_,j)=>{const y=[...x],hh=Array.isArray(h)?h[j]:h;y[j]+=hh;return F(y).map((v,i)=>(v-f[i])/hh)}),A=Array.from({length:m},(_,a)=>[...Array.from({length:m},(_,b)=>J[a].reduce((t,v,i)=>t+v*J[b][i],a===b?1e-9:0)),-J[a].reduce((t,v,i)=>t+v*f[i],0)]);
  for(let i=0;i<m;i++){let q=i;for(let k=i+1;k<m;k++)if(Math.abs(A[k][i])>Math.abs(A[q][i]))q=k;[A[i],A[q]]=[A[q],A[i]];for(let k=0;k<m;k++)if(k!==i){const g=A[k][i]/A[i][i];for(let c=i;c<=m;c++)A[k][c]-=g*A[i][c]}}
  const d=A.map((l,i)=>cl(l[m]/l[i],-(mx[i]??mx),mx[i]??mx));let t=1;for(;t>.05;t/=2){const y=x.map((v,i)=>v+t*d[i]),g=F(y);if(Math.hypot(...g)<Math.hypot(...f)){x=y;f=g;break}}if(t<=.05)break}return x};
// les angles de pied restent continus d'une clé à l'autre
const lisse=k=>{for(let i=1;i<k.length;i++)for(const c of['fL','fR']){const a=k[i-1][1][c],b=k[i][1][c];if(a&&b&&b.length>3){const[x,y,z]=[b[3]||0,b[4]||0,b[5]||0];k[i][1][c]=[b[0],b[1],b[2],...angles(euler(x,y,z),[a[3]||0,a[4]||0,a[5]||0])]}}return k};
// f:… devient fL et fR, pour que lisse et patte s'y retrouvent
const deux=o=>{const r={};for(const k in o){if(mir[k]&&!CH[k]){const v=[].concat(o[k]);r[k+'L']=v;r[k+'R']=mir[k](v.concat(k==='f'?[0,0,0].slice(0,6-v.length):[]))}}return{...r,...Object.fromEntries(Object.entries(o).filter(([k])=>!(mir[k]&&!CH[k])))}};
const pret=(id,o,f)=>{ajoute(id,{T:[.5,1,.5,1],n:[[],[],[],[]],...o,k:[[0,{}],[1,{}]]});Object.defineProperty(EX[EX.length-1],'k',{configurable:true,enumerable:true,get(){const v=lisse(f());Object.defineProperty(this,'k',{value:v,writable:true,configurable:true,enumerable:true});return v}})};
const pas=(n,f)=>Array.from({length:n+1},(_,i)=>{const u=i/n;return[u,f(u*u*(3-2*u))]}),aller=(id,o,f,n=12)=>pret(id,o,()=>cycle(pas(n,f()),o.T));
const courbe=L=>{const n=L.length,f=(j,t)=>{const v=i=>L[i][1][j]??L[i][1],T=i=>L[i][0],m=i=>{if(i<1||i>n-2)return 0;const a=(v(i)-v(i-1))/(T(i)-T(i-1)),b=(v(i+1)-v(i))/(T(i+1)-T(i));return a*b<=0?0:2*a*b/(a+b)};t=cl(t,T(0),T(n-1));let i=0;while(i<n-2&&t>=T(i+1))i++;const h=T(i+1)-T(i),u=(t-T(i))/h,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*v(i)+(u3-2*u2+u)*h*m(i)+(3*u2-2*u3)*v(i+1)+(u3-u2)*h*m(i+1)};return Array.isArray(L[0][1])?t=>L[0][1].map((_,j)=>f(j,t)):t=>f(0,t)};
const film=(D,pas,f)=>{const n=Math.round(D/pas);return Array.from({length:n+1},(_,i)=>[i*D/n,f(i*D/n)])};
// fait glisser le bassin en x et z pour amener le centre de masse à l'aplomb de [cx,cz] (null = libre)
const aplomb=(s,B,[cx,cz],p=[0,.9,0],n=10)=>{let o=B(p);for(let i=0;i<n;i++){const m=masse(calc(s,o));p=[cx==null?p[0]:p[0]+(cx-m.x),p[1],cz==null?p[2]:p[2]+(cz-m.z)];o=B(p)}return o};
// tapis très mince : les appuis calculés au sol restent visibles dessus
OBJ.t6_tapis=o=>mesh(new THREE.BoxGeometry(o.w,.004,o.l),TAPIS,o.x||0,.002,o.z||0);
const TAP=(w=.8,l=1.9,z=0,x=0)=>({t6_tapis:{w,l,z,x}});

// avant-bras posé : coude en E, poignet en W
const avb=(s,o,c,E,W)=>{let h=o['h'+c]||W;o={...o,['h'+c]:h};for(let i=0;i<5;i++){const q=calc(s,o),S=q.p['upperarm01.'+c],m=nv(W).sub(S).normalize(),e=nv(E).sub(S);e.addScaledVector(m,-e.dot(m)).normalize();calc(s,o={...o,['e'+c]:e.toArray()});const w=sk(s).p['wrist.'+c];h=h.map((v,i)=>v+nv(W).getComponent(i)-w.getComponent(i));o['h'+c]=h}return o};
// amène une articulation à un endroit donné [y,z] en déplaçant le bassin
const cale=(s,B,os,[y,z],p=[0,1,0])=>{let o=B(p);for(let i=0;i<5;i++){const v=calc(s,o).p[os];p=[p[0],p[1]+y-v.y,z==null?p[2]:p[2]+z-v.z];o=B(p)}return o};
const dir=a=>[0,s_(a),c_(a)]; // direction dans le plan de profil : 0 = devant (+z), 90 = vers le haut
// ---- DANSE : positions en dehors, bras arrondis, jambe tendue qui glisse au sol ----
const OU=54,TP=.022,YP=P=>.013*ss(8,45,P); // ouverture des pieds
const PORT={bas:[[.30,-1,.22],[-.42,-.85,.42],[.1,.2,1]],un:[[.55,-.62,.62],[-.80,-.05,.62],[0,1,.15]],deux:[[.93,-.36,.30],[.80,-.24,.62],[0,1,-.25]],cinq:[[.42,.90,.32],[-.52,.84,.06],[0,-.12,-1]],demi:[[.62,-.85,.30],[.30,-.75,.62],[0,.45,1]]};
const AR=n=>PORT[n].flat(); // vecteur de 9 nombres, à faire passer dans une courbe
const portL=(s,o,L,R=L)=>{const q=calc(s,{...o,h:[.4,1,.3]}).chest.clone(),r={};for(const[c,v]of[['L',L],['R',R]]){const f=i=>V(sg(c)*v[i],v[i+1],v[i+2]).applyQuaternion(q);Object.assign(r,bras(s,o,c,f(0),f(3),{t:f(6).toArray(),c:.10}))}return r};
// pied en première : cheville [x,z]
const prem=(s,c,x=.088,z=0,ou=OU,P=0)=>appuiPied(s,c,[sg(c)*x,-DIM[s].by,z],[P,sg(c)*ou,0]);
const genou=(c,ou=OU)=>[sg(c)*s_(ou),0,c_(ou)];
// jambe libre tendue : cheville à l'aplomb de la première + r dans la direction phi (0 devant, 90 côté, 180 derrière) ; le pied se déroule et la pointe reste au sol jusqu'à l'allonge max, puis décolle
const PFM=52,tendue=(s,o,c,phi,r,x={})=>{let j=tendue0(s,o,c,phi,r,x);if(!x.el&&j.haut>.0005&&r>.1){let a=r*.6,b=r;for(let i=0;i<12;i++){const m=(a+b)/2;tendue0(s,o,c,phi,m,x).haut>.0005?b=m:a=m}j=tendue0(s,o,c,phi,a,x)}return j};
const tendue0=(s,o,c,phi,r,{ou=OU,x0=.088,z0=0,el=0,kn=175}={})=>{const H=hj(s,o,c),k=sg(c),L=LJ(s,kn),ux=k*s_(phi),uz=c_(phi);let A=V(k*x0+ux*r,0,z0+uz*r);const h2=(A.x-H.x)**2+(A.z-H.z)**2;A.y=H.y-Math.sqrt(L*L-h2);
  if(el>0){const d=A.clone().sub(H).normalize(),ax=V(0,1,0).cross(V(ux,0,uz)).normalize();A=H.clone().add(d.applyAxisAngle(ax,-el*D2R).multiplyScalar(L))}
  const B=A.clone().sub(H).normalize(),z=V(k*s_(ou),0,c_(ou)),x=B.clone().negate().cross(z).normalize(),y=B.clone().negate(),zz=x.clone().cross(y),Q0=Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,zz)),bl=sk(s).r[c].ball;
  const F=pf=>bl.clone().applyQuaternion(Q0.clone().multiply(euler(pf,0,0))).add(A);
  // pointe : l'avant-pied monte quand la cheville est tendue, les orteils gardent le contact
  let pf=PFM;if(el<=0){let a=-30,b=PFM;const g=q=>F(q).y-TP*ss(18,48,q);if(g(b)<0){for(let i=0;i<24;i++){const m=(a+b)/2;g(m)>0?a=m:b=m}pf=(a+b)/2}}
  const f=F(pf),R=Object.defineProperty({['f'+c]:[f.x,f.y,f.z,...angles(Q0.clone().multiply(euler(pf,0,0)),[0,k*ou,0])],['k'+c]:zz.toArray()},'haut',{value:f.y-TP*ss(18,48,pf)});return R};
const allure={fort:['mollets','quadriceps'],aide:['adducteurs','fessiers']};
OBJ.t6_sol=o=>mesh(new THREE.BoxGeometry(o.w||1.6,.004,o.l||1.6),TAPIS,o.x||0,.002,o.z||0);
// tourne toute la pose autour d'un axe vertical passant par [x,z]
const tourne=(o,a,[x,z])=>{const c=c_(a),q=s_(a),P=v=>[x+(v[0]-x)*c+(v[2]-z)*q,v[1],z-(v[0]-x)*q+(v[2]-z)*c],Dv=v=>[v[0]*c+v[2]*q,v[1],-v[0]*q+v[2]*c],r={...o};for(const k in o){const b=k.replace(/[LR]$/,'');if(b==='p'||b==='h')r[k]=P(o[k]);else if('ket'.includes(b)&&b.length===1)r[k]=Dv(o[k]);else if(b==='f')r[k]=[...P(o[k]),o[k][3],o[k][4]+a,o[k][5]];else if(b==='w'&&o[k].length>4)r[k]=[o[k][0],o[k][1],...Dv(o[k].slice(2))];else if(k==='pr')r[k]=[o[k][0],(o[k][1]||0)+a,o[k][2]||0]}return r};
const miroir=o=>{const r={};for(const k in o){const v=[].concat(o[k]),b=k.slice(0,-1),c=k.slice(-1);if('LR'.includes(c)&&mir[b]){const n=[...v];if(b==='w')while(n.length<5)n.push([0,0,0,0,1][n.length]);r[b+(c==='L'?'R':'L')]=mir[b](n)}else if(k==='p')r.p=[-v[0],v[1],v[2]];else if(['pr','sp','hd'].includes(k))r[k]=[v[0]||0,-(v[1]||0),-(v[2]||0)];else r[k]=o[k]}return r};
// bras tendus vers des mains posées : rapproche le bassin jusqu'à ce que la distance épaule-poignet soit bonne
const LB={};for(const s of'mf'){const q=sk(s).r.L;LB[s]=q.ua.length()+q.fa.length()}
const poignet=(q,c,H)=>V(...H).sub(q.r[c].palm.clone().applyQuaternion(q['qm'+c]));
// profil du dos (repos) : pour rouler sans glisser
const DOS={};const dos=s=>DOS[s]??=(()=>{const h=C[s].h,hy=h['upperleg01.L'][1],hz=h['upperleg01.L'][2],P=s==='m'?[[-.06,-.075],[0,-.092],[.08,-.082],[.16,-.062],[.24,-.08],[.32,-.09],[.40,-.09],[.47,-.082]]:[[-.06,-.085],[0,-.102],[.08,-.10],[.16,-.062],[.24,-.055],[.32,-.07],[.40,-.08],[.46,-.078]];
  const os=['root','spine05','spine04','spine03','spine02','spine01'];const r=[];for(let i=0;i<P.length-1;i++)for(let k=0;k<6;k++){const[a,b]=P[i],[c,d]=P[i+1],y=hy+mix(a,c,k/6),z=hz+mix(b,d,k/6);let o='root';for(const n of os)if(h[n][1]<=y)o=n;r.push([o,V(0,y,z).sub(V(...h[o]))])}
  r.push(['neck01',V(0,.045,-.062)]);for(let a=-90;a<=90;a+=10)r.push(['head',s==='m'?V(0,.075+.092*s_(a),.0-.095*c_(a)):V(0,.068+.08*s_(a),.005-.088*c_(a))]);return r})();
const bas=(s,o)=>{const q=calc(s,o),R=dos(s).map(([k,v])=>v.clone().applyQuaternion(q.q[k]).add(q.p[k]));let i=0;R.forEach((p,j)=>{if(p.y<R[i].y)i=j});return[i,R]};
const libre=(s,o,a,b,c=.1)=>bras2(s,o,a,b,{t:b[3]||[0,0,1],c});
// une main en approche ne vise jamais plus loin que la longueur du bras
const portee=(s,o,cs='LR',mx_=.985)=>{const q=calc(s,o),r={...o};for(const c of cs){if(!o['h'+c])continue;const S=q.p['upperarm01.'+c],W=poignet(q,c,o['h'+c]),d=W.clone().sub(S),L=LB[s]*mx_;if(d.length()>L){const e=S.clone().add(d.setLength(L)).sub(W);r['h'+c]=o['h'+c].map((v,i)=>v+e.getComponent(i))}}return r};
// aucune phalange sous le sol pendant un trajet
const auDessus=(s,o,m=.026)=>{const r={...o},q=calc(s,o);for(const c of'LR'){let y=9;for(const n in q.p)if(/^finger.*-3/.test(n)&&n.endsWith('.'+c))y=Math.min(y,q.p[n].y);if(y<m){r['h'+c]=[...r['h'+c]];r['h'+c][1]+=m-y}}return r};
const melange=(A,B,u)=>{const r={};for(const c of'LR')for(const k of'hetwcg'){const a=A[k+c],b=B[k+c];r[k+c]=(b||a).map((v,i)=>mix(a?.[i]??0,v,u))}return r};
{ // SIT-UP : plantes de pied jointes, genoux ouverts
  const s='m',F=[.004,.076,.46,0,4,-90];
  const P=courbe([[0,[-90,2,-10,.108,179,0]],[.16,[-91,8,4,.108,122,0]],[.36,[-88,34,20,.106,62,0]],[.58,[-58,50,14,.104,30,0]],[.80,[-20,46,2,.098,6,0]],[1,[9,46,-8,.092,-28,1]]]);
  const f=u=>{const[r,sp,hd,y,a,w]=P(u),el=mix(34,16,ss(.3,1,u)),o={p:[0,y,0],pr:[r],sp:[sp],hd:[hd],...deux({f:F,k:[c_(el),s_(el),.12]})};
    for(const c of'LR')Object.assign(o,bras(s,o,c,[sg(c)*mix(-.02,-.10,w),s_(a),c_(a)],null,{t:[-sg(c)*.2,c_(a),-s_(a)],e:[sg(c),0,-.1],c:.06}));return o};
  aller('sit-up',{nom:'Sit-up',sexe:s,objets:TAP(.95,2.1,-.2),fort:['abdos'],aide:['fléchisseurs','obliques'],cam:{c:[0,.42,-.15],h:1.35,l:2.3,az:58,el:12},T:[.35,1.1,.2,1.4],lent:.9,
    n:[['Départ','Dos au sol, bras derrière la tête, plantes de pied jointes.'],['Montée','Lance les bras, enroule le dos et remonte.'],['Assis','Va toucher devant tes pieds, buste au-dessus des hanches.'],['Retour','Redescends en déroulant le dos, mains au sol derrière la tête.']]},()=>f,20);
}
{ // MONTÉE À LA CORDE : la corde passe autour du mollet droit et sur le pied droit, le pied gauche la serre par-dessus
  OBJ.t6_lisse=()=>{const g=new THREE.Group(),n=130,T=Array.from({length:n},()=>{const t=tige(.0165,BLANC,10);g.add(t);return t});
    g.userData.maj=p=>{const A=p.p['foot.R'],K=p.p['lowerleg01.R'],S=(u,x,z)=>A.clone().lerp(K,u).add(V(x,0,z)),q=(x,y,z)=>A.clone().add(V(x,y,z)),H=[p.mainL,p.mainR].sort((a,b)=>b.y-a.y),bas=H[1].y,ym=S(.62,0,0).y;
      const P=[V(0,4.6,0),V(0,(4.6+H[0].y)/2,0),V(0,H[0].y,0),V(0,bas,0),V(0,mix(bas,ym,.55),0),S(.62,.075,-.01),S(.40,.045,-.062),S(.25,-.03,-.075),S(.14,-.068,-.015),q(-.045,.012,.055),q(.005,.012,.085),q(.062,-.06,.10),q(.075,-.17,.08),V(.03,mix(.02,A.y,.35),.02),V(.02,.06,.0),V(.10,.018,.06),V(.24,.018,.02),V(.30,.018,-.12)];
      const c=new THREE.CatmullRomCurve3(P,false,'centripetal'),L=c.getSpacedPoints(n);T.forEach((t,i)=>{t.relie(L[i],L[i+1]);t.scale.y*=1.12})};return g};
  const s='m',H=.46,y0=.84,YF=.36;
  // phase u d'un cycle : 0 à 1 pousse sur les jambes, 1 à 2 main droite, 2 à 3 main gauche, 3 à 4 les pieds remontent
  const cyc=v=>{const n=Math.min(1,Math.floor(v/4)),w=v-4*n,e=k=>ss(0,1,cl(w-k)),mv=k=>{const x=cl(w-k);return Math.sin(Math.PI*ss(0,1,x))};const up=e(0),mr=e(1),ml=e(2),pi=e(3),D=n*H;
    let o={p:[0,y0+D+H*up,mix(mix(-.27,-.20,up),-.27,pi)],pr:[mix(mix(-10,3,up),-10,pi)],sp:[mix(mix(16,2,up),16,pi)],hd:[mix(mix(-14,-10,up),-14,pi)]};
    const yf=YF+D+H*pi,l=mv(3);
    o.fR=[-.075,yf,.05,8+10*l,-4,0];o.fL=[-.035+.035*l,yf+.10+.05*l,.035,12+8*l,-28+14*l,0];o.kR=[-.6,.3,1];o.kL=[.6,.3,1];
    const hy=[1.035,.925].map(x=>y0+D+x),R=mv(1),L=mv(2);o.hR=[-.10*R,hy[0]+H*mr,.01*R];o.hL=[.10*L,hy[1]+H*ml,.01*L];
    const fl=(m)=>cl(up-ss(0,.55,m));for(const[c,g,m]of[['R',-1,mr],['L',1,ml]]){const b=fl(m);o['e'+c]=mx([g*1,-.3,-.35],[g*.85,-.72,-.35],b);o['t'+c]=[0,1,.05];o['w'+c]=[0];o['c'+c]=[.92-.45*(c==='R'?R:L)];o['g'+c]=[mix(8,0,b),mix(0,6,b)]}
    return portee(s,o,'LR',.99)};
  // [temps, phase] : deux cycles, un arrêt, puis le même chemin à l'envers
  const V8=courbe([[0,0],[.3,0],[1.1,1],[1.6,2],[2.1,3],[2.7,4],[3.5,5],[4.0,6],[4.5,7],[5.1,8],[5.5,8]]);
  const ph=t=>t<=5.5?V8(t):V8(11-t);
  pret('montee-a-la-corde',{nom:'Montée à la corde',sexe:s,objets:{t6_lisse:1},fort:['dorsaux','biceps'],aide:['avant-bras','quadriceps','abdos','fessiers','adducteurs'],cam:{c:[0,1.55,-.05],h:3.35,l:2.0,az:52,el:4},debut:1.1,
    etapes:[[0,'Blocage','Corde autour d’un mollet et sur le pied, l’autre pied la serre par-dessus.',.2],[.4,'Poussée','Pousse sur les jambes, garde les bras près du corps.',1.15],[1.25,'Mains','Debout sur la corde, monte une main puis l’autre.',1.85],[2.05,'Genoux','Bras tendus, remonte les genoux et bloque de nouveau.',2.7],[5.6,'Descente','Redescends par le même chemin, sans laisser glisser la corde dans tes mains.',7.2]]},
    ()=>film(11,.05,t=>cyc(Math.min(7.9999,Math.max(0,ph(t))))));
}
{ // SOUPLESSE ARRIÈRE : la souplesse avant du lot S6 jouée dans l'autre sens (mêmes appuis, même équilibre)
  const s='f',z0=.10,zL=.62,Hz=1.18,zR=Hz+.74,HX=.17,D0=4.3;
  const M=()=>deux({h:[HX,.036,Hz],e:[.5,0,1],t:IN,w:PLAT,c:.02,g:[10,0]});
  const F=courbe([[0,[0,0,0]],[.35,[0,0,0]],[.9,[34,4,-18]],[1.3,[104,4,-26]],[1.55,[146,-4,-22]],[1.85,[184,-20,-14]],[2.15,[216,-62,-14]],[2.45,[256,-94,-10]],[2.68,[284,-98,-8]],[2.92,[306,-92,-8]],[3.12,[330,-68,-10]],[3.4,[352,-18,-6]],[3.75,[361,0,0]],[D0,[360,0,0]]]);
  const lean=courbe([[1.3,-34],[1.55,-14],[1.85,2],[2.15,8],[2.45,8],[2.68,19],[2.92,27]]); // inclinaison des bras (+ vers l'avant)
  const pH=t=>{const[a,sp,hd]=F(t),b=o=>({...o,...M()});let o=b({p:[0,.9,Hz],pr:[a],sp:[sp],hd:[hd]});for(let i=0;i<9;i++){const q=calc(s,o),S=q.p['upperarm01.L'],W=poignet(q,'L',[HX,.036,Hz]),th=lean(t),l=.988*LB[s],dx=W.x-S.x,r=Math.sqrt(l*l-dx*dx);o={...o,p:[0,o.p[1]+W.y+r*c_(th)-S.y,o.p[2]+W.z+r*s_(th)-S.z]}}return o};
  const tm=1.3,tq=2.90; // pose et départ des mains
  pret('souplesse-arriere',{nom:'Souplesse arrière',sexe:s,fondu:1,lent:.6,objets:{t6_tapis:{w:1.1,l:3.6,z:1.1}},fort:['épaules','lombaires'],aide:['ischios','fessiers','abdos','triceps'],cam:{c:[0,.95,1.12],h:2.3,l:3.5,az:70,el:7},debut:2.45,
    etapes:[[0,'Départ','Debout, bras près des oreilles, une jambe se lève devant.',.75],[1.0,'Pont','Ouvre les épaules, pars en arrière et pose les mains.',1.65],[1.85,'Passage','Pousse sur la jambe d’appui, jambes en grand écart au-dessus des mains.',2.45],[2.95,'Arrivée','Pose un pied, puis redresse-toi, bras en l’air.',4.0]]},()=>{
    const P1=pH(tm),P2=pH(tq),yst=.905,Py=courbe([[0,[yst,z0-.06]],[.35,[yst-.01,z0-.02]],[.9,[.74,zL-.30]],[tm,[P1.p[1],P1.p[2]]]]),Pz=courbe([[tq,[P2.p[1],P2.p[2]]],[3.12,[.80,zR-.02]],[3.45,[.89,zR]],[3.75,[.903,zR-.05]],[D0,[.903,zR-.05]]]);
    // jambes en l'air : angles dans le plan de profil, mesurés comme le tangage (0 = pied en bas, 180 = pied en haut), genou
    const LA=courbe([[.35,[0,4]],[.62,[-24,30]],[.85,[-26,20]],[1.35,[40,30]],[1.6,[92,22]],[1.9,[126,8]],[2.2,[152,6]],[2.6,[196,6]],[2.95,[236,8]],[3.35,[292,10]],[3.7,[338,8]],[4.0,[358,6]],[D0,[360,4]]]),RA=courbe([[0,[0,3]],[.9,[46,6]],[1.3,[126,4]],[1.6,[178,4]],[1.9,[222,5]],[2.2,[262,14]],[2.45,[290,30]],[2.7,[322,40]]]);
    const jl=(o,c,[g,k],pf)=>{const d=x=>[sg(c)*.02,-c_(x),-s_(x)];return patte(s,o,c,d(g-k*.45),d(g+k*.55),{pf,z:k<5?[0,s_(g)*-1*-1*0+ -s_(g),c_(g)]:undefined,ref:[g,0,0]})};
    const f=t=>{let o;const[a,sp,hd]=F(t);if(t>=tm&&t<=tq)o=pH(t);else{const[y,z]=t<tm?Py(t):Pz(t);o={p:[0,y,z],pr:[a],sp:[sp],hd:[hd]}}
      // pied gauche : appui de fente de .85 à 1.45 ; pied droit : au sol jusqu'à .95, puis après 2.42
      const L0=[.07,0,z0,0,4,0],fix=(c,G,K,w,j)=>{const e=angles(euler(...j['f'+c].slice(3)),G.slice(3));return{['f'+c]:[...j['f'+c].slice(0,3),...e].map((v,i)=>mix(v,G[i],w)),['k'+c]:mx(uni(j['k'+c]),K,w)}};
      const l=LA(t),r=RA(t),pfL=courbe([[0,0],[.6,8],[.85,-4],[1.4,20],[1.65,48],[3.5,48],[4.05,4],[D0,2]])(t),pfR=courbe([[0,0],[.95,20],[1.25,48],[2.15,48],[2.68,8],[D0,0]])(t);
      let jL=jl(o,'L',l,pfL),jR=jl(o,'R',r,pfR);
      const w0=1-ss(.36,.52,t),P=mix(0,46,ss(1.1,1.42,t));if(w0>0)jL=fix('L',L0,[.05,0,1],w0,jL);const wL=ss(.70,.88,t)*(1-ss(1.42,1.60,t));if(wL>0)jL=fix('L',[.07,yb2(P),zL,P,4,0],[.05,.1,1],wL,jL);
      const Pr=mix(0,48,ss(.45,.95,t)),wR=1-ss(.95,1.15,t);if(wR>0)jR=fix('R',[-.07,yb2(Pr),z0,Pr,-4,0],[-.05,0,1],wR,jR);const wr=ss(2.45,2.70,t);if(wr>0){const G=[-.07,0,zR,360*0,-4,0];jR=fix('R',G,[-.05,.35,1],wr,jR)}
      const wf=ss(3.95,4.2,t);if(wf>0)jL=fix('L',[.07,0,zR,0,4,0],[.05,0,1],wf,jL);
      o={...o,...jL,...jR};if(o.h===undefined&&!(o.hL)){}
      if(t>=tm&&t<=tq)return{...o,...M()};
      const q=calc(s,{...o,h:[.3,1.4,.3]}),ar=courbe([[0,176],[1.0,170],[1.3,160],[2.7,190],[3.1,192],[3.5,180],[3.75,176],[D0,176]])(t),b={};for(const c of'LR')Object.assign(b,bras(s,o,c,dr(q,'spine01',[sg(c)*.03,-c_(ar),s_(ar)]),null,{t:dr(q,'spine01',[-sg(c),0,0]),e:dr(q,'spine01',[sg(c)*.8,0,.5]),c:.04,g:[8,0]}));
      const w=t<tm?ss(tm-.35,tm,t):1-ss(tq,tq+.26,t);return portee(s,{...o,...(w>0?melange(b,M(),w):b)})};
    const yb2=P=>.013*ss(8,45,P);
    const W=courbe([[0,D0],[.25,D0],[1.0,3.42],[1.75,2.9],[2.45,1.9],[3.0,1.3],[3.6,.75],[4.3,.2],[4.6,0],[4.9,0]]);return film(4.9,.05,t=>f(W(t)))});
}
// ----- ACROBATIES : vol balistique entre deux poses d'appui -----
const ang=(u,r=0)=>{let a=Math.atan2(u.z,-u.y)/D2R;while(a-r>180)a-=360;while(a-r<-180)a+=360;return a};
// état d'une pose, angles relatifs au corps : [tangage, colonne, tête, hanche G, genou G, pointe G, hanche D, genou D, pointe D, bras (0 le long du corps, 90 devant, 180 en haut), coude]
const etat=(s,o)=>{const q=calc(s,o),a=o.pr[0],r=[a,o.sp[0],o.hd[0]];for(const c of'LR'){const H=q.p['upperleg01.'+c],K=q.p['lowerleg01.'+c],F=q.p['foot.'+c],t1=ang(K.clone().sub(H),-a+30),t2=ang(F.clone().sub(K),t1-40);let P=o['f'+c][3]+t2;while(P>180)P-=360;while(P<-180)P+=360;r.push(t1+a,t1-t2,P)}const S=q.p['upperarm01.L'],E=q.p['lowerarm01.L'],W=q.p['wrist.L'],b1=ang(E.clone().sub(S),-a-o.sp[0]+110),b2=ang(W.clone().sub(E),b1);r.push(b1+a+o.sp[0],b2-b1);return r};
const forme=(s,p,S,{xj=.05,xb=.14,g=[4,0]}={})=>{const[a,sp,hd,hL,kL,pL,hR,kR,pR,br,el]=S;let o={p,pr:[a],sp:[sp],hd:[hd]};for(const[c,h,k,f]of[['L',hL,kL,pL],['R',hR,kR,pR]]){const t1=h-a,t2=t1-k,d=x=>[sg(c)*xj,-c_(x),s_(x)];Object.assign(o,patte(s,o,c,d(t1),d(t2),{pf:f,z:Math.abs(k)<4?[0,s_(t2),c_(t2)]:undefined,ref:[f-t2,0,0]}));o['k'+c]=[sg(c)*.06,s_((t1+t2)/2),c_((t1+t2)/2)]}
  const b=br-a-sp;for(const c of'LR')Object.assign(o,bras(s,o,c,[sg(c)*xb,-c_(b),s_(b)],[sg(c)*xb*.6,-c_(b+el),s_(b+el)],{t:[-sg(c)*.1,s_(b),c_(b)],e:[sg(c)*.5,-s_(b),-c_(b)],c:.08,g}));return o};
const glisse=(A,p)=>{const d=[0,1,2].map(i=>p[i]-A.p[i]),r={};for(const c of'LR'){r['f'+c]=A['f'+c].map((v,i)=>i<3?v+d[i]:v);r['h'+c]=A['h'+c].map((v,i)=>v+d[i]);for(const k of'ketwcg')r[k+c]=A[k+c]}return r};
// vole : A et B poses complètes (fL, fR, hL…), TV durée, mids = [[u, état ou fonction de (SA, SB)]…], tient(u) = poids des mains sur les tibias
const vole=(s,t0,A,B,TV,mids,{n=16,tient,fa=.16,fb=.16,ma=.3,mb=.3}={})=>{const SA=etat(s,A),SB=etat(s,B),cu=courbe([[0,SA],...mids.map(([u,v])=>[u,typeof v==='function'?v(SA,SB):v]),[1,SB]]),m0=masse(calc(s,A)),m1=masse(calc(s,B)),vv=(m1.y-m0.y+4.905*TV*TV)/TV,K=[];
  for(let i=1;i<n;i++){const u=i/n,t=u*TV,S=cu(u),Y=m0.y+vv*t-4.905*t*t,Z=mix(m0.z,m1.z,u);let p=[0,Y,Z],r;const gt=tient?tient(u):0;
    const fait=p=>{let o=forme(s,p,S);if(gt>0){const q=calc(s,o),T={};for(const c of'LR'){const k=sg(c);T['h'+c]=pt(q,'lowerleg01.'+c,[k*.05,-.13,.075]);T['e'+c]=dr(q,'spine01',[k,-.3,-.7]);T['t'+c]=dr(q,'lowerleg01.'+c,[-k*.3,1,0]);T['w'+c]=[0,1,...dr(q,'lowerleg01.'+c,[-k*.7,-.7,-.2])];T['c'+c]=[.25];T['g'+c]=[0,8]}o=portee(s,{...o,...melange(o,T,gt)})}
      for(const[X,w,wm]of[[A,1-ss(0,fa,u),1-ss(0,ma,u)],[B,ss(1-fb,1,u),ss(1-mb,1,u)]]){const G=glisse(X,p);if(w>0)for(const c of'LR'){const e=angles(euler(...o['f'+c].slice(3)),G['f'+c].slice(3));o['f'+c]=[...o['f'+c].slice(0,3),...e].map((v,i)=>mix(v,G['f'+c][i]??0,w));o['k'+c]=mx(uni(o['k'+c]),uni(G['k'+c]),w)}if(wm>0)Object.assign(o,melange(o,Object.fromEntries(Object.entries(G).filter(([k])=>!/^[fk]/.test(k))),wm))}
      return portee(s,o,'LR',.99)};
    for(let j=0;j<4;j++){r=fait(p);const m=masse(calc(s,r));p=[0,p[1]+Y-m.y,p[2]+Z-m.z]}K.push([t0+t,fait(p)])}return K};
// deux pieds au sol : [ouverture du genou, tangage, colonne, bras (0 bas, 90 devant, 180 haut), talon levé, aplomb, tête?]
const surPieds=(s,zf,X,x=.09)=>{const[k,a,sp,th,P,cz,hd]=X;const B=p=>{const o={p,pr:[a],sp:[sp],hd:[hd??-a*.55],...deux({f:[x,.013*ss(8,45,P),zf,P,4,0],k:[.12,0,1]}),h:[.3,.8,.2]};o.p=haut(s,o,'L',k);return o};let o=aplomb(s,B,[0,zf-.10+cz],[0,.95,zf-.1]);o={...o};delete o.h;for(const c of'LR')Object.assign(o,bras(s,o,c,[sg(c)*.13,-c_(th),s_(th)],[sg(c)*.08,-c_(th+8),s_(th+8)],{t:[-sg(c)*.1,s_(th),c_(th)],e:[sg(c)*.5,-s_(th),-c_(th)],c:.08}));return o};
// mains au sol en Hz : épaules à l'angle lean de la verticale (+ vers +z), jambes données par rapport au corps
const surMains=(s,Hz,{a,sp,hd,lean,L,R=L,pf=[45,45],HX=.19})=>{const Mn=deux({h:[HX,.036,Hz],e:[.5,0,1],t:IN,w:PLAT,c:.02,g:[10,0]});let p=[0,.95,Hz];const fait=p=>{const S=[a,sp,hd,L[0],L[1],pf[0],R[0],R[1],pf[1],180,0];return{...forme(s,p,S),...Mn}};for(let i=0;i<10;i++){const q=calc(s,fait(p)),S=q.p['upperarm01.L'],W=poignet(q,'L',[HX,.036,Hz]),l=.988*LB[s],dx=W.x-S.x,r=Math.sqrt(l*l-dx*dx);p=[0,p[1]+W.y+r*c_(lean)-S.y,p[2]+W.z+r*s_(lean)-S.z]}return fait(p)};
const decale=(o,da)=>({...o,pr:[o.pr[0]+da,...o.pr.slice(1)]});
{ // SALTO AVANT GROUPÉ
  const s='f',TV=.68,t0=1.16,t1=t0+TV,z1=.62,P=(X,z=.1)=>surPieds(s,z,X);
  const S1=courbe([[0,[176,0,0,8,0,.035]],[.25,[176,0,0,8,0,.035]],[.62,[116,30,6,-42,0,.045]],[.74,[110,32,8,-46,0,.045]],[.96,[142,18,2,95,12,.06]],[t0,[176,7,-2,166,50,.085]]]);
  const S2=courbe([[t1,[146,24,10,64,8,-.045]],[t1+.10,[122,30,12,62,0,.0]],[t1+.24,[106,34,12,62,0,.03]],[t1+.36,[106,34,12,60,0,.035]],[t1+.95,[176,0,0,18,0,.035]],[t1+1.3,[176,0,0,8,0,.035]]]);
  pret('salto-avant',{nom:'Salto avant',sexe:s,lent:.35,fondu:1,objets:{t6_tapis:{w:1.2,l:2.6,z:.35}},fort:['quadriceps','fessiers','abdos'],aide:['mollets','épaules','fléchisseurs'],cam:{c:[0,1.1,.33],h:2.6,l:2.4,az:72,el:4},debut:t0+TV*.5,
    etapes:[[0,'Élan','Fléchis les jambes, bras vers l’arrière.',.7],[.85,'Impulsion','Lance les bras et monte d’abord, corps gainé.',t0-.01],[t0+.1,'Groupé','Rentre le menton, ramène les genoux et tourne.',t0+TV*.42],[t0+TV*.7,'Réception','Regarde le sol pour ouvrir, pose les pieds et amortis.',t1+.2]]},()=>{
    const A=P(S1(t0)),B=decale(P(S2(t1),z1),360),K=[];for(let t=0;t<t0-1e-6;t+=.04)K.push([t,P(S1(t))]);K.push([t0,A]);
    K.push(...vole(s,t0,A,B,TV,[[.12,[20,6,4,14,14,46,14,14,46,140,14]],[.24,[62,20,14,66,72,40,66,72,40,104,34]],[.34,[104,30,22,112,122,34,112,122,34,100,30]],[.60,[232,32,20,116,126,28,116,126,28,90,30]],[.80,[322,22,2,86,74,14,86,74,14,96,14]]],{n:20,tient:u=>ss(.13,.42,u)*(1-ss(.60,.76,u)),fb:.12,mb:.2}));
    for(let t=0;t<=1.3+1e-6;t+=.05)K.push([t1+t,decale(P(S2(t1+t),z1),360)]);K.push([t1+1.8,K.at(-1)[1]]);return K});
}
{ // SAUT DE MAINS : fente, mains loin devant, répulsion, arrivée à deux pieds
  const s='m',Hz=1.12,z0=.10,zL=.52,tm=1.12,tq=1.47,TV=.44,t1=tq+TV,z1=Hz+1.40,yL=P=>.013*ss(8,45,P);
  const SM=courbe([[tm,[98,2,-26,-30,-2,24,16,42,-6,46]],[1.24,[132,-6,-22,-15,-4,28,0,10,-10,46]],[1.37,[160,-14,-18,-2,-8,18,0,-10,2,46]],[tq,[184,-18,-14,6,-14,6,0,-16,2,46]]]);
  // au sol : hauteur, avance, tangage, colonne, tête ; jambe gauche en fente, droite lancée
  const mains=t=>{const[a,sp,hd,lean,hR,kR,x,hL,kL]=SM(t);return surMains(s,Hz,{a,sp,hd,lean,L:[hL*1,t<1.16?kL:kL],R:[-hR+0,Math.max(2,x)]})};
  pret('saut-de-mains',{nom:'Saut de mains',sexe:s,lent:.4,fondu:1,objets:{t6_tapis:{w:1.2,l:4.4,z:1.45}},fort:['épaules','fessiers','ischios'],aide:['triceps','quadriceps','lombaires','abdos'],cam:{c:[0,1.05,1.35],h:2.5,l:4.0,az:70,el:6},debut:tq+.02,
    etapes:[[0,'Élan','Après une course courte, bras près des oreilles, grand pas devant.',.72],[.86,'Mains','Pose les mains loin devant, lance la jambe arrière.',tm+.02],[1.2,'Répulsion','Repousse des épaules, bras tendus, jambes jointes.',tq+.02],[t1-.16,'Arrivée','Corps tendu, pose les deux pieds, bras en l’air.',t1+.1]]},()=>{
    const K=[],up=x=>[x,...[]];
    const L0=[.075,0,z0,0,4,0],R0=[-.075,0,z0,0,-4,0],S0=surPieds(s,z0,[176,0,0,172,0,.035],.075),M1=(()=>{const o=surMains(s,Hz,{a:98,sp:2,hd:-26,lean:-30,L:[0,0],R:[0,0]});return o})();
    const Cp=courbe([[0,[S0.p[1],S0.p[2],0,0,0]],[.25,[S0.p[1]-.005,S0.p[2]+.03,3,0,0]],[.55,[.92,z0+.14,14,0,-6]],[.80,[.80,zL-.22,40,2,-16]],[.98,[.79,zL-.02,72,2,-22]],[tm,[M1.p[1],M1.p[2],98,2,-26]]]);
    const gL=courbe([[.25,[0,6]],[.42,[34,52]],[.62,[44,26]],[.76,[50,42]]]),gR=courbe([[0,[0,4]],[.76,[0,10]],[.86,[-24,26]],[tm,[-38,8]],[1.24,[-12,6]],[1.37,[0,4]],[tq,[-14,4]]]),gG=courbe([[1.12,[60,44]],[1.17,[52,46]],[1.30,[14,42]],[1.40,[-8,14]],[tq,[-14,4]]]);
    // jambes relatives au corps, avec pieds d'appui fixes
    const jam=(o,t)=>{const a=o.pr[0],r={};const leg=(c,[h,k],pf)=>{const t1=h-a,t2=t1-k,d=x=>[sg(c)*.05,-c_(x),s_(x)],j=patte(s,o,c,d(t1),d(t2),{pf,z:k<4?[0,s_(t2),c_(t2)]:undefined,ref:[pf-t2,0,0]});j['k'+c]=[sg(c)*.06,s_((t1+t2)/2),c_((t1+t2)/2)];return j};
      const fix=(j,c,G,K_,w)=>{const e=angles(euler(...j['f'+c].slice(3)),G.slice(3));return{['f'+c]:[...j['f'+c].slice(0,3),...e].map((v,i)=>mix(v,G[i],w)),['k'+c]:mx(uni(j['k'+c]),uni(K_),w)}};
      let jL=leg('L',t<.8?gL(t):gG(t),t<.8?mix(0,-6,ss(.3,.6,t)):mix(10,46,ss(1.14,1.30,t)));const w0=1-ss(.26,.38,t);if(w0>0)jL=fix(jL,'L',L0,[.05,0,1],w0);const PL=mix(0,46,ss(.98,1.16,t)),wL=ss(.60,.74,t)*(1-ss(1.15,1.28,t));if(wL>0)jL=fix(jL,'L',[.075,yL(PL),zL,PL,4,0],[.06,.05,1],wL);
      let jR=leg('R',gR(t),46);const PR=mix(0,52,ss(.35,.80,t)),wR=1-ss(.80,.94,t);if(wR>0)jR=fix(jR,'R',[-.075,yL(PR),z0,PR,-4,0],[-.05,-.1,1],wR);return{...jL,...jR}};
    const f=t=>{if(t<=tm){const[y,z,a,sp,hd]=Cp(t);let o={p:[0,y,z],pr:[a],sp:[sp],hd:[hd]};o={...o,...jam(o,t)};const br=mix(172,164,ss(.3,1,t)),b=br-a-sp;for(const c of'LR')Object.assign(o,bras(s,o,c,[sg(c)*.12,-c_(b),s_(b)],[sg(c)*.08,-c_(b+6),s_(b+6)],{t:[-sg(c),.1,0],e:[sg(c)*.6,-s_(b)*.3,-c_(b)*.3],c:.05,g:[8,0]}));
        const w=ss(tm-.26,tm,t);if(w>0)o={...o,...melange(o,deux({h:[.19,.036,Hz],e:[.5,0,1],t:IN,w:PLAT,c:.02,g:[10,0]}),w)};return portee(s,o,'LR',.99)}
      const[a,sp,hd,lean]=SM(t),m=surMains(s,Hz,{a,sp,hd,lean,L:[0,0],R:[0,0]});return{...m,...jam(m,t)}};
    for(let t=0;t<tq-1e-6;t+=.03)K.push([+t.toFixed(3),f(t)]);const A=f(tq);K.push([tq,A]);
    const S2=courbe([[t1,[164,-9,-10,172,22,-.10,-2]],[t1+.09,[142,-3,-4,170,4,-.05,-2]],[t1+.22,[132,3,-2,166,0,.0,-2]],[t1+.6,[174,0,-3,172,0,.035,0]],[t1+1.0,[176,0,0,172,0,.035,0]]]),P=t=>decale(surPieds(s,z1,S2(t),.08),360);
    K.push(...vole(s,tq,A,P(t1),TV,[[.30,[222,-22,-10,-20,6,46,-20,6,46,184,2]],[.65,[290,-22,-8,-14,10,40,-14,10,40,180,2]],[.86,[330,-16,-8,2,16,16,2,16,16,176,4]]],{n:14,fb:.14,mb:.2,ma:.55}));
    for(let t=0;t<=1.0+1e-6;t+=.05)K.push([t1+t,P(t1+t)]);K.push([t1+1.5,K.at(-1)[1]]);return K});
}
{ // FLIP ARRIÈRE : départ assis en arrière, mains au sol, répulsion, arrivée à deux pieds
  const s='f',z0=.10,Hz=-1.02,t0=1.10,TV=.30,tm=t0+TV,tq=tm+.26,T2=.24,t1=tq+T2,z1=Hz-.62,MR=.42;
  // sur les pieds, corps qui bascule : l'aplomb recule derrière les talons
  const S1=courbe([[0,[176,0,0,86,0,.035,0]],[.30,[176,0,0,86,0,.035,0]],[.62,[118,14,4,20,0,-.02,-4]],[.80,[100,4,4,-30,-6,-.12,-4]],[.95,[118,-16,-2,60,0,-.24,-4]],[t0,[172,-44,-16,168,34,-.42,-16]]]);
  const S2=courbe([[t1,[150,34,20,120,18,.16,-8]],[t1+.10,[136,24,14,110,2,.08,-8]],[t1+.24,[142,12,6,112,0,.03,-4]],[t1+.7,[176,0,0,92,0,.035,0]],[t1+1.1,[176,0,0,86,0,.035,0]]]);
  // sur les mains : tangage, colonne, tête, inclinaison des bras, hanche, genou
  const M=courbe([[tm,[-146,-34,-20,20,-22,24]],[tm+.10,[-172,-24,-16,8,-20,20]],[tm+.19,[-196,-6,-8,-3,2,14]],[tq,[-222,14,4,-14,36,14]]]);
  const mn=t=>{const[a,sp,hd,lean,h,k]=M(t);return surMains(s,Hz,{a,sp,hd,lean,L:[h,k]})};
  pret('flip-arriere',{nom:'Flip arrière',sexe:s,lent:.35,fondu:1,objets:{t6_tapis:{w:1.2,l:3.6,z:-.75}},fort:['quadriceps','fessiers','épaules'],aide:['lombaires','abdos','triceps','mollets'],cam:{c:[0,.98,-.78],h:2.4,l:3.5,az:72,el:6},debut:tm+.08,
    etapes:[[0,'Départ','Debout, bras devant, corps gainé.',.2],[.42,'Assis','Assieds-toi en arrière, genoux derrière les orteils, bras vers le bas.',.80],[.88,'Impulsion','Lance les bras vers le haut et pousse fort dans les jambes.',t0],[t0+.1,'Mains','Pose les mains, corps cambré puis gainé, repousse des épaules.',tm+.10],[tq,'Arrivée','Ramène les deux pieds, buste qui se redresse.',t1+.05]]},()=>{
    const K=[],P1=t=>surPieds(s,z0,S1(t)),P2=t=>decale(surPieds(s,z1,S2(t)),-360);
    for(let t=0;t<t0-1e-6;t+=.04)K.push([+t.toFixed(3),P1(t)]);const A=P1(t0),B=mn(tm);K.push([t0,A]);
    K.push(...vole(s,t0,A,B,TV,[[.5,[-94,-30,-20,-20,10,44,-20,10,44,176,4]]],{n:10,ma:.3,mb:.5,fb:.1}));
    for(let t=tm;t<tq-1e-6;t+=.02)K.push([+t.toFixed(3),mn(t)]);const C1=mn(tq),D1=P2(t1);K.push([tq,C1]);
    K.push(...vole(s,tq,C1,D1,T2,[[.5,[-280,28,6,66,18,26,66,18,26,150,8]]],{n:8,ma:.6,mb:.3,fb:.3}));
    for(let t=0;t<=1.1+1e-6;t+=.05)K.push([t1+t,P2(t1+t)]);K.push([t1+1.6,K.at(-1)[1]]);return K});
}
{ // RONDADE : entrée de la roue du lot S6, quart de tour sur les mains, puis retour des deux jambes ensemble
  const s='f',xL=.52,zh={L:.10,R:-.08},xhL=1.14,xhR=1.53,XM=(xhL+xhR)/2,Hh=1.55; // pied gauche, mains, milieu ; durée d'une moitié
  const main=(c,x)=>({['h'+c]:[x,.036,zh[c]],['e'+c]:[c==='L'?-.5:.5,.2,.8],['t'+c]:[c==='L'?1:-1,0,0],['w'+c]:[0,1,0,0,-1],['c'+c]:[.03],['g'+c]:[14,0]});
  // roulis, écart jambe gauche, écart jambe droite (degrés depuis l'axe du corps), centre du bassin
  const Ro=courbe([[0,3],[.30,3],[.55,-4],[.80,-48],[1.0,-102],[1.18,-142],[1.36,-167],[Hh,-180]]);
  const Px=courbe([[0,-.03],[.30,-.03],[.55,.17],[.80,.36],[1.0,.62],[1.18,1.00],[1.36,1.24],[Hh,XM]]),Py=courbe([[0,.90],[.30,.89],[.55,.79],[.80,.72],[1.0,.80],[1.18,.99],[1.36,1.06],[Hh,1.075]]);
  const aR=courbe([[0,3],[.45,6],[.80,42],[1.0,62],[1.25,66],[Hh,62]]),aL=courbe([[0,30],[.30,30],[1.05,30],[1.2,38],[Hh,62]]);
  const f=t=>{const ro=Ro(t),up=V(0,0,1),z=[0,0,1];let p=[Px(t),Py(t),0];const lh=.98,rh=1.34,lf=.42,lo=1.02; // pose main gauche, main droite, pose pied gauche, départ pied gauche
    const corps=p=>{const o={p,pr:[0,0,ro],sp:[0,0,mix(0,-20,ss(.55,.9,t)*(1-ss(1.05,Hh,t)))],hd:[mix(0,-14,ss(.7,1,t)),0,mix(0,-12,ss(.6,.9,t)*(1-ss(1.1,Hh,t)))]};
      const leg=(c,a)=>{const k=sg(c),d=ro+k*a;return[s_(d),-c_(d),0]};
      const jl=patte(s,o,'L',leg('L',aL(t)),null,{pf:48,z:[.55,0,1],ref:[45,30,0]}),jr=patte(s,o,'R',leg('R',aR(t)),null,{pf:48,z:[-.55,0,1],ref:[45,-30,0]});
      const FL=[xL,0,.03,mix(0,42,ss(.9,1.06,t)),62,0],w=ss(.24,lf,t)*(1-ss(lo,lo+.26,t)),KL=[.8,.1,.45];
      if(w>0){const e=angles(euler(...jl.fL.slice(3)),FL.slice(3));jl.fL=[...jl.fL.slice(0,3),...e].map((v,i)=>mix(v,FL[i],w));jl.kL=mx(uni(jl.kL),KL,Math.min(1,w*2))}
      const FR=[-.10,0,.08,mix(0,48,ss(.42,.62,t)),-34,0],wr=1-ss(.60,.76,t);if(wr>0){const e=angles(euler(...jr.fR.slice(3)),FR.slice(3));jr.fR=[...jr.fR.slice(0,3),...e].map((v,i)=>mix(v,FR[i],wr));jr.kR=mx(uni(jr.kR),[-.5,0,.85],wr)}
      return{...o,...jl,...jr}};
    const br=o=>{const r={},q=calc(s,{...o,h:[.3,1.6,.1]}).chest.clone(),d=(c)=>V(sg(c)*mix(.32,.16,ss(.5,.9,t)),1,.02).applyQuaternion(q);for(const c of'LR')Object.assign(r,bras(s,{...o,...r},c,d(c),null,{t:V(-sg(c),0,0).applyQuaternion(q).toArray(),e:V(sg(c),0,.35).applyQuaternion(q).toArray(),c:.05,g:[10,0]}));
      for(const[c,x,h]of[['L',xhL,lh],['R',xhR,rh]]){const w=ss(h-.42,h,t);if(w>0){const m=main(c,x);const a=Object.fromEntries('hetwcg'.split('').map(k=>[k+c,r[k+c]]));for(const k of'hetwcg')r[k+c]=m[k+c].map((v,i)=>mix(a[k+c][i]??0,v,w))}}return r};
    // les membres en appui gardent leur longueur : le bassin s'ajuste
    let o;for(let i=0;i<14;i++){o=corps(p);o={...o,...br(o)};const q=calc(s,o);let dx=0,dy=0;
      for(const[c,x,h]of[['L',xhL,lh],['R',xhR,rh]])if(t>=h-.001){const S=q.p['upperarm01.'+c],W=poignet(q,c,[x,.036,zh[c]]),v=W.clone().sub(S),e=v.length()-.99*LB[s];v.normalize();const g=t>rh?.55:.8;const ee=c==='L'&&t<rh?e:Math.max(e,-.05);dx+=v.x*ee*g;dy+=v.y*ee*g}
      if(t>=lf&&t<lo){const A=cheville(s,'L',o.fL),H=hj(s,o,'L'),v=A.clone().sub(H),e=v.length()-LJ(s,176);if(e>0){v.normalize();dx+=v.x*e*.8;dy+=v.y*e*.8}}
      if(t<.62){const A=cheville(s,'R',o.fR),H=hj(s,o,'R'),v=A.clone().sub(H),e=v.length()-LJ(s,176);if(e>0){v.normalize();dx+=v.x*e*.8;dy+=v.y*e*.8}}
      p=[p[0]+dx,p[1]+dy,0]}
    o=corps(p);o={...o,...br(o)};return t<rh?portee(s,o,t<lh?'LR':'R'):o};
  const ta=1.34,tb=1.66,T2=.25,X0=1.335,zc=-.78,s2=s;
  const toL=(o,pr)=>{const r=tourne(o,90,[X0,0]);for(const k of['p','fL','fR','hL','hR'])r[k]=[r[k][0]-X0,...r[k].slice(1)];if(pr)r.pr=pr;return r},toG=o=>{const r={...o};for(const k of['p','fL','fR','hL','hR'])r[k]=[r[k][0]+X0,...r[k].slice(1)];return tourne(r,-90,[X0,0])};
  const S2=courbe([[0,[148,36,22,122,20,.17,-8]],[.10,[134,26,14,112,2,.09,-8]],[.24,[142,12,6,112,0,.03,-4]],[.7,[176,0,0,170,0,.035,0]],[1.1,[176,0,0,172,0,.035,0]]]),P2=t=>decale(surPieds(s,zc,S2(t)),-360);
  const cles=()=>{const K=film(1.32,.04,f),A=f(ta);K.push([ta,A]);const qa=calc(s,A),dirs=(q,c)=>{const H=q.p['upperleg01.'+c],k=q.p['lowerleg01.'+c],F=q.p['foot.'+c];return[k.clone().sub(H).normalize(),F.clone().sub(k).normalize()]},DA={L:dirs(qa,'L'),R:dirs(qa,'R')},Qa=euler(...A.pr),aq=-212,Qb=euler(0,-90,0).multiply(euler(aq,0,0));
    let ref=[...A.pr],p=[...A.p],fin;const HL={h:[xhL,.036,zh.L],t:[1,0,0],w:[0,1,0,0,-1]},HR={h:[xhR,.036,zh.R],t:[-1,0,0],w:[0,1,0,0,-1]},n=10;
    // jambes d'arrivée : hanche et genou relatifs au corps, comme dans le flip
    const db=x=>V(0,-c_(x),s_(x)).applyQuaternion(euler(0,-90,0)),hb=26,kb=12,DB=[db(hb-aq),db(hb-aq-kb)];
    for(let i=1;i<=n;i++){const u=i/n,v=ss(-.15,1.05,u),q=Qa.clone().slerp(Qb,v),pr=angles(q,ref);ref=pr;const sp=[mix(A.sp[0]||0,12,v),0,mix(A.sp[2]||0,0,v)],hd=[mix(A.hd[0]||0,0,v),0,mix(A.hd[2]||0,0,v)];
      const fait=p=>{let o={p,pr,sp,hd};for(const c of'LR'){const m=k=>DA[c][k].clone().lerp(DB[k],ss(0,.85,u)).normalize();const lf=calc(s,{...o,h:[.3,1,.3]}).q.root,z=V(0,0,1).applyQuaternion(lf);Object.assign(o,patte(s,o,c,m(0),m(1),{pf:48,z:z.toArray(),ref:i===1?A['f'+c].slice(3):undefined}))}
        for(const[c,M_,g]of[['L',HL,1],['R',HR,-1]]){const el=mx([c==='L'?-.5:.5,.2,.8],[.8,.15,c==='L'?.5:-.5],v);Object.assign(o,{['h'+c]:M_.h,['t'+c]:M_.t,['w'+c]:M_.w,['e'+c]:el,['c'+c]:[.03],['g'+c]:[14,0]})}return o};
      let o;for(let j=0;j<16;j++){o=fait(p);const qq=calc(s,o),d=V();let hy=0;for(const[c,M_]of[['L',HL],['R',HR]]){const S=qq.p['upperarm01.'+c],W=poignet(qq,c,M_.h),w=W.clone().sub(S),e=w.length()-.985*LB[s];d.addScaledVector(w.normalize(),e*.5)}
        // les épaules passent au-dessus des mains puis restent un peu en arrière de l'élan
        const mS=qq.p['upperarm01.L'].clone().add(qq.p['upperarm01.R']).multiplyScalar(.5);d.x+=(mix(qa.p['upperarm01.L'].x*.5+qa.p['upperarm01.R'].x*.5,X0+.13,v)-mS.x)*.5;d.z+=(mix(qa.p['upperarm01.L'].z*.5+qa.p['upperarm01.R'].z*.5,0,v)-mS.z)*.5;p=[p[0]+d.x*.8,p[1]+d.y*.9,p[2]+d.z*.8]}
      o=fait(p);fin=o;K.push([ta+(tb-ta)*u,portee(s,o,'LR',.995)])}
    const AL=deux(toL(fin,[aq,0,0]));AL.pr=[aq,0,0];K.push([tb+.0005,toG(AL)]);
    const B=P2(0);K.push(...vole(s,tb,AL,B,T2,[[.5,[-280,30,8,72,18,26,72,18,26,150,8]]],{n:8,ma:.65,mb:.3,fb:.3,fa:.25}).map(([t,o])=>[t,toG(o)]));
    for(let t=0;t<=1.1+1e-6;t+=.05)K.push([tb+T2+t,toG(P2(t))]);K.push([tb+T2+1.6,K.at(-1)[1]]);return K};
  pret('rondade',{nom:'Rondade',sexe:s,fondu:1,lent:.45,objets:{t6_tapis:{w:4.2,l:1.2,x:1.1}},fort:['épaules','abdos'],aide:['obliques','fessiers','triceps','quadriceps'],cam:{c:[1.05,.98,0],h:2.4,l:3.7,az:16,el:6},debut:tb-.12,
    etapes:[[0,'Élan','Comme pour une roue, grand pas et bras près des oreilles.',.5],[.7,'Mains','Pose une main puis l’autre, lance les jambes.',1.10],[1.24,'Quart de tour','Ramène les jambes ensemble au-dessus des mains et tourne le bassin.',tb-.12],[tb,'Arrivée','Repousse des mains, pose les deux pieds face au départ.',tb+T2+.04]]},cles);
}
{ // SALUTATION AU SOLEIL B : outils de la salutation A du lot S6, avec la chaise et le guerrier 1 de chaque côté
  const s='f',D=DIM[s],zf=.10,xf=.075,Hz=.15,HX=.215,W={w:PLAT,c:.02},LBs=LB[s];
  const M=(o={})=>deux({h:[HX,.036,Hz],e:[.6,.15,-1],t:IN,...W,...o});
  let zb=-1.05;const yb=P=>.013*ss(8,45,P)+.032*ss(72,104,P)+.026*ss(108,147,P);
  // appuis arrière : a = pente des jambes, forme du corps donnée ; une seule inconnue, résolue par la longueur des bras
  const G=(a,{hf,sp,P,hd,k=175,e,g=0})=>{const y=yb(P),an=V(0,-D.by,-D.bz).applyQuaternion(euler(P,0,0)).add(V(0,y,zb)),L=LJ(s,k);return{p:[0,an.y+L*s_(a),an.z+L*c_(a)],pr:[90-a+hf],sp:[sp],hd:[hd],...deux({f:[xf,y,zb,P,0,0],k:[0,mix(-1,.2,ss(20,50,a)),mix(.05,1,ss(20,50,a))]}),...M({e:e||[.6,.15,-1],g:[g,4]})}};
  const dist=o=>{const q=calc(s,o);return poignet(q,'L',[HX,.036,Hz]).distanceTo(q.p['upperarm01.L'])/LBs};
  const arr=(X,a0)=>{let a=a0;for(let i=0;i<12;i++){const f=dist(G(a,X))-X.ext,h=.5,d=(dist(G(a+h,X))-X.ext-f)/h;if(Math.abs(f)<3e-4)break;a-=cl(f/(Math.abs(d)<.002?Math.sign(d||1)*.002:d),-4,4)}return[G(a,X),a]};
  // hf, colonne, pied, tête, extension du bras, coude (0 dehors, 1 le long des côtes)
  const T7=7.6,Ar=courbe([[T7,[0,0,52,-12,.985,0]],[8.0,[0,0,58,-12,.985,0]],[8.9,[0,0,108,-18,.715,1]],[9.25,[0,-2,110,-18,.715,1]],[10.1,[-14,-58,147,-14,.98,.2]],[10.7,[-14,-60,147,-16,.98,.2]],[11.3,[26,-22,104,-10,.97,0]],[12.0,[80,-6,44,0,.985,0]],[14.2,[84,-8,32,0,.985,0]]]);
  const X=t=>{const[hf,sp,P,hd,ext,c]=Ar(t);return{hf,sp,P,hd,ext,e:mx([.6,.15,-1],[.14,1,-.8],c),g:8*ss(11.4,12,t)}};
  // debout et pliée : bassin au-dessus des pieds, genou k, tangage, colonne
  const deb_=(k,a,sp,hd,cz)=>{const B=p=>{const o={p,pr:[a],sp:[sp],hd:[hd],...deux({f:[xf,0,zf,0,3,0],k:[.06,0,1]}),h:[.2,.6,.3]};o.p=haut(s,o,'L',k);return o};const o={...aplomb(s,B,[0,cz],[0,.88,0],7)};delete o.h;return o};
  const dirB=(o,th,x=.06)=>{const r={};for(const k of'LR')Object.assign(r,bras(s,o,k,[sg(k)*x,-c_(th),s_(th)],null,{t:[-sg(k)*.1,s_(th),c_(th)],e:[sg(k)*.5,-s_(th),-c_(th)],c:.03}));for(const k of'LR')r['w'+k]=[0,0,0,-c_(th),s_(th)];return r};
  // pliée, mains au sol : le tangage est réglé pour que les bras soient presque tendus
  let plF;const pli=(k,sp,ext=.93)=>{const f=a=>dist({...deb_(k,a,sp,8,.06),...M()})-ext;let a=60,b=150;for(let i=0;i<13;i++){const m=(a+b)/2;f(m)>0?a=m:b=m}return a};
  const tibia=o=>{const q=calc(s,{...o,h:[.2,.5,.3]}),r={};for(const c of'LR'){const k=sg(c);r['h'+c]=pt(q,'lowerleg01.'+c,[k*.01,-.13,.055]);r['e'+c]=[k,.1,-.5];r['t'+c]=[-k,.2,0];r['w'+c]=[0,1,...dr(q,'lowerleg01.'+c,[k*-.15,-1,.05])];r['c'+c]=[.12];r['g'+c]=[0,4]}return r};
  // pas vers l'arrière ou l'avant : bassin guidé, mains au sol, tangage réglé par la longueur des bras
  const pasA=(o0,o1,u,uL,uR,yl,sp1,ext0=.93)=>{const p=[0,courbe([[0,o0.p[1]],[.5,yl],[1,o1.p[1]]])(u),courbe([[0,o0.p[2]],[.5,mix(o0.p[2],o1.p[2],.56)],[1,o1.p[2]]])(u)],sp=courbe([[0,o0.sp[0]],[.5,sp1],[1,o1.sp[0]]])(u),hd=mix(o0.hd[0],o1.hd[0],u),r={};
    for(const[c,v]of[['L',uL],['R',uR]]){const a=o0['f'+c],b=o1['f'+c],w=v,m=Math.sin(Math.PI*w);r['f'+c]=a.map((x,i)=>mix(x,b[i]??0,w));r['f'+c][1]+=.085*m;r['f'+c][3]+=mix(16,10,w)*m;r['k'+c]=[sg(c)*mix(.12,.03,w),mix(.35,-.55,ss(.3,1,w)),mix(1,.5,w)]}
    for(let i=0;i<8;i++){let n=0;for(const c of'LR'){const v=cheville(s,c,r['f'+c]).clone().sub(hj(s,{p,pr:[mix(o0.pr[0],o1.pr[0],u)],sp:[sp],hd:[hd],...r},c)),e=v.length()-LJ(s,174);if(e>1e-4){v.setLength(e*.8);p[1]+=v.y;p[2]+=v.z;n=1}}if(!n)break}
    const ex=mix(dist(o0),dist(o1),u),O=a=>({p,pr:[a],sp:[sp],hd:[hd],...r,...M({g:[0,4]})});let a=mix(o0.pr[0],o1.pr[0],u);const f=x=>dist(O(x))-ex;for(let i=0;i<10;i++){const e=f(a);if(Math.abs(e)<3e-4)break;const d=(f(a+.6)-e)/.6;a-=cl(e/(Math.abs(d)<.002?-.002:d),-8,8)}return O(a)};
  // fente mains au sol puis guerrier 1 : c = jambe avant ; v = 0 fente, 1 guerrier ; la jambe arrière tendue donne la hauteur du bassin
  const PA=58,zP=-.44,av1=(c,v,a,sp,hd)=>{const k=sg(c),d=c==='L'?'R':'L',w=ss(0,.42,v),P=PA*(1-w),o={p:[0,.6,mix(-.40,zP,v)],pr:[a,-k*6*v,0],sp:[sp,k*4*v,0],hd:[hd],['f'+c]:[k*xf,0,zf,0,k*3*(1-v),0],['f'+d]:[-k*mix(xf,xf+.02,w),yb(P),zb,P,-k*46*w,0],['k'+c]:[k*.10,.3,1],['k'+d]:mx([-k*.03,-.55,.5],[-k*.75,0,.75],w)};return{...o,p:haut(s,{...o,h:[.3,.8,.3]},d,174)}};
  const FE={};const fente=c=>FE[c]=FE[c]||(()=>{const f=a=>dist({...av1(c,0,a,26,-14),...M()})-.95;let a=30,b=120;for(let i=0;i<14;i++){const m=(a+b)/2;f(m)>0?a=m:b=m}return{a,o:{...av1(c,0,a,26,-14),...M({g:[0,4]})}}})();
  const guer=(c,v)=>{const F=fente(c),o=av1(c,v,mix(F.a,-1,ss(.05,.95,v)),mix(26,-12,ss(0,1,v)),mix(-14,-10,v)),th=courbe([[0,48],[.25,72],[1,176]])(v),b=dirB(o,th,.10),u=1-ss(.04,.30,v);return{...o,...(u>0?melange(b,M({g:[0,4]}),u):b)}};
  // un seul pied avance ou recule : c le pied qui passe, w = 0 fente, 1 appui arrière
  const pasUn=(c,o1,w,yl)=>{const F=fente(c).o,d=c==='L'?'R':'L',k=sg(c),p=[0,courbe([[0,F.p[1]],[.5,yl],[1,o1.p[1]]])(w),mix(F.p[2],o1.p[2],w)],sp=courbe([[0,26],[.5,40],[1,o1.sp[0]]])(w),hd=mix(-14,o1.hd[0],w),r={},vp=ss(.06,.94,w),m=Math.sin(Math.PI*vp),P1=o1['f'+d][3],Pd=mix(PA,P1,w);
    r['f'+c]=F['f'+c].map((x,i)=>mix(x,o1['f'+c][i]??0,vp));r['f'+c][1]+=.075*m;r['f'+c][3]+=18*m;r['k'+c]=[k*mix(.10,.03,vp),mix(.3,-.55,ss(.3,1,vp)),mix(1,.5,vp)];r['f'+d]=[-k*xf,yb(Pd),zb,Pd,0,0];r['k'+d]=[-k*.03,-.55,.5];
    for(let i=0;i<8;i++){let n=0;for(const x of'LR'){const v=cheville(s,x,r['f'+x]).clone().sub(hj(s,{p,pr:[mix(F.pr[0],o1.pr[0],w)],sp:[sp],hd:[hd],...r},x)),e=v.length()-LJ(s,174);if(e>1e-4){v.setLength(e*.8);p[1]+=v.y;p[2]+=v.z;n=1}}if(!n)break}
    const ex=mix(dist(F),dist(o1),w),O=a=>({p,pr:[a],sp:[sp],hd:[hd],...r,...M({g:[0,4]})}),f=x=>dist(O(x))-ex;let a=mix(F.pr[0],o1.pr[0],w);for(let i=0;i<10;i++){const e=f(a);if(Math.abs(e)<3e-4)break;const D_=(f(a+.6)-e)/.6;a-=cl(e/(Math.abs(D_)<.002?-.002:D_),-8,8)}return O(a)};
  // calendrier
  const t1=6.4,tP=t1+1.6,dF=4.7,C=[tP+dF];const cyc={f:1.4,m:1.5,h:1.3,d:1.4,r:1.3};const LC=cyc.f+cyc.m+cyc.h+cyc.d+cyc.r;const S2=C[0]+LC,S3=S2+dF+LC,fin=S3+6.6;
  const cles=()=>{
    {let a=-1.35,b=-.8;for(let i=0;i<16;i++){zb=(a+b)/2;const[o]=arr(X(T7),20);calc(s,o).p['upperarm01.L'].z>Hz+.01?b=zb:a=zb}}
    const K=[],spF=74,aF=pli(163,spF),F0={...deb_(163,aF,spF,8,.06),...M()};
    const A=courbe([[0,[176,0,0,0]],[.9,[176,0,0,0]],[2.4,[112,36,-6,-20]],[3.3,[112,36,-6,-20]],[4.4,[163,aF,spF,8]],[4.75,[163,aF,spF,8]],[5.45,[170,86,8,-20]],[5.9,[170,86,8,-20]],[t1,[163,aF,spF,8]]]);
    const av=t=>{const[k,a,sp,hd]=A(t),o=deb_(k,a,sp,hd,mix(.035,.06,ss(40,90,a)));let b;const th=courbe([[0,170],[2.4,150],[3.3,150],[3.8,90],[4.4,50]])(t);
      if(t<2.1){const pr=priere(s,o,-.10,.27),u=ss(.6,2.0,t);if(u<=0)b=pr;else{const m=priere(s,o,.20,.30),z=dirB(o,150,.04),v=ss(0,.45,u),w=ss(.35,1,u);b=melange(melange(pr,m,v),z,w)}}
      else if(t<4.4){b=dirB(o,th,.05);const u=ss(3.75,4.36,t);if(u>0)b=melange(b,M(),u)}else{const u=ss(4.8,5.35,t)*(1-ss(5.9,t1-.05,t));b=u>0?melange(M(),tibia(o),u):M();if(u>0&&u<1)for(const c of'LR')b['h'+c][2]+=.03*Math.sin(Math.PI*u)}return{...o,...b}};
    for(let t=0;t<t1-1e-6;t+=.1)K.push([t,av(t)]);
    let a=20,o;[o,a]=arr(X(T7),a);const PL=o,n=16;for(let i=0;i<=n;i++){const u=i/n;K.push([t1+1.6*u,pasA(F0,PL,u,ss(.5,1,u),ss(0,.5,u),.50,24)])}
    const coule=(t0,d,T1)=>{let a=20;[o,a]=arr(X(T7),a);const N=Math.round(d/.1);for(let i=1;i<=N;i++){[o,a]=arr(X(T7+(T1-T7)*i/N),a);K.push([t0+d*i/N,o])}return o};
    let t0=tP;for(const c of'RL'){const DG=coule(t0,dF,12.3);t0+=dF;const N=14;
      for(let i=1;i<=N;i++)K.push([t0+cyc.f*i/N,pasUn(c,DG,1-ss(0,1,i/N),.62)]);t0+=cyc.f;
      for(let i=1;i<=N;i++)K.push([t0+cyc.m*i/N,guer(c,ss(0,1,i/N))]);t0+=cyc.m+cyc.h;K.push([t0,K.at(-1)[1]]);
      for(let i=1;i<=N;i++)K.push([t0+cyc.d*i/N,guer(c,1-ss(0,1,i/N))]);t0+=cyc.d;
      for(let i=1;i<=N;i++)K.push([t0+cyc.r*i/N,pasUn(c,PL,ss(0,1,i/N),.52)]);t0+=cyc.r}
    const DG=coule(t0,6.6,14.2);t0+=6.6;
    for(let i=1;i<=n;i++){const u=1-i/n;K.push([t0+1.8*(1-u),pasA(F0,DG,u,ss(.5,1,u),ss(0,.5,u),.60,30)])}t0+=1.8;
    for(const[d,x0,x1,h]of[[.7,4.75,5.45,.4],[.5,5.9,t1,.2]]){for(let i=1;i<=6;i++)K.push([t0+d*i/6,av(mix(x0,x1,i/6))]);t0+=d+h;K.push([t0,K.at(-1)[1]])}
    for(let i=1;i<=14;i++)K.push([t0+1.4*i/14,av(4.4-1.1*i/14)]);t0+=2.0;K.push([t0,K.at(-1)[1]]);for(let i=1;i<=16;i++)K.push([t0+1.6*i/16,av(2.4-1.8*i/16)]);K.push([t0+2.2,K[0][1]]);return K};
  const w1=C[0]+cyc.f,w2=S2+dF+cyc.f;
  pret('salutation-au-soleil-b',{nom:'Salutation au soleil B',sexe:s,objets:TAP(.75,2.0,-.45),fort:['quadriceps','épaules','ischios'],aide:['triceps','fessiers','lombaires','abdos'],cam:{c:[0,.98,-.2],h:2.4,l:2.7,az:66,el:7},debut:w1+2,
    etapes:[[0,'Chaise','Mains jointes, puis fléchis les genoux et monte les bras.',2.8],[3.4,'Flexion avant','Plie-toi vers le sol, puis redresse le dos à mi-hauteur.',4.55],[t1,'Planche et chaturanga','Recule un pied puis l’autre, et descends coudes serrés.',tP+1.35],[tP+1.6,'Les deux chiens','Ouvre la poitrine, puis monte les hanches.',tP+4.5],[C[0],'Guerrier 1 à droite','Avance le pied droit, pose le talon arrière, lève les bras.',w1+2],[S2-cyc.d-cyc.r,'Enchaînement','Mains au sol, recule, descends et repasse par les deux chiens.',S2+1.35],[S2+dF,'Guerrier 1 à gauche','Avance le pied gauche et lève les bras de la même façon.',w2+2],[S3-cyc.d-cyc.r,'Chien tête en bas','Repasse par la planche, puis respire cinq fois.',fin-1],[fin,'Retour','Avance les pieds, repasse par la chaise et joins les mains.',fin+4.6]]},cles);
}
{ // RESPIRATIONS ASSISES : assise en tailleur, tibias l'un devant l'autre, bassin au sol
  const s='f',PY=.098;
  const siege=(a,sp,hd,dy=0)=>{const o={p:[0,PY+dy,0],pr:[a],sp:[sp],hd:[hd]};
    Object.assign(o,patte(s,o,'L',[.66,-.035,.75],[-.96,-.115,-.24],{pf:38,z:[.05,.62,.55],ref:[0,0,0]}),patte(s,o,'R',[-.66,-.035,.75],[.97,-.125,.10],{pf:38,z:[.05,.62,.55],ref:[0,0,0]}));return o};
  const TA={t6_tapis:{w:1.15,l:1.05,z:.12}};
  const genouM=(s,o,c)=>{const q=calc(s,{...o,h:[.3,.6,.3]}),k=sg(c),K=q.p['lowerleg01.'+c];return{['h'+c]:[K.x-k*.045,K.y+.075,K.z-.045],['e'+c]:[k*.7,-.35,-.6],['t'+c]:[-k*.9,.1,.4],['w'+c]:[0,1,k*.40,-.38,.85],['c'+c]:[.30],['g'+c]:[6,0]}};
  { const D=9,I=courbe([[0,0],[.5,0],[3.6,1],[4.1,1],[8.7,0],[D,0]]);
    const f=t=>{const u=I(t),o=siege(mix(-1,2,u),mix(5,-1,u),mix(-2,0,u)),q=calc(s,{...o,h:[.3,.6,.3]}),r={};
      const m=(c,os,v,w,e)=>{r['h'+c]=pt(q,os,v);r['e'+c]=e;r['t'+c]=dr(q,os,[0,1,-.1]);r['w'+c]=[0,1,...dr(q,os,w)];r['c'+c]=[.12];r['g'+c]=[0,3]};
      m('R','spine04',[-.01,.03,.134+.010*u],[1,-.10,-.10],[-1,-.5,-.3]);m('L','spine02',[.005,.10,.139+.002*u],[-1,.12,-.12],[1,-.6,-.2]);return{...o,...r}};
    pret('respiration-assise',{nom:'Respiration assise',sexe:s,objets:TA,fort:['abdos'],aide:['lombaires','obliques'],boucle:1,cam:{c:[0,.42,.12],h:1.12,l:1.25,az:32,el:9},debut:3.8,
      etapes:[[0,'Assise','Dos grand, une main sur le ventre, l’autre sur la poitrine.',.4],[.6,'Inspiration','Inspire par le nez et laisse le ventre pousser ta main.',3.7],[4.1,'Expiration','Souffle plus longtemps, le ventre rentre.',6.4],[7.2,'Épaules','Garde les épaules relâchées, puis recommence.',8.6]]},()=>film(D,.15,f));
  }
  { const D=16,N=courbe([[0,0],[4,0],[4.8,1],[12,1],[12.8,0],[D,0]]),I=courbe([[0,0],[3.8,1],[4.8,1],[8,0],[8.2,0],[11.8,1],[12.8,1],[D-.1,0],[D,0]]);
    // N = 0 : le pouce ferme la narine droite ; N = 1 : l'annulaire ferme la gauche
    const f=t=>{const u=I(t),n=N(t),o=siege(mix(0,1,u),mix(3,-1,u),0);Object.assign(o,genouM(s,o,'L'));const q=calc(s,{...o,hR:[-.3,.6,.3]}),H=v=>pt(q,'head',v),R=v=>dr(q,'head',v);
      Object.assign(o,{hR:H([mix(-.012,-.010,n),mix(-.022,-.016,n),mix(.175,.160,n)]),eR:[-.55,-1,.1],tR:R(mx([-.85,.25,-.60],[-.9,.25,.50],n)),wR:[0,1,...R([.22,1,-.10])],cR:[.35],gR:[0,0]});return o};
    pret('respiration-alternee',{nom:'Respiration alternée',sexe:s,objets:TA,fort:['abdos'],aide:['lombaires'],boucle:1,cam:{c:[0,.42,.12],h:1.12,l:1.25,az:22,el:7},debut:2,
      etapes:[[0,'Narine droite fermée','Ferme la narine droite avec le pouce, inspire à gauche.',2],[4.0,'Change','Ferme la narine gauche avec l’annulaire, souffle à droite.',6.5],[8.2,'Narine gauche fermée','Inspire à droite, sans forcer.',10],[12.0,'Change','Referme la droite avec le pouce, souffle à gauche.',14.5]]},()=>film(D,.2,f));
  }
}
// ---- DANSE, suite ----
const appuiG=(s,o)=>{const f0=prem(s,'L');return{...o,fL:f0,kL:genou('L')}};
// jambe libre pliée, en dehors : ligne hanche-cheville (élévation el, direction phi), genou ouvert à kn, genou tourné de ou
const pliee=(s,o,c,phi,el,kn,pf,ou=OU)=>{const H=hj(s,o,c),k=sg(c),L=LJ(s,Math.min(kn,176)),d=V(k*s_(phi)*s_(el),-c_(el),c_(phi)*s_(el)),D=sk(s).r[c],a=D.th.length(),b=D.sh.length(),x=(a*a+L*L-b*b)/(2*L),h=Math.sqrt(Math.max(0,a*a-x*x)),g=V(k*s_(ou),0,c_(ou));g.addScaledVector(d,-g.dot(d)).normalize();const K=d.clone().multiplyScalar(x).addScaledVector(g,h),B=d.clone().multiplyScalar(L).sub(K);const j=patte(s,o,c,K,B,{pf,z:g,ref:[30,k*ou,0]});j['k'+c]=g.toArray();return j};
const debG=(s,o0,kn,jambe,cx,cz,arm)=>{const B=p=>{let o=appuiG(s,{p,pr:o0.pr,sp:o0.sp,hd:o0.hd,h:[.3,.9,.2]});o.p=haut(s,o,'L',kn);return Object.assign(o,jambe(o))};let o={...aplomb(s,B,[cx,cz],[cx,.9,0])};delete o.h;return{...o,...portL(s,o,arm)}};
{ // DÉGAGÉS ET JETÉS : le tendu quitte le sol, devant, côté, derrière
  const s='f',R=.44,D=1.9,b2=AR('deux'),ph=[0,90,172];
  const f=(phi,r,el,w,arm)=>{const e=ss(0,22,el),back=ss(110,170,phi)*r/R;return debG(s,{pr:[mix(0,10,back)],sp:[mix(0,-9,back)],hd:[0]},177,o=>tendue(s,o,'R',phi,r,{el}),mix(.01,.060,w),.035,arm)};
  const C=t=>{const i=Math.min(2,Math.floor(Math.max(0,t-1.1)/D)),u=cl((t-1.1-i*D)/D),ok=t>1.1&&t<1.1+3*D;return[ph[i],ok?R*(ss(0,.34,u)-ss(.64,.98,u)):0,ok?[13,11,11][i]*ss(.27,.42,u)*(1-ss(.52,.70,u)):0]};
  const W=courbe([[0,0],[.3,0],[1.1,1],[6.9,1],[7.7,0]]),A=courbe([[0,AR('bas')],[.2,AR('bas')],[.8,AR('un')],[1.4,b2],[6.8,b2],[7.7,AR('bas')],[7.9,AR('bas')]]);
  pret('degage-jete',{nom:'Dégagés et jetés',sexe:s,objets:{t6_sol:{}},...allure,cam:{c:[0,.88,.02],h:2.0,l:1.75,az:-34,el:6},debut:1.1+D*.47,
    etapes:[[0,'Première','Pieds en dehors, poids sur la jambe d’appui.',.3],[1.1,'Devant','Comme un tendu, puis la pointe quitte le sol.',1.1+D*.47],[1.1+D,'Côté','Même élan sur le côté, hanches immobiles.',1.1+D*1.47],[1.1+2*D,'Derrière','Repasse par la pointe au sol et contrôle le retour.',1.1+D*2.47]]},()=>film(7.9,.06,t=>{const[p,r,e]=C(t);return f(p,r,e,W(t),A(t))}));
}
{ // FONDU PUIS FRAPPÉ
  const s='m',b2=AR('deux'),un=AR('un');
  // [appui, élévation, direction, genou libre, pointe, bras 0 première 1 seconde]
  const Z=courbe([[0,[176,14,-20,97,48,.6]],[.3,[176,14,-20,97,48,.6]],[1.2,[126,14,-24,92,50,0]],[1.5,[126,14,-24,92,50,0]],[2.9,[176,44,14,176,52,1]],[3.3,[176,44,14,176,52,1]],[4.6,[126,14,-24,92,50,0]],[4.9,[126,14,-24,92,50,0]],[6.3,[176,46,88,176,52,1]],[6.7,[176,46,88,176,52,1]],
    [7.7,[177,14,-20,98,0,1]],[8.0,[177,14,-20,98,0,1]],[8.16,[177,30,86,176,52,1]],[8.6,[177,30,86,176,52,1]],[9.1,[177,14,-20,98,0,1]],[9.4,[177,14,-20,98,0,1]],[9.56,[177,30,86,176,52,1]],[10.0,[177,30,86,176,52,1]],[11,[176,14,-20,97,48,.6]]]);
  const f=t=>{const[k,el,phi,kn,pf,a]=Z(t);return debG(s,{pr:[0],sp:[0],hd:[0]},k,o=>pliee(s,o,'R',phi,el,kn,pf),.062,.035,mx(un,b2,a))};
  pret('fondu-frappe',{nom:'Fondus et frappés',sexe:s,objets:{t6_sol:{}},fort:['quadriceps','fessiers'],aide:['mollets','fléchisseurs','abdos'],cam:{c:[0,.95,.05],h:2.15,l:1.85,az:-30,el:6},boucle:1,debut:3.1,
    etapes:[[0,'Fondu, plié','Plie les deux jambes ensemble, pied à la cheville.',1.35],[1.5,'Fondu, allongé','Tends les deux jambes en même temps.',3.1],[6.8,'Frappé, départ','Appui tendu, pied fléchi contre la cheville.',7.85],[8.0,'Frappé, extension','Le bas de la jambe part vite, le genou reste en place.',8.4]]},()=>film(11,.04,f));
}
{ // ISOLATIONS : tête, buste, bassin, une seule partie à la fois
  const s='f',H0=(P)=>({f:[.135,0,.09,0,14,0],k:[.32,0,1]});
  const arm=AR('demi');
  const f=(hd,sp,x,z,ro,ti)=>{const B={p:[x,.845,z],pr:[ti,0,ro],sp:[sp[0]-ti,sp[1],sp[2]-ro],hd:[hd[0]-sp[0],hd[1]-sp[1],hd[2]-sp[2]],...deux(H0())};const o={...B,h:[.4,.9,.3]};delete o.h;return{...o,...portL(s,o,arm)}};
  const T=[[0,0],[.5,0]],c=(t0,L)=>courbe([[0,0],[t0,0],...L.map(([d,v])=>[t0+d,v]),[17,0]]);
  const Yw=c(.5,[[.7,48],[1.1,48],[2.3,-48],[2.7,-48],[3.5,0]]),Bx=c(4.4,[[.8,17],[1.1,17],[2.3,-17],[2.6,-17],[3.4,0]]),Hx=c(8.3,[[.8,1],[1.1,1],[2.2,-1],[2.5,-1],[3.3,0]]);
  // le bassin se déplace, l'inclinaison du bassin est réglée pour que le haut du buste reste au même endroit
  const cz0=-.015,ha=o=>calc(s,o).p.spine01.clone();let H0_;
  const f2=t=>{let x=.062*Hx(t),z=cz0;const u=cl((t-12)/4),e=ss(0,.18,u)*(1-ss(.82,1,u)),a=360*2*ss(-.02,1.02,u);if(u>0&&u<1){x+=.055*e*s_(a);z+=.05*e*c_(a)}
    H0_=H0_||ha(f([0,0,0],[0,0,0],0,cz0,0,6));let ro=x*200,ti=6-(z-cz0)*200;const F=(r,i)=>f([0,Yw(t),0],[0,0,Bx(t)],x,z,r,i);for(let i=0;i<5;i++){const h=ha(f([0,0,0],[0,0,0],x,z,ro,ti));ro+=(h.x-H0_.x)*230;ti-=(h.z-H0_.z)*230}return F(ro,ti)};
  pret('isolations',{nom:'Isolations',sexe:s,objets:{t6_sol:{}},fort:['obliques','abdos'],aide:['lombaires','fessiers'],cam:{c:[0,.86,.05],h:1.95,l:1.5,az:22,el:6},boucle:1,debut:9.3,
    etapes:[[0,'Tête','Tourne la tête à droite et à gauche, épaules fixes.',1.4],[4.2,'Buste','Incline le buste de chaque côté, bassin immobile.',5.4],[8.1,'Bassin','Pousse les hanches de côté, buste au centre.',9.3],[11.9,'Cercle','Dessine un cercle du bassin, lentement d’abord.',13.6]]},()=>film(16.4,.08,f2));
}
{ // GRAND JETÉ : pas d'élan, appel du pied gauche, grand écart en l'air, réception souple à droite
  const s='f',x0=.055,tL=.92,tO=1.30,TV=.50,tR=tO+TV,tE=3.3,zA=.10,zL=.66,zR=2.02,zF=zR-.42;
  const Pz=courbe([[0,.03],[.30,.05],[.62,.20],[tL,.50],[tO,1.02]]),Py=courbe([[0,.885],[.35,.865],[.75,.845],[tL,.845],[1.09,.775],[tO,.925]]);
  const Qy=(y0,z0)=>[courbe([[tR,y0],[tR+.07,y0-.055],[tR+.24,.745],[tR+.34,.745],[tR+.85,.885],[tE,.885]]),courbe([[tR,z0],[tR+.12,z0+.12],[tR+.32,zR-.085],[tE,zR-.075]])];
  const TR=courbe([[0,[0,0,0]],[.6,[4,0,0]],[1.09,[6,-2,0]],[tO,[3,-7,0]],[tO+.25,[6,-14,4]],[tR,[7,-12,4]],[tR+.28,[12,-14,2]],[tR+1.0,[6,-9,2]],[tE,[5,-8,1]]]);
  const fr=[.10,.04,1,.02,.08,1,-1,.1,0],d2=AR('deux'),bs=AR('bas'),de=AR('demi'),un=AR('un');
  const AL=courbe([[0,bs],[.45,de],[1.02,bs],[tO,un],[tO+.24,fr],[tR+.1,fr],[tR+1.0,d2],[tE,d2]]),AD=courbe([[0,bs],[.45,de],[1.02,bs],[tO,un],[tO+.24,d2],[tE,d2]]);
  const kn=c=>[sg(c)*.10,.1,1];
  // pied posé : le talon se lève juste assez pour que la jambe garde sa longueur
  const pose=(o,c,z,Pm=0)=>{let P=Pm;const F=P=>[sg(c)*x0,YP(P),z,P,sg(c)*8,0],d=P=>cheville(s,c,F(P)).distanceTo(hj(s,o,c))-LJ(s,176);if(d(P)>0){let a=P,b=68;for(let i=0;i<16;i++){const m=(a+b)/2;d(m)>0?a=m:b=m}P=b}return{['f'+c]:F(P),['k'+c]:kn(c)}};
  const base=(p,t)=>{const[a,b,c]=TR(t);return{p,pr:[a],sp:[b],hd:[c]}};
  const lib=(o,c,S)=>{const j=forme(s,o.p,[o.pr[0],o.sp[0],o.hd[0],...(c==='L'?[...S,0,4,0]:[0,4,0,...S]),20,5]);return{['f'+c]:j['f'+c],['k'+c]:j['k'+c]}};
  const mes=(o,c)=>{const d=c==='L'?'R':'L',e=etat(s,{...o,['f'+d]:[0,0,0],...{h:[.3,.9,.2]}});return c==='L'?e.slice(3,6):e.slice(6,9)};
  const br=(t,o)=>({...o,...portL(s,o,AL(t),AD(t))});
  const cles=()=>{const K=[],pA=t=>[0,Py(t),Pz(t)];
    const tl=.32,tr=.76; // départ du pied gauche, départ du pied droit
    const o1=base(pA(tl),tl),o2=base(pA(tL),tL),o3=base(pA(tr),tr),oT=base(pA(tO),tO);
    const SL1=courbe([[tl,mes({...o1,...pose(o1,'L',-.30,44)},'L')],[.56,[2,52,26]],[.76,[26,34,26]],[tL,mes({...o2,...pose(o2,'L',zL,20)},'L')]]);
    const LT=mes({...oT,...pose(oT,'L',zL)},'L'),R0=mes({...o3,...pose(o3,'R',zA)},'R');
    // réception : bassin au-dessus de l'appui, jambe droite presque tendue devant
    const zT=Pz(tO)+TV*2.02,bR=y=>base([0,y,zT],tR);let yR=.885;const PR=42;for(let i=0;i<12;i++){const o=bR(yR),e=LJ(s,168)-cheville(s,'R',[-x0,YP(PR),zR,PR,-8,0]).distanceTo(hj(s,o,'R'));yR+=e*.9}
    const oR=bR(yR),RR=mes({...oR,...pose(oR,'R',zR,PR)},'R');
    const SR=courbe([[tr,R0],[.92,[-14,62,40]],[1.08,[16,78,34]],[tO,[66,34,48]],[tO+.17,[84,5,52]],[tO+.30,[80,4,52]],[tR,RR]]);
    const tz=tR+1.05,[qy,qz]=Qy(yR,zT),oz=base([0,qy(tz),qz(tz)],tz),LZ=mes({...oz,...pose(oz,'L',zF,46)},'L');
    const SL=courbe([[tO,LT],[tO+.13,[-34,14,50]],[tO+.26,[-60,5,52]],[tR,[-54,8,50]],[tR+.28,[-34,14,48]],[tz,LZ]]);
    const sol=t=>{const o=base(pA(t),t);Object.assign(o,t<tl?pose(o,'L',-.30,44):t<tL?lib(o,'L',SL1(t)):pose(o,'L',zL,20*(1-ss(tL,tL+.09,t))));Object.assign(o,t<=tr?pose(o,'R',zA):lib(o,'R',SR(t)));return br(t,o)};
    for(let t=0;t<tO-1e-6;t+=.04)K.push([t,sol(t)]);K.push([tO,sol(tO)]);
    const air=(p,t)=>{const o=base(p,t);Object.assign(o,lib(o,'L',SL(t)),lib(o,'R',SR(t)));return br(t,o)};
    const A=sol(tO),B0=air([0,yR,zT],tR),m0=masse(calc(s,A)),m1=masse(calc(s,B0)),v=(m1.y-m0.y+4.905*TV*TV)/TV,n=14;let p=[...A.p];
    for(let i=1;i<n;i++){const u=i/n,t=TV*u,Y=m0.y+v*t-4.905*t*t,Z=mix(m0.z,m1.z,u);p=[0,p[1],p[2]+2.02*TV/n];for(let j=0;j<4;j++){const m=masse(calc(s,air(p,tO+t)));p=[0,p[1]+Y-m.y,p[2]+Z-m.z]}K.push([tO+t,air(p,tO+t)])}
    for(let t=tR;t<=tE+1e-6;t+=.05){const o=base([0,qy(t),qz(t)],t);Object.assign(o,pose(o,'R',zR,PR*(1-ss(tR,tR+.13,t))),t<tz?lib(o,'L',SL(t)):pose(o,'L',zF,46));K.push([t,br(t,o)])}
    K.push([tE+.5,K.at(-1)[1]]);return K};
  pret('grand-jete',{nom:'Grand jeté',sexe:s,fondu:1,lent:.5,objets:{t6_sol:{w:1.3,l:3.4,z:.95}},fort:['quadriceps','fessiers','mollets'],aide:['ischios','fléchisseurs','abdos'],cam:{c:[0,1.0,1.05],h:2.3,l:3.1,az:68,el:5},debut:tO+TV*.5,
    etapes:[[0,'Élan','Avance d’un grand pas, buste haut.',.7],[tL,'Appel','Plie la jambe d’appui et lance l’autre devant.',tO-.06],[tO,'En l’air','Ouvre les deux jambes, tendues, au sommet du saut.',tO+TV*.5],[tR,'Réception','Pose la pointe, puis le talon, et plie le genou.',tR+.28]]},cles);
}
}
