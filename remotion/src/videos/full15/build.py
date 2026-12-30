"""scenes.txt + voice word times -> tl.json (frames), then data.py -> data.json. Run after any change of voice or scenes."""
import json,re,pathlib
import numpy as np
# ---- per video: video.env (number, item id, version). Everything else in this file is the same for every video.
H=pathlib.Path(__file__).parent;ENV=dict(l.strip().split("=",1) for l in open(H/"video.env") if "=" in l and l[0]!="#")
R=pathlib.Path(__file__).resolve().parents[4];I=R/f"queue/items/{ENV['ID']}/{ENV['V']}";S=60/128/4
n=lambda w:re.sub(r"[^a-z0-9]","",w.lower())
t=0.234375-.42;acts=[];sc=[];cur=None
for l in open(H/"scenes.txt"):
    l=l.strip()
    if not l or l[0]=="#":continue
    if l[0]=="[":
        a=l[1:-1];d=json.load(open(I/f"audio/{a}.cues.json"));t=round(np.ceil((t+.42)/S)*S,5);W=[(s,n(w)) for s,w in d["words"] if n(w)];pos=0;acts.append(dict(a=a,start=t,dur=d["dur"]));t+=d["dur"];continue
    i,rest=l.split(":",1);ks=[]
    for c_ in rest.split(" / "):
        c_=c_.strip();cut=c_[0]=="*";P=[n(x) for x in c_.strip("*").split()];q=next((q for q in range(pos,len(W)) if [w for _,w in W[q:q+len(P)]]==P),None)
        assert q is not None,(i,c_);pos=q+1;at=acts[-1]["start"]+W[q][0];ks.append((round(round(at/S)*S*30),cut))
    sc.append(dict(id=i,a=ks[0][0],k=[k for k,_ in ks[1:]],cut=[k for k,c_ in ks[1:] if c_]))
for q in acts:   # the first scene of an act starts with the act
    s=min((x for x in sc if x["a"]>=q["start"]*30-1),key=lambda x:x["a"]);s["a"]=round(q["start"]*30)-(4 if q is not acts[0] else 0)
for x,y in zip(sc,sc[1:]):x["z"]=y["a"]
end=t+1.6;sc[-1]["z"]=round(end*30)
X_=[x["z"]-x["a"] for x in sc];cuts=sorted([x["a"] for x in sc]+[c_ for x in sc for c_ in x["cut"]]);g=np.diff(cuts)/30
print("dur",round(end/60,2),"min scenes",len(sc),"cuts",len(cuts),"cues",sum(1+len(x["k"]) for x in sc),"longest scene",max(X_)/30,"longest without a cut",g.max().round(2),"shortest",g.min().round(2))
ev=sorted([x["a"] for x in sc]+[k for x in sc for k in x["k"]]+[sc[-1]["z"]]);who=lambda a:next(x["id"] for x in sc[::-1] if x["a"]<=a)
print("median gap between cues",round(float(np.median(np.diff(ev)))/30,2),"| gaps over 4 s between cues:",[(who(a),round((b-a)/30,1)) for a,b in zip(ev,ev[1:]) if b-a>120])
sc[0]["a"]=0;json.dump(dict(acts=acts,sc=sc,D=round(end*30)),open(H/"tl.json","w"),separators=(",",":"))
exec(open(H/'data.py').read())   # writes data.json for this video
