"""One-minute test: voice + one relaxed bed + few soft effects."""
import json,sys,numpy as np,scipy.io.wavfile as wv
from scipy.ndimage import uniform_filter1d as uf,maximum_filter1d as xf,minimum_filter1d as nf
sys.path.insert(0,"/root/qv/estilo2");import master as M
SR=48000;J=json.load(open("seda.json"));D=J["end"]+1.1;N=int(D*SR);g=lambda d:10**(d/20);P="/root/qv/estilo2/pub/"
def rd(p):
    sr,x=wv.read(p);x=x.astype("f4")/(np.iinfo(x.dtype).max if x.dtype.kind=="i" else 1);x=x if x.ndim==2 else np.stack([x,x],1)
    if sr!=SR:
        from scipy.signal import resample_poly;q=np.gcd(SR,sr);x=resample_poly(x,SR//q,sr//q,axis=0)
    return x
V=np.zeros((N,2),"f4");F=V.copy()
def add(b,x,t,a=1):
    i=int(t*SR);x=x[:N-i];b[i:i+len(x)]+=x*a
add(V,rd("a01.wav"),J["01"]["start"]);
c=lambda n,k:J[n]["start"]+J[n]["cues"][k]
# ---- hectic layer: every entry is an event that is visible on screen. "<act><cue><+frames> sound level[ p]": level = dB of its loudest 10 ms, p = the loudest point lands on the event
G16=60/128/4
def lvl(x):
    m=x.mean(1);w=480;e=np.sqrt(np.convolve(m*m,np.ones(w)/w,"same"));return e.max(),int(e.argmax())
BK={};FL=np.zeros((N,2),"f4");LOW,HIGH,BED=4.5,-4.5,-3   # user 2026-12-23: music a bit lower, mid and high effects lower, deep effects louder
def deep(x):   # share of the energy under 250 Hz
    X=abs(np.fft.rfft(x.mean(1)))**2;q=np.fft.rfftfreq(len(x),1/SR);return X[q<250].sum()/X.sum()
def hit(t,n,db,pk=0):
    if n not in BK:x=rd(P+f"snd/{n}.wav");BK[n]=(x,)+lvl(x)+(deep(x),)
    x,m,k,dp=BK[n];t-=k/SR if pk else 0
    if t<0:x=x[int(-t*SR):];t=0
    add(FL if dp>.5 else F,x,t,g(db+(LOW if dp>.5 else HIGH))/m)
def train(t0,t1,s0,s1,db0,db1,names=("tick","tick_hi")):
    """clicks on the music grid, from every s0 sixteenths to every s1, getting louder"""
    q=np.ceil(t0/G16-1e-6);n=0
    while q*G16<t1-.02:
        z=(q*G16-t0)/(t1-t0);hit(q*G16,names[n%len(names)],db0+(db1-db0)*z+(1.5 if n%4==0 else 0));q+=max(.5,round((s0+(s1-s0)*z)*2)/2);n+=1
T=lambda k,f=0:c(k[:2],k[2])+f/30
SC="""01a0 sub -13|01a0 snap -15|01a4 canicas -19|01a24 cartas -21|01a40 canicas -22|01b0 seco -13|01b2 rafaga -20|01b20 cartas -22|01b30 latido -15
01c0 sello -13|01c2 cerrojo -16|01c30 latido -15|01c46 latido -15|01d0 seco -13|01d2 teletipo -20|01d34 geiger -21|01d68 doble -13|01e0 sub -13|01e1 obturador -15|01e3 rafaga -20|01e48 tock -13|01f0 martillo -12|01f1 cremallera -20|01f14 sello -13
01g0 seco -13|01g1 cartas -18|01g26 cremallera -19|01g42 tock -13|01g62 latido -15|01h0 seco -13|01h1 obturador -14|01h2 cartas -19|01h40 cremallera -19|01h56 tock -13|01h74 latido -15
01i0 seco -13|01i2 persiana -20|01i8 trote -17|01i44 trote -17|01i80 trote -17|01i104 redoble -20|01j0 martillo -11|01j3 sello -12|01j16 cremallera -19|01j20 derrumbe -21|01j46 latido -14|01j60 latido -14
01k0 sub -12|01k0 obturador -13|01k3 obturador -17|01k26 geiger -20|01k60 latido -15|01k78 geiger -21|01k100 latido -15|01k120 rafaga -21|01l0 sub -11|01l2 obturador -16|01l28 latido -13|01l42 latido -13|01l56 latido -13|01l70 latido -12|01l84 latido -12
01m0 seco -12|01m2 rafaga -19|01m24 cartas -20|01m44 persiana -21|01n0 seco -13|01n2 canicas -20|01n40 canicas -21|01n76 canicas -21|01n104 redoble -19 p|01o0 sello -10|01o0 sub -13|01o3 palmada -17|01p0 cerrojo -14|01p1 seco -13|01p24 latido -14|01p32 teletipo -21|01p50 latido -14|01p72 latido -14
01q0 seco -13|01q1 rafaga -20|01q14 tock -13|01q24 tock -12|01q38 sello -11|01r0 sub -13|01r1 cartas -19|01r24 seco -11|01r24 run_fast -19 p|01s0 doble -13|01s6 trote -22|01s40 snap -12 p|01s41 sub -13|01s42 palmada -17|01s60 canicas -22|01s72 latido -15
01t0 sub -12|01t1 zoom -17|01t6 burbujas -19|01t30 burbujas -20|01t62 seco -13|01t62 obturador -16|01t64 teletipo -20|01t104 doble -11|01t105 derrumbe -20|01t137 redoble -17 p|01t137 sello -10|01t137 sub -12|01t153 canicas -22|01t172 rafaga -22|01t180 latido -14|01t194 latido -14
01u0 seco -13|01u1 obturador -15|01u40 doble -13|01u42 teletipo -20|01u72 cartas -21|01v0 sub -13|01v1 trote -16|01v4 geiger -21|01v26 trote -16|01v40 palmada -15 p"""
import re
for e in re.split(r"[|\n]",SC):
    k,n,db,*p=e.split()
    if n!="x":hit(T(k[:3],int(k[3:])),n,float(db),bool(p))
train(T("01a",4),T("01a",44),.5,1,-19,-25)       # circles filling
train(T("01c",3),T("01c",58),1,.5,-24,-19)        # 48 jumps of the night
train(T("01d",4),T("01d",68),1,.5,-25,-19)
train(T("01e",4),T("01e",48),1,1,-24,-20)
train(T("01i",6),T("01j"),1,.5,-26,-19)
train(T("01k",28),T("01k",124),1,1,-26,-23)       # random walks
train(T("01m",2),T("01m",54),1,.5,-24,-18)        # the tree grows
train(T("01n",2),T("01n",104),.5,.5,-26,-18)      # 1,585 tries
train(T("01p",30),T("01p",88),1,.5,-25,-20)       # inside the maze
train(T("01q",2),T("01q",38),1,.5,-24,-19)
train(T("01r",2),T("01r",23),.5,.5,-26,-18)
train(T("01t",4),T("01t",58),2,1,-25,-22)
train(T("01t",64),T("01t",128),1,.5,-25,-19)
for n in range(13):hit(T("01u",12+n*2.4),"tock" if n in(1,8,9) else "tick",-15 if n in(1,8,9) else -18)
train(T("01v",2),T("01v",40),1,.5,-25,-19)
l=lambda x:M.lufs(x.mean(1).astype("f8"));cut=int(c("01","m")*SR);b=rd(P+"mus/night.wav")[:N].copy();b*=g(-14.5-l(b));t2=rd(P+"mus/intriga.wav");t2=np.take(t2*g(-14.5-l(t2)),np.arange(N-cut)%len(t2),axis=0);b[cut:]=t2;h=int(.2*SR);b[cut-h:cut]*=np.linspace(1,0,h)[:,None];env=uf(xf((abs(V[:,0])>g(-42)).astype("f4"),int(.35*SR)),int(.18*SR));b*=(g(-8.5)*g(-5.5*env))[:,None];b[-int(1.6*SR):]*=np.linspace(1,0,int(1.6*SR))[:,None]**1.5
print("deep:",*[f"{n}:{v[3]:.2f}" for n,v in sorted(BK.items(),key=lambda z:-z[1][3])]);F*=g(-3*env)[:,None];b*=g(BED);print("deep layer",round(l(FL),1),"mid/high layer",round(l(F),1),"bed",round(l(b),1));F=F+FL
for h in (T("01t",137),T("01o",0)):   # a breath of silence in the music before the two biggest hits
    i=int(h*SR);b[i-int(.12*SR):i]*=.15
print("sfx",round(l(F),1),"under voice",round(l(F)-l(V),1));wv.write("sfx_only.wav",SR,(np.clip(F,-1,1)*32767).astype("i2"));Y=(V+b+F).astype("f8")
for _ in range(3):
    Y*=g(-17.01-l(Y));k=np.minimum(1,g(-1.5)/np.maximum(abs(Y).max(1),1e-9));Y*=uf(nf(k,481),241)[:,None]
print("voice",round(l(V),1),"bed",round(l(b),1),"out(mono)",round(l(Y),1));wv.write("mix.wav",SR,(Y*32767).astype("i2"))
