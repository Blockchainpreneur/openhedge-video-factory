"""Full mix: voice of ten acts, music by act, hectic effects tied to every cue of tl.json. Runs in the box folder full/."""
import sys,re,json;sys.path.insert(0,"/root/qv/estilo2")
import numpy as np,scipy.io.wavfile as wv,master as M
from scipy.ndimage import uniform_filter1d as uf,maximum_filter1d as xf,minimum_filter1d as nf
from scipy.signal import resample_poly
from softhigh import *;src=open("mix01.py").read();src=src if "--old" in sys.argv else patch(src);SR=48000;TL=json.load(open("tl.json"));J=json.load(open("seda.json"));D=TL["D"]/30;N=int(D*SR);g=lambda d:10**(d/20);P="/root/qv/estilo2/pub/"
def rd(p):
    sr,x=wv.read(p);x=x.astype("f4")/(np.iinfo(x.dtype).max if x.dtype.kind=="i" else 1);x=x if x.ndim==2 else np.stack([x,x],1)
    if sr!=SR:q=np.gcd(SR,sr);x=resample_poly(x,SR//q,sr//q,axis=0)
    return x
V=np.zeros((N,2),"f4");F=V.copy();FL=V.copy();b=V.copy()
def add(B,x,t,a=1):
    i=int(t*SR);x=x[:max(0,N-i)];B[i:i+len(x)]+=x*a
add(V,rd("../mini/a01.wav"),J["01"]["start"])
for a in TL["acts"]:add(V,rd(a["a"]+".wav"),a["start"])
c=lambda n,k:J[n]["start"]+J[n]["cues"][k]
i=src.index("G16=60/128/4");k=src.index("l=lambda x:",i);exec(src[i:k].replace("FL=np.zeros((N,2),\"f4\");",""))      # act 01 exactly as approved
DEEP=["seco","sub","doble","martillo","seco","sello","sub","trote"];MID=["obturador","cartas","teletipo","cremallera","persiana","canicas","rafaga","burbujas","geiger","palmada","redoble"];DV=dict(seco=-13,sub=-12,doble=-12,martillo=-12,sello=-11,trote=-16);MV=dict(obturador=-14,cartas=-18,teletipo=-20,cremallera=-19,persiana=-20,canicas=-19,rafaga=-19,burbujas=-19,geiger=-20,palmada=-17,redoble=-19)
EX="""s2d.0 cerrojo -12|s2d.0 sello -10|s6a+10 cerrojo -13|s10a.1 cerrojo -14|s4c.2 snap -12|s4e.1 snap -13|s6g.2 martillo -10|s6g.2 derrumbe -19|s6f.1 sello -10|s7e.1 martillo -11|s7h.1 sub -11|s8f.1 sello -11|s8f.2 sello -11|s8h.0 martillo -11|s8i.1 derrumbe -19|s9a.1 sello -10|s10c+16 snap -11|s10c+16 palmada -15|s10g.1 sello -9|s10g.1 sub -11|s10h.0 trote -15|s10k.1 snap -11|s10k.1 palmada -15|s6d.0 sub -11|s5i.0 sello -11|s9f.0 sub -11"""
n=0;m=0
for s in TL["sc"]:
    a,z=s["a"]/30,s["z"]/30;ks=[k/30 for k in s["k"]];cut={k/30 for k in s["cut"]};d=DEEP[n%8];n+=1;hit(a,d,DV[d]);x=MID[m%11];m+=1;hit(a+.03,x,MV[x]);hit(a+.53,MID[(m+4)%11],MV[MID[(m+4)%11]]-1.5)
    train(a+.1,min(z-.1,a+max(1.1,min(2.2,(z-a)*.6))),1,.5,-25,-19)
    for k in ks:
        if k in cut:d=DEEP[n%8];n+=1;hit(k,d,DV[d]-(5 if s["id"]=="s7g" else 0));hit(k+.03,"obturador",-15)
        else:hit(k,"tock",-13);x=MID[m%11];m+=1;hit(k+.03,x,MV[x]-1)
        train(k+.1,min(z-.05,k+.95),1,.5,-25,-20)
    q=sorted([a]+ks+[z])
    for u,w in zip(q,q[1:]):
        t=u+.9375
        while t<w-.3:hit(t,"latido",-14.5);t+=.46875
for e in EX.split("|"):
    k,x,db=e.split();i,o=re.split(r"[.+]",k);s=next(s for s in TL["sc"] if s["id"]==i);hit((s["k"][int(o)] if "." in k else s["a"]+int(o))/30,x,float(db))
l=lambda x:M.lufs(x.mean(1).astype("f8"))
BEDS=[(0,"night"),(c("01","m"),"intriga")]+[(a["start"]-.2,m) for a,m in zip(TL["acts"],["river","viaje4","soul","lonerism","hipnosis","mate","floating","washed","pop"])];h=int(.2*SR);tech=0
for (t0,m_),t1 in zip(BEDS,[t for t,_ in BEDS[1:]]+[D]):
    i,k=int(t0*SR),min(N,int(t1*SR));x=rd(P+f"mus/{m_}.wav");x=np.take(x*g(-14.5-l(x)),np.arange(k-i)%len(x),axis=0);x[-h:]*=np.linspace(1,0,h)[:,None];b[i:k]=x;tech+=(k-i)/SR*(m_ in("intriga","viaje4","hipnosis","mate"))
env=uf(xf((abs(V[:,0])>g(-42)).astype("f4"),int(.35*SR)),int(.18*SR));b*=(g(-8.5)*g(-5.5*env)*g(BED))[:,None];b[-int(1.6*SR):]*=np.linspace(1,0,int(1.6*SR))[:,None]**1.5
F*=g(-3*env)[:,None];print("deep",round(l(FL),1),"mid/high",round(l(F),1),"bed",round(l(b),1),"techno share",round(tech/D,2));F+=FL
S=lambda i,k:next(s for s in TL["sc"] if s["id"]==i)["k"][k]/30
for t in (T("01t",137),T("01o",0),S("s6d",0),S("s6g",2),S("s9a",1),S("s10g",1)):i=int(t*SR);b[i-int(.12*SR):i]*=.15
hf=lambda x:(lambda X,q:round(10*np.log10(X[q>2500].sum()/len(x)),1))(abs(np.fft.rfft(x.mean(1)))**2,np.fft.rfftfreq(len(x),1/SR));print("brightness of effects over 2.5 kHz, dB",hf(F),"high uses kept",sum(USED.values()),"of",sum(SEEN.values()));print("sfx under voice",round(l(F)-l(V),1));on=np.sqrt(np.maximum(0,uf((F.mean(1))**2,480)))[::480];on=(on[1:-1]>on[:-2])&(on[1:-1]>=on[2:])&(on[1:-1]>g(-46));print("sfx peaks/s",round(on.sum()/D,1),"quiet seconds",[i for i in range(int(D)-2) if on[i*100:i*100+100].sum()<2][:20])
Y=(V+b+F).astype("f8")
for _ in range(3):
    Y*=g(-17.01-l(Y));k=np.minimum(1,g(-1.8)/np.maximum(abs(Y).max(1),1e-9));Y*=uf(nf(k,481),241)[:,None]
print("voice",round(l(V),1),"out(mono)",round(l(Y),1),"dur",round(D,1));wv.write("mix_old.wav" if "--old" in sys.argv else "mix.wav",SR,(Y*32767).astype("i2"))
