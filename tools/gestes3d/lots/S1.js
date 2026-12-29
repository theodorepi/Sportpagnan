// ---------- LOT S1 : gestes techniques, salle, Hyrox, CrossFit, HIIT ----------
{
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
const bras=(s,o,th,{c='LR',x=.05,l=s==='m'?.625:.55}={})=>{const S=ep(s,o.p,o.pr[0]);let H={},r={};for(const k of c)H['h'+k]=[(k==='L'?1:-1)*.25,S[1]-l*c_(th),S[2]+l*s_(th)];for(let i=0;i<3;i++){const q=calc(s,{...o,...H});for(const k of c){const g=k==='L'?1:-1,A=q.p['upperarm01.'+k];H['h'+k]=[A.x+g*x,A.y-l*c_(th),A.z+l*s_(th)];Object.assign(r,{['h'+k]:H['h'+k],['e'+k]:[g*.35,-s_(th),-c_(th)],['t'+k]:[-g*.15,s_(th),c_(th)],['w'+k]:[0],['c'+k]:[.18]})}}return r};
{ // DIPS SUR CHAISE
  // chaise : assise à y, bord avant en z=0
  OBJ.s1_chaise=o=>{const g=new THREE.Group(),y=o.y,w=o.w||.46,l=o.l||.42,a=bloc(w,.045,l,COUS,.03);a.position.set(0,y-.0225,-l/2);g.add(a);for(const s of[-1,1]){const x=s*(w/2-.035);for(const z of[-.04,-l+.03]){const t=tige(.016,GRIS);t.relie(V(x,y-.045,z),V(x,0,z));g.add(t)}const m=tige(.016,GRIS);m.relie(V(x,y-.045,-l+.03),V(x,y+.42,-l-.04));g.add(m)}
    const d=bloc(w-.02,.03,.2,COUS,.03);d.rotation.x=Math.PI/2-.16;d.position.set(0,y+.33,-l-.012);g.add(d);return g};
  const s='m',y=.45,H=[.205,y+.03,-.035];
  const F=u=>{const a=mix(-3,-9,u),o={pr:[a],sp:[mix(0,3,u)],hd:[mix(2,4,u)],f:[.12,0,.66,0,6,0],k:[.12,1,.45],h:H,e:[.22,.25,-1],t:IN,w:[0,1,.0,-.32,1],c:.12,g:[mix(-4,6,u),0]};return cale(s,p=>({...o,p}),'upperarm01.L',[mix(y+.572,y+.30,u),mix(.055,.075,u)],[0,.55,.12])};
  aller('dips-chaise',{nom:'Dips sur chaise',sexe:s,objets:{s1_chaise:{y}},fort:['triceps'],aide:['épaules','pectoraux'],cam:{c:[0,.62,.12],h:1.5,l:1.75,az:62,el:9},T:[.5,1.3,.3,1.0],
   n:[['Départ','Mains au bord de la chaise, doigts vers l’avant, bras tendus.'],['Descente','Plie les coudes vers l’arrière, le dos frôle la chaise.'],['Bas','Arrête quand les bras arrivent à l’horizontale.'],['Poussée','Pousse dans les mains, épaules loin des oreilles.']]},()=>F);
}
{ // POMPES SUR LES GENOUX
  const s='f',D=F_,yk=.062,zk=-.55,H=[.25,.036,0],B=(i,o={})=>({p:[0,yk+D.L1*s_(i),zk+D.L1*c_(i)],pr:[90-i],sp:[0],hd:[-14],f:jambe(D,[0,yk+D.L1*s_(i),zk+D.L1*c_(i)],.09,-(90-i),i+1,62),k:[.02,-1,.02],...o});
  const R=.505,hz=()=>{const q=epv(s,B(8,{h:[.25,.036,.3]}));return q[2]-.085};
  const F=()=>{const z=hz(),h=[.25,.036,z],top=cherche(i=>{const S=epv(s,B(i,{h}));return Math.hypot(S[0]-.25,S[1]-.036-.02,S[2]-z)-R},8,60);
    return u=>B(mix(top,8,u),{h,e:[.85,.4,-1],t:IN,w:PLAT,c:.02})};
  aller('pompes-genoux',{nom:'Pompes sur les genoux',sexe:s,objets:{tapis:{w:.85,l:1.9,z:-.2}},fort:['pectoraux','triceps'],aide:['épaules','abdos'],cam:{c:[0,.3,-.16],h:1.1,l:1.95,az:62,el:11},T:[.5,1.3,.25,1.0],
   n:[['Départ','Genoux au sol, mains sous les épaules, corps droit des genoux à la tête.'],['Descente','Coudes à 45° du buste, hanches et épaules descendent ensemble.'],['Bas','La poitrine arrive près du sol.'],['Poussée','Repousse le sol sans laisser les fesses en arrière.']]},F);
}
{ // PLANCHE, TOUCHE ÉPAULES
  const s='m',x=.185,D=2.8,cles=()=>{
    const Q0=o=>({...planche(s,o,-.93,.012,LG.m,.2),hd:[-8]}),z=(()=>epv(s,{...Q0(21),h:[x,.036,.42]})[2])(),h=[x,.036,z+.01],i=cherche(i=>{const S=epv(s,{...Q0(i),h});return Math.hypot(S[0]-x,S[1]-.058,S[2]-z)-.558},8,40),K=[];
    const n=40;for(let j=0;j<=n;j++){const u=j/n,v=(u%.5)*2,g=u%1<.5?1:-1,c=g>0?'R':'L'; // c = main qui se lève, appui de l'autre côté
      const po=Math.sin(2*Math.PI*u),X=.052*Math.sign(po)*Math.min(1,Math.abs(po)*1.45),b=Q0(i),o={...b,p:[X,b.p[1]-.002,b.p[2]],pr:[b.pr[0],0,0],h,e:[.75,.35,-1],t:IN,w:PLAT,c:.02};
      // aller au toucher puis retour : la main quitte le sol une fois le poids passé sur l'autre bras
      const w=ss(.16,.48,v)*(1-ss(.56,.88,v));if(w>0){const q=calc(s,o),A=q.p['upperarm01.'+(c==='R'?'L':'R')],m=[A.x-g*.05,A.y-.100,A.z+.01],a=[-g*x,.036,z+.01],P=mx(a,m,w);P[1]-=.05*s_(180*w);P[1]=Math.max(.036+.02*ss(0,.1,w),P[1]);
        o['h'+c]=P;o['e'+c]=mx([-g*.75,.35,-1],[-g*1,-.15,-.55],w);const tri=(a,b,d)=>w<.5?mx(a,b,w*2):mx(b,d,w*2-1);o['t'+c]=tri([g,0,0],[g*.5,.7,.5],[g*.1,-.1,1]);o['w'+c]=[0,1,...tri([0,0,1],[g*.5,-.7,.5],[g*.97,.22,.05])];o['c'+c]=[mix(.02,.12,w)]}
      K.push([D*u,o])}return K};
  pret('planche-touche-epaules',{nom:'Planche, touche épaules',sexe:s,boucle:1,objets:{tapis:{w:.9,l:2.1,z:-.1}},fort:['abdos','obliques'],aide:['épaules','fessiers','triceps'],cam:{c:[0,.36,-.1],h:1.2,l:2.0,az:38,el:12},debut:.73,n:[[],[],[],[]],
   etapes:[[0,'Départ','Planche bras tendus, pieds écartés, mains sous les épaules.',.03],[.24,'Touche','Une main touche l’épaule opposée, le bassin ne tourne pas.',.73],[1.0,'Repose','Repose la main sans bruit, sous l’épaule.',1.32],[1.6,'Autre côté','Même geste de l’autre main, hanches stables.',2.13]]},cles);
}
{ // MOUNTAIN CLIMBERS
  const s='f',D=F_,T=.84,yh=.50,zF=-.775;
  const cles=()=>{const a0=80,B=(p,o={})=>({p,pr:[a0],sp:[8],hd:[-20],...o}),x=.16,P0=[0,yh,0],hz=epv(s,B(P0,{h:[x,.036,.45]}))[2],h=[x,.036,hz+.02];
    // hanches placées pour garder les bras presque tendus
    const BB=p=>B(p,{h,e:[.7,.35,-1],t:IN,w:PLAT,c:.02}),p0=appui(s,BB,2,.985,P0);
    // jambe : appui derrière, genou vers la poitrine, retour. angles dans l'espace (cuisse, genou, pied)
    const Pa=40,b=[.10,.012,zF],[ay,az]=chev(D,b[1],b[2],Pa+16),dy=ay-p0[1],dz=az-p0[2],l=Math.min(Math.hypot(dy,dz),(D.L1+D.L2)*.997),k0=180-Math.acos(cl((D.L1**2+D.L2**2-l*l)/(2*D.L1*D.L2),-1,1))/D2R,fi=Math.atan2(dz,-dy)/D2R,a1=fi+Math.acos(cl((D.L1**2+l*l-D.L2**2)/(2*D.L1*l),-1,1))/D2R;
    const L=per([[0,[a1,k0,0]],[.13,[a1,k0,0]],[.18,[a1+14,k0+36,0]],[.27,[0,98,0]],[.36,[40,120,0]],[.45,[58,124,0]],[.52,[48,119,0]],[.61,[4,98,0]],[.69,[a1+16,k0+36,0]],[.75,[a1,k0,0]]]),PF=per([[0,30],[.13,34],[.27,46],[.45,28],[.62,42],[.75,30]]);
    const jb=(p,sg,u)=>{u=((u%1)+1)%1;const[a,k]=L(u),q=jambe(D,p,sg*.10,a,k,PF(u));const f0=[sg*.10,.012,zF,Pa+16,0,0],w=u<.4?1-ss(.13,.19,u):ss(.68,.75,u),f=q.map((v,i)=>mix(v,f0[i],cl(w)));f[1]=Math.max(.014,f[1]);const m=a-k*.5;return{f,k:[sg*.12,s_(m),c_(m)]}};
    const K=[],n=32;for(let i=0;i<=n;i++){const u=i/n,y=.010*Math.cos(4*Math.PI*(u-.18)),p=[0,p0[1]+y,p0[2]+.0],o=BB(p),A=jb(p,1,u),R=jb(p,-1,u+.5);K.push([T*u,{...o,fL:A.f,kL:A.k,fR:R.f,kR:R.k}])}return K};
  pret('mountain-climbers',{nom:'Mountain climbers',sexe:s,boucle:1,lent:.6,objets:{tapis:{w:.85,l:2.0,z:-.12}},fort:['abdos','fléchisseurs'],aide:['épaules','quadriceps','obliques'],cam:{c:[0,.36,-.1],h:1.15,l:1.85,az:64,el:9},debut:.36,n:[[],[],[],[]],
   etapes:[[0,'Planche','Mains sous les épaules, bras tendus, dos plat.',.03],[.1,'Genou','Ramène un genou vers la poitrine sans poser le pied.',.36],[.42,'Échange','Change de jambe d’un petit saut, bassin bas.',.56],[.58,'Autre jambe','Garde le rythme, les épaules restent au-dessus des mains.',.74]]},cles);
}
{ // MONTÉES DE GENOUX, TALONS-FESSES
  { const T=.66,L=[],R=[],op={P0:24,P1:44,n:2.2,A:104,K:112,h:.05,lim:.985,cles:[[.10,[10,38,24]],[.28,[62,104,14]],[.50,[103,116,6]],[.68,[86,100,10]],[.86,[32,46,22]]]};for(let n=-3;n<=4;n++){L.push([n*T,n*T+.24,.085,.10,3,op]);R.push([(n+.5)*T,(n+.5)*T+.24,-.085,.10,-3,op])}
    const c=course({s:'f',D:T,boucle:1,Y:t=>.912+.021*c_(720*(t/T-.43)),lean:2,pas:{L,R},gain:1,sp:()=>[1,0,0],hd:()=>[-2,0,0]});
    enchaine('montees-de-genoux',{nom:'Montées de genoux',sexe:'f',boucle:1,lent:.45,objets:{},fort:['fléchisseurs','quadriceps'],aide:['mollets','abdos','fessiers'],cam:{c:[0,.86,.08],h:2.0,l:1.5,az:62,el:6},debut:.50,
     etapes:[[0,'Appui','Avant du pied au sol, corps grandi.',.08],[.2,'Montée','Monte le genou à hauteur de hanche, pointe de pied relevée.',.33],[.33,'Échange','L’autre pied se pose sous le bassin.',.41],[.5,'Rythme','Bras actifs, buste droit, appuis légers.',.60]],k:c.k,pre:c.pre}) }
  { const T=.60,L=[],R=[],op={P0:22,P1:40,n:2.2,h:.05,lim:.985,cles:[[.20,[-6,50,20]],[.40,[-1,106,28]],[.56,[4,132,32]],[.72,[10,104,26]],[.88,[13,46,22]]]};for(let n=-3;n<=4;n++){L.push([n*T,n*T+.22,.09,.10,3,op]);R.push([(n+.5)*T,(n+.5)*T+.22,-.09,.10,-3,op])}
    const c=course({s:'m',D:T,boucle:1,Y:t=>1.0+.020*c_(720*(t/T-.43)),lean:4,pas:{L,R},gain:t=>1,sp:()=>[2,0,0],hd:()=>[-4,0,0],fin:(q,t)=>{}});
    enchaine('talons-fesses',{nom:'Talons-fesses',sexe:'m',boucle:1,lent:.45,objets:{},fort:['ischios','mollets'],aide:['quadriceps','fessiers'],cam:{c:[0,.94,-.05],h:2.15,l:1.6,az:78,el:6},debut:.15,
     etapes:[[0,'Appui','Avant du pied au sol, genou souple.',.08],[.2,'Talon','Ramène le talon vers la fesse, genou vers le sol.',.41],[.3,'Échange','Change de jambe en restant léger.',.36],[.45,'Rythme','Buste droit, bras qui accompagnent.',.55]],k:c.k,pre:c.pre}) }
}
{ // JUMPING JACKS
  const T=1.0,s='f',S0=[.085,0,.10,5],S1=[.33,0,.10,14];
  const br=(o,g,c,phi,cf)=>{const A=[g*.178,o.p[1]+.449+.05*ss(60,150,phi),o.p[2]+.0],[a,b]=BR[s],d=e=>[g*s_(e),-c_(e),.0],E=d(phi),W=d(phi+cf),m=1-.075*ss(70,150,phi);return{['h'+c]:[A[0]+(E[0]*a+W[0]*b*.985)*m,A[1]+(E[1]*a+W[1]*b*.985)*m,A[2]+.03+.05*s_(phi)],['e'+c]:[g*.15*c_(phi),-.1,-1],['t'+c]:[0,s_(Math.min(phi,130)),c_(Math.min(phi,130))],['w'+c]:[0],['c'+c]:[.12]}};
  E1.saut('jumping-jacks',{nom:'Jumping jacks',sexe:s,boucle:1,lent:.55,fort:['mollets','épaules'],aide:['quadriceps','fessiers','adducteurs'],cam:{c:[0,1.0,0],h:2.35,l:1.8,az:14,el:5},debut:.5,
   etapes:[[0,'Pieds joints','Debout, bras le long du corps, genoux souples.',.0],[.16,'Ouverture','Saute, écarte les pieds et monte les bras sur les côtés.',.27],[.4,'Ouvert','Pieds plus larges que les épaules, mains au-dessus de la tête.',.5],[.66,'Fermeture','Resserre d’un petit saut, avant du pied puis talon.',.78]]},
   ()=>{const S=new E1.Suite(s,S0,{y:.862,a:4,P:4}),lam=x=>x;const c=()=>S.n(.13,{y:.925,a:1,P:42,dec:'LR'}).n(.09,{l:[6,14,34,12]}).n(.11,{y:.905,vol:1,a:2,P:24,pose:S1}).n(.05,{P:10}).n(.13,{y:.815,a:6,P:2}).n(.13,{y:.888,a:2,P:40,dec:'LR'}).n(.10,{l:[7,14,34,12]}).n(.11,{y:.918,vol:1,a:1,P:26,pose:S0}).n(.05,{P:12}).n(.10,{y:.862,a:4,P:4});
     c();const t0=S.t;c();const t1=S.t;c();const PH=per([[0,9],[.08,12],[.36,120],[.50,163],[.56,163],[.86,46],[.95,14]]),CF=per([[0,8],[.36,22],[.5,9],[.56,9],[.8,20]]);
     return S.cles(t0,t1).map(([t,o])=>{const u=t/(t1-t0),q={...o};Object.assign(q,br(o,1,'L',PH(u),CF(u)),br(o,-1,'R',PH(u),CF(u)));return[t,q]})});
}
{ // PATINEURS
  const X=.50,px=.42,SG=E1.SG,s='f';
  E1.saut('patineurs',{nom:'Patineurs',sexe:s,boucle:1,lent:.5,fort:['fessiers','quadriceps'],aide:['mollets','adducteurs','obliques'],cam:{c:[0,.76,0],h:1.9,l:2.2,az:20,el:8,suit:[0,0,0],fs:[.35,0,0]},debut:.18,
   etapes:[[0,'Appui','Sur une jambe, hanches en arrière, l’autre pied croise derrière.',.05],[.22,'Poussée','Pousse le sol sur le côté.',.42],[.45,'Vol','Saute latéralement, la jambe libre s’ouvre.',.58],[.72,'Réception','Amortis sur l’autre jambe, le bras opposé vient devant.',.92]]},
   ()=>{const S=new E1.Suite(s,{L:[X,0,.1,6],R:[X-.3,0,-.15,0]},{y:.70,x:.4,z:-.05,a:30,PR:40});S.n(.02,{dec:'R',PR:42});
    const c=(A,B)=>{const g=SG[A],f=B==='L'?[X,0,.1,6]:E1.MIR.f([X,0,.1,6]);
      S.n(.20,{y:.555,x:g*(px-.03),a:47,ro:0,yw:g*4,sur:A,['P'+A]:0,['l'+B]:[-27,62,20,g*32],['b'+B]:[52,8,-16,-10],['b'+A]:[-48,22,20]})
       .n(.16,{y:.60,x:g*(px-.08),a:42,sur:A,['P'+A]:2,['l'+B]:[-15,68,14,g*16],['b'+B]:[36,20,0,0],['b'+A]:[-22,34,20]})
       .n(.13,{y:.855,x:g*.12,z:-.0,a:22,yw:0,ro:g*6,['P'+A]:42,dec:A,['l'+B]:[16,54,8,-g*24],['b'+B]:[8,42,20,8],['b'+A]:[14,42,24]})
       .n(.13,{['l'+A]:[-12,40,24,g*14],['l'+B]:[18,28,14,-g*26],ro:0,['b'+B]:[-14,40,22],['b'+A]:[28,38,18]})
       .n(.13,{y:.835,x:-g*.28,z:0,vol:1,a:24,ro:-g*4,['P'+B]:20,['l'+A]:[-20,56,20,g*2],['b'+A]:[42,28,6],['b'+B]:[-30,34,22],pose:{[B]:f}}).n(.08,{['P'+B]:2,['l'+A]:[-25,60,20,-g*18]})};
    c('L','R');c('R','L');const t0=S.t;c('L','R');c('R','L');const t1=S.t;c('L','R');S.n(.1,{y:.7,pose:{L:[-.3,0,-.1,0]}});return S.cles(t0,t1)});
}
// bras tendu vers un point de hauteur y et d'écart x : z de la main devant (+) ou derrière l'épaule
const tendZ=(s,o,x,y,l=s==='m'?.628:.553)=>{let z=o.p[2]+.6;for(let i=0;i<5;i++){const A=calc(s,{...o,h:[x,y,z]}).p['upperarm01.L'];z=A.z+Math.sqrt(Math.max(.01,l*l-(A.y-y)**2-(A.x-x)**2))}return z};
{ // SKIERG
  // colonne en z, poulies hautes en X, y, zp ; un câble par main
  OBJ.s1_skierg=o=>{const g=new THREE.Group(),{z,y,zp,X}=o,add=(A,B,r,m)=>{const t=tige(r,m);t.relie(V(...A),V(...B));g.add(t)};
    const pl=bloc(.62,.03,1.0,NOIR,.03);pl.position.set(0,.015,z-.38);g.add(pl,post(0,.03,y+.02,z+.05,NOIR,.085),mesh(new THREE.BoxGeometry(2*X+.08,.06,.07),NOIR,0,y+.03,zp+.02));add([0,y+.03,zp],[0,y+.03,z+.05],.028,NOIR);
    const c=cyl(.24,.12,GRIS,'z',56);c.position.set(0,1.02,z+.06);const c2=cyl(.17,.125,NOIR,'z',48);c2.position.copy(c.position);g.add(c,c2);const e=mesh(new THREE.BoxGeometry(.2,.14,.03),NOIR,0,1.5,z-.02);e.rotation.x=-.25;g.add(e,mesh(new THREE.BoxGeometry(.16,.1,.032),BLANC,0,1.5,z-.024));
    for(const s of[-1,1]){const r=cyl(.035,.022,GRIS);r.position.set(s*X,y-.02,zp);g.add(r)}
    const L=['L','R'].map(s=>{const t=tige(.004,BLANC,8),h=axe(cyl(.014,.15,BLEU)),q=tige(.008,NOIR,8);g.add(t,h,q);return[s,t,h,q]});
    g.userData.maj=p=>{for(const[s,t,h,q]of L){const m=p['main'+s],A=V((s==='L'?1:-1)*X,y-.04,zp),d=A.clone().sub(m).normalize(),n=m.clone().addScaledVector(d,.07);h.position.copy(m);h.quaternion.setFromUnitVectors(V(1,0,0),p.r[s].ax.clone().applyQuaternion(p['qm'+s]));q.relie(m,n);t.relie(A,n)}};return g};
  const s='m',T=2.0,Q=(p,a,sp,hd,P,h,e,g=[0,0])=>({p,pr:[a],sp:[sp],hd:[hd],f:[.14,.03,.12,P,6,0],k:[.16,0,1],h,e,t:IN,w:[0],c:1,g});
  const K=[[0,Q([0,1.035,.055],3,-2,-4,16,[.17,1.93,.40],[.75,-.8,.15],[6,4])],
   [.16,Q([0,1.018,.03],12,8,-6,10,[.18,1.70,.45],[.75,-.8,-.05],[2,2])],
   [.32,Q([0,.985,-.03],24,15,-10,3,[.20,1.38,.44],[.75,-.7,-.4])],
   [.48,Q([0,.94,-.095],35,18,-14,0,[.245,1.03,.33],[.7,-.35,-.8])],
   [.62,Q([0,.90,-.14],42,18,-16,0,[.295,.775,.07],[.55,.2,-1])],
   [.76,Q([0,.885,-.155],44,16,-16,0,[.31,.715,-.165],[.45,.6,-.8])],
   [.90,Q([0,.89,-.15],42,14,-15,0,[.31,.725,-.155],[.45,.55,-.8])],
   [1.12,Q([0,.94,-.09],32,10,-12,0,[.295,.93,.17],[.65,-.1,-1])],
   [1.36,Q([0,.985,-.03],18,5,-8,2,[.235,1.25,.39],[.75,-.7,-.5])],
   [1.62,Q([0,1.015,.02],8,0,-5,8,[.19,1.62,.43],[.75,-.8,-.1],[2,2])],
   [1.84,Q([0,1.032,.05],4,-2,-4,14,[.17,1.87,.41],[.75,-.8,.1],[5,4])]];K.push([T,K[0][1]]);
  enchaine('ski-erg',{nom:'SkiErg',sexe:s,boucle:1,lent:.75,objets:{s1_skierg:{z:.72,y:2.16,zp:.50,X:.30}},fort:['dorsaux','abdos'],aide:['triceps','épaules','fessiers','ischios'],cam:{c:[0,1.12,.2],h:2.55,l:1.8,az:118,el:5},debut:.32,
   etapes:[[0,'Départ','Grandis-toi, mains au-dessus du front, talons légèrement levés.',.02],[.1,'Tirage','Enroule le buste, les abdos tirent avec les bras.',.36],[.55,'Fin','Hanches en arrière, mains le long des cuisses, bras presque tendus.',.76],[.95,'Retour','Redresse-toi en remontant les mains devant toi.',1.4]],k:K});
}
{ // RAMEUR
  const s='f',D=F_,ys=.36,yp=ys+.098,b=[.27,.65],T=2.3;
  OBJ.s1_rameur=()=>{const g=new THREE.Group(),r=mesh(new THREE.BoxGeometry(.055,.07,1.75),NOIR,0,.27,-.28);g.add(r);const l=mesh(new THREE.BoxGeometry(.03,.012,1.7),GRIS,0,.31,-.28);g.add(l);
    const a=tige(.022,NOIR);a.relie(V(0,.27,-1.12),V(0,.03,-1.16));g.add(a,mesh(new THREE.BoxGeometry(.5,.035,.06),NOIR,0,.018,-1.16));const c=tige(.028,NOIR);c.relie(V(0,.27,.55),V(0,.12,1.05));g.add(c);
    const f=cyl(.27,.10,GRIS,'x',56);f.position.set(0,.36,1.18);const f2=cyl(.20,.105,NOIR,'x',48);f2.position.copy(f.position);g.add(f,f2,mesh(new THREE.BoxGeometry(.56,.03,.06),NOIR,0,.015,1.0),mesh(new THREE.BoxGeometry(.56,.03,.06),NOIR,0,.015,1.36));for(const z of[1.0,1.36])g.add(post(0,.02,.2,z,NOIR,.05));
    for(const x of[-1,1]){const p=bloc(.13,.02,.31,NOIR,.02);p.rotation.x=-45*D2R;p.position.set(x*.125,.262,.605);g.add(p);const m=mesh(new THREE.TorusGeometry(.055,.009,8,24,Math.PI),GRIS,x*.125,.27,.60);m.rotation.x=45*D2R;g.add(m)}
    const m=tige(.016,NOIR);m.relie(V(0,.5,1.1),V(0,.92,1.0));const e=mesh(new THREE.BoxGeometry(.2,.14,.03),NOIR,0,.96,.98);e.rotation.x=.15;g.add(m,e,mesh(new THREE.BoxGeometry(.16,.1,.034),BLANC,0,.96,.978));
    const S=bloc(.30,.045,.24,COUS,.05),S2=mesh(new THREE.BoxGeometry(.1,.045,.14),GRIS),h=axe(cyl(.015,.46,BLEU)),ch=tige(.005,ACIER,8);g.add(S,S2,h,ch);
    g.userData.maj=(p,o)=>{S.position.set(0,ys-.0225,o.p[2]-.02);S2.position.set(0,ys-.055,o.p[2]-.02);const q=p.mainL.clone().add(p.mainR).multiplyScalar(.5);h.position.copy(q);ch.relie(q,V(0,.52,1.10))};return g};
  const cles=()=>{const q=(z,a,sp,hd,P,m,e)=>{const o={p:[0,yp,z],pr:[a],sp:[sp],hd:[hd],f:[.125,b[0],b[1],P,3,0],k:[.03,1,.25],t:IN,w:[0],c:.95,g:[0,m>.6?6:mix(-8,6,m)],e};const y=.735,Z=tendZ(s,{...o,e:[.6,-.6,-.3]},.18,y),B=loc(o.p,a,[0,.245,.165])[2];return{...o,h:[.18,y+.0*m,mix(B,Z,m)]}};
   const d=[.6,-.7,-.3],f=[.62,-.35,-1],A=q(.185,30,6,-14,-26,1,d);
   return[[0,A],[.22,q(.06,30,6,-14,-34,1,d)],[.42,q(-.11,23,5,-11,-41,1,d)],[.60,q(-.245,4,3,-2,-42,1,d)],[.72,q(-.285,-9,2,4,-42,.55,mx(d,f,.6))],[.84,q(-.292,-17,2,8,-42,.04,f)],[.95,q(-.292,-18,2,8,-42,.0,f)],[1.12,q(-.292,-14,2,6,-42,.60,mx(d,f,.6))],[1.26,q(-.291,-4,3,2,-42,1,d)],[1.46,q(-.27,17,5,-8,-42,1,d)],[1.75,q(-.11,27,6,-13,-40,1,d)],[2.05,q(.10,30,6,-14,-31,1,d)],[T,A]]};
  pret('rameur',{nom:'Rameur',sexe:s,boucle:1,lent:.8,objets:{s1_rameur:1},fort:['quadriceps','dorsaux','fessiers'],aide:['ischios','trapèzes','biceps','lombaires'],cam:{c:[0,.60,.09],h:1.5,l:2.95,az:70,el:9},debut:.02,n:[[],[],[],[]],
   etapes:[[0,'Prise d’eau','Tibias verticaux, bras tendus, buste penché vers l’avant.',.02],[.12,'Poussée','Pousse avec les jambes, les bras restent tendus.',.42],[.56,'Finition','Ouvre le buste, puis tire la poignée sous la poitrine.',.93],[1.02,'Retour','Bras, buste, puis jambes : la poignée passe avant les genoux.',1.5]]},cles);
}
{ // VÉLO À AIR
  const s='m',D=M_,cy=.38,cz=.24,R=.165,yh=1.195,pv=[.42,.45],RL=.88,T=1.0,xh=.245;
  const ped=f=>[cy+R*c_(f),cz+R*s_(f)],lev=f=>-4-10.5*c_(f-12),main=f=>[pv[0]+RL*c_(lev(f)),pv[1]+RL*s_(lev(f))];
  OBJ.s1_velo=()=>{const g=new THREE.Group(),add=(A,B,r,m)=>{const t=tige(r,m);t.relie(V(...A),V(...B));g.add(t);return t},se=yh-.112;
    const S=bloc(.24,.07,.27,COUS,.08);S.position.set(0,se-.035,-.005);g.add(S);add([0,se-.06,-.03],[0,.42,.16],.022,GRIS);add([0,.42,.16],[0,.06,-.30],.028,NOIR);add([0,.40,.16],[0,.40,.80],.03,NOIR);add([0,.30,.62],[0,.06,1.05],.028,NOIR);
    for(const z of[-.32,1.07])g.add(mesh(new THREE.BoxGeometry(.56,.045,.07),NOIR,0,.03,z));add([0,.06,-.30],[0,.06,1.05],.024,NOIR);
    const w=cyl(.33,.10,GRIS,'x',64);w.position.set(0,.47,.82);const w2=cyl(.07,.13,NOIR);w2.position.copy(w.position);g.add(w,w2);const vent=new THREE.Group();for(let i=0;i<9;i++){const q=mesh(new THREE.BoxGeometry(.108,.21,.028),NOIR);q.position.set(0,.19*Math.cos(i*.698),.19*Math.sin(i*.698));q.rotation.x=i*.698;vent.add(q)}vent.position.copy(w.position);g.add(vent);
    const j=cyl(.045,.10,GRIS);j.position.set(0,cy,cz);g.add(j);add([0,.80,.78],[0,1.12,.72],.016,NOIR);const e=mesh(new THREE.BoxGeometry(.2,.13,.03),NOIR,0,1.16,.71);e.rotation.x=-.3;g.add(e);
    const L=['L','R'].map(c=>{const g1=c==='L'?1:-1,m=tige(.015,GRIS),pd=mesh(new THREE.BoxGeometry(.11,.022,.10),NOIR),l=tige(.017,GRIS),po=tige(.021,BLEU),bi=tige(.011,GRIS),a=cyl(.03,.05,NOIR);a.position.set(g1*xh,...pv);const t=tige(.02,NOIR);t.relie(V(0,.40,pv[1]),V(g1*xh,...pv));g.add(m,pd,l,po,bi,a,t);return[c,g1,m,pd,l,po,bi]});
    g.userData.maj=(p,o)=>{const f0=o.B[0];vent.rotation.x=f0*D2R*3;for(const[c,g1,m,pd,l,po,bi]of L){const f=f0+(g1>0?0:180),P=ped(f),x=g1*.075,th=lev(f);m.relie(V(x,cy,cz),V(x,...P));const q=o['f'+c];pd.position.set(g1*.125,P[0]-.0,P[1]);pd.rotation.x=q[3]*D2R;const a=V(g1*xh,...pv),u=V(0,c_(th),s_(th));l.relie(a,a.clone().addScaledVector(u,RL-.05));po.relie(a.clone().addScaledVector(u,RL-.06),a.clone().addScaledVector(u,RL+.06));bi.relie(V(x+g1*.02,...P),a.clone().addScaledVector(u,.13))}};return g};
  const cles=()=>{const K=[],n=24;for(let i=0;i<=n;i++){const f=360*i/n,o={p:[0,yh,0],pr:[15,0,1.1*s_(f)],sp:[6,5.5*c_(f),0],hd:[-12,-5*c_(f),0],B:[f],c:1,w:[0]};
    for(const[c,g,q]of[['L',1,f],['R',-1,f+180]]){const P=ped(q),H=main(q),pi=16-7*s_(q)+5*(1-c_(q))*.5+4*(1-s_(q))*.5;o['f'+c]=[g*.125,P[0]+.012*c_(pi),P[1]+.012*s_(pi),pi,g*3,0];o['k'+c]=[g*.04,.3,1];o['h'+c]=[g*xh,H[0],H[1]];o['e'+c]=[g*.55,-1,-.55];o['t'+c]=[0,c_(lev(q)),s_(lev(q))]}
    K.push([T*i/n,o])}return K};
  pret('velo-a-air',{nom:'Vélo à air',sexe:s,boucle:1,lent:.65,objets:{s1_velo:1},fort:['quadriceps','fessiers'],aide:['ischios','mollets','épaules','dorsaux','triceps'],cam:{c:[0,.95,.32],h:2.15,l:2.1,az:66,el:7},debut:.12,n:[[],[],[],[]],
   etapes:[[0,'Réglage','En bas, le genou reste à peine fléchi. Buste droit, abdos serrés.',.02],[.2,'Pousse et tire','Une main pousse, l’autre tire, en même temps que les jambes.',.25],[.45,'Alterne','Le genou monte quand la main du même côté revient.',.5],[.7,'Rythme','Pédale rond, épaules basses, sans te balancer.',.75]]},cles);
}
// tirets au sol qui défilent : B[1] = distance parcourue vers l'avant (B[0] vers la gauche)
OBJ.s1_sol=o=>{const g=new THREE.Group(),L=[];for(let i=-9;i<=9;i++)for(const s of[-1,1]){const m=mesh(new THREE.PlaneGeometry(.045,o.pas*.5),new THREE.MeshBasicMaterial({color:PAL.filet,transparent:true}),s*(o.w||.5),.003,0);m.rotation.x=-Math.PI/2;m.castShadow=m.receiveShadow=false;g.add(m);L.push([i,m])}
  g.userData.maj=(p,q)=>{for(const[i,m]of L){m.position.z=i*o.pas-(((q.B[1]%o.pas)+o.pas)%o.pas)+(o.z||0);m.material.opacity=.7*(1-ss(o.r0||1.3,o.r1||2.4,Math.abs(m.position.z-(o.z||0))))}};return g};
const RK={e:[.03,-.03,.27],w:[0,1,0,.9,-.1],c:.6,g:[8,14],t:IN}; // barre posée sur les épaules, coudes hauts
{ // THRUSTER
  const s='m',x=.34,f=[.18,0,.147,0,18,0],k=[.40,0,1],P0=[0,.978,.003],P1=[0,.405,-.165],fs=u=>{const a=mix(3,21,u),p=mx(P0,P1,u);return{p,pr:[a],hd:[mix(-2,-14,u)],f,k,h:loc(p,a,[x,mix(.510,.532,u),.106]),...RK}};
  const D=Array.from({length:9},(_,i)=>{const u=i/8;return[.15+1.0*u,fs(u*u*(3-2*u))]}),M=[[.07,.96],[.17,.80],[.28,.56],[.38,.34],[.47,.17],[.54,.07]].map(([d,u])=>[1.2+d,fs(u)]),h0=M.at(-1)[0];
  const hau={p:[0,.978,0],pr:[1],hd:[2],f,h:[x,2.09,.02],e:[1,-.3,.35],w:[0,1,0,.75,-.65],c:1,g:[10,0],t:IN};
  const bas=[[h0+1.0,hau],[h0+1.35,{...hau,hd:[-7],p:[0,.978,.01],pr:[-3],h:[x,1.88,.12],e:[.7,-.5,.4],w:[0,1,0,.85,-.45],g:[10,3]}],[h0+1.55,{...hau,hd:[-9],p:[0,.975,.01],pr:[-4],h:[x,1.70,.165],e:[.35,-.45,.4],w:[0,1,0,.9,-.25],c:.85,g:[10,8]}],[h0+1.73,{...fs(0),p:[0,.962,.004],pr:[1],h:[x,1.505,.112],hd:[-6]}]],T=h0+1.95;
  enchaine('thruster',{nom:'Thruster',sexe:s,boucle:1,lent:.6,objets:{barre:1},fort:['quadriceps','fessiers','épaules'],aide:['triceps','abdos','trapèzes','mollets'],cam:{c:[0,1.18,0],h:2.75,l:2.1,az:50,el:6},debut:1.2,
   etapes:[[0,'Descente','Front squat : coudes hauts, talons au sol.',.65],[1.08,'Bas','Hanches sous les genoux, buste droit.',1.2],[1.35,'Poussée','Remonte vite, l’élan des jambes fait partir la barre.',h0+.16],[h0+.25,'Bras tendus','Finis avec les bras, barre au-dessus de la tête.',h0+.7],[h0+1.05,'Retour','Ramène la barre sur les épaules et enchaîne la descente.',h0+1.6]],
   k:[[0,fs(0)],...D,[1.2,fs(1)],...M,[h0+.12,{...fs(0),p:[0,1.0,.008],pr:[-1],hd:[-9],f:[.18,.0,.147,12,18,0],h:[x,1.565,.125],g:[9,13]}],[h0+.24,{...hau,p:[0,1.0,.01],pr:[-3],hd:[-11],f:[.18,.0,.147,14,18,0],h:[x,1.74,.165],e:[.35,-.45,.4],w:[0,1,0,.9,-.25],c:.85,g:[10,8]}],[h0+.38,{...hau,p:[0,.985,.008],pr:[-2],hd:[-6],h:[x,1.93,.105],e:[.7,-.5,.4],w:[0,1,0,.85,-.45],g:[10,3]}],[h0+.6,hau],...bas,[T,fs(0)]],pre:tendre(s,[[0,0],[h0+.38,0],[h0+.6,-1],[h0+1.0,-1],[h0+1.3,0],[T,0]],.607)});
}
{ // SQUAT BARRE AU-DESSUS DE LA TÊTE
  const s='f',x=.44,F=u=>{const a=mix(1,27,u);return{p:mx([0,.900,.0],[0,.37,-.165],u),pr:[a],sp:[mix(0,-5,u)],hd:[mix(0,-14,u)],f:[.17,0,.12,0,18,0],k:[.38,0,1],h:[x,mix(1.875,1.30,u),mix(.02,.035,u)],e:[1,-.4,mix(-.2,-.45,u)],t:IN,w:[-14],c:1,g:[8,0]}};
  ajoute('squat-overhead',{nom:'Squat barre au-dessus de la tête',sexe:s,lent:.7,objets:{barre:{r:.16}},fort:['quadriceps','fessiers','épaules'],aide:['trapèzes','abdos','lombaires','triceps'],cam:{c:[0,1.03,0],h:2.5,l:2.15,az:52,el:7},T:[.5,1.6,.35,1.3],
   n:[['Départ','Prise large, bras verrouillés, barre au-dessus de la nuque.'],['Descente','Descends entre tes hanches en poussant la barre vers le haut.'],['Bas','Hanches sous les genoux, barre au-dessus du milieu des pieds.'],['Remontée','Pousse le sol, bras toujours tendus.']],
   ch:F,pre:tendre(s,[[0,-1],[9,-1]],.558)});
}
{ // ÉPAULÉ COMPLET : tirage de l'épaulé debout validé, réception en squat
  const base=EX.find(e=>e.id==='epaule-debout').k,pl=[];{let c={};for(const[t,o]of base){c={...c,...o};pl.push([t,c])}}
  const en=t=>pl.find(q=>Math.abs(q[0]-t)<1e-6)[1],rot=(v,a)=>[v[0],v[1]*c_(a)-v[2]*s_(a),v[1]*s_(a)+v[2]*c_(a)];
  // même posture des bras par rapport au buste, bassin et inclinaison changés
  const refait=(o,p,a,plus_={})=>{const l=rot(plus(o.h,o.p,-1),-o.pr[0]),d=a-o.pr[0],w=o.w?.[1]?[o.w[0],o.w[1],...rot(o.w.slice(2),d)]:o.w;return{...o,p,pr:[a],h:plus(rot(l,a),p),e:rot(o.e,d),w:w||[0],...plus_}};
  const F=(w,ou,z=.147)=>[w,0,z,0,ou,0],f1=F(.18,18),k=[.40,0,1],rk=en(2.35),P1=[0,.405,-.165],sq=(u,o={})=>refait(rk,mx([0,.985,.0],P1,u),mix(3,21,u),{f:f1,k,hd:[mix(-2,-14,u)],...o});
  const T0=pl.filter(q=>q[0]<=1.62),rec=[[1.78,1.0,-.01,-1,[.15,0,.146,18,14,0]],[1.86,.93,-.035,3,[.162,.022,.147,10,16,0]],[1.92,.86,-.06,6,[.172,.022,.147,4,17,0]],[1.98,.775,-.085,10,[.18,.004,.147,0,18,0]],[2.04,.69,-.108,13,f1],[2.11,.60,-.130,16,f1],[2.18,.525,-.148,18.5,f1]].map(([t,y,z,a,f])=>[t,refait(en(t),[0,y,z],a,{f,k,hd:[-8]})]);
  const up=[[2.62,1],[2.8,.93],[3.0,.78],[3.2,.56],[3.4,.33],[3.6,.14],[3.85,0]].map(([t,u])=>[t,sq(u)]),d=.45,fin=pl.filter(q=>q[0]>=4.0).map(([t,o])=>[+(t+d).toFixed(3),{...o,...(t<6?{f:f1,k}:{})}]);
  enchaine('clean-complet',{nom:'Épaulé complet (clean)',sexe:'m',lent:.4,objets:{barre:1},fort:['fessiers','quadriceps','trapèzes'],aide:['ischios','lombaires','mollets','épaules','avant-bras'],cam:{c:[0,.92,0],h:2.2,l:2.1,az:47,el:9},debut:2.45,
   etapes:[[0,'Départ','Dos plat, épaules au-dessus de la barre, bras tendus.',.2],[1.0,'Tirage','Pousse le sol, puis étends chevilles, genoux et hanches d’un coup.',1.60],[1.72,'Passage','Glisse sous la barre et tourne vite les coudes.',1.94],[2.1,'Réception','Front squat complet, coudes hauts, barre sur les épaules.',2.5],[2.75,'Remontée','Redresse-toi sans baisser les coudes.',3.5]],
   k:[...T0,...rec,[2.38,sq(1)],[2.5,sq(1.02)],...up,[4.3,sq(0)],...fin],pre:tendre('m',[[0,1],[1.6,1],[1.72,0],[5.5,0],[5.75,1],[7.5,1]],.645)});
}
{ // SOULEVÉ SUMO, TIRAGE HAUT
  const s='f',x=.10,f=[.36,0,.115,0,34,0],k=[.72,0,.8],b={f,k,t:IN,c:1,w:[0,0,0,-1,.12]},q=(p,a,y,z,e,g=0,o={})=>({...b,p,pr:[a],hd:[-.5*a],h:[x,y,z],e,g:[g,0],...o}),e0=[1,0,-.5];
  const K=[[0,q([0,.505,-.185],45,.225,.13,e0,0,{w:[0,0,0,-1,.12]})],[.5,q([0,.505,-.185],45,.225,.13,e0)],[.86,q([0,.635,-.16],41,.40,.165,e0)],[1.10,q([0,.765,-.09],24,.60,.175,e0)],[1.27,q([0,.875,.0],0,.80,.165,e0,4)],
   [1.38,q([0,.905,.01],-4,.95,.17,[1,.35,-.45],10,{w:[0,.88,0,-1,.12],f:[.36,0,.115,14,34,0]})],[1.50,q([0,.89,.005],-3,1.12,.175,[1,.65,-.3],10,{w:[0,.88,0,-1,.12],f:[.36,0,.115,8,34,0]})],[1.66,q([0,.865,0],-1,1.265,.165,[1,.75,-.15],10,{w:[0,.88,0,-1,.12]})],[1.76,q([0,.862,0],-1,1.275,.165,[1,.75,-.15],10,{w:[0,.88,0,-1,.12]})],
   [2.05,q([0,.862,0],0,1.12,.175,[1,.65,-.3],6,{w:[0,.88,0,-1,.12]})],[2.32,q([0,.862,-.005],1,.93,.175,[1,.3,-.45],2,{w:[0,.88,0,-1,.1]})],[2.55,q([0,.855,-.01],3,.79,.17,e0)],[2.85,q([0,.79,-.075],20,.62,.175,e0)],[3.2,q([0,.635,-.16],41,.40,.165,e0)],[3.6,q([0,.505,-.185],45,.225,.13,e0)]];
  enchaine('souleve-sumo-tirage-haut',{nom:'Soulevé sumo, tirage haut',sexe:s,lent:.55,objets:{barre:1},fort:['fessiers','quadriceps','trapèzes'],aide:['adducteurs','ischios','épaules','lombaires','biceps'],cam:{c:[0,.80,0],h:2.0,l:2.1,az:46,el:8},debut:.2,
   etapes:[[0,'Départ','Pieds larges, prise serrée entre les jambes, dos plat.',.2],[.5,'Poussée','Pousse le sol, bras tendus, la barre monte contre toi.',1.05],[1.2,'Extension','Tends les hanches d’un coup et hausse les épaules.',1.36],[1.42,'Tirage','Finis avec les coudes hauts, barre sous le menton.',1.70],[1.9,'Retour','Tends les bras, puis redescends les hanches.',2.8]],
   k:K,pre:tendre(s,[[0,1],[1.24,1],[1.38,0],[2.35,0],[2.55,1],[3.6,1]],.551)});
}
{ // WALL BALL : même geste que « wallball », vol du ballon en vraie parabole
  const s='f',f=[.19,0,.147,0,18,0],k=[.36,0,1],b=(y,z,dy=-.02)=>({h:[.155,y+dy,z-.02],B:[0,y,z,0,0,0]}),t0=1.60,tm=1.92,t2=2.34,A=[0,2.12,.33],W=[0,2.72,.60],R=[0,1.88,.345],go=vol3(t0,A,tm,W),re=vol3(tm,W,t2,R),T=3.05;
  enchaine('wall-ball',{nom:'Wall ball',sexe:s,boucle:1,lent:.5,objets:{medball:1,cible:{z:.78,y:2.72}},fort:['quadriceps','fessiers','épaules'],aide:['triceps','abdos','mollets','ischios'],cam:{c:[0,1.45,.2],h:3.2,l:2.1,az:112,el:4},debut:1.0,
   etapes:[[0,'Départ','Ballon contre le haut de la poitrine, coudes dessous.',.05],[.2,'Descente','Hanches sous les genoux, buste haut, talons au sol.',.95],[1.08,'Lancer','Pousse fort dans les jambes, puis tends les bras vers la cible.',1.56],[1.72,'Réception','Bras hauts, rattrape le ballon.',2.34],[2.42,'Amorti','Ramène le ballon à la poitrine et enchaîne la descente.',2.75]],
   k:[[0,{p:[0,.905,.003],pr:[2],hd:[-14],f,k,...b(1.25,.27),e:[.45,-1,-.1],t:[-.1,.75,-.65],c:.18}],[.12,{}],
    [.90,{p:[0,.375,-.17],pr:[27],hd:[-34],...b(.86,.27)}],[1.0,{p:[0,.375,-.17]}],[1.17,{p:[0,.58,-.115],pr:[18],hd:[-32],...b(1.075,.275)}],
    [1.32,{p:[0,.82,-.03],pr:[6],hd:[-30],...b(1.355,.27)}],
    [1.43,{p:[0,.925,.025],pr:[0],hd:[-34],f:[.19,0,.147,16,18,0],h:[.15,1.585,.26],B:[0,1.63,.29]}],
    [1.53,{p:[0,.95,.035],f:[.19,0,.147,26,18,0],h:[.14,1.785,.275],B:[0,1.90,.31]}],
    [t0,{p:[0,.952,.035],h:[.135,1.925,.28],B:A}],[1.72,{p:[0,.935,.02],f:[.19,0,.147,14,18,0],hd:[-36],h:[.15,1.93,.27]}],[tm,{p:[0,.905,0],f,h:[.16,1.90,.28]}],[2.2,{h:[.165,1.86,.31],hd:[-32]}],
    [t2,{p:[0,.905,.003],h:[.155,1.825,.325],B:R,hd:[-28]}],[2.52,{p:[0,.895,.0],pr:[2],hd:[-20],...b(1.54,.31)}],[2.72,{p:[0,.895,.0],...b(1.32,.28),hd:[-15]}],[T-.12,{...b(1.25,.27)}],[T,{p:[0,.905,.003],pr:[2],hd:[-14],...b(1.25,.27)}]],
   pre:(o,t)=>{t=((t%T)+T)%T;if(t>=t0&&t<=t2)o.B=[...(t<tm?go:re)(t),-(t-t0)*3,0,0]}});
}
{ // FENTES MARCHÉES AVEC SAC
  OBJ.s1_sac=()=>{const g=new THREE.Group(),b=tour([[0,-.40],[.05,-.40],[.085,-.375],[.097,-.33],[.097,.33],[.085,.375],[.05,.40],[0,.40]],NOIR,40);b.rotation.z=Math.PI/2;g.add(b);for(const x of[-.2,.2]){const t=mesh(new THREE.TorusGeometry(.0975,.004,8,40),BLANC,x,0,0);t.rotation.y=Math.PI/2;g.add(t)}
    g.userData.maj=p=>{g.quaternion.copy(p.chest);const h=p.h;g.position.copy(V(0,.585,-.137).add(p.r.hip).sub(h.spine01).applyQuaternion(p.chest).add(p.p.spine01))};return g};
  const s='m',st=.92,A=0,Bz=st,Cz=2*st,L=(y,z,P)=>[.1,y,z,P,2,0],R=(y,z,P)=>[-.1,y,z,P,-2,0],arr=[-.03,-.7,.8],o=(p,a,fL,fR,kL=[.05,0,1],kR=[-.05,0,1])=>{const B=v=>loc(p,a,v),d=v=>loc([0,0,0],a,v);return{p,pr:[a],hd:[-a*.8],fL,fR,kL,kR,h:B([.30,.575,-.035]),e:d([.35,-1,.25]),t:d([-1,.1,-.1]),w:[-20],c:.7}};
  // de la fente gauche devant (z=0) à la fente droite devant (z=pas)
  const H=[[0,o([0,.560,-.375],8,L(0,0,0),R(0,-st,60),[.05,0,1],arr)],[.12,o([0,.560,-.375],8,L(0,0,0),R(0,-st,60),[.05,0,1],arr)],[.36,o([.008,.68,-.29],10,L(0,0,0),R(0,-st+.012,61),[.05,0,1],[-.03,-.5,.9])],[.58,o([.022,.84,-.15],9,L(0,0,0),R(.035,-st+.13,60),[.05,0,1],[-.04,-.25,1])],[.80,o([.03,.95,.02],6,L(0,0,0),R(.12,-.17,26))],[1.02,o([.02,.945,.24],5,L(0,0,16),R(.115,.42,-4))],[1.22,o([0,.875,.42],5,L(0,0,34),R(.045,st-.01,-12))],[1.36,o([0,.80,.485],6,L(0,0,44),R(0,st,0),[.03,-.3,1])],[1.85,o([0,.560,st-.375],8,L(0,0,60),R(0,st,0),[.03,-.7,.8],[-.05,0,1])]];
  const mi=q=>{const m=v=>[-v[0],...v.slice(1)],M=f=>[-f[0],f[1],f[2]+st,f[3],-f[4],0];return{...q,p:[-q.p[0],q.p[1],q.p[2]+st],fL:M(q.fR),fR:M(q.fL),kL:m(q.kR),kR:m(q.kL),h:[q.h[0],q.h[1],q.h[2]+st]}},T1=1.95,T=2*T1;
  const cles=()=>{const K=[...H,...H.map(([t,q])=>[t+T1,mi(q)])];K.push([T,(()=>{const q=mi(mi(H[0][1]));return q})()]);const pi=piste(K),N=80,O=[];
    for(let i=0;i<=N;i++){const t=T*i/N,q=pi.at(t),z=q.p[2],r={B:[0,z,0]};for(const c in q){if(c==='B')continue;r[c]=[...q[c]];if(/^(p|f[LR]|h[LR])$/.test(c))r[c][2]-=z}
      for(const[c,g]of[['L',1],['R',-1]]){const v=loc(r.p,r.pr[0],[.30,.575,-.035]);r['h'+c]=[r.p[0]+g*.30,v[1],v[2]]}O.push([t,r])}O[N][1]={...O[N][1],...Object.fromEntries(Object.entries(O[0][1]).filter(([c])=>c!=='B'))};return O};
  pret('fentes-sac',{nom:'Fentes marchées avec sac',sexe:s,boucle:1,lent:.75,objets:{s1_sac:1,s1_sol:{pas:st/2}},fort:['quadriceps','fessiers'],aide:['ischios','abdos','lombaires','mollets'],cam:{c:[0,.92,.0],h:2.1,l:1.9,az:60,el:8},debut:.05,n:[[],[],[],[]],
   etapes:[[0,'Fente','Genou arrière au sol, buste droit, sac calé sur les épaules.',.05],[.2,'Remontée','Pousse dans le talon avant.',.55],[.75,'Pas suivant','Avance l’autre jambe sans t’arrêter.',1.02],[1.25,'Descente','Pose le pied, puis descends à la verticale.',1.6],[T1+.1,'Autre côté','Même longueur de pas, tibia avant presque vertical.',T1+.05]]},cles);
}
// ----- Burpees : phases au sol communes (reprises du burpee du lot C3), poitrine au sol. xm, zm = mains, xf = écart des pieds -----
const burpee=(s,{xm=.27,zm=.42,y0=.035,xf=.15,main={t:IN,w:PLAT,c:[.02]},bas=.4}={})=>{const D=DIM[s],hz=s==='m'?1:.92,L=LG[s],sol={h:[xm,y0,zm],...main},pl0=(a,bz)=>{const P=84-a,[ay,az]=chev(D,.02,bz,P);return{p:[0,ay+L*s_(a),az+L*c_(a)],pr:[90-a],P}},zS=calc(s,{p:pl0(19.1,0).p,pr:pl0(19.1,0).pr,h:[xm,y0,1.3]}).p['upperarm01.L'].z,Bz=zm-zS+.02;
  const haut=(()=>{let a=19.1;const f=a=>{const q=pl0(a,Bz),A=calc(s,{p:q.p,pr:q.pr,sp:[0],hd:[-12],...sol}).p['upperarm01.L'];return Math.hypot(A.x-xm,A.y-y0-.022,A.z-zm)-(s==='m'?.558:.505)};return cherche(f,8,34)})();
  const pl=(a,o={})=>{const q=pl0(a,Bz);return{p:q.p,pr:q.pr,sp:[0],hd:[-12],f:[.13,.02,Bz,q.P,0,0],k:[0,-1,.02],e:[.85,.4,-1],...sol,...o}};
  const acc=(th,a,P,z,y=0,sp=22,x=xf)=>{const B=p=>({p,pr:[a],sp:[sp],hd:[-34],f:[x,y,z,P,8,0],k:[.45,.25,1],e:[.8,.2,-1],...sol});return B(appui(s,B,th,.985))};
  const pied=(y,a,sp,P=0,o={})=>({p:[0,y,-.03],pr:[a],sp:[sp],hd:[-a*.55],f:[xf,0,.1,P,8,0],k:[.36,0,1],...o});
  const entre=(A,B,u,o={})=>{const r={};for(const c of['p','pr','sp','hd','f','k'])r[c]=mx(A[c],B[c],u);const S=calc(s,{...r,h:[xm,.12,zm]}).p['upperarm01.L'],y=S.y-y0-.08,dz=zm-S.z,l=Math.hypot(y,dz,xm-S.x),q=Math.min(1,(s==='m'?.60:.535)/l);return{...r,h:[xm,S.y-y*q,S.z+dz*q],e:[.7,.1,-1],t:[-1,.1,.25],w:[0,.85,0,-.25,1],c:[.06],...o}};
  // de la main posée jusqu'au retour des pieds, à partir de t
  const A2=acc(-8,72,30,.1),R1=acc(-8,72,24,.1),sq=t=>[[t,A2],[t+.13,acc(-3,76,40,.1)],[t+.24,acc(1,84,52,-.18*hz,.07,16)],[t+.36,acc(1,84,58,-.60*hz,.09,8)],[t+.50,pl(haut-.8)],[t+.60,pl(haut-.6)],[t+.98,pl(bas)],[t+1.10,pl(bas)],[t+1.52,pl(haut-.8)],[t+1.62,pl(haut-.8)],[t+1.75,acc(1,84,58,-.60*hz,.09,8)],[t+1.88,acc(1,84,52,-.18*hz,.07,16)],[t+2.02,acc(-3,76,34,.1)],[t+2.14,R1]];
  return{A2,R1,sq,entre,pied,acc,pl,Bz,haut,FIN:2.14}};
const decale=(q,[x,y,z])=>{const o={...q};for(const c in q)if(/^(p|[fh][LR]?)$/.test(c)){if(c==='h'||c==='f'){const m=mir[c](q[c]);o[c+'L']=[q[c][0]+x,q[c][1]+y,q[c][2]+z,...q[c].slice(3)];o[c+'R']=[m[0]+x,m[1]+y,m[2]+z,...m.slice(3)];delete o[c]}else o[c]=[q[c][0]+x,q[c][1]+y,q[c][2]+z,...q[c].slice(3)]}return o};
const miroir=q=>{const o={};for(const c in q){const m=c.match(/^([fkhetwcg])([LR])$/);if(m)o[m[1]+(m[2]==='L'?'R':'L')]=mir[m[1]](q[c]);else if(c==='p')o.p=[-q.p[0],q.p[1],q.p[2]];else if(/^(pr|sp|hd)$/.test(c)){const v=[].concat(q[c]);o[c]=[v[0],-(v[1]||0),-(v[2]||0)]}else o[c]=q[c]}return o};
const demi=q=>{const o={};for(const c in q){const v=[].concat(q[c]),k=c.replace(/[LR]$/,'');if(k==='p'||k==='h'||k==='k'||k==='e'||k==='t')o[c]=[-v[0],v[1],-v[2]];else if(k==='f')o[c]=[-v[0],v[1],-v[2],v[3],(v[4]||0)+180,v[5]||0];else if(k==='w')o[c]=[v[0],v[1]||0,-(v[2]||0),v[3]||0,-(v[4]??1)];else if(k==='pr')o[c]=[v[0],(v[1]||0)+180,v[2]||0];else o[c]=v}return o};
// clés remises en poses complètes, un côté puis l'autre (plus aucun canal en miroir)
const pleines=K=>{const pi=piste(K);return pi.K.map(({t,o})=>[t,o])};
{ // BURPEE, SAUT EN LONGUEUR
  const s='m',DL=1.35;
  const cles=()=>{const b=burpee(s),S=new E1.Suite(s,[.15,0,.1,8],{y:.60,a:54,b:[-20,16,14]});
    // du retour des pieds au saut, puis réception accroupie un pas de saut plus loin
    S.n(.20,{y:.63,a:50,b:[-54,12,14],P:0}).n(.05,{y:.632,a:49}).n(.18,{b:[22,20,12],P:12}).n(.16,{y:.955,z:.30,a:24,b:[104,20,12],P:52,dec:'LR'}).n(.11,{l:[4,46,28],b:[128,22,12],a:16}).n(.13,{l:[52,86,16],b:[96,26,14],a:20}).n(.12,{l:[70,62,6],b:[64,26,16],a:28}).n(.06,{y:.80,z:DL-.18,vol:1,a:32,b:[52,28,18],P:-8,pose:[.15,0,DL+.1,8]}).n(.08,{P:0}).n(.18,{y:.60,a:48,b:[46,20,16],P:0});
    const J=S.cles(),t0=.36,tS=t0+b.FIN+.34,fin=J.at(-1)[1],un={...J[0][1]},deb0=decale(pleines([[0,fin],[1,fin]])[0][1],[0,0,-DL]);
    const K0=pleines([[0,{...deb0}],[1,{}]])[0][1],mid=b.entre(b.pied(.57,60,12,6),b.A2,.72);
    const K=[[0,K0],...pleines([[.20,mid],...b.sq(t0),[t0+b.FIN+.10,b.entre(b.R1,b.pied(.60,58,14,4),.35)]]),...pleines(J).map(([t,o])=>[t+tS,o])];
    const T=K.at(-1)[0],ta=tS+.42,tb=tS+1.02,off=t=>DL*ss(ta-.04,tb+.16,t),pi=piste(K),N=Math.round(T/.03),O=[];b.T=T;
    for(let i=0;i<=N;i++){const t=T*i/N,q=pi.at(t),d=off(t);for(const c of['p','fL','fR','hL','hR'])q[c][2]-=d;q.B=[0,d,0,0,0,0];O.push([t,q])}return O};
  pret('burpee-saut-en-longueur',{nom:'Burpee, saut en longueur',sexe:s,boucle:1,lent:.6,objets:{s1_sol:{pas:DL/3,r0:1.7,r1:3}},fort:['quadriceps','fessiers','pectoraux'],aide:['triceps','épaules','ischios','mollets','abdos'],cam:{c:[0,.95,.05],h:2.5,l:2.6,az:66,el:9},debut:1.40,n:[[],[],[],[]],
   etapes:[[0,'Mains au sol','Pose les mains devant les pieds.',.36],[.5,'Poitrine au sol','Jette les pieds derrière et descends la poitrine jusqu’au sol.',1.40],[1.75,'Retour des pieds','Pousse le sol et ramène les pieds près des mains.',2.48],[2.80,'Saut','Bras en arrière, puis saute loin devant, pieds joints.',3.54],[3.80,'Réception','Pose les deux pieds ensemble et enchaîne aussitôt.',3.97]]},cles);
}
{ // BURPEE PAR-DESSUS LA BARRE : saut latéral, un côté puis l'autre
  OBJ.s1_barresol=()=>{const g=new THREE.Group(),b=OBJ.barre();b.rotation.y=Math.PI/2;b.position.set(0,.225,.05);g.add(b);return g};
  const s='f',X=.60,x0=.12;
  const cles=()=>{const b=burpee(s,{xm:.24,zm:.40,xf:x0}),S=new E1.Suite(s,{L:[X+x0,0,.1,8],R:[X-x0,0,.1,-8]},{y:.56,x:X,a:52,b:[-20,16,14]});
    S.n(.18,{y:.60,x:X-.01,a:46,b:[-46,14,14],P:0}).n(.05,{y:.605,x:X-.015,a:45}).n(.15,{b:[4,30,16],P:10,ro:-5}).n(.15,{y:.945,x:X-.27,z:.03,a:10,ro:-7,b:[62,58,20],P:50,dec:'LR'}).n(.10,{l:[26,64,24],b:[74,60,24],ro:-2}).n(.09,{l:[44,90,20],b:[66,58,26],a:12,ro:2}).n(.12,{l:[32,66,14],b:[50,50,24],a:16,ro:4}).n(.09,{y:.875,x:-X+.16,z:.03,vol:1,a:20,ro:4,b:[34,44,20],P:26,pose:{L:[-X+x0,0,.1,8],R:[-X-x0,0,.1,-8]}}).n(.08,{P:4,ro:2}).n(.18,{y:.56,x:-X,a:50,ro:0,b:[30,26,16],P:0});
    const J=S.cles(),t0=.36,tS=t0+b.FIN+.34,fin=pleines(J).at(-1)[1],mid=b.entre(b.pied(.53,60,12,6),b.A2,.72),dx=o=>decale(o,[X,0,0]);
    const H=[[0,miroir(fin)],...pleines([[.20,dx(mid)],...b.sq(t0).map(([t,o])=>[t,dx(o)]),[t0+b.FIN+.10,dx(b.entre(b.R1,b.pied(.56,58,14,4),.35))]]),...pleines(J).slice(0,-1).map(([t,o])=>[t+tS,o])],T1=tS+J.at(-1)[0];
    return[...H,...H.map(([t,o])=>[t+T1,miroir(o)]),[2*T1,H[0][1]]]};
  pret('burpee-barre',{nom:'Burpee par-dessus la barre',sexe:s,boucle:1,lent:.6,objets:{s1_barresol:1},fort:['quadriceps','pectoraux','mollets'],aide:['triceps','épaules','fessiers','abdos'],cam:{c:[0,.70,.0],h:2.1,l:2.75,az:32,el:15},debut:1.40,n:[[],[],[],[]],
   etapes:[[0,'Mains au sol','Place-toi le long de la barre et pose les mains.',.36],[.5,'Poitrine au sol','Jette les pieds derrière, poitrine jusqu’au sol.',1.40],[1.75,'Retour des pieds','Ramène les deux pieds sous toi, reste bas.',2.48],[2.80,'Saut latéral','Saute par-dessus la barre, pieds joints, genoux pliés.',3.52],[3.90,'De l’autre côté','Réception souple, puis enchaîne le burpee suivant.',5.3]]},cles);
}
{ // DEVIL PRESS : burpee sur haltères, puis arraché des deux haltères
  const s='m',xm=.22,zm=.42,main={t:[0,0,1],w:[0,1,.0,-1,.05],c:[1]},hm=.066,ff=[.33,0,.12,0,20,0],k=[.80,0,1];
  const q=(p,a,h,e,th,o={})=>({p,pr:[a],sp:[0],hd:[-a*.5],f:ff,k,h,e,t:[0,s_(th),c_(th)],w:[0,0,0,-1,.05],c:[1],g:[0,0],...o});
  const cles=()=>{const b=burpee(s,{xm,zm,y0:hm,main,xf:.33,bas:1.5});
    const sol=(a,sp,o={})=>{const B=p=>({p,pr:[a],sp:[sp],hd:[-30],f:ff,k,h:[xm,hm,zm],e:[.6,.2,-1],...main,...o});return B(appui(s,B,-20,.99))},S0=sol(66,14);
    const up=[[0,q([0,.60,-.25],60,[.13,.40,-.02],[.6,.2,-1],-10)],[.20,q([0,.72,-.27],62,[.10,.51,-.12],[.7,.3,-1],-30)],[.38,q([0,.80,-.18],44,[.115,.54,.16],[.7,.2,-1],4)],[.52,q([0,.93,-.04],16,[.16,.79,.335],[.9,.2,-.7],30)],[.62,q([0,1.02,.01],-3,[.20,1.03,.31],[1,.2,-.4],52,{f:[.33,0,.12,24,20,0],g:[10,0]})],[.73,q([0,1.0,.0],-4,[.22,1.30,.36],[1,-.1,-.25],78,{f:[.33,0,.12,16,20,0],g:[12,0]})],[.84,q([0,.955,-.02],0,[.225,1.56,.30],[1,-.4,.05],115,{f:[.33,0,.12,4,20,0],g:[10,0]})],[.96,q([0,.93,-.03],3,[.225,1.80,.17],[.9,-.45,.35],148,{g:[8,0]})],[1.10,q([0,.925,-.035],4,[.22,1.965,.05],[1,-.35,.4],172,{g:[8,0]})],[1.45,q([0,.955,0],0,[.22,2.045,.02],[1,-.3,.4],176,{g:[8,0]})],[1.85,q([0,.955,0],0,[.22,2.045,.02],[1,-.3,.4],176,{g:[8,0]})],
      [2.10,q([0,.955,0],-1,[.23,1.82,.15],[.9,-.45,.35],150,{g:[6,0]})],[2.35,q([0,.95,-.0],0,[.235,1.52,.24],[.9,-.7,.05],118,{g:[2,0]})],[2.60,q([0,.95,-.01],3,[.235,1.24,.31],[.9,-.7,-.5],74)],[2.85,q([0,.93,-.05],14,[.225,.93,.335],[.8,-.2,-.9],36)],[3.15,q([0,.80,-.17],40,[.22,.52,.36],[.6,.1,-1],14)],[3.50,S0]];
    const t1=.10,sq=b.sq(t1),K=[[0,S0],...sq.map(([t,o],i)=>i===0?[t,sol(68,16,{f:[.33,0,.12,8,20,0]})]:i===1?[t,{...o,f:[.28,0,.12,38,12,0]}]:o===sq.at(-1)[1]?[t,sol(66,14)]:o===sq.at(-2)[1]?[t,{...o,f:[.33,.0,.12,20,20,0]}]:[t,o])],t2=t1+b.FIN+.24;
    const L=pleines([...K,...up.map(([t,o])=>[t+t2,o])]);L[L.length-1][1]=L[0][1];return L};
  pret('devil-press',{nom:'Devil press',sexe:s,boucle:1,lent:.65,objets:{halteres:1},fort:['fessiers','épaules','pectoraux'],aide:['quadriceps','ischios','triceps','trapèzes','abdos'],cam:{c:[0,1.05,-.05],h:2.75,l:2.6,az:58,el:7},debut:1.15,n:[[],[],[],[]],
   etapes:[[0,'Mains sur les haltères','Pieds écartés, mains sur les haltères posés au sol.',.02],[.25,'Burpee','Jette les pieds derrière, poitrine au sol entre les haltères.',1.15],[1.5,'Retour des pieds','Ramène les pieds de chaque côté des haltères, dos plat.',2.24],[2.5,'Élan','Les haltères passent entre les jambes, hanches en arrière.',2.68],[2.88,'Arraché','Étends les hanches et monte les haltères au-dessus de la tête.',4.0]],pre:tendre(s,[[0,0],[3.40,0],[3.58,-1],[4.33,-1],[4.58,0],[9,0]],.637)},cles);
}
{ // SAUT PAR-DESSUS LA BOX : box au centre, demi-tour de l'autre côté puis retour
  const s='m',h=.5,z0=-.74;
  const cles=()=>{const S=new E1.Suite(s,[.14,0,z0,8],{y:.988,a:1}),BA=E1.BA,AR=E1.AR,Zh=.685; // Zh : bassin à la réception au sol
    S.n(.25,{y:.988,a:1,b:BA}).n(.44,{y:.66,a:43,b:AR,P:0}).n(.15,{b:[-8,22,12],P:4}).n(.18,{y:1.055,a:10,z:z0+.14,b:[138,16,10],P:52,dec:'LR'})
     .n(.12,{l:[22,55,22],b:[140,20,10]}).n(.16,{l:[74,98,14],b:[110,30,12],a:16}).n(.11,{l:[74,92,8]}).n(.08,{y:h+.89,z:z0+.545,vol:1,a:22,b:[72,34,14],P:10,pose:[.15,h,-.01,10]})
     .n(.09,{P:0}).n(.18,{y:h+.74,z:-.085,a:32,b:[40,36,16],P:0});
    // redescente : petit saut vers l'avant, sans se redresser
    const yd=h+.88,ya=E1.YR.m,T=E1.chute(yd-ya,-.55);S.n(.14,{y:h+.78,z:.0,a:28,b:[10,32,18],P:6}).n(.16,{y:yd,z:.20,v:[0,.55,(Zh-.20)/T],a:18,b:[16,34,22],P:40,dec:'LR'}).n(T*.35,{l:[34,66,18],b:[30,38,26]}).n(T*.40,{l:[20,34,20]}).n(T*.25,{y:ya,z:Zh,vol:1,a:12,b:[34,36,26],P:28,pose:[.15,0,Zh+.13,8]})
     .n(.08,{P:2}).n(.17,{y:.74,z:Zh+.02,a:32,b:[44,38,18],P:0}).n(.36,{y:.955,z:Zh+.075,a:6,b:[14,26,12]});
    // demi-tour en petits pas : chaque pied se repose dans la nouvelle direction
    const zc=Zh+.085,zf=-S.P[0].p[2],pos=(c,zz,yw)=>{const g=c==='L'?1:-1,a=yw;return[g*.14*c_(a)+.1*s_(a),0,zz-g*.14*s_(a)+.1*c_(a),yw+g*8]},pas=(c,zz,yw,q,q2)=>{const A=S.F[c].at(-1).f,B=pos(c,zz,yw),m=[mix(A[0],B[0],.5),.085,mix(A[2],B[2],.5),26,mix(A[3],B[3],.5)];const rot=S.lib;
        S.n(.05,{['P'+c]:24,dec:c}).n(.10,{['c'+c]:m,...q}).n(.10,{['P'+c]:8,pose:{[c]:B},...q2}).n(.03,{['P'+c]:0})};
    const e=(yw,x,z)=>({y:.95,x,z,yw,a:5,b:[12,34,14]});
    S.n(.04,{yw:0});pas('L',zc+.03,64,e(20,-.035,zc+.01),e(42,-.01,zc+.02));pas('R',zc+.05,118,e(62,.02,zc+.03),e(84,.0,zc+.04));pas('L',zf-.0,166,e(108,-.02,zc+.06),e(134,.01,zf-.02));pas('R',zf,180,e(152,.03,zf-.01),e(168,.0,zf));
    // dernier petit pas gauche, dans l'axe de la box
    pas('L',zf,180,e(175,-.03,zf),e(179,0,zf));S.n(.2,{y:.988,x:0,z:zf,yw:180,a:1,b:BA});
    const K=pleines(S.cles()),T1=K.at(-1)[0],F=K[0][1],D1=demi(F),fin=[...K.slice(0,-1)];
    return[...fin,[T1,D1],...K.slice(1,-1).map(([t,o])=>[t+T1,demi(o)]),[2*T1,demi(D1)]]};
  pret('box-jump-over',{nom:'Saut par-dessus la box',sexe:s,boucle:1,lent:.6,objets:{box:{w:.75,h,l:.6,z:0}},fort:['quadriceps','fessiers','mollets'],aide:['ischios','abdos','épaules'],cam:{c:[0,1.2,0],h:2.95,l:2.95,az:62,el:8},debut:1.16,n:[[],[],[],[]],
   etapes:[[0,'Élan','Face à la box, plie vite, bras en arrière.',.68],[.80,'Saut','Pousse fort et ramène les genoux.',1.22],[1.50,'Sur la box','Pieds entiers sur la box, reste fléchi.',1.75],[1.92,'De l’autre côté','Redescends d’un petit saut, réception souple.',2.20],[2.62,'Demi-tour','Retourne-toi en petits pas et repars dans l’autre sens.',3.6]]},cles);
}
{ // WALL WALK : ventre au mur. Le corps monte en petits pas alternés des pieds et des mains
  const s='f',D=F_,zw=-1.0,SHy=SH.f[1],LT=.837,x=.17,xf=.095;
  const cles=()=>{
    // th = inclinaison du corps, pieds plus hauts (−20 = planche, 80 = debout sur les mains) ; Ys = hauteur des épaules
    const TP=-17.5,TH=voie([[0,-1],[.35,-1],[1.05,TP],[1.45,TP],[4.9,81],[5.5,81],[8.7,TP],[9.05,TP],[9.75,-1],[10.1,-1]]),YS=voie([[0,.165],[.35,.165],[1.05,.535],[9.05,.535],[9.75,.165],[10.1,.165]]),Tt=10.1,LJ=voie([[0,.829],[1.45,.829],[2.2,.75],[3.9,.768],[4.75,.832],[5.6,.832],[6.4,.768],[7.9,.75],[8.7,.829],[10.1,.829]]);
    const pf=th=>mix(-6,34,ss(-5,60,th)),mur=P=>P<90?Math.max(0,.215*c_(P)):-.078*c_(P);
    // état idéal à l'instant t : épaule, hanche, avant-pied, main
    const et=t=>{const th=TH(t),L=LJ(t),sol=t<1.45||t>8.7;const P=90+th+pf(th),u=[-c_(th),s_(th)];/* z, y */const S0=[YS(t),0],le=SHy+.058*ss(5,80,th),Hi=[S0[0]+le*u[1],le*u[0]],an=[Hi[0]+L*u[1],Hi[1]+L*u[0]],b=[an[0]+D.by*c_(P)-D.bz*s_(P),an[1]+D.by*s_(P)+D.bz*c_(P)],mu=sol?mur(90+TP-6):mur(P),dz=zw+mu+.004-b[1];return{th,P,mu,Sy:S0[0],Sz:dz,by:sol?.012:Math.max(.012,b[0])}};
    const main=t0=>{const t=cl(t0,1.45,8.7);return et(t).Sz+mix(.0,.05,ss(20,75,TH(t)))};
    // paliers : chaque membre garde son appui puis passe au suivant
    const per_=.66,pal=(f,ph,n=.62)=>{const c=k=>(k+ph)*per_,val=k=>f(cl(c(k)+per_*n/2,0,Tt));return t=>{const u=t/per_-ph,k=Math.floor(u),r=u-k;if(r<=n)return[val(k),0,0];const q=(r-n)/(1-n),a=val(k),b=val(k+1),w=ss(0,1,q);return[a+(b-a)*w,Math.sin(Math.PI*q),Math.abs(b-a)]}};
    const G={fL:pal(t=>et(t).by,0),fR:pal(t=>et(t).by,.5),hR:pal(main,.25),hL:pal(main,.75)},K=[],N=202;
    for(let i=0;i<=N;i++){const t=Tt*i/N,e=et(t),a=90+e.th,sp=mix(0,-6,ss(40,79,e.th)),mv=c=>{const q=G['h'+c](t);return q[1]*Math.min(1,q[2]/.08)},X=.042*(mv('R')-mv('L'));
      let o={pr:[a],sp:[sp],hd:[mix(-10,-24,ss(-10,60,e.th))],t:IN,w:PLAT,c:.02,g:[mix(0,8,ss(20,75,e.th)),0]};
      for(const[c,g]of[['L',1],['R',-1]]){const q=G['h'+c](t),li=.055*mv(c);o['h'+c]=[g*x,.036+li,q[0]];o['e'+c]=[g*.8,mix(.45,.1,ss(-5,50,e.th)),mix(-1,-.8,ss(-5,50,e.th))]}
      // le bassin suit l'épaule
      let p=[X,e.Sy+.45*s_(e.th),e.Sz-.45*c_(e.th)];for(let j=0;j<4;j++){const v=calc(s,{...o,p}).p,m=v['upperarm01.L'].clone().add(v['upperarm01.R']).multiplyScalar(.5);p=[X,p[1]+e.Sy-m.y,p[2]+e.Sz-m.z]}
      o.p=p;for(const[c,g]of[['L',1],['R',-1]]){const q=G['f'+c](t),P=e.P-(q[0]<.05?0:0),am=Math.min(1,q[2]/.08);o['f'+c]=[g*xf,q[0],zw+e.mu+.004+.05*q[1]*am,P,0,0];o['k'+c]=[g*.42,-c_(e.th),-s_(e.th)]}
      K.push([t,o])}
    K[N][1]=K[0][1];return K};
  pret('wall-walk',{nom:'Wall walk, montée au mur',sexe:s,boucle:1,objets:{mur:{z:zw,l:2.0,h:2.3}},fort:['épaules','abdos'],aide:['triceps','trapèzes','pectoraux','fléchisseurs'],cam:{c:[0,.95,-.22],h:2.35,l:2.35,az:68,el:7},debut:3.4,n:[[],[],[],[]],
   etapes:[[0,'Départ','Allongé, pieds contre le mur, mains près des épaules.',.1],[.4,'Poussée','Pousse le sol jusqu’à la planche, corps gainé.',1.2],[1.5,'Montée','Petits pas : les pieds montent, les mains se rapprochent du mur.',3.2],[4.7,'Haut','Ventre près du mur, bras tendus, fessiers serrés.',5.2],[5.8,'Descente','Redescends en contrôlant, par petits pas.',7.2]]},cles);
}
// traîneau : montants à prendre en main, disques ; zt = position par rapport au bassin
OBJ.s1_traineau=o=>{const g=new THREE.Group(),z=o.z,add=(A,B,r,m)=>{const t=tige(r,m);t.relie(V(...A),V(...B));g.add(t)};for(const x of[-.27,.27]){const r=bloc(.07,.045,1.0,GRIS,.02);r.position.set(x,.024,z+.48);g.add(r)}g.add(mesh(new THREE.BoxGeometry(.56,.035,.5),NOIR,0,.075,z+.52));
  for(const x of[-.22,.22]){add([x,.05,z+.02],[x,1.12,z],.02,GRIS)}add([-.22,.09,z+.02],[.22,.09,z+.02],.018,GRIS);add([0,.09,z+.52],[0,.55,z+.52],.024,GRIS);
  for(let i=0;i<4;i++){const d=tour([[.03,-.024],[.215,-.024],[.225,-.014],[.225,.014],[.215,.024],[.03,.024]],i%2?BLANC:NOIR);d.position.set(0,.12+i*.052,z+.52);g.add(d)}return g};
{ // POUSSÉE DU TRAÎNEAU
  const s='m',v=.95,T=.92,dt=.56*T,L=[],R=[],op={P0:26,P1:56,n:1.6,A:60,K:92,h:.035,lim:.975};for(let n=-3;n<=4;n++){L.push([n*T,n*T+dt,.115,v*n*T+.10,4,op]);R.push([(n+.5)*T,(n+.5)*T+dt,-.115,v*(n+.5)*T+.10,-4,op])}
  const al=52,y=.755,H=[.22,.99,.97];
  const c=course({s,D:T,boucle:1,Z:t=>v*t,Y:t=>y+.010*c_(720*(t/T-.05)),lean:al,pas:{L,R},off:[()=>0,t=>v*t],gain:1,hd:()=>[-30,0,0],fin:(q,t)=>{const l=q.pr[1]*.35;q.pr=[al,l,0];q.sp=[0,-l,0];q.hd=[-30,0,0];for(const[S,g]of[['L',1],['R',-1]]){q['h'+S]=[g*H[0],H[1],H[2]];q['e'+S]=[g*.8,-1,-.1];q['t'+S]=[g*-.05,1,-.02];q['c'+S]=[.95]}}});
  enchaine('traineau-pousse',{nom:'Poussée du traîneau',sexe:s,boucle:1,lent:.6,objets:{s1_traineau:{z:.97},s1_sol:{pas:v*T/2,z:.4,r0:1.7,r1:2.8}},fort:['quadriceps','fessiers','mollets'],aide:['ischios','abdos','épaules','triceps'],cam:{c:[0,.72,.55],h:1.9,l:2.9,az:62,el:9},debut:.42,
   etapes:[[0,'Position','Corps incliné, bras presque tendus sur les montants, dos plat.',.02],[.2,'Poussée','Pousse le sol loin derrière toi, sur l’avant du pied.',.42],[.46,'Petits pas','Enchaîne des pas courts, sans jamais t’arrêter.',.5],[.7,'Gainage','Hanches basses, le corps reste d’un bloc.',.8]],k:c.k,pre:c.pre});
}
{ // TRACTION DU TRAÎNEAU : à reculons, corde tendue
  OBJ.s1_corde=o=>{const g=new THREE.Group(),n=16,a=tige(.013,BLANC),b=tige(.013,BLANC),T=Array.from({length:n},()=>{const t=tige(.013,BLANC);g.add(t);return t});g.add(a,b);
    g.userData.maj=p=>{const A=p.mainL,B=p.mainR,P=V(0,.10,o.z);a.relie(A,P);b.relie(B,A);const f=u=>{// brin libre : tombe de la main arrière puis traîne au sol
        const q=B.clone();const x=mix(B.x,-.34,ss(0,.55,u)),z=B.z+mix(0,.10,ss(0,.4,u))+(u>.45?(u-.45)*1.5:0),y=mix(B.y,.014,ss(0,.5,u));return V(x+(u>.5?.06*Math.sin((u-.5)*14):0),y,z)};let q=f(0);T.forEach((t,i)=>{const r=f((i+1)/n);t.relie(q,r);q=r})};return g};
  const s='f',v=.62,T=.92,dt=.60*T,zs=1.9,L=[],R=[],op={P0:16,P1:-2,n:.55,h:.03,lim:.985,cles:[[.25,[52,50,4]],[.55,[46,66,8]],[.82,[36,58,10]]]};for(let n=-3;n<=4;n++){L.push([n*T,n*T+dt,.12,-v*n*T+.13,6,op]);R.push([(n+.5)*T,(n+.5)*T+dt,-.12,-v*(n+.5)*T+.13,-6,op])}
  const y=.665,al=-3;
  const c=course({s,D:T,boucle:1,Z:t=>-v*t,Y:t=>y+.008*c_(720*(t/T-.05)),lean:al,pas:{L,R},off:[()=>0,t=>-v*t],gain:.3,fin:(q,t)=>{const l=q.pr[1]*.4;q.pr=[al,l,0];q.sp=[7,-l,0];q.hd=[-4,0,0];
    // les deux mains sur la même ligne, de la main arrière au traîneau
    const A=[.012,.80,.405],d=uni([-.012,.10-A[1],zs-A[2]]);const B=[-.012,A[1]-d[1]*.14,A[2]-d[2]*.14];q.hL=A;q.hR=B;q.eL=[.75,-1,-.25];q.eR=[-.8,-1,-.35];q.tL=q.tR=[0,d[1],d[2]];q.wL=[0,.8,-.45,-.85,-.25];q.wR=[0,.8,.45,-.85,-.25];q.cL=q.cR=[1]}});
  enchaine('traineau-tire',{nom:'Traction du traîneau',sexe:s,boucle:1,lent:.6,objets:{s1_traineau:{z:zs},s1_corde:{z:zs+.02},s1_sol:{pas:v*T/2,z:.9,r0:2,r1:3.2}},fort:['quadriceps','fessiers','dorsaux'],aide:['ischios','avant-bras','biceps','lombaires','abdos'],cam:{c:[0,.72,1.12],h:1.85,l:3.6,az:48,el:10},debut:.3,
   etapes:[[0,'Position','Hanches basses, buste droit, bras presque tendus.',.02],[.2,'Recul','Recule en petits pas, les jambes tirent la corde.',.3],[.46,'Appuis','Pose l’avant du pied, puis tout le pied.',.52],[.7,'Reprise','Au bout de ta zone, avance et reprends la corde plus loin.',.75]],k:c.k,pre:c.pre});
}
}
