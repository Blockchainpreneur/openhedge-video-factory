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

A=[];B=[];W0="#fff"
arc=lambda cx,cy,r,a0,a1:"M%.1f %.1f A%.1f %.1f 0 %d 1 %.1f %.1f"%(cx+r*math.sin(a0),cy-r*math.cos(a0),r,r,int(a1-a0>math.pi),cx+r*math.sin(a1),cy-r*math.cos(a1))
# ---- video 2: the rule on TQQQ
q=cur(70,1150,650,430);B.append((0,shade(q,690)+line(q,10)+dot(*q[-1],26)+t(44,352,392,"$2.6M"),"I Tested the 4-TRADES-A-YEAR Rule"))
r0=20.5;r1=r0*math.sqrt(263.6921);cx,cy=800,360;B.append((0,dot(cx,cy,f"{r1:.1f}",W0)+t(cx-6,cy+78,222,"$2.6M","#000","middle")+dot(200,cy-20,r0)+t(200,cy+92,88,"$10K",a="middle",ls=-.05),"One RULE, 16 Years Later"))
g="";c0=27;po=lambda i:(62+(i%c0)*44.5,64+(i//c0)*44.5)
for i in range(365):
    x,y=po(i)
    if i%91!=90 and not(x<815 and 232<y<500):g+=f'<circle cx="{x:.1f}" cy="{y:.1f}" r="8.5" fill="#5c5c5c"/>'
B.append((0,g+"".join(dot(*po(i),36) for i in range(365) if i%91==90)+t(40,445,262,"4 days."),"$10K Into $2.6 MILLION. I Tested the Rule"))
q=cur(50,1175,668,668-(668-62)*E[-1]/max(E),False);B.append((1,shade(q,690)+line(q,11)+dot(*q[-1],28)+sil("espalda",560,720,330,"#000")+t(44,262,270,"$2.6M")+t(56,352,72,"from $10K",W=500,ls=-.05),"I Tested the LAZIEST Trading Rule"))
B.append((0,t(600,672,870,"4",a="end")+t(650,500,140,"trades")+t(650,640,140,"a year")+"".join(dot(690+k*108,300,36) for k in range(4)),"I Tested a $2.6 MILLION Rule"))
z=E[30:205];a,b=math.log(z[0]),math.log(z[-1]);q=[]
for i,v in enumerate(z):
    u=i/(len(z)-1);l=a+(b-a)*u;q.append((60+1130*u,650-u*400+(l-math.log(v))*190))
B.append((0,line(q,7)+line([(60,650),(1190,250)],20,UP)+t(40,270,280,"1 rule."),"I Ran One Rule 50,000 TIMES"))
# ---- video 1: Claude and the night
Y=json.load(open(R/"remotion/src/videos/full1/data.json"))
A.append((0,t(40,480,430,"4:00",ls=-.07)+t(930,480,190,"pm")+dot(1010,250,44),"I Asked Claude WHEN to Buy Stocks"))
g="";c1=53
for i in range(1585):
    x,y=40+(i%c1)*23.1,34+(i//c1)*23.1
    if i!=1019 and not(x<905 and 195<y<510):g+=f'<circle cx="{x:.1f}" cy="{y:.1f}" r="5.4" fill="#6a6a6a"/>'
x,y=1062,352;A.append((0,g+f'<circle cx="{x}" cy="{y}" r="96" fill="#000"/>'+dot(x,y,58)+t(34,456,318,"1,585",ls=-.065),"I Let CLAUDE Hunt for ONE Rule"))
A.append((0,dot(890,350,318,W0)+sil("espalda",890,722,430,"#000")+t(44,330,150,"After")+t(44,470,150,"dark.")+dot(78,560,24),"I Made CLAUDE Study the Night"))
A.append((1,f'<path d="{arc(900,360,270,0,2*math.pi*.9999)}" fill="none" stroke="#e4e4e4" stroke-width="62"/><path d="{arc(900,360,270,0,2*math.pi*.06)}" fill="none" stroke="{UP}" stroke-width="62" stroke-linecap="round"/>'+t(40,440,330,"6%")+t(54,530,64,"of the time",W=500,ls=-.05),"CLAUDE's Rule Mostly Does NOTHING"))
sa=Y["sa"];q=[(60+1110*i/(len(sa)-1),650-(v-min(sa))/(max(sa)-min(sa))*250) for i,v in enumerate(sa)]
A.append((0,shade(q,692)+line(q,10)+dot(*q[-1],26)+t(40,320,340,"+11.8%",ls=-.07),"I Locked Away 2026. Then I Tested CLAUDE"))
m="";
for k in range(5):
    x=[136,356,576,838,1100][k];m+=dot(x,480,138 if k==3 else 92,UP if k==3 else W0)
A.append((0,m+t(40,250,230,"This one."),"Claude Found Which NIGHTS to Buy"))
for K,O in(("a",A),("b",B)):
    for i,(w,b_,_) in enumerate(O,1):(H/f"{K}{i}.html").write_text(f'<!DOCTYPE html><meta charset=utf-8><style>{F}body{{margin:0;background:{"#fff" if w else "#000"}}}svg{{display:block;font-family:G;color:{"#000" if w else "#fff"}}}</style><svg width=1280 height=720 viewBox="0 0 1280 720">{b_}</svg>')
card=lambda K,i,ti,d:f'<div class=c><div class=im><img src="{K}{i}.png"><b>{d}</b></div><div class=r><i>{"1" if K=="a" else "2"}.{i}</i><div><h3>{ti}</h3><p>OpenHedge</p></div></div></div>'
sec=lambda K,O,h,d:f"<h2>{h}</h2><div class=g>"+"".join(card(K,i,o[2],d) for i,o in enumerate(O,1))+"</div><h4>Así se ven en el celular</h4><div class=s>"+"".join(f'<img src="{K}{i}.png">' for i in range(1,7))+"</div>"
(H/"index.html").write_text(f"""<!DOCTYPE html><html lang=es><meta charset=utf-8><title>Miniaturas y títulos</title><style>{F}
body{{margin:0;font-family:G;background:#fff;color:#0a0a0a;padding:56px 5vw 80px;letter-spacing:-.02em}}h1{{font-size:44px;font-weight:600;margin:0 0 8px;letter-spacing:-.045em}}.l{{font-size:18px;margin:0 0 20px;color:#555}}h2{{font-size:30px;font-weight:600;margin:56px 0 22px;letter-spacing:-.04em}}h4{{font-size:16px;font-weight:500;color:#555;margin:34px 0 12px}}
.g{{display:grid;grid-template-columns:repeat(3,1fr);gap:36px 24px}}@media(max-width:900px){{.g{{grid-template-columns:1fr 1fr}}}}@media(max-width:560px){{.g{{grid-template-columns:1fr}}}}.im{{position:relative}}.im img{{width:100%;display:block;border-radius:12px;box-shadow:0 0 0 1px #0002}}.im b{{position:absolute;right:8px;bottom:8px;background:#000c;color:#fff;font-size:13px;font-weight:500;padding:3px 6px;border-radius:5px}}
.r{{display:flex;gap:12px;margin-top:12px}}.r i{{font-style:normal;font-weight:600;font-size:17px;min-width:36px;color:#0a7d42}}h3{{font-size:18px;line-height:1.25;font-weight:600;margin:0}}.r p{{margin:4px 0 0;color:#606060;font-size:14px}}.s{{display:flex;gap:12px;flex-wrap:wrap}}.s img{{width:168px;border-radius:8px;box-shadow:0 0 0 1px #0002}}</style>
<h1>Elige título y miniatura</h1><p class=l>Dime los números, por ejemplo «1.5 y 2.2». También puedes mezclar: la miniatura de una con el título de otra.</p>{sec("a",A,"Video 1: Claude y las noches","9:27")}{sec("b",B,"Video 2: una regla, cuatro operaciones al año","7:37")}</html>""")
