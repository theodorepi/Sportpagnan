import pickle,numpy as np,base64,json
d=pickle.load(open('b.pkl','rb')); G=d['G'];w=d['w'].copy();keep=d['keep']
ntri=lambda fs:np.array([t for f in fs for t in ([f[:3],[f[0],f[2],f[3]]] if len(f)==4 else [f])])
T0=ntri(G['body']+G['helper-l-eye']+G['helper-r-eye'])
T=ntri(G['body'])
_h=w[:,keep.index('head')]/np.maximum(w.sum(1),1e-9); T=T[(_h[T]<.985).any(1)]
hl=[keep.index('head')]
for g in('helper-l-eye','helper-r-eye'):
    i=np.unique(ntri(G[g])); w[i]=0; w[i,hl]=1
# voisinage pour lissage
def adj(T,n):
    e=np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]); e=np.concatenate([e,e[:,::-1]]); e=np.unique(e,axis=0); return e
E_=adj(T,len(w)); deg=np.bincount(E_[:,0],minlength=len(w)).astype(float); deg[deg==0]=1
def lap(v): 
    s=np.stack([np.bincount(E_[:,0],v[E_[:,1],k],minlength=len(v)) for k in range(3)],1); r=s/deg[:,None]; r[deg==1]=v[deg==1]; return r
def norm(v):
    n=np.zeros_like(v); a=v[T]; c=np.cross(a[:,1]-a[:,0],a[:,2]-a[:,0])
    for k in range(3): np.add.at(n,T[:,k],c)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
