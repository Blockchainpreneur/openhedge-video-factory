"""Title and thumbnail options, queue of 2026-12-26. Real curves. python3 build.py -> html files + index.html"""
import json,math,pathlib,csv,numpy as np
H=pathlib.Path(__file__).parent;OLD=(H.parent/"thumbs_3to6/build.py").read_text().split("# ---- video 3")[0]
exec(OLD.replace("H=pathlib.Path(__file__).parent;R=H.parents[1]","H=pathlib.Path(__file__).parent;R=H.parents[1]"))
IT=R/"queue/items";g1=[];g2=[];g3=[]
rows=list(csv.DictReader(open(IT/"6WB1ehO0xQA/v1/exp/curves_whole_1986_2026.csv")));dt=[r["date"] for r in rows];hold=[float(r["hold"]) for r in rows];rule=[float(r["rule"]) for r in rows]
seg=lambda v,a,b:[x for x,d in zip(v,dt) if a<=d<=b]
bar=lambda x,y0,w,h,c:"".join(f'<rect x="{x}" y="{y0-k*22}" width="{w}" height="13" rx="6" fill="{c}"/>' for k in range(max(1,round(h/22))))
ln=lambda d,w=10,c="currentColor",x="":f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" {x}/>'
# ---- 7: $500 a month
k=430/634.72;g1.append((1,bar(690,585,220,542.2*k*.93,"#9a9a9a")+bar(970,585,220,634.7*k*.93,"#000")+dot(1080,585-634.7*k*.93-20,24)+t(800,585-542.2*k*.93-16,92,"$542K",c="#7a7a7a",a="middle")+t(1080,120,112,"$635K",a="middle")+t(800,645,46,"index fund",c="#7a7a7a",a="middle",ls=-.03)+t(1080,645,46,"one rule",a="middle",ls=-.03)+t(40,250,170,"$500",ls=-.065)+t(40,390,130,"a month.",ls=-.06)+t(40,560,92,"Same money in.",ls=-.055)+t(44,640,42,"2007 to 2026, simulated",c="#7a7a7a",W=500,ls=-.03),"I Tested 3x Funds With $500 a MONTH. One Rule Won"))
s=seg(hold,"2004-06-01","2014-06-01");q=cv(s,40,1240,680,330,n=420);i=min(range(len(q)),key=lambda j:-q[j][1]);g1.append((0,shade(q,700)+line(q,9)+dot(*q[i],30)+t(40,190,176,"Only buy",ls=-.062)+t(40,350,176,"3x here.",ls=-.062),"When Should You Buy a 3x Fund? I Tested 100 Years"))
f="".join(dot(60+(i%56)*21.1,390+(i//56)*15,5,"#000") for i in range(952));g1.append((1,t(40,180,160,"952 starts.",ls=-.062)+t(40,335,160,"952 wins.",ls=-.062)+f+dot(60+30*21.1,390+8*15,22)+t(40,700,40,"US market since 1927, rebuilt 3x fund",c="#7a7a7a",W=500,ls=-.03),"I Tested One 3x Rule From 952 Start Dates"))
c="".join(f'<rect x="{700+(i%6)*92}" y="{130+(i//6)*92}" width="70" height="70" rx="16" fill="{UP if i==0 else "#3a3a3a"}"/>' for i in range(30));g1.append((0,c+t(40,240,190,"$500",ls=-.065)+t(40,385,130,"a month.",ls=-.06)+t(40,585,130,"One rule.",ls=-.06),"The 3x Fund Rule for People Who Invest Every MONTH"))
g1.append((1,ln("M640 690V560C640 430 300 470 300 300",18)+ln("M640 690V560C640 430 980 470 980 300",18)+dot(640,560,34)+t(300,250,250,"1x",a="middle",ls=-.065)+t(980,250,250,"3x",a="middle",ls=-.065)+t(640,250,130,"or",c="#8a8a8a",a="middle")+t(1240,590,150,"Both.",a="end",ls=-.06),"Index Fund or 3x Fund? I Tested Using BOTH"))
s=seg(hold,"2020-01-15","2020-11-10");q=cv(s,40,1240,690,400,n=208);i=max(range(len(q)),key=lambda j:q[j][1]);g1.append((0,shade(q,710)+line(q,10)+dot(*q[i],30)+t(40,190,176,"Down 20%?",ls=-.062)+t(40,355,176,"Buy this.",ls=-.062),"I Tested What to Buy When the Market Is Down 20%"))
# ---- 8: half the crash
a,b="2007-10-09","2009-12-31";x=seg(hold,a,b);y=seg(rule,a,b);lo=min(x)/x[0];q=cv([v/x[0] for v in x],480,1230,690,90,lg=False,lo=lo,hi=1.02);r=cv([v/y[0] for v in y],480,1230,690,90,lg=False,lo=lo,hi=1.02);j=min(range(len(y)),key=lambda i:y[i]);g2.append((0,line(q,8,"#8a8a8a")+line(r,12)+dot(*max(r,key=lambda p:p[1]),28)+t(40,440,190,"Half",ls=-.065)+t(40,590,120,"the crash",ls=-.06)+t(1240,690,42,"S&amp;P 500, 2007 to 2009, tested",c=G,W=500,a="end",ls=-.03).replace('x="1240"','x="600"').replace('text-anchor="end"','text-anchor="end"'),"I Tested 104 Ways to Protect Stocks From a Crash"))
u=ln("M900 130V600a52 52 0 0 1 -104 0",20)+'<path d="M580 400a320 270 0 0 1 640 0c-52 -46 -108 -46 -160 0c-52 -46 -108 -46 -160 0c-52 -46 -108 -46 -160 0c-52 -46 -108 -46 -160 0z" fill="#000"/>'+dot(900,118,22);g2.append((1,u+t(40,230,150,"Crash",ls=-.062)+t(40,370,150,"cover.",ls=-.062)+t(40,560,112,"No options.",ls=-.058).replace('x="40" y="560"','x="40" y="600"'),"Wall Street Sells Crash Insurance. I Tested a FREE Rule"))
g2.append((0,ln("M60 500H1220",10)+dot(60,500,34)+dot(1220,500,16,W0)+t(40,605,72,"1929",ls=-.05)+t(1240,605,72,"2026",a="end",ls=-.05)+t(40,215,190,"1 crash rule.",ls=-.065)+t(40,400,160,"97 years.",c=G,ls=-.062),"I Tested One Crash Rule on 97 Years of the Stock Market"))
coin=lambda x,n,c:"".join(f'<rect x="{x}" y="{610-k*30}" width="230" height="22" rx="11" fill="{c}"/>' for k in range(n));g2.append((0,coin(640,6,"#8a8a8a")+coin(950,13,W0)+dot(1065,610-13*30+2,26)+t(755,400,96,"$152K",c=G,a="middle")+t(1065,165,112,"$333K",a="middle")+t(40,250,150,"Same",ls=-.062)+t(40,390,150,"risk?",ls=-.062)+t(40,692,40,"$10K since 1986, same worst fall, simulated",c=G,W=500,ls=-.03),"Two Safe Portfolios, Same Worst Fall. One Made DOUBLE"))
s=seg(hold,"2019-12-01","2020-07-15");q=cv(s,40,1240,700,470,n=150);moon=f'<path d="M1120 100a120 120 0 1 0 90 190a100 100 0 1 1 -90 -190z" fill="#000"/>';g2.append((1,moon+line(q,9)+dot(*max(q,key=lambda p:p[1]),26)+t(40,210,176,"Sleep through",ls=-.064).replace('font-size="176"','font-size="150"')+t(40,365,150,"a crash.",ls=-.062),"How to Stay in Stocks and SLEEP Through a Crash"))
tk="";cx,cy,rr=925,500,285
for i in range(51):
    an=math.pi*(1+i/50);r2=rr-(58 if i%10==0 else 34);tk+=ln(f"M{cx+rr*math.cos(an):.1f} {cy+rr*math.sin(an):.1f}L{cx+r2*math.cos(an):.1f} {cy+r2*math.sin(an):.1f}",7,"#fff" if i%10==0 else "#777")
an=math.pi*1.31;g2.append((0,tk+ln(f"M{cx} {cy}L{cx+205*math.cos(an):.1f} {cy+205*math.sin(an):.1f}",16)+dot(cx,cy,26,W0)+dot(cx+(rr-20)*math.cos(an),cy+(rr-20)*math.sin(an),32)+t(40,240,130,"How much",ls=-.06)+t(40,375,130,"in stocks",ls=-.06)+t(40,510,130,"now?",ls=-.06)+t(cx-rr+10,580,56,"0%",a="middle",ls=-.03)+t(cx+rr-20,580,56,"100%",a="middle",ls=-.03),"One Number Tells You How Much to Keep in STOCKS"))
# ---- 9: 20 coins
z=np.load(IT/"b6W3GsDZ_Kg/v1/exp/curves.npz");A=[float(v) for v in z["A_rule"]];Bh=[float(v) for v in z["A_hold"]];A=[v/A[0] for v in A];Bh=[v/Bh[0] for v in Bh];lo,hi=min(Bh),max(A);qa=cv(A,40,790,690,70,lo=lo,hi=hi);qb=cv(Bh,40,790,690,70,lo=lo,hi=hi);print("20 coins ends",round(A[-1]*1e4),round(Bh[-1]*1e4))
g3.append((0,line(qb,8,"#8a8a8a")+line(qa,11)+dot(*qa[-1],28)+t(1240,qa[-1][1]+50,170,"$13K",a="end",ls=-.065)+t(1240,qb[-1][1]+30,130,"$4K",c=G,a="end",ls=-.065)+t(1240,qa[-1][1]+110,42,"same 20 coins,",c=G,W=500,a="end",ls=-.03)+t(1240,qa[-1][1]+160,42,"from $10K, tested",c=G,W=500,a="end",ls=-.03),"I Ran ONE Trading Rule on 20 Coins at Once. ZERO Changes"))
L=json.load(open(H/"luna.json"));L=[max(v,.01) for v in L];q=cv(L,40,1240,690,330,n=len(L),lg=False);i=min(range(len(L)-60,len(L)),key=lambda j:abs(L[j]-91.85));g3.append((1,shade(q,705)+line(q,10)+dot(*q[i],32)+t(40,180,150,"LUNA went to 0.",c="#7a7a7a",ls=-.062)+t(40,320,150,"My rule: +28%",ls=-.062),"My Rule Bought LUNA the Year It Went to ZERO. It Made Money"))
g3.append((0,ln("M60 500H1220",10)+dot(1220,500,34)+dot(60,500,16,W0)+t(40,605,72,"1927",ls=-.05)+t(1240,605,72,"2026",a="end",ls=-.05)+t(40,215,190,"1 rule.",ls=-.065)+t(40,400,190,"100 years.",ls=-.065),"Same Trading Rule, 100 Years of Stocks: I Changed NOTHING"))
g3.append((1,"".join(dot(700+(i%8)*74,80+(i//8)*98,28) for i in range(48))+t(40,290,160,"48 / 48",ls=-.065)+t(44,420,92,"start dates",ls=-.05)+t(44,520,92,"beat holding",ls=-.05)+t(44,640,42,"20 coins, tested",c="#7a7a7a",W=500,ls=-.03),"I Started This Crypto Rule on 48 Different Dates"))
g3.append((0,t(40,170,140,"30-day high?",ls=-.062)+t(40,305,140,"Buy.",UP,ls=-.062)+t(40,500,140,"15-day low?",c=G,ls=-.062)+t(40,635,140,"Sell.",c=G,ls=-.062)+line(cv(A[600:1080],760,1240,640,300,n=120),8)+dot(*cv(A[600:1080],760,1240,640,300,n=120)[-1],22),"Two Numbers Run My Whole Crypto Basket. I Tested Them"))
ch=ln("M960 170V640M960 420H1190V640",20)+ln("M960 420H1190",28);g3.append((1,ch+dot(1075,388,30)+t(40,270,190,"449 days",ls=-.065)+t(40,450,150,"doing nothing.",ls=-.062).replace('font-size="150"','font-size="122"')+t(40,600,122,"It still won.",ls=-.06),"My Trading Rule Did NOTHING for 449 Days. It Still Won"))
# ---- 10: poker and AI (documentary; no claim that the bot is the best)
g4=[]
spade=lambda x,y,k,c:f'<g transform="translate({x} {y}) scale({k})"><path d="M0 -100C22 -58 92 -22 92 32C92 78 34 92 10 56C12 84 22 98 40 108H-40C-22 98 -12 84 -10 56C-34 92 -92 78 -92 32C-92 -22 -22 -58 0 -100Z" fill="{c}"/></g>'
cardb=lambda x,y,w,h,f,st="",r=0:f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="34" fill="{f}" {st} transform="rotate({r} {x+w/2} {y+h/2})"/>'
chip=lambda x,y,w,c:f'<rect x="{x}" y="{y}" width="{w}" height="34" rx="12" fill="{c}"/>'
g4.append((0,cardb(850,70,370,520,"#fff")+t(885,175,110,"A",c="#000",ls=-.05)+spade(1035,350,1.25,UP)+t(40,230,170,"6 YEARS",c=G,ls=-.062)+ln("M130 275V365M88 325L130 367L172 325",16)+t(40,555,170,"48 HOURS",ls=-.062)+t(44,650,46,"researcher, then AI",c=G,W=500,ls=-.03),"An AI Had 48 Hours to Build the World's Best Poker Bot"))
g4.append((1,"".join(chip(880+(6 if k%3==1 else -5 if k%3==2 else 0),590-k*42,300,"#000") for k in range(11))+chip(880,590-11*42,300,UP)+t(40,270,190,"251,899",ls=-.065)+t(40,430,150,"entries.",ls=-.062)+t(44,560,46,"World Series of Poker,",c="#7a7a7a",W=500,ls=-.03)+t(44,620,46,"2026 record",c="#7a7a7a",W=500,ls=-.03),"AI Learned to Bluff. So Why Is Poker Still GROWING?"))
g4.append((0,f'<rect x="40" y="380" width="1200" height="70" rx="35" fill="#fff"/>'+dot(75,560,35)+t(40,200,176,"One weekend.",ls=-.062)+t(1240,350,60,"6 years by hand",c=G,a="end",W=500,ls=-.03)+t(140,582,60,"AI",W=500,ls=-.03),"He Spent 6 Years on a Poker Bot. AI Took a WEEKEND"))
g4.append((1,cardb(800,120,270,400,"#000","",-9)+cardb(945,130,270,400,"#000",'stroke="#fff" stroke-width="12"',7)+dot(1080,330,40)+t(40,220,150,"AI knows",ls=-.062)+t(40,365,150,"when to",ls=-.062)+t(40,510,150,"bluff.",ls=-.062),"What Happens to Poker When AI Plays It BETTER Than Us?"))
s=seg(hold,"2009-03-09","2020-01-10");q=cv(s,895,1175,470,200,n=90)
g4.append((0,cardb(850,70,370,520,"none",'stroke="#fff" stroke-width="12"')+t(885,170,96,"A",ls=-.05)+line(q,10)+dot(*q[-1],26)+t(40,190,130,"First",c=G,ls=-.062)+t(40,325,130,"Wall Street.",c=G,ls=-.062)+t(40,500,130,"Now poker.",ls=-.062),"Poker Is Going Through What WALL STREET Already Did"))
g4.append((1,ln("M60 500H1220",10)+dot(1220,500,34)+f'<circle cx="60" cy="500" r="30" fill="#000"/>'+t(40,240,190,"153,664",ls=-.065)+t(40,400,150,"hands.",ls=-.062)+t(44,610,50,"to tell skill from luck, my estimate",c="#7a7a7a",W=500,ls=-.03),"How Many Hands Until You KNOW You're Good at Poker?"))
# ---- 11: AI and gold (the AI added nothing: no thumbnail credits it with the profit)
g5=[];GX=IT/"xH9U6XyUrO8/v1/exp";cr=list(csv.DictReader(open(GX/"curves_sealed.csv")));gh=[float(r["hold"]) for r in cr];gr=[float(r["RULE plain range (Fri)"]) for r in cr]
gd=[r for r in csv.DictReader(open(GX/"data/sealed/GLD.csv"))];K={k.lower():k for k in gd[0]};gv=lambda r,k:float(r[K[k]])
def candles(rows,x0,x1,yb,yt,w,up="#fff",dn="#5a5a5a"):
    lo=min(gv(r,"low") for r in rows);hi=max(gv(r,"high") for r in rows);Y=lambda v:yb-(v-lo)/(hi-lo)*(yb-yt);o="";st=(x1-x0)/(len(rows)-1)
    for i,r in enumerate(rows):
        x=x0+i*st;a,b=Y(gv(r,"open")),Y(gv(r,"close"));c=up if b<=a else dn;o+=ln(f"M{x:.1f} {Y(gv(r,'high')):.1f}V{Y(gv(r,'low')):.1f}",5,c)+f'<rect x="{x-w/2:.1f}" y="{min(a,b):.1f}" width="{w}" height="{max(abs(a-b),6):.1f}" rx="5" fill="{c}"/>'
    return o,x,Y(gv(rows[-1],"close"))
j=next(i for i,r in enumerate(gd) if list(r.values())[0][:10]>="2026-01-28");o,x,y=candles(gd[j-33:j+1],70,1140,690,330,20)
g5.append((0,o+dot(x+52,y,30)+t(40,170,150,"12 BILLION",ls=-.062)+t(40,300,130,"candles read.",c=G,ls=-.062),"This AI Read 12 Billion Candles. I Tested It on GOLD"))
g5.append((1,t(40,230,190,"Not where.",c="#8a8a8a",ls=-.062)+t(40,420,190,"How far.",ls=-.062)+ln("M60 560H1010M60 525V595M1010 525V595",14)+dot(1010,560,34),"I Asked AI One Question About Gold. It Was the WRONG One"))
lo,hi=min(gh+gr),max(gh+gr);qa=cv(gh,40,1230,690,300,lo=lo,hi=hi);qb=cv(gr,40,1230,690,300,lo=lo,hi=hi);print("gold ends",round(gh[-1]),round(gr[-1]))
g5.append((1,line(qa,7,"#a5a5a5")+line(qb,11)+dot(*qb[-1],28)+t(40,150,130,"Same profit.",ls=-.062)+t(40,275,110,"43",c="#8a8a8a",ls=-.06)+ln("M185 238H265M238 210L266 238L238 266",12)+t(295,275,110,"12 bad days",ls=-.06),"Same Gold, Same Profit, Far LESS Risk: A 4-Step Rule"))
calc=f'<rect x="850" y="80" width="340" height="500" rx="44" fill="none" stroke="#fff" stroke-width="14"/><rect x="900" y="130" width="240" height="90" rx="18" fill="#fff"/>'+"".join(dot(940+a*80,295+b*75,24,UP if (a,b)==(2,3) else W0) for a in range(3) for b in range(4))
g5.append((0,calc+t(40,220,190,"AI vs a",ls=-.062)+t(40,380,150,"calculator.",ls=-.062)+t(44,520,60,"Who knows gold better?",c=G,W=500,ls=-.03),"AI vs a 5-Second Calculation: Who Knows GOLD Better?"))
z=np.load(GX/"fc/sealed_GLD.npz",allow_pickle=True);zi=next(i for i,d in enumerate(z["date"]) if str(d)[:10]>="2026-01-28");PP=z["P"][zi][:,:,3];c0=gv(gd[j],"close");PP=PP/c0 if PP.max()>5 else (1+PP if abs(PP).max()<.8 else PP)
real=[1]+[gv(gd[j+k],"close")/c0 for k in range(1,6)];al=np.r_[PP.ravel(),real];X=lambda k:640+k*112;Y=lambda v:650-(v-al.min())/(al.max()-al.min())*560
pa=lambda v:"M"+"L".join(f"{X(k):.1f} {Y(a):.1f}" for k,a in enumerate(v))
g5.append((0,"".join(ln(pa(np.r_[1,q_]),5,"#6a6a6a") for q_ in PP)+ln(pa(real),12)+dot(X(5),Y(real[-1]),30)+t(40,220,170,"60,270",ls=-.065)+t(40,360,130,"futures.",ls=-.062)+t(40,560,110,"One reality.",ls=-.06),"I Drew 60,270 Futures for GOLD With AI"))
g5.append((1,ln("M60 470H1220",10)+f'<rect x="60" y="445" width="760" height="50" rx="25" fill="#000"/>'+dot(1220,470,34)+ln("M820 390V550",14)+t(40,200,150,"AI stopped",ls=-.062)+t(40,340,150,"reading here.",ls=-.062)+t(820,625,60,"June 2024",a="middle",W=500,ls=-.03),"Can AI Predict Gold? I Tested the Years It NEVER Read"))
# ---- 12: the gold bot that learns (the bot failed; the rule holds as lower risk, below holding)
g6=[];z=np.load(IT/"R4GXZKkWCcI/v1/exp/curves_sealed.npz",allow_pickle=True);yy=[i for i,d in enumerate(z["days"]) if str(d)>="2025-12-31"];h6=[float(z["hold"][i]) for i in yy];r6=[float(z["rule"][i]) for i in yy];h6=[v/h6[0] for v in h6];r6=[v/r6[0] for v in r6];print("gold 2026",round(h6[-1],3),round(r6[-1],3))
ing=lambda x,y,f="none",c="#fff":f'<path d="M{x} {y}L{x+38} {y-120}H{x+192}L{x+230} {y}Z" fill="{f}" stroke="{c}" stroke-width="14" stroke-linejoin="round"/>'
gold=ing(700,640)+ing(965,640)+ing(832,490,UP,UP)+t(947,455,66,"GOLD",c="#000",a="middle",ls=-.03)
rob=lambda x,y,k,c,e=W0,w=12:f'<g transform="translate({x} {y}) scale({k})">'+ln("M0 -100V-70",w,c)+f'<circle cx="0" cy="-108" r="12" fill="{c}"/><rect x="-80" y="-70" width="160" height="130" rx="36" fill="none" stroke="{c}" stroke-width="{w}"/><circle cx="-32" cy="-8" r="15" fill="{e}"/><circle cx="32" cy="-8" r="15" fill="{e}"/></g>'
g6.append((0,gold+t(40,170,180,"2 questions",ls=-.064)+t(40,320,150,"beat the AI.",c=G,ls=-.062),""))
lo,hi=min(h6+r6),max(h6+r6);qa=cv(h6,40,1230,690,375,lg=False,lo=lo,hi=hi);qb=cv(r6,40,1230,690,375,lg=False,lo=lo,hi=hi)
g6.append((1,line(qa,8,"#a5a5a5")+line(qb,12)+dot(*qb[-1],28)+t(40,175,170,"Gold: -18%",c="#8a8a8a",ls=-.062)+t(40,335,170,"Rule: +2%",ls=-.062),""))
g6.append((0,rob(1040,400,1.75,"#fff",UP,9)+t(40,230,170,"Don't pay",ls=-.062)+t(40,390,170,"AI in",ls=-.062)+t(40,550,170,"money.",ls=-.062),""))
g6.append((1,"".join(rob(745+(i%8)*66,135+(i//8)*125,.31,"#000","#000",20) for i in range(32))+t(40,250,190,"32 AIs.",ls=-.065)+t(40,430,136,"0 winners.",ls=-.062)+dot(80,560,30)+t(130,580,56,"One simple rule.",W=500,ls=-.03),""))
key=lambda x,w,f,st,c:f'<rect x="{x}" y="425" width="370" height="200" rx="44" fill="{f}" {st}/>'+t(x+185,560,110,w,c=c,a="middle",ls=-.05)
wl='stroke="#fff" stroke-width="10"';g6.append((0,t(40,190,170,"Nobody",ls=-.062)+t(40,340,150,"taught this AI.",ls=-.062)+key(40,"SELL","none",wl,"#fff")+key(455,"OUT","none",wl,"#fff")+key(870,"BUY",UP,"","#000"),""))
g6.append((1,t(40,175,120,"Above 6 months ago?",ls=-.062)+t(40,320,120,"Above a year ago?",ls=-.062)+dot(85,500,45)+t(165,555,170,"Then buy.",ls=-.062),""))
# ---- 13 to 16, second round (user 2026-12-26: "miniaturas 10x mejor enfocadas a click promesa"): one huge object, 2 to 4 giant words
g7=[];g8=[];g9=[];g10=[];GY="#8a8a8a";RD="#ff453a";BK="#000";WH="#fff"
B=lambda x,y,s,txt,c="currentColor",a="start":t(x,y,s,txt,c=c,a=a,ls=-.066)
bx=lambda x,y,w,h,f="none",st="",sw=0,r=36:f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}"'+(f' stroke="{st}" stroke-width="{sw}"' if st else "")+'/>'
def bot(x,y,k,c,e):
    return f'<g transform="translate({x} {y}) scale({k})">'+ln("M0 -118V-84",16,c)+dot(0,-128,18,c)+bx(-120,-84,240,196,"none",c,18,56)+dot(-50,6,27,e)+dot(50,6,27,e)+ln("M-46 62H46",15,c)+'</g>'
def lockg(x,y,k,c,hole):
    return f'<g transform="translate({x} {y}) scale({k})">'+ln("M-95 -20V-105a95 95 0 0 1 190 0V-20",42,c)+bx(-150,-30,300,250,c,r=54)+dot(0,75,36,hole)+ln("M0 80V140",28,hole)+'</g>'
def bank(x,y,w,c,accent):
    o=f'<path d="M{x} {y+120}L{x+w/2} {y}L{x+w} {y+120}Z" fill="{c}"/>'+dot(x+w/2,y+75,28,accent)
    for i in range(4): o+=bx(x+w*.07+i*w*.245,y+150,w*.12,230,c,r=14)
    return o+bx(x,y+405,w,46,c,r=14)
def candle(x,top,h,c,wc): return ln(f"M{x} {top-55}V{top+h+55}",14,wc)+bx(x-65,top,130,h,c,r=22)
def rnd(seed,n,drift,vol):
    g=np.random.default_rng(seed);return list(np.exp(np.cumsum(g.normal(drift,vol,n))))
# 13
g7.append((1,B(40,220,150,"BACKTEST")+B(40,390,150,"vs REAL")+bx(850,110,150,530,"none",BK,14,28)+B(925,90,84,"6.6%",a="middle")+bx(1060,445,150,195,RD,r=28)+B(1135,420,84,"2.4%",RD,"middle")+t(925,695,44,"promised",c="#6a6a6a",a="middle",W=500,ls=-.02)+t(1135,695,44,"got",c="#6a6a6a",a="middle",W=500,ls=-.02)+t(44,600,52,"a year, tested",c="#6a6a6a",W=500,ls=-.02),""))
g7.append((0,"".join(dot(40+i*30,455+j*30,7,"#555") for i in range(41) for j in range(9))+f'<circle cx="940" cy="575" r="92" fill="#000" stroke="#fff" stroke-width="22"/>'+ln("M1008 643L1090 705",34)+dot(940,575,36)+B(40,250,262,"5,000,000")+B(40,390,128,"backtests.",GY),""))
q=cv([math.exp(i/80+.012*math.sin(i/3)) for i in range(200)],20,1180,700,300,n=200,lg=False);g7.append((1,shade(q,720)+line(q,22,UP)+dot(*q[-1],46,UP)+B(40,250,270,"OVERFIT?"),""))
g7.append((0,B(70,250,230,"#1")+t(75,330,58,"last year",c=GY,W=500,ls=-.02)+ln("M430 190H640M575 120L645 190L575 260",30)+B(1225,250,230,"#577",RD,"end")+t(1225,330,58,"this year",c=GY,W=500,a="end",ls=-.02)+ln("M80 500H1200",18,"#444")+dot(100,500,30,W0)+dot(660,500,62,RD)+t(640,660,54,"average place of last year's best, out of 1,116",c=GY,a="middle",W=500,ls=-.02),""))
g7.append((1,B(30,600,620,"0")+B(470,330,170,"settings.")+B(470,500,120,"Half the")+B(470,630,120,"crash.",UP),""))
q=cv([v for v in rnd(7,260,.0026,.011)],20,1190,700,370,n=110,lg=False);g7.append((0,line(q,18,UP)+dot(*q[-1],40,UP)+B(40,210,205,"FAKE DATA.",RD)+B(40,350,120,"Real \"edge\"?"),""))
# 14
g8.append((1,B(40,230,200,"INSIDER")+B(40,430,200,"TRADE?")+bank(800,150,440,BK,UP)+t(44,610,56,"buy before the Fed speaks",c="#6a6a6a",W=500,ls=-.02),""))
g8.append((0,f'<circle cx="960" cy="360" r="285" fill="none" stroke="#fff" stroke-width="26"/>'+"".join(ln(f"M{960+240*math.cos(k*math.pi/6):.0f} {360+240*math.sin(k*math.pi/6):.0f}L{960+262*math.cos(k*math.pi/6):.0f} {360+262*math.sin(k*math.pi/6):.0f}",14,"#777") for k in range(12))+ln("M960 360V160",26)+ln("M960 360L1090 285",34,UP)+dot(960,360,36,UP)+B(40,280,230,"STILL")+B(40,500,230,"PAYS?")+t(44,640,54,"the Fed speaks at 2:00",c=GY,W=500,ls=-.02),""))
g8.append((1,B(40,330,330,"8")+B(300,190,150,"days")+B(300,330,150,"a year.")+"".join(bx(40+i*152,440,128,200,UP,r=26) for i in range(8)),""))
g8.append((0,B(40,330,360,"-64%",RD)+B(44,480,120,"The Fed trade,")+B(44,610,120,"since 2016.",GY)+bx(1050,100,80,260,WH,r=16)+bx(1155,266,80,94,RD,r=16),""))
g8.append((1,f'<g transform="rotate(7 1000 380)">'+bx(810,90,400,540,WH,BK,16,24)+"".join(ln(f"M870 {190+k*66}H{1150 if k%3 else 1080}",18,"#b5b5b5") for k in range(5))+bx(860,530,300,44,UP,r=12)+'</g>'+B(40,220,180,"They")+B(40,410,180,"published")+B(40,600,180,"it."),""))
g8.append((0,B(40,230,190,"BUY")+B(40,430,190,"BEFORE")+B(40,630,190,"THE FED?",UP)+bank(910,60,320,WH,UP),""))
# 15
g9.append((0,B(40,210,170,"AI said")+B(40,440,265,"$22,000",UP)+t(46,540,60,"Then I opened 12 years.",c=GY,W=500,ls=-.02)+bot(1150,135,.8,WH,UP),""))
q=cv(rnd(11,180,.0045,.013),700,1190,640,130,n=80,lg=False);g9.append((1,bot(280,460,1.75,BK,BK)+line(q,22,UP)+dot(*q[-1],40,UP)+B(640,170,170,"WHO WON?",a="middle")+B(600,520,96,"vs","#9a9a9a","middle"),""))
g9.append((0,lockg(975,330,1.45,WH,"#000")+B(40,260,300,"12")+B(40,450,170,"years.")+B(40,620,150,"Locked.",GY),""))
g9.append((1,B(40,230,200,"ONE")+B(40,430,200,"PROMPT.")+bx(40,500,1200,160,BK,r=80)+t(115,603,70,"Beat the Nasdaq",c=WH,W=500,ls=-.02)+dot(1150,580,52,UP),""))
g9.append((0,candle(690,110,170,RD,WH)+candle(880,240,180,RD,WH)+candle(1070,380,180,RD,WH)+bx(1175,560,90,90,UP,r=45)+B(40,230,190,"3 red")+B(40,420,190,"days.")+B(40,640,210,"BUY?",UP),""))
g9.append((1,ln("M640 60V660",10,"#c9c9c9")+bot(320,330,1.55,BK,UP)+bx(760,380,440,110,BK,r=55)+bx(790,310,150,100,BK,r=40)+ln("M780 490V540M1180 490V540",26)+B(1030,250,120,"z z",UP)+B(320,620,110,"AI",a="middle")+B(960,660,110,"Nothing",a="middle"),""))
# 16
sp="M40 590H330L370 560L405 620L440 575H520L575 320L660 700L715 500L750 590H900L930 565L960 590H1240"
g10.append((0,ln(sp,20)+dot(575,320,44,UP)+B(1240,230,190,"HOW BIG?",a="end")+t(1240,320,58,"AI reads one headline",c=GY,W=500,a="end",ls=-.02),""))
g10.append((1,f'<g transform="rotate(-4 640 300)">'+bx(90,60,1100,500,WH,BK,18,30)+ln("M160 160H1120",44)+ln("M160 250H860M160 320H1000",20,"#c4c4c4")+'</g>'+bx(200,390,880,270,RD,r=40)+B(640,590,230,"BRACE.",WH,"middle"),""))
g10.append((0,B(40,330,390,"2.3x",UP)+B(44,480,120,"a normal day.")+t(46,590,58,"the AI's loudest headlines",c=GY,W=500,ls=-.02)+bx(960,560,90,90,"#555",r=16)+bx(1090,390,90,260,UP,r=16),""))
jag="M700 470"+"".join(f"L{700+k*34} {470+(-1)**k*(50+(k*67)%170)}" for k in range(1,17))
g10.append((1,ln("M50 470H560",26,"#b0b0b0")+ln(jag,22,BK)+dot(1244,470,38,UP)+B(60,200,180,"CALM","#9a9a9a")+B(1230,200,180,"WILD?",a="end")+ln("M640 90V680",8,"#d0d0d0"),""))
g10.append((0,B(40,220,190,"Don't")+B(40,420,190,"trade it")+B(40,620,190,"yet.",UP)+f'<g transform="rotate(6 1010 340)">'+bx(800,130,420,420,WH,r=30)+ln("M855 230H1165",36,BK)+ln("M855 320H1100M855 385H1160M855 450H1040",18,"#b5b5b5")+'</g>',""))
g10.append((1,bot(290,420,1.6,BK,UP)+f'<path d="M780 250H1080L1220 420L1080 590H780Z" fill="{BK}"/>'+dot(1080,420,36,WH)+B(905,460,110,"FREE",WH,"middle")+B(640,170,170,"WHO WINS?",a="middle")+B(580,460,90,"vs","#9a9a9a","middle"),""))

SETS=[(7,g1,"$500 al mes con un fondo triple","9:30","La regla ganó al fondo normal en los años reservados: $634.720 contra $542.227. En Japón falló, y el video lo dice."),(8,g2,"La mitad del desplome","9:30","La peor caída baja de 34 % a 18 %. Gana menos dinero que mantener, y el video lo dice."),(9,g3,"Una regla, 20 monedas, cero cambios","9:30","$13.346 contra $4.457 por mantener las mismas monedas. Es menos riesgo, no dinero fácil."),(10,g4,"La IA que aprendió póker en 48 horas (documental)","10:00","La historia es real y la cuenta su propio autor. Nadie externo ha medido la fuerza de ese bot, y el video lo dice al principio."),(11,g5,"La IA que leyó 12.000 millones de velas, probada en oro","9:30","Una regla de 4 pasos dio lo mismo que mantener oro con casi la mitad de caída (20 % contra 35 %). La IA no aportó nada, y el video lo dice."),(12,g6,"La IA que practicó 2.400 años con oro","9:30","La IA fracasó: $10.587. Una regla sencilla dio $22.759 con la mitad de caída que mantener oro, que ganó más ($26.621). El video lo dice."),(13,g7,"5 millones de pruebas, un ganador","9:30","El mejor ajuste perdió contra mantener: $16.946 contra $30.966. Lo que sirvió fue una regla sin ajustar, para caer menos."),(14,g8,"La jugada de la Fed","9:30","Funcionó de 1994 a 2015. Desde 2016 ya no se distingue de la suerte. El video cuenta cómo se apaga una ventaja."),(15,g9,"Claude y su propio pronóstico","9:30","Pronosticó $22.000 y salieron $20.631. Mantener el Nasdaq dio $71.442, y el video lo dice."),(16,g10,"La IA que lee titulares","9:30","Sabe qué tan grande será el movimiento, no hacia dónde. Operar cada titular pierde dinero.")]
TT=json.load(open(H/"titles.json"))   # titles of 2026-12-26, second round: they replace the ones written above
for n,O,*_ in SETS: O[:]=[(o[0],o[1],TT["videos"][str(n)]["t"][i]) for i,o in enumerate(O)]
SETS=[(n,O,h,d,f'<b>Título original:</b> «{TT["videos"][str(n)]["ref"]}»<br>{note}') for n,O,h,d,note in SETS]
for n,O,*_ in SETS:
    for i,(w,b_,_t) in enumerate(O,1):(H/f"{n}_{i}.html").write_text(f'<!DOCTYPE html><meta charset=utf-8><style>{F}body{{margin:0;background:{"#fff" if w else "#000"}}}svg{{display:block;font-family:G;color:{"#000" if w else "#fff"}}}</style><svg width=1280 height=720 viewBox="0 0 1280 720">{b_}</svg>')
css=OLD and (H.parent/"thumbs_3to6/build.py").read_text().split("<style>{F}\n")[1].split("</style>")[0].replace("{{","{").replace("}}","}")
card=lambda n,i,ti,d:f'<div class=c><div class=im><img src="{n}_{i}.png"><b>{d}</b></div><div class=r><i>{n}.{i}</i><div><h3>{ti}</h3><p>{"<b style=color:#0a9a4a>Mi recomendada</b>" if TT["videos"][str(n)]["rec"]==i else "OpenHedge"}</p></div></div></div>'
sec=lambda n,O,h,d,note:f"<h2>Video {n}: {h}</h2><p class=l>{note}</p><div class=g>"+"".join(card(n,i,o[2],d) for i,o in enumerate(O,1))+"</div><h4>Así se ven en el celular</h4><div class=s>"+"".join(f'<img src="{n}_{i}.png">' for i in range(1,7))+"</div>"
(H/"index.html").write_text(f'<!DOCTYPE html><html lang=es><meta charset=utf-8><title>Miniaturas y títulos</title><style>{F}\n{css}</style><h1>Título y miniatura</h1><p class=l>Elige una por video, por ejemplo «13.1, 14.1, 15.1 y 16.1». También puedes mezclar la miniatura de una con el título de otra. Mi recomendada está marcada en verde.</p>'+"".join(sec(*s) for s in SETS if "picked" not in TT["videos"][str(s[0])])+"<h2>Ya elegidos</h2><div class=g>"+"".join(card(n,TT["videos"][str(n)]["picked"],O[TT["videos"][str(n)]["picked"]-1][2],d) for n,O,h,d,_ in SETS if "picked" in TT["videos"][str(n)])+"</div></html>")
