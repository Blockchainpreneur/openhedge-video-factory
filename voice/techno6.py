"""Round 6 beds: siblings of `cursor` (techno5), the only round-5 bed the user kept. Same recipe: held resonant pulses on A over a straight floor, filter as the movement,
layers that enter and leave on the bar. All 132 BPM, 8 bars, A, so they join each other and cursor on any bar line. Six levels of energy, low to high:
vacio, puntero, nube, colmena, destello, chispa. Original: no note, line or sample of the reference tracks. No bells, plucks, chord stabs, endless glides or staircases.
`viaje6`: 58 s joining them with cursor. Box only: nice -n 19 /root/qv/yt/bin/python techno6.py <out> <reference.wav>"""
import sys,pathlib;sys.path[:0]=["/root/qv/estilo2/mus5","/root/qv/estilo2"];import techno3 as t3,techno4 as t4,techno5 as t5;from techno5 import *
NEW=dict.fromkeys(['vacio','puntero','nube','colmena','destello','chispa'],132)
def gates(f,floor=.05,tau=.08):
    """f(bar) -> 16 accents for that bar; soft edges, seamless"""
    N,S16=t5.N,t5.S16;e=np.full(N,floor)
    for b in range(BARS):
        for i,a in enumerate(f(b)):
            if a:
                p=int((b*16+i)*S16*SR);n=min(int(.5*SR),N-p);e[p:p+n]=np.maximum(e[p:p+n],floor+(a-floor)*np.exp(-np.arange(n)/SR/tau))
    return circ(lambda z:lp(z,90,1),e[:,None])
acc=lambda k,o=0,g=1.:[g*(1 if j%4 else .8) if j in E(k,16,o) else 0 for j in range(16)]
def curve(pts):
    """cut-off by bar (geometric), returning smoothly to the first value just before the loop closes"""
    x=np.exp(np.interp(t5.ST/16,np.arange(len(pts)),np.log(pts)));n=int(.04*SR);x[-n:]*=(x[0]/x[-1])**(.5-.5*np.cos(np.pi*np.arange(n)/n));return x
