"""Opens 2015-2026 ONCE. Refuses to run twice."""
import os,sys,time,json
if os.path.exists("OPENED"): sys.exit("already opened")
open("OPENED","w").write(time.strftime("%F %T",time.gmtime()))
from mistakes import *;from lab import *
def J(d): return {k:float(v) for k,v in d.items()}
P=("learn","sealed");q=load(parts=P);W=RULE(q);A="2015-01-01";cut=lambda x:x[x.index>=A]
def st(x):
    x=cut(x);return J(stats(x))
x=run(q,W);h=run(q,np.ones(len(q)));z=run(q,np.zeros(len(q)));O={}
print(time.strftime("%F %T",time.gmtime()),cut(x).index[0],cut(x).index[-1],len(cut(x)))
def p(k,v): O[k]=v;print(k,v)
p("RULE",st(x));p("HOLD",st(h));p("BILLS",st(z))
i0=int((q.index<A).sum())-1;qs=q.iloc[i0:];Ws=W[i0:]
R=random_entries(qs,Ws);S=O["RULE"];p("random_end",pct(R[:,0]));p("random_sharpe",pct(R[:,1]));p("random_beaten_money",float((R[:,0]<S["end"]).mean()));p("random_beaten_sharpe",float((R[:,1]<S["sharpe"]).mean()))
mix=run(q,np.full(len(q),S["inmkt"]/100));p("same average exposure, constant",st(mix))
Y={y:(round(float((np.prod(1+a.net)-1)*100),1),round(float((np.prod(1+b.net)-1)*100),1)) for (y,a),(_,b) in zip(cut(x).groupby(cut(x).index.str[:4]),cut(h).groupby(cut(h).index.str[:4]))};p("years rule/hold",Y)
for f in(.0005,.001,.002): p(f"fee {f}",st(run(q,W,f)))
print("--- mistakes, defined before opening");p("late fill",st(run(q,W,fill="close")));p("confirm",st(run(q,confirm(q))));p("first green",st(run(q,red(q))))
for s in(.02,.03,.05): p(f"stop {s}",st(stop(q,W,s)[0]))
t=load("TQQQ",P);t=t.reindex(q.index);tq=q.copy();tq["o"]=t.o;tq["c"]=t.c;p("rule on real TQQQ",st(run(tq,W)));p("hold real TQQQ",st(run(tq,np.ones(len(q)))))
G=grid(q);X={k:run(q,w) for k,w in G.items()};a=(x.index>="2013")&(x.index<"2015");sc={k:sh(v[a]) for k,v in X.items() if (np.diff(v.w[a])>0).sum()>=10};k=max(sc,key=sc.get)
p("overtuned pick 2013-14",[str(k),float(sc[k]),J(stats(X[k][a])),st(X[k]),"rule in 2013-14",float(sh(x[a]))])
print("--- neighbours, only to report");XX=(q.c>q.h.shift()).values
for n in(2,4,5): p(f"{n} red",st(run(q,hold_state(sig(q,n),XX))))
for b in(1,63): m=reshuffled(qs,b);p(f"reshuffled {b}",{**{k:pct(v) for k,v in m.items()},"real sharpe above":float((m["sharpe"]<S["sharpe"]).mean()),"beats hold":float((m["end"]>m["hold"]).mean()),"loses":float((m["end"]<1e4).mean())})
for s in "SPY DIA IWM MDY XLK XLF XLE XLV EWJ EWG EWU".split():
    y=load(s,P);w=RULE(y);aa=st(run(y,w));j=int((y.index<A).sum())-1;p(s,[aa,st(run(y,np.ones(len(y)))),float((random_entries(y.iloc[j:],w[j:],1000)[:,1]<aa["sharpe"]).mean())])
json.dump(O,open("sealed.json","w"),indent=1)
