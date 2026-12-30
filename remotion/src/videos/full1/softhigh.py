"""High-pitched effects tire the ear (user 2026-12-24): 60% fewer of them, the long ones cut short, less brightness. Mid and deep effects untouched."""
import numpy as np
from collections import Counter
from scipy.signal import butter,sosfilt
HIGH={"cartas","persiana","geiger","palmada","teletipo","cremallera","tick_hi"}
SEEN=Counter();USED=Counter()
def skip(n):
    """keeps 2 of every 5 uses of each high sound"""
    if n not in HIGH:return False
    k=SEEN[n]%5;SEEN[n]+=1
    if k in(0,3):USED[n]+=1;return False
    return True
def tame(n,x,SR=48000):
    if n not in HIGH:return x
    lo=sosfilt(butter(2,3000,"low",fs=SR,output="sos"),x,axis=0).astype("f4");x=lo+.4*(x-lo)
    m=int(.34*SR)
    if len(x)>m:x=x[:m].copy();f=int(.14*SR);x[-f:]*=np.linspace(1,0,f)[:,None]**1.5
    return x.astype("f4")
cutdb=lambda n:-3 if n in HIGH else 0
def patch(src):
    for a,b in(('def hit(t,n,db,pk=0):\n','def hit(t,n,db,pk=0):\n    if skip(n):return\n'),('x=rd(P+f"snd/{n}.wav")','x=tame(n,rd(P+f"snd/{n}.wav"))'),('g(db+(LOW','g(db+cutdb(n)+(LOW')):
        assert src.count(a)==1,a;src=src.replace(a,b)
    return src
