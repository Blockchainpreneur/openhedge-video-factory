#!/bin/bash
# still.sh <out.jpg> <act> ... : bundle on the box and one still per shot change (at the middle of every cue) of those acts, as a contact sheet
set -euo pipefail
B=${QV_BOX:?set QV_BOX, see env.example}; R=/root/qv/qhn7b; O=$1; shift; cd ${QV_REPO:?}/remotion
ssh $B "mkdir -p $R/st2 $R/rm/src $R/pub $R/st2; cp -rn /root/qv/estilo2/pub/fonts /root/qv/estilo2/pub/logos /root/qv/estilo2/pub/ppl $R/pub/ 2>/dev/null || true"
rsync -a src/estilo2 $B:$R/rm/src/; rsync -a src/videos/astra2 $B:$R/rm/src/videos/ --mkpath 2>/dev/null || { ssh $B "mkdir -p $R/st2 $R/rm/src/videos"; rsync -a src/videos/astra2 $B:$R/rm/src/videos/; }
scp -q package.json tsconfig.json $B:$R/rm/
F=$(python3 - "$@" <<'P'
import json,sys
C=json.load(open("src/videos/astra2/cues.json"));o=[]
for a in sys.argv[1:]:
    c=C[a];t=sorted(c["cues"].values());t=[-.1 if not t else 0]+t[1:]+[c["dur"]]
    o+=[f"Astra2Full:{round((c['start']+x+min(.72*(y-x),max(.5*(y-x),1.6)))*30)}" for x,y in zip(t,t[1:]) if y-x>.15]
print(*o)
P
)
ssh $B "cd $R/rm && ln -sfn /root/qv/remotion/node_modules node_modules && export PATH=/root/qv/node/bin:\$PATH && nice -n 15 npx remotion bundle src/videos/astra2/FullVideo.tsx --out-dir=$R/bundle --public-dir=$R/pub --log=error >/dev/null && (NODE_OPTIONS=--max-old-space-size=3000 nice npx tsc --noEmit -p . 2>&1 | grep -E 'astra2|estilo2/(kit|scenes[34])' || true) && rm -f $R/st2/*.jpg && nice -n 10 node src/estilo2/stills.mjs $R/bundle $R/st2 $F; /root/qv/yt/bin/python src/estilo2/sheet3.py $R/st2 $R/sheet2.jpg 6 420 $F"
scp -q $B:$R/sheet2.jpg "$O"
