#!/bin/bash
# Render Thumb stills on the box. Usage: box_thumbs.sh <outdir> <key> [key...]  -> <outdir>/<key>.jpg (1280x720)
set -euo pipefail
OUT=$1; shift; B=${QV_BOX:?set QV_BOX=user@your-render-server}; ME=thumbs_$$; mkdir -p "$OUT"
cd ~/code/quant-video/remotion
rsync -a --delete src/ $B:/root/qv/remotion/src/
rsync -a --exclude "gpt3/raw" public/ $B:/root/qv/remotion/public/
ssh $B "cd /root/qv/remotion && export PATH=/root/qv/node/bin:\$PATH && rm -rf out/bundle_$ME && nice -n 19 npx remotion bundle src/index.ts --out-dir=out/bundle_$ME --log=error && mkdir -p /root/qv/st/$ME && for k in $*; do nice -n 19 npx remotion still out/bundle_$ME Thumb /root/qv/st/$ME/\$k.png --props='{\"v\":\"'\$k'\"}' --log=error; done"
scp -q "$B:/root/qv/st/$ME/*.png" "$OUT/"
ssh $B "rm -rf /root/qv/remotion/out/bundle_$ME /root/qv/st/$ME"
for f in "$OUT"/*.png; do sips -s format jpeg -z 720 1280 "$f" --out "${f%.png}.jpg" >/dev/null; rm "$f"; done
ls "$OUT"
