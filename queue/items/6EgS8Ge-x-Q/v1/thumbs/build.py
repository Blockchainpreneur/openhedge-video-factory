"""Thumbnail options for qhn71 (a1..a6) and 6EgS8 (b1..b6). Real curve and true-to-scale areas. python3 build.py -> html files + index.html"""
import json,math,pathlib,base64
H=pathlib.Path(__file__).parent;R=H.parents[4];X=json.load(open(R/"remotion/src/videos/full2/data.json"))
S={}
for n in("sil","sil2","sil4"):
    d=json.load(open(R/f"remotion/src/estilo2/{n}.json"));S.update({k:v for k,v in d.items() if isinstance(v,dict) and "p" in v})
F="".join(f"@font-face{{font-family:G;font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode((R/f'remotion/public/fonts/Geist-{w}.woff2').read_bytes()).decode()})}}" for w in(500,600))
UP="#12c76a";eq=X["eq"];n=240;E=[eq[round(i*(len(eq)-1)/(n-1))] for i in range(n)]
def cur(x0,x1,y0,y1,log=True):
    f=(lambda v:math.log(v)) if log else(lambda v:v);a,b=f(1 if log else 0),f(E[-1]);return[(x0+(x1-x0)*i/(n-1),y0-(f(v)-a)/(b-a)*(y0-y1)) for i,v in enumerate(E)]
P=lambda q:"M"+"L".join(f"{a:.1f} {b:.1f}" for a,b in q)
t=lambda x,y,s,w,c="currentColor",a="start",W=600,ls=-.06:f'<text x="{x}" y="{y}" font-size="{s}" font-weight="{W}" fill="{c}" text-anchor="{a}" letter-spacing="{ls}em">{w}</text>'
dot=lambda x,y,r,c=UP:f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{c}"/>'
line=lambda q,w,c="currentColor",o=1:f'<path d="{P(q)}" fill="none" stroke="{c}" stroke-width="{w}" opacity="{o}" stroke-linejoin="round" stroke-linecap="round"/>'
def shade(q,base,k=26):return "".join(line([(a,base+(b-base)*(j/k)) for a,b in q],1.6,o=.05+.5*(j/k)**2) for j in range(1,k))
def sil(name,x,y,h,c="currentColor"):
    s=S[name];z=h/s["h"];d="".join("M"+"L".join(f"{p[i]:.1f} {p[i+1]:.1f}" for i in range(0,len(p),2))+"Z" for p in s["p"]);return f'<path transform="translate({x} {y}) scale({z}) translate({-s["w"]/2} {-s["h"]})" d="{d}" fill="{c}" fill-rule="evenodd"/>'

DAY=1.151;A=[];B=[];W0="#fff"
arc=lambda cx,cy,r,a0,a1:"M%.1f %.1f A%.1f %.1f 0 %d 1 %.1f %.1f"%(cx+r*math.sin(a0),cy-r*math.cos(a0),r,r,int(a1-a0>math.pi),cx+r*math.sin(a1),cy-r*math.cos(a1))
G="#8a8a8a"
def arrow(x,y,w,c="currentColor",k=12):return f'<path d="M{x} {y}h{w}m-34 -34l34 34l-34 34" fill="none" stroke="{c}" stroke-width="{k}" stroke-linecap="round" stroke-linejoin="round"/>'
def money(y,s1,x=40):   # $10K -> $2.6M on one line
    a=s1*.62;return t(x,y,a,"$10K",ls=-.06)+arrow(x+a*2.36,y-a*.36,s1*.46)+t(x+a*2.36+s1*.62,y,s1,"$2.6M",ls=-.065)
