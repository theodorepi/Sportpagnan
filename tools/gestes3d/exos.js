// ---------- Outils pour décrire les gestes ----------
const DIM={m:{L1:.448,L2:.466,by:-.0868,bz:.146,to:.464,hx:.109},f:{L1:.397,L2:.44,by:-.0818,bz:.127,to:.449,hx:.093}};
const s_=a=>Math.sin(a*D2R),c_=a=>Math.cos(a*D2R);
// point exprimé dans le repère du buste (x côté, y le long du dos, z devant)
const loc=(p,a,v)=>[p[0]+v[0],p[1]+v[1]*c_(a)-v[2]*s_(a),p[2]+v[1]*s_(a)+v[2]*c_(a)];
// jambe libre : angle de cuisse vers l'avant, flexion du genou, extension de cheville
const jambe=(D,p,x,a,k,pf=0,y=0)=>{const b=a-k,pi=-b+pf,ay=p[1]-D.L1*c_(a)-D.L2*c_(b),az=p[2]+D.L1*s_(a)+D.L2*s_(b);return[x,ay+D.by*c_(pi)-D.bz*s_(pi),az+D.by*s_(pi)+D.bz*c_(pi),pi,y,0]};
const FD=[1,-1,0,0]; // pouces vers l'intérieur
const EX=[];
{ // ÉPAULÉ DEBOUT
  const f=[.14,0,.145,0,12,0],k=[.25,0,1],x=.34,t=[-1,0,0];
  EX.push({id:'epaule-debout',debut:2.35,nom:'Épaulé debout',famille:'Muscu',sexe:'m',objets:{barre:1},lent:0.4,
  fort:['quadriceps','fessiers','trapèzes'],aide:['ischios','lombaires','mollets','épaules','avant-bras'],cam:{c:[0,.92,0],h:2.15,l:2.1,az:47,el:9},
  cle:'La barre reste près du corps. Les bras ne tirent qu’après l’extension complète des jambes.',
  etapes:[[0,'Départ','Dos plat, épaules au-dessus de la barre, bras tendus.',0],[1.0,'Premier tirage','Pousse le sol. Le buste garde la même inclinaison.',1.15],[1.5,'Extension','Chevilles, genoux et hanches s’ouvrent d’un coup, bras encore tendus.',1.62],[2.0,'Réception','Coudes hauts devant, barre posée sur les épaules.',2.35],[2.9,'Redressement','Remonte debout en gardant les coudes hauts.',3.4]],
  k:[[0,{p:[0,.625,-.225],pr:[53],hd:[-30],f,k,h:[x,.225,.135],t,e:[1,0,-.4],c:1}],[.5,{}],
   [1.15,{p:[0,.895,-.195],pr:[47],hd:[-26],h:[x,.53,.14]}],
   [1.42,{p:[0,.89,-.05],pr:[17],hd:[-8],h:[x,.70,.185]}],
   [1.62,{p:[0,1.06,.01],pr:[-5],hd:[-2],f:[.14,0,.145,30,12,0],e:[.3,-.1,-.05],h:[x,.935,.18],g:[8,0]}],
   [1.78,{p:[0,1.02,.0],pr:[-2],f:[.15,.0,.145,20,14,0],h:[x,1.17,.195],e:[.25,-.08,.02],g:[14,2],w:[0,0,0,-.9,.4]}],
   [1.86,{p:[0,.965,-.02],pr:[2],f:[.16,0,.145,10,15,0],h:[x,1.285,.21],e:[.27,0,-.03],w:[0,1,0,-0.5,0.85],g:[10,4]}],
   [1.92,{p:[0,.915,-.045],pr:[5],f:[.168,0,.145,3,16,0],h:[x,1.33,.21],e:[.23,-.12,-.07],w:[0,1,0,0.1,1],g:[6,6],c:.9}],
   [1.98,{p:[0,.87,-.065],pr:[8],f:[.17,0,.145,0,16,0],h:[x,1.345,.175],e:[.17,-.22,-.02],w:[0,1,0,0.7,0.7],g:[5,8],c:.8}],
   [2.04,{p:[0,.835,-.082],pr:[10],h:[x,1.335,.135],e:[.14,-.19,.13],w:[0,1,0,0.9,0.3],g:[6,11],c:.7}],
   [2.11,{p:[0,.80,-.10],pr:[11],h:[x+.005,1.305,.105],e:[.06,-.08,.25],w:[0,1,0,0.9,-0.05],g:[7,13],c:.62}],
   [2.18,{p:[0,.782,-.110],pr:[12],hd:[-6],h:[x+.01,1.28,.10],e:[.03,-.03,.27],w:[0,1,0,0.9,-0.1],g:[8,14],c:.6}],
   [2.35,{p:[0,.775,-.115],pr:[13],h:[x+.01,1.27,.095]}],[2.6,{}],
   [3.3,{p:[0,.998,0],pr:[2],hd:[0],h:[x+.01,1.5,.108]}],[4.0,{}],
   [4.17,{h:[x+.005,1.515,.108],e:[.06,-.08,.25],w:[0,1,0,0.9,-0.05],g:[7,13],c:.62}],
   [4.31,{h:[x,1.51,.13],e:[.14,-.19,.13],w:[0,1,0,0.9,0.3],g:[5,9],c:.7}],
   [4.44,{h:[x,1.475,.185],e:[.17,-.22,-.02],w:[0,1,0,0.7,0.7],g:[4,6],c:.8}],
   [4.57,{p:[0,.99,-.005],pr:[3],h:[x,1.38,.235],e:[.23,-.12,-.07],w:[0,1,0,0.1,1],g:[3,3],c:.9}],
   [4.70,{p:[0,.98,-.01],pr:[4],h:[x,1.27,.235],e:[.27,0,-.03],w:[0,1,0,-0.5,0.85],g:[2,1],c:1}],
   [4.86,{p:[0,.965,-.025],pr:[7],h:[x,1.08,.205],e:[.25,-.08,.02],w:[0,0,0,-.9,.4],g:[0,0]}],
   [5.2,{p:[0,.945,-.07],pr:[17],h:[x,.75,.18],e:[.3,-.1,-.05],w:[0]}],
   [5.8,{p:[0,.895,-.195],pr:[47],hd:[-26],h:[x,.53,.125]}],
   [6.6,{p:[0,.625,-.225],pr:[53],hd:[-30],f,h:[x,.225,.135]}],[7.0,{}]]});
}
{ // SQUAT
  const f=[.2,0,.147,0,20,0],k=[.42,0,1],B=(p,a)=>{const v=loc(p,a,[.37,.49,-.085]);return v},P0=[0,.908,.003],P1=[0,.375,-.185];
  EX.push({id:'back-squat',debut:2,nom:'Squat barre',famille:'Muscu',sexe:'f',objets:{barre:1},lent:0.5,fort:['quadriceps','fessiers'],aide:['ischios','lombaires','abdos'],cam:{c:[0,.86,0],h:2.05,l:2.1,az:52,el:9},
  cle:'Le milieu du pied porte la charge. Les genoux suivent la direction des orteils.',
  etapes:[[0,'Départ','Barre sur le haut du dos, abdos serrés.',0],[.7,'Descente','Hanches et genoux plient ensemble, talons au sol.',1.35],[2.0,'Bas','Le pli de hanche passe sous le haut du genou.',2.1],[2.5,'Remontée','Pousse le sol, le buste monte avec les hanches.',3.0]],
  k:[[0,{p:P0,pr:[4],f,k,h:B(P0,4),t:[-1,0,0],e:[.35,-1,-.45],c:1,w:[-25],hd:[-2]}],[.5,{}],[2.0,{p:P1,pr:[37],h:B(P1,37),e:[.35,-1,-.1],hd:[-26]}],[2.35,{}],[3.7,{p:P0,pr:[4],h:B(P0,4),e:[.35,-1,-.45],hd:[-2]}],[4.2,{}]]});
}
{ // MUSCLE-UP
  const D=DIM.m,x=.27,h=[x,2.42,0],t=[-1,0,0],K=(p,a,th,kn,o)=>({p,pr:[a],f:jambe(D,p,.1,th,kn,42),k:[.05,0,1],h,t,c:1,...o});
  EX.push({id:'muscle-up-barre',debut:2.17,nom:'Muscle-up à la barre',famille:'Calisthénie',sexe:'m',objets:{fixe:1},lent:0.5,fort:['dorsaux','pectoraux','triceps'],aide:['biceps','avant-bras','abdos','épaules'],cam:{c:[0,1.42,-.05],h:2.75,l:2.0,az:56,el:2,suit:[0,1.245,0],fs:[0,.62,0]},
  cle:'Tire la barre vers le bas des côtes, puis bascule vite les épaules par-dessus.',
  etapes:[[0,'Suspension','Bras tendus, corps gainé.',0],[.75,'Élan','Petit balancier : corps creusé, puis jambes devant.',1.0],[1.45,'Tirage haut','Tire fort, buste légèrement en arrière.',1.7],[2.05,'Bascule','Épaules au-dessus de la barre, coudes derrière.',2.17],[2.5,'Poussée','Tends les bras jusqu’au soutien.',3.2]],
  k:[[0,K([0,1.245,-.005],0,3,2,{e:[1,-.3,.5]})],[.35,K([0,1.245,-.005],0,3,2,{})],
   [.85,K([0,1.255,.10],10,-16,14,{sp:[-14]})],
   [1.3,K([0,1.30,-.03],-20,24,4,{sp:[10],hd:[8]})],
   [1.65,K([0,1.66,-.13],-24,30,6,{sp:[8],e:[.8,-1,.1]})],
   [1.95,K([0,2.0,-.30],-4,24,14,{sp:[6],hd:[6],e:[.55,-.6,-.8]})],
   [2.17,K([0,2.19,-.39],32,10,18,{sp:[14],hd:[0],e:[.3,.45,-1],w:[-20,.5,0,-.4,1]})],
   [2.45,K([0,2.28,-.35],30,2,10,{sp:[10],e:[.25,.3,-1],w:[0,1,0,-.35,1]})],
   [3.15,K([0,2.55,-.17],12,2,3,{sp:[2],hd:[-6],e:[.5,.1,-1]})],[3.9,K([0,2.55,-.17],12,2,3,{})],
   [4.5,K([0,2.28,-.35],30,2,10,{sp:[10],e:[.25,.3,-1]})],
   [4.8,K([0,2.17,-.33],30,10,18,{sp:[14],e:[.3,.45,-1],w:[-20,.5,0,-.4,1]})],
   [5.1,K([0,1.95,-.30],-4,20,12,{sp:[6],e:[.55,-.6,-.8],w:[0,0,0,0,1]})],
   [5.5,K([0,1.62,-.13],-14,16,6,{e:[.8,-1,.1]})],
   [6.2,K([0,1.245,-.005],0,3,2,{sp:[0],hd:[0],e:[1,-.3,.5]})],[6.6,K([0,1.245,-.005],0,3,2,{})]]});
}
{ // ATTAQUE VOLLEY
  const D=DIM.m,L=(p,a,k,pf,y)=>jambe(D,p,p[0]+.13,a,k,pf,y),R=(p,a,k,pf,y)=>jambe(D,p,p[0]-.13,a,k,pf,y);
  const A=[0,1.49,-.86],C=[0,1.585,-.72],F=[0,1.45,-.6],W=[0,1.32,-.96];
  EX.push({id:'attaque',fondu:1,debut:1.5,nom:'Attaque avec élan',famille:'Volley',sexe:'m',objets:{filet:1,ballon:1},lent:0.3,fort:['quadriceps','fessiers','mollets','épaules'],aide:['pectoraux','dorsaux','abdos','obliques','triceps'],cam:{c:[0,1.55,-1.0],h:3.5,l:2.8,az:118,el:5,suit:[0,1,-1.0],fs:[0,.12,.62]},
  cle:'Les deux derniers appuis sont rapides. Frappe bras tendu, devant l’épaule.',
  etapes:[[0,'Élan','Départ calme, puis accélère. Ici, un droitier.',0.42],[.72,'Appel','Grand pas droit, puis le gauche se pose devant. Bras loin derrière.',0.96],[1.2,'Impulsion','Les deux bras montent avec les jambes.',1.31],[1.42,'Armé','Coude droit haut et reculé, main gauche vers le ballon.',1.5],[1.6,'Frappe','Le buste tourne, le bras se tend, main ouverte.',1.65],[1.9,'Réception','Deux pieds, genoux souples.',2.2]],
  k:[[0,{p:[0,.955,-3.05],pr:[10,-4],hd:[-6],fL:[.13,0,-3.15,8,0,0],fR:[-.12,0,-2.9,0,-6,0],k:[.1,0,1],hL:[.3,.95,-2.85],hR:[-.3,.95,-2.85],e:[.4,-.2,-1],t:[-.3,.4,.6],c:.3,B:[2.6,1.9,-.3]}],
   [.22,{p:[0,.925,-2.8],fL:[.12,.1,-2.6,-8,0,0],fR:[-.12,0,-2.9,18,-6,0],hL:[.3,.95,-2.7],hR:[-.3,1.05,-2.45]}],
   [.42,{p:[0,.9,-2.42],pr:[14,-6],fL:[.12,0,-2.2,0,-2,0],fR:[-.12,.02,-2.85,48,-8,0],hL:[.3,.95,-2.4],hR:[-.32,1.0,-2.3],B:[2.1,2.75,-.32]}],
   [.62,{p:[0,.88,-1.96],pr:[10,-14],fL:[.12,0,-2.2,34,-4,0],fR:[-.15,.13,-1.5,-12,-20,0],hL:[.36,.95,-2.24],hR:[-.36,.95,-2.3],e:[.3,.1,-1]}],
   [.8,{p:[0,.8,-1.6],pr:[13,-24],fL:[.14,.12,-1.65,40,-20,0],fR:[-.17,0,-1.22,-16,-38,0],hL:[.38,1.06,-1.98],hR:[-.42,1.02,-2.0],B:[1.45,3.45,-.36]}],
   [.96,{p:[0,.69,-1.3],pr:[31,-34],hd:[-26],fL:[.17,0,-.92,0,-42,0],fR:[-.17,0,-1.2,0,-40,0],k:[.2,0,1],kL:[-.1,0,1],kR:[-.7,0,1],t:[-1,.1,.3],hL:[.30,.95,-1.62],hR:[-.52,.92,-1.6]}],
   [1.08,{p:[0,.69,-1.17],pr:[28,-34],hL:[.3,.62,-1.18],hR:[-.42,.58,-1.2],B:[.95,3.62,-.38]}],
   [1.2,{p:[0,.89,-1.09],pr:[14,-34],hL:[.24,1.32,-.62],hR:[-.44,1.28,-.72],e:[.4,-.9,-.2]}],
   [1.31,{p:[0,1.09,-1.02],pr:[2,-32],hd:[-22],fL:[.15,.0,-.94,54,-40,0],fR:[-.16,.0,-1.16,56,-36,0],hL:[.2,2.02,-.62],hR:[-.36,1.98,-.7],e:[.6,-.6,.1]}],
   [1.4,{p:W,pr:[-3,-34],sp:[-8,-12],hd:[-14,24],fL:L(W,-8,34,40,-30),fR:R(W,-16,46,40,-30),k:[.0,0,1],hL:[.16,2.28,-.55],hR:[-.46,2.02,-.98],eR:[-.7,.3,-.6],tR:[1,.2,0]}],
   [1.5,{p:A,pr:[-7,-36],sp:[-15,-24],hd:[-12,46],fL:L(A,-14,62,40,-30),fR:R(A,-20,74,40,-30),hL:[.08,2.44,-.42],hR:[-.34,2.06,-1.12],eR:[-1,.55,-.75],tR:[1,.2,0],cR:.15,tL:[-.7,.2,0],B:[-.1,3.12,-.40]}],
   [1.585,{p:[0,1.565,-.78],pr:[-1,-14],sp:[-6,-4],hd:[-12,14],fL:L([0,1.565,-.78],2,44,40,-14),fR:R([0,1.565,-.78],-4,54,40,-14),hL:[.2,2.0,-.42],hR:[-.26,2.42,-.86],eR:[-.7,.3,.9],eL:[.6,-.6,-.3]}],
   [1.65,{p:C,pr:[5,8],sp:[8,14,8],hd:[-16,-10],fL:L(C,16,24,40),fR:R(C,8,28,40),hL:[.17,1.72,-.44],hR:[-.17,2.69,-.47],eR:[-.7,.1,.6],tR:[1,.25,0],wR:[8],B:[-.165,2.75,-.335]}],
   [1.67,{B:[-.17,2.745,-.25]}],
   [1.78,{p:F,pr:[12,16],sp:[14,14],hd:[-14,-10],fL:L(F,20,20,38),fR:R(F,12,20,38),hL:[.2,1.45,-.4],hR:[.06,2.1,-.12],eR:[-.9,.25,.1],tR:[.35,1,-.1],B:[-.35,2.45,1.5]}],
   [1.94,{p:[0,1.09,-.5],pr:[10,6],sp:[8,4],hd:[-10],fL:[.16,0,-.3,50,4,0],fR:[-.16,0,-.38,48,-8,0],hL:[.34,1.25,-.25],hR:[-.02,1.35,-.2],eR:[-.9,.15,-.05],tR:[.3,.8,.6],B:[-.7,1.5,4.2]}],
   [2.2,{p:[0,.74,-.56],pr:[27,0],sp:[4,0],hd:[-22],fL:[.17,0,-.3,0,8,0],fR:[-.17,0,-.38,0,-12,0],kL:[.25,0,1],kR:[-.25,0,1],hL:[.36,.9,-.12],hR:[-.34,.88,-.15],B:[-1,.8,6]}],
   [2.8,{p:[0,.96,-.46],pr:[6],sp:[0,0],hd:[-6],hL:[.26,1.3,-.1],hR:[-.26,1.3,-.12],e:[.6,-.6,-.4]}],[3.3,{}]]});
}
{ // FOULÉE
  const D=DIM.f,T=.62,vit=.64/(.25*T);
  const cyc=(tab,u)=>{u=((u%1)+1)%1;const n=tab.length,at=i=>{const q=((i%n)+n)%n;return[tab[q][0]+Math.floor(i/n),tab[q][1]]};let i=n-1;for(let j=0;j<n;j++)if(u>=tab[j][0])i=j;if(u<tab[0][0])i=-1;const[x0,a]=at(i),[x1,b]=at(i+1),[xm,m]=at(i-1),[xp,q]=at(i+2),h=x1-x0,s=(b-a)/h,s0=(a-m)/(x0-xm),s1=(q-b)/(xp-x1),d0=s0*s<=0?0:2*s0*s/(s0+s),d1=s1*s<=0?0:2*s1*s/(s1+s),t=(u-x0)/h,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*a+(t3-2*t2+t)*h*d0+(3*t2-2*t3)*b+(t3-t2)*h*d1};
  const CU=[[0,26],[.12,18],[.25,-20],[.36,-13],[.48,16],[.62,52],[.75,71],[.86,58],[.95,36]],GE=[[0,20],[.12,36],[.25,15],[.36,76],[.48,120],[.62,112],[.75,90],[.86,48],[.95,22]],PF=[[0,8],[.25,28],[.36,26],[.48,4],[.62,-4],[.75,-6],[.95,2]];
  const pas=(p,x,u)=>{u=((u%1)+1)%1;const a=jambe(D,p,x,cyc(CU,u),cyc(GE,u),cyc(PF,u));if(u<=.25){const z=.35-.64*u/.25;const w=u<.02?u/.02:1;return[x,0,z,5+55*Math.pow(u/.25,2.2),0,0]}
    // raccord doux après le décollage et avant la pose
    const s=ss(.25,.36,u),e=ss(.93,1,u),f0=[x,.012+(u-.25)*.9,-.29-(u-.25)*2.2,60,0,0],f1=[x,(1-u)*.5,.35+(1-u)*.25,5-(1-u)*40,0,0];return a.map((v,i)=>{const q=f0[i]*(1-s)+v*s;return q*(1-e)+f1[i]*e})};
  EX.push({id:'foulee',debut:.19,nom:'Foulée rapide',famille:'Course',sexe:'f',objets:{piste:1},boucle:1,vit,lent:0.22,fort:['ischios','fessiers','mollets'],aide:['quadriceps','fléchisseurs','abdos'],cam:{c:[0,.88,0],h:2.05,l:1.7,az:74,el:6},
  cle:'Le pied se pose presque sous le corps. Le genou monte, le talon revient sous la fesse.',
  etapes:[[0,'Pose','Pied gauche sous le corps, sur l’avant du pied.'],[.12*T,'Appui','Bassin haut, le genou droit rattrape le gauche.'],[.25*T,'Poussée','Hanche ouverte, genou droit haut.'],[.36*T,'Suspension','Les jambes se croisent en l’air, buste stable.']],
  k:[[0,{p:[0,.885,0],pr:[7],hd:[-6],c:.45}],[T,{}]],
  pre(o,t){const u=t/T,s=Math.sin(2*Math.PI*(u+.02)),y=.897+.017*Math.cos(4*Math.PI*(u-.37));o.p=[0,y,0];
    const rot=-Math.cos(2*Math.PI*(u-.0)-1.2);/* jambe gauche devant à u≈.8 */const lead=Math.sin(2*Math.PI*(u-.56));
    o.pr=[8,-9*lead,3*Math.cos(2*Math.PI*(u-.12))*-1];o.sp=[2,17*lead,0];o.hd=[-7,-8*lead,0];
    o.fL=pas(o.p,.075,u);o.fR=pas(o.p,-.075,u+.5);o.kL=[.02,0,1];o.kR=[-.02,0,1];
    for(const[S,sg,l]of[['L',1,-lead],['R',-1,lead]]){const a=-16+46*l,c=90-10*l,b=a+c,sh=loc(o.p,8,[sg*.165,.449,.0]);const z0=sh[2]-sg*.165*s_(8*lead)*1;
      o['h'+S]=[sg*(.215-.075*ss(0,1,l)),sh[1]-.255*c_(a)-.29*c_(b),z0+.255*s_(a)+.29*s_(b)];o['e'+S]=[sg*.35,-.3,-1];o['t'+S]=[-sg*.25,.8,.0+.4*-1];o['t'+S]=[-sg*.2,c_(b-90)*1,-s_(b-90)]}
  }});
}
{ // WALL BALL
  const f=[.19,0,.147,0,18,0],k=[.36,0,1],t=[-.1,.75,-.65],b=(y,z)=>({h:[.155,y-.02,z-.02],B:[0,y,z,0,0,0]});
  EX.push({id:'wallball',debut:1.55,nom:'Wall ball',famille:'Hyrox',sexe:'f',objets:{medball:1,cible:{z:.78,y:2.7}},lent:0.5,fort:['quadriceps','fessiers','épaules'],aide:['triceps','abdos','mollets','ischios'],cam:{c:[0,1.45,.2],h:3.15,l:2.1,az:112,el:4},
  cle:'Les jambes lancent le ballon. Les bras ne font que finir le geste.',
  etapes:[[0,'Départ','Ballon contre le haut de la poitrine, coudes dessous.',0],[.4,'Descente','Hanches sous les genoux, buste haut.',0.6],[1.05,'Lancer','Pousse fort dans les jambes, puis tends les bras.',1.5],[1.7,'Réception','Bras hauts, amortis le ballon et redescends avec lui.',2.35]],
  k:[[0,{p:[0,.907,.003],pr:[2],hd:[-12],f,k,...b(1.25,.27),e:[.45,-1,-.1],t,c:.18}],[.15,{}],
   [.9,{p:[0,.375,-.17],pr:[27],hd:[-34],...b(.86,.27)}],[1.0,{p:[0,.378,-.17]}],
   [1.32,{p:[0,.84,-.02],pr:[5],hd:[-30],...b(1.36,.27)}],
   [1.45,{p:[0,.935,.03],pr:[0],hd:[-34],f:[.19,0,.147,24,18,0],h:[.145,1.62,.27],B:[0,1.67,.28]}],
   [1.55,{p:[0,.945,.035],h:[.13,1.89,.28],B:[0,2.02,.32]}],
   [1.63,{h:[.13,1.965,.26],B:[0,2.26,.37]}],[1.75,{p:[0,.93,.02],f:[.19,0,.147,10,18,0],B:[0,2.53,.48]}],[1.92,{p:[0,.905,0],f,h:[.14,1.85,.27],B:[0,2.7,.593]}],
   [2.05,{B:[0,2.61,.52]}],[2.2,{B:[0,2.31,.42]}],[2.33,{p:[0,.907,.003],h:[.15,1.84,.3],B:[0,1.9,.335]}],[2.6,{hd:[-20],...b(1.42,.29)}],[2.85,{pr:[2],hd:[-12],...b(1.25,.27)}]]});
}
{ // DIRECT DU BRAS ARRIÈRE
  const GL=[.1,1.5,.49],GR=[-.1,1.455,.29],gd={p:[0,.895,.07],pr:[7,-36],sp:[7,-6],hd:[-2,38],fL:[.13,0,.42,0,-22,0],fR:[-.17,0,-.26,24,-52,0],kL:[-.15,0,1],kR:[-.7,0,1],hL:GL,hR:GR,eL:[.35,-1,.05],eR:[-.45,-1,-.1],tL:[-.55,.35,-.8],tR:[.35,.35,-.8],cL:1,cR:1};
  EX.push({id:'direct',debut:.85,nom:'Direct du bras arrière',famille:'Boxe',sexe:'m',objets:{sac:{p:[.0,1.22,1.372]}},lent:0.35,fort:['fessiers','obliques','épaules'],aide:['mollets','quadriceps','pectoraux','triceps','dorsaux'],cam:{c:[0,.98,.45],h:2.15,l:2.3,az:-62,el:8},
  cle:'Le coup part du pied arrière : pied, hanche, épaule, puis poing.',
  etapes:[[0,'Garde','Menton rentré, coudes près du corps. Ici, un droitier.',0],[.6,'Pivot','Le talon arrière tourne et la hanche part la première.',0.7],[.8,'Impact','Épaule contre le menton, poing aligné avec l’avant-bras.',0.86],[1.0,'Retour','La main revient par le même chemin.',1.1]],
  k:[[0,gd],[.3,{p:[0,.88,.06]}],[.55,{p:[0,.89,.06],pr:[7,-38]}],
   [.7,{p:[0,.88,.13],pr:[8,-8],sp:[7,-10],hd:[-2,16],fR:[-.17,0,-.25,38,-22,0],kR:[-.35,0,1],hR:[-.1,1.45,.42],hL:[.11,1.5,.47]}],
   [.83,{p:[0,.875,.19],pr:[9,24],sp:[7,22,0],hd:[-2,-42],fR:[-.17,0,-.24,48,2,0],kR:[-.1,0,1],hR:[-.01,1.44,1.12],eR:[-.75,-.7,0],tR:[1,.1,0],hL:[.17,1.42,.47],eL:[.4,-1,0],gR:[4,12]}],
   [.9,{hR:[-.01,1.44,1.13],B:[2]}],
   [1.02,{p:[0,.88,.15],pr:[8,2],sp:[7,4],hd:[-2,-4],fR:[-.17,0,-.25,36,-24,0],kR:[-.4,0,1],hR:[-.07,1.45,.62],tR:[.8,.3,-.5],eR:[-.6,-.9,0],B:[-7]}],
   [1.3,{...gd,B:[-3,0,0,0,0,0]}],[1.6,{B:[2.5]}],[1.9,{p:[0,.88,.06],B:[-1]}],[2.3,{...gd,B:[0]}]]});
}
{ // WORLD'S GREATEST STRETCH
  const fL=[.23,0,.53,0,4,0],fR=[-.1,0,-.775,60,0,0],sol=[0,1,0,0,1];
  const bas={p:[0,.40,.02],pr:[72,0,0],sp:[-4,0,0],hd:[-28,0,0],fL,fR,kL:[.12,.35,1],kR:[0,-1,.35],hR:[-.17,.028,.47],hL:[.05,.028,.47],e:[.6,0,-1],t:[-1,0,.1],w:sol,c:.02};
  EX.push({id:'world-s-greatest-stretch',debut:3.8,nom:'World’s greatest stretch',famille:'Mobilité',sexe:'f',objets:{tapis:{w:.85,l:2.05,z:-.08}},lent:0.5,fort:['fléchisseurs','fessiers'],aide:['ischios','obliques'],titreM:'Zones étirées',cam:{c:[0,.5,-.08],h:1.35,l:1.95,az:52,el:13},
  cle:'La rotation vient du haut du dos. Le bassin reste bas et la jambe arrière tendue.',
  etapes:[[0,'Fente basse','Mains au sol, à l’intérieur du pied avant.',0],[1.0,'Coude au sol','Le coude gauche descend vers la cheville.',1.9],[2.5,'Ouverture','Le bras s’ouvre, le regard suit la main.',3.0],[3.7,'Bras au ciel','Épaules alignées à la verticale, respire.',3.9]],
  k:[[0,bas],[.6,{}],[1.8,{p:[0,.375,.02],pr:[80],sp:[8,-10,0],hd:[-14,0],hL:[.05,.045,.62],eL:[.55,-.75,-.8],tL:[-1,.1,.1],eR:[-1,.25,-.7]}],[2.4,{}],
   [3.0,{p:[0,.395,.02],pr:[74],sp:[-2,22,0],hd:[-10,24],hL:[.40,.52,.62],eL:[.3,-.6,-1],tL:[-.3,1,-.2],wL:[0,0,0,0,1],cL:.08,eR:[-.6,0,-1]}],
   [3.8,{p:[0,.40,.02],pr:[72,0,4],sp:[-8,68,0],hd:[-4,50],hL:[.23,1.3,.36],eL:[.2,-.2,-1],tL:[0,-.1,-1]}],[4.8,{}],
   [5.4,{p:[0,.395,.02],pr:[74],sp:[-2,22,0],hd:[-10,24],hL:[.40,.52,.62],eL:[.3,-.6,-1],tL:[-.3,1,-.2]}],[6.2,bas],[6.6,{}]]});
}
{ // NORDIC CURL
  const g=a=>[0,.105+.448*c_(a),.448*s_(a)],N_=(a,o={})=>{const p=g(a);return{p,pr:[a],...o}},ch=(a,v)=>loc(g(a),a,v);
  const pre=a=>({h:ch(a,[.17,.36,.27])});
  EX.push({id:'nordic-curl',debut:2.8,nom:'Nordic curl',famille:'Prévention',sexe:'m',objets:{coussin:{z:0},rouleaux:{y:.262,z:-.425}},lent:0.5,fort:['ischios'],aide:['mollets','fessiers','abdos','lombaires'],cam:{c:[0,.62,.32],h:1.65,l:2.0,az:68,el:9},
  cle:'Genoux, hanches et épaules restent alignés. Freine le plus longtemps possible.',
  etapes:[[0,'Départ','À genoux, chevilles bloquées, hanches ouvertes.',0],[.6,'Descente freinée','Le corps penche d’un seul bloc, trois secondes ou plus.',2.6],[3.5,'Amorti','Les mains se posent quand les ischios lâchent.',3.8],[4.4,'Retour','Pousse le sol, puis remonte.',5.0]],
  k:[[0,N_(0,{f:[.11,0,-.508,75,0,0],k:[0,-.4,1],...pre(0),e:[.6,-.8,-.2],t:[-.6,.7,0],c:.1,hd:[0]})],[.5,{}],
   [1.2,N_(12,pre(12))],[2.0,N_(28,pre(28))],[2.8,N_(44,pre(44))],[3.4,N_(57,{h:ch(57,[.2,.42,.34]),t:[-1,.2,0],hd:[-6]})],
   [3.65,N_(66,{h:[.24,.03,.98],e:[.8,.3,-1],t:[-1,0,0],w:[0,1,0,0,1],c:.02})],[3.95,N_(77,{h:[.24,.03,.98],hd:[-12]})],[4.2,N_(77.5)],
   [4.6,N_(62,{h:[.24,.03,.98]})],[4.85,N_(50,{h:ch(50,[.2,.42,.40]),e:[.7,-.6,-.4],t:[-.8,.4,0],w:[0,0,0,0,1],c:.1,hd:[0]})],[5.5,N_(22,pre(22))],[6.1,N_(0,pre(0))],[6.6,{}]]});
}
