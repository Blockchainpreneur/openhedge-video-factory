"""Engine. A rule decides at the close of day t. The order fills at the open of t+1. Fee on each side. Idle money earns the 13-week bill of day t."""
import numpy as np,pandas as pd
FEE=0.0002
def load(sym="QQQ",parts=("learn",)):
    f=lambda n:pd.concat([pd.read_csv(f"{p}/{n}.csv",index_col=0) for p in parts])
    d=f(sym);k=d.adj/d.close
    o=d.open.where(d.open>0,d.close)
    q=pd.DataFrame({"o":o*k,"h":d.high*k,"l":d.low*k,"c":d.adj})
    q["bill"]=(f("IRX").close.reindex(q.index).ffill().bfill()/100)
    return q
def run(q,w,fee=FEE,fill="open"):
    """w[t] = share of the account wanted after the close of t. Returns one row per session t+1: open to next open."""
    w=np.asarray(w,float);p=(q.o if fill=="open" else q.c).values;days=pd.to_datetime(q.index)
    r=p[2:]/p[1:-1]-1                       # from fill at t+1 to fill at t+2
    gap=(days[2:]-days[1:-1]).days.values
    b=(1+q.bill.values[:-2])**(gap/365)-1   # bill rate known at t
    ww=w[:-2];prev=np.r_[0,ww[:-1]]
    net=(1-np.abs(ww-prev)*fee)*(1+ww*r+(1-ww)*b)-1
    return pd.DataFrame({"net":net,"bill":b,"w":ww,"mkt":r},index=q.index[1:-1])
def stats(x):
    n=x.net.values;e=np.cumprod(1+n);yrs=len(n)/252;ex=n-x.bill.values
    pk=np.maximum.accumulate(np.r_[1,e]);dd=(np.r_[1,e]/pk-1).min()
    s=ex.std();d=np.diff(np.r_[0,x.w.values])
    return dict(end=round(1e4*e[-1]),cagr=round((e[-1]**(1/yrs)-1)*100,2),sharpe=round(ex.mean()/s*252**.5,3) if s>0 else 0,dd=round(dd*100,1),inmkt=round(x.w.mean()*100,1),trades=int((d>1e-9).sum()))
def hold_state(enter,leave,maxd=0):
    """long after enter, flat after leave; both are known at the close"""
    s=0;k=0;out=np.zeros(len(enter))
    for i,(a,b) in enumerate(zip(enter,leave)):
        if s:
            k+=1
            if b or (maxd and k>=maxd): s=0
        elif a: s=1;k=0
        out[i]=s
    return out
# rules -------------------------------------------------------------
def vol(q,n): return np.log(q.c/q.c.shift()).rolling(n).std()*252**.5
def ibs(q): return ((q.c-q.l)/(q.h-q.l).replace(0,np.nan)).fillna(.5)
def calm(q,target=.15,n=20,cap=1.):
    return (target/vol(q,n)).clip(upper=cap).fillna(0).values
def ugly(q,lo=.2,exit="high",hi=.8,loud=0,maxd=0):
    i=ibs(q);e=i<lo
    if loud: e&=vol(q,20)>vol(q,loud)
    x=(q.c>q.h.shift()) if exit=="high" else (i>hi) if exit=="ibs" else (q.c>q.c.shift())
    return hold_state(e.values,x.values,maxd)
def red(q,n=3):
    dn=q.c<q.c.shift();return hold_state((dn.rolling(n).sum()==n).values,(q.c>q.c.shift()).values)
def payday(q,before=1,after=3):
    m=pd.Series([d[:7] for d in q.index]);g=m.groupby(m)
    pos=g.cumcount().values;left=(g.transform("size").values-1-pos)
    # position for session t+1: last `before` sessions of a month and first `after` of the next (calendar known in advance)
    own=(left<before)|(pos<after);return np.r_[own[1:],False].astype(float)
def newhigh(q,a=100,b=50):
    return hold_state((q.c>=q.c.rolling(a).max()).values,(q.c<=q.c.rolling(b).min()).values)
