# run by build.py (H, I, np, json, pathlib are there): experiment files of the item -> data.json.
# THIS FILE IS ALL PER VIDEO. It reuses the item's own engine (exp/lib.py, mistakes.py, lab.py) with the locked rule; it writes nothing inside exp/.
import os,sys
os.chdir(I/"exp/data");sys.path.insert(0,str(I/"exp"));sys.dont_write_bytecode=True
import pandas as pd
from lib import load,run,stats,hold_state,calm,ugly,red,payday,newhigh
from mistakes import RULE,sig,confirm,stop,sh
from lab import random_entries
r3=lambda s,k=3:[round(float(v),k) for v in s]
SL=json.load(open("../sealed.json"));A_="2015-01-01";D={}
q=load(parts=("learn","sealed"));W=RULE(q);ql=load(parts=("learn",));WL=RULE(ql);dates=list(q.index)
def money(x): return 1e4*np.cumprod(1+x.net.values)
def thin(v,n=420):
    v=np.asarray(v);return r3(v[np.linspace(0,len(v)-1,min(n,len(v))).round().astype(int)],0)
def fall(v):
    e=np.r_[1e4,v];return float((e/np.maximum.accumulate(e)-1).min())
cut=lambda x:x[x.index>=A_]
# ---- the sealed years: the rule, holding, bills, every mistake (the locked code)
S={}
def sealed(name,x,key=None):
    v=money(cut(x));S[name]=v
    if key: assert abs(v[-1]-SL[key]["end"])<2,(name,v[-1],SL[key]["end"])
    return v
sealed("rule",run(q,W),"RULE");sealed("hold",run(q,np.ones(len(q))),"HOLD");sealed("bills",run(q,np.zeros(len(q))),"BILLS")
for k,p in(("stop2",.02),("stop3",.03),("stop5",.05)): sealed(k,stop(q,W,p)[0],f"stop {p}")
sealed("confirm",run(q,confirm(q)),"confirm");sealed("late",run(q,W,fill="close"),"late fill")
t=load("TQQQ",("learn","sealed")).reindex(q.index);tq=q.copy();tq["o"]=t.o;tq["c"]=t.c
sealed("tqqq",run(tq,W),"rule on real TQQQ");sealed("htqqq",run(tq,np.ones(len(q))),"hold real TQQQ")
sealed("mix",run(q,np.full(len(q),SL["RULE"]["inmkt"]/100)),"same average exposure, constant")
sealed("two",run(q,hold_state(sig(q,2),(q.c>q.h.shift()).values)),"2 red")
# the rule picked from 1,296 on 2013-2014 (mistakes.grid key (3,'never',0.01,10,'all'))
e0=pd.Series(sig(q,3),q.index)&((q.c/q.c.shift(3)-1)<-.01);OV=hold_state(e0.values,np.zeros(len(q),bool),10);xo=run(q,OV)
assert str((3,"never",.01,10,"all"))==SL["overtuned pick 2013-14"][0]
sealed("over",xo);assert abs(S["over"][-1]-SL["overtuned pick 2013-14"][3]["end"])<2
a=(xo.index>="2013")&(xo.index<"2015");assert round(float(sh(xo[a])),2)==2.69
D["s"]={k:thin(v) for k,v in S.items()}
D["end"]={k:round(float(v[-1])) for k,v in S.items()}
D["fall"]={k:round(fall(v),4) for k,v in S.items()}
assert [round(100*D["fall"][k],1) for k in("rule","hold","mix","tqqq","htqqq","over")]==[-14.4,-36.7,-5.3,-43.3,-81.6,-32.7]
sd=[d for d in run(q,W).index if d>=A_];D["sdates"]=[sd[0],sd[-1]]
D["o13"]=thin(money(xo[a]),260);assert abs(D["o13"][-1]-15345)<2
# ---- the learning years
L={}
def learn(name,w):
    v=money(run(ql,w));L[name]=v;return v
