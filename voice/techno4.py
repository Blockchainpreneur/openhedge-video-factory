"""Round 4 beds: built from what the user liked (tension, caceria, latido + deep Mixkit techno). No bells, no plucks, no pitch slides: every pattern restarts on the bar.
Same grid as techno3 (128 BPM, 8 bars, A). techno4.py <out>"""
import sys,pathlib;sys.path.insert(0,"/root/qv/estilo2");import techno3 as t3;from techno3 import *
def dub(ms,d=.34,c=1100):y=sum(np.sin(2*np.pi*hz(m+x)*k*T(d))/k for m in ms for x in(-.05,.05) for k in range(1,9))/len(ms);t=T(d);return lp(y,c)*np.exp(-t/.10)*np.minimum(1,t/.003)
def low(m,d=.12,c=260):t=T(d);return lp(np.tanh(2*np.sin(2*np.pi*hz(m)*t))*np.exp(-t/.055)*np.minimum(1,t/.002),c)
def shk(l=.05):t=T(l);return bp(rng.standard_normal(len(t)),5200,13000)*np.sin(np.pi*t/l)**2
def rim(f=600):
    if f<=700:return t3.rim(f)
    t=T(.06);return 2.2*bp(rng.standard_normal(len(t)),f*.75,f*2.6)*np.exp(-t/.0065)*np.minimum(1,t/.0003)
