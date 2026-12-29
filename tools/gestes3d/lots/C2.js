// ---------- LOT C2 : calisthénie, anneaux, levers, planches, équilibres ----------
{
  // ---- Outils : épaule et poignet exacts du moteur, centre de masse, résolution de l'équilibre ----
  const v3=a=>V(...a),HH=(s,k)=>v3(C[s].h[k]),AX={m:{},f:{}};
  for(const s of'mf'){const o=AX[s],S=k=>HH(s,k+'.L');o.mid=S('upperleg01').add(HH(s,'upperleg01.R')).multiplyScalar(.5);o.hx=S('upperleg01').x;
    const ua=S('lowerarm01').sub(S('upperarm01')),fa=S('wrist').sub(S('lowerarm01'));o.LA=ua.length()+fa.length();o.L1=ua.length();o.L2=fa.length();
    const w=S('wrist'),k3=S('finger3-1'),k5=S('finger5-1');o.fd=k3.clone().sub(w).normalize();o.a=S('finger2-1').sub(k5).normalize();o.pn=o.fd.clone().cross(o.a).normalize();if(S('finger1-3').sub(k3).dot(o.pn)<0)o.pn.negate();
    o.qh=frame(o.fd,o.a);const g=t=>k3.clone().add(k5).multiplyScalar(.5).lerp(w,t).sub(w);o.grip=g(.12).addScaledVector(o.pn,.03);o.palm=g(.35).addScaledVector(o.pn,.022);
    const ft=S('foot'),te=S('toe1-1');o.th=S('lowerleg01').sub(S('upperleg01')).length();o.sh=ft.clone().sub(S('lowerleg01')).length();o.ball=V(te.x*.55+ft.x*.45,0,te.z-.005).sub(ft);o.ay=ft.y;o.kp=(te.z-ft.z)/.155}
  const WT=[.16,.2,.22,.22,.2],RX=a=>euler(a,0,0);
  // tronc : épaule gauche selon la direction de la main, positions utiles au centre de masse
  const tronc=(s,o)=>{const h=k=>HH(s,k),P=v3(o.p),qp=euler(...[0,1,2].map(i=>o.pr[i]||0));let q=qp,pos=h('root').sub(AX[s].mid).applyQuaternion(qp).add(P),par='root';const R={};
    ['spine05','spine04','spine03','spine02','spine01'].forEach((k,i)=>{pos=h(k).sub(h(par)).applyQuaternion(q).add(pos);q=q.clone().multiply(euler(...[0,1,2].map(j=>(o.sp?.[j]||0)*WT[i])));par=k;R[k]=pos});
    const a0=h('upperarm01.L').sub(h('spine01')).applyQuaternion(q).add(pos);R.q=q;R.head=h('head').sub(h('spine01')).applyQuaternion(q).add(pos).add(V(0,.08,0).applyQuaternion(q));
    R.ep=H=>{const dl=H.clone().sub(a0),re=cl(dl.length()/AX[s].LA);dl.normalize().applyQuaternion(q.clone().invert());const el=ss(-.2,1,dl.y)*30*re+(o.g?.[0]||0),av=cl(dl.z,-.6,1)*16*re+(o.g?.[1]||0);
      const gq=(f1,f2)=>q.clone().multiply(Q().setFromAxisAngle(V(0,0,1),el*f1*D2R)).multiply(Q().setFromAxisAngle(V(0,1,0),-av*f2*D2R)),q1=gq(.62,.8),q2=gq(1,1);
      let x=h('clavicle.L').sub(h('spine01')).applyQuaternion(q).add(pos);x.add(h('shoulder01.L').sub(h('clavicle.L')).applyQuaternion(q1));return x.add(h('upperarm01.L').sub(h('shoulder01.L')).applyQuaternion(q2))};return R};
  // poignet gauche pour une main en H, avant-bras de direction d
  const poignet=(s,H,d,t,w)=>{const A=AX[s],tv=v3(t).normalize();let fd=d.clone();fd.addScaledVector(tv,-fd.dot(tv)).normalize();const pal=A.pn.clone().applyQuaternion(between(frame(fd,tv),A.qh)),ax=fd.clone().cross(pal).normalize(),m=w[1]||0;
    if(m>0)fd=fd.lerp(V(w[2],w[3],w[4]).normalize(),m).normalize();else fd.applyAxisAngle(ax,(w[0]||0)*D2R);const qh=between(frame(fd,tv),A.qh);return H.clone().sub(A.grip.clone().lerp(A.palm,m).applyQuaternion(qh))};
  // une jambe : hf = flexion de hanche par rapport au bassin, kn = genou, b et b2 = écart de la cuisse et du tibia, pf = pointe
  const patte=(s,p,pr,sd,{hf=0,kn=0,b=0,b2=b,pf=45,plat})=>{const A=AX[s],a=hf-pr,c=a-kn,sg=sd==='L'?1:-1,hip=V(p[0]+sg*A.hx,p[1],p[2]),dir=(x,y)=>V(sg*s_(y),-c_(x)*c_(y),s_(x)*c_(y)),K=hip.clone().addScaledVector(dir(a,b),A.th*.9985),N=K.clone().addScaledVector(dir(c,b2),A.sh*.9985),pi=-c+pf;
    let F=[pi,0,0],q=RX(pi);if(plat){ // jambe écartée : pied dans l'axe du tibia
      const dn=dir(c,b2),fr=V(0,s_(c),c_(c)),x=dn.clone().negate().cross(fr);q=Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x.normalize(),dn.clone().negate(),x.clone().cross(dn.clone().negate()))).multiply(RX(pf));const E=new THREE.Euler().setFromQuaternion(q,'YXZ');F=[E.x/D2R,E.y/D2R,E.z/D2R]}
    const bl=A.ball.clone();bl.x*=sg;const f=N.clone().add(bl.applyQuaternion(q));return{hip,K,N,q,f:[f.x,f.y,f.z,...F],k:[sg*.08,s_(a),c_(a)]}};
  // centre de masse (proportions usuelles)
  const cdm=(T,p,S,H,G)=>{const c=V(),add=(v,m)=>c.addScaledVector(v,m),P=v3(p),md=(a,b,t=.5)=>a.clone().lerp(b,t);let M=0;const ad=(v,m)=>{add(v,m);M+=m};
    ad(P.clone().lerp(T.spine04,.6),.142);ad(md(T.spine03,T.spine02),.139);ad(md(T.spine01,S.clone().setX(0)).lerp(T.spine02,.15),.216);ad(T.head,.081);const S0=S.clone().setX(0),H0=H.clone().setX(0);ad(md(S0,H0),.10);
    for(const g of G){ad(md(g.hip,g.K,.43),.1);ad(md(g.K,g.N,.43),.0465);ad(g.N,.0145)}return c.multiplyScalar(1/M)};
  // corps pendu (sg=1) ou en appui (sg=-1) aux mains : le bassin est placé pour que les bras soient tendus et le centre de masse à l'aplomb des mains
  // o = {pr,sp,hd,g,j (jambe) ou jL/jR, H, t, w, c, e:[dehors, recul], dist (0-1), hs (hauteur imposée des épaules), cz, phi}
  const corps=(s,o)=>{const A=AX[s],H=v3(o.H),sg=o.sg||1,w=[0,0,0,0,1].map((v,i)=>o.w?.[i]??v),t=o.t||IN,g=o.g||[0,0],L=A.LA*.998;let p=[0,H.y-sg*.95,H.z],S=V(.2,H.y-sg*.6,H.z),d=V(0,sg,0),x=o.phi!=null?s_(o.phi):0,T,G,cm;
    const pose=()=>({p,pr:[o.pr],sp:o.sp||[0],g});let D=1;
    for(let i=0;i<60;i++){
      let W;if(o.hs!=null){const z=S.z;S=V(S.x,H.y+o.hs,H.z+x);D=1}
      else{W=poignet(s,H,d,t,w);const dx=cl((W.x-S.x)/L,-.8,.8),r=Math.sqrt(1-dx*dx);x=cl(x,-.95,.95);d=V(dx,sg*r*Math.sqrt(1-x*x),-r*x);const S1=W.clone().addScaledVector(d,-L);if(o.dist!=null&&o.dist<1){const v=S1.clone().sub(H);S=H.clone().addScaledVector(v,o.dist);S.x=S1.x}else S=S1}
      T=tronc(s,pose());const off=T.ep(H).sub(v3(p)),p0=p,x0=x;p=[0,S.y-off.y,S.z-off.z];S.x=off.x;T=tronc(s,pose());G=['L','R'].map(k=>patte(s,p,o.pr,k,o['j'+k]||o.j||{}));cm=cdm(T,p,S,H,G);
      if(o.phi==null){const er=cm.z-(H.z+(o.cz||0));x-=er*(o.hs!=null?.95:.95/L)}if(i>2&&Math.abs(x-x0)<2e-5&&Math.abs(p[1]-p0[1])+Math.abs(p[2]-p0[2])<4e-5)break}
    const dd=H.clone().sub(S).normalize(),q=[0,-dd.z*sg,Math.abs(dd.y)],e=typeof o.E==='function'?o.E(dd):o.E||[(o.e?.[0]??.9),q[1]*(o.e?.[1]??.6),q[2]*(o.e?.[1]??.6)];
    const r={p,pr:[o.pr],sp:[0,0,0].map((v,i)=>o.sp?.[i]||0),hd:[0,0,0].map((v,i)=>o.hd?.[i]||0),h:[H.x,H.y,H.z],e,t,w,c:o.c??1,g,fL:G[0].f,fR:G[1].f,kL:G[0].k,kR:G[1].k};Object.defineProperty(r,'x',{value:{S,G,cm,T}});return r};
  // tenue avec respiration ; f(b) = pose, b de 0 à 1
  const tenue=(f,D=1.6)=>[0,.5,1,.5,0].map((b,i)=>[i*D/2,f(b)]);
  const pose2=(id,o,a,b)=>ajoute2(id,{T:[.5,1,.5,1],n:[[],[],[],[]],debut:1,...o,etapes:[[0,...a,.4],[1.6,...b,2]]});
  const liste=(n,f)=>Array.from({length:n+1},(_,i)=>{const u=i/n;return[u,f(u*u*(3-2*u))]});
  // courbe lissée passant par des points [u, valeur]
  const li=(L,u)=>{let i=0;while(i<L.length-2&&u>L[i+1][0])i++;const m=j=>{const a=L[j-1],b=L[j+1];return a&&b?(b[1]-a[1])/(b[0]-a[0]):0},[x0,a]=L[i],[x1,b]=L[i+1],h=x1-x0,t=cl((u-x0)/h),t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*a+(t3-2*t2+t)*h*m(i)+(3*t2-2*t3)*b+(t3-t2)*h*m(i+1)};
  const BY=2.42,mm=(a,b,u)=>Array.isArray(a)?a.map((v,i)=>mm(v,b[i],u)):typeof a==='object'?Object.fromEntries(Object.keys(a).map(k=>[k,mm(a[k],b[k]??a[k],u)])):mix(a,b,u);

  // les images clés sont calculées à la première ouverture du geste, pas au chargement
  const ajoute2=(id,{k,...o})=>{if(typeof k!=='function')return ajoute(id,{k,...o});ajoute(id,{...o,k:[]});let v;Object.defineProperty(EX[EX.length-1],'k',{enumerable:true,configurable:true,get:()=>v??=k(),set:x=>{v=x}})};
  // ---- LEVERS AVANT ----
  { const cam={c:[0,2.02,.18],h:1.5,l:2.35,az:62,el:4},base={H:[.27,BY,0],pr:-90,hd:[6]},fl=(s,o)=>corps(s,{...base,...o}),A=['dorsaux','abdos'],S2=['trapèzes','avant-bras','épaules','triceps'];
    const vie=(s,o,am=1.9)=>tenue(b=>fl(s,{...o,sp:[(o.sp?.[0]||0)+am*b],pr:(o.pr||-90)-am*.4*b}));
    pose2('front-lever-groupe',{sexe:'m',objets:{fixe:1},fort:A,aide:S2,cam:{...cam,l:1.7,h:1.45,c:[0,2.05,-.05]},k:()=>vie('m',{pr:-103,sp:[26],hd:[8],j:{hf:122,kn:138,b:3,b2:-4}})},
      ['Position','Bras tendus, genoux contre la poitrine, dos à l’horizontale.'],['Maintien','Pousse la barre vers les hanches, omoplates abaissées, respire.']);
    pose2('front-lever-groupe-avance',{sexe:'f',objets:{fixe:1},fort:A,aide:S2,cam:{...cam,l:1.75,h:1.45,c:[0,2.05,-.02]},k:()=>vie('f',{sp:[4],j:{hf:90,kn:95,b:2,b2:-3}})},
      ['Position','Hanches ouvertes à 90°, cuisses verticales, dos bien plat.'],['Maintien','Bras tendus, garde les épaules et les hanches à la même hauteur.']);
    pose2('front-lever-une-jambe',{sexe:'m',objets:{fixe:1},fort:A,aide:[...S2,'fléchisseurs'],cam,k:()=>vie('m',{sp:[4],jL:{hf:2,kn:2,b:-2},jR:{hf:112,kn:130,b:2,b2:-2}})},
      ['Position','Une jambe tendue dans l’axe du corps, l’autre genou vers la poitrine.'],['Maintien','Hanches hautes, bras tendus, abdos serrés.']);
    pose2('front-lever-ecarte',{sexe:'f',objets:{fixe:1},fort:A,aide:[...S2,'fessiers'],cam:{...cam,az:48,el:-8},k:()=>vie('f',{sp:[4],j:{hf:3,kn:1,b:36,plat:1,pf:50}})},
      ['Position','Jambes tendues et bien écartées, dans le plan du corps.'],['Maintien','Bassin rentré, bras tendus, corps à l’horizontale.']);
    pose2('front-lever',{sexe:'m',objets:{fixe:1},fort:A,aide:[...S2,'fessiers'],cam,k:()=>vie('m',{sp:[3],pr:-92,hd:[4],j:{hf:3,kn:1,b:-3,pf:50}})},
      ['Position','Corps droit à l’horizontale sous la barre, bras tendus.'],['Maintien','Omoplates abaissées, abdos et fessiers serrés, respire.']);
    ajoute2('rowing-front-lever-groupe',{sexe:'f',objets:{fixe:1},fort:['dorsaux','trapèzes'],aide:['biceps','abdos','épaules','avant-bras'],cam:{...cam,l:1.7,h:1.45,c:[0,2.05,-.05]},T:[.6,1.0,.35,1.5],
      n:[['Départ','Front lever groupé, bras tendus, dos horizontal.'],['Tirage','Tire la barre vers les hanches, coudes vers le bas.'],['Haut','Le dos reste horizontal, omoplates serrées.'],['Descente','Redescends lentement jusqu’aux bras tendus.']],
      k:()=>cycle(liste(12,u=>fl('f',{pr:-101,sp:[22],hd:[8],H:[.29,BY,0],dist:mix(1,.70,u),g:[0,mix(4,-10,u)],E:[mix(.9,.75,u),mix(-.3,-1,u),mix(.55,.35,u)],j:{hf:126,kn:142,b:3,b2:-4}})),[.6,1.0,.35,1.5])});
    ajoute2('montees-en-front-lever-groupe',{sexe:'m',objets:{fixe:1},fort:['dorsaux','abdos'],aide:['trapèzes','fléchisseurs','avant-bras','triceps'],cam:{c:[0,1.45,.02],h:2.75,l:1.8,az:62,el:2},T:[.6,1.5,.7,1.8],
      n:[['Départ','Suspendu, bras tendus, épaules actives.'],['Montée','Regroupe les genoux et bascule en arrière, bras tendus.'],['Haut','Dos à l’horizontale, genoux à la poitrine.'],['Descente','Freine la descente sans plier les bras.']],
      k:()=>cycle(liste(14,u=>{const a=ss(0,.8,u);return fl('m',{pr:mix(0,-102,u),sp:[mix(0,24,a)],hd:[mix(0,8,u)],j:{hf:mix(2,122,a),kn:mix(4,138,ss(0,.7,u)),b:mix(-2,3,u),b2:mix(-2,-4,u),pf:45}})}),[.6,1.5,.7,1.8])});
  }
  // ---- LEVERS ARRIÈRE ----
  { const cam={c:[0,2.02,-.18],h:1.5,l:2.35,az:62,el:4},bl=(s,o)=>corps(s,{H:[.25,BY,0],pr:90,hd:[-14],...o}),F=['dorsaux','épaules'],AI=['lombaires','fessiers','abdos','biceps','avant-bras'];
    const vie=(s,o,am=1.9)=>tenue(b=>bl(s,{...o,sp:[(o.sp?.[0]||0)-am*b],pr:(o.pr||90)+am*.4*b}));
    pose2('back-lever-groupe',{sexe:'f',objets:{fixe:1},fort:F,aide:AI,cam:{...cam,l:1.7,c:[0,1.98,.05]},k:()=>vie('f',{sp:[6],pr:88,j:{hf:112,kn:128,b:3,b2:-3}})},
      ['Position','Dos plat face au sol, genoux sous la poitrine, bras tendus derrière toi.'],['Maintien','Respire et arrête dès que l’épaule tire.']);
    pose2('back-lever',{sexe:'m',objets:{fixe:1},fort:F,aide:AI,cam,k:()=>vie('m',{sp:[0],j:{hf:0,kn:1,b:-3,pf:50}})},
      ['Position','Corps droit face au sol, bras tendus derrière toi.'],['Maintien','Fessiers serrés, bassin rentré, respire.']);
  }
  // ---- SKIN THE CAT ----
  { const T=[.6,3.4,.6,3.2],R=liste(28,x=>x).map(([u])=>u),pi=[[0,0],[.28,-70],[.55,-172],[.8,-235],[1,-264]];
    const f=v=>{const u=v,P=li(pi,u),HF=li([[0,4],[.25,112],[.55,124],[.8,112],[1,88]],u),KN=li([[0,6],[.22,132],[.55,138],[.8,130],[1,112]],u),y=2.2;let o=corps('m',{H:[.27,y,0],pr:P,sp:[li([[0,0],[.3,24],[.6,24],[1,6]],u)],hd:[li([[0,0],[.4,6],[.7,0],[1,-10]],u)],t:[0,0,-1],j:{hf:HF,kn:KN,b:0,b2:-3,pf:45}});
      for(let i=0;i<3;i++){const d=v3(o.h).sub(o.x.S).normalize();o=corps('m',{H:[.27,y,0],pr:P,sp:o.sp,hd:o.hd,t:[-.25,d.z,-Math.abs(d.y)],j:{hf:HF,kn:KN,b:0,b2:-3,pf:45},e:[.6,1]})}return o};
    ajoute2('skin-the-cat',{sexe:'m',objets:{anneaux:{y:3.0}},fort:['dorsaux','épaules'],aide:['abdos','fléchisseurs','pectoraux','avant-bras'],cam:{c:[0,1.5,0],h:3.1,l:2.0,az:62,el:3},T,
      n:[['Départ','Suspendu aux anneaux, bras tendus.'],['Rotation','Groupe les genoux et passe les jambes entre les bras.'],['Étirement','Descends les hanches derrière toi, sans forcer sur l’épaule.'],['Retour','Remonte les hanches et reviens par le même chemin.']],
      k:()=>cycle(R.map(u=>{const x=u;return[x,f(.5*(x+x*x*(3-2*x)))]}),T)});
  }
  // ---- PLANCHES SUR PARALLETTES ----
  { const Y=.3,X=.23,W=[0,1,.55,-.83,0],pl=(s,o)=>corps(s,{sg:-1,H:[X,Y,0],pr:90,hd:[-24],g:[0,16],t:[0,0,1],w:W,E:[.45,.2,-1],...o}),obj={parallettes:{x:X,y:Y}},F=['épaules','abdos'],AI=['pectoraux','triceps','biceps','trapèzes'],cam={c:[0,.58,-.12],h:1.4,l:2.1,az:62,el:7};
    const vie=(s,o,am=1.9)=>tenue(b=>pl(s,{...o,sp:[(o.sp?.[0]||0)+am*b],pr:(o.pr||90)-am*.5*b}));
    pose2('planche-groupee',{sexe:'f',objets:obj,fort:F,aide:AI,cam:{...cam,l:1.5,h:1.25,c:[0,.55,.02]},k:()=>vie('f',{pr:78,sp:[24],j:{hf:120,kn:134,b:2,b2:-3}})},
      ['Position','Bras tendus, épaules devant les mains, genoux à la poitrine.'],['Maintien','Repousse les barres pour écarter les omoplates, respire.']);
    pose2('planche-groupee-avancee',{sexe:'m',objets:obj,fort:F,aide:AI,cam:{...cam,l:1.65,h:1.3,c:[0,.58,0]},k:()=>vie('m',{pr:87,sp:[4],j:{hf:84,kn:112,b:2,b2:-3}})},
      ['Position','Dos plat, hanches ouvertes et à hauteur d’épaules.'],['Maintien','Penche les épaules plus loin devant, bras verrouillés.']);
    pose2('planche-ecartee',{sexe:'f',objets:obj,fort:F,aide:[...AI,'fessiers'],cam:{...cam,az:42,el:16},k:()=>vie('f',{sp:[6],pr:86,j:{hf:-3,kn:1,b:38,plat:1,pf:50}})},
      ['Position','Jambes tendues et larges, corps à l’horizontale.'],['Maintien','Forte inclinaison des épaules, bassin rentré, bras tendus.']);
    pose2('planche',{sexe:'m',objets:obj,fort:F,aide:[...AI,'fessiers'],cam,k:()=>vie('m',{sp:[6],pr:86,j:{hf:-3,kn:1,b:-3,pf:50}})},
      ['Position','Corps droit à l’horizontale, épaules loin devant les mains.'],['Maintien','Bras verrouillés, omoplates poussées, fessiers serrés.']);
    ajoute2('pompes-en-planche-groupee',{sexe:'m',objets:obj,fort:['épaules','triceps'],aide:['pectoraux','abdos','biceps'],cam:{...cam,l:1.6,h:1.3,c:[0,.55,.02]},T:[.6,1.5,.25,1.1],
      n:[['Départ','Planche groupée, bras tendus, épaules devant les mains.'],['Descente','Plie les coudes vers l’arrière, le corps descend d’un bloc.'],['Bas','Les hanches restent à hauteur d’épaules.'],['Poussée','Pousse jusqu’aux bras tendus sans lever le bassin.']],
      k:()=>cycle(liste(12,u=>pl('m',{pr:80,sp:[20],dist:mix(1,.66,u),g:[0,mix(16,2,u)],E:[mix(.45,.4,u),mix(.2,.75,u),-1],j:{hf:124,kn:140,b:-2,b2:0}})),[.6,1.5,.25,1.1])});
  }

  // ---- CORPS INCLINÉ, PIEDS AU SOL ----
  // bassin déduit d'un appui au sol : mode 'talon' (roule sur le talon), 'plat' (cheville fixe), 'pointe' (avant-pied fixe)
  const incline=(s,pr,mode,z,o={})=>{const A=AX[s],pf=mode==='plat'?-pr:o.pf??0,j={b:o.b??-1,pf},G=patte(s,[0,0,0],pr,'L',j);let p;
    if(mode==='pointe')p=[0,(o.y??.012)-G.f[1],z-G.f[2]];
    else{const c=V(0,-A.ay+.03,-.045*A.kp).applyQuaternion(RX(pr+pf)),ay=mode==='plat'?A.ay:.03-c.y,az=mode==='plat'?z:z-c.z;p=[0,ay-G.N.y,az-G.N.z]}
    const L=patte(s,p,pr,'L',j),R=patte(s,p,pr,'R',j);return{p,pr:[pr],fL:L.f,fR:R.f,kL:L.k,kR:R.k}};
  const bis=(f,a,b)=>{let fa=f(a),fb=f(b);if(fa*fb>0)return Math.abs(fa)<Math.abs(fb)?a:b;for(let i=0;i<30&&Math.abs(b-a)>1e-4;i++){let m=i%3===2?(a+b)/2:a-fa*(b-a)/(fb-fa);const q=f(m);if(Math.abs(q)<1e-6)return m;if(q*fa>0){a=m;fa=q}else{b=m;fb=q}}return Math.abs(fa)<Math.abs(fb)?a:b};
  const epaule=(s,q,H)=>tronc(s,q).ep(H);
  // angle de départ pour lequel les bras sont juste tendus vers les mains H
  const tendu=(s,F,H,t,a,b)=>bis(x=>{const S=epaule(s,F(x),H),d=H.clone().sub(S).normalize();return poignet(s,H,d,t,[0,0,0,0,1]).distanceTo(S)-AX[s].LA*.997},a,b);
  { // TRACTIONS AUSTRALIENNES
    const F=x=>({...incline('m',-(90-x),'talon',1.0,{pf:28,b:-2}),g:[0,2]}),s1=33,q=F(s1),B=v3(loc(q.p,q.pr[0],[.33,.345,.178])),s0=tendu('m',F,B,IN,2,s1-6),T=[.6,1.0,.35,1.5];
    ajoute2('tractions-australiennes',{sexe:'m',objets:{barrebasse:{y:B.y,z:B.z}},fort:['dorsaux','trapèzes'],aide:['biceps','épaules','abdos','avant-bras'],cam:{c:[0,.5,.3],h:1.35,l:2.25,az:58,el:9},T,
      n:[['Départ','Sous la barre basse, bras tendus, corps droit, appui sur les talons.'],['Tirage','Tire la poitrine vers la barre, le corps monte d’un bloc.'],['Haut','La poitrine touche la barre, omoplates serrées.'],['Descente','Redescends lentement jusqu’aux bras tendus.']],
      k:()=>cycle(liste(12,u=>{const a=mix(s0,s1,u);return{...F(a),hd:[mix(4,0,u)],h:[B.x,B.y,B.z],e:[mix(1,.8,u),-1,mix(.2,.35,u)],t:IN,w:[0],c:1,g:[0,mix(2,-12,u)]}}),T)});
  }
  { // ROWING AUX ANNEAUX
    const Ay=2.75,F=x=>({...incline('f',-(90-x),'talon',.95,{pf:28,b:-1}),g:[0,2]}),s1=40,q=F(s1),B=v3(loc(q.p,q.pr[0],[.225,.22,.075])),Lt=Ay-B.y,h=x=>[x,Ay-Math.sqrt(Lt*Lt-(x-.225)**2),B.z],H0=v3(h(.2)),s0=tendu('f',F,H0,[0,0,-1],2,s1-6),T=[.6,1.0,.35,1.5];
    ajoute2('rowing-aux-anneaux',{sexe:'f',objets:{anneaux:{y:Ay,z:B.z,x:.225}},fort:['dorsaux','trapèzes'],aide:['biceps','épaules','abdos','avant-bras'],cam:{c:[0,.72,.25],h:1.75,l:2.15,az:58,el:8},T,
      n:[['Départ','Bras tendus, corps gainé, appui sur les talons.'],['Tirage','Tire les anneaux vers les côtes, coudes près du corps.'],['Haut','Anneaux de chaque côté du buste, omoplates serrées.'],['Retour','Redescends lentement. Avance les pieds pour durcir.']],
      k:()=>cycle(liste(12,u=>{const a=mix(s0,s1,u);return{...F(a),hd:[mix(4,0,u)],h:h(mix(.2,.225,u)),e:[mix(.5,.3,u),-1,mix(.2,.35,u)],t:[0,0,-1],w:[0],c:1,g:[0,mix(2,-12,u)]}}),T)});
  }
  { // CURL ET EXTENSION TRICEPS AUX ANNEAUX : le haut du bras garde son angle avec le buste, la sangle garde sa longueur
    const Ay=2.9,fab=({s,sgn,mode,s0,e0,e1=e0,b0,b1,x,dz,pf,z=0,g})=>{const A=AX[s],l2=BR[s][1],F=a=>({...incline(s,sgn*(90-a),mode,z,{pf,b:-1}),g:[0,g||0]}),
        main=(a,be,e)=>{const q=F(a);let H=v3(loc(q.p,q.pr[0],[x,.464,.5])),E;for(let i=0;i<6;i++){const S=epaule(s,q,H),D=v3(loc([0,0,0],q.pr[0],[0,s_(e),c_(e)])),f=v3(loc([0,0,0],q.pr[0],[0,s_(e+be),c_(e+be)]));E=S.clone().addScaledVector(D,A.L1);H=E.clone().addScaledVector(f,l2);H.x=x}return{q,H}},
        M0=main(s0,b0,e0).H,An=V(x,Ay,M0.z+dz),Lt=An.distanceTo(M0);
      const N=28,tab=[s0];for(let i=1;i<=N;i++){const be=mix(b0,b1,i/N),e=mix(e0,e1,i/N),f=y=>main(y,be,e).H.distanceTo(An)-Lt,c=tab[i-1],fc=f(c);let r=c;for(let k=1;k<=60;k++){const a=c+k*.25,b=c-k*.25;if(f(a)*fc<=0){r=bis(f,c+(k-1)*.25,a);break}if(f(b)*fc<=0){r=bis(f,b,c-(k-1)*.25);break}}tab.push(r)}
      return{An,Lt,tab,f:u=>{const be=mix(b0,b1,u),e=mix(e0,e1,u),v=u*N,k=Math.min(N-1,Math.floor(v)),a=mix(tab[k],tab[k+1],v-k);
        const{q,H}=main(a,be,e),n=loc([0,0,0],q.pr[0],[0,-c_(e)+.5*s_(e),s_(e)+.5*c_(e)]);return{...q,h:[H.x,H.y,H.z],e:[.12,n[1],n[2]],w:[0],c:1}}}};
    const C1=fab({s:'m',sgn:-1,mode:'plat',s0:46,e0:5,b0:12,b1:126,x:.2,dz:.28}),T=[.6,1.2,.35,1.6];
    ajoute2('curl-aux-anneaux',{sexe:'m',objets:{anneaux:{y:Ay,z:C1.An.z,x:.2}},fort:['biceps'],aide:['avant-bras','épaules','abdos'],cam:{c:[0,.98,-.35],h:2.25,l:2.1,az:46,el:6},T,
      n:[['Départ','Penché en arrière, bras tendus, paumes vers le haut.'],['Flexion','Plie seulement les coudes, ils restent à hauteur d’épaules.'],['Fin','Les mains arrivent au front, corps toujours gainé.'],['Retour','Tends les bras lentement, sans casser aux hanches.']],
      k:()=>cycle(liste(14,u=>({...C1.f(u),t:[1,0,0],hd:[mix(2,4,u)]})),T)});
    const C2=fab({s:'f',sgn:1,mode:'pointe',s0:56,e0:-6,e1:4,b0:4,b1:104,x:.17,dz:-.04,pf:-6,g:4}),T2=[.6,1.5,.3,1.1];
    ajoute2('extension-triceps-aux-anneaux',{sexe:'f',objets:{anneaux:{y:Ay,z:C2.An.z,x:.17}},fort:['triceps'],aide:['épaules','abdos','avant-bras'],cam:{c:[0,.8,.55],h:1.95,l:2.1,az:38,el:7},T:T2,
      n:[['Départ','Penché vers l’avant, bras tendus sur les anneaux.'],['Descente','Plie seulement les coudes, ils restent fixes et serrés.'],['Bas','Les mains arrivent au niveau du front, corps gainé.'],['Extension','Tends les bras sans écarter les coudes.']],
      k:()=>cycle(liste(14,u=>({...C2.f(u),t:IN,hd:[mix(-10,-14,u)]})),T2)});
  }
  { // INCLINAISON PLANCHE : l'avant-pied reste au sol, la cheville passe au-dessus des orteils
    const W=[0,1,0,0,1],Hy=.036,zf=-1.0,A=AX.m,by=P=>.012+.045*ss(72,104,P);
    // ph = inclinaison des bras, P = angle du pied ; la main recule ou avance jusqu'à ce que le corps rigide relie les deux appuis
    const chv=P=>{const b=V(0,A.ball.y,A.ball.z).applyQuaternion(RX(P));return[by(P)-b.y,zf-b.z]},co=(ph,pr,Hz)=>corps('m',{sg:-1,H:[.21,Hy,Hz],pr,phi:ph,t:IN,w:W,g:[0,mix(6,14,ss(5,24,ph))],hd:[-14],E:[.5,.15,-1],c:.02,j:{b:-1,pf:0}});
    const libre=(ph,P)=>{const[y]=chv(P),pr=bis(q=>co(ph,q,0).x.G[0].N.y-y,55,95);return[pr,chv(P)[1]-co(ph,pr,0).x.G[0].N.z]};
    const Hz=libre(5,43)[1],place=ph=>{const P=ph<=5?43:bis(q=>libre(ph,q)[1]-Hz,43,112),[pr]=libre(ph,P),o=co(ph,pr,Hz),x=o.fL[0];return{...o,fL:[x,by(P),zf,P,0,0],fR:[-x,by(P),zf,P,0,0]}};
    const T=[.6,1.6,1.4,1.6];
    ajoute2('inclinaison-planche',{sexe:'m',objets:{tapis:{w:.9,l:2.1,z:-.2}},fort:['épaules'],aide:['pectoraux','abdos','biceps','triceps'],cam:{c:[0,.36,-.15],h:1.2,l:2.1,az:66,el:9},T,
      n:[['Départ','Position de pompe, bras tendus, corps gainé.'],['Avance','Avance les épaules devant les poignets, sans plier les bras.'],['Maintien','Repousse le sol, bassin rentré, respire.'],['Retour','Recule lentement les épaules au-dessus des mains.']],
      k:()=>cycle(liste(12,u=>place(mix(5,21,u))),T)});
  }
  { // CROW POSE
    const s='f',A=AX.f,H=V(.185,.036,.0),W=[0,1,.12,0,1];
    const f=b=>{let dz=0,r;const pr=[90+1.0*b],sp=[44+1.5*b],g=[4,12];for(let i=0;i<30;i++){let p=[0,0,0];const S=V(0,.365+.004*b,.14+dz);for(let k=0;k<8;k++){const o=epaule(s,{p,pr,sp,g},H);p=[0,p[1]+S.y-o.y,p[2]+S.z-o.z]}
        const T=tronc(s,{p,pr,sp,g}),Se=T.ep(H),G=['L','R'].map(k=>{const sg=k==='L'?1:-1,hip=V(sg*A.hx,p[1],p[2]),K=V(sg*.235,Se.y+.035,Se.z-.115),d=K.clone().sub(hip).normalize();K.copy(hip).addScaledVector(d,A.th*.9985);
          const N=V(sg*.05,p[1]-.10,0),dy=N.clone().sub(K),h2=(A.sh*.9985)**2-dy.x**2-dy.y**2;N.z=K.z-Math.sqrt(h2);const P=128,bl=A.ball.clone();bl.x*=sg;const ft=N.clone().add(bl.applyQuaternion(RX(P))),kd=K.clone().sub(hip.clone().lerp(N,.5));return{hip,K,N,f:[ft.x,ft.y,ft.z,P,0,0],k:[kd.x,kd.y,kd.z]}});
        const c=cdm(T,p,Se,H,G);r={p,pr,sp,hd:[-46],h:[H.x,H.y,H.z],e:[.45,.35,-1],t:[-1,0,.12],w:W,c:.02,g,fL:G[0].f,fR:G[1].f,kL:G[0].k,kR:G[1].k};dz-=(c.z-.02)*.8}return r};
    pose2('crow-pose',{sexe:'f',objets:{tapis:{w:.9,l:1.5,z:-.1}},fort:['épaules','abdos'],aide:['triceps','avant-bras','fléchisseurs','pectoraux'],cam:{c:[0,.42,-.05],h:1.1,l:1.35,az:52,el:10},k:()=>tenue(f)},
      ['Position','Mains à plat, coudes fléchis, genoux posés sur l’arrière des bras.'],['Maintien','Poids vers l’avant, pieds décollés, regard devant les mains.']);
  }
  // ---- ÉQUILIBRES AU MUR ----
  { const W=[0,1,0,0,1],Hy=.036,ds=(s,o)=>corps(s,{sg:-1,H:[.21,Hy,0],t:IN,w:W,E:[.8,0,-.7],c:.02,g:[10,0],hd:[8],...o});
    // pied : point le plus proche du mur (sd = -1 mur côté ventre, +1 mur côté dos)
    const bout=(s,g,sd)=>{const A=AX[s];let m=null;for(const[y,z]of sd<0?[[-A.ay+.02,.214*A.kp],[-A.ay+.045,.205*A.kp]]:[[-A.ay+.035,-.076*A.kp],[-A.ay+.065,-.07*A.kp]]){const q=V(0,y,z).applyQuaternion(g.q).add(g.N);if(m==null||sd*q.z>sd*m)m=q.z}return m};
    { // ventre au mur
      const zw=-.235,F=(s,al,o={})=>ds(s,{pr:180-al,phi:-al,sp:[2],j:{hf:0,kn:1,b:-2,pf:42},...o});
      const al=s=>bis(a=>bout(s,F(s,a).x.G[0],-1)-zw-.004,-3,12);
      const am=al('f');pose2('equilibre-ventre-au-mur',{sexe:'f',objets:{mur:{z:zw}},fort:['épaules','abdos'],aide:['trapèzes','triceps','fessiers','avant-bras'],cam:{c:[0,1.08,-.05],h:2.45,l:1.5,az:62,el:5},
        k:()=>tenue(b=>F('f',am,{g:[10+3*b,0]}))},
        ['Position','Mains près du mur, face au mur, pointes de pieds en appui.'],['Maintien','Pousse le sol, épaules près des oreilles, corps en ligne.']);
      const a1=al('m'),a2=bis(a=>F('m',a).x.cm.z-.004,-6,a1+4),G=(u,b=0)=>F('m',mix(a1,a2,u),{sp:[mix(2,0,u)]});
      const E=[[0,0],[.8,0],[1.1,.18],[1.4,.62],[1.7,.95],[1.95,1.04],[2.3,.98],[2.8,1.02],[3.3,.99],[3.8,1],[4.1,.82],[4.5,.35],[4.8,.06],[5.0,0],[5.8,0]];
      ajoute2('decolles-d-equilibre-au-mur',{sexe:'m',objets:{mur:{z:zw}},fort:['épaules','avant-bras'],aide:['abdos','trapèzes','triceps','fessiers'],cam:{c:[0,1.15,-.05],h:2.65,l:1.6,az:80,el:5},T:[.5,1,.5,1],n:[[],[],[],[]],debut:2.8,k:()=>E.map(([t,u])=>[t,G(u)]),
        etapes:[[0,'Départ','Ventre au mur, corps en ligne, pointes de pieds en appui.',.3],[.8,'Décollé','Appuie dans les doigts et ramène les pieds au-dessus des mains.',1.4],[1.9,'Équilibre','Tiens 2 secondes sans toucher le mur, bras tendus.',2.8],[3.8,'Retour','Repose doucement les pieds sur le mur.',4.5]]});
    }
    { // dos au mur
      const zw=.215,F=(a,L=0,R=0)=>ds('f',{pr:180+a,phi:a,sp:[-3],hd:[-6],jL:{hf:L,kn:1+L*.5,b:-1,pf:32},jR:{hf:R,kn:1+R*.5,b:-1,pf:32}}),a1=bis(a=>bout('f',F(a).x.G[0],1)-zw+.004,-3,14),
        a2=(L,R)=>bis(a=>F(a,L,R).x.cm.z-.03,-8,a1+6),aB=a2(0,0),A=(k)=>mix(a1,aB,k);
      const E=[[0,0,0,0],[.8,0,0,0],[1.4,.0,16,0],[1.9,.0,16,0],[2.3,.35,14,1],[2.7,.85,7,4],[3.1,1,.5,1],[3.6,1.03,0,0],[4.1,.98,0,0],[4.6,1,0,0],[5.0,.75,3,0],[5.4,.2,3,0],[5.65,0,2,0],[6.0,0,0,0],[6.6,0,0,0]];
      ajoute2('equilibre-dos-au-mur',{sexe:'f',objets:{mur:{z:zw}},fort:['épaules','abdos'],aide:['trapèzes','triceps','avant-bras','fessiers'],cam:{c:[0,1.08,.05],h:2.5,l:1.6,az:102,el:5},T:[.5,1,.5,1],n:[[],[],[],[]],debut:3.6,k:()=>E.map(([t,u,l,r])=>[t,F(A(u),l,r)]),
        etapes:[[0,'Départ','Dos au mur, bras tendus, talons en appui.',.3],[.8,'Un pied','Décolle un pied, puis l’autre.',1.7],[2.7,'Équilibre','Corps en ligne, corrige avec les doigts.',3.6],[4.6,'Retour','Repose les talons sur le mur.',5.4]]});
    }
  }
  // ---- MUSCLE-UPS ----
  { const D=DIM.m,x=.27,h=[x,BY,0],K=(p,a,th,kn,{pf=42,...o})=>({p,pr:[a],f:jambe(D,p,.1,th,kn,pf),k:[.05,0,1],h,t:IN,c:1,...o});
    const bas={sp:[0],hd:[0],e:[1,-.3,.5],w:[0,0,0,0,1]},cam={c:[0,1.42,-.05],h:2.75,l:2.0,az:56,el:2,suit:[0,1.245,0],fs:[0,.62,0]};
    ajoute2('muscle-up-negatif',{sexe:'m',fondu:1,objets:{fixe:1},fort:['dorsaux','pectoraux','triceps'],aide:['biceps','avant-bras','abdos','épaules'],cam,T:[.5,1,.5,1],n:[[],[],[],[]],debut:4.1,
      etapes:[[0,'Départ','En appui au-dessus de la barre, bras tendus.',.3],[.8,'Descente','Penche le buste et plie les coudes vers l’arrière.',2.0],[3.0,'Transition','Freine le plus longtemps possible, barre contre le buste.',4.1],[5.4,'Fin','Continue lentement jusqu’aux bras tendus.',6.6]],
      k:[[0,K([0,2.565,-.165],12,2,3,{sp:[2],hd:[-6],e:[.5,.1,-1],w:[0,1,0,-.35,1]})],[.8,{}],[2.4,K([0,2.28,-.36],30,2,10,{sp:[10],hd:[0],e:[.25,.3,-1],w:[0,1,0,-.35,1]})],
        [3.6,K([0,2.17,-.39],30,10,18,{sp:[14],hd:[0],e:[.3,.45,-1],w:[-20,.5,0,-.4,1]})],[4.7,K([0,1.95,-.30],-4,20,12,{sp:[6],hd:[4],e:[.55,-.6,-.8],w:[0,0,0,0,1]})],
        [5.7,K([0,1.62,-.13],-14,16,6,{sp:[2],hd:[2],e:[.8,-1,.1]})],[7.2,K([0,1.238,-.005],0,3,2,bas)],[7.9,{}]]});
    // élastique : passe devant le corps, de la barre jusque sous les pieds
    OBJ.c2_elastique=()=>{const g=new THREE.Group(),n=7,T=[1,-1].map(()=>Array.from({length:n},()=>{const t=tige(.008,BLEU,10);g.add(t);return t})),b=tige(.008,BLEU,10),no=cyl(.026,.05,BLEU);no.position.set(0,BY,0);g.add(b,no);
      g.userData.maj=p=>{const pt=(k,y,z,q)=>V(0,y,z).applyQuaternion(p.q[q||k]).add(p.p[k]).setX(0),pi=p.p['foot.L'].clone().add(p.p['foot.R']).multiplyScalar(.5).setX(0),qf=p.q['foot.L'],F=V(0,-.098,.085).applyQuaternion(qf).add(pi),F1=V(0,-.03,.135).applyQuaternion(qf).add(pi);
        const cu=(k)=>{const A=p.p['upperleg01.L'].clone().lerp(p.p['lowerleg01.L'],k).setX(0),d=V(0,0,.088).applyQuaternion(p.q['upperleg01.L']);return A.add(d)};
        const O=[pt('head',.0,.135),pt('head',-.06,.125),pt('spine01',.03,.20),pt('spine01',-.06,.195),pt('spine03',0,.17),pt('root',.03,.2),cu(.25),cu(.6),cu(.95)].filter(o=>o.y<BY-.03&&o.y>F1.y);
        // fil tendu : enveloppe avant des points à contourner
        const L=[V(0,BY-.02,.012)];let c=L[0];O.push(F1);while(c!==F1){let best=null,bs=-1e9;for(const o of O)if(o.y<c.y-1e-4){const m=(o.z-c.z)/(c.y-o.y);if(m>bs+1e-9){bs=m;best=o}}if(!best)break;L.push(best);c=best}
        // points répartis pour un nombre fixe de segments
        const tot=[0];for(let i=1;i<L.length;i++)tot.push(tot[i-1]+L[i].distanceTo(L[i-1]));const at=s=>{let i=1;while(i<L.length-1&&s>tot[i])i++;return L[i-1].clone().lerp(L[i],cl((s-tot[i-1])/(tot[i]-tot[i-1]||1)))},N=[...L];
        T.forEach((R,j)=>{const sg=j?-1:1,X=(q,u)=>q.clone().setX(sg*mix(.012,.115,u));R.forEach((t,i)=>{if(i<N.length-1){t.visible=true;t.relie(X(N[i],tot[i]/tot[tot.length-1]),X(N[i+1],tot[i+1]/tot[tot.length-1]))}else if(i===N.length-1){t.visible=true;t.relie(X(F1,1),X(F,1))}else t.visible=false})});
        b.relie(F.clone().setX(.115),F.clone().setX(-.115))};return g};
    const P=(o={})=>({pf:4,...o});
    ajoute2('muscle-up-a-l-elastique',{sexe:'m',lent:.5,objets:{fixe:1,c2_elastique:1},fort:['dorsaux','pectoraux','triceps'],aide:['biceps','avant-bras','abdos','épaules'],cam,T:[.5,1,.5,1],n:[[],[],[],[]],debut:1.75,
      etapes:[[0,'Suspension','Pieds dans l’élastique, bras tendus, corps gainé.',0],[.5,'Tirage','Tire fort la barre vers le bas des côtes.',1.05],[1.4,'Bascule','Passe les deux coudes ensemble derrière la barre, sans traîner.',1.75],[2.0,'Poussée','Tends les bras jusqu’au soutien.',2.7],[3.3,'Descente','Reviens par le même chemin en freinant.',4.2]],
      k:[[0,K([0,1.238,-.03],-3,10,4,P(bas))],[.5,{}],[.8,K([0,1.33,-.06],-14,18,5,P({sp:[6],hd:[4]}))],
        [1.12,K([0,1.66,-.15],-22,22,6,P({sp:[8],hd:[6],e:[.8,-1,.1]}))],[1.42,K([0,2.0,-.30],-4,18,10,P({sp:[6],hd:[6],e:[.55,-.6,-.8]}))],
        [1.68,K([0,2.19,-.39],32,10,14,P({sp:[14],hd:[0],e:[.3,.45,-1],w:[-20,.5,0,-.4,1]}))],[1.98,K([0,2.28,-.35],30,4,8,P({sp:[10],e:[.25,.3,-1],w:[0,1,0,-.35,1]}))],
        [2.65,K([0,2.565,-.165],12,4,4,P({sp:[2],hd:[-6],e:[.5,.1,-1]}))],[3.3,{}],[3.9,K([0,2.28,-.35],30,4,8,P({sp:[10],hd:[0],e:[.25,.3,-1]}))],
        [4.25,K([0,2.17,-.39],30,10,14,P({sp:[14],e:[.3,.45,-1],w:[-20,.5,0,-.4,1]}))],[4.6,K([0,1.95,-.30],-4,18,10,P({sp:[6],hd:[4],e:[.55,-.6,-.8],w:[0,0,0,0,1]}))],
        [5.05,K([0,1.62,-.13],-14,16,6,P({hd:[2],e:[.8,-1,.1]}))],[5.8,K([0,1.238,-.03],-3,10,4,P(bas))],[6.2,{}]]});
  }
  { // MUSCLE-UP AUX ANNEAUX : mains à l'aplomb des sangles, centre de masse dessous
    const Ay=3.55,x0=.24,Hb=2.2,Lt=Ay-Hb,R=(L)=>u=>li(L,u);
    const kf=[ // temps, hauteur épaules/mains, buste, dos, hanches, genoux, tête, x main, recul du centre de masse, avance des mains
      [0,-.60,0,0,4,4,0,.24,0,0],[.5,-.60,0,0,4,4,0,.24,0,0],[1.0,-.43,-12,3,16,8,4,.235,0,0],[1.45,-.18,-16,6,28,14,6,.21,-.05,.03],[1.8,.0,2,12,38,26,4,.19,-.14,.06],[2.1,.15,26,16,46,34,-4,.195,-.12,.05],[2.5,.30,24,12,36,28,-6,.215,-.05,.02],[3.2,.614,6,2,3,4,-4,.25,0,0],[4.0,.614,6,2,3,4,-4,.25,0,0],
      [4.7,.30,24,12,36,28,-6,.215,-.05,.02],[5.2,.15,26,16,46,34,-4,.195,-.12,.05],[5.6,.0,2,12,38,26,4,.19,-.14,.06],[6.1,-.18,-12,6,26,14,4,.21,-.05,.03],[6.7,-.43,-6,3,12,6,2,.235,0,0],[7.4,-.60,0,0,4,4,0,.24,0,0],[7.8,-.60,0,0,4,4,0,.24,0,0]];
    const c=i=>kf.map(k=>[k[0],k[i]]),TH=[[-.6,[0,0,-1]],[-.17,[-.5,0,-.87]],[.03,[-1,0,-.1]],[.15,[-.9,0,.45]],[.29,[-.5,0,.87]],[.6,[-.1,0,1]]],WR=[[-.6,[30,0]],[-.17,[25,.0]],[.03,[0,.6]],[.15,[0,1]],[.6,[0,1]]];
    const vec=(L,v)=>L[0][1].map((_,j)=>li(L.map(([a,b])=>[a,b[j]]),v)),f=t=>{const[hs,pr,sp,hf,kn,hd,x,cz,hz]=[1,2,3,4,5,6,7,8,9].map(i=>{const L=c(i);let k=0;while(k<L.length-2&&t>L[k+1][0])k++;const m=q=>{const a=L[q-1],b=L[q],d=L[q+1];if(!a||!d)return 0;const s0=(b[1]-a[1])/(b[0]-a[0]),s1=(d[1]-b[1])/(d[0]-b[0]);return s0*s1<=0?0:2*s0*s1/(s0+s1)},[x0,a]=L[k],[x1,b]=L[k+1],h=x1-x0,w=cl((t-x0)/h),w2=w*w,w3=w2*w;return(2*w3-3*w2+1)*a+(w3-2*w2+w)*h*m(k)+(3*w2-2*w3)*b+(w3-w2)*h*m(k+1)});
      const wr=vec(WR,hs),fdz=1-ss(.03,.35,hs);return corps('m',{H:[x,Ay-Math.sqrt(Lt*Lt-(x-x0)**2-hz*hz),hz],hs,cz:cz-hz,pr,sp:[sp],hd:[hd],j:{hf,kn,b:-1,pf:42},t:vec(TH,hs),E:d=>[.45,-d.z,d.y],w:[wr[0],wr[1],mix(.1,.45,1-fdz),-.8,.9*fdz],g:[0,0]})};
    const ts=[];for(let t=0;t<7.801;t+=.1)ts.push(+t.toFixed(2));
    ajoute2('muscle-up-aux-anneaux',{sexe:'m',lent:.6,objets:{anneaux:{y:Ay,x:x0,poteau:1.05}},fort:['dorsaux','pectoraux','triceps'],aide:['biceps','avant-bras','abdos','épaules'],cam:{c:[0,1.36,0],h:3.05,l:2.0,az:56,el:2,suit:[0,1.02,0],fs:[0,.62,0]},T:[.5,1,.5,1],n:[[],[],[],[]],debut:2.1,
      etapes:[[0,'Suspension','Fausse prise, bras tendus, corps gainé.',0],[.5,'Tirage','Tire les anneaux vers la poitrine, coudes près du corps.',1.3],[1.6,'Transition','Bascule les épaules par-dessus, anneaux collés au buste.',2.0],[2.3,'Poussée','Tends les bras jusqu’au soutien.',3.4],[4.0,'Descente','Redescends en contrôlant, anneaux près du corps.',5.2]],
      k:()=>ts.map(t=>[t,f(t)])});
  }
}
