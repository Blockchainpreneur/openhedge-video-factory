"""Full mix: voice of every act, music only at key moments, effects tied to every cue of tl.json. Runs on the box in /root/qv/vN/full/ (sound.sh puts it there).
python3 mix.py --plan : only the music share and the longest gap, from tl.json (no audio, any machine). Helpers (hit, train) come from mix01.py of the first video."""
import sys,re,json
# ---- per video: where the music is, the 7 silences, the extra hits. A point = "scene" (its start) or "scene.n" (its inner cue n, from 0); a range of MUS ends at a scene's end or at a cue.
MUS="a0-a5 viaje4|a7-a9 hipnosis|b0-b3 intriga|b6-b8 tension|c0-c8.1 frenesi|d1-d2 caceria|d4-d5 mate|d7-d7 viaje4|e2-e6 tension|e8-e11.1 intriga|f0-f3 intriga|f5-f8 mate|f12-f12 viaje4|g2-g3 tension|g6-g6 intriga|g8-g9 caceria|g12-g13 tension|h1-h3 intriga|h6-h6 tension|h8-h8 mate|h10-h10 intriga|h12-h15 viaje4|i0-i4 hipnosis|i7-i7 tension|r1-r3 viaje4|r5-r5 hipnosis|z3-z5 frenesi|z7-z9 hipnosis"
SIL="a7 e7 f1 f2.2 g4 h7 i1"     # 1.4 s with only the voice before the biggest hits
EX="""a0 sello -10|a0 sub -12|a7 martillo -9|a7 sub -10|a9.2 sello -11|c7.0 sello -11|c8.4 derrumbe -19|e7 sello -9|e7 sub -10|f1 martillo -9|f1 sub -10|f2.2 sello -10|f2.2 sub -10|f8.0 snap -11|g4 derrumbe -18|g4 sub -10|h4.3 derrumbe -19|h7 sello -10|h7 sub -11|i1 martillo -10|i1 sub -11|r5.4 derrumbe -19|z9.3 martillo -11"""
TL=json.load(open("tl.json"));D=TL["D"]/30;W={s["id"]:s for s in TL["sc"]}
def pt(r,end=False):
    i,_,k=r.partition(".");s=W[i];return s["k"][int(k)]/30 if k else s["z" if end else "a"]/30
RANGES=[(pt(q),pt(z,True),m) for q,z,m in (e.replace(" ","-").split("-") for e in MUS.split("|"))]
def plan():
    """share of the video with music and the longest stretch without any (silences included)"""
    on=bytearray(int(D*100))
    for t0,t1,_ in RANGES:on[int(t0*100):int(t1*100)]=b"\1"*len(range(len(on))[int(t0*100):int(t1*100)])
    for r in SIL.split():
        j=int(pt(r)*100);on[max(0,j-140):j]=b"\0"*(j-max(0,j-140))
    gap=max(len(x) for x in bytes(on).split(b"\1"))/100;return sum(on)/len(on),gap
share,gap=plan();print("music share %.3f, longest stretch without music %.1f s"%(share,gap))
assert .67<=share<=.73 and gap<=12,"music outside the rule (0.67 to 0.73 of the video, no gap over 12 s): change MUS"
if "--plan" in sys.argv:sys.exit()
sys.path.insert(0,"/root/qv/estilo2")
import numpy as np,scipy.io.wavfile as wv,master as M
from scipy.ndimage import uniform_filter1d as uf,maximum_filter1d as xf,minimum_filter1d as nf
from scipy.signal import resample_poly
from softhigh import *;src=patch(open("mix01.py").read());SR=48000;N=int(D*SR);g=lambda d:10**(d/20);P="/root/qv/estilo2/pub/"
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
DEEP=["seco","sub","sello","martillo","seco","sello","sub","trote"];MID=["obturador","cartas","teletipo","cremallera","persiana","canicas","rafaga","burbujas","geiger","palmada","redoble"];DV=dict(seco=-13,sub=-12,martillo=-12,sello=-11,trote=-16);MV=dict(obturador=-14,cartas=-18,teletipo=-20,cremallera=-19,persiana=-20,canicas=-19,rafaga=-19,burbujas=-19,geiger=-20,palmada=-17,redoble=-19)
n=0;m=0;c=0
# Half the effects (user 2026-12-24): a deep hit opens each scene, every second cue sounds, trains are halved, no heartbeat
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
for e in EX.split("|"):
    r,x,db=e.split();hit(pt(r),x,float(db))
l=lambda x:M.lufs(x.mean(1).astype("f8"))
for t0,t1,m_ in RANGES:
    i,k=int(t0*SR),min(N,int(t1*SR));x=rd(P+f"mus/{m_}.wav");x=np.take(x*g(-14.5-l(x)),np.arange(k-i)%len(x),axis=0);h=int(.03*SR);x[:h]*=np.linspace(0,1,h)[:,None];h=int(.9*SR);x[-h:]*=np.linspace(1,0,h)[:,None];b[i:k]=x
env=uf(xf((abs(V[:,0])>g(-42)).astype("f4"),int(.35*SR)),int(.18*SR));b*=(g(-8.5)*g(-5.5*env)*g(BED))[:,None];b[-int(1.6*SR):]*=np.linspace(1,0,int(1.6*SR))[:,None]**1.5
F*=g(-3*env)[:,None];print("deep",round(l(FL),1),"mid/high",round(l(F),1),"bed",round(l(b),1));F+=FL
for r in SIL.split():
    # real silence before the biggest hits: no music, no effects, only the voice
    i=int(pt(r)*SR);j=max(0,i-int(1.4*SR));w=np.zeros((i-j,1),"f4");h=int(.12*SR);w[:h,0]=np.linspace(1,0,h);b[j:i]*=w;F[j:i]*=w
on_=uf((np.abs(b).max(1)>g(-70)).astype("f4"),int(.05*SR))>.5;z_=np.flatnonzero(np.diff(np.r_[0,(~on_).astype("i1"),0]));print("measured on the music track: share %.3f, longest gap %.1f s"%(on_.mean(),(z_[1::2]-z_[::2]).max()/SR))
hf=lambda x:(lambda X,q:round(10*np.log10(X[q>2500].sum()/len(x)),1))(abs(np.fft.rfft(x.mean(1)))**2,np.fft.rfftfreq(len(x),1/SR));print("brightness of effects over 2.5 kHz, dB",hf(F),"high uses kept",sum(USED.values()),"of",sum(SEEN.values()));print("sfx under voice",round(l(F)-l(V),1))
Y=(V+b+F).astype("f8")
for _ in range(3):
    Y*=g(-17.01-l(Y));k=np.minimum(1,g(-1.8)/np.maximum(abs(Y).max(1),1e-9));Y*=uf(nf(k,481),241)[:,None]
print("sounds placed",PLACED-len(TL["acts"]));print("voice",round(l(V),1),"out(mono)",round(l(Y),1),"dur",round(D,1));wv.write("mix.wav",SR,(Y*32767).astype("i2"))
