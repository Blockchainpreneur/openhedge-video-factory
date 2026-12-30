import re,difflib,glob,os
SP="/tmp/qv"
for n,v in zip(range(3,7),("Sz27IEzQN00","9WR5vrDemmA","VFZqUStxmH8","kv3Q4T-XoeE")):
    for f in sorted(glob.glob(f"{v}/v1/[01][0-9]_*.txt")):
        w=lambda s:[y for y in (z.strip(".,'") for z in re.findall(r"[a-z0-9$%.,']+",s.lower().replace("-"," "))) if y]
        A=w(open(f).read());B=w(open(SP+f"tr{n}/"+os.path.basename(f)[:-4]+".tr").read())
        o=["".join((" ".join(A[a:b])," → "," ".join(B[p:q]))) for t,a,b,p,q in difflib.SequenceMatcher(None,A,B,autojunk=False).get_opcodes() if t!="equal"]
        print(n,os.path.basename(f)[:2],"; ".join(o))
