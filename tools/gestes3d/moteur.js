// ---------- Moteur : personnage, cinématique inverse, muscles ----------
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),Q=()=>new THREE.Quaternion(),D2R=Math.PI/180;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t)};
const dec=(s,T)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer)};
const euler=(p,y,r)=>Q().setFromEuler(new THREE.Euler(p*D2R,y*D2R,r*D2R,'YXZ'));
// repère orthonormé : x = direction principale, z = axe de charnière
const frame=(d,n)=>{const x=d.clone().normalize(),z=n.clone().addScaledVector(x,-n.dot(x)).normalize(),y=z.clone().cross(x);return Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z))};
const between=(q1,q0)=>q1.clone().multiply(q0.clone().invert());
const C=window.CORPS,OS=C.os,N=C.n,TRI=dec(C.tri,Uint16Array);

// Muscles : zones calculées sur le corps au repos, à partir des articulations
const MUS=['quadriceps','ischios','fessiers','mollets','abdos','obliques','lombaires','dorsaux','trapèzes','pectoraux','épaules','triceps','biceps','avant-bras','fléchisseurs','adducteurs','tibial','fibulaires'];
const NOMS={tibial:'Avant du tibia',fibulaires:'Côté du mollet',adducteurs:'Adducteurs',quadriceps:'Quadriceps',ischios:'Ischio-jambiers',fessiers:'Fessiers',mollets:'Mollets',abdos:'Abdominaux',obliques:'Obliques',lombaires:'Bas du dos',dorsaux:'Grands dorsaux','trapèzes':'Trapèzes',pectoraux:'Pectoraux','épaules':'Épaules',triceps:'Triceps',biceps:'Biceps','avant-bras':'Avant-bras','fléchisseurs':'Fléchisseurs de hanche'};
function champs(P,Nr,c,h,arm,leg){
  const j=k=>V(...h[k]),F=MUS.map(()=>new Float32Array(N)),I=k=>MUS.indexOf(k),v=V(),n=V(),a=V(),d=V();
  const hip=j('upperleg01.L'),kn=j('lowerleg01.L'),an=j('foot.L'),sh=j('upperarm01.L'),el=j('lowerarm01.L'),wr=j('wrist.L'),s1=j('spine01'),s2=j('spine02'),s4=j('spine04'),rt=j('spine05'),nk=j('neck01');
  const axe=(A,B)=>{d.copy(B).sub(A);const L=d.length();d.divideScalar(L);const t=a.copy(v).sub(A).dot(d)/L;a.addScaledVector(d,-t*L);const r=a.length();a.divideScalar(r||1);return[t,r]};
  const up=el.clone().sub(sh).normalize(),fo=wr.clone().sub(el).normalize(),hx=up.clone().cross(fo).normalize(),elb=hx.clone().cross(up).normalize().multiplyScalar(-1);
  const win=(x,a,b,e)=>ss(a-e,a+e,x)*(1-ss(b-e,b+e,x));
  for(let i=0;i<N;i++){
    v.set(Math.abs(P[3*i]),P[3*i+1],P[3*i+2]);n.set(P[3*i]<0?-Nr[3*i]:Nr[3*i],Nr[3*i+1],Nr[3*i+2]);const set=(k,x)=>{F[I(k)][i]=Math.max(F[I(k)][i],x)};
    if(leg[i]>.4){
      let[t,r]=axe(hip,kn);const z=a.z,x=a.x;
      set('quadriceps',win(t,.1+.12*ss(.2,-.7,x),.93-.05*Math.abs(x),.04)*ss(-.12,.18,z+.28*x));
      set('adducteurs',win(t,.06,.68,.06)*ss(.25,.7,-x));set('ischios',win(t,.2,.95,.04)*ss(-.1,.2,-z-.1-.12*Math.abs(x)));
      [t,r]=axe(kn,an);set('mollets',win(t,.05,.56-.1*Math.abs(a.x),.05)*ss(-.05,.25,-a.z));set('tibial',win(t,.08,.75,.06)*ss(.1,.45,a.z)*ss(-.35,.1,a.x));set('fibulaires',win(t,.08,.8,.06)*ss(.55,.85,a.x));
    }
    if(arm[i]<.5){
      const y=v.y,x=v.x,z=v.z,bk=ss(.05,.3,-n.z),ft=ss(.05,.35,n.z);
      { // fessier : volume arrière sous la crête iliaque
        const gx=(x-.085)/.105,gy=(y-(hip.y+.005))/.115;set('fessiers',ss(1.12,.82,Math.hypot(gx,gy))*ss(-.02,.25,-n.z+.35*Math.max(0,n.x))*(z<hip.z?1:0)*ss(.007,.02,x));
        const m=(kn.y-hip.y);set('fléchisseurs',ft*win(y,hip.y-.1,hip.y+.09,.02)*win(x,.045,.15,.02));}
      const cr=s2.y+.03; // bas de la cage
      set('abdos',ft*win(y,hip.y+.03,cr+.04,.02)*ss(.085,.07,x));
      set('obliques',win(y,hip.y+.08,cr+.03,.03)*ss(.082,.1,x)*ss(-.55,-.3,n.z));
      set('lombaires',bk*win(y,hip.y+.1,s2.y+.05,.03)*ss(.062,.048,x));
      const T=cl((y-(s4.y))/(s1.y+.02-s4.y)),lat=.03+.17*T;
      set('dorsaux',win(y,s4.y-.02,s1.y+.0,.03)*ss(.03,.045,x-.02*T)*ss(lat+.035,lat+.01,x)*ss(-.25,.05,-n.z+.25*n.x));
      const ty=cl((y-s2.y-.05)/(sh.y-s2.y-.05)),tw=.012+.14*ty*ty;
      set('trapèzes',ss(-.1,.15,-n.z+.55*n.y)*(y<sh.y+.01?ss(s2.y,s2.y+.05,y)*ss(tw+.02,tw,x):ss(nk.y+.05,nk.y+.02,y)*ss(sh.x+.0,sh.x-.03,x))*(z<s1.z+.05?1:0));
      const py=s1.y+.035;set('pectoraux',ss(-.1,.25,n.z)*ss(1.08,.86,Math.hypot((x-.095)/.1,(y-py)/(.088-.02*ss(.05,.17,x))))*(z>s1.z+.03?1:0)*ss(.004,.014,x));
    }
    if(arm[i]>.03||v.x>sh.x-.05){
      let[t,r]=axe(sh,el);const e=a.dot(elb);
      if(r<.13&&v.y>s1.y-.3){
        const o=n.x*.7+n.y*.6;set('épaules',win(t,-.32,.46-.12*Math.abs(e),.05)*ss(.0,.3,o)*ss(sh.x-.045,sh.x-.02,v.x)*(v.y>sh.y-.05?1:ss(.45,.8,arm[i])));
        if(arm[i]>.35){set('triceps',win(t,.3,.93,.05)*ss(.0,.3,e));set('biceps',win(t,.34,.9,.05)*ss(.1,.4,-e));}}
      if(arm[i]>.6){[t,r]=axe(el,wr);set('avant-bras',win(t,.04,.7,.06)*(r<.09?1:0));}
    }
  }
  // contours adoucis en suivant la surface
  const A=new Float32Array(N),K=new Float32Array(N);for(const f of F)for(let r=0;r<10;r++){A.fill(0);K.fill(0);for(let i=0;i<TRI.length;i+=3)for(let e=0;e<3;e++){const p=TRI[i+e],q=TRI[i+(e+1)%3];A[p]+=f[q];K[p]++;A[q]+=f[p];K[q]++}for(let i=0;i<N;i++)f[i]=.35*f[i]+.65*A[i]/(K[i]||1)}
  return F;
}
// Baskets : coque lissée posée sur chaque pied, pliée à l'avant-pied
function baskets(h){
  const pos=[],col=[],si=[],sw=[],id=[],R=36,Z=44,part=[];
  const f=(xs,ys,s)=>{let i=0;while(i<xs.length-2&&s>xs[i+1])i++;const t=ss(xs[i],xs[i+1],s);return ys[i]+(ys[i+1]-ys[i])*t};
  for(const s of'LR'){const an=h['foot.'+s],to=h['toe1-1.'+s],sg=s==='L'?1:-1,k=(to.z-an.z)/.155,z0=an.z-.075*k,Lg=.292*k,cx=an.x*.55+to.x*.45+.012*sg,b0=pos.length/3,bf=OS.indexOf('foot.'+s),bt=OS.indexOf('toe1-1.'+s);
    for(let i=0;i<=Z;i++){const u=i/Z,e=Math.sqrt(Math.max(0,1-Math.pow(Math.abs(2*u-1),3.2)));
      const wi=f([0,.25,.5,.72,1],[.033,.034,.037,.047,.036],u)*k*Math.max(e,.02),ht=(f([0,.05,.16,.3,.5,.75,1],[.092,.104,.106,.108,.082,.056,.043],u)*k)*Math.max(.06,(u<.5?Math.pow(e,.18):Math.pow(e,.55))),dx=f([0,.4,.75,1],[0,.002,.004,-.010],u)*sg,lift=.012*ss(.78,1,u)*k;
      for(let j=0;j<R;j++){const a=j/R*2*Math.PI,c=Math.cos(a),q=Math.sin(a),n=q>0?2.1:5,x=Math.sign(c)*Math.pow(Math.abs(c),2/n)*wi*(q>0?1-.12*q:1.05),yb=.026*k,y=q>0?yb+Math.pow(q,2/2.1)*(ht-yb):yb-Math.pow(-q,2/5)*(yb-.001);
        pos.push(cx+dx+x,Math.max(.001,y)+lift*(1),z0+u*Lg);part.push(y<yb*1.02?1:0);col.push(1,1,1);
        const t=ss(-.03,.03,z0+u*Lg-to.z);si.push(bf,bt,0,0);sw.push(1-t,t,0,0)}}
    for(let i=0;i<Z;i++)for(let j=0;j<R;j++){const a=b0+i*R+j,b=b0+i*R+(j+1)%R;id.push(a,b,a+R,b,b+R,a+R)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(si,4));g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(sw,4));g.setIndex(id);g.computeVertexNormals();g.userData.part=part;return g}
