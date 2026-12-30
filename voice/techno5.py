"""Round 5 beds: hypnotic electronic beds that climb or drop INSIDE the groove (no riser/suck effects, no bells, no plucks, no chords).
Same grid as techno3/4 (128 BPM, 8 bars, 15.000 s, A), so they alternate with the approved beds on any bar line. For videos AFTER `astra`.
Up: ascenso, escalera, turbina. Down: abismo, sumidero, frenado. Up and back: marea, pendulo. Journey: viaje5 (60 s).
Two extras at other tempos, character (never notes) taken from measuring the music under the Clicky demos: cursor (132 BPM, up, layers enter one by one),
enjambre (170 BPM with half-time floor, down, dense interlocking mids). They cannot be beat-matched with the 128 BPM beds: separate them with a hard cut or silence.
Run on the box only: nice -n 15 /root/qv/yt/bin/python techno5.py <out> [reference.wav for loudness]"""
import sys,pathlib;sys.path.insert(0,"/root/qv/estilo2");import techno3 as t3,techno4 as t4;from techno4 import *
L=["ascenso","escalera","turbina","abismo","sumidero","frenado","marea","pendulo"];X=dict(cursor=132,enjambre=170)
def grid(bpm):
    """switch the whole synth (also techno3's helpers) to a tempo"""
    global N,S16,DUR,TT,ST
    S16=60/bpm/4;N=int(round(BARS*16*S16*SR));t3.S16,t3.N=S16,N;t4.S16,t4.N=S16,N;DUR=N/SR;TT=np.arange(N)/SR;ST=TT/S16
grid(128)
def drone(m,fc,off=.3):
    """held saw tone, whole number of cycles per loop, with a resonant low-pass that follows the curve fc"""
    f=round(hz(m)*DUR)/DUR;return np.stack([sum(np.sin(2*np.pi*k*f*TT+k*ch*off)/k**.8*((1-.55*(k<2))/(1+(k*f/fc)**6)**.5+2.2*np.exp(-((k*f/fc-1)/.25)**2)) for k in range(1,16)) for ch in(0,1)],1)
def octs(semi,d,c,s=.8):
    """one pulse made of octaves: which octave it is stays ambiguous, so a staircase of these can fall forever"""
    t=T(d);y=sum(np.exp(-.5*(np.log2(55*2**(k+semi/12)/c)/s)**2)*np.sin(2*np.pi*55*2**(k+semi/12)*t) for k in range(0,7));return np.tanh(1.4*y)*np.exp(-t/.09)*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.02)
def circ(f,x):return f(np.concatenate([x,x]).T).T[N:]              # filter with a full loop of warm-up: the state at the seam matches
def glide(d,c=245,s=.95,fb=55.,off=.45):
    """Shepard-Risset: octave partials move one octave (d=+1 up, -1 down) in one loop; partial k ends exactly, in phase, where k+d began"""
    ks=list(range(-2,8));ks=ks if d>0 else ks[::-1];out=np.zeros((N,2));ph=0.
    for k in ks:
        f=fb*2.**k;w=2*np.pi*f*DUR/(d*np.log(2));p=ph+w*(2.**(d*TT/DUR)-1);o=np.log2(f*2.**(d*TT/DUR)/c)/s;a=np.exp(-.5*o*o)
        for ch in(0,1):out[:,ch]+=a*np.sin(p+ch*off)
        ph=(ph+w*(2.**d-1))%(2*np.pi)
    return np.tanh(1.3*out)
def gate(pat,floor=.25,tau=.10):
    """16-step pulse; pat = 16 accents"""
    i=np.floor(ST+1e-9).astype(int);last=np.zeros(N);amp=np.zeros(N);on=[j for j in range(128) if pat[j%16]]
    e=np.full(N,floor)
    for j in on:
        a=int(j*S16*SR);n=min(int(.5*SR),N-a);t=np.arange(n)/SR;e[a:a+n]=np.maximum(floor,(floor+(pat[j%16]-floor)*np.exp(-t/tau)))
    k=int(.003*SR);return circ(lambda z:lp(z,90,1),e[:,None])       # soft edges, no clicks
