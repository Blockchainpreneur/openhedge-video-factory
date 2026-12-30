"""scenes.txt + voice word times + experiment data -> tl.json (frames) and data.json. Run after any change of voice or scenes."""
import json,re,pathlib,csv
import numpy as np
R=pathlib.Path(__file__).resolve().parents[4];H=pathlib.Path(__file__).parent;I=R/"queue/items/qhn71X0E5tI";S=60/128/4
n=lambda w:re.sub(r"[^a-z0-9]","",w.lower())
J=json.load(open(R/"remotion/src/videos/mini/seda.json"));t=J["end"];acts=[];sc=[];cur=None
for l in open(H/"scenes.txt"):
    l=l.strip()
    if not l or l[0]=="#":continue
    if l[0]=="[":
        a=l[1:-1];d=json.load(open(I/f"v3/audio3/{a}.cues.json"));t=round(np.ceil((t+(.1 if not acts else .42))/S)*S,5);W=[(s,n(w)) for s,w in d["words"] if n(w)];pos=0;acts.append(dict(a=a,start=t,dur=d["dur"]));t+=d["dur"];continue
    i,rest=l.split(":",1);ks=[]
    for c in rest.split(" / "):
        c=c.strip();cut=c[0]=="*";P=[n(x) for x in c.strip("*").split()];q=next((q for q in range(pos,len(W)) if [w for _,w in W[q:q+len(P)]]==P),None)
        assert q is not None,(i,c);pos=q+1;at=acts[-1]["start"]+W[q][0];ks.append((round(round(at/S)*S*30),cut))
    if not W[0][1]==n(rest.split()[0]) or 1:sc.append(dict(id=i,a=ks[0][0],k=[k for k,_ in ks[1:]],cut=[k for k,c in ks[1:] if c]))
for x,y in zip(sc,sc[1:]):x["z"]=y["a"]
for q in acts:
    s=min((x for x in sc if x["a"]>=q["start"]*30-1),key=lambda x:x["a"]);s["a"]=round(q["start"]*30)-(4 if q is not acts[0] else 0)
for x,y in zip(sc,sc[1:]):x["z"]=y["a"]
end=t+1.6;sc[-1]["z"]=round(end*30);json.dump(dict(acts=acts,sc=sc,D=round(end*30)),open(H/"tl.json","w"))
X=[x["z"]-x["a"] for x in sc];cuts=sorted([x["a"] for x in sc]+[c for x in sc for c in x["cut"]]);g=np.diff(cuts)/30
print("dur",round(end/60,2),"min scenes",len(sc),"cuts",len(cuts),"longest scene",max(X)/30,"longest without a cut",g.max().round(2),"shortest",g.min().round(2))
ev=sorted(cuts+[k for x in sc for k in x["k"] if k not in x["cut"]]);print("gaps over 4 s between cues:",[(next(x["id"] for x in sc[::-1] if x["a"]<=a),round((b-a)/30,1)) for a,b in zip(ev,ev[1:]) if b-a>120])
# data
rows=list(csv.DictReader(open(I/"v2/exp/lab/study.csv")));K=rows[0].keys();o=json.load(open(I/"v2/exp/open.json"));A=json.load(open(R/"remotion/src/videos/astra2/data.json"));L=json.load(open(I/"v2/exp/luck.json"));Yr=json.load(open(I/"v2/exp/y33.json"))
day=np.array([r["date"] for r in rows]) if "date" in K else None
f=lambda k:np.array([float(r[k]) for r in rows])
ds=sorted(set(day));ix=[np.where(day==d)[0] for d in ds];O,Hi,Lo,C=f("open"),f("high"),f("low"),f("close");o1=np.array([O[i[0]] for i in ix]);c1=np.array([C[i[-1]] for i in ix]);h1=np.array([Hi[i].max() for i in ix]);l1=np.array([Lo[i].min() for i in ix]);pc=np.r_[np.nan,c1[:-1]];ret=c1/pc-1;gap=abs(np.log(o1/pc));g3=np.r_[[np.nan]*2,np.lib.stride_tricks.sliding_window_view(np.nan_to_num(gap),3).mean(1)]
v5=((c1-l1)/np.maximum(h1-l1,1e-9));red=ret<-.005;sig=red&(g3<.008)
print("days",len(ds),"red",red.sum(),"signals",sig.sum(),"v5",{q:int((v5>q).sum()) for q in(.5,.65,.8)},"log v3,v5 trades",A["log"][2][3],A["log"][4][3])
dd=lambda s:(np.array(s)/np.maximum.accumulate(s)-1).round(4).tolist()
r4=lambda s:[round(float(x),4) for x in s]
q5=min((.5,.65,.8),key=lambda q:abs(((v5>q)&~np.r_[False,(v5>q)[:-1]]).sum()-A["log"][4][3])if False else abs((v5>q).sum()-A["log"][4][3]))
out=dict(ret=r4(np.nan_to_num(ret)),red=red.astype(int).tolist(),v5=(v5>q5).astype(int).tolist(),sig=sig.astype(int).tolist(),hold=r4(A["study"]["hold"]),ai=r4(A["study"]["ai"]),dh=dd(A["study"]["hold"]),da=dd(A["study"]["ai"]),tr=[x[2] for x in A["study"]["tr"]],sh=r4(A["sealed"]["hold"]),sa=r4(A["sealed"]["ai"]),sdh=dd(A["sealed"]["hold"]),sda=dd(A["sealed"]["ai"]),st=[x[2] for x in A["sealed"]["tr"]],log=[x[1] for x in A["log"]],mc=[r4(e[::2]) for e in A["mc"]["eq"]],win=[r[3] for r in A["win"]["rows"]][48:55],nov=[r[3] for r in A["nov"]["rows"]],one=[round(x,2) for x in L["one"]],h=L["h"],e=[round(x,3) for x in L["e"]],ev=r4(Yr["every"]),fee=r4(Yr["everyfee"]),rule=r4(Yr["rule"]),yh=r4(Yr["hold"]),n8=[1 if x>0 else 0 for x in Yr["nights"]],sig8=Yr["sig"])
print("dd",min(out["dh"]),min(out["da"]),min(out["sdh"]),min(out["sda"]),"win",out["win"],"nov",min(out["nov"]),max(out["nov"]),"q5",q5,"spans",[ds[i] for i in(0,-1)],"mc final min",min(e[-1] for e in out["mc"]),"wins",sum(x>0 for x in out["tr"]),sum(x>0 for x in out["st"]))
json.dump(out,open(H/"data.json","w"),separators=(",",":"))
