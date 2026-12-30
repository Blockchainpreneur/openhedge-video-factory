import sys,json,time
from lib import *
q=load();n=0
H1=lambda x:x[x.index<"2007"];H2=lambda x:x[x.index>="2007"]
def show(name,w):
    x=run(q,w);a=stats(x);print(f"{name:34s}",a,"| halves",stats(H1(x))["sharpe"],stats(H2(x))["sharpe"],"| 0.05%:",stats(run(q,w,.0005))["cagr"])
if __name__=="__main__":
    print(time.strftime("%F %T",time.gmtime()),q.index[0],q.index[-1],"missing opens",int(q.o.isna().sum()))
    show("hold",np.ones(len(q)));show("bills",np.zeros(len(q)))
    for nm,w in {"A calm size":calm(q),"B ugly close":ugly(q),"C three red days":red(q),"D payday":payday(q),"E new high":newhigh(q),"F ugly close, loud":ugly(q,loud=250)}.items(): show(nm,w)
