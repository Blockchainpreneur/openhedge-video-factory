"""Second calculation: plain Python, csv files, real shares and dollars. Shares no code with lib.py. Arg: folders to read."""
import csv,sys,datetime as D
def rd(n,P):
    out=[]
    for p in P: out+=list(csv.DictReader(open(f"{p}/{n}.csv")))
    return out
def ledger(P,start=None):
    R=rd("QQQ",P);B={r["date"]:float(r["close"]) for r in rd("IRX",P)}
    rows=[];lb=None
    for r in R:
        f=float(r["adj"])/float(r["close"]);lb=B.get(r["date"],lb);rows.append((r["date"],float(r["open"])*f,float(r["high"])*f,float(r["adj"]),lb))
    if lb is None: raise SystemExit
    cash=10000.;sh=0.;red=0;want=False;tr=[];eq=[];on=start is None
    for i,(d,o,h,c,b) in enumerate(rows):
        if start and d>=start: on=True
        if i and cash>0 and on: cash*=(1+rows[i-1][5-1]/100)**0 # interest is added below, at the open
        if i>=2 and on and len(eq):
            days=(D.date.fromisoformat(d)-D.date.fromisoformat(rows[i-1][0])).days
            cash*=(1+rows[i-2][4]/100)**(days/365)
        if on:
            if want and sh==0: sh=cash*(1-.0002)/o;buy=(d,o);cash=0
            elif not want and sh>0: cash=sh*o*(1-.0002);sh=0;tr.append((*buy,d,o,o/buy[1]-1))
            eq.append((d,cash+sh*o))
        if i:
            red=red+1 if c<rows[i-1][3] else 0
            want=(not c>rows[i-1][2]) if want else red>=3
    return eq,tr,want
if __name__=="__main__":
    eq,tr,w=ledger(sys.argv[1:]);pk=0;dd=0
    for _,e in eq: pk=max(pk,e);dd=min(dd,e/pk-1)
    win=[t for t in tr if t[4]>0]
    print("ledger end",round(eq[-1][1]),eq[-1][0],"fall",round(dd*100,2),"closed trades",len(tr),"won",len(win),"avg %",round(100*sum(t[4] for t in tr)/len(tr),3))
