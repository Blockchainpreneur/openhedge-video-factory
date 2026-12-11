#!/bin/bash
# Render ORB v1 ON THE BOX (user 2026-11-24: the Mac is overloaded). Usage: box_render.sh [act ids...]  (no args = all missing chunks)
# Chunks per act (muted) + narration track + mux, all on the box, niced; final mp4 copied back.
set -euo pipefail
B=${QV_BOX:?set QV_BOX=user@your-render-server}; RR=/root/qv/remotion; RD=/root/qv/orb_v2; LOC=~/code/quant-video/queue/items/hrsyFccgOOE/v2
cd ~/code/quant-video/remotion
rsync -a --delete src/ $B:$RR/src/ && rsync -a --exclude "gpt3/raw" public/ $B:$RR/public/
python3 ~/code/quant-video/voice/sound.py mixsh $LOC $LOC/../../../../remotion/src/videos/orb2/cues.json > $LOC/render/mix.sh && ssh $B "mkdir -p $RD" && rsync -a $LOC/sound $LOC/sound.json $LOC/render/mix.sh $B:$RD/
ssh $B "mkdir -p $RD && cd $RR && export PATH=/root/qv/node/bin:\$PATH && python3 - > $RD/plan.txt <<'PY'
import json,math;d=json.load(open('src/videos/orb2/cues.json'));ids=list(d);t=0.3;st=[]
for k in ids: st.append(t); t+=d[k]['dur']+0.5
tot=math.ceil((st[-1]+d[ids[-1]]['dur']+1.2)*30)
for i,k in enumerate(ids):
  a=0 if i==0 else round(st[i]*30); b=(round(st[i+1]*30)-1) if i+1<len(ids) else tot-1
  print(k,a,b,int(round(st[i]*1000)))
PY
rm -rf out/bundle_v2 && nice -n 19 npx remotion bundle src/index.ts --out-dir=out/bundle_v2 --log=error
for id in $*; do rm -f $RD/\$id.mp4; done
while read id a b ms; do [ -s $RD/\$id.mp4 ] && continue; echo \"render \$id \$(date +%T)\"
  nice -n 19 npx remotion render out/bundle_v2 Orb2Full $RD/\$id.part.mp4 --frames=\$a-\$b --muted --crf=18 --concurrency=\${CONC:-3} --log=error && mv $RD/\$id.part.mp4 $RD/\$id.mp4; done < $RD/plan.txt
FF() { nice -n 19 npx remotion ffmpeg -loglevel error -y \"\$@\"; }
: > $RD/list.txt; ARGS=(); FLT=''; MIX=''; i=0
while read id a b ms; do echo \"file '$RD/\$id.mp4'\" >> $RD/list.txt; ARGS+=(-i public/orb2/\$id.wav); FLT+=\"[\$i:a]adelay=\$ms|\$ms[a\$i];\"; MIX+=\"[a\$i]\"; i=\$((i+1)); done < $RD/plan.txt
FF -f concat -safe 0 -i $RD/list.txt -c copy $RD/video.mp4
FF \"\${ARGS[@]}\" -filter_complex \"\${FLT}\${MIX}amix=inputs=\$i:normalize=0[out]\" -map '[out]' -c:a aac -b:a 192k -f mp4 $RD/voice.m4a
cd $RD && bash mix.sh && ffmpeg -loglevel error -y -i video.mp4 -i mix.m4a -map 0:v -map 1:a -c copy -shortest final_v2.mp4 && rm -f video.mp4 && echo ASSEMBLED"
scp -q $B:$RD/final_v2.mp4 $LOC/final_v2.mp4 && echo "DONE $LOC/final_v2.mp4"