def build4(name):
    D,H,B,M=Tr(),Tr(),Tr(),Tr();ks=[];bars=range(BARS)
    def four():
        for b in bars:
            for q in range(4):s=b*16+q*4;ks.append(s);D.add(s,kick(),.95)
    def rum(g=.55,ns=lambda b:A):
        for b in bars:
            for i in(2,3,6,7,10,11,14,15):B.add(b*16+i,low(ns(b)),g)
    fill=lambda b,g=.16:[D.add(b*16+12+i*.5,rim(520+0*i),g+.03*i,(-1)**i*.4) for i in range(8)]
    oh=lambda g=.24:[H.add(b*16+i,hat(.045),g,.1) for b in bars for i in(2,6,10,14)]
    if name=="gancho":
        four();rum(.5);oh()
        for b in bars:
            for i in range(16):H.add(b*16+i,hat(.011),.13+.09*(i%4==0),(-1)**i*.3)
            for i in(3,6,11,14):B.add(b*16+i,acid(A+12,.09,280,700+170*b,.035,.26,3),.24)
            D.add(b*16+4,clap(),.32);D.add(b*16+12,clap(),.32)
        fill(3);fill(7)
    elif name=="intriga":
        for b in bars:
            for q,g in((0,1),(6,.6),(8,1)):ks.append(b*16+q);D.add(b*16+q,lp(kick(45,.3,1.6,0),340),.85*g)
            for i in E(7,16):H.add(b*16+i,rim(1500),.10,(-1)**i*.55)
            for i in range(16):H.add(b*16+i,shk(),.06+.05*(i%4==2),.2)
            for i in(3,11):M.add(b*16+i,dub([57,60,64],.3,650+90*b),.40)
        rum(.42);fill(7,.1)
    elif name=="mate":
        four();oh(.16)
        for b in bars:
            for n,f,p,g in((5,900,-.6,.13),(7,1350,.6,.10),(11,2100,.1,.06)):
                for i in E(n,16):H.add(b*16+i,rim(f),g,p)
            for i in(2,5,7,10,13,15):B.add(b*16+i,low(A,.10,420),.5)
        fill(7,.1)
    elif name=="caida2":
        line=[33,33,31,31,29,29,28,28]
        for b in bars:
            for q in(0,10):ks.append(b*16+q);D.add(b*16+q,kick(43,.5,2.8),1.0)
            D.add(b*16+8,clap(),.45);D.add(b*16+8,rim(330),.3)
            for i in range(16):H.add(b*16+i,hat(.012),.13*(1-.4*(i%2)),.3)
            for i in(2,3,5,6,7,11,12,13,14,15):B.add(b*16+i,low(line[b],.12,380),.62)
            M.add(b*16+4,dub([line[b]+24,line[b]+27,line[b]+31],.5,800),.36)
        fill(3);fill(7)
    elif name=="resultado":
        four();rum(.45);oh(.3);CH=[[57,60,64,67],[57,60,65,69]]
        for b in bars:
            for i in(3,6,11,14):M.add(b*16+i,dub(CH[(b//2)%2],.36,800+70*b),.6,(-1)**i*.2)
            for i in range(16):H.add(b*16+i,shk(),.08,-.2)
            D.add(b*16+4,clap(),.34);D.add(b*16+12,clap(),.34)
        fill(7)
    elif name=="profundo":
        four();rum(.5)
        for b in bars:
            M.add(b*16+3,dub([57,60,64,67],.5,700+60*b),.55);
            if b%2:M.add(b*16+10,dub([57,60,64,67],.5,520),.35)
            for i in(2,6,10,14):H.add(b*16+i,hat(.03,6000,11000),.17)
            for i in E(5,16):H.add(b*16+i,rim(700),.07,.5)
    elif name=="hipnosis":
        four();oh(.18)
        for b in bars:
            for i in range(16):
                if i%4:B.add(b*16+i,acid(A+[0,0,0,0,0,0,3,0,0,0,0,0,0,1,0,0][i],.10,190,420+380*np.sin(np.pi*b/7),.04,.3,2.6),.36)
                H.add(b*16+i,shk(),.07,.3)
            for i in E(3,8):D.add(b*16+i*2,rim(620),.12,-.4)
        fill(7,.1)
    elif name=="frenesi":
        four();rum(.42);oh(.26)
        for b in bars:
            for i in range(32):H.add(b*16+i*.5,hat(.007),.10+.07*(i%4==0),(-1)**i*.5)
            for i in E(11,16):D.add(b*16+i,rim(480),.15,(-1)**i*.5)
            for i in(4,12):D.add(b*16+i,clap(),.36)
            for i in(1,3,6,9,11,14):B.add(b*16+i,acid(A+(1 if i==14 else 0),.08,300,1100+200*b,.03,.24,3),.26)
        fill(3);fill(5);fill(7)
    k=duck(ks);y=D.x+H.x*(.6+.4*k)+hp(B.x.T,42).T*k+verb(delay(M.x,3,.5,.4),.32)*(.3+.7*k);y=hp(y.T,30).T;y=y*.70+.6*hp(y.T,320,1).T+.8*hp(y.T,2600,1).T;y/=np.percentile(np.abs(y),99.7);y=np.tanh(1.15*y);return y*.86/np.abs(y).max()
if __name__=="__main__":
    from concurrent.futures import ProcessPoolExecutor
    O=pathlib.Path(sys.argv[1]);L=["gancho","intriga","mate","caida2","resultado","profundo","hipnosis","frenesi"]
    with ProcessPoolExecutor(4) as ex:Rr=dict(zip(L,ex.map(build4,L)))
    for n,y in Rr.items():wv.write(O/f"{n}.wav",SR,(y*32767).astype("i2"));print(n,round(20*np.log10(np.sqrt((y**2).mean())),1),end=" ")
    for n in("latido","tension","caceria"):Rr[n]=wv.read(O/f"{n}.wav")[1]/32767.
    bt=N/BARS/4
    def join(parts,f):
        z=[]
        for n,s,e in parts:i=int(round((s%32)*bt))%N;m=int(round(e*bt))-int(round(s*bt));q=np.concatenate([Rr[n],Rr[n]])[i:i+m].copy();h=int(.012*SR);q[-h:]*=np.linspace(1,0,h)[:,None];z.append(q)
        wv.write(O/f,SR,(np.concatenate(z)*32767).astype("i2"))
    join((("gancho",16,23),("mate",23,31),("tension",31,38),("latido",38,47),("caceria",47,55),("resultado",55,60)),"demo4.wav")
    a=0;V=[]
    for n,b in(("intriga",8),("gancho",16),("mate",8),("tension",16),("caceria",16),("caida2",16),("latido",8),("resultado",16),("profundo",8)):V.append((n,a+(16 if b==16 and n!="caida2" else 0)-a%32*0,0));V[-1]=(n,b);a+=b
    z=[Rr[n][-int(b*bt):] if n not in("caida2",) else Rr[n][:int(b*bt)] for n,b in V];wv.write(O/"viaje4.wav",SR,(np.concatenate(z)*32767).astype("i2"));print("ok")
