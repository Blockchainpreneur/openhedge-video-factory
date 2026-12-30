"""The rule and the typical mistakes, defined before the seal is opened. mist(q,...) runs unchanged on both periods."""
from lib import *
def sig(q,n=3): return ((q.c<q.c.shift()).rolling(n).sum()==n).values
def RULE(q): return hold_state(sig(q),(q.c>q.h.shift()).values)
def confirm(q):
    """after three red closes, wait for a green close before buying"""
    e=sig(q);g=(q.c>q.c.shift()).values;x=(q.c>q.h.shift()).values;s=0;arm=0;out=np.zeros(len(q))
    for i in range(len(q)):
        if s: 
            if x[i]: s=0
        elif arm and g[i]: s=1;arm=0
        if e[i] and not s: arm=1
        out[i]=s
    return out
def stop(q,w,pc):
    """same trades with a stop pc below the entry open; a gap through the stop fills at the open. Returns daily net like run()"""
    x=run(q,w).copy();o,l=q.o.values,q.l.values;T=len(x);net=x.net.values.copy();W=x.w.values;b=x.bill.values;ent=0;dead=False;hits=0
    for i in range(T):
        t=i+1
        if W[i]==0: ent=0;dead=False;continue
        if W[i] and (i==0 or W[i-1]==0): ent=o[t]
        fee=(1-FEE) if i==0 or W[i-1]==0 else 1
        if dead: net[i]=b[i];continue
        S=ent*(1-pc)
        if o[t]<=S: net[i]=(1-FEE)*(1+b[i])-1;dead=True;hits+=1       # gap: sold at this open
        elif l[t]<=S: net[i]=fee*(S/o[t])*(1-FEE)-1;dead=True;hits+=1
        else: net[i]=fee*(o[t+1]/o[t])-1
    # exit fee of trades that end normally
        # charged on the first flat day by run(); after a stop it was already paid there, a 0.02% double count against the stop version
    x["net"]=net;return x,hits
def lever(q,w,k=3,spread=.00778,fee=.0095):
    x=run(q,w).copy();on=x.w.values>0;r=k*x.mkt-(k-1)*(x.bill+spread/252)-fee/252
    d=np.abs(np.diff(np.r_[0,x.w.values]));x["net"]=np.where(on,(1-d*FEE)*(1+r)-1,(1-d*FEE)*(1+x.bill)-1);return x
def grid(q):
    """1,296 rules an eager AI could try: red days, exit, minimum fall, time limit, volatility filter"""
    v=vol(q,20);v2=vol(q,250);c=q.c;up=c>c.shift();out={}
    X={"green":up,"high":c>q.h.shift(),"2green":up.rolling(2).sum()==2,"ibs8":ibs(q)>.8,"5dhigh":c>=c.rolling(5).max(),"never":up&False}
    for n in range(1,7):
        for xn,x in X.items():
            for m in (0,.01,.02,.04):
                e0=pd.Series(sig(q,n),q.index)&((c/c.shift(n)-1)<-m)
                for k in (3,5,10):
                    for vf,ve in (("all",True),("calm",v<v2),("loud",v>v2)):
                        out[n,xn,m,k,vf]=hold_state((e0&ve).values,x.values,k)
    return out
def sh(x):
    e=x.net-x.bill;s=e.std();return e.mean()/s*252**.5 if s>0 else 0