def sweep(m,d,fc,q=.22,res=3.6):
    """acid note whose resonant peak carries the movement: the fundamental is held back so the filter is what you hear opening or closing"""
    t=T(d);f=hz(m);y=np.zeros_like(t);c=fc*(.75+.25*np.exp(-t/.05))
    for k in range(1,28):r=k*f/c;y+=np.sin(2*np.pi*k*f*t)/k**.6*(.35/(1+r**6)**.5+res*np.exp(-((r-1)/q)**2))
    return np.tanh(.55*y)*np.minimum(1,t/.003)*np.minimum(1,(d-t)/.02)*np.exp(-t/.12)
def soft(k):w=np.hanning(int(.004*SR));w/=w.sum();n=len(w);return np.convolve(np.concatenate([k[-n:,0],k[:,0],k[:n,0]]),w,"same")[n:-n][:,None]  # ducking without a one-sample step
def kw(x):
    from scipy.signal import bilinear,lfilter
    b1,a1=[1.53512485958697,-2.69169618940638,1.19839281085285],[1,-1.69065929318241,.73248077421585];b2,a2=[1,-2,1],[1,-1.99004745483398,.99007225036621]
    return lfilter(b2,a2,lfilter(b1,a1,x,axis=0),axis=0)
def lufs(x):
    z=kw(np.concatenate([x,x]))[len(x):]**2;w=int(.4*SR);h=int(.1*SR);p=np.array([z[i:i+w].mean(0).sum() for i in range(0,len(z)-w+1,h)]);l=-.691+10*np.log10(p+1e-12);p=p[l>-70];r=-.691+10*np.log10(p.mean())-10
    return -.691+10*np.log10(p[-.691+10*np.log10(p)>r].mean())
def master(y,target):
    y=circ(lambda z:hp(z,30),y);y=.85*y+.35*circ(lambda z:hp(z,320,1),y)+.7*circ(lambda z:hp(z,5000,1),y)-.45*circ(lambda z:bp(z,1300,3600,1),y)
    y/=np.percentile(np.abs(y),99.7);lo,hi=.05,6.
    f=lambda g:(lambda q:q*.84/np.abs(q).max())(np.tanh(g*y))
    for _ in range(14):
        m=(lo+hi)/2
        if lufs(f(m))<target:lo=m
        else:hi=m
    q=f(m);return q*min(1,10**((target-lufs(q))/20))
