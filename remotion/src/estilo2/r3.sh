#!/bin/bash
# Round 3. r3.sh stills comp:frame ... | r3.sh render comp ...   (3 renders side by side on the box; results in $R/out4)
set -euo pipefail
B=${QV_BOX:?set QV_BOX, see env.example}; R=/root/qv/estilo2; M=$1; shift; Q=${QV_REPO:?}
rsync -a $Q/remotion/src/estilo2/ $B:/root/qv/remotion/src/estilo2/
P="cd /root/qv/remotion && export PATH=/root/qv/node/bin:\$PATH"
ssh $B "$P && nice -n 19 npx remotion bundle src/estilo2/index.ts --public-dir=$R/pub --out-dir=$R/bundle4 --log=error >/dev/null; mkdir -p $R/out4 $R/st4"
if [ "$M" = stills ]; then ssh $B "$P && rm -f $R/st4/*; nice -n 10 node src/estilo2/stills.mjs $R/bundle4 $R/st4 $*; /root/qv/yt/bin/python src/estilo2/sheet3.py $R/st4 $R/st4.jpg 4 470 $*"; scp -q $B:$R/st4.jpg "$OUT"
else ssh $B "$P && printf '%s\n' $* | nice -n 19 xargs -P3 -I{} sh -c 'npx remotion render $R/bundle4 {} $R/out4/{}.mp4 --crf=17 --concurrency=2 --audio-bitrate=256k --log=error && ffmpeg -loglevel error -y -ss 5 -i $R/out4/{}.mp4 -frames:v 1 -q:v 3 $R/out4/{}.jpg; echo {} \$?'"; fi