w/=np.maximum(w.sum(1,keepdims=True),1e-9)
used=np.unique(T); re=-np.ones(len(w),int); re[used]=np.arange(len(used))
ix=np.argsort(-w,1)[:,:4]; ww=np.take_along_axis(w,ix,1); ww/=ww.sum(1,keepdims=True)
wb=np.round(ww*255).astype(int); wb[:,0]+=255-wb.sum(1)
b64=lambda a:base64.b64encode(a.tobytes()).decode()
out={'os':keep,'n':len(used),'tri':b64(re[T].astype('<u2')),'si':b64(ix[used].astype('u1')),'sw':b64(wb[used].astype('u1'))}
joints=d['rig']['joints'];bones=d['rig']['bones']
SC={'m':0.09402526034400308,'f':0.09524744460053237}
for s in 'mf':
    v=d[s].copy(); J=lambda n:v[joints[n]].mean(0)
    H={k:J(bones[k]['head']) for k in keep}; Tl={k:J(bones[k]['tail']) for k in keep}
    head=H['head']; f=0
    # tête : rayons lancés depuis son centre, puis lissage fort (ni yeux, ni bouche, ni oreilles)
    hb=np.unique(T0[(w[T0][:,:,hl[0]]>.8).all(1)]); hv=v[hb]; topy=hv[:,1].max(); hgt=topy-hv[hv[:,2]>hv[:,2].max()-.5][:,1].min()
    cen=np.array([0,topy-hgt*.47,(hv[:,2].min()+hv[:,2].max()-.2)/2]); NU,NV=108,72
    th=np.arange(NU)/NU*2*np.pi; ph=(np.arange(NV)+.5)/NV*np.pi; PH,TH=np.meshgrid(ph,th,indexing='ij')
    dr=np.stack([np.sin(PH)*np.sin(TH),np.cos(PH),np.sin(PH)*np.cos(TH)],-1).reshape(-1,3)
    HT=T0[(w[T0][:,:,hl[0]]>.3).any(1)]; A=v[HT[:,0]]-cen; e1=v[HT[:,1]]-v[HT[:,0]]; e2=v[HT[:,2]]-v[HT[:,0]]
    R=np.zeros(len(dr))
    for i,dd in enumerate(dr):
        pv=np.cross(dd,e2); det=(e1*pv).sum(1); det=np.where(np.abs(det)<1e-12,1e-12,det); tv=-A; uu=(tv*pv).sum(1)/det; qv=np.cross(tv,e1); vv=(qv@dd)/det; tt=(e2*qv).sum(1)/det
        ok=(uu>=-1e-6)&(vv>=-1e-6)&(uu+vv<=1+1e-6)&(tt>0); R[i]=tt[ok].max() if ok.any() else np.nan
    R=R.reshape(NV,NU); R=np.where(np.isnan(R),np.nanmedian(R),R)
    lat=np.abs(dr[:,0]).reshape(NV,NU); R0=R.copy()
    for i in range(NV):   # oreilles : plafonnées à la largeur du crâne
        cap=(.72 if s=='m' else .69)/np.maximum(lat[i],.25); R[i]=np.minimum(R[i],np.where(lat[i]>.55,cap*1.02,9))
    D3=dr@dr.T; sig=np.radians(13); K=np.exp((D3-1)/sig**2)*np.sin(PH).reshape(-1); sm=lambda r:(K@r)/K.sum(1)
    low=dr[:,1]<-.80; r=R.reshape(-1); r=np.minimum(r,1.45); r=sm(r)
    gp=cen+dr*r[:,None]
    # cheveux : volume simple, implantation dessinée d'un trait
    q=(gp-cen)/hgt; uz=np.clip((q[:,2]+.42)/.84,0,1)
    line=np.interp(uz,[0,.3,.47,.62,.8,1],[-.30,-.24,-.04,.02,.20,.27] if s=='m' else [-.27,-.20,-.03,.05,.22,.29])
    line=np.convolve(line,[1.],'same'); hf=(q[:,1]-line)*hgt
    gp=gp+dr*((.085 if s=='m' else .05)*ss(-.02,.10,hf)*(1+(.9 if s=='m' else .2)*ss(.1,.5,q[:,1])))[:,None]
    HEAD=(gp,hf)
    hw=w[:,hl[0]]; ii=np.where(hw>.12)[0]; dv_=v[ii]-cen; rr=np.linalg.norm(dv_,axis=1); un=dv_/rr[:,None]
    K2=np.exp((un@dr.T-1)/np.radians(5)**2)*np.sin(PH).reshape(-1); rg=(K2@np.linalg.norm(gp-cen,axis=1))/K2.sum(1)
    a_=ss(.25,.7,hw[ii]); lim=rr*(1-a_)+np.minimum(rr,rg*.93)*a_; v[ii]=cen+un*lim[:,None]
    # tenue : le corps est lissé sous le tissu, sans détail anatomique
    ay=H['foot.L'][1]; g=v[used][:,1].min(); fl=g-.13; n=norm(v)
    hipy=H['upperleg01.L'][1]; kn=H['lowerleg01.L'][1]; wa=H['spine04'][1]; c1=H['spine01']; yy=v[:,1]
    kk=lambda *q:w[:,[keep.index(k) for k in keep if any(z_ in k for z_ in q)]].sum(1)
    arm=kk('arm','wrist','finger'); armt=kk('lowerarm','wrist','finger')
    zone=lambda f,sc:np.clip(np.round(127.5+f/sc*127.5),0,255).astype('u1')
    legpart=np.maximum(kk('leg','root','spine05','spine04'),0)
    hem=(kn+.62*0+(hipy-kn)*.30) if s=='m' else ay+1.05
    sh=np.minimum(yy-hem,(wa-.02)-yy); sh=np.where((legpart>.4)&(arm<.3),sh,-1)
    # haut : encolure ronde, manches courtes (homme) ou débardeur (femme)
    neck=H['neck01']; dn=np.hypot(v[:,0]*(.80 if s=='m' else .72),(v[:,1]-neck[1])*(1. if s=='m' else .72)-(.10 if s=='m' else .12)); 
    nk=dn-(.62 if s=='m' else .66)
    low=(hipy+.45) if s=='m' else (hipy+.72)
    sa=H['upperarm01.L']; el=H['lowerarm01.L']; ax=(el-sa); La=np.linalg.norm(ax); ax=ax/La
    pa=np.stack([np.abs(v[:,0]),v[:,1],v[:,2]],1)-sa; ta=pa@ax
    slv=np.where(arm>.12,La*.50-ta,1.) if s=='m' else (sa[0]-.17-np.abs(v[:,0])+np.maximum(0,sa[1]-1.15-yy)*1.6)
    topf=np.minimum(np.minimum(yy-low,nk),slv); topf=np.where(armt>.05,-1,topf); topf=np.where((yy>neck[1]+.55)|(w[:,hl[0]]>.2),-1,topf)
    for _ in range(4):
        a_=lambda f:np.bincount(E_[:,0],np.clip(f,-.6,.6)[E_[:,1]],minlength=len(v))/deg
        topf=.4*np.clip(topf,-.6,.6)+.6*a_(topf); sh=.4*np.clip(sh,-.6,.6)+.6*a_(sh)
    cl=np.maximum(ss(-.25,.1,sh),ss(-.25,.1,topf))
    x=v
    for _ in range(26 if s=='m' else 70): x=x+(lap(x)-x)*(cl*.6)[:,None]; x=x-(lap(x)-x)*(cl*(.57 if s=='m' else .55))[:,None]
    # reste de relief (nombril, poitrine) : moyenne spatiale pondérée par l'aire
    n=norm(x); ar=np.zeros(len(x)); a3=np.linalg.norm(np.cross(x[T[:,1]]-x[T[:,0]],x[T[:,2]]-x[T[:,0]]),axis=1)
    for k in range(3): np.add.at(ar,T[:,k],a3)
    to=np.where((ar>0)&(x[:,2]>H['spine03'][2]-.2)&(arm<.25)&(yy>hipy-.3)&(yy<neck[1]+.2)&(legpart+cl>.3))[0]
    for sg in ((.5,.4) if s=='f' else (.28,)):
        X=x[to]; D2=((X[:,None]-X[None])**2).sum(-1); K3=np.exp(-D2/(2*sg*sg))*ar[to]; M=(K3@X)/K3.sum(1)[:,None]
        ns=(K3@n[to])/K3.sum(1)[:,None]; ns/=np.linalg.norm(ns,axis=1,keepdims=True)
        f_=ss(0,.35,topf[to])*ss(.1,.75,x[to][:,2]-H['spine03'][2]); x=x.copy(); dd=M-X; no=(dd*ns).sum(1)[:,None]*ns; x[to]=X+(no+(dd-no)*.8)*f_[:,None]
        x[to]+=ns*(f_*.035)[:,None]; n=norm(x)
    v=x; n=norm(v)
    for _ in range(6): n=lap(n); n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
    t01=ss(hipy+.2,hem,yy)
    v=v+n*((.09+(.20*t01 if s=='m' else 0))*ss(-.05,.06,sh))[:,None]
    v=v+n*((.13 if s=='m' else .06)*ss(-.05,.06,topf)*(1+(.5*ss(.1,La*.5,ta)*(arm>.3) if s=='m' else 0)))[:,None]
    shoe=(ay+.42)-v[:,1]
    hairf=np.full(len(v),-1.)
    v[:,1]-=fl
    for q in(H,Tl):
        for k in q: q[k]=q[k]-[0,fl,0]
    q0=v; 
    for _ in range(2): q0=q0+(lap(q0)-q0)*.5
    n=norm(q0); cu=np.zeros(len(v))
    for r_,a_ in((0,.5),(5,1.)):
        q1=q0
        for _ in range(r_): q1=q1+(lap(q1)-q1)*.6
        nn=norm(q1); e=np.linalg.norm(q1[E_[:,1]]-q1[E_[:,0]],axis=1); dv=q1[E_[:,1]]-q1[E_[:,0]]
        k=np.bincount(E_[:,0],(dv*nn[E_[:,0]]).sum(1)/np.maximum(e,.02)**1,minlength=len(v))/deg; cu+=a_*k
    for _ in range(2): cu=cu*.5+.5*np.bincount(E_[:,0],cu[E_[:,1]],minlength=len(v))/deg
    cu=zone(cu,.5)
    z=np.stack([zone(sh,.4),zone(topf,.4),zone(shoe,.4),zone(hairf,.4)],1)
    sc=SC[s]; vm=v*sc; print(s,vm[used].min(0),vm[used].max(0))
    out[s]={'p':b64(np.round(vm[used]*10000).astype('<i2')),'z':b64(z[used]),'c':b64(cu[used]),'tp':b64(np.round((HEAD[0]-[0,fl,0])*sc*10000).astype('<i2')),'tc':b64(zone(HEAD[1],.4)),'tn':[NU,NV],'h':{k:(H[k]*sc).round(4).tolist() for k in keep},'t':{k:(Tl[k]*sc).round(4).tolist() for k in keep}}
js='window.CORPS='+json.dumps(out,separators=(',',':'))+';'
open('site/corps.js','w').write(js); print(len(js)//1024,'Ko')
