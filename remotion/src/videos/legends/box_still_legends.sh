#!/bin/bash
# LEGENDS-only stills on the box (timeouts: a hung bundle once ran 19 h). Usage: box_still_bots.sh <who> <comp> <act> <frames...>
# Syncs src/ + public/ to the box, bundles into out/bundle_<who> there (nice 19), renders stills, copies PNGs to the scratchpad/<who>.
set -euo pipefail
ME=$1; COMP=$2; ACT=$3; shift 3
B=${QV_BOX:?set QV_BOX=user@your-render-server}; L=/tmp/qv/$ME; mkdir -p $L; rm -f $L/*.png
cd ~/code/quant-video/remotion
rsync -a --delete src/ $B:/root/qv/remotion/src/
rsync -a --exclude "gpt3/raw" public/ $B:/root/qv/remotion/public/
ssh $B "cd /root/qv/remotion && export PATH=/root/qv/node/bin:\$PATH && rm -rf out/bundle_$ME && timeout 900 nice -n 19 npx remotion bundle src/index.ts --out-dir=out/bundle_$ME --log=error && mkdir -p /root/qv/st/$ME && rm -f /root/qv/st/$ME/*.png && for f in $*; do timeout 240 nice -n 19 npx remotion still out/bundle_$ME $COMP /root/qv/st/$ME/s\$f.png --props='{\"only\":\"$ACT\"}' --frame=\$f --log=error; done"
scp -q "$B:/root/qv/st/$ME/*.png" $L/ && ls $L/*.png
