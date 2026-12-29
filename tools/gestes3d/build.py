import json,numpy as np,base64,sys
D='/tmp/mh/src/makehuman/data/'
V=[];G={};g=None
for L in open(D+'3dobjs/base.obj'):
    p=L.split()
    if not p: continue
    if p[0]=='v': V.append([float(x) for x in p[1:4]])
    elif p[0]=='g': g=p[1]; G.setdefault(g,[])
    elif p[0]=='f': G[g].append([int(q.split('/')[0])-1 for q in p[1:]])
V0=np.array(V)
def tgt(f):
    d=np.zeros_like(V0)
    for L in open(D+'targets/macrodetails/'+f):
        if L[0]=='#' or not L.strip(): continue
        a=L.split(); d[int(a[0])]+=[float(x) for x in a[1:4]]
    return d
def body(sex,mus):
    v=V0.copy()
    for e in('african','asian','caucasian'): v+=tgt(f'{e}-{sex}-young.target')/3
    for m,w in(('maxmuscle',mus),('averagemuscle',1-mus)):
        v+=w*tgt(f'universal-{sex}-young-{m}-averageweight.target')
        v+=w*.9*tgt(f'proportions/{sex}-young-{m}-averageweight-idealproportions.target')
        v+=w*.25*tgt(f'height/{sex}-young-{m}-averageweight-maxheight.target')
    return v
rig=json.load(open(D+'rigs/default.mhskel')); W=json.load(open(D+'rigs/default_weights.mhw'))['weights']
# --- os conserves
keep=['root','spine05','spine04','spine03','spine02','spine01','neck01','head']
for s in 'LR':
    keep+=[f'{b}.{s}' for b in('clavicle','shoulder01','upperarm01','upperarm02','lowerarm01','lowerarm02','wrist','upperleg01','upperleg02','lowerleg01','lowerleg02','foot')]
    keep+=[f'finger{i}-{j}.{s}' for i in range(1,6) for j in(1,2,3)]+[f'toe1-1.{s}']
def rep(b):
    if b.startswith('neck'): return 'neck01'
    if b.startswith('toe'): return 'toe1-1'+b[-2:]
    while b not in keep: b=rig['bones'][b]['parent']
    return b
B={}
w=np.zeros((len(V0),len(keep)))
for b,l in W.items():
    if b not in rig['bones']: print('?',b); continue
    k=keep.index(rep(b))
    for i,x in l: w[i,k]+=x
# --- maillage : corps + yeux ; chaussure = pied du collant
faces=[]
def tri(fs):
    return [t for f in fs for t in ([f[:3],[f[0],f[2],f[3]]] if len(f)==4 else [f])]
bodyT=np.array(tri(G['body']+G['helper-l-eye']+G['helper-r-eye'])); tights=np.array(tri(G['helper-tights']))
out={'bones':keep}
json.dump({k:int(len(v)) for k,v in G.items() if not k.startswith('joint')},sys.stdout)
import pickle; pickle.dump(dict(V0=V0,G=G,w=w,keep=keep,bodyT=bodyT,tights=tights,rig=rig,m=body('male',.8),f=body('female',.75)),open('b.pkl','wb'))
