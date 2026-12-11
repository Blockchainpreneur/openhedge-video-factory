#!/bin/bash
# WH-only copy of box_still.sh with timeouts on the box (a hung bundle once ran 19 h). Usage: box_still_wh.sh <who> <comp> <act> <frames...>
# Syncs src/ + public/carry2 to the box, bundles into out/bundle_<you> there (niced), renders stills, copies PNGs to the scratchpad.
set -euo pipefail
ME=$1; COMP=$2; ACT=$3; shift 3
B=${QV_BOX:?set QV_BOX=user@your-render-server}; L=/tmp/qv/$ME; mkdir -p $L
cd ~/code/quant-video/remotion
rsync -a --delete src/ $B:/root/qv/remotion/src/
rsync -a --exclude "gpt3/raw" public/ $B:/root/qv/remotion/public/
ssh $B "cd /root/qv/remotion && export PATH=/root/qv/node/bin:\$PATH && rm -rf out/bundle_$ME && timeout 900 nice -n 19 npx remotion bundle src/index.ts --out-dir=out/bundle_$ME --log=error && mkdir -p /root/qv/st/$ME && rm -f /root/qv/st/$ME/*.png && for f in $*; do timeout 240 nice -n 19 npx remotion still out/bundle_$ME $COMP /root/qv/st/$ME/s\$f.png --props='{\"only\":\"$ACT\"}' --frame=\$f --log=error; done"
scp -q "$B:/root/qv/st/$ME/*.png" $L/ && ls $L/*.png
