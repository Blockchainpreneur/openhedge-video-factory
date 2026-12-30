"""luck tests shared by the learning run and the sealed run"""
from lib import *
def random_entries(q,w,n=10000,seed=1):
    """same number of trades, same lengths, random places; returns end money and sharpe of each copy"""
    g=np.random.default_rng(seed);w=np.asarray(w)[:-2].astype(int);T=len(w)
    ed=np.flatnonzero(np.diff(np.r_[0,w,0]));s,e=ed[::2],ed[1::2];L=e-s;k=len(L);free=T-L.sum()-(k-1)
    base=run(q,np.r_[w,0,0]);r=base.mkt.values;b=base.bill.values;out=np.zeros((n,2))
    for j in range(n):
        L2=g.permutation(L);cut=np.sort(g.integers(0,free+1,k));st=cut+np.r_[0,np.cumsum(L2[:-1]+1)]
        m=np.zeros(T+1);np.add.at(m,st,1);np.add.at(m,st+L2,-1);m=np.cumsum(m)[:-1]
        t=np.abs(np.diff(np.r_[0,m]));x=(1-t*FEE)*(1+m*r+(1-m)*b)-1;ex=x-b
        out[j]=np.prod(1+x)*1e4,ex.mean()/ex.std()*252**.5
    return out
def reshuffled(q,block,n=2000,seed=2,red_n=3):
    """rebuild price history from shuffled blocks of whole days (gap, high, low, close against the previous close) and rerun the rule"""
    g=np.random.default_rng(seed);pc=q.c.shift().values[1:];X=np.stack([np.log(q[k].values[1:]/pc) for k in "ohlc"],1);b=(1+q.bill.values[1:])**(1/252)-1
    T=len(X);nb=int(np.ceil(T/block));idx=np.stack([np.concatenate([np.arange(i,i+block)%T for i in g.integers(0,T,nb)])[:T] for _ in range(n)],1) if block>1 else np.stack([g.permutation(T) for _ in range(n)],1)
    D=X[idx];cum=np.cumsum(D[:,:,3],0);prev=np.vstack([np.zeros(n),cum[:-1]]);o,h,c=prev+D[:,:,0],prev+D[:,:,1],cum;B=b[idx]
    dn=c<prev;s=np.zeros(n,bool);W=np.zeros((T,n));run3=np.zeros(n,int)
    for t in range(1,T):
        run3=np.where(dn[t],run3+1,0);s=np.where(s,~(c[t]>h[t-1]),run3>=red_n);W[t]=s
    r=np.exp(o[2:]-o[1:-1])-1;w=W[:-2];tr=np.abs(np.diff(np.vstack([np.zeros(n),w]),axis=0))
    x=(1-tr*FEE)*(1+w*r+(1-w)*B[:-2])-1;ex=x-B[:-2];e=np.cumprod(1+x,0);dd=(e/np.maximum(np.maximum.accumulate(e,0),1)-1).min(0)
    hh=np.exp(o[-1]-o[1]);eh=np.exp(o[1:]-o[1]);ddh=(eh/np.maximum.accumulate(eh,0)-1).min(0)
    return dict(end=e[-1]*1e4,sharpe=ex.mean(0)/ex.std(0)*252**.5,dd=dd*100,hold=hh*1e4,ddh=ddh*100)
pct=lambda a:[round(float(v),3) for v in np.percentile(a,[5,25,50,75,95])]