def build5(name,target=-14.):
    grid(X.get(name,128));ix=(L+list(X)).index(name);t3.rng=np.random.default_rng(50+ix);t4.rng=np.random.default_rng(90+ix)
    D,H,B,M=Tr(),Tr(),Tr(),Tr();ks=[];bars=range(BARS);G=np.zeros((N,2))
    def four():
        for b in bars:
            for q in range(4):s=b*16+q*4;ks.append(s);D.add(s,kick(),.95)
    def broken(pat):
        for b in bars:
            for q,g in pat:ks.append(b*16+q);D.add(b*16+q,kick(45,.32,2.0,.15),.95*g)
    def rum(g,pat=(2,3,6,7,10,11,14,15)):
        for b in bars:
            for i in pat:B.add(b*16+i,low(A),g)
    def sh(g=.07,p=.3):
        for i in range(128):H.add(i,shk(),g*(1.3 if i%4==2 else .85),p)
    def oh(g=.18):
        for b in bars:
            for i in(2,6,10,14):H.add(b*16+i,hat(.045),g,.1)
    fill=lambda b,g=.10:[D.add(b*16+12+i*.5,rim(520),g+.02*i,(-1)**i*.4) for i in range(8)]
    dot=[1,0,.55,1,0,.55,1,0,.55,1,0,.55,1,.6,1,.6]                 # 3+3+3+3+2+2, lands on the bar
    if name=="ascenso":                                              # endless climb over a straight floor
        four();rum(.34);oh(.18);sh()
        G=glide(+1)*gate(dot)*.85
        for b in bars:
            for i in E(5,16):H.add(b*16+i,rim(620),.09,(-1)**i*.5)
        fill(7)
    elif name=="abismo":                                             # endless fall over a broken floor
        broken(((0,1),(6,.65),(8,1),(14,.55)));rum(.34,(2,3,4,10,11,12));sh(.08,-.2)
        G=glide(-1,235)*gate([1,.6,0,1,.6,0,1,.6,0,1,.6,0,1,0,.8,.6],.3,.12)*.9
        for b in bars:
            for i in E(7,16):H.add(b*16+i,rim(480),.09,(-1)**i*.55)
            D.add(b*16+12,clap(),.18)
        fill(7)
    elif name=="escalera":                                           # one semitone up per bar, last 16th already on the next step
        four();oh(.18);sh()
        for b in bars:
            for i in range(16):
                r=A+(b if i<15 else(b+1)%8)
                if i%4:B.add(b*16+i,acid(r,.10,190,380+45*b,.04,.3,2.6),.36)
                if i in(3,6,11,14):M.add(b*16+i,acid(r+12,.10,200,420+40*b,.04,.32,2)*.5,.34,(-1)**i*.35)
            for i in E(3,8):D.add(b*16+i*2,rim(620),.10,-.4)
        fill(7)
    elif name=="sumidero":                                           # one semitone down per bar, groups of three
        broken(((0,1),(4,.8),(8,1),(12,.8)));sh(.08,-.3)
        for b in bars:
            for i in range(16):
                r=A+12-(b if i<15 else(b+1)%8)
                if i%4:B.add(b*16+i,acid(r,.10,180,560-40*b,.045,.3,2.6),.34*(1.15 if i%3==0 else .8))
            for i in E(9,16):H.add(b*16+i,rim(430),.08,(-1)**i*.6)
            for i in(2,10):H.add(b*16+i,hat(.05),.17,.2)
            for i in(6,14):B.add(b*16+i,low(A),.4)
        fill(7)
    elif name in("turbina","frenado"):                               # Euclidean pulses 3>16 with the filter opening, or 16>3 closing
        up=name=="turbina";K=[3,4,5,7,9,11,13,16];four();sh(.07,.3 if up else -.3);rum(.30)
        for b in bars:
            z=b if up else 7-b;n=K[z]
            for i in E(n,16):
                x=(z+(i/16 if up else 1-i/16))/8;c=200*2**(2.2*x)
                B.add(b*16+i,sweep(A+12,.11 if up else .11+.02*b,c),.50*(9/n)**.3,(-1)**i*.12)
                H.add(b*16+i,rim(560 if up else 460),.10*(8/n)**.3,(-1)**i*.55)
            for i in(2,6,10,14):H.add(b*16+i,hat(.045),.10+.015*z,.1)
        if up:fill(7)
    elif name=="marea":                                              # a gated low tone swells up a fifth and back; cycles of 5 and 7 phase over it
        four();sh(.07,.2);rum(.32);oh(.14)
        z=.5-.5*np.cos(2*np.pi*TT/DUR);f=hz(A+12+7*z);f*=round(f.sum()/SR)/(f.sum()/SR);p=2*np.pi*(np.cumsum(f)-f[0])/SR;fc=240+620*z
        for ch in(0,1):G[:,ch]=sum(np.sin(k*(p+ch*.3))/k/(1+(k*f/fc)**4)**.5 for k in range(1,13))
        G=np.tanh(1.5*G)*gate([0,.7,1,.7,0,1,.7,1,0,.7,1,.7,0,1,.7,1],.18,.08)*.72
        for i in range(0,128,5):H.add(i,rim(600),.12,-.6)
        for i in range(0,128,7):H.add(i,rim(450),.12,.6)
    elif name=="pendulo":                                            # four steps up, four back, density follows
        broken(((0,1),(6,.6),(8,1),(12,.8)));sh(.08,.2);oh(.15)
        for b in bars:
            u=[0,1,2,3,4,3,2,1][b];nx=[1,2,3,4,3,2,1,0][b]
            for i in range(16):
                if i%4:B.add(b*16+i,acid(A+(u if i<15 else nx),.10,190,360+110*u,.045,.3,2.6),.36)
            for i in E(5+2*u,16):H.add(b*16+i,rim(500),.13*(5/(5+2*u))**.3,(-1)**i*.5)
            for i in(3,11):M.add(b*16+i,acid(A+12+u,.12,200,380+90*u,.05,.3,2)*.5,.34,.3)
        fill(7,.08)
    elif name=="cursor":                                             # nearly empty at first, one more held pulse every two bars while the filter opens
        four();sh(.05,.2);fc=230*2**(2.0*ST/128);n=int(.04*SR);fc[-n:]*=(fc[0]/fc[-1])**(.5-.5*np.cos(np.pi*np.arange(n)/n));up=lambda b0:np.clip((ST-b0*16)/2,0,1)[:,None]*np.clip((128-ST)/.25,0,1)[:,None]
        G=drone(A+12,fc)*gate([0,.8,1,.8,0,.8,1,.8,0,.8,1,.8,0,.8,1,.8],.12,.07)*.42+drone(A+19,fc)*gate([1,0,0,.8,0,0,1,0,0,.8,0,0,1,0,.7,0],.06,.09)*up(2)*.50+drone(A+24,fc*1.15)*gate([0,0,1,0,.8,0,0,1,0,.8,0,0,1,0,0,.8],.05,.07)*up(4)*.58
        for b in bars:
            for i in(3,6,11,14):B.add(b*16+i,low(A),.34)
            if b>1:
                for i in(2,6,10,14):H.add(b*16+i,hat(.04),.16,.1)
            if b>3:
                for i in E(7,16):H.add(b*16+i,rim(560),.09,(-1)**i*.5)
            if b>5:
                for i in range(16):H.add(b*16+i,hat(.009),.09,(-1)**i*.4)
        fill(7,.08)
    elif name=="enjambre":                                           # endless staircase down in minor thirds, two interlocking streams, half-time floor
        broken(((0,1),(10,.8)));sh(.08,-.2)
        for b in bars:
            st=-3*(b//2)
            for i in E(9,16):M.add(b*16+i,octs(st,.16,190,.7),.34,-.35)
            for i in E(7,16,2):M.add(b*16+i,octs(st,.14,280,.5),.26,.4)
            for i in(2,3,6,7,12,13,15):B.add(b*16+i,low(A),.32)
            D.add(b*16+8,clap(),.24);D.add(b*16+8,rim(330),.22)
            for i in E(5,16):H.add(b*16+i,rim(500),.08,(-1)**i*.6)
            for i in(4,12):H.add(b*16+i,hat(.04),.15,.2)
        fill(7,.08)
    k=soft(duck(ks,.68));y=D.x+H.x*(.6+.4*k)+circ(lambda z:hp(z,42),B.x)*k+verb(delay(M.x,3,.45,.3),.22)*(.3+.7*k)+circ(lambda z:hp(z,75),G)*(.25+.75*k)
    return master(y,target)
if __name__=="__main__":
    from concurrent.futures import ProcessPoolExecutor
    O=pathlib.Path(sys.argv[1]);O.mkdir(parents=True,exist_ok=True);tg=lufs(wv.read(sys.argv[2])[1]/32767.) if len(sys.argv)>2 else -14.
    with ProcessPoolExecutor(3) as ex:R=dict(zip(L+list(X),ex.map(build5,L+list(X),[tg]*(len(L)+len(X)))))
    sv=lambda n,y:wv.write(O/f"{n}.wav",SR,np.round(y*32767).astype("i2"))
    for n,y in R.items():sv(n,y);print(n,round(lufs(y),2),end=" ")
    # journey: (bed, first bar, bars); up, down, up, down...; 8 ms crossfade that ends exactly on the bar, also from the end back to the start
    P=[("ascenso",0,4),("abismo",4,4),("escalera",0,8),("sumidero",0,8),("turbina",4,4),("frenado",4,4)];bar=N//BARS;h=int(.008*SR);w=np.linspace(0,1,h)[:,None];z=[]
    for j,(n,s,c) in enumerate(P):
        q=R[n][s*bar:(s+c)*bar].copy();m,s2,_=P[(j+1)%len(P)];pre=np.roll(R[m],-(s2*bar)+h,0)[:h];q[-h:]=q[-h:]*(1-w)+pre*w;z.append(q)
    sv("viaje5",np.concatenate(z));print("target",round(tg,2),"ok")
