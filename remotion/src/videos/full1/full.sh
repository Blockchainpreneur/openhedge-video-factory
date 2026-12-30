#!/bin/bash
# full.sh stills <first> <last> <step> <out.jpg> | full.sh render   (frames at 30 fps; render = 4 sub-frames averaged)
set -euo pipefail
B=${QV_BOX:?set QV_BOX, see env.example}; R=/root/qv/qhn7b; cd ${QV_REPO:?}/remotion; rsync -a src/videos/mini src/videos/full1 src/videos/astra2 $B:$R/rm/src/videos/
ssh $B "cd $R/rm && export PATH=/root/qv/node/bin:\$PATH && (nice npx tsc --noEmit -p . 2>&1 | grep -E 'full1/|mini/Seda4' || true) & cd $R/rm && export PATH=/root/qv/node/bin:\$PATH && nice npx remotion bundle src/videos/full1/Full.tsx --out-dir=$R/bundleF --public-dir=$R/pub --log=error 2>&1 | grep -iE 'error|cannot' ; wait"
D=$(python3 -c "import json;print(json.load(open('src/videos/full1/tl.json'))['D'])")
if [ "$1" = stills ]; then ssh $B "mkdir -p $R/stf; rm -f $R/stf/*; cd $R/rm; export PATH=/root/qv/node/bin:\$PATH; F=\$(for i in \$(seq $2 $4 $3); do echo Full:\$((i*4)); done); echo \$F | tr ' ' '\n' | xargs -P4 -n 24 nice node src/estilo2/stills.mjs $R/bundleF $R/stf; /root/qv/yt/bin/python src/estilo2/sheet3.py $R/stf $R/mF.jpg 8 400 \$F"; scp -q $B:$R/mF.jpg "$5"
else ssh $B "cd $R; cat > rf.sh" <<X
export PATH=/root/qv/node/bin:\$PATH; cd $R/rm; T=$((D*4)); H=$((D/4*4)); rm -f $R/full.done
for p in 0 1 2 3; do s=\$((p*H)); e=\$((p==3?T-1:s+H-1)); nice -n 12 npx remotion render $R/bundleF Full $R/full\$p.mp4 --frames=\$s-\$e --muted --crf=12 --concurrency=2 --timeout=120000 --log=error & done; wait
(for p in 0 1 2 3; do echo file $R/full\$p.mp4; done) > $R/full.txt
nice ffmpeg -loglevel error -y -f concat -safe 0 -i $R/full.txt -vf "tmix=frames=4:weights='1 1 1 1',select='eq(mod(n,4),3)',setpts=N/(30*TB)" -r 30 -c:v libx264 -crf 15 -preset medium -pix_fmt yuv420p $R/full.mp4; ffprobe -v error -show_entries stream=nb_frames,duration -of csv=p=0 $R/full.mp4 > $R/full.done
X
ssh $B "cd $R; setsid nohup bash rf.sh > rf.log 2>&1 < /dev/null & echo started"; fi
