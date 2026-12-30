"""Solid silhouettes with a detailed EDGE only (user, round 3): flat fill, loose hair, stubble and fur on the contour, nothing inside.
Out: sil4.json {name:{w,h,p:[[x,y,..]],s:[[x,y,dx,dy,len,width,phase]]}}. Strands are drawn and swayed at render time."""
import re,json,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as gf,label
from skimage.measure import find_contours,approximate_polygon
R="/root/qv/estilo2/";rng=np.random.default_rng(3);out={}
def flat(d):
    tk=re.findall(r"[MmCcLlHhVvZz]|-?\d*\.?\d+",d);i=0;cur=np.zeros(2);st=cur;cmd="";P=[];pts=[]
    def num(n):
        nonlocal i;v=[float(x) for x in tk[i:i+n]];i+=n;return np.array(v)
    while i<len(tk):
        if tk[i].isalpha():
            cmd=tk[i];i+=1
            if cmd in"Zz":P.append(pts);pts=[];cur=st;continue
        rel=cmd.islower();c=cmd.lower();o=cur if rel else 0*cur
        if c=="m":cur=num(2)+o;st=cur;pts=[cur];cmd="l" if rel else "L"
        elif c=="l":cur=num(2)+o;pts.append(cur)
        elif c=="h":cur=np.array([num(1)[0]+o[0],cur[1]]);pts.append(cur)
        elif c=="v":cur=np.array([cur[0],num(1)[0]+o[1]]);pts.append(cur)
        elif c=="c":
            q=num(6).reshape(3,2)+o
            for t in np.linspace(.125,1,8):pts.append((1-t)**3*cur+3*(1-t)**2*t*q[0]+3*(1-t)*t*t*q[1]+t**3*q[2])
            cur=q[2]
    return P
area=lambda p:.5*np.sum(p[:,0]*np.roll(p[:,1],-1)-np.roll(p[:,0],-1)*p[:,1])
def walk(p,step):
    q=np.vstack([p,p[:1]]);s=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))];u=np.arange(0,s[-1],step);return np.stack([np.interp(u,s,q[:,k]) for k in(0,1)],1)
def strands(p,step,rule):
    q=walk(p,step);sm=np.stack([gf(q[:,k],5,mode="wrap") for k in(0,1)],1);t=np.roll(sm,-2,0)-np.roll(sm,2,0);t/=np.hypot(*t.T)[:,None]+1e-9;sg=np.sign(area(p));n=np.stack([t[:,1],-t[:,0]],1)*sg;o=[]
    for (x,y),m,g in zip(q,n,t):
        r=rule(x,y,m)
        if r is None or rng.random()>r[0]:continue
        _,L,flow,a,wd=r;fl=np.array(flow);g2=g*(1 if g@fl>=0 else -1);cl=np.sin(x*.045)+np.sin(y*.06+1);
        if cl<-.55 and rng.random()<.75:continue
        v=g2*.9+m*a*.42+rng.normal(0,.13,2);v/=np.hypot(*v)+1e-9
        if v@m<.08:v=v+m*(.12-v@m);v/=np.hypot(*v)
        o.append([round(float(x-m[0]*3),1),round(float(y-m[1]*3),1),round(float(v[0]),3),round(float(v[1]),3),round(float(L*rng.uniform(.35,1)**1.5),1),wd,round(float(rng.uniform(0,6.28)),2)])
    return o
def put(n,w,h,P,step,rule):
    P=[p for p in P if abs(area(p))>120];big=max(P,key=lambda p:abs(area(p)));out[n]=dict(w=round(w,1),h=round(h,1),p=[[round(float(v),1) for v in p.ravel()] for p in P],s=strands(big,step,rule) if rule else []);print(n,out[n]["w"],out[n]["h"],"pts",sum(len(p) for p in P),"strands",len(out[n]["s"]))
