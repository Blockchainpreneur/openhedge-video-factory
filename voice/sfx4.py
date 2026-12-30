s=open("/root/qv/estilo2/sfx3.py").read();i=s.index("X={");j=s.index("import numpy as _n");exec(s[:i])
X={
"persiana":(lambda:seq(.8,[(i*.0293,.5+.5*(i%4==0),noiz(.05,1100,4200,.006)) for i in range(20)]),-7),
"canicas":(lambda:seq(1.05,[(t,.95*.86**i,mix(.08,(0,1,click(1.25,.8)),(0,.5,tock(260,.012)))) for i,t in enumerate(np.cumsum([0]+[.17*.84**k for k in range(16)]))]),-6),
"metralla":(lambda:seq(.52,[(i*.0293,1-.03*i,np.tanh(2*noiz(.12,500,5200,.009))) for i in range(16)]),-6),
"sello":(lambda:seq(.42,[(0,.35,noiz(.05,2500,8000,.004)),(.05,1,np.tanh(2.4*tock(88,.05))),(.052,.55,noiz(.2,700,3000,.02))]),-4),
"cerrojo":(lambda:seq(.42,[(0,.7,noiz(.06,1500,5200,.005)),(.06,.35,bp(noise(.14),1200,4000)*.6),(.205,1,noiz(.12,600,3600,.010)+.8*tock(150,.025)[:5760])]),-5),
"palmada":(lambda:seq(.4,[(o,g,noiz(.3,900,4600,t)) for o,g,t in((0,.6,.004),(.011,.7,.004),(.023,1,.045))]),-5),
"trote":(lambda:seq(1.0,[(b+o,g,hoof(p)) for b in(0,.4688) for o,g,p in((0,1,.9),(.2344,.7,1.05))]),-4),
"cremallera":(lambda:seq(.62,[(t,.4+.6*i/34,click(.9+.035*i,.4)) for i,t in enumerate(var(.026,34,lambda u:1.2-.85*u))]),-8),
}
exec(s[j:])
