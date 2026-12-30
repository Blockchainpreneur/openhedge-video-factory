"""Full mix: voice of ten acts, music by act, hectic effects tied to every cue of tl.json. Runs in the box folder /root/qv/v6/full/. Helpers (hit, train) come from mix01.py of the first video."""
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
PLACED=0
def add(B,x,t,a=1):
    global PLACED;PLACED+=1
    i=int(t*SR);x=x[:max(0,N-i)];B[i:i+len(x)]+=x*a
for a in TL["acts"]:add(V,rd(a["a"]+".wav"),a["start"])
i=src.index("G16=60/128/4");k=src.index("T=lambda k,f=0",i);exec(src[i:k].replace("FL=np.zeros((N,2),\"f4\");",""))
DEEP=["seco","sub","sello","martillo","seco","sello","sub","trote"];MID=["obturador","cartas","teletipo","cremallera","persiana","canicas","rafaga","burbujas","geiger","palmada","redoble"];DV=dict(seco=-13,sub=-12,doble=-12,martillo=-12,sello=-11,trote=-16);MV=dict(obturador=-14,cartas=-18,teletipo=-20,cremallera=-19,persiana=-20,canicas=-19,rafaga=-19,burbujas=-19,geiger=-20,palmada=-17,redoble=-19)
EX="""a1+0 sello -10|a1+0 sub -12|a1.0 martillo -10|a1.1 sub -11|a1.2 derrumbe -20|a2.0 martillo -11|a3.1 cartas -15|a3.1 sub -11|a4.3 derrumbe -20|a4.4 sello -11|a6.0 sello -10|a6.2 trote -15|b1.0 sub -11|b2.1 sello -11|b3+16 martillo -12|b5.1 trote -15|b6.0 redoble -17|b6.3 cartas -16|b7.0 sub -11|c1.3 cerrojo -12|c1.3 sello -10|c3.0 derrumbe -20|c4.4 sub -10|d1.1 sello -11|d2.3 sub -11|d3+0 trote -15|d3.0 martillo -11|d4.2 sub -11|e1.3 derrumbe -18|e1.3 sub -10|e2.1 sello -11|e2.3 martillo -9|e2.3 derrumbe -19|e3.1 sello -11|e4.2 snap -11|e5.2 sub -10|f1.0 sello -11|f2+0 sello -10|f2.0 martillo -10|f2.2 derrumbe -18|f2.2 sub -10|f3.1 sub -11|f4.1 martillo -11|f5.2 cartas -16|f5.2 sello -11|g1.2 sub -11|g2.0 sello -11|g3+0 sello -10|g3.2 sub -10|g4.0 trote -15|g4.3 martillo -10|g5.0 snap -12|h1.0 sello -11|h1.4 martillo -9|h1.5 martillo -10|h1.6 cerrojo -12|h2.2 derrumbe -19|h3.1 sello -11|h4.0 trote -15|h5.0 martillo -11|h5.2 sello -11|i1.1 derrumbe -19|i1.1 sub -10|i2.0 snap -11|i2.2 trote -15|i3.4 martillo -10|i4.0 cremallera -17|i4.2 sello -10|j2.1 sub -10|s10c+16 snap -11|s10c+16 palmada -15|s10g.1 sello -9|s10g.1 sub -11|s10h.0 trote -15|s10k.1 snap -11|s10k.1 palmada -15|a0+0 sello -10|a0+0 sub -12|a0.0 martillo -10|a5.1 sello -11|a5.4 sub -11|a5.7 martillo -11|c2.0 sello -11|c2.2 martillo -11|c2.4 sello -11|c2.7 sub -11|c2b.0 sub -11|c2b.2 martillo -10|r1.0 sello -11|r2.0 sub -11|r2.3 martillo -11|r3.1 sello -10|s11.1 martillo -11"""
n=0;m=0;c=0
# Half the effects (user 2026-12-24): a deep hit opens each scene, every second cue sounds, trains are halved, no heartbeat (user 2026-12-24)
def mid(t,o=0):
    global m
    x=MID[m%11];m+=1;hit(t,x,MV[x]+o)