# ---- video 2: the rule on TQQQ
q=cur(60,1130,660,420);B.append((0,shade(q,700)+line(q,10)+dot(*q[-1],26)+money(225,250)+t(44,350,92,"4 trades a year",ls=-.05),"This Trading Rule Is Almost Too SIMPLE. I Tested It"))
r0=17;r1=r0*math.sqrt(263.6921);cx,cy=900,372;B.append((0,dot(cx,cy,f"{r1:.1f}",W0)+t(cx-4,cy+66,186,"$2.6M","#000","middle")+t(40,170,120,"One rule.",ls=-.055)+t(40,296,120,"16 years.",ls=-.055)+dot(66,500,r0)+t(110,540,120,"$10K",ls=-.055)+arrow(420,500,120),"What If You Only Traded 4 TIMES a Year?"))
g="";c0=27;po=lambda i:(62+(i%c0)*44.5,64+(i//c0)*44.5)
for i in range(365):
    x,y=po(i)
    if i%91!=90 and y>400:g+=f'<circle cx="{x:.1f}" cy="{y:.1f}" r="8.5" fill="#5c5c5c"/>'
gg="";ks=[(3,9),(10,11),(17,9),(22,12)]
for r in range(9,15):
    for c in range(27):
        x,y=62+c*44.5,64+r*44.5+10
        gg+=dot(x,y,34) if(c,r)in ks else f'<circle cx="{x:.1f}" cy="{y:.1f}" r="8.5" fill="#5c5c5c"/>'
B.append((0,t(40,205,196,"Trade 4 days.",ls=-.06)+t(40,390,196,"Skip 361.",c=G,ls=-.06)+gg,"The Rule That Turned $10K Into $2.6 MILLION (Tested)"))
q=cur(50,1185,668,668-(668-300)*E[-1]/max(E),False);B.append((1,shade(q,690)+line(q,11)+dot(*q[-1],28)+sil("espalda",470,720,300,"#000")+money(215,235)+t(44,335,88,"doing almost nothing",ls=-.05),"I Tested the LAZIEST Way to Trade Stocks"))
B.append((0,t(560,672,870,"4",a="end")+t(610,250,150,"trades")+t(610,390,150,"a year")+arrow(618,540,90,UP,16)+t(770,600,170,"$2.6M",UP,ls=-.06),"Could You Follow This Rule for 16 YEARS?"))
z=E[30:205];a,b=math.log(z[0]),math.log(z[-1]);q=[]
for i,v in enumerate(z):
    u=i/(len(z)-1);l=a+(b-a)*u;q.append((60+1130*u,680-u*250+(l-math.log(v))*150))
B.append((0,line(q,7)+line([(60,680),(1190,430)],20,UP)+t(40,190,158,"Above? Sell.",ls=-.06)+t(40,350,158,"Below? Buy.",ls=-.06),"The Only Trading Rule You Need? I Ran It 50,000 TIMES"))
# ---- video 1: Claude and the night
Y=json.load(open(R/"remotion/src/videos/full1/data.json"))
bar=lambda x,w,h,c:"".join(f'<rect x="{x}" y="{690-18-k*22}" width="{w}" height="13" rx="6" fill="{c}"/>' for k in range(int(h/22)))
A.append((0,t(40,200,200,"AI",ls=-.05)+t(1240,200,200,"+11.8%",UP,"end",ls=-.065)+t(40,372,128,"S&amp;P 500",c=G,ls=-.05)+t(1240,372,128,"+8.8%",c=G,a="end",ls=-.06)+line([(60+1080*i/(len(Y["sh"])-1),640-(v-.9)*820+20) for i,v in enumerate(Y["sh"])],5,"#6a6a6a")+(lambda q:line(q,11)+dot(*q[-1],24))([(60+1080*i/(len(Y["sa"])-1),660-(v-.9)*820) for i,v in enumerate(Y["sa"])]),"Can AI Beat the Stock Market? I Locked 2026 to Find Out"))
A.append((0,t(40,250,212,"Buy at 4 pm.",ls=-.062)+t(40,460,170,"Sell tomorrow.",c=G,ls=-.06)+line([(64,592),(1080,592)],10)+dot(64,592,24,W0)+dot(1080,592,40),"I Asked AI the BEST Time to Buy Stocks"))
A.append((0,dot(972,350,276,W0)+sil("espalda",972,722,420,"#000")+t(40,250,126,"Stocks rise",ls=-.06)+t(40,390,126,"while you",ls=-.06)+t(40,530,126,"sleep.",ls=-.06)+dot(64,626,22),"Most Stock Gains Happen at NIGHT. Can AI Catch Them?"))
ra=62;rb=ra*math.sqrt(26.463/DAY)
A.append((0,dot(890,360,f"{rb:.1f}",W0)+t(886,410,190,"$26K","#000","middle",ls=-.065)+t(888,520,76,"night","#000","middle",ls=-.05)+dot(210,300,ra,"#6a6a6a")+t(210,480,130,"$1.2K",a="middle",ls=-.06)+t(210,562,76,"day",c=G,a="middle",ls=-.05)+t(40,690,42,"$1,000 since 1993, before costs",c=G,W=500,ls=-.03),"Why Do Stocks Make Money at NIGHT? I Asked AI"))
g="";c1=53
for r in range(17,30):
    for c in range(53):
        x,y=40+c*23.1,34+r*23.1
        if (x-980)**2+(y-556)**2>92**2:g+=f'<circle cx="{x:.1f}" cy="{y:.1f}" r="5.6" fill="#6a6a6a"/>'
A.append((0,t(40,190,147,"AI tried 1,585 rules.",ls=-.065)+t(40,345,147,"One won.",ls=-.062)+g+dot(980,556,58),"I Made CLAUDE Hunt for the Best Trading Rule"))
m="".join(dot([136,356,576,838,1100][k],525,138 if k==3 else 92,UP if k==3 else "#6a6a6a") for k in range(5))
A.append((0,m+t(40,175,164,"Buy this night.",ls=-.062)+t(40,335,164,"Skip the rest.",c=G,ls=-.062),"AI Found Which NIGHTS to Buy Stocks"))
for K,O in(("a",A),("b",B)):
    for i,(w,b_,_) in enumerate(O,1):(H/f"{K}{i}.html").write_text(f'<!DOCTYPE html><meta charset=utf-8><style>{F}body{{margin:0;background:{"#fff" if w else "#000"}}}svg{{display:block;font-family:G;color:{"#000" if w else "#fff"}}}</style><svg width=1280 height=720 viewBox="0 0 1280 720">{b_}</svg>')
card=lambda K,i,ti,d:f'<div class=c><div class=im><img src="{K}{i}.png"><b>{d}</b></div><div class=r><i>{"1" if K=="a" else "2"}.{i}</i><div><h3>{ti}</h3><p>OpenHedge</p></div></div></div>'
sec=lambda K,O,h,d:f"<h2>{h}</h2><div class=g>"+"".join(card(K,i,o[2],d) for i,o in enumerate(O,1))+"</div><h4>Así se ven en el celular</h4><div class=s>"+"".join(f'<img src="{K}{i}.png">' for i in range(1,7))+"</div>"
(H/"index.html").write_text(f"""<!DOCTYPE html><html lang=es><meta charset=utf-8><title>Miniaturas y títulos</title><style>{F}
body{{margin:0;font-family:G;background:#fff;color:#0a0a0a;padding:56px 5vw 80px;letter-spacing:-.02em}}h1{{font-size:44px;font-weight:600;margin:0 0 8px;letter-spacing:-.045em}}.l{{font-size:18px;margin:0 0 20px;color:#555}}h2{{font-size:30px;font-weight:600;margin:56px 0 22px;letter-spacing:-.04em}}h4{{font-size:16px;font-weight:500;color:#555;margin:34px 0 12px}}
.g{{display:grid;grid-template-columns:repeat(3,1fr);gap:36px 24px}}@media(max-width:900px){{.g{{grid-template-columns:1fr 1fr}}}}@media(max-width:560px){{.g{{grid-template-columns:1fr}}}}.im{{position:relative}}.im img{{width:100%;display:block;border-radius:12px;box-shadow:0 0 0 1px #0002}}.im b{{position:absolute;right:8px;bottom:8px;background:#000c;color:#fff;font-size:13px;font-weight:500;padding:3px 6px;border-radius:5px}}
.r{{display:flex;gap:12px;margin-top:12px}}.r i{{font-style:normal;font-weight:600;font-size:17px;min-width:36px;color:#0a7d42}}h3{{font-size:18px;line-height:1.25;font-weight:600;margin:0}}.r p{{margin:4px 0 0;color:#606060;font-size:14px}}.s{{display:flex;gap:12px;flex-wrap:wrap}}.s img{{width:168px;border-radius:8px;box-shadow:0 0 0 1px #0002}}</style>
<h1>Título y miniatura, segunda ronda</h1><p class=l>Dime los números, por ejemplo «1.5 y 2.2». También puedes mezclar: la miniatura de una con el título de otra.</p>{sec("a",A,"Video 1: Claude y las noches","9:27")}{sec("b",B,"Video 2: una regla, cuatro operaciones al año","7:37")}</html>""")
