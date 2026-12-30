"""Title and thumbnail options for videos 3 to 6 (c, d, e, f). Real curve and true-to-scale areas. python3 build.py -> html files + index.html"""
import json,math,pathlib,base64
H=pathlib.Path(__file__).parent;R=H.parents[1];X=json.load(open(R/"remotion/src/videos/full2/data.json"))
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

W0="#fff";G="#8a8a8a";I=R/"queue/items";J=lambda p:json.load(open(I/p));C=[];D=[];Eo=[];Fo=[]
arrow=lambda x,y,w,c="currentColor",k=12:f'<path d="M{x} {y}h{w}m-34 -34l34 34l-34 34" fill="none" stroke="{c}" stroke-width="{k}" stroke-linecap="round" stroke-linejoin="round"/>'
def money(y,s1,a0,b0,x=40,c="currentColor"):
    a=s1*.62;return t(x,y,a,a0,ls=-.06)+arrow(x+a*2.36,y-a*.36,s1*.46)+t(x+a*2.36+s1*.62,y,s1,b0,c,ls=-.065)
def cv(v,x0,x1,y0,y1,n=260,lg=True,lo=None,hi=None):
    v=[v[round(i*(len(v)-1)/(n-1))] for i in range(n)];f=math.log if lg else(lambda z:z);a=f(lo or min(v));b=f(hi or max(v));return[(x0+(x1-x0)*i/(n-1),y0-(f(z)-a)/(b-a)*(y0-y1)) for i,z in enumerate(v)]