for j,s in enumerate(TL["sc"]):
    a,z=s["a"]/30,s["z"]/30;ks=[k/30 for k in s["k"]];cut={k/30 for k in s["cut"]};d=DEEP[n%8];n+=1;hit(a,d,DV[d])
    if j%2==0:mid(a+.03)
    if j%2:train(a+.1,min(z-.1,a+max(1.1,min(2.2,(z-a)*.6))),1,.5,-25,-19)
    for k in ks:
        c+=1
        if c%2:
            if k in cut:d=DEEP[n%8];n+=1;hit(k,d,DV[d])
            else:hit(k,"tock",-13)
            if c%4==1:mid(k+.03,-1)
            else:train(k+.1,min(z-.05,k+.95),1,.5,-25,-20)
        elif k in cut:hit(k+.03,"obturador",-15)
KEEP={"sello","sub","martillo"};odd=0
for e in EX.split("|"):
    k,x,db=e.split();odd+=x not in KEEP
    if x not in KEEP and odd%3:continue
    i,o=re.split(r"[.+]",k);s=next(s for s in TL["sc"] if s["id"]==i);hit((s["k"][int(o)] if "." in k else s["a"]+int(o))/30,x,float(db))
l=lambda x:M.lufs(x.mean(1).astype("f8"))
# Music only at key moments, only the techno he chose, at least half of the video without music (user 2026-12-24)
MUS="a0-a2 hipnosis|a5-a5 viaje4|c2b-c2b mate|d2-d2 frenesi|e1-e2 tension|e4-e4 mate|f1-f2 caceria|g2-g4 intriga|h1-h1 mate|i1-i1 tension|r2-r3 hipnosis|s10d-s10h viaje4";W={s["id"]:(s["a"]/30,s["z"]/30) for s in TL["sc"]};on_=0
for e in MUS.split("|"):
    r,m_=e.split();q,w=r.split("-");t0,t1=W[q][0],W[w][1];i,k=int(t0*SR),min(N,int(t1*SR));x=rd(P+f"mus/{m_}.wav");x=np.take(x*g(-14.5-l(x)),np.arange(k-i)%len(x),axis=0);h=int(.03*SR);x[:h]*=np.linspace(0,1,h)[:,None];h=int(.9*SR);x[-h:]*=np.linspace(1,0,h)[:,None];b[i:k]=x;on_+=(k-i)/SR
assert on_/D<=.5
env=uf(xf((abs(V[:,0])>g(-42)).astype("f4"),int(.35*SR)),int(.18*SR));b*=(g(-8.5)*g(-5.5*env)*g(BED))[:,None];b[-int(1.6*SR):]*=np.linspace(1,0,int(1.6*SR))[:,None]**1.5
F*=g(-3*env)[:,None];print("deep",round(l(FL),1),"mid/high",round(l(F),1),"bed",round(l(b),1),"music share",round(on_/D,2));F+=FL
S=lambda i,k:next(s for s in TL["sc"] if s["id"]==i)["k"][k]/30
for t in (S("a1",0),S("e1",3),S("e2",3),S("f2",2),S("g3",2),S("i1",1),S("s10g",1),S("a0",2),S("c2b",2)):
    # real silence before the biggest hits: no music, no effects, only the voice
    i=int(t*SR);j=max(0,i-int(1.4*SR));w=np.zeros((i-j,1),"f4");h=int(.12*SR);w[:h,0]=np.linspace(1,0,h);b[j:i]*=w;F[j:i]*=w
hf=lambda x:(lambda X,q:round(10*np.log10(X[q>2500].sum()/len(x)),1))(abs(np.fft.rfft(x.mean(1)))**2,np.fft.rfftfreq(len(x),1/SR));print("brightness of effects over 2.5 kHz, dB",hf(F),"high uses kept",sum(USED.values()),"of",sum(SEEN.values()));print("sfx under voice",round(l(F)-l(V),1));on=np.sqrt(np.maximum(0,uf((F.mean(1))**2,480)))[::480];on=(on[1:-1]>on[:-2])&(on[1:-1]>=on[2:])&(on[1:-1]>g(-46));print("sfx peaks/s",round(on.sum()/D,1),"quiet seconds",[i for i in range(int(D)-2) if on[i*100:i*100+100].sum()<2][:20])
Y=(V+b+F).astype("f8")
for _ in range(3):
    Y*=g(-17.01-l(Y));k=np.minimum(1,g(-1.8)/np.maximum(abs(Y).max(1),1e-9));Y*=uf(nf(k,481),241)[:,None]
print("sounds placed",PLACED-len(TL["acts"]));print("voice",round(l(V),1),"out(mono)",round(l(Y),1),"dur",round(D,1));wv.write("mix_old.wav" if "--old" in sys.argv else "mix.wav",SR,(Y*32767).astype("i2"))