learn("rule",WL);learn("hold",np.ones(len(ql)));learn("A",calm(ql));learn("B",ugly(ql));learn("C",red(ql));learn("D",payday(ql));learn("E",newhigh(ql));learn("F",ugly(ql,loud=250))
XL=(ql.c>ql.h.shift()).values
for n in(4,5): learn(f"g{n}",hold_state(sig(ql,n),(ql.c>ql.c.shift()).values))   # same exit as the first C (sell at the first green day)
for k,v in(("rule",162776),("hold",22143),("A",34581),("B",97887),("C",64772),("D",23223),("E",24047),("F",28324),("g4",29051),("g5",31842)): assert abs(L[k][-1]-v)<2,(k,L[k][-1],v)
D["l"]={k:thin(v,420 if k in("rule","hold") else 200) for k,v in L.items()}
D["lend"]={k:round(float(v[-1])) for k,v in L.items()}
ld=list(run(ql,WL).index);D["ldates"]=[ld[0],ld[-1]]
h=L["hold"];i1=max(i for i,d in enumerate(ld) if d<"2004-01-01");D["dot"]=dict(v=thin(h[:i1],300),d=[ld[0],ld[i1-1]])
pk=ld.index("2000-03-24");lo=ld.index("2002-10-08");assert round(100*(h[lo]/h[pk]-1),1)==-83.1
D["dot"].update(pk=pk/(i1-1),pv=float(h[pk]),lo=lo/(i1-1),lv=float(h[lo]))
# where 2, 3 and 4 red days happen in the learning years (run of lower closes reaching that length)
dn=(ql.c<ql.c.shift()).values;runl=np.zeros(len(ql),int)
for i in range(1,len(ql)): runl[i]=runl[i-1]+1 if dn[i] else 0
D["red"]={str(n):r3(np.flatnonzero(runl==n)/(len(ql)-1),4) for n in(2,3,4)}
# ---- luck: 10,000 copies with random entry days (same call as open_seal.py)
i0=int((q.index<A_).sum())-1;R=random_entries(q.iloc[i0:],W[i0:])[:,0]
assert np.allclose(np.percentile(R,[5,25,50,75,95]),SL["random_end"],atol=2) and abs((R<S["rule"][-1]).mean()-SL["random_beaten_money"])<.001
cnt,ed=np.histogram(R,bins=64,range=(6000,36000))
D["mc"]=dict(n=[int(v) for v in cnt],lo=6000,hi=36000,p95=float(np.percentile(R,95)),dots=r3(R[:400],0))
D["years"]=[[y,v[0],v[1]] for y,v in SL["years rule/hold"].items()]
D["funds"]=[[s,SL[s][2]] for s in "SPY DIA IWM MDY XLK XLF XLE XLV EWJ EWG EWU".split()];assert max(v for _,v in D["funds"])<.95
D["fees"]=[SL["RULE"]["end"]]+[SL[f"fee {f}"]["end"] for f in(.0005,.001,.002)]
# ---- real daily candles (unadjusted prices, as quoted)
raw=pd.concat([pd.read_csv(f"{p}/QQQ.csv",index_col=0) for p in("learn","sealed")])
def candles(a,b):
    x=raw[(raw.index>=a)&(raw.index<=b)];return dict(d=list(x.index),o=r3(x.open,2),h=r3(x.high,2),l=r3(x.low,2),c=r3(x.close,2))
D["ex1"]=candles("2024-02-13","2024-02-26");D["ex2"]=candles("2025-02-18","2025-03-19")
o1=dict(zip(D["ex1"]["d"],D["ex1"]["o"]));o2=dict(zip(D["ex2"]["d"],D["ex2"]["o"]))
assert [o1["2024-02-22"],o1["2024-02-23"],o2["2025-02-25"],o2["2025-03-17"]]==[434.49,439.65,519.24,479.61]
def run_of(d,end):
    i=d["d"].index(end);assert all(d["c"][j]<d["c"][j-1] for j in(i-2,i-1,i))
run_of(D["ex1"],"2024-02-21");run_of(D["ex2"],"2025-02-24")
assert D["ex1"]["c"][D["ex1"]["d"].index("2024-02-22")]>D["ex1"]["h"][D["ex1"]["d"].index("2024-02-21")]
# ---- a real trade the 3% stop spoiled: the sealed trade where the rule ended better by the most
o=q.o.values;l=q.l.values;w=np.asarray(W).astype(int);ed_=np.flatnonzero(np.diff(np.r_[0,w]));T=[(a_+1,b+1) for a_,b in zip(ed_[::2],ed_[1::2]) if b+1<len(q)]
def stopped(a_,b,p=.03):
    s=o[a_]*(1-p)
    for i in range(a_,b):
        if o[i]<=s: return i,o[i]/o[a_]-1
        if l[i]<=s: return i,-p
    return None,o[b]/o[a_]-1
ST=[(a_,b,stopped(a_,b)) for a_,b in T if dates[a_]>=A_];hit=[x for x in ST if x[2][0] is not None];win=[x for x in hit if o[x[1]]/o[x[0]]-1>x[2][1]]
assert (len(hit),len(win))==(37,32),(len(hit),len(win))
D["stops"]=[int(o[b]/o[a_]-1>x[1]) for a_,b,x in hit]
D["stops"]=[int(v) for v in D["stops"]]
a_,b,x=max([x_ for x_ in win if x_[1]-x_[0]<=14],key=lambda z:o[z[1]]/o[z[0]]-1-z[2][1])
k=slice(a_-4,b+3);D["st"]=dict(d=dates[k],o=r3(q.o.values[k],2),h=r3(q.h.values[k],2),l=r3(q.l.values[k],2),c=r3(q.c.values[k],2),buy=4,sell=int(4+b-a_),hit=int(4+x[0]-a_),stop=round(float(o[a_]*.97),2))
os.chdir(H)
json.dump(D,open(H/"data.json","w"),separators=(",",":"))
print("data ok:",D["end"],"| stop example",D["st"]["d"][4],D["st"]["d"][D["st"]["sell"]],"| json kb",os.path.getsize(H/"data.json")//1000)