small=lambda w,x=40,y=692:t(x,y,40,w,c=G,W=500,ls=-.03)
# ---- video 3 (c): the 9% rule since 1985. Typical of 63 calendars: $24.8M
M=J("Sz27IEzQN00/v1/exp_u/median.json");o3=J("Sz27IEzQN00/v1/exp_u/out.json")["curves"];q=cv(M["E"],60,1180,600,330)
C.append((0,shade(q,640)+line(q,9)+dot(*q[-1],26)+money(225,250,"$10K","$24M")+small("typical result, simulated since 1985"),"I Tested the LAZIEST Trading Rule Through 41 Years of Crashes"))
q=cv(M["E"],60,1180,640,300);C.append((1,shade(q,670)+line(q,10)+dot(*q[-1],26)+t(40,190,160,"It lost 99%.",c="#7a7a7a",ls=-.06)+t(40,350,160,"Then: $24M.",ls=-.06),"This Trading Rule Lost 99% and Still Made MILLIONS"))
ra=94;rb=ra*math.sqrt(24.83/2.877);C.append((0,dot(900,372,f"{rb:.1f}",W0)+t(896,410,180,"$24M","#000","middle",ls=-.065)+t(900,505,72,"one rule","#000","middle",ls=-.05)+dot(200,250,ra,"#6a6a6a")+t(212,470,130,"$2.9M",a="middle",ls=-.06)+t(212,552,72,"Nasdaq",c=G,a="middle",ls=-.05)+small("$10K since 1985"),"Can One Simple Rule Beat the NASDAQ? I Tested 41 Years"))
q=cv(o3["rule 9"],60,1190,640,250);k=round(len(q)*.59);C.append((1,line(q[k:],11)+dot(*q[-1],28)+f'<rect x="40" y="235" width="{q[k][0]-40:.0f}" height="430" rx="26" fill="#000"/>'+t(40+(q[k][0]-40)/2,555,300,"?","#fff","middle")+t(40,170,138,"What came before?",ls=-.062),"This Rule Made $2.6M. So I Tested the 25 Years BEFORE It"))
C.append((0,t(40,220,150,"Start 1985",ls=-.06)+t(1240,220,190,"$24M",UP,"end",ls=-.065)+t(40,440,150,"Start 2000",c=G,ls=-.06)+t(1240,440,190,"$3K",c=G,a="end",ls=-.065)+t(40,630,112,"Same rule. Same $10K.",ls=-.055),"I Tested What LUCK Is Worth in the Stock Market"))
b=lambda x,w,h,c:"".join(f'<rect x="{x}" y="{648-k*22}" width="{w}" height="13" rx="6" fill="{c}"/>' for k in range(int(h/22)))
C.append((1,b(640,230,480,"#000")+b(925,230,480*1.715/2.877,"#8a8a8a")+t(755,145,104,"$2.9M",a="middle",ls=-.06)+t(1040,335,104,"$1.7M",c="#7a7a7a",a="middle",ls=-.06)+t(755,708,46,"1x",a="middle",ls=-.03)+t(1040,708,46,"3x",a="middle",ls=-.03)+t(40,280,140,"3x bet.",ls=-.06)+t(40,430,140,"Less",ls=-.06)+t(40,580,140,"money.",ls=-.06),"Why Does 3x the Nasdaq Make LESS Money? I Tested It"))
# ---- video 4 (d): the 200-day line, 1986-2026
o4=J("9WR5vrDemmA/v1/exp_u/out.json");c4=o4["curves"];q=cv(c4["3x rule"],60,1180,640,400)
D.append((1,shade(q,672)+line(q,10)+dot(*q[-1],26)+money(215,240,"$10K","$10M")+t(44,335,92,"One line on a chart.",ls=-.05),"Why Does This Simple Rule Need LEVERAGE to Work?"))
g="".join(dot(56+(i%39)*30.7,436+(i//39)*38,11,UP if i==170 else W0) for i in range(271));D.append((0,t(40,190,164,"I tried 271.",ls=-.062)+t(40,355,164,"All 271 won.",ls=-.062)+t(1240,190,44,"3x Nasdaq, 40 years,",c=G,a="end",W=500,ls=-.03)+t(1240,245,44,"vs never selling",c=G,a="end",W=500,ls=-.03)+g,"I Tested 271 Versions of Wall Street's Favorite LINE"))
q=cv(c4["3x rule"],60,1190,660,400);dd=c4["d"];n5=[]
for T_ in sorted(o4["trips"],key=lambda z:z[4]/z[6])[:5]:n5.append(next(i for i,x in enumerate(dd) if x>=T_[0])/(len(dd)-1))
D.append((0,line(q,7,"#8a8a8a")+"".join(dot(*q[round(u*259)],27) for u in n5)+t(40,200,176,"5 decisions.",ls=-.062)+t(40,365,176,"$10 million.",ls=-.062),"40 Years of Nasdaq Came Down to 5 DECISIONS"))
ra=88;rb=ra*math.sqrt(10.445/.973);D.append((1,dot(900,372,f"{rb:.1f}","#000")+t(896,420,190,"$10M","#fff","middle",ls=-.065)+t(900,520,72,"one rule","#fff","middle",ls=-.05)+dot(200,250,ra,"#9a9a9a")+t(212,470,130,"$973K",a="middle",ls=-.06)+t(212,552,72,"never sell",c="#7a7a7a",a="middle",ls=-.05)+t(40,692,40,"3x Nasdaq, $10K since 1986",c="#7a7a7a",W=500,ls=-.03),"Can One Simple Rule TAME a 3x Nasdaq Fund?"))
a,b2=660,880;P0,S0=c4["ndx"][a:b2],c4["sma"][a:b2];lo,hi=min(P0+S0),max(P0+S0);D.append((0,line(cv(P0,60,1200,690,400,lo=lo,hi=hi),7)+line(cv(S0,60,1200,690,400,lo=lo,hi=hi),18,UP)+t(40,190,164,"Above? Own it.",ls=-.062)+t(40,350,164,"Below? Wait.",ls=-.062),"The 200-Day Rule: I Tested It on 40 Years of NASDAQ"))
tk="";cx,cy,rr=925,560,285
for i in range(61):
    an=math.pi*(1+i/60);r2=rr-(58 if i%10==0 else 34);on=i==18;tk+=f'<path d="M{cx+rr*math.cos(an):.1f} {cy+rr*math.sin(an):.1f}L{cx+r2*math.cos(an):.1f} {cy+r2*math.sin(an):.1f}" stroke="{"#000" if i%10==0 else "#9a9a9a"}" stroke-width="7" stroke-linecap="round"/>'
an=math.pi*(1+18/60);D.append((1,tk+f'<path d="M{cx} {cy}L{cx+205*math.cos(an):.1f} {cy+205*math.sin(an):.1f}" stroke="#000" stroke-width="16" stroke-linecap="round"/>'+dot(cx,cy,26,"#000")+dot(cx+(rr-20)*math.cos(an),cy+(rr-20)*math.sin(an),34)+t(40,250,230,"1.9x",ls=-.065)+t(40,410,112,"changes",ls=-.055)+t(40,525,112,"everything",ls=-.055)+t(cx-rr+4,632,52,"1x",a="middle",ls=-.03)+t(cx+rr-4,632,52,"4x",a="middle",ls=-.03),"How Much LEVERAGE Is Too Much? I Tested 40 Years"))
# ---- video 5 (e): discounted shares and the public date
def tag(x,y,w,h,c):return f'<path d="M{x+70} {y}H{x+w-26}a26 26 0 0 1 26 26V{y+h-26}a26 26 0 0 1 -26 26H{x+70}L{x} {y+h/2}Z" fill="{c}"/>'+dot(x+72,y+h/2,17,"#fff" if c=="#000" else "#000")
Eo.append((1,t(40,265,150,"They pay",ls=-.06)+tag(660,95,560,240,"#000")+t(976,275,170,"$89","#fff","middle",ls=-.06)+t(40,545,150,"You pay",c="#7a7a7a",ls=-.06)+tag(660,385,560,240,"#c9c9c9")+t(976,565,170,"$100","#000","middle",ls=-.06),"The SEC Posts the Day Hedge Funds Can SELL"))
g="".join((dot(850+(i%7)*62,230+(i//7)*88,56) if i==18 else dot(850+(i%7)*62,230+(i//7)*88,14,"#6a6a6a")) for i in range(35));Eo.append((0,t(40,230,134,"Hedge funds",ls=-.062)+t(40,380,134,"can sell",ls=-.062)+t(40,530,134,"this day.",ls=-.062)+small("the date is public")+g,"Hedge Funds Can Sell on a PUBLIC Date. I Tested 2,302 of Them"))
Eo.append((0,t(40,300,300,"11% off",ls=-.065)+t(44,440,120,"hedge fund price",ls=-.055)+"".join(dot(60+i*64.4,590,24,UP if i<2 else "#6a6a6a") for i in range(19)),"How Hedge Funds Buy Stocks at a DISCOUNT"))
Eo.append((1,"".join(dot([170,480,790,1100][i],520,130,UP if i<3 else "#c9c9c9") for i in range(4))+t(40,190,158,"3 of 4 trades won",ls=-.064)+t(44,300,76,"tiny stocks, one free SEC notice",c="#7a7a7a",ls=-.05),"One FREE Government Notice, 502 Tiny Stocks. I Tested It"))
q=cv(J("VFZqUStxmH8/v1/exp/out.json")["acct"]["after publication 2017-11-|0.15"]["curve"][1],60,1190,630,380);Eo.append((0,shade(q,650)+line(q,8)+dot(*q[-1],26)+money(215,240,"$10K","$33K")+t(44,335,88,"copying a published paper",ls=-.05)+small("simulated. S&amp;P 500, same years: $32.8K"),"I Copied a Hedge Fund Research Paper for 9 YEARS"))
lk=lambda x,y,c,op:f'<rect x="{x-150}" y="{y}" width="300" height="230" rx="44" fill="{c}"/><path d="M{x-92} {y+8}V{y-80}a92 92 0 0 1 184 0V{y-(50 if op else -8)}" fill="none" stroke="{c}" stroke-width="44" stroke-linecap="round"/>'
Eo.append((1,lk(1070,390,"#000",True)+dot(1070,505,36)+t(40,215,160,"8,868 deals.",ls=-.064)+t(40,420,136,"Locked for",ls=-.06)+t(40,565,136,"100 days.",ls=-.06),"What Happens When Wall Street's Private Deals UNLOCK?"))
# ---- video 6 (f): 100 copies of the same AI
o6=J("kv3Q4T-XoeE/v1/exp/out.json");c6=o6["curve"];ai=c6["ai"];hi=max(max(z) for z in ai);lo=min(min(z) for z in ai);cu=lambda v,x1=850,y0=680,y1=70:cv([1.]+v,40,x1,y0,y1,n=200,lo=lo,hi=hi);b_=max(range(100),key=lambda i:ai[i][-1]);w_=min(range(100),key=lambda i:ai[i][-1])
fan="".join(line(cu(z),2.2,"#8a8a8a",.55) for z in ai)
Fo.append((0,fan+line(cu(ai[b_]),9,W0)+dot(*cu(ai[b_])[-1],24)+line(cu(ai[w_]),9,W0)+dot(*cu(ai[w_])[-1],20,W0)+t(1240,125,132,"$76K",UP,a="end",ls=-.065)+t(1240,540,132,"$12K",a="end",ls=-.065)+t(40,150,124,"Same AI.",ls=-.06),"I Gave $10,000 to 100 Copies of the SAME AI"))
g="".join(dot(700+(i%10)*56,78+(i//10)*56,28 if i in(37,64) else 19,UP if i in(37,64) else "#b9b9b9") for i in range(100));Fo.append((1,g+t(40,200,150,"100 AIs.",ls=-.064)+t(40,370,150,"2 beat",ls=-.064)+t(40,530,150,"the market",ls=-.064).replace('font-size="150"','font-size="122"'),"Can AI Beat the Stock Market? I Tested 100 COPIES"))
Fo.append((0,t(500,470,360,"33",a="end",ls=-.065)+t(1240,470,250,"1,382",c=G,a="end",ls=-.065)+t(500,575,84,"trades",a="end",ls=-.05)+t(1240,575,84,"trades",c=G,a="end",ls=-.05)+dot(76,120,30)+t(130,150,92,"AI rule",ls=-.05)+t(1240,150,92,"AI trader",c=G,a="end",ls=-.05)+small("which one makes more?"),"AI Trader vs AI Rule: Which One Makes MORE?"))
Fo.append((0,money(225,250,"$10K","$4.6M")+line([(60,560),(700,560)],11)+dot(700,560,28)+f'<path d="M770 560H1010" stroke="#fff" stroke-width="11" stroke-dasharray="1 34" stroke-linecap="round"/>'+t(1040,640,230,"?")+t(60,650,48,"days it had studied",c=G,W=500,ls=-.03)+t(44,335,84,"then I gave it new days",ls=-.05),"My AI Trader Was a GENIUS. Then It Saw New Days"))
g="".join(dot(60+(i%20)*61,440+(i//20)*56,21,UP if (i%20)*5+i//20<58 else "#c0c0c0") for i in range(100));Fo.append((1,t(40,190,164,"58 say buy.",ls=-.062)+t(40,355,164,"42 say no.",c="#7a7a7a",ls=-.062)+g,"I Asked 100 IDENTICAL AIs About One Trade"))
q=cu(c6["rule"],1180,670,330);q=cv([1.]+c6["rule"],60,1190,650,390,n=200);Fo.append((0,shade(q,680)+line(q,10)+dot(*q[-1],26)+money(215,240,"$10K","$43K")+t(44,335,92,"AI decided once",ls=-.05),"I Let AI Make Only ONE Decision in 20 Years"))

for K,O in(("c",C),("d",D),("e",Eo),("f",Fo)):
    for i,(w,b_,_) in enumerate(O,1):(H/f"{K}{i}.html").write_text(f'<!DOCTYPE html><meta charset=utf-8><style>{F}body{{margin:0;background:{"#fff" if w else "#000"}}}svg{{display:block;font-family:G;color:{"#000" if w else "#fff"}}}</style><svg width=1280 height=720 viewBox="0 0 1280 720">{b_}</svg>')
card=lambda K,i,ti,d:f'<div class=c><div class=im><img src="{K}{i}.png"><b>{d}</b></div><div class=r><i>{"cdef".index(K)+3}.{i}</i><div><h3>{ti}</h3><p>OpenHedge</p></div></div></div>'
sec=lambda K,O,h,d:f"<h2>{h}</h2><div class=g>"+"".join(card(K,i,o[2],d) for i,o in enumerate(O,1))+"</div><h4>Así se ven en el celular</h4><div class=s>"+"".join(f'<img src="{K}{i}.png">' for i in range(1,7))+"</div>"
(H/"index.html").write_text(f"""<!DOCTYPE html><html lang=es><meta charset=utf-8><title>Miniaturas y títulos</title><style>{F}
body{{margin:0;font-family:G;background:#fff;color:#0a0a0a;padding:56px 5vw 80px;letter-spacing:-.02em}}h1{{font-size:44px;font-weight:600;margin:0 0 8px;letter-spacing:-.045em}}.l{{font-size:18px;margin:0 0 20px;color:#555}}h2{{font-size:30px;font-weight:600;margin:56px 0 22px;letter-spacing:-.04em}}h4{{font-size:16px;font-weight:500;color:#555;margin:34px 0 12px}}
.g{{display:grid;grid-template-columns:repeat(3,1fr);gap:36px 24px}}@media(max-width:900px){{.g{{grid-template-columns:1fr 1fr}}}}@media(max-width:560px){{.g{{grid-template-columns:1fr}}}}.im{{position:relative}}.im img{{width:100%;display:block;border-radius:12px;box-shadow:0 0 0 1px #0002}}.im b{{position:absolute;right:8px;bottom:8px;background:#000c;color:#fff;font-size:13px;font-weight:500;padding:3px 6px;border-radius:5px}}
.r{{display:flex;gap:12px;margin-top:12px}}.r i{{font-style:normal;font-weight:600;font-size:17px;min-width:36px;color:#0a7d42}}h3{{font-size:18px;line-height:1.25;font-weight:600;margin:0}}.r p{{margin:4px 0 0;color:#606060;font-size:14px}}.s{{display:flex;gap:12px;flex-wrap:wrap}}.s img{{width:168px;border-radius:8px;box-shadow:0 0 0 1px #0002}}</style>
<h1>Videos 3 al 6: título y miniatura</h1><p class=l>Elige una por video, por ejemplo «3.2, 4.1, 5.1 y 6.1». También puedes mezclar la miniatura de una con el título de otra.</p>{sec("c",C,"Video 3: la regla, probada desde 1985","9:00")}{sec("d",D,"Video 4: la línea de 200 días","9:00")}{sec("e",Eo,"Video 5: el día en que los fondos pueden vender","9:00")}{sec("f",Fo,"Video 6: 100 copias de la misma IA","9:00")}</html>""")
