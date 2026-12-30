"""Downloads Yahoo daily data and splits it at the seal. Prints nothing about the sealed part except row counts."""
import json,subprocess,hashlib,os,sys,time
import pandas as pd
SEAL="2015-01-01"
S=sys.argv[1:]
os.makedirs("learn",exist_ok=True);os.makedirs("sealed",exist_ok=True)
for s in S:
    u=f"https://query1.finance.yahoo.com/v8/finance/chart/{s.replace('^','%5E')}?period1=300000000&period2=1798160400&interval=1d&events=div%2Csplit"
    b=subprocess.run(["curl","-sSf","-m","40","-A","Mozilla/5.0",u],capture_output=True,check=True).stdout
    r=json.loads(b)["chart"]["result"][0];q=r["indicators"]["quote"][0]
    d=pd.DataFrame({k:q[k] for k in("open","high","low","close")});d["adj"]=r["indicators"]["adjclose"][0]["adjclose"]
    d.index=pd.to_datetime(r["timestamp"],unit="s",utc=True).tz_convert("America/New_York").strftime("%Y-%m-%d");d.index.name="date"
    d=d.dropna(subset=["close"]);d=d[~d.index.duplicated()]
    n=s.strip("^");a=d[d.index<SEAL];z=d[d.index>=SEAL]
    a.to_csv(f"learn/{n}.csv");z.to_csv(f"sealed/{n}.csv");os.chmod(f"sealed/{n}.csv",0)
    h=hashlib.md5(z.to_csv().encode()).hexdigest()
    print(n,"learn",len(a),a.index[0] if len(a) else "-",a.index[-1] if len(a) else "-","| sealed rows",len(z),"md5",h);time.sleep(.4)
