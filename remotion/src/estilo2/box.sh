#!/bin/bash
# Everything runs on the box. box.sh stills comp:frame ... | box.sh render comp ...   Results land in $OUT_DIR on the Mac.
set -euo pipefail
B=${QV_BOX:?set QV_BOX, see env.example}; R=/root/qv/estilo2; M=$1; shift; Q=${QV_REPO:?}; OUT_DIR=${OUT_DIR:-$Q/preview/estilo2/vid}; mkdir -p "$OUT_DIR"
ssh $B "mkdir -p $R/pub/snd $R/pub/fonts $R/pub/voz $R/out && cp $R/snd/*.wav $R/pub/snd/"
rsync -a $Q/remotion/src/estilo2/ $B:/root/qv/remotion/src/estilo2/
rsync -a $Q/preview/estilo2/fonts/ $B:$R/pub/fonts/; rsync -a $Q/preview/estilo2/voz/ $B:$R/pub/voz/
ssh $B "cd /root/qv/remotion && export PATH=/root/qv/node/bin:\$PATH && nice -n 19 npx remotion bundle src/estilo2/index.ts --public-dir=$R/pub --out-dir=$R/bundle --log=error >/dev/null && cd $R && rm -f out/*.tmp"
if [ "$M" = stills ]; then
  ssh $B "cd /root/qv/remotion && export PATH=/root/qv/node/bin:\$PATH && rm -f $R/out/*.jpg && nice -n 10 node src/estilo2/stills.mjs $R/bundle $R/out $*"
  rsync -a --include='*.jpg' --exclude='*' $B:$R/out/ "$OUT_DIR/"
else
  scp -q "$(dirname "$0")/render.sh" $B:$R/render.sh
  ssh $B "rm -f $R/out/render.done; setsid nohup nice -n 19 bash $R/render.sh $* > $R/render.log 2>&1 < /dev/null &"
fi
