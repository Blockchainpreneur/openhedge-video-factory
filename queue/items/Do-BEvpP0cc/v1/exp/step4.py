import sys,time
from mistakes import *
q=load();print(time.strftime("%F %T",time.gmtime()))
W=RULE(q);print("RULE",stats(run(q,W)))
# look-ahead: cut the file at many days and check the decision doesn't change
bad=sum(RULE(q.iloc[:k])[-1]!=W[k-1] for k in range(300,len(q),37));print("decisions that change when the future is deleted:",bad)
print("confirm",stats(run(q,confirm(q))))
print("sell at first green",stats(run(q,red(q))))
print("late fill",stats(run(q,W,fill="close")))
for p in(.02,.03,.05): x,h=stop(q,W,p);print("stop",p,stats(x),"hits",h)
print("3x simulated",stats(lever(q,W)),"3x hold",stats(lever(q,np.ones(len(q)))))
print("cheat: fill at the signal close",stats(run(q,W[1:].tolist()+[0],fill="close")))
G=grid(q);print(len(G),"grid")
yrs=range(2000,2013);A=[]
R={k:run(q,w) for k,w in G.items()};ruleX=run(q,W)
for y in yrs:
    a=(ruleX.index>=str(y))&(ruleX.index<str(y+2));b=(ruleX.index>=str(y+2))&(ruleX.index<str(y+4))
    if b.sum()<400: continue
    S={k:sh(x[a]) for k,x in R.items() if (np.diff(x.w[a])>0).sum()>=10};k=max(S,key=S.get)
    A.append((y,k,round(S[k],2),round(sh(R[k][b]),2),round(sh(ruleX[b]),2)));print(A[-1])
print("mean best on 2 study years",np.mean([z[2] for z in A]),"next two",np.mean([z[3] for z in A]),"locked rule same next two",np.mean([z[4] for z in A]))
