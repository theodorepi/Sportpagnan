// ---------- Scène ----------
const M=(c,r=.5,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,envMapIntensity:.7});
const mesh=(g,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;return o};
const cyl=(r,l,m,ax='x',seg=40)=>{const o=mesh(new THREE.CylinderGeometry(r,r,l,seg),m);if(ax==='x')o.rotation.z=Math.PI/2;if(ax==='z')o.rotation.x=Math.PI/2;return o};
const tour=(pts,m,seg=56)=>mesh(new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),seg),m);
const ACIER=M('#fff',.38,.55),NOIR=M('#fff',.72),GRIS=M('#fff',.6),BLANC=M('#fff',.7),BLEU=M('#fff',.6),MUSC=M('#fff',.6);
const teinte=()=>{ACIER.color.set(PAL.metal);NOIR.color.set(PAL.objet);GRIS.color.set(PAL.metal);BLANC.color.set(PAL.objet2);BLEU.color.set(PAL.chaud);TAPIS.color.set(PAL.objet2);COUS.color.set(PAL.objet)};const TAPIS=M('#fff',.95),COUS=M('#fff',.85);
let FIL;
// tige étirée entre deux points, mise à jour à chaque image
const tige=(r,m,seg=12)=>{const o=mesh(new THREE.CylinderGeometry(r,r,1,seg),m);o.relie=(A,B)=>{const d=B.clone().sub(A),l=d.length();o.position.copy(A).addScaledVector(d,.5);o.scale.set(1,l,1);o.quaternion.setFromUnitVectors(V(0,1,0),d.divideScalar(l||1));return o};return o};
const bloc=(w,h,l,m,r=.025)=>{const s=new THREE.Shape(),a=w/2-r,b=l/2-r,q=Math.min(r,h*.35);s.absarc(a,b,r-q*0,0,Math.PI/2);s.absarc(-a,b,r,Math.PI/2,Math.PI);s.absarc(-a,-b,r,Math.PI,1.5*Math.PI);s.absarc(a,-b,r,1.5*Math.PI,2*Math.PI);const g=new THREE.ExtrudeGeometry(s,{depth:Math.max(.001,h-2*q),bevelThickness:q,bevelSize:q*.8,bevelOffset:-q*.8,bevelSegments:4,curveSegments:8});g.translate(0,0,-(h-2*q)/2);g.rotateX(-Math.PI/2);return mesh(g,m)};
const post=(x,y0,y1,z,m=GRIS,e=.05)=>mesh(new THREE.BoxGeometry(e,y1-y0,e),m,x,(y0+y1)/2,z);
const axe=o=>{const g=new THREE.Group();g.add(o);return g}; // garde l'orientation propre d'un cylindre dans un groupe qu'on peut tourner
const OBJ={
  halteres(){const g=new THREE.Group(),L=[];for(const s of'LR'){const h=new THREE.Group();h.add(cyl(.014,.16,ACIER));for(const q of[-1,1]){const d=tour([[0,-.04],[.052,-.04],[.062,-.03],[.062,.03],[.052,.04],[0,.04]],NOIR,40);d.rotation.z=Math.PI/2;d.position.x=q*.108;h.add(d)}g.add(h);L.push([s,h])}
    g.userData.maj=p=>{for(const[s,h]of L){h.position.copy(p['main'+s]);h.quaternion.setFromUnitVectors(V(1,0,0),p.r[s].ax.clone().applyQuaternion(p['qm'+s]))}};return g},
  // assise ou banc : y = dessus, inc = inclinaison du dossier en degrés, dos = longueur du dossier
  banc(o){const g=new THREE.Group(),y=o.y,w=o.w||.28,l=o.l,z=o.z||0,a=bloc(w,.07,l,COUS);a.position.set(0,y-.035,z);g.add(a);
    if(o.dos){const d=bloc(w,.07,o.dos,COUS),i=o.inc*D2R,c=o.dz??z-l/2;d.rotation.x=i;d.position.set(0,y-.035+Math.sin(i)*o.dos/2+(o.dy||0),c-Math.cos(i)*o.dos/2);g.add(d);const b=tige(.02,GRIS);b.relie(V(0,y-.05+Math.sin(i)*o.dos*.6,c-Math.cos(i)*o.dos*.6-.04),V(0,.05,c-Math.cos(i)*o.dos*.6-.02));g.add(b)}
    for(const q of o.pieds||[z-l/2+.12,z+l/2-.12]){g.add(o.trans?mesh(new THREE.BoxGeometry(w*.8,.035,.05),GRIS,0,.018,q):mesh(new THREE.BoxGeometry(Math.max(w,.4),.035,.05),GRIS,0,.018,q),post(0,.03,y-.07,q))}return g},
  // poulie : de = point de sortie du câble, prise = barre, courte, v ou corde
  poulie(o){const g=new THREE.Group(),A=V(...o.de),zc=o.col,H=o.haut||Math.max(2.25,A.y+.1),MT=NOIR.clone();MT.transparent=true;g.userData.mat=MT;g.add(post(0,0,H,zc,MT,.08),mesh(new THREE.BoxGeometry(.6,.03,.4),NOIR,0,.015,zc));
    const bras=tige(.022,MT);bras.relie(V(0,A.y+.03,zc),V(0,A.y+.03,A.z));g.add(bras);const r=cyl(.045,.025,GRIS);r.position.copy(A).add(V(0,0,0));g.add(r);
    const c=tige(.004,NOIR,8);g.add(c);let b=null,l=[];if(o.prise==='barre'){b=axe(cyl(.014,1.15,ACIER))}else if(o.prise==='courte')b=axe(cyl(.014,.5,ACIER));if(b)g.add(b);
    for(let i=0;i<2;i++){const t=tige(o.prise==='corde'?.011:.007,o.prise==='corde'?BLANC:ACIER);if(!b){g.add(t);l.push(t)}}const pg=[];if(o.prise==='v')for(let i=0;i<2;i++){const t=axe(cyl(.014,.13,ACIER));g.add(t);pg.push(t)}
    g.userData.maj=p=>{const a=p.mainL,q=p.mainR,m=a.clone().add(q).multiplyScalar(.5);if(b){b.position.copy(m);b.quaternion.setFromUnitVectors(V(1,0,0),a.clone().sub(q).normalize());c.relie(A,m)}else{const d=A.clone().sub(m).normalize(),n=m.clone().addScaledVector(d,o.prise==='corde'?Math.sqrt(Math.max(.01,.13-a.distanceTo(q)**2/4)):.13);c.relie(A,n);l[0].relie(a.clone().addScaledVector(d,.0),n);l[1].relie(q,n);pg.forEach((t,i)=>{const s='LR'[i];t.position.copy(p['main'+s]);t.quaternion.setFromUnitVectors(V(1,0,0),p.r[s].ax.clone().applyQuaternion(p['qm'+s]))})}};return g},
  // bras de machine : rouleau sur la cheville, axe au genou. sens 1 = devant le tibia, -1 = derrière
  levier(o){const g=new THREE.Group(),r=cyl(.045,.42,COUS),b=[tige(.016,GRIS),tige(.016,GRIS)],a=[cyl(.04,.03,NOIR),cyl(.04,.03,NOIR)];g.add(r,...b,...a);
    g.userData.maj=p=>{const m=(k)=>p.p[k+'.L'].clone().add(p.p[k+'.R']).multiplyScalar(.5),K=m('lowerleg01'),F=m('foot'),d=F.clone().sub(K).normalize(),n=V(0,-d.z,d.y).multiplyScalar(-o.sens);const c=K.clone().lerp(F,.86).addScaledVector(n,o.e||.095);r.position.copy(c);[1,-1].forEach((s,i)=>{const x=V(s*.235,0,0);a[i].position.copy(K).add(x);b[i].relie(K.clone().add(x),c.clone().add(x));});};return g},
  // presse : plateau qui suit les pieds sur des rails inclinés
  presse(o){const g=new THREE.Group(),i=o.inc*D2R,d=V(0,Math.sin(i),Math.cos(i)),pl=new THREE.Group();pl.add(bloc(.62,.04,.52,NOIR));for(const s of[-1,1]){const q=tour([[.03,-.03],[.19,-.03],[.2,-.02],[.2,.02],[.19,.03],[.03,.03]],NOIR);q.rotation.z=Math.PI/2;q.position.set(s*.42,.12,0);pl.add(q);const x=cyl(.02,.2,ACIER);x.position.set(s*.38,.12,0);pl.add(x)}pl.quaternion.setFromUnitVectors(V(0,1,0),d);g.add(pl);
    for(const s of[-1,1]){const t=tige(.022,GRIS);t.relie(V(s*.36,o.r0[0],o.r0[1]),V(s*.36,o.r0[0],o.r0[1]).addScaledVector(d,.95));g.add(t);const e=V(s*.36,o.r0[0],o.r0[1]).addScaledVector(d,.93);g.add(post(s*.36,0,e.y,e.z),post(s*.36,0,o.r0[0]+.02,o.r0[1]),mesh(new THREE.BoxGeometry(.05,.03,e.z-o.r0[1]+.1),GRIS,s*.36,.015,(e.z+o.r0[1])/2));const c=tige(.018,NOIR);c.relie(V(s*.3,0,0),V(s*.36,-.1,0));pl.add(c)}
    g.userData.maj=p=>{const b=p.p['toe1-1.L'].clone().add(p.p['toe1-1.R']).multiplyScalar(.5).add(p.p['foot.L'].clone().add(p.p['foot.R']).multiplyScalar(.5)).multiplyScalar(.5);b.x=0;const s=b.clone().sub(p.p['foot.L']).dot(d);pl.position.copy(b).addScaledVector(d,.075)};return g},
  // plaque pour les pieds, inclinée
  plaque(o){const g=new THREE.Group(),m=bloc(o.w||.5,.03,.34,NOIR,.02);m.position.set(0,o.y,o.z);m.rotation.x=o.inc*D2R;g.add(m,post(0,0,o.y,o.z+.04,GRIS));return g},
  marche(o){const m=bloc(o.w||.6,o.y,o.l,NOIR,.02);m.position.set(0,o.y/2,o.z);return m},
  // appuis d'épaules des mollets debout
  epaulieres(o){const g=new THREE.Group(),L=[],MT=NOIR.clone();MT.transparent=true;g.userData.mat=MT;g.add(post(0,0,1.95,o.z,MT,.08),mesh(new THREE.BoxGeometry(.6,.03,.4),NOIR,0,.015,o.z));const x=tige(.02,GRIS);g.add(x);for(const s of[1,-1]){const c=bloc(.11,.07,.26,COUS),b=tige(.018,GRIS);g.add(c,b);L.push([s,c,b])}
    g.userData.maj=p=>{const y=(p.p['upperarm01.L'].y+p.p['upperarm01.R'].y)/2+.115,z=p.p['upperarm01.L'].z;for(const[s,c,b]of L){c.position.set(s*.165,y,z+.01);b.relie(V(s*.165,y+.02,z+.1),V(s*.165,y+.02,o.z-.1))}x.relie(V(-.18,y+.02,o.z-.1),V(.18,y+.02,o.z-.1))};return g},
  // coussin posé sur les cuisses ; fixe:1 le laisse à sa place
  cale(o){const g=new THREE.Group(),r=cyl(.05,.46,COUS),b=tige(.018,GRIS);g.add(r,b);let P=null;g.userData.maj=p=>{if(!P||!o.fixe)P=p.p['lowerleg01.L'].clone().lerp(p.p['upperleg01.L'],o.t??.2).setX(0).add(V(0,o.e??.125,0));r.position.copy(P);b.relie(V(.0,P.y,P.z),V(0,o.b?.[0]??.1,o.b?.[1]??P.z+.25))};return g},
  poignees(o){const g=new THREE.Group();for(const s of[-1,1]){const c=cyl(.014,.13,ACIER,'z');c.position.set(s*o.x,o.y,o.z);g.add(c,tige(.012,GRIS).relie(V(s*o.x,o.y,o.z+(o.d||.06)),V(s*(o.bx??o.x*.6),o.by??o.y-.08,o.z+(o.d||.06))))}return g},
  paralleles(o){const g=new THREE.Group();for(const s of[-1,1]){const c=cyl(.018,.95,ACIER,'z');c.position.set(s*o.x,o.y,.05);g.add(c);for(const z of[-.36,.46]){g.add(post(s*o.x,0,o.y,z,NOIR,.05))}g.add(mesh(new THREE.BoxGeometry(.07,.03,1.05),NOIR,s*o.x,.015,.05))}return g},

  barre(o={}){const g=new THREE.Group(),RD=o.r||.225;if(o.mousse){const q=cyl(.045,.4,COUS);g.add(q)}g.add(cyl(.014,1.32,ACIER));for(const s of[-1,1]){const c=cyl(.025,.4,ACIER);c.position.x=s*.86;g.add(c);const col=cyl(.036,.03,ACIER);col.position.x=s*.665;g.add(col);
    const VERRE=NOIR.clone(),B2=BLANC.clone();VERRE.transparent=B2.transparent=true;g.userData['m'+s]=[VERRE,B2];for(const[x,r,w,m]of[[.715,RD,.062,VERRE],[.775,RD,.05,VERRE]]){const p=tour([[.025,-w/2],[.08,-w/2],[.085,-w/2+.012],[r-.035,-w/2+.012],[r-.03,-w/2],[r-.006,-w/2],[r,-w/2+.008],[r,w/2-.008],[r-.006,w/2],[r-.03,w/2],[r-.035,w/2-.012],[.085,w/2-.012],[.08,w/2],[.025,w/2]],m);p.rotation.z=Math.PI/2;p.position.x=s*x;g.add(p);if(x>.75)for(const[R1,w1]of[[RD*.667,.012],[RD*.467,.004]]){const t=mesh(new THREE.TorusGeometry(R1,w1/2,8,72),B2,s*(x+w/2-.013),0,0);t.rotation.y=Math.PI/2;t.castShadow=false;g.add(t)}}}return g},
  fixe(){const g=new THREE.Group();const b=cyl(.015,2.3,ACIER);b.position.y=2.42;g.add(b);for(const s of[-1,1]){const p=mesh(new THREE.BoxGeometry(.06,2.5,.06),NOIR,s*1.15,1.25,0);g.add(p,mesh(new THREE.BoxGeometry(.08,.03,.7),NOIR,s*1.15,.015,0))}return g},
  ballon(){ // volley : panneaux bleus, blancs et noirs
    const r=.105,g=new THREE.SphereGeometry(r,48,32),m=M('#f4f6fc',.55);m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>','#include <begin_vertex>\nvO=normalize(position);');
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vO;').replace('#include <color_fragment>',`vec3 a=abs(vO);float u;float k;if(a.x>a.y&&a.x>a.z){u=vO.y/a.x;k=0.;}else if(a.y>a.z){u=vO.z/a.y;k=1.;}else{u=vO.x/a.z;k=2.;}
      float e=max(a.x,max(a.y,a.z));float s2=a.x+a.y+a.z-e-min(a.x,min(a.y,a.z));float seam=min(abs(abs(u)-.34),abs(e-s2)*1.2);
      vec3 c1=vec3(.96,.96,.95),c2=vec3(.80,.82,.86);diffuseColor.rgb=abs(u)<.34?c2:c1;diffuseColor.rgb*=.62+.38*smoothstep(.0,.03,seam);`)};
    const G=new THREE.Group();G.add(mesh(g,m));return G},
  medball(){const g=new THREE.Group(),b=mesh(new THREE.SphereGeometry(.165,48,32),NOIR);g.add(b);for(const r of[0,Math.PI/2]){const t=mesh(new THREE.TorusGeometry(.1655,.003,8,64),BLANC);t.rotation.y=r;g.add(t)}return g},
  filet(){const g=new THREE.Group(),y0=1.43,y1=2.43,w=5,z=0;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.strokeStyle='#ffffff';x.lineWidth=7;x.strokeRect(0,0,64,64);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(w/.1,(y1-y0)/.1);t.anisotropy=8;
    const f=mesh(new THREE.PlaneGeometry(w,y1-y0),FIL=new THREE.MeshStandardMaterial({color:PAL.filet,map:t,transparent:true,side:2,alphaTest:.05,roughness:.9}),0,(y0+y1)/2,z);f.castShadow=false;g.add(f,mesh(new THREE.BoxGeometry(w,.07,.012),BLANC,0,y1,z),mesh(new THREE.BoxGeometry(w,.05,.01),BLANC,0,y0,z));return g},
  tapis(o){return mesh(new THREE.BoxGeometry(o.w,.012,o.l),TAPIS,o.x||0,.006,o.z||0)},
  coussin(o){const g=new THREE.Group();g.add(mesh(new THREE.BoxGeometry(.62,.05,.34),COUS,0,.025,o.z));return g},
  rouleaux(o){const g=new THREE.Group();const r=cyl(.05,.62,COUS);r.position.set(0,o.y,o.z);g.add(r);for(const s of[-1,1])g.add(mesh(new THREE.BoxGeometry(.03,o.y,.05),GRIS,s*.33,o.y/2,o.z),mesh(new THREE.BoxGeometry(.05,.03,1),GRIS,s*.33,.015,o.z+.38));return g},
  cible(o){const Y=o.y;const g=new THREE.Group();g.add(mesh(new THREE.BoxGeometry(.09,Y+.35,.09),NOIR,0,(Y+.35)/2,o.z+.09));const d=cyl(.2,.02,BLANC,'z');d.position.set(0,Y,o.z+.02);const e=cyl(.11,.024,BLEU,'z');e.position.set(0,Y,o.z+.02);g.add(d,e);return g},
  sac(o){const g=new THREE.Group();const s=tour([[0,-.6],[.13,-.6],[.165,-.57],[.17,-.5],[.17,.5],[.165,.57],[.13,.6],[0,.6]],NOIR);g.add(s);for(const y of[-.3,.3]){const b=mesh(new THREE.TorusGeometry(.17,.007,8,48),BLANC,0,y,0);b.rotation.x=Math.PI/2;g.add(b)}for(let a=0;a<4;a++){const t=a*Math.PI/2+.4,A=V(Math.cos(t)*.13,.6,Math.sin(t)*.13),B=V(0,1.0,0),c=cyl(.005,A.distanceTo(B),ACIER,'y',8);c.position.copy(A).add(B).multiplyScalar(.5);c.quaternion.setFromUnitVectors(V(0,1,0),B.clone().sub(A).normalize());g.add(c)}const c=cyl(.012,1.2,ACIER,'y',12);c.position.y=1.6;g.add(c);g.position.set(...o.p);return g},
  piste(){const g=new THREE.Group();for(let i=-6;i<=7;i++)for(const s of[-1,1]){const m=mesh(new THREE.PlaneGeometry(.05,.8),new THREE.MeshBasicMaterial({color:PAL.filet,transparent:true,opacity:.75*Math.max(0,1-Math.abs(i)/5)}),s*.5,.003,i*1.6);m.rotation.x=-Math.PI/2;m.castShadow=m.receiveShadow=false;g.add(m)}return g},
};
function studio(canvas){
  const R=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});R.outputColorSpace=THREE.SRGBColorSpace;R.toneMapping=THREE.NeutralToneMapping;R.toneMappingExposure=1;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;
  const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(28,1,.1,60);
  { // lumière de studio : une grande boîte douce au-dessus, deux panneaux larges
    const e=new THREE.Scene();e.background=new THREE.Color('#b9bcc4');const p=(i,w,h,x,y,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(1,1,1).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,1,0);e.add(m)};
    p(4.2,9,9,0,8,1);p(2.2,6,7,8,3,3);p(1.6,6,7,-8,3,0);p(.35,24,24,0,-5,0);
    const g=new THREE.PMREMGenerator(R);S.environment=g.fromScene(e,.08).texture}
  const key=new THREE.DirectionalLight('#fff',1.75);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.radius=9;key.shadow.bias=-.0005;key.shadow.normalBias=.06;const sc=key.shadow.camera;sc.left=sc.bottom=-2.6;sc.right=sc.top=2.6;sc.near=.5;sc.far=14;
  const rim=new THREE.DirectionalLight('#fff',.7);S.add(key,key.target,rim,rim.target,new THREE.HemisphereLight('#fff','#c9c6c2',.35));
  const sol=new THREE.Mesh(new THREE.CircleGeometry(9,64),new THREE.ShadowMaterial({color:'#000',opacity:.3}));sol.rotation.x=-Math.PI/2;sol.receiveShadow=true;S.add(sol);
  const persos={},st={R,S,cam,key,sol,ex:null};
  const perso=s=>{if(!persos[s]){persos[s]=new Perso(s);S.add(persos[s].mesh)}return persos[s]};
  st.ambiance=n=>{PAL=AMBIANCES[n];teinte();for(const k in persos)persos[k].couleurs();if(FIL)FIL.color.set(PAL.filet);sol.material.opacity=PAL.ombre;sol.material.color.set(PAL.sol);S.environmentIntensity=.62*PAL.env;key.intensity=1.75*PAL.env;if(st.ex){const e=st.ex;st.charge(e)}};
  st.charge=e=>{if(st.g){S.remove(st.g);st.g.traverse(o=>o.geometry?.dispose())}for(const k in persos)persos[k].mesh.visible=false;st.ex=e;const p=st.pr=perso(e.sexe);p.mesh.visible=true;p.muscles(e.fort,e.aide);p.couleurs();st.p2=null;if(e.duo){const q=st.p2=perso(e.duo.sexe||(e.sexe==='m'?'f':'m'));q.mesh.visible=true;q.muscles([],[]);q.couleurs();e.duo.pi??=piste(e.duo.k,e.boucle)}
    e.pi??=piste(e.k,e.boucle);st.g=new THREE.Group();st.o={};for(const[k,o]of Object.entries(e.objets||{})){const x=OBJ[k](o===1?{}:o);if(x){st.o[k]=x;st.g.add(x)}}S.add(st.g)};
  st.ambiance('clair');
  const lk=V();
  st.image=(t,az,el,zoom=1)=>{const e=st.ex,o=e.pi.at(t),p=st.pr;if(e.pre)e.pre(o,t);const err=p.pose(o);st.err=err;const o2=e.duo?e.duo.pi.at(t):null;if(o2){e.duo.pre?.(o2,t,p);const q=st.p2.pose(o2);for(const k in q)err['duo_'+k]=q[k]}
    if(st.o.barre){const a=p.mainL,b=p.mainR;st.o.barre.position.copy(a).add(b).multiplyScalar(.5);const d=a.clone().sub(b).normalize();st.o.barre.quaternion.setFromUnitVectors(V(1,0,0),d)}
    for(const k of['ballon','medball'])if(st.o[k]){st.o[k].position.set(o.B[0],o.B[1],o.B[2]);st.o[k].rotation.set(o.B[3],0,0)}
    for(const k in st.o)st.o[k].userData.maj?.(p,o,((az??e.cam.az)%360+540)%360-180,st.p2,o2);
    if(st.o.sac)st.o.sac.rotation.x=o.B[0]*D2R;
    if(st.o.piste)st.o.piste.position.z=-((t*(e.vit||0))%1.6);const c=e.cam,suivi=c.suit?o.p.map((v,i)=>(v-c.suit[i])*(c.fs?.[i]??1)):[0,0,0];lk.set(c.c[0]+suivi[0],c.c[1]+suivi[1],c.c[2]+suivi[2]);
    const a=(az??c.az)*D2R,b=(el??c.el)*D2R,asp=cam.aspect,half=Math.tan(cam.fov*D2R/2),dist=Math.max(c.h/2/half,c.l/2/(half*asp))*zoom;
    cam.position.set(lk.x+Math.sin(a)*Math.cos(b)*dist,Math.max(.12,lk.y+Math.sin(b)*dist),lk.z+Math.cos(a)*Math.cos(b)*dist);cam.lookAt(lk);
    key.position.set(lk.x+Math.sin(a+.6)*2.9,6.2,lk.z+Math.cos(a+.6)*2.9);key.target.position.set(lk.x,.8,lk.z);rim.position.set(lk.x-Math.sin(a+.5)*4,3.4,lk.z-Math.cos(a+.5)*4);rim.target.position.copy(lk);rim.target.updateMatrixWorld();
    // ce qui cacherait le geste s'efface : disque de profil, sac et mât de face
    const an=((a/D2R)%360+540)%360-180;if(st.o.barre)for(const s of[1,-1]){const v=1-.84*(1-ss(16,38,Math.abs(an-90*s)));for(const m of st.o.barre.userData['m'+s]){m.opacity=v;m.depthWrite=v>.99}}
    for(const k of['poulie','epaulieres'])if(st.o[k]){const m=st.o[k].userData.mat,v=.12+.88*ss(12,34,Math.abs(an));m.opacity=v;m.depthWrite=v>.99}
    for(const k of['sac','cible'])if(st.o[k])st.o[k].visible=Math.abs(an)>(k==='sac'?34:14);R.render(S,cam);return o};
  st.taille=(w,h,d=1,haut=0)=>{R.setPixelRatio(d);R.setSize(w,h,false);cam.aspect=w/h;if(haut)cam.setViewOffset(w,h,0,haut,w,h);else cam.clearViewOffset();cam.updateProjectionMatrix()};
  return st;
}
