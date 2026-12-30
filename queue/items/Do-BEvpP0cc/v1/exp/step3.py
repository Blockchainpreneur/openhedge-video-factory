from step1 import *
from lab import *
print(time.strftime("%F %T",time.gmtime()))
dn=q.c<q.c.shift();X=(q.c>q.h.shift()).values;f=lambda n:(dn.rolling(n).sum()==n).values
for nm,w in {"2 red":hold_state(f(2),X),"4 red":hold_state(f(4),X),"3 red, max 10 sessions":hold_state(f(3),X,10)}.items(): show(nm,w)
W=hold_state(f(3),X);show("CANDIDATE",W)
print("fee 0.05/0.10/0.20:",[stats(run(q,W,z)) for z in(.0005,.001,.002)])
print("fill next close:",stats(run(q,W,fill="close")))
S=stats(run(q,W));R=random_entries(q,W);print("random entries end",pct(R[:,0]),"sharpe",pct(R[:,1]),"beaten: money",(R[:,0]<S["end"]).mean(),"sharpe",(R[:,1]<S["sharpe"]).mean())
for b in(1,63):
    m=reshuffled(q,b);print("reshuffled block",b,{k:pct(v) for k,v in m.items()},"real sharpe above",(m["sharpe"]<S["sharpe"]).mean(),"beats hold",(m["end"]>m["hold"]).mean(),"loses",(m["end"]<1e4).mean())
for s in "SPY DIA IWM MDY XLK XLF XLE XLV EWJ EWG EWU".split():
    z=load(s);z=z[z.index>="1999-03-10"];d=z.c<z.c.shift();w=hold_state((d.rolling(3).sum()==3).values,(z.c>z.h.shift()).values);a=run(z,w);h=run(z,np.ones(len(z)));print(s,z.index[0],stats(a),"hold",stats(h),"rand",round((random_entries(z,w,1000)[:,1]<stats(a)["sharpe"]).mean(),3))