def build6(name,target):
    grid(NEW[name]);ix=list(NEW).index(name);t3.rng=np.random.default_rng(150+ix);t4.rng=np.random.default_rng(190+ix)
    D,H,B=Tr(),Tr(),Tr();ks=[];bars=range(BARS);G=np.zeros((t5.N,2))
    def kk(b,pat,**k):
        for q,g in pat:ks.append(b*16+q);D.add(b*16+q,kick(**k),.95*g)
    def rum(b,pat,g=.32):[B.add(b*16+i,low(A),g) for i in pat]
    def rims(b,k,f,g,o=0):[H.add(b*16+i,rim(f),g,(-1)**i*.55) for i in E(k,16,o)]
    def oh(b,g=.16):[H.add(b*16+i,hat(.04),g,.1) for i in(2,6,10,14)]
    def sh(b,g=.07,p=.25):[H.add(b*16+i,shk(),g*(1.3 if i%4==2 else .85),p) for i in range(16)]
    fill=lambda b,g=.09:[D.add(b*16+12+i*.5,rim(520),g+.02*i,(-1)**i*.4) for i in range(8)]
    F4=((0,1),(4,1),(8,1),(12,1))
    run=lambda b:[0,.8,1,.8]*4                                       # cursor's running pulse, open on every beat for the kick
    cross=lambda b:[1,0,0,.8,0,0,1,0,0,.8,0,0,1,0,.7,0]              # 3+3+3+3+4
    late=lambda b:[0,0,1,0,.8,0,0,1,0,.8,0,0,1,0,0,.8]
    on=lambda f,*bb:(lambda b:f(b) if b in bb else [0]*16);R8=range(8);flo=[0]*8
    def tick(b,g=.08):[H.add(b*16+i,hat(.009),g,(-1)**i*.4) for i in range(16)]
    if name=="vacio":                                                # the floor drops out: two soft hits a bar, the pulse almost alone, filter low
        fc=curve([250,270,300,340,390,440,400,320,250]);G=.52*drone(45,fc)*gates(run,.14,.08)+.36*drone(52,fc)*gates(on(cross,2,3,4,5,6,7),.05,.12)
        for b in bars:kk(b,((0,1),(10,.7)),f=44,d=.32,drive=1.8,cl=.1);sh(b,.05);rum(b,(3,6,11,14),.26);rims(b,3,560,.07)
    elif name=="puntero":                                            # calm floor, pulse and answer, one new thing every two bars
        fc=curve([260,280,330,380,450,530,600,640,260]);G=.46*drone(45,fc)*gates(run,.12,.07)+.42*drone(52,fc)*gates(on(late,2,3,4,5,6,7),.05,.08)
        for b in bars:
            kk(b,F4);sh(b,.05);rum(b,(3,6,11,14))
            if b>3:oh(b,.13)
            if b>5:rims(b,5,560,.09)
        fill(7,.06)
    elif name=="nube":                                               # broken floor, the filter opens to the middle and closes again
        fc=curve([280,360,480,640,800,640,480,360,280]);G=.46*drone(45,fc)*gates(run,.10,.08)+.42*drone(52,fc)*gates(cross,.06,.10)+.36*drone(57,fc)*gates(on(late,3,4,5),.03,.07)
        for b in bars:kk(b,((0,1),(6,.65),(8,1),(14,.5)),f=45,d=.32,drive=2.0,cl=.15);sh(b,.07,-.2);rum(b,(3,4,10,11));rims(b,7,540,.09);oh(b,.12)
        fill(7,.07)
    elif name=="colmena":                                            # everything in from the first bar and steady: the one for long explanations
        fc=curve([560,620,680,620,560,620,680,620,560]);G=.44*drone(45,fc)*gates(run,.10,.06)+.40*drone(52,fc)*gates(cross,.05,.08)+.36*drone(57,fc)*gates(late,.04,.06)
        for b in bars:kk(b,F4);sh(b,.07);oh(b,.17);rum(b,(3,6,11,14));rims(b,7,560,.09,b%2);tick(b,.06)
        fill(7,.08)
    elif name=="destello":                                           # brighter top; half a bar of air at the end, then back in
        fc=curve([420,460,520,600,700,820,950,560,420]);G=.42*drone(45,fc)*gates(run,.08,.06)+.40*drone(57,fc)*gates(on(cross,0,1,2,3,4,5,6),.04,.07)+.34*drone(64,fc)*gates(on(late,4,5,6),.03,.06)
        for b in bars:
            kk(b,F4 if b<7 else((0,1),(8,.8),(12,.9),(14,.9)));sh(b,.08);rum(b,(3,6,11,14));rims(b,9,640,.10);tick(b,.12 if b<7 else .06);oh(b,.20 if b<7 else .08)
            D.add(b*16+4,clap(),.12);D.add(b*16+12,clap(),.12)
        fill(7,.10)
    elif name=="chispa":                                             # the peak: rolling low end, 32nd ticks, claps, filter pumping every two bars
        fc=curve([560,900,560,920,600,960,640,1000,560]);G=.44*drone(45,fc)*gates(run,.08,.05)+.40*drone(52,fc)*gates(cross,.04,.06)+.38*drone(57,fc)*gates(late,.04,.05)
        for b in bars:
            kk(b,F4);sh(b,.09);oh(b,.24);rum(b,(2,3,6,7,10,11,14,15),.34);rims(b,11,600,.09)
            [H.add(b*16+i*.5,hat(.007),.09+.05*(i%4==0),(-1)**i*.45) for i in range(32)];D.add(b*16+4,clap(),.17);D.add(b*16+12,clap(),.17)
        fill(3,.08);fill(7,.11)
    k=soft(duck(ks,.66));y=D.x+H.x*(.6+.4*k)+circ(lambda z:hp(z,42),B.x)*k+circ(lambda z:hp(z,85),verb(G,.10))*(.3+.7*k)
    return master(y,target)
if __name__=="__main__":
    from concurrent.futures import ProcessPoolExecutor
    O=pathlib.Path(sys.argv[1]);tg=lufs(wv.read(sys.argv[2])[1]/32767.)
    with ProcessPoolExecutor(2) as ex:R=dict(zip(NEW,ex.map(build6,NEW,[tg]*len(NEW))))
    for n,y in R.items():wv.write(O/f"{n}.wav",SR,np.round(y*32767).astype("i2"));print(n,round(lufs(y),2),end=" ")
    # journey on the bar, 8 ms crossfades, closes on itself: calm, build, peak, air, build, peak
    grid(132);R["cursor"]=wv.read("/root/qv/estilo2/mus5/cursor.wav")[1]/32767.
    P=[("puntero",0,4),("cursor",4,4),("colmena",0,4),("chispa",4,4),("vacio",2,4),("nube",0,4),("destello",0,8)];bar=t5.N/BARS;h=int(.008*SR);w=np.linspace(0,1,h)[:,None];z=[]
    for j,(n,s,c) in enumerate(P):
        a=int(round(s*bar));q=R[n][a:int(round((s+c)*bar))].copy();m,s2,_=P[(j+1)%len(P)];q[-h:]=q[-h:]*(1-w)+np.roll(R[m],h-int(round(s2*bar)),0)[:h]*w;z.append(q)
    wv.write(O/"viaje6.wav",SR,np.round(np.concatenate(z)*32767).astype("i2"));print("target",round(tg,2),"ok")
