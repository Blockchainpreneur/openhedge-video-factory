from step1 import *
dn=q.c<q.c.shift();up=q.c>q.c.shift();f=lambda n:(dn.rolling(n).sum()==n).values
T=lambda a,k:hold_state(a,np.zeros(len(q),bool),k)
print(time.strftime("%F %T",time.gmtime()))
V={"C2 two red":red(q,2),"C4 four red":red(q,4),"C5 five red":red(q,5),
"C3 leave above prev high":hold_state(f(3),(q.c>q.h.shift()).values),
"C3 leave after two green":hold_state(f(3),(up.rolling(2).sum()==2).values),
"C3 fixed 1":T(f(3),1),"C3 fixed 3":T(f(3),3),"C3 fixed 5":T(f(3),5),"C3 fixed 10":T(f(3),10),
"C3 fall over 2%":hold_state(f(3)&(q.c/q.c.shift(3)-1<-.02).values,up.values),
"C3 fall over 4%":hold_state(f(3)&(q.c/q.c.shift(3)-1<-.04).values,up.values),
"C3 red candles":hold_state(((q.c<q.o).rolling(3).sum()==3).values,(q.c>q.o).values)}
for k,w in V.items(): show(k,w)