// Couleurs : tout se règle ici. Chaque ambiance donne le fond, le personnage, la tenue, le matériel et la couleur des muscles.
const AMBIANCES={
  carnet:{nom:'Carnet',fond:['#1d1f29','#1d1f29','#1d1f29'],texte:'#eeeef2',legende:'#14151ccc',peau:'#f1f1f4',haut:'#585c76',tissu:'#454960',shoe:'#ffffff',semelle:'#a2a4b2',cheveu:'#4a4d63',chaud:'#6f82ff',tiede:'#a3aeee',objet:'#5a5e72',filet:'#a2a4b2',objet2:'#8b8ea0',metal:'#a2a4b2',sol:'#000000',ombre:.42,env:.8},
  clair:{nom:'Clair',fond:['#ffffff','#eef0f3','#dadde4'],texte:'#15181f',legende:'#ffffffd9',peau:'#e2c4ae',haut:'#fcfcfc',tissu:'#cfd5e0',shoe:'#fdfdfd',semelle:'#8e97a8',cheveu:'#453f42',chaud:'#ff5b35',objet:'#59616f',filet:'#59616f',objet2:'#d5d9e0',metal:'#b9bec8',sol:'#5b6478',ombre:.30,env:1},
  bleu:{nom:'Bleu',fond:['#5f86f7','#3a62e6','#2446c0'],texte:'#ffffff',legende:'#0f2478cc',peau:'#eccfbd',haut:'#ffffff',tissu:'#b9c7f3',shoe:'#ffffff',semelle:'#c3cffa',cheveu:'#1c2c74',chaud:'#ffc400',objet:'#16266b',filet:'#dbe4ff',objet2:'#dbe4ff',metal:'#c6d1f5',sol:'#0b1f73',ombre:.34,env:.95},
  nuit:{nom:'Nuit',fond:['#3a3f4b','#22252d','#14161b'],texte:'#f5f5f7',legende:'#0b0c10b8',peau:'#d9b8a2',haut:'#e9eaed',tissu:'#7c8494',shoe:'#f1f2f4',semelle:'#8b92a0',cheveu:'#191b21',chaud:'#ffcf26',objet:'#6b7384',filet:'#c4c9d4',objet2:'#aab0bd',metal:'#a9afbb',sol:'#000000',ombre:.55,env:.72}};
