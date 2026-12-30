"""Full mix: voice of ten acts, music by act, hectic effects tied to every cue of tl.json. Runs in the box folder /root/qv/v4/full/. Helpers (hit, train) come from mix01.py of the first video."""
import sys,re,json;sys.path.insert(0,"/root/qv/estilo2")
import numpy as np,scipy.io.wavfile as wv,master as M
from scipy.ndimage import uniform_filter1d as uf,maximum_filter1d as xf,minimum_filter1d as nf
from scipy.signal import resample_poly
from softhigh import *;src=open("mix01.py").read();src=src if "--old" in sys.argv else patch(src);SR=48000;TL=json.load(open("tl.json"));D=TL["D"]/30;N=int(D*SR);g=lambda d:10**(d/20);P="/root/qv/estilo2/pub/"
def rd(p):
    sr,x=wv.read(p);x=x.astype("f4")/(np.iinfo(x.dtype).max if x.dtype.kind=="i" else 1);x=x if x.ndim==2 else np.stack([x,x],1)
    if sr!=SR:q=np.gcd(SR,sr);x=resample_poly(x,SR//q,sr//q,axis=0)
    return x
V=np.zeros((N,2),"f4");F=V.copy();FL=V.copy();b=V.copy()
def add(B,x,t,a=1):
    i=int(t*SR);x=x[:max(0,N-i)];B[i:i+len(x)]+=x*a
for a in TL["acts"]:add(V,rd(a["a"]+".wav"),a["start"])
i=src.index("G16=60/128/4");k=src.index("T=lambda k,f=0",i);exec(src[i:k].replace("FL=np.zeros((N,2),\"f4\");",""))
DEEP=["seco","sub","doble","martillo","seco","sello","sub","trote"];MID=["obturador","cartas","teletipo","cremallera","persiana","canicas","rafaga","burbujas","geiger","palmada","redoble"];DV=dict(seco=-13,sub=-12,doble=-12,martillo=-12,sello=-11,trote=-16);MV=dict(obturador=-14,cartas=-18,teletipo=-20,cremallera=-19,persiana=-20,canicas=-19,rafaga=-19,burbujas=-19,geiger=-20,palmada=-17,redoble=-19)
EX="""a1+0 sello -10|a1+0 sub -12|a1.1 martillo -11|a1.3 sello -10|a1.3 sub -11|a3.0 sello -11|a4.1 cremallera -16|a5.0 martillo -11|a5.1 derrumbe -20|a5.2 cerrojo -13|a7+138 snap -11|a7+138 palmada -15|a8.1 sello -10|a8.3 trote -15|b1.2 sello -11|b2.1 cerrojo -13|b3.3 martillo -11|b5.1 cartas -15|b5.4 cerrojo -13|b6.4 sello -11|c1.4 sub -11|c3+0 derrumbe -20|c3.0 martillo -10|c4.4 derrumbe -18|c4.5 sello -10|c6.1 martillo -11|c6.2 sub -10|d1.0 cremallera -16|d3.0 sello -11|d4.0 sub -11|d5.1 derrumbe -18|d5.1 sello -10|d6.1 martillo -10|e1+0 derrumbe -20|e1.6 martillo -10|e4.0 derrumbe -20|e5.2 sello -11|e6.2 derrumbe -20|e6.5 trote -15|e7.2 cerrojo -12|e8.1 sub -10|e8.3 derrumbe -19|f2.3 sello -10|f2.5 derrumbe -19|f4.2 sub -11|f5.1 martillo -10|f5.2 sello -10|f6.2 sub -11|g1.3 sello -10|g3.0 trote -15|g3.1 cerrojo -12|g4.0 martillo -11|g5.2 derrumbe -18|g5.2 martillo -10|g7.2 derrumbe -19|g7.4 sello -10|h1.7 martillo -10|h3.4 sello -10|h4.3 sub -11|h6.1 cremallera -16|h6.2 cartas -15|h7.1 martillo -11|i1.1 sello -10|i1.6 derrumbe -20|i3.5 derrumbe -19|i5.1 sub -10|i6.1 cartas -16|i6.2 sello -11|j2.2 martillo -11|s10c+16 snap -11|s10c+16 palmada -15|s10g.1 sello -9|s10g.1 sub -11|s10h.0 trote -15|s10k.1 snap -11|s10k.1 palmada -15"""
n=0;m=0
for s in TL["sc"]:
    a,z=s["a"]/30,s["z"]/30;ks=[k/30 for k in s["k"]];cut={k/30 for k in s["cut"]};d=DEEP[n%8];n+=1;hit(a,d,DV[d]);x=MID[m%11];m+=1;hit(a+.03,x,MV[x]);hit(a+.53,MID[(m+4)%11],MV[MID[(m+4)%11]]-1.5)
    train(a+.1,min(z-.1,a+max(1.1,min(2.2,(z-a)*.6))),1,.5,-25,-19)
    for k in ks:
        if k in cut:d=DEEP[n%8];n+=1;hit(k,d,DV[d]);hit(k+.03,"obturador",-15)
        else:hit(k,"tock",-13);x=MID[m%11];m+=1;hit(k+.03,x,MV[x]-1)
        train(k+.1,min(z-.05,k+.95),1,.5,-25,-20)
    q=sorted([a]+ks+[z])
    for u,w in zip(q,q[1:]):
        t=u+.9375
        while t<w-.3:hit(t,"latido",-14.5);t+=.46875
for e in EX.split("|"):
    k,x,db=e.split();i,o=re.split(r"[.+]",k);s=next(s for s in TL["sc"] if s["id"]==i);hit((s["k"][int(o)] if "." in k else s["a"]+int(o))/30,x,float(db))
l=lambda x:M.lufs(x.mean(1).astype("f8"))
BEDS=[(max(0,a["start"]-.2) if n else 0,m) for n,(a,m) in enumerate(zip(TL["acts"],["night","curiosity","mate","river","tension","washed","viaje4","soul","lonerism","floating"]))];h=int(.2*SR);tech=0
for (t0,m_),t1 in zip(BEDS,[t for t,_ in BEDS[1:]]+[D]):
    i,k=int(t0*SR),min(N,int(t1*SR));x=rd(P+f"mus/{m_}.wav");x=np.take(x*g(-14.5-l(x)),np.arange(k-i)%len(x),axis=0);x[-h:]*=np.linspace(1,0,h)[:,None];b[i:k]=x;tech+=(k-i)/SR*(m_ in("viaje4","hipnosis","mate","tension"))
env=uf(xf((abs(V[:,0])>g(-42)).astype("f4"),int(.35*SR)),int(.18*SR));b*=(g(-8.5)*g(-5.5*env)*g(BED))[:,None];b[-int(1.6*SR):]*=np.linspace(1,0,int(1.6*SR))[:,None]**1.5
F*=g(-3*env)[:,None];print("deep",round(l(FL),1),"mid/high",round(l(F),1),"bed",round(l(b),1),"techno share",round(tech/D,2));F+=FL
S=lambda i,k:next(s for s in TL["sc"] if s["id"]==i)["k"][k]/30
for t in (S("a1",3),S("d5",1),S("f5",1),S("g5",2),S("h1",7),S("i1",1),S("s10g",1)):i=int(t*SR);b[i-int(.12*SR):i]*=.15
hf=lambda x:(lambda X,q:round(10*np.log10(X[q>2500].sum()/len(x)),1))(abs(np.fft.rfft(x.mean(1)))**2,np.fft.rfftfreq(len(x),1/SR));print("brightness of effects over 2.5 kHz, dB",hf(F),"high uses kept",sum(USED.values()),"of",sum(SEEN.values()));print("sfx under voice",round(l(F)-l(V),1));on=np.sqrt(np.maximum(0,uf((F.mean(1))**2,480)))[::480];on=(on[1:-1]>on[:-2])&(on[1:-1]>=on[2:])&(on[1:-1]>g(-46));print("sfx peaks/s",round(on.sum()/D,1),"quiet seconds",[i for i in range(int(D)-2) if on[i*100:i*100+100].sum()<2][:20])
Y=(V+b+F).astype("f8")
for _ in range(3):
    Y*=g(-17.01-l(Y));k=np.minimum(1,g(-1.8)/np.maximum(abs(Y).max(1),1e-9));Y*=uf(nf(k,481),241)[:,None]
print("voice",round(l(V),1),"out(mono)",round(l(Y),1),"dur",round(D,1));wv.write("mix_old.wav" if "--old" in sys.argv else "mix.wav",SR,(Y*32767).astype("i2"))
