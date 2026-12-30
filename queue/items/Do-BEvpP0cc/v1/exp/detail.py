"""Describes the opened result. Changes nothing."""
from mistakes import *;import json,verify,time
P=("learn","sealed");q=load(parts=P);W=RULE(q);A="2015-01-01";g=np.random.default_rng(5)
print(time.strftime("%F %T",time.gmtime()))
def trades(w):
    w=np.asarray(w).astype(int);ed=np.flatnonzero(np.diff(np.r_[0,w]));s=ed[::2];e=ed[1::2];return [(a+1,b+1) for a,b in zip(s,e) if b+1<len(q)]
T=trades(W);o=q.o.values;l=q.l.values;d=q.index
raw=pd.concat([pd.read_csv(f"{p}/QQQ.csv",index_col=0) for p in P]).open.values
def rr(t,stop=None):
    a,b=t;S=o[a]*(1-stop) if stop else 0
    for i in range(a,b):
        if o[i]<=S: return o[i]/o[a]*(1-FEE)**2-1
        if l[i]<=S: return S/o[a]*(1-FEE)**2-1
    return o[b]/o[a]*(1-FEE)**2-1
for nm,f in(("learn",lambda t:d[t[0]]<A),("sealed",lambda t:d[t[0]]>=A)):
    X=[t for t in T if f(t)];R=np.array([rr(t) for t in X]);L=np.array([b-a for a,b in X])
    print(nm,"trades",len(R),"won",(R>0).sum(),"avg%",round(R.mean()*100,3),"median%",round(np.median(R)*100,3),"t",round(R.mean()/R.std(ddof=1)*len(R)**.5,2),"avg win/loss",round(R[R>0].mean()*100,2),round(R[R<=0].mean()*100,2),"sessions",round(L.mean(),2),"best/worst",round(R.max()*100,1),round(R.min()*100,1))
    print("  avg any same-length stretch %",round(np.mean([(o[k:]/o[:-k]-1)[(d[:-k]<A) if nm=="learn" else (d[:-k]>=A)].mean() for k in L])*100,3),"| without 5 best trades end x",round(np.prod(1+np.sort(R)[:-5]),3),"vs",round(np.prod(1+R),3))
    for s in(.02,.03,.05):
        Z=np.array([rr(t,s) for t in X]);D=np.log1p(R)-np.log1p(Z);bs=D[g.integers(0,len(D),(10000,len(D)))].sum(1);hit=[(a,b) for a,b in zip(R,Z) if abs(a-b)>1e-9]
        print("  stop",s,"trades-only x",round(np.prod(1+Z),3),"hits",len(hit),"of which the rule ended better",sum(a>b for a,b in hit),"stop costs in",round((bs>0).mean()*100,1),"% of resamples")
    if nm=="sealed":
        i=np.argsort(R)
        for j in list(i[-4:])+list(i[:4])+list(np.argsort(abs(R-np.median(R[R>0])))[:6]): a,b=X[j];print("  ex",d[a-1],"signal; buy",d[a],round(raw[a],2),"sell",d[b],round(raw[b],2),"%",round(R[j]*100,2))
for nm,w in(("rule",W),("confirm",confirm(q)),("green",red(q))):
    x=run(q,w);x=x[x.index>=A];print(nm,stats(x)["end"])
x0=run(q,W);x0=x0[x0.index>=A];
for nm,x1 in(("confirm",run(q,confirm(q))),("late",run(q,W,fill="close")),("first green",run(q,red(q))),("hold",run(q,np.ones(len(q))))):
    for per,m in(("learn",lambda x:x[x.index<A]),("sealed",lambda x:x[x.index>=A])):
        D=np.log1p(m(run(q,W)).net.values)-np.log1p(m(x1).net.values);n=len(D);B=21;k=n//B;st=g.integers(0,n-B,(4000,k));cs=np.r_[0,np.cumsum(D)];tot=(cs[st+B]-cs[st]).sum(1);print("rule ahead of",nm,per,round((tot>0).mean()*100,1),"% of 21-day block resamples")
eq,tr,_=verify.ledger(list(P),A);pk=dd=0
for _,e in eq: pk=max(pk,e);dd=min(dd,e/pk-1)
print("LEDGER sealed",round(eq[-1][1]),eq[-1][0],"on 2026-12-23:",round(eq[-2][1]),"fall",round(dd*100,2),"closed",len(tr))
C={}
for per,lo,hi in(("learn","1999",A),("sealed",A,"2027")):
    c=lambda x:[round(1e4*v,1) for v in np.cumprod(1+x[(x.index>=lo)&(x.index<hi)].net.values)]
    C[per]={"dates":[i for i in x_.index if lo<=i<hi] if (x_:=run(q,W)) is not None else 0,"rule":c(run(q,W)),"hold":c(run(q,np.ones(len(q)))),"bills":c(run(q,np.zeros(len(q)))),"stop3":c(stop(q,W,.03)[0])}
json.dump(C,open("curves.json","w"))
h=run(q,np.ones(len(q)))
for per in("learn","sealed"):
    for k in("rule","hold"):
        e=np.array(C[per][k]);m=(e/np.maximum.accumulate(np.maximum(e,1e4)));i=m.argmin();print(per,k,"fall",round((m[i]-1)*100,1),"top",C[per]["dates"][e[:i+1].argmax()],"low",C[per]["dates"][i])