let PAL=AMBIANCES.clair;
class Perso{
  constructor(sexe){
    const c=C[sexe];this.h={};for(const k of OS)this.h[k]=V(...c.h[k]);this.tail=c.t;
    const pi=dec(c.p,Int16Array),P=new Float32Array(N*3);for(let i=0;i<P.length;i++)P[i]=pi[i]/1e4;
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setIndex(new THREE.BufferAttribute(TRI,1));g.computeVertexNormals();
    const si=dec(C.si,Uint8Array),sw=dec(C.sw,Uint8Array);
    g.setAttribute('skinIndex',new THREE.BufferAttribute(si,4));g.setAttribute('skinWeight',new THREE.BufferAttribute(sw,4,true));g.setAttribute('zone',new THREE.BufferAttribute(dec(c.z,Uint8Array),4,true));
    g.setAttribute('cou',new THREE.BufferAttribute(dec(c.c,Uint8Array),1,true));
    const arm=new Float32Array(N),leg=new Float32Array(N);
    for(let i=0;i<N;i++)for(let k=0;k<4;k++){const b=OS[si[4*i+k]],w=sw[4*i+k]/255;if(/arm|wrist|finger/.test(b))arm[i]+=w;if(/leg|foot|toe/.test(b))leg[i]+=w}
    this.champs=champs(P,g.attributes.normal.array,c,c.h,arm,leg);
    this.heat=new THREE.BufferAttribute(new Float32Array(N*2),2);g.setAttribute('heat',this.heat);
    this.u={};for(const k of['peau','haut','tissu','cheveu','chaud','tiede'])this.u[k]={value:new THREE.Color(PAL[k]||'#fff')};
    const m=new THREE.MeshPhysicalMaterial({roughness:.78,sheen:.25,sheenRoughness:.7,sheenColor:new THREE.Color('#ffffff')});
    m.onBeforeCompile=s=>{Object.assign(s.uniforms,this.u);
      s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 zone;attribute vec2 heat;varying vec4 vZ;varying vec2 vH;attribute float cou;varying float vC;').replace('#include <begin_vertex>','#include <begin_vertex>\nvZ=zone;vH=heat;vC=cou;');
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vZ;varying vec2 vH;varying float vC;uniform vec3 peau,haut,tissu,cheveu,chaud,tiede;float bord(float x){float w=max(fwidth(x),.003);return smoothstep(.5-w,.5+w,x);}')
      .replace('#include <color_fragment>',`if(vZ.z>.93)discard;
        float bas=bord(vZ.x),hau=bord(vZ.y),che=bord(vZ.w),cr=clamp((vC-.5)*2.,-1.,1.);
        vec3 c=mix(mix(peau,tissu,bas),haut,hau);
        // muscles : dégradé doux, plus léger pour ceux qui aident
        float h1=smoothstep(.10,.85,vH.x)*(1.-che),h2=smoothstep(.12,.9,vH.y)*(1.-che);c=mix(c,tiede,h2*.72);c=mix(c,chaud,h1*.95);
        c*=mix(vec3(1.),vec3(.74,.70,.72),clamp(cr*1.5,0.,1.)*(1.-.75*max(bas,hau)));
        // ourlets
        float o1=smoothstep(.5,.515,vZ.x)*(1.-smoothstep(.56,.575,vZ.x))*(1.-hau),o2=smoothstep(.5,.515,vZ.y)*(1.-smoothstep(.56,.575,vZ.y));c*=1.-.13*max(o1,o2);
        diffuseColor.rgb=mix(c,cheveu,che);`)
      .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nfloat fr=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.5);totalEmissiveRadiance+=vec3(1.)*fr*.10;')};
    this.bones=OS.map(()=>{const b=new THREE.Bone();b.matrixAutoUpdate=false;b.matrixWorldAutoUpdate=false;return b});
    const inv=OS.map(k=>new THREE.Matrix4().makeTranslation(-this.h[k].x,-this.h[k].y,-this.h[k].z));
    this.mesh=new THREE.SkinnedMesh(g,m);this.mesh.frustumCulled=false;this.mesh.castShadow=this.mesh.receiveShadow=true;
    this.mesh.bind(new THREE.Skeleton(this.bones,inv),new THREE.Matrix4());
    const bk=this.shoes=new THREE.SkinnedMesh(baskets(this.h),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6,envMapIntensity:.6}));bk.frustumCulled=false;bk.castShadow=bk.receiveShadow=true;bk.bind(this.mesh.skeleton,new THREE.Matrix4());this.mesh.add(bk);
    { // tête lisse, avec chignon pour elle
      const[NU,NV]=c.tn,tp=dec(c.tp,Int16Array),n=NU*NV,P2=new Float32Array((n+2)*3),z=new Uint8Array((n+2)*4),tc=dec(c.tc,Uint8Array),id=[];
      for(let i=0;i<n*3;i++)P2[i]=tp[i]/1e4;for(let i=0;i<n;i++)z[4*i+3]=tc[i];
      for(const[k,r]of[[n,0],[n+1,NV-1]]){for(let j=0;j<NU;j++)for(let a=0;a<3;a++)P2[3*k+a]+=P2[3*(r*NU+j)+a]/NU;z[4*k+3]=r?0:255}
      for(let j=0;j<NU;j++){const q=(j+1)%NU;id.push(n,j,q,n+1,(NV-1)*NU+q,(NV-1)*NU+j);for(let i=0;i<NV-1;i++){const a=i*NU+j,b=i*NU+q;id.push(a,a+NU,b,b,a+NU,b+NU)}}
      const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P2,3));G.setAttribute('zone',new THREE.BufferAttribute(z,4,true));G.setIndex(id);G.computeVertexNormals();
      const L=[G];if(sexe==='f'){const S2=new THREE.SphereGeometry(.041,28,20);S2.scale(1,.94,.9);S2.translate(0,1.628,this.h.head.z-.108);const q=S2.attributes.position.count,y=new Uint8Array(q*4);for(let i=0;i<q;i++)y[4*i+3]=255;S2.setAttribute('zone',new THREE.BufferAttribute(y,4,true));L.push(S2)}
      const hi=OS.indexOf('head');for(const ge of L){const q=ge.attributes.position.count,a=new Uint16Array(q*4),w=new Float32Array(q*4);for(let i=0;i<q;i++){a[4*i]=hi;w[4*i]=1}
        ge.setAttribute('skinIndex',new THREE.BufferAttribute(a,4));ge.setAttribute('skinWeight',new THREE.BufferAttribute(w,4));ge.setAttribute('heat',new THREE.BufferAttribute(new Float32Array(q*2),2));ge.setAttribute('cou',new THREE.BufferAttribute(new Float32Array(q).fill(.5),1));
        const o=new THREE.SkinnedMesh(ge,m);o.frustumCulled=false;o.castShadow=o.receiveShadow=true;o.bind(this.mesh.skeleton,new THREE.Matrix4());this.mesh.add(o)}
    }
    this.couleurs();
    this.repos();
  }
  couleurs(){for(const k in this.u)PAL[k]?this.u[k].value.set(PAL[k]):this.u[k].value.set(PAL.chaud).lerp(new THREE.Color('#fff'),.25);const a=this.shoes.geometry.attributes.color,q=this.shoes.geometry.userData.part,cs=['shoe','semelle'].map(k=>new THREE.Color(PAL[k]));for(let i=0;i<q.length;i++){const c=cs[q[i]];a.setXYZ(i,c.r,c.g,c.b)}a.needsUpdate=true}
  muscles(prim,sec){const a=this.heat.array;a.fill(0);const f=(l,o)=>l.forEach(k=>{const c=this.champs[MUS.indexOf(k)];for(let i=0;i<N;i++)a[2*i+o]=Math.max(a[2*i+o],c[i])});f(prim,0);f(sec,1);this.heat.needsUpdate=true}
  repos(){ // repères de repos
    const h=this.h,r=this.r={};
    for(const s of'LR'){const S=k=>h[k+'.'+s];const o=r[s]={};
      o.ua=S('lowerarm01').clone().sub(S('upperarm01'));o.fa=S('wrist').clone().sub(S('lowerarm01'));o.n=o.ua.clone().cross(o.fa).normalize();
      o.qu=frame(o.ua,o.n);o.qf=frame(o.fa,o.n);
      const k2=S('finger2-1'),k5=S('finger5-1'),k3=S('finger3-1'),w=S('wrist');
      o.a=k2.clone().sub(k5).normalize();o.fd=k3.clone().sub(w).normalize();let pn=o.fd.clone().cross(o.a).normalize();
      if(S('finger1-3').clone().sub(k3).dot(pn)<0)pn.negate();o.pn=pn; // côté paume
      o.ax=o.a.clone().addScaledVector(o.fd,-o.a.dot(o.fd)).normalize();o.qh=frame(o.fd,o.a);o.grip=k3.clone().add(k5).multiplyScalar(.5).lerp(w,.12).sub(w).addScaledVector(pn,.03);o.palm=k3.clone().add(k5).multiplyScalar(.5).lerp(w,.35).sub(w).addScaledVector(pn,.022);
      o.sg=s==='L'?1:-1;
      o.th=S('lowerleg01').clone().sub(S('upperleg01'));o.sh=S('foot').clone().sub(S('lowerleg01'));
      const z=V(0,0,1);o.kn=z.clone().cross(o.th).normalize();o.qt=frame(o.th,o.kn);o.qs=frame(o.sh,o.kn);
      o.ball=V(S('toe1-1').x*.55+S('foot').x*.45,0,S('toe1-1').z-.005).sub(S('foot'));
    }
    r.hip=h['upperleg01.L'].clone().add(h['upperleg01.R']).multiplyScalar(.5);r.root=h.root.clone().sub(r.hip);
  }
  // position des sommets de la pose courante (contrôles seulement)
  sommets(){const g=this.mesh.geometry.attributes,sk=this.mesh.skeleton,M=sk.bones.map((b,i)=>b.matrixWorld.clone().multiply(sk.boneInverses[i])),p=new Float32Array(N*3),v=V(),o=V(),bras=[],pied=[];
    for(let i=0;i<N;i++){o.set(0,0,0);let wb=0,wp=0;for(let k=0;k<4;k++){const w=g.skinWeight.array[4*i+k]/255;if(!w)continue;const b=g.skinIndex.array[4*i+k];o.addScaledVector(v.fromArray(g.position.array,3*i).applyMatrix4(M[b]),w);if(/arm|wrist|finger/.test(OS[b]))wb+=w;if(/foot|toe/.test(OS[b]))wp+=w}o.toArray(p,3*i);bras[i]=wb>.3;pied[i]=wp>.2}return{n:N,p,bras,pied}}
  put(k,q,p){const i=OS.indexOf(k);this.bones[i].matrixWorld.compose(p,q,ONE);(this.q[k]=q);(this.p[k]=p)}
  child(k,par,q){const p=this.h[k].clone().sub(this.h[par]).applyQuaternion(this.q[par]).add(this.p[par]);this.put(k,q||this.q[par],p);return p}
  // o : pose interpolée ; retourne les écarts de contact pour les vérifications
  pose(o){
    this.q={};this.p={};const h=this.h,err={};
    const qp=euler(o.pr[0],o.pr[1],o.pr[2]),P=V(...o.p),rt=this.r.root.clone().applyQuaternion(qp).add(P);
    this.put('root',qp,rt);let par='root',q=qp;const sp=['spine05','spine04','spine03','spine02','spine01'],wt=[.16,.2,.22,.22,.2];
    sp.forEach((k,i)=>{q=q.clone().multiply(euler(o.sp[0]*wt[i],o.sp[1]*wt[i],o.sp[2]*wt[i]));this.child(k,par,q);par=k});
    const ch=q;this.chest=ch;const hq=ch.clone().multiply(euler(o.hd[0],o.hd[1],o.hd[2]));this.child('neck01','spine01',ch.clone().slerp(hq,.5));this.child('head','neck01',hq);
    for(const s of'LR'){this.leg(s,o['f'+s],o['k'+s],qp,err);this.arm(s,o['h'+s],o['e'+s],o['t'+s],o['w'+s],o['c'+s],o['g'+s],ch,err)}
    return err;
  }
  leg(s,f,k,qp,err){const r=this.r[s],h=this.h,S=n=>n+'.'+s;
    // f = appui sous l'avant-pied [x,y,z, talon levé, ouverture, roulis]
    const qy=euler(0,f[4],0),qf=euler(f[3],f[4],f[5]),b=V(f[0],f[1],f[2]),piv=r.ball.clone();
    let an=b.clone().sub(piv.applyQuaternion(qf));
    const hp=this.child(S('upperleg01'),'root'),L1=r.th.length(),L2=r.sh.length();let d=an.clone().sub(hp),l=d.length(),M=(L1+L2)*.9985;
    if(l>M){err['pied'+s]=+(l-M).toFixed(3);d.multiplyScalar(M/l);an=hp.clone().add(d);l=M}d.normalize();
    const c=cl((L1*L1+l*l-L2*L2)/(2*L1*l),-1,1),kd=V(...k);kd.addScaledVector(d,-kd.dot(d)).normalize();
    const kp=hp.clone().addScaledVector(d,L1*c).addScaledVector(kd,L1*Math.sqrt(1-c*c)),n=kd.clone().cross(d).normalize();
    this['genou'+s]=180-Math.acos(cl(kp.clone().sub(hp).normalize().dot(an.clone().sub(kp).normalize()),-1,1))/D2R;
    const qt=between(frame(kp.clone().sub(hp),n),r.qt),qs=between(frame(an.clone().sub(kp),n),r.qs);
    this.put(S('upperleg01'),qt,hp);this.child(S('upperleg02'),S('upperleg01'));this.put(S('lowerleg01'),qs,kp);
    this.child(S('lowerleg02'),S('lowerleg01'));this.put(S('foot'),qf,an);
    const flat=(1-ss(.0,.07,f[1]))*Math.max(0,f[3]);this.child(S('toe1-1'),S('foot'),qf.clone().multiply(euler(-Math.min(flat,62),0,0)));
  }
  arm(s,H,e,th,w,c,g,ch,err){const r=this.r[s],h=this.h,S=n=>n+'.'+s,sg=r.sg;
    // ceinture scapulaire : suit l'élévation du bras, plus un réglage manuel [haussement, avancée]
    const ci=ch.clone().invert(),sh0=h[S('upperarm01')].clone().sub(h.spine01).applyQuaternion(ch).add(this.p.spine01),tg=V(...H);
    const dl=tg.clone().sub(sh0);const reach=cl(dl.length()/(r.ua.length()+r.fa.length()));dl.normalize().applyQuaternion(ci);
    const el=ss(-.2,1,dl.y)*30*reach+g[0],av=cl(dl.z,-.6,1)*16*reach+g[1];
    const gq=ch.clone().multiply(Q().setFromAxisAngle(V(0,0,1),sg*el*.62*D2R)).multiply(Q().setFromAxisAngle(V(0,1,0),-sg*av*.8*D2R)),g2=ch.clone().multiply(Q().setFromAxisAngle(V(0,0,1),sg*el*D2R)).multiply(Q().setFromAxisAngle(V(0,1,0),-sg*av*D2R));
    this.child(S('clavicle'),'spine01',gq);this.child(S('shoulder01'),S('clavicle'),g2);const a=this.child(S('upperarm01'),S('shoulder01'),g2);
    const L1=r.ua.length(),L2=r.fa.length(),hint=V(...e),thv=V(...th).normalize();let qh=null,wr=tg.clone(),qf,qu,ep;
    for(let it=0;it<9;it++){
      let d=wr.clone().sub(a),l=d.length(),M=(L1+L2)*.998;let wc=wr;if(l>M){if(it==8&&l-M>.004)err['main'+s]=+(l-M).toFixed(3);d.multiplyScalar(M/l);wc=a.clone().add(d);l=M}l=Math.max(l,.09);d.normalize();
      const co=cl((L1*L1+l*l-L2*L2)/(2*L1*l),-1,1),hd=hint.clone().addScaledVector(d,-hint.dot(d)).normalize();
      ep=a.clone().addScaledVector(d,L1*co).addScaledVector(hd,L1*Math.sqrt(1-co*co));const n=hd.clone().cross(d).normalize();
      this['coude'+s]=180-Math.acos(cl(ep.clone().sub(a).normalize().dot(wc.clone().sub(ep).normalize()),-1,1))/D2R;
      qu=between(frame(ep.clone().sub(a),n),r.qu);qf=between(frame(wc.clone().sub(ep),n),r.qf);
      // main : pouce orienté selon th, doigts dans le prolongement de l'avant-bras, puis flexion du poignet w
      let fd=wc.clone().sub(ep).normalize();fd.addScaledVector(thv,-fd.dot(thv)).normalize();const fr=frame(fd,thv);
      const pal=r.pn.clone().applyQuaternion(between(fr,r.qh)),ax=fd.clone().cross(pal).normalize();
      if(w[1]>0){const t=V(w[2],w[3],w[4]).normalize();fd=fd.lerp(t,cl(w[1])).normalize()}else fd.applyAxisAngle(ax,w[0]*D2R);
      qh=between(frame(fd,thv),r.qh);
      {const nw=tg.clone().sub(r.grip.clone().lerp(r.palm,cl(w[1])).applyQuaternion(qh));wr=it?wr.clone().lerp(nw,.7):nw}this.wc=wc;
    }
    // torsions réparties
    const sw=Q().setFromUnitVectors(r.ua.clone().normalize().applyQuaternion(g2),ep.clone().sub(a).normalize()).multiply(g2);
    this.put(S('upperarm01'),sw.clone().slerp(qu,.5),a);const m=h[S('upperarm02')].clone().sub(h[S('upperarm01')]).applyQuaternion(qu).add(a);this.put(S('upperarm02'),qu,m);this.put(S('lowerarm01'),qf,ep);
    const f1=r.fa.clone().normalize().applyQuaternion(qf),f2=r.fa.clone().normalize().applyQuaternion(qh),tw=Q().setFromUnitVectors(f2,f1).multiply(qh);
    this.child(S('lowerarm02'),S('lowerarm01'),qf.clone().slerp(tw,.55));this.put(S('wrist'),qh,this.wc);
    this['main'+s]=r.grip.clone().applyQuaternion(qh).add(this.wc);this['qm'+s]=qh;
    const axr=r.fd.clone().cross(r.pn).normalize();
    for(let i=2;i<=5;i++){let pr=S('wrist'),qq=qh;[72,88,50].forEach((A,j)=>{qq=qq.clone().multiply(Q().setFromAxisAngle(axr,(A*c+4)*D2R));const k=S(`finger${i}-${j+1}`);this.child(k,pr,qq);pr=k})}
    {let pr=S('wrist'),qq=qh;const ta=r.fd.clone().multiplyScalar(-1).addScaledVector(r.a,-.25).normalize(),sgn=Math.sign(ta.clone().cross(r.a).dot(r.pn))||1;[[34],[34],[46]].forEach(([A],j)=>{qq=qq.clone().multiply(Q().setFromAxisAngle(j?ta:ta,sgn*A*c*D2R));const k=S(`finger1-${j+1}`);this.child(k,pr,qq);pr=k})}
  }
}
const ONE=V(1,1,1);
// ---------- Images clés : chaque canal suit une courbe lissée sans dépassement ----------
const CH={p:3,pr:3,sp:3,hd:3,fL:6,fR:6,kL:3,kR:3,hL:3,hR:3,eL:3,eR:3,tL:3,tR:3,wL:5,wR:5,cL:1,cR:1,gL:2,gR:2,B:6};
const BASE={p:[0,.98,0],pr:[0,0,0],sp:[0,0,0],hd:[0,0,0],fL:[.12,0,.1,0,8,0],fR:[-.12,0,.1,0,-8,0],kL:[.1,0,1],kR:[-.1,0,1],hL:[.3,.8,.05],hR:[-.3,.8,.05],eL:[.3,0,-1],eR:[-.3,0,-1],tL:[0,0,1],tR:[0,0,1],wL:[0,0,0,0,1],wR:[0,0,0,0,1],cL:[.25],cR:[.25],gL:[0,0],gR:[0,0],B:[0,0,0,0,0,0]};
const mir={f:a=>[-a[0],a[1],a[2],a[3],-a[4],-a[5]],k:a=>[-a[0],a[1],a[2]],w:a=>[a[0],a[1],-a[2],a[3],a[4]],c:a=>a,g:a=>a};mir.h=mir.e=mir.t=mir.k;
// clés : [temps, {p:…, f:… (deux côtés en miroir), fL:… (un côté)}] ; ce qui n'est pas dit reste comme avant
function piste(cles,boucle){
  let cur={...BASE};const K=cles.map(([t,o])=>{cur={...cur};for(const k in o){if(CH[k]){cur[k]=[].concat(o[k]);while(cur[k].length<CH[k])cur[k].push(BASE[k][cur[k].length]??0)}else{const a=[].concat(o[k]);while(a.length<CH[k+'L'])a.push(BASE[k+'L'][a.length]??0);const b=mir[k](a);for(const[s,x]of[['L',a],['R',b]]){cur[k+s]=[...x];while(cur[k+s].length<CH[k+s])cur[k+s].push(BASE[k+s][cur[k+s].length]??0)}}}return{t,o:cur}});
  const n=K.length,tt=K.map(k=>k.t),D=tt[n-1];
  const tan={};for(const c in CH)tan[c]=K.map((k,i)=>k.o[c].map((v,j)=>{
    const at=q=>boucle?(q<0?[K[n-1+q].o[c][j],tt[n-1+q]-D]:q>=n?[K[q-n+1].o[c][j],tt[q-n+1]+D]:[K[q].o[c][j],tt[q]]):q<0||q>=n?null:[K[q].o[c][j],tt[q]];
    const a=at(i-1),b=at(i+1);if(!a||!b)return 0;const h0=tt[i]-a[1],h1=b[1]-tt[i],s0=(v-a[0])/h0,s1=(b[0]-v)/h1;if(s0*s1<=0)return 0;return 3*(h0+h1)/((2*h1+h0)/s0+(h1+2*h0)/s1)}));
  return{D,K,at(t){t=boucle?((t%D)+D)%D:cl(t,0,D);let i=0;while(i<n-2&&t>=tt[i+1])i++;const h=tt[i+1]-tt[i],u=(t-tt[i])/h,u2=u*u,u3=u2*u,o={};for(const c in CH)o[c]=K[i].o[c].map((v,j)=>(2*u3-3*u2+1)*v+(u3-2*u2+u)*h*tan[c][i][j]+(3*u2-2*u3)*K[i+1].o[c][j]+(u3-u2)*h*tan[c][i+1][j]);return o}};
}