def luis(n,hair,crop=1.0):
    a=np.array(Image.open(R+f"pub/ink/{n}_1_b.png").convert("LA"))[:,:,1].astype("f4")/255;a=a[:int(a.shape[0]*crop)];L,_=label(a>.5);c=np.bincount(L.ravel());c[0]=0;a=a*(gf((L==c.argmax()).astype("f4"),2)>.02)
    H,W=a.shape;a=np.pad(a,1);P=[approximate_polygon(c[:,::-1]-1,.4)[:-1] for c in find_contours(a,.5)];put(n,W,H,P,2.6,lambda x,y,m:hair(x/W,y/H,m,H))
# head-only rules: (probability, length, flow, outward weight, width)
def top(k,L,back=0):return lambda x,y,m,H:(.42,H*L*1.7,(back or (1 if x>.5 else -1),.5),.8,2.4) if y<k and m[1]<.75 else None
def perfil(x,y,m,H):
    if y<.30 and m[1]<.6 and x>.12:return(.40,H*.058,(.9,-.1),.75,3.4)
    if x>.6 and .10<y<.52:return(.36,H*.046,(.1,1),.8,3)
    if x<.36 and .40<y<.605 and (m[1]>-.2):return(.6,H*.011,(-.1,1),1.3,2)
    return None
def perfil3(x,y,m,H):
    if y<.115 and m[1]<.6:return(.55,H*.014,(-.6,-.1),.8,2)
    if x<.40 and y<.22:return(.5,H*.011,(-.3,.6),.8,2)
    if x>.52 and .235<y<.34 and m[1]>-.2:return(.6,H*.0045,(.1,.5),1,1.6)
    return None
luis("perfil",perfil);luis("perfil3",perfil3);luis("espalda",top(.17,.013));luis("frente",top(.062,.0075));luis("camina",top(.062,.0075));luis("manos",top(.18,.014,.2));luis("mano2",top(.2,.016));luis("laptop",top(.12,.012));luis("movil",top(.15,.013));luis("piensa",top(.2,.013));luis("habla",top(.12,.009))
J=json.load(open(R+"sil_ani.json"))
fur=lambda h:lambda x,y,m:(.5,h*(.05 if y<.62*h else .022),(.6,.8),.8,4)
for n,rule in(("whale1",0),("whale3",0),("shark2",0),("bull5",0),("bison1",1),("bear1",1),("lion1",0)):
    s=J[n];g=re.search(r"translate\(([-\d.]+)[ ,]([-\d.]+)\) ?scale\(([-\d.]+)[ ,]([-\d.]+)\)",s["t"] or "");tx,ty,sx,sy=map(float,g.groups()) if g else(0,0,1,1);P=[]
    for d in s["d"]:
        for p in flat(d):
            p=np.array(p)*[sx,sy]+[tx,ty]
            if len(p)>3:P.append(approximate_polygon(np.vstack([p,p[:1]]),.25)[:-1])
    put(n,s["w"],s["h"],P,4.5,fur(s["h"]) if rule else None)
im=Image.open(R+"pub/ink/pez_b.png").convert("LA");im=im.resize((300,int(300*im.height/im.width)));a=np.pad(gf(np.array(im)[:,:,1].astype("f4")/255,1.2),1);P=[approximate_polygon(c[:,::-1]-1,.7)[:-1] for c in find_contours(a,.5)];put("pez",im.width,im.height,[max(P,key=lambda p:abs(area(p)))],3,None)
json.dump(out,open(R+"sil4.json","w"),separators=(",",":"))
from PIL import ImageDraw
W=Image.new("RGB",(1900,1500),"white");D=ImageDraw.Draw(W)
for i,(n,s) in enumerate(out.items()):
    z=min(455/s["w"],360/s["h"]);ox,oy=i%4*475+10,i//4*372+5
    if i>=16:break
    for k,p in enumerate(s["p"]):D.polygon([(ox+x*z,oy+y*z) for x,y in zip(p[::2],p[1::2])],fill="black" if abs(area(np.array(p).reshape(-1,2)))==max(abs(area(np.array(q).reshape(-1,2))) for q in s["p"]) else "white")
    for x,y,dx,dy,l,w,_ in s["s"]:D.line([(ox+x*z,oy+y*z),(ox+(x+dx*l)*z,oy+(y+dy*l)*z)],fill='black')
W.save(R+"sil4.jpg",quality=90)
